# 刘宝玉个人作品集网站

这是一个用于求职展示和个人品牌呈现的静态作品集网站。网站重点展示“品牌内容搭建 + 工业产品视觉 + 新媒体内容运营 + AIGC 创意应用”的综合设计能力。

## 文件结构

```text
portfolio-website/
  index.html                 中文版首页
  en.html                    英文版首页
  .nojekyll                  GitHub Pages 静态资源配置
  assets/
    css/style.css
    js/script.js
    images/
      hero/
      brand/
      media/
      ecommerce/
      catalog/
      ip/
      festival/
      exhibition/
      aigc/
    videos/
      ocrean.mp4
  docs/
    liubaoyu-resume.docx
    stord-ip-character-development.pdf
    stord-product-catalog-cn-2025.pdf
  README.md
```

## 本地预览

直接打开：

```text
C:/Users/PC/portfolio-website/index.html
C:/Users/PC/portfolio-website/en.html
```

也可以在 `C:/Users/PC/portfolio-website` 目录运行本地服务：

```bash
python -m http.server 8080
```

然后访问：

```text
http://localhost:8080/
http://localhost:8080/en.html
```

## 中英文切换

- 中文版入口：`index.html`
- 英文版入口：`en.html`
- 页面顶部导航和手机端菜单都已加入语言切换按钮。

## 替换图片与视频

保持文件名不变，直接覆盖对应文件即可：

```text
assets/images/hero/avatar-liubaoyu.jpg
assets/images/brand/stord-made-in-china-platform.png
assets/images/brand/stord-official-website.jpg
assets/images/brand/stord-taobao-store.jpg
assets/images/media/wechat-science-article.jpg
assets/images/media/wechat-selection-article.jpg
assets/images/ecommerce/product-main-01.png
assets/images/catalog/catalog-page-01.png
assets/images/ip/stord-robot-expression.png
assets/images/festival/dragon-boat-ai-poster.png
assets/images/exhibition/showroom-visual-01.jpg
assets/images/aigc/aigc-creative-01.png
assets/videos/ocrean.mp4
```

## 替换文档

```text
docs/liubaoyu-resume.docx
docs/stord-ip-character-development.pdf
docs/stord-product-catalog-cn-2025.pdf
```

当前“160页企业核心画册全案”模块使用：

```text
docs/stord-product-catalog-cn-2025.pdf
```

## 修改文字

中文文案在 `index.html`，英文文案在 `en.html`。建议按 section id 查找：

```text
#capabilities
#works
#case-brand
#case-media
#case-ecommerce
#case-catalog
#case-ip
#case-festival
#case-exhibition
#case-aigc
#method
#about
#contact
```

## GitHub Pages 部署

1. 新建 GitHub 仓库，例如 `liubaoyu-portfolio`。
2. 将 `C:/Users/PC/portfolio-website` 文件夹里的内容上传到仓库根目录。
3. 确认仓库根目录包含：

```text
index.html
en.html
.nojekyll
assets/
docs/
README.md
```

4. 打开仓库 `Settings -> Pages`。
5. Source 选择 `Deploy from a branch`。
6. Branch 选择 `main`，Folder 选择 `/root`。
7. 保存后等待 GitHub Pages 生成访问链接。

## Vercel / Netlify 部署

这是纯静态网站，不需要构建命令：

```text
Build Command: 留空
Output Directory: . 或留空
```

## 部署前检查

本次已检查：

- 中文版与英文版本地资源路径完整。
- 站内锚点跳转完整。
- 官网、中国制造网、淘宝店铺、两篇微信公众号文章等外部链接可访问。
- 新版画册 PDF 已复制到 `docs/stord-product-catalog-cn-2025.pdf`，并渲染检查通过。
