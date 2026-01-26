# 如何将 aim.link 项目发布到公网 (Deployment Guide)

将您的 web 项目发布到互联网上非常简单。由于这是一个基于 Vite (React) 的现代前端项目，推荐使用以下两种最流行且对开发者友好的免费托管服务：**Vercel** 或 **Netlify**。

## 方案一：使用 Vercel (最推荐)
Vercel 是 React 和 Vite 应用的最佳托管平台之一，速度快且配置为零。

### 方法 A: 使用命令行 (CLI) - 推荐
不需要离开代码编辑器即可完成。

1. **安装 Vercel CLI** (如果尚未安装):
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**:
   ```bash
   npx vercel login
   ```
   (根据提示选择登录方式，如 GitHub 或 Email)

3. **部署项目**:
   在项目根目录下运行：
   ```bash
   npx vercel
   ```
   *   只需一路回车（Enter）确认默认设置即可。
   *   Build Command (构建命令): `npm run build` (默认识别正确)
   *   Output Directory (输出目录): `dist` (默认识别正确)

4. **更新生产环境** (以后每次修改后):
   ```bash
   npx vercel --prod
   ```

### 方法 B: 连接 GitHub 仓库
如果您已经将代码推送到 GitHub：
1. 访问 [vercel.com](https://vercel.com) 并登录。
2. 点击 **"Add New..."** -> **"Project"**。
3. 导入您的 GitHub 仓库。
4. 点击 **Deploy**。以后每次 `git push`，Vercel 会自动重新部署。

---

## 方案二：使用 Netlify
Netlify 也是一个非常优秀的静态网站托管服务。

### 方法 A: 拖拽部署 (最简单，无需命令行)
1. **本地构建项目**:
   在您的终端运行：
   ```bash
   npm run build
   ```
   这会在项目目录下生成一个 `dist` 文件夹。

2. **上传**:
   打开 [app.netlify.com](https://app.netlify.com)，注册/登录后，直接将您的 `dist` 文件夹拖拽到浏览器窗口中即可发布。

### 方法 B: 连接 GitHub
与 Vercel 类似，在 Netlify后台连接 GitHub 仓库，即可实现自动化部署。

---

## 方案三：传统服务器 (Nginx/Apache)
如果您有自己的云服务器 (阿里云/腾讯云/AWS):

1. **本地构建**:
   ```bash
   npm run build
   ```
2. **上传文件**:
   将 `dist` 文件夹内的**所有文件**上传到服务器的 Web 目录 (例如 `/var/www/html`)。
3. **配置 Nginx**:
   对于单页应用 (SPA)，需要配置 Nginx 将所有 404 请求指向 `index.html`，否则刷新页面会报错。
   ```nginx
   location / {
     try_files $uri $uri/ /index.html;
   }
   ```

---

## 常见问题
*   **构建失败?**: 确保先运行 `npm install` 安装所有依赖。
*   **页面空白?**: 如果部署在子路径 (如 `example.com/myapp/`)，需要在 `vite.config.js` 中设置 `base: '/myapp/'`。如果是根路径 (如 `aim.link`)，则无需修改。
