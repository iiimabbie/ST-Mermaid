<div align="center">

[English](README.md) · [繁體中文](README.zh-TW.md) · [简体中文](README.zh-CN.md)

# Mermaid（手繪版）for SillyTavern

**跟著酒館主題變色的手繪風 Mermaid 圖表擴充**

![Version](https://img.shields.io/github/manifest-json/v/iiimabbie/ST-Mermaid?label=version&color=8a5cf6)
![SillyTavern](https://img.shields.io/badge/SillyTavern-extension-e8a87c)
![License](https://img.shields.io/badge/license-AGPL--3.0-lightgrey)

[功能](#功能) · [安裝方式](#安裝方式) · [使用方式](#使用方式) · [授權](#授權) · [連結](#連結)

</div>

修改自官方 [SillyTavern/Extension-Mermaid](https://github.com/SillyTavern/Extension-Mermaid)，讓聊天裡的 [Mermaid](https://mermaid.js.org/) 程式碼區塊以手繪風格繪製，並自動套用目前的酒館主題配色。

## 功能

- **手繪風格**：啟用 Mermaid 手繪模式，搭配純色節點底色（取代預設的條紋斜線）與開口手繪箭頭。
- **跟隨酒館主題**：字型、文字、線條、節點與邊框顏色直接讀取目前酒館主題變數；切換主題或日夜模式時，畫面上的圖表會自動重畫。
- **清爽版面**：連線文字以圓角膠囊呈現，子圖維持透明底色避免手繪斜線干擾，外框為跟隨主題色的圓角虛線卡片。

## 安裝方式

1. 在 SillyTavern 開啟**擴充功能**，點選**安裝擴充功能**。
2. 輸入 `https://github.com/iiimabbie/ST-Mermaid` 並安裝。
3. 確認已啟用 **Mermaid（手繪版）**。

## 使用方式

在任意聊天訊息中寫入 `mermaid` 程式碼區塊即可。例如：

````markdown
```mermaid
graph TD
    A[Start] -->|Step 1| B[Process]
    A -->|Step 2| C[Branch]
    B --> D[Done]
    C --> D
```
````

實際渲染效果（範例搭配 Dried Petal Tea 主題）：

<img src="assets/preview.png" alt="手繪版 Mermaid 圖表預覽" width="320">

## 授權

- 本擴充沿用 AGPL-3.0 授權（修改自 [SillyTavern/Extension-Mermaid](https://github.com/SillyTavern/Extension-Mermaid)）。
- Mermaid 函式庫採用 MIT 授權。

## 連結

- [Discord](https://discord.gg/P6kR5dpFVh)：提問與回報問題
- [咖啡與菸｜C&C Notion](https://classy-christmas-5c1.notion.site/C-C-4188b3769594807babe7d3fd4074d118)：iiimabbie 的其他作品