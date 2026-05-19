# Skill智盒法律文档站点

本仓库提供 Skill智盒隐私政策和用户协议的静态 HTML 页面，可直接用于 GitHub Pages 或其他静态文件托管。

## 页面

- `index.html`：法律文档入口
- `privacy-policy.html`：隐私政策，中英文切换
- `user-agreement.html`：用户协议，中英文切换

语言切换支持：

- 页面按钮切换中文和英文
- `?lang=zh` 或 `?lang=en` 直接打开指定语言
- 用户选择会保存在浏览器本地

联系邮箱：<tomkuku588@gmail.com>

## GitHub Pages 部署

1. 将仓库推送到 GitHub。
2. 在仓库 Settings -> Pages 中选择 `main` 分支和 `/root` 目录。
3. 保存后访问 GitHub Pages 生成的地址。

## 本地验证

```bash
node tests/validate-static-pages.mjs
```
