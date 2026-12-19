[English](README.md) | 简体中文

# B站评论外链清理 (Bilibili External Link Cleaner)

一个轻量级 Tampermonkey 油猴脚本，用于识别并折叠包含非白名单外链的 B 站评论及楼中楼回复。

### 预览

折叠状态（`ShowDomain: false`）：

![折叠效果](./Preview-2.png)

展开状态（点击可随时展开/收起）：

![展开效果](./Preview-1.png)

### 安装

1. 在浏览器中安装 [Tampermonkey](https://www.tampermonkey.net/)。
2. 前往 [Greasy Fork](https://greasyfork.org/zh-CN/scripts/611863-bilibili-external-link-cleaner) 一键安装（或手动打开 `main.user.js` 的 Raw 链接安装）。
3. 刷新任意 `https://www.bilibili.com/video*` 页面即可生效。

### 配置

可以直接编辑 `main.user.js` 顶部的 `Settings` 对象来自定义行为：

```javascript
const Settings = {
  Language: "zh",   // "zh" | "en"
  ScanDelay: 2000,  // 扫描间隔（毫秒）
  ShowDomain: true, // 设为 false 可隐藏折叠提示中的域名（主播模式）

  WhitelistDomains: [
    "bilibili.com",
    "b23.tv",
    // 在此添加信任的域名（例如 "github.com"）
  ],

  IgnoredExtensions: [
    "js", "ts", "py", "cpp", "lua", "luau",
    "json", "md", "txt", "log", "html", "css",
    "png", "jpg", "jpeg", "gif", "mp4", "zip", "exe",
  ],

  Actions: {
    Highlight: true, // 将命中评论的用户名标红
    Hide: true,      // 折叠命中评论并显示可点击展开的提示条
  },
}
```

### 配置项说明

- `Language`：界面提示语言（`"zh"` 或 `"en"`）。
- `ScanDelay`：扫描新加载评论的时间间隔（单位：毫秒）。
- `ShowDomain`：设为 `true` 时在折叠条中显示识别到的域名；设为 `false` 时隐藏域名。
- `WhitelistDomains`：放行的白名单域名（含其所有子域名），默认已内置 B 站官方域名。
- `IgnoredExtensions`：忽略的常见文件后缀，避免将 `node.js`、`console.log` 等代码或文件名误判为外链。
- `Actions.Highlight`：将外链评论者的用户名标红。
- `Actions.Hide`：折叠外链评论（及对应楼中楼回复），点击提示条可随时展开或收起。
