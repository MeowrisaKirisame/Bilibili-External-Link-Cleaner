English | [简体中文](README.zh-CN.md)

# Bilibili External Link Cleaner

A lightweight Tampermonkey userscript that detects and collapses Bilibili comments (and nested replies) containing non-whitelisted external links.

### Preview

Collapsed (`ShowDomain: false`):

![Collapsed comments](./Preview-2.png)

Expanded (click to show/hide):

![Expanded comment](./Preview-1.png)

### Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Install directly from [Greasy Fork](https://greasyfork.org/en/scripts/611863-bilibili-external-link-cleaner) (or open the raw `main.user.js` link manually).
3. Refresh any `https://www.bilibili.com/video*` page.

### Configuration

You can customize the behavior by editing the `Settings` object at the top of `main.user.js`:

```javascript
const Settings = {
  Language: "zh",   // "zh" | "en"
  ScanDelay: 2000,  // Scan interval in ms
  ShowDomain: true, // Set false to hide domain names in collapsed text (streamer mode)

  WhitelistDomains: [
    "bilibili.com",
    "b23.tv",
    // Add trusted domains here (e.g. "github.com")
  ],

  IgnoredExtensions: [
    "js", "ts", "py", "cpp", "lua", "luau",
    "json", "md", "txt", "log", "html", "css",
    "png", "jpg", "jpeg", "gif", "mp4", "zip", "exe",
  ],

  Actions: {
    Highlight: true, // Turn flagged usernames red
    Hide: true,      // Collapse flagged comments with a click-to-toggle bar
  },
}
```

### Options Explained

- `Language`: UI text language (`"zh"` or `"en"`).
- `ScanDelay`: How often (in milliseconds) the script scans newly loaded comments.
- `ShowDomain`: Shows the detected domain in the collapsed bar when `true`; hides it when `false`.
- `WhitelistDomains`: Domains (and their subdomains) that will not be flagged. Official Bilibili domains are included by default.
- `IgnoredExtensions`: Common file extensions ignored so filenames like `node.js` or `console.log` are not treated as links.
- `Actions.Highlight`: Highlights the commenter's username in red.
- `Actions.Hide`: Collapses the comment (and its replies) into a clickable bar to show or hide it anytime.
