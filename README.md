# 待办工作台 · Vercel 部署版

## 项目结构
```
todo-vercel/
├── index.html        # 前端页面（原样式不变，改成了从 /api/tasks 读写数据）
├── api/
│   └── tasks.js       # 后端接口（Vercel Serverless Function）
└── package.json
```

## 部署步骤

### 1. 准备代码仓库
把这个文件夹上传到 GitHub（新建一个仓库，比如 `my-todo`），或者直接用 Vercel CLI 部署（见下方"不用 GitHub"部分）。

### 2. 在 Vercel 创建项目
1. 打开 https://vercel.com ，用 GitHub 账号登录
2. 点 "Add New" → "Project"，选择你刚才建的仓库
3. Framework Preset 选 "Other"，其他保持默认，点 Deploy

### 3. 开通 Vercel KV（用来存任务数据）
1. 部署完成后，进入项目页面，点顶部 "Storage" 标签
2. 点 "Create Database" → 选 "KV"（基于 Redis），起个名字，创建
3. 创建后点 "Connect Project"，选你刚部署的这个项目 → 会自动把 KV 相关的环境变量（`KV_REST_API_URL` 等）注入到项目里，不用你手动填

### 4. 设置访问密钥（防止陌生人访问到你的待办）
1. 项目页面 → Settings → Environment Variables
2. 新增一条：Name 填 `TODO_TOKEN`，Value 填一个你自己记得住的随机字符串（比如密码）
3. 保存后，回到 Deployments 标签，对最新一次部署点 "Redeploy"（环境变量要重新部署才生效）

### 5. 打开使用
部署完成后 Vercel 会给一个 `https://your-project.vercel.app` 的地址。
- 手机和电脑都打开这个地址
- 第一次打开会弹窗要求输入密钥，填第 4 步里设置的 `TODO_TOKEN` 的值
- 之后浏览器会记住，不用每次都填（除非清了浏览器数据）

如果不想设密钥（比如只有自己知道这个网址），Environment Variables 里不设置 `TODO_TOKEN` 就行，打开时密钥弹窗直接留空点确定即可。

## 不用 GitHub，本地直接部署
```bash
npm i -g vercel
cd todo-vercel
vercel        # 第一次会引导你登录 + 关联项目
vercel --prod # 部署到正式环境
```
KV 数据库和环境变量仍然要去 Vercel 网站上按第 3、4 步配置一次。

## 想换个自定义域名
项目页面 → Settings → Domains，加一个你自己的域名，按提示在你的域名服务商那边加一条 CNAME 记录即可，Vercel 会自动签发 HTTPS 证书。

## 想加到手机主屏幕（像个 App 一样用）
- iPhone：Safari 打开网址 → 分享 → "添加到主屏幕"
- Android：Chrome 打开网址 → 右上角菜单 → "添加到主屏幕"
