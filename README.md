<div align="center">

[English](README.md) · [繁體中文](README.zh-TW.md) · [简体中文](README.zh-CN.md)

# Mermaid (Hand-Drawn) for SillyTavern

**Render hand-drawn Mermaid diagrams that follow your SillyTavern theme**

![Version](https://img.shields.io/github/manifest-json/v/iiimabbie/ST-Mermaid?label=version&color=8a5cf6)
![SillyTavern](https://img.shields.io/badge/SillyTavern-extension-e8a87c)
![License](https://img.shields.io/badge/license-AGPL--3.0-lightgrey)

[Features](#features) · [Installation](#installation) · [Usage](#usage) · [License](#license) · [Links](#links)

</div>

A fork of [SillyTavern/Extension-Mermaid](https://github.com/SillyTavern/Extension-Mermaid) that renders [Mermaid](https://mermaid.js.org/) code blocks in chat with a hand-drawn look and automatic theme matching.

## Features

- **Hand-drawn style**: Uses Mermaid's hand-drawn look with solid node fills (replacing striped hachure fills) and open two-stroke hand-drawn arrows.
- **Follows your theme**: Reads colors and fonts from the active SillyTavern theme variables and automatically redraws rendered diagrams when you switch themes or toggle light/dark mode.
- **Clean layout**: Edge labels render as rounded pills, subgraphs keep transparent backgrounds, and each diagram sits inside a rounded dashed card that matches the theme.

## Installation

1. In SillyTavern, open **Extensions** and click **Install extension**.
2. Enter `https://github.com/iiimabbie/ST-Mermaid` and install it.
3. Ensure **Mermaid（手繪版）** is enabled.

## Usage

Write a `mermaid` code block in any chat message. For example:

````markdown
```mermaid
graph TD
    A[Start] -->|Step 1| B[Process]
    A -->|Step 2| C[Branch]
    B --> D[Done]
    C --> D
```
````

Renders as (shown with the Dried Petal Tea theme):

<img src="assets/preview.png" alt="Hand-drawn Mermaid diagram preview" width="320">

## License

- This extension is licensed under the AGPL-3.0 license (forked from [SillyTavern/Extension-Mermaid](https://github.com/SillyTavern/Extension-Mermaid)).
- The Mermaid library is licensed under the MIT license.

## Links

- [Discord](https://discord.gg/P6kR5dpFVh): questions and bug reports
- [Coffee & Cigarettes (C&C) on Notion](https://classy-christmas-5c1.notion.site/C-C-4188b3769594807babe7d3fd4074d118): other works by iiimabbie