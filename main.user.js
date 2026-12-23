// ==UserScript==
// @name              Bilibili External Link Cleaner
// @name:zh-CN        B站评论外链清理
// @namespace         https://github.com/MeowrisaKirisame/Bilibili-External-Link-Cleaner
// @version           0.7
// @description       Detect and collapse Bilibili comments containing external links
// @description:zh-CN 识别并折叠包含非白名单外链的B站评论
// @license           MIT
// @match             https://www.bilibili.com/video*
// @grant             none
// @downloadURL       https://update.greasyfork.org/scripts/611863/Bilibili%20External%20Link%20Cleaner.user.js
// @updateURL         https://update.greasyfork.org/scripts/611863/Bilibili%20External%20Link%20Cleaner.meta.js
// ==/UserScript==

// Configurations

const Settings = {
  Language: "zh",   // "zh" | "en"
  ScanDelay: 2000,  // (unit: ms)
  ShowDomain: false, // Hide domains in collapsed text when false (streamer mode)

  Actions: {
    Highlight: true,
    Hide: false,
  },

  WhitelistDomains: [

    // Core & International

    "bilibili.com",
    "bilibili.tv",
    "bilibili.cn",
    "bilibili.cc",
    "bilibili.net",
    "biliintl.com",

    // Short links

    "b23.tv",
    "acg.tv",
    "bili22.cn",
    "bili23.cn",
    "bili33.cn",
    "bili2233.cn",

    // Games, Comics & Pay

    "biligame.com",
    "biligame.net",
    "bilicomic.com",
    "bilicomics.com",
    "bilibilipay.com",
    "bilibilipay.cn",

    // API & Static CDN

    "biliapi.com",
    "biliapi.net",
    "hdslb.com",
    "acgvideo.com",
    "bilivideo.com",
    "bilivideo.cn",
    "bilivideo.net",
  ],

  IgnoredExtensions: [
    "js", "ts", "py", "cpp", "lua", "luau",
    "json", "md", "txt", "log", "html", "css",
    "png", "jpg", "jpeg", "gif", "mp4", "zip", "exe",
  ],
}

const Messages = {
  zh: {
    Hidden: function (Host) {
      return Settings.ShowDomain
        ? `已折叠外链评论（${Host}），点击查看`
        : "已折叠外链评论，点击查看"
    },
    Shown: function (Host) {
      return Settings.ShowDomain
        ? `已展开外链评论（${Host}），点击收起`
        : "已展开外链评论，点击收起"
    },
  },

  en: {
    Hidden: function (Host) {
      return Settings.ShowDomain
        ? `Collapsed external link (${Host}) — Click to show`
        : "Collapsed external link — Click to show"
    },
    Shown: function (Host) {
      return Settings.ShowDomain
        ? `Expanded external link (${Host}) — Click to hide`
        : "Expanded external link — Click to hide"
    },
  },
}

// Variables

const Variables = {
  SusComments: [],
}

// Functions

const Comments = { // Functions => Comments
  IsWhitelistedHost: function (Host) {
    const CleanHost = Host.toLowerCase().replace(/^www\./, "")

    return Settings.WhitelistDomains.some(function (Domain) {
      return CleanHost === Domain || CleanHost.endsWith(`.${Domain}`)
    })
  },

  IsIgnoredExtension: function (Host) {
    const Parts = Host.split(".")
    const Ext = Parts[Parts.length - 1]
    return Settings.IgnoredExtensions.includes(Ext)
  },

  NormalizeText: function (Text) {
    return Text
      .normalize("NFKC")
      .replace(/[\u200b-\u200d\ufeff]/g, "")
  },

  FindExternalHost: function (Text) {
    const CleanText = Comments.NormalizeText(Text)
    const FullUrlPattern = /https?:\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi
    const SepPattern = String.raw`(?:\.|[ \t]*[\[(【][ \t]*(?:\.|。|·|•|・|․|点|dot)[ \t]*[\])】][ \t]*|[ \t]*(?:[。·•・․]|点)[ \t]*|[ \t]+\.[ \t]+)`
    const ObfuscatedDomainPattern = new RegExp(
      `(?<![A-Za-z0-9_-])(?<![A-Za-z0-9]\\.)((?:[a-z0-9-]+${SepPattern}){2,}[a-z]{2,})(?![A-Za-z0-9-])(?!\\.[A-Za-z0-9])`,
      "g"
    )
    const StandardDomainPattern = /(?<![A-Za-z0-9_-])(?<![A-Za-z0-9]\.)([a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,})(?![A-Za-z0-9-])(?!\.[A-Za-z0-9])/g
    const SepRegex = new RegExp(SepPattern, "g")

    for (const Match of CleanText.matchAll(FullUrlPattern)) {
      const Host = Match[1].toLowerCase()
      if (!Comments.IsWhitelistedHost(Host)) return Host
    }

    const TextWithoutUrls = CleanText.replace(/https?:\/\/[a-z0-9.-]+(?::\d+)?(?:[/?#][^\s\u4e00-\u9fa5]*)?/gi, " ")
    let RemainingText = TextWithoutUrls

    for (const Match of TextWithoutUrls.matchAll(ObfuscatedDomainPattern)) {
      const Host = Match[1].replace(SepRegex, ".")
      if (!Comments.IsIgnoredExtension(Host) && !Comments.IsWhitelistedHost(Host)) return Host
      RemainingText = RemainingText.slice(0, Match.index) + " ".repeat(Match[0].length) + RemainingText.slice(Match.index + Match[0].length)
    }

    for (const Match of RemainingText.matchAll(StandardDomainPattern)) {
      const Host = Match[1]
      if (Comments.IsIgnoredExtension(Host)) continue
      if (!Comments.IsWhitelistedHost(Host)) return Host
    }

    return null
  },

  DetectAds: function (Element, Text, IsReply) {
    if (!Element || !Text) return

    const Host = Comments.FindExternalHost(Text)
    if (!Host) return

    const Comment = {
      Element: Element,
      Text: Text,
      Host: Host,
      IsReply: IsReply,
    }

    Variables.SusComments.push(Comment)
    Comments.Handle(Comment)
  },

  HighlightUserName: function (Comment) {
    if (!Comment) return

    const UserName = Comment.Element.shadowRoot
      ?.querySelector("bili-comment-user-info")?.shadowRoot
      ?.querySelector("a")

    if (UserName) { UserName.style.color = "red" }
  },

  CollapseComment: function (Comment) {
    const Element = Comment.Element
    if (!Element.parentNode) return

    const Lang = Messages[Settings.Language] || Messages.zh
    const RepliesBox = Comment.IsReply ? null : (Element.parentNode.querySelector("#replies") || Element.parentNode.querySelector("bili-comment-replies-renderer"))

    let IsHidden = true
    Element.style.display = "none"
    if (RepliesBox) { RepliesBox.style.display = "none" }

    const Bar = document.createElement("div")
    Bar.style.marginLeft = Comment.IsReply ? "34px" : "80px"
    Bar.style.padding = "10px 0"
    Bar.style.color = "#9499a0"
    Bar.style.fontSize = "13px"
    Bar.style.cursor = "pointer"
    Bar.style.userSelect = "none"
    Bar.textContent = Lang.Hidden(Comment.Host)

    Bar.addEventListener("mouseenter", function () {
      Bar.style.color = "#00aeec"
    })

    Bar.addEventListener("mouseleave", function () {
      Bar.style.color = "#9499a0"
    })

    Bar.addEventListener("click", function () {
      IsHidden = !IsHidden
      Element.style.display = IsHidden ? "none" : ""
      if (RepliesBox) { RepliesBox.style.display = IsHidden ? "none" : "" }

      Bar.textContent = IsHidden ? Lang.Hidden(Comment.Host) : Lang.Shown(Comment.Host)
    })

    Element.parentNode.insertBefore(Bar, Element)
  },

  Handle: function (Comment) {
    if (Settings.Actions.Highlight) { Comments.HighlightUserName(Comment) }
    if (Settings.Actions.Hide) { Comments.CollapseComment(Comment) }
  },

  ScanOne: function (Element, IsReply) {
    if (!Element) return
    if (Element.dataset.checked === "true") return

    const RichText = Element.shadowRoot?.querySelector("bili-rich-text")
    const Text = RichText?.shadowRoot?.querySelector("#contents")?.textContent
    if (!Text) return

    Element.dataset.checked = "true"
    Comments.DetectAds(Element, Text, IsReply)
  },

  Scan: function () {
    const BiliComments = document.querySelector("#commentapp > bili-comments")
    if (!BiliComments || !BiliComments.shadowRoot) return

    const Threads = BiliComments.shadowRoot.querySelectorAll("#feed > bili-comment-thread-renderer")
    if (!Threads) return

    for (const Thread of Threads) {
      const MainComment = Thread.shadowRoot?.querySelector("#comment")
      Comments.ScanOne(MainComment, false)

      const RepliesBox = Thread.shadowRoot?.querySelector("bili-comment-replies-renderer")
      const Replies = RepliesBox?.shadowRoot?.querySelectorAll("bili-comment-reply-renderer")
      if (!Replies) continue

      for (const Reply of Replies) {
        Comments.ScanOne(Reply, true)
      }
    }
  },
}

// Timers

setInterval(Comments.Scan, Settings.ScanDelay)
