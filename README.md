English | [简体中文](README.zh-CN.md)

# Bilibili External Link Cleaner

A lightweight Tampermonkey userscript that detects and collapses Bilibili comments (and nested replies) containing non-whitelisted external links.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Install directly from [Greasy Fork](https://greasyfork.org/en/scripts/611863-bilibili-external-link-cleaner) (or open the raw `main.user.js` link manually).
3. Refresh any `https://www.bilibili.com/video*` page.

## Preview

<details open>
<summary>Collapsed (<code>ShowDomain: false</code>)</summary>

![Collapsed comments](./Preview-2.png)

</details>

<details open>
<summary>Expanded (click to toggle)</summary>

![Expanded comment](./Preview-1.png)

</details>

## Configuration

Edit the `Settings` object at the top of `main.user.js` to customize the behavior:

```javascript
const Settings = {
  Language: "zh",   // "zh" | "en"
  ScanDelay: 2000,  // Scan interval in ms
  ShowDomain: true, // Hide domains in collapsed text when false (streamer mode)

  Actions: {
    Highlight: true, // Turn flagged usernames red
    Hide: true,      // Collapse flagged comments with a click-to-toggle bar
  },

  WhitelistDomains: [
    "bilibili.com",
    "b23.tv",
    // Official Bilibili domains are included by default; add more here
  ],

  IgnoredExtensions: [
    "js", "ts", "py", "cpp", "lua", "luau",
    "json", "md", "txt", "log", "html", "css",
    "png", "jpg", "jpeg", "gif", "mp4", "zip", "exe",
  ],
}
```

| Option | Default | Description |
| --- | --- | --- |
| `Language` | `"zh"` | UI text language (`"zh"` or `"en"`). |
| `ScanDelay` | `2000` | Interval in milliseconds to scan newly loaded comments. |
| `ShowDomain` | `true` | Shows the detected domain in the collapsed bar; set `false` for streamer mode. |
| `Actions.Highlight` | `true` | Highlights the commenter's username in red. |
| `Actions.Hide` | `true` | Collapses the comment (and its replies) into a clickable toggle bar. |
| `WhitelistDomains` | Official Bilibili domains | Domains (and subdomains) that are never flagged. |
| `IgnoredExtensions` | Common file extensions | Prevents filenames like `node.js` or `console.log` from being treated as links. |
