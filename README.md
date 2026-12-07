# Vespergate · 暮门

一座中世纪哥特风的个人博客。手工编写的静态网站，没有框架、没有构建步骤、没有追踪脚本。

**线上地址：** <https://ch200812.github.io/>

![Vespergate](assets/img/og.jpg)

## 关于

Vespergate（暮门）是「守门人」的私人手记：关于石头、阴影、旧书、废墟，以及缓慢的注视。站点包含：

- 首页：全屏大教堂摄影、玫瑰窗装饰、精选文章、三篇近期手记
- 档案室：五篇长文，支持按主题筛选与全文搜索
- 文章页：阅读进度、首字下沉、边注、上一篇/下一篇、复制链接
- 关于页：守门人自述、写作信条、站点技术说明
- 影像与字体：完整的素材来源与许可说明
- 暗色「烛光」/ 浅色「羊皮纸」双主题
- RSS、站点地图、404 页面、SEO / Open Graph / JSON-LD
- 完整响应式布局与 `prefers-reduced-motion` 支持

## 本地预览

不需要安装任何依赖。在仓库根目录运行：

```bash
python -m http.server 8000
```

然后打开 <http://localhost:8000>。直接双击 `index.html` 也能看，但自托管字体在 `file://` 下可能被浏览器拦截，建议用本地服务器。

## 目录结构

```text
.
├── index.html                 # 首页
├── archive.html               # 档案室（筛选 + 搜索）
├── about.html                 # 关于守门人
├── credits.html               # 影像与字体来源
├── 404.html                   # 404
├── posts/                     # 五篇文章
│   ├── the-cathedral-is-a-machine-for-slowing-time.html
│   ├── a-field-guide-to-gargoyles.html
│   ├── the-book-of-hours-i-keep.html
│   ├── winter-at-the-cloister.html
│   └── the-devils-bible.html
├── assets/
│   ├── css/style.css          # 全部样式、主题变量与响应式
│   ├── js/site.js             # 主题、导航、筛选、进度、复制
│   ├── fonts/                 # 自托管拉丁字体（OFL）
│   └── img/                   # WebP 摄影、SVG 纹章与颗粒
├── favicon.svg
├── feed.xml                   # RSS
├── sitemap.xml
├── robots.txt
├── .nojekyll                  # 告诉 GitHub Pages 不要用 Jekyll
└── README.md
```

## 如何修改

### 改站名、简介、作者

直接搜索并替换：

- `Vespergate` → 你的站名
- `暮门` → 你的中文站名
- `守门人` / `The Keeper` → 你的署名
- `ch200812` → 你的 GitHub 用户名（页脚、关于页、feed 里的链接）
- `https://ch200812.github.io/` → 你的站点地址（`feed.xml`、`sitemap.xml`、各页 `<link rel="canonical">` 与 Open Graph）

### 写一篇新文章

1. 复制 `posts/the-devils-bible.html`，重命名为英文 slug，例如 `posts/my-new-post.html`。
2. 修改 `<title>`、`<meta name="description">`、`<link rel="canonical">`、`<meta property="og:*">`。
3. 修改文章头部的大标题、英文标题、分类、日期与阅读时间。
4. 替换 `<article class="prose article-prose">` 里的正文。首段使用 `<p class="lead">`，首字会自动下沉。
5. 边注放在 `<aside class="article-aside">` 的 `<ol class="notes">` 中；如需引用，在正文加入 `<sup class="ref"><a href="#note-1" id="ref-1">1</a></sup>`。
6. 在 `index.html` 和 `archive.html` 中加入卡片/条目，更新 `feed.xml` 与 `sitemap.xml`。

### 换主题色

打开 `assets/css/style.css`，修改顶部的 CSS 变量：

- `:root` 是暗色「烛光」主题
- `html[data-theme="light"]` 是浅色「羊皮纸」主题
- `--gold`、`--ruby`、`--ink`、`--line` 控制主要气质

### 换照片

替换 `assets/img/` 中同名 WebP 即可。建议保持：

- 首页竖图 `hero.webp`：4:5，约 1300 × 1625
- 精选 `featured.webp`：3:2，约 1500 × 1000
- 卡片 `card-*.webp`：4:5，约 900 × 1125
- 文章头图 `post-*.webp`：3:2，约 1800 × 1200

## 部署

站点已发布在 GitHub Pages，源为 `main` 分支根目录。

```bash
git clone https://github.com/ch200812/ch200812.github.io.git
cd ch200812.github.io
# 修改文件后
git add .
git commit -m "Update the chronicle"
git push
```

推送到 `main` 后，GitHub Pages 会自动重新构建。通常一两分钟内生效。

> 如果要在自己的账号下重建：创建名为 `<你的用户名>.github.io` 的公开仓库，把本仓库内容推到 `main`，然后在 **Settings → Pages** 选择 **Deploy from a branch**，分支 `main`，目录 `/ (root)`。

## 素材与许可

- 摄影：Pexels License，摄影师名单见 [`credits.html`](credits.html)
- 字体：UnifrakturCook、Cormorant Garamond、Cinzel，SIL Open Font License，已自托管
- 代码与文字：© 2026 Vespergate / 守门人。你可以自由修改用于自己的博客；如果整站照搬，请替换文字与署名。

---

No trackers. No algorithms. Just stone and light.
