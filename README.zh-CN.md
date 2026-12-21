<div align="center">

[English](README.md) · [繁體中文](README.zh-TW.md) · [简体中文](README.zh-CN.md)

# Mermaid（手绘版）for SillyTavern

**跟随酒馆主题变色的手绘风 Mermaid 图表扩展**

![Version](https://img.shields.io/github/manifest-json/v/iiimabbie/ST-Mermaid?label=version&color=8a5cf6)
![SillyTavern](https://img.shields.io/badge/SillyTavern-extension-e8a87c)
![License](https://img.shields.io/badge/license-AGPL--3.0-lightgrey)

[功能](#功能) · [安装方法](#安装方法) · [使用方法](#使用方法) · [授权](#授权) · [链接](#链接)

</div>

修改自官方 [SillyTavern/Extension-Mermaid](https://github.com/SillyTavern/Extension-Mermaid)，让聊天中的 [Mermaid](https://mermaid.js.org/) 代码块以手绘风格绘制，并自动套用当前的酒馆主题配色。

## 功能

- **手绘风格**：启用 Mermaid 手绘模式，搭配纯色节点底色（取代默认的条纹斜线）与开口手绘箭头。
- **跟随酒馆主题**：字体、文字、线条、节点与边框颜色直接读取当前酒馆主题变量；切换主题或日夜模式时，画面上的图表会自动重绘。
- **清爽版面**：连线文字以圆角胶囊呈现，子图保持透明底色避免手绘斜线干扰，外框为跟随主题色的圆角虚线卡片。

## 安装方法

1. 在 SillyTavern 中打开**扩展程序**，点击**安装扩展程序**。
2. 输入 `https://github.com/iiimabbie/ST-Mermaid` 并安装。
3. 确认已启用 **Mermaid（手繪版）**。

## 使用方法

在任意聊天消息中写入 `mermaid` 代码块即可。例如：

````markdown
```mermaid
graph TD
    A[Start] -->|Step 1| B[Process]
    A -->|Step 2| C[Branch]
    B --> D[Done]
    C --> D
```
````

实际渲染效果（示例搭配 Dried Petal Tea 主题）：

<img src="assets/preview.png" alt="手绘版 Mermaid 图表预览" width="320">

## 授权

- 本扩展沿用 AGPL-3.0 授权（修改自 [SillyTavern/Extension-Mermaid](https://github.com/SillyTavern/Extension-Mermaid)）。
- Mermaid 库采用 MIT 授权。

## 链接

- [Discord](https://discord.gg/P6kR5dpFVh)：提问与反馈问题
- [咖啡与烟｜C&C Notion](https://classy-christmas-5c1.notion.site/C-C-4188b3769594807babe7d3fd4074d118)：iiimabbie 的其他作品