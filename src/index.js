/* global SillyTavern */
import mermaid from 'mermaid';
import './style.css';

const {
    eventSource,
    event_types,
} = SillyTavern.getContext();

const events = [
    event_types.CHARACTER_MESSAGE_RENDERED,
    event_types.USER_MESSAGE_RENDERED,
    event_types.CHAT_CHANGED,
    event_types.MESSAGE_SWIPED,
    event_types.MESSAGE_UPDATED,
];

// Set event listeners for chat events.
for (const event of events) {
    eventSource.on(event, renderMermaidCharts);
}

// 手繪的開口箭頭（兩筆略彎的短線），取代 Mermaid 的實心三角形；座標沿用原本 marker 的 0~10 viewBox
const HAND_ARROW_END = 'M1.4 1.2 Q5.6 3.5 9.3 5 M1.8 8.9 Q5.3 6.7 9.3 5';
const HAND_ARROW_START = 'M8.6 1.2 Q4.4 3.5 0.7 5 M8.2 8.9 Q4.7 6.7 0.7 5';
const LINE_COLOR = 'var(--SmartThemeUnderlineColor, var(--SmartThemeQuoteColor))';

/** 把任何 CSS 顏色（含 var、color-mix）換成 Mermaid 讀得懂的 rgba() */
function resolveColor(value) {
    const probe = document.createElement('span');
    probe.style.color = value;
    document.body.append(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = computed;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return `rgba(${r}, ${g}, ${b}, ${+(a / 255).toFixed(3)})`;
}

/** 依目前酒館主題的變數組出 Mermaid 設定 */
function buildConfig() {
    const font = getComputedStyle(document.body).getPropertyValue('--mainFontFamily').trim() || 'sans-serif';
    const text = resolveColor('var(--SmartThemeBodyColor)');
    const labelBg = resolveColor(`color-mix(in srgb, ${LINE_COLOR} 22%, var(--SmartThemeBlurTintColor))`);
    return {
        startOnLoad: false,
        securityLevel: 'loose',
        theme: 'base',
        look: 'handDrawn',
        handDrawnSeed: 7,
        fontFamily: font,
        flowchart: { curve: 'basis', padding: 20 },
        themeVariables: {
            fontFamily: font,
            fontSize: '15px',
            background: 'transparent',
            primaryColor: resolveColor('var(--SmartThemeBlurTintColor)'),
            primaryBorderColor: resolveColor('var(--SmartThemeEmColor)'),
            primaryTextColor: text,
            textColor: text,
            titleColor: text,
            lineColor: resolveColor(LINE_COLOR),
            edgeLabelBackground: labelBg,
            // 子圖不要底色：手繪模式會把底色畫成滿版斜線，整張圖看起來像被塗花
            clusterBkg: 'transparent',
            clusterBorder: resolveColor('var(--SmartThemeBorderColor)'),
        },
        // 連線上的文字做成圓角膠囊；寫在 themeCSS 裡，Mermaid 量版面時就會把內距算進去，字不會被切掉
        themeCSS: `.labelBkg, span.edgeLabel { background: transparent !important; }
            .edgeLabel p { display: inline-block; padding: 3px 12px; border-radius: 999px; line-height: 1.4; background: ${labelBg} !important; }`,
    };
}

let appliedConfig = '';

/** 套用目前主題的設定；顏色和上次一樣就回傳 false */
function applyConfig() {
    const config = buildConfig();
    const key = JSON.stringify(config);
    if (key === appliedConfig) return false;
    appliedConfig = key;
    mermaid.initialize(config);
    return true;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

/** 框線加一層抖動，看起來才像真的手畫，不只是 Mermaid 內建那種幾乎筆直的手繪模式；連線和箭頭維持原樣 */
function addWobble(svg) {
    const id = `${svg.id}-wobble`;
    const filter = document.createElementNS(SVG_NS, 'filter');
    filter.id = id;
    // 範圍往外多留一點，抖出去的線才不會被切掉
    filter.setAttribute('x', '-10%');
    filter.setAttribute('y', '-10%');
    filter.setAttribute('width', '120%');
    filter.setAttribute('height', '120%');
    filter.innerHTML = '<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="7" result="noise"/>'
        + '<feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G"/>';
    svg.prepend(filter);
    // 手繪節點的 class 是 rough-node；整個框（底色＋框線）一起抖，底色才不會跑出框外
    for (const shape of svg.querySelectorAll('.rough-node .label-container, .cluster path')) {
        shape.setAttribute('filter', `url(#${id})`);
    }
}

/** 凸包（monotone chain），用來從斜線的端點還原節點形狀 */
function convexHull(points) {
    const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const half = list => {
        const hull = [];
        for (const p of list) {
            while (hull.length >= 2 && cross(hull.at(-2), hull.at(-1), p) <= 0) hull.pop();
            hull.push(p);
        }
        hull.pop();
        return hull;
    };
    return [...half(sorted), ...half(sorted.reverse())];
}

/**
 * 手繪模式的節點底色是一條條斜線（hachure），半透明的主題色疊起來會看到條紋。
 * 每條斜線的兩端都落在節點邊緣，取所有端點的凸包就是節點形狀，用它畫一塊純色底取代斜線
 */
function solidNodeFill(svg) {
    for (const container of svg.querySelectorAll('.rough-node .label-container')) {
        const [hachure, outline] = container.querySelectorAll(':scope > path');
        if (!outline || hachure.getAttribute('fill') !== 'none') continue;
        const ends = hachure.getAttribute('d').split('M').filter(Boolean).flatMap(segment => {
            const nums = segment.match(/-?\d*\.?\d+(?:e-?\d+)?/gi).map(Number);
            return [[nums[0], nums[1]], [nums.at(-2), nums.at(-1)]];
        });
        const polygon = document.createElementNS(SVG_NS, 'polygon');
        polygon.setAttribute('points', convexHull(ends).map(p => p.join(',')).join(' '));
        polygon.setAttribute('fill', hachure.getAttribute('stroke'));
        hachure.replaceWith(polygon);
    }
}

function drawHandArrows(container) {
    for (const path of container.querySelectorAll('marker[id$="pointEnd"] path, marker[id$="pointStart"] path')) {
        const isStart = path.closest('marker').id.endsWith('pointStart');
        path.setAttribute('d', isStart ? HAND_ARROW_START : HAND_ARROW_END);
        path.style.fill = 'none';
        path.style.stroke = LINE_COLOR;
        path.style.strokeWidth = '1.4';
        path.style.strokeLinecap = 'round';
        path.style.strokeDasharray = 'none';
    }
}

/** 原始碼存在 data-mermaid-src，換主題時才能用同一份重畫 */
async function renderNodes(nodes) {
    for (const node of nodes) {
        node.removeAttribute('data-processed');
        node.textContent = node.dataset.mermaidSrc;
    }
    await mermaid.run({ nodes });
    for (const node of nodes) {
        drawHandArrows(node);
        const svg = node.querySelector('svg');
        if (!svg) continue;
        solidNodeFill(svg);
        addWobble(svg);
    }
}

async function renderMermaidCharts() {
    applyConfig();
    const blocks = Array.from(document.querySelectorAll('#chat pre code'));
    const nodes = [];
    for (const block of blocks) {
        if (block.classList.contains('custom-language-mermaid') || block.classList.contains('language-mermaid')) {
            const parent = block.parentElement;
            parent.classList.add('mermaid');
            parent.dataset.mermaidSrc = block.textContent;
            nodes.push(parent);
        }
    }

    const chatElement = document.getElementById('chat');
    const chatHeight = chatElement.scrollHeight;

    if (nodes.length > 0) {
        await renderNodes(nodes);
    }

    const scrollPosition = chatElement.scrollTop;
    const newChatHeight = chatElement.scrollHeight;
    const diff = newChatHeight - chatHeight;
    chatElement.scrollTop = scrollPosition + diff;
}

// 換主題、日夜切換會改 html／body 的屬性；等變動停下來再看顏色，真的變了才重畫已經畫好的圖
let themeTimer;
const themeObserver = new MutationObserver(() => {
    clearTimeout(themeTimer);
    themeTimer = setTimeout(() => {
        if (!applyConfig()) return;
        const drawn = Array.from(document.querySelectorAll('#chat .mermaid[data-mermaid-src]'));
        if (drawn.length > 0) renderNodes(drawn);
    }, 300);
});

jQuery(() => {
    applyConfig();
    themeObserver.observe(document.documentElement, { attributes: true });
    themeObserver.observe(document.body, { attributes: true });
});
