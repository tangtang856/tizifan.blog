# tizifan.blog — 机场节点知识库（纯 HTML + 原生 CSS 秒开版）

本项目已完全去除所有构建工具、打包器与第三方前端框架，采用 **纯语义 HTML + 单一原生 CSS（`css/style.css`）+ 极简原生搜索脚本** 实现。

## 核心特点

- **零构建依赖**：无 `node_modules`、无 Vite/Rollup/Astro、无重型 JS 框架，任意目录直接上传即可上线，页面秒开。
- **100% 严格相对路径**：全站所有 CSS、JS、图片、图标及站内跳转链接均使用标准相对路径（如 `css/style.css`、`../css/style.css`、`recommendations/index.html`、`../rankings.html`），**严禁使用 `/` 开头根绝对路径**。
- **本地双击（`file://` 协议）完美运行**：在电脑上直接双击 `index.html` 或任意子页面，样式、图片、站内跳转乃至站内搜索和标签筛选均可正常使用。
- **SEO & GEO 就绪**：每页独立 `title`、`meta description`、`canonical`（`https://tizifan.blog/...`）、Open Graph、JSON-LD 结构化数据，附带 `sitemap.xml` 与 `robots.txt`。

## 本地预览

无需启动任何服务器，直接在文件管理器中 **双击 `index.html`** 即可用浏览器打开完整站点并自由跳转全部栏目与文章。

## 目录与页面路径

| 栏目 / 页面 | 本地相对路径 | 上线后 URL |
| --- | --- | --- |
| 首页 | `index.html` | `https://tizifan.blog/` |
| 机场推荐 | `recommendations/index.html` | `https://tizifan.blog/recommendations/` |
| 机场排行 | `rankings.html` | `https://tizifan.blog/rankings.html` |
| 机场测评 | `reviews/index.html` | `https://tizifan.blog/reviews/` |
| 知识库 | `knowledge/index.html` | `https://tizifan.blog/knowledge/` |
| 使用教程 | `tutorials/index.html` | `https://tizifan.blog/tutorials/` |
| 博客文章 | `blog/index.html` | `https://tizifan.blog/blog/` |
| 标签索引 | `tags.html` | `https://tizifan.blog/tags.html` |
| 站内搜索 | `search.html` | `https://tizifan.blog/search.html` |
| 关于页面 | `about.html` | `https://tizifan.blog/about.html` |
| 联系页面 | `contact.html` | `https://tizifan.blog/contact.html` |
| 隐私说明 | `privacy.html` | `https://tizifan.blog/privacy.html` |
| 404 页面 | `404.html` | `https://tizifan.blog/404.html` |
| 站点地图 / Robots | `sitemap.xml` / `robots.txt` | `https://tizifan.blog/sitemap.xml` |

## 日常新增与维护

1. **新增文章**：复制 `templates/article-template.html` 或 `templates/review-template.html` 到对应栏目目录（如 `knowledge/`、`blog/`、`reviews/`），修改标题、正文与更新日期，并在对应栏目的 `index.html`、`js/search-data.js` 和 `sitemap.xml` 中追加一条记录即可。
2. **更新价格与状态**：直接编辑 `rankings.html`、首页速览卡片及对应 `reviews/*.html` 中的表格与状态标签。

## 部署到 `tizifan.blog`

直接将整个项目根目录上传至任意静态托管平台即可（无需填写构建命令）：
- **Cloudflare Pages**：直接拖拽上传文件夹，或连接 Git 仓库（构建命令留空，输出目录填 `.`），绑定 `tizifan.blog`。
- **Vercel / Netlify / GitHub Pages / Nginx**：直接指向根目录部署即可。
