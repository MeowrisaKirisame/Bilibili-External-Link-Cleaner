[English](README.md) | 简体中文

# B站评论外链清理 (Bilibili External Link Cleaner)

一个轻量级 Tampermonkey 油猴脚本，用于识别并折叠包含非白名单外链的 B 站评论及楼中楼回复。

## 安装

1. 在浏览器中安装 [Tampermonkey](https://www.tampermonkey.net/)。
2. 前往 [Greasy Fork](https://greasyfork.org/zh-CN/scripts/611863-bilibili-external-link-cleaner) 一键安装（或手动打开 `main.user.js` 的 Raw 链接安装）。
3. 刷新任意 `https://www.bilibili.com/video*` 页面即可生效。

## 预览

<details open>
<summary>折叠状态（<code>ShowDomain: false</code>）</summary>

![折叠效果](./Preview-2.png)

</details>

<details open>
<summary>展开状态（点击可随时展开或收起）</summary>

![展开效果](./Preview-1.png)

</details>

## 配置

直接编辑 `main.user.js` 顶部的 `Settings` 对象即可自定义行为：

```javascript
const Settings = {
  Language: "zh",   // "zh" | "en"
  ScanDelay: 2000,  // 扫描间隔（毫秒）
  ShowDomain: true, // 设为 false 可隐藏折叠提示中的域名（主播模式）

  Actions: {
    Highlight: true, // 将命中评论的用户名标红
    Hide: true,      // 折叠命中评论并显示可点击展开的提示条
  },

  WhitelistDomains: [
    "bilibili.com",
    "b23.tv",
    // 默认已内置 B 站官方域名，可按需继续添加
  ],

  IgnoredExtensions: [
    "js", "ts", "py", "cpp", "lua", "luau",
    "json", "md", "txt", "log", "html", "css",
    "png", "jpg", "jpeg", "gif", "mp4", "zip", "exe",
  ],
}
```

| 配置项 | 默认值 | 说明 |
| --- | --- | --- |
| `Language` | `"zh"` | 界面提示语言（`"zh"` 或 `"en"`）。 |
| `ScanDelay` | `2000` | 扫描新加载评论的间隔（单位：毫秒）。 |
| `ShowDomain` | `true` | 是否在折叠条中显示域名；设为 `false` 可隐藏域名（主播模式）。 |
| `Actions.Highlight` | `true` | 将外链评论者的用户名标红。 |
| `Actions.Hide` | `true` | 折叠外链评论及楼中楼回复，点击提示条可展开/收起。 |
| `WhitelistDomains` | B 站官方域名 | 白名单域名（含子域名），命中后放行不折叠。 |
| `IgnoredExtensions` | 常见文件后缀 | 避免把 `node.js`、`console.log` 等代码或文件名误判为外链。 |
