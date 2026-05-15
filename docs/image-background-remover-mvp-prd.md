# Image Background Remover MVP 需求文档

> 版本：v0.1  
> 产品阶段：MVP  
> 目标：快速上线一个可被 SEO 收录、可真实完成去背景任务、成本和滥用风险可控的在线图片去背景工具。

---

## 1. 产品概述

### 1.1 产品名称

暂定：

```text
Image Background Remover
```

### 1.2 产品定位

一个免费的在线图片去背景工具，用户无需安装软件、无需登录，即可上传图片，自动移除背景，并下载透明 PNG。

### 1.3 核心价值

- 快速移除图片背景
- 下载透明 PNG
- 支持商品图、头像、Logo、社交媒体图片等场景
- 不保存用户图片
- 无需注册即可使用基础功能

### 1.4 一句话描述

```text
Remove image backgrounds online and download transparent PNGs in seconds.
```

---

## 2. MVP 目标

### 2.1 业务目标

MVP 阶段主要验证：

1. SEO 页面能否获得自然流量
2. 用户是否愿意使用在线去背景工具
3. Remove.bg API 成本是否可控
4. 免费额度和防刷策略是否足够
5. 哪些场景页面更容易转化，例如商品图、头像、Logo

### 2.2 产品目标

MVP 只完成一个核心闭环：

```text
用户上传图片 → 自动去背景 → 预览结果 → 下载透明 PNG
```

### 2.3 非目标

MVP 暂不做：

- 登录系统
- 会员系统
- 在线支付
- 图片历史记录
- 批量处理
- 完整图片编辑器
- AI 背景生成
- 公开 API
- 自研抠图模型
- 图片长期存储

---

## 3. 目标用户

### 3.1 主要用户

#### 电商卖家

需求：制作商品白底图或透明背景图。

典型场景：

- Amazon / Shopify / Etsy 商品图
- 社交媒体商品展示
- 广告素材制作

#### 内容创作者

需求：快速处理头像、封面、贴纸素材。

典型场景：

- YouTube 缩略图
- TikTok / Instagram 素材
- 个人头像

#### 普通办公用户

需求：处理 Logo、签名、证件照、演示文稿图片。

典型场景：

- Logo 去白底
- PPT 素材处理
- 签名图片透明化

### 3.2 用户特征

- 希望快速完成任务
- 不想学习 Photoshop
- 不想安装软件
- 偏好免费工具
- 对隐私有一定关注
- 对结果质量有明确预期

---

## 4. 核心使用流程

### 4.1 主流程

```text
进入页面
  ↓
点击上传 / 拖拽上传图片
  ↓
前端校验图片格式和大小
  ↓
显示原图预览
  ↓
点击 Remove Background
  ↓
通过 Cloudflare Function 转发到 Remove.bg API
  ↓
返回透明 PNG
  ↓
页面展示处理结果
  ↓
用户下载 PNG
```

### 4.2 异常流程

#### 文件过大

提示：

```text
Image must be smaller than 8MB.
```

#### 格式不支持

提示：

```text
Please upload a JPG, PNG, or WEBP image.
```

#### API 处理失败

提示：

```text
Background removal failed. Please try another image.
```

#### 请求过于频繁

提示：

```text
You have reached the free usage limit. Please try again later.
```

---

## 5. 功能需求

## 5.1 首页上传工具

### 描述

首页首屏提供核心上传工具，用户进入页面即可开始使用。

### 功能点

- 支持点击上传
- 支持拖拽上传
- 支持移动端选择图片
- 上传前显示文件格式和大小限制
- 上传后显示原图预览
- 处理过程中显示 loading 状态
- 处理完成后显示结果图
- 支持重新上传

### 验收标准

- 用户可以在首页完成完整去背景流程
- 桌面端和移动端均可正常上传
- 拖拽上传在桌面端可用
- 上传错误有明确提示

---

## 5.2 图片格式和大小校验

### 支持格式

```text
JPG / JPEG
PNG
WEBP
```

### 大小限制

MVP 建议：

```text
最大 8MB
```

如 Cloudflare 或上游 API 限制更严格，可降为：

```text
最大 5MB
```

### 校验位置

必须同时在前端和后端校验。

### 验收标准

- 不支持的文件类型不能提交到后端
- 超过大小限制的文件不能提交到后端
- 后端不能只依赖前端校验

---

## 5.3 背景移除

### 描述

通过 Remove.bg API 完成图片背景移除。

### 技术方式

前端不直接调用 Remove.bg API。  
必须通过 Cloudflare Pages Function / Worker 转发请求，避免 API Key 暴露。

### 请求路径

```text
POST /api/remove-background
```

### 请求格式

```text
multipart/form-data
image: File
```

### 返回格式

成功时直接返回：

```text
image/png
```

### 响应头要求

```http
Content-Type: image/png
Cache-Control: no-store
```

### 验收标准

- API Key 不出现在前端代码中
- 成功时返回透明 PNG
- 失败时返回结构化错误 JSON
- 不保存原图和结果图

---

## 5.4 结果预览

### 描述

处理完成后，页面展示去背景后的图片。

### 功能点

- 展示透明 PNG 结果
- 使用棋盘格背景表示透明区域
- 支持原图和结果图对比
- 支持重新上传

### MVP 优先级

必做：

- 结果图预览
- 透明棋盘格背景

可选：

- Before / After 滑动对比

### 验收标准

- 用户能清楚看到处理结果
- 透明背景视觉上可识别
- 图片不会变形

---

## 5.5 下载功能

### 描述

用户可以下载处理后的透明 PNG。

### 文件名

默认：

```text
background-removed.png
```

可选优化：

```text
原文件名-removed.png
```

### 验收标准

- 点击下载按钮可下载 PNG
- 下载文件为透明背景 PNG
- 移动端浏览器可正常触发下载或打开图片

---

## 5.6 背景颜色选项

### MVP 范围

MVP 第一版必做透明背景。

可选增加：

- 白色背景
- 黑色背景
- 自定义纯色背景

### 推荐实现方式

背景换色优先在前端 Canvas 合成，避免额外调用 Remove.bg API。

### 优先级

```text
透明背景：P0
白色背景：P1
黑色背景：P2
自定义颜色：P2
```

---

## 5.7 防滥用和限流

### 描述

由于每次处理都会消耗 Remove.bg API 成本，必须做基础防刷。

### MVP 必做

- 后端文件大小限制
- 后端 MIME 类型检查
- Cloudflare Turnstile
- IP 维度限流
- API 错误处理

### 建议免费额度

MVP 初期：

```text
每 IP 每小时 3 次
```

或：

```text
每 IP 每天 3 次
```

根据成本和流量再调整。

### 验收标准

- 高频请求会被拒绝
- 机器人批量提交有基础拦截
- 超限提示清晰
- Remove.bg API Key 不可被前端获取

---

## 5.8 隐私说明

### 页面要求

必须提供 Privacy 页面。

### 核心文案

```text
We do not store your images. Uploaded images are sent to Remove.bg for background removal and discarded after processing.
```

### 禁止文案

不能写：

```text
Your images never leave your device.
```

原因：图片会发送给 Remove.bg API 处理。

### 验收标准

- 首页展示“不保存图片”的信任点
- Privacy 页面明确说明第三方处理方
- 不夸大隐私承诺

---

## 6. 页面需求

## 6.1 首页 `/`

### 目标

承载主工具和主要 SEO 流量。

### 页面模块

1. Hero 区
2. 上传工具
3. Before / After 示例
4. 使用步骤
5. 使用场景
6. 特性说明
7. FAQ
8. Footer

### Hero 文案

H1：

```text
Free Image Background Remover
```

Subtitle：

```text
Remove backgrounds from images online and download transparent PNGs in seconds.
```

CTA：

```text
Upload Image
```

Trust points：

```text
No signup required
No image storage
Transparent PNG download
Works with JPG, PNG and WEBP
```

---

## 6.2 SEO 场景页

### MVP 页面列表

```text
/image-background-remover
/remove-background-from-image
/remove-white-background
/make-background-transparent
/product-photo-background-remover
/profile-picture-background-remover
/logo-background-remover
/privacy
/terms
```

### 页面策略

每个 SEO 页面复用同一个上传工具组件，但定制：

- H1
- Title
- Meta description
- FAQ
- 使用场景文案
- 示例图片

### 验收标准

- 每个页面有唯一 Title
- 每个页面有唯一 H1
- 每个页面有唯一 Meta Description
- 页面可被搜索引擎索引
- 上传工具在每个页面可用或可跳转到首页工具区

---

## 7. 技术需求

## 7.1 推荐技术栈

```text
Vite + React + TypeScript
Tailwind CSS
Cloudflare Pages
Cloudflare Pages Functions
Remove.bg API
Cloudflare Turnstile
```

### 选择理由

- 部署简单
- 静态页面适合 SEO
- Function 可保护 API Key
- 成本低
- MVP 迭代速度快

---

## 7.2 推荐目录结构

```text
image-bg-remover/
├─ package.json
├─ wrangler.toml
├─ index.html
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx
│  ├─ components/
│  │  ├─ UploadDropzone.tsx
│  │  ├─ ResultPreview.tsx
│  │  ├─ BeforeAfterSlider.tsx
│  │  └─ Faq.tsx
│  ├─ lib/
│  │  ├─ validateImage.ts
│  │  └─ download.ts
│  └─ styles.css
├─ functions/
│  └─ api/
│     └─ remove-background.ts
├─ public/
│  ├─ robots.txt
│  └─ favicon.svg
└─ docs/
   └─ deployment.md
```

---

## 7.3 环境变量

Cloudflare Pages 中配置：

```text
REMOVE_BG_API_KEY
TURNSTILE_SECRET_KEY
```

如使用 Turnstile 前端站点密钥：

```text
VITE_TURNSTILE_SITE_KEY
```

注意：

```text
REMOVE_BG_API_KEY 只能在后端 Function 使用，不能暴露给前端。
```

---

## 7.4 API 需求

### Endpoint

```text
POST /api/remove-background
```

### 请求

```text
Content-Type: multipart/form-data
```

字段：

```text
image: File
turnstileToken?: string
```

### 成功响应

```http
HTTP/1.1 200 OK
Content-Type: image/png
Cache-Control: no-store
```

Body：PNG 二进制。

### 错误响应

```json
{
  "error": "IMAGE_TOO_LARGE",
  "message": "Image must be smaller than 8MB."
}
```

### 错误码

```text
INVALID_CONTENT_TYPE
MISSING_IMAGE
IMAGE_TOO_LARGE
UNSUPPORTED_IMAGE_TYPE
TURNSTILE_FAILED
RATE_LIMITED
REMOVE_BG_FAILED
INTERNAL_ERROR
```

---

## 7.5 存储策略

MVP 不保存图片。

### 原图

```text
不存储
```

### 结果图

```text
不存储
```

### 用户历史

```text
不存储
```

### 日志

日志中不得记录：

- 图片二进制内容
- 可访问的图片 URL
- 用户上传文件内容

---

## 8. SEO 需求

## 8.1 基础 SEO

每个页面必须有：

- 唯一 title
- 唯一 meta description
- 唯一 H1
- canonical URL
- Open Graph tags
- robots.txt
- sitemap.xml

## 8.2 FAQ Schema

首页和主要 SEO 页面建议加入 FAQ schema。

FAQ 主题：

- Is this background remover free?
- Do you store my images?
- What image formats are supported?
- Can I download a transparent PNG?
- Can I remove the white background from a logo?

## 8.3 页面性能

目标：

```text
Lighthouse Performance >= 90
LCP < 2.5s
CLS < 0.1
```

优化要求：

- 首屏工具快速加载
- 示例图压缩
- JS bundle 控制体积
- 图片懒加载

---

## 9. UI / UX 需求

## 9.1 视觉方向

工具优先，干净可信，不做过度 AI 风格。

建议风格：

- 白色 / 浅色背景
- 大上传区域
- 清晰 CTA
- 圆角卡片
- 少量渐变
- 明确的隐私和免费说明

## 9.2 响应式要求

必须支持：

- 桌面端
- 平板
- 移动端

移动端重点：

- 上传按钮足够大
- 结果预览不溢出
- 下载按钮清晰
- 错误提示可见

---

## 10. 数据分析需求

### 10.1 MVP 需要追踪的事件

建议使用 Cloudflare Web Analytics 或 Plausible。

事件：

```text
page_view
upload_started
upload_failed_validation
remove_background_started
remove_background_success
remove_background_failed
download_clicked
rate_limited
```

### 10.2 核心指标

```text
访问量
上传转化率
处理成功率
下载转化率
API 失败率
单次处理成本
限流触发次数
SEO 页面流量分布
```

---

## 11. 安全和合规需求

### 11.1 API Key 安全

- Remove.bg API Key 必须只保存在 Cloudflare 环境变量中
- 前端代码不得出现 API Key
- Git 仓库不得提交 `.env` 密钥

### 11.2 请求安全

- 限制请求方法为 POST
- 校验 Content-Type
- 校验文件大小
- 校验 MIME 类型
- 使用 Turnstile 防机器人
- 配置 IP 限流

### 11.3 隐私

- 不存储用户图片
- Privacy 页面说明第三方处理
- 不在日志中记录图片内容

---

## 12. 发布验收清单

### 功能验收

- [ ] 首页可以上传 JPG
- [ ] 首页可以上传 PNG
- [ ] 首页可以上传 WEBP
- [ ] 超大文件会被拒绝
- [ ] 非图片文件会被拒绝
- [ ] 成功返回透明 PNG
- [ ] 可以下载结果图
- [ ] 可以重新上传
- [ ] API 失败有错误提示
- [ ] 移动端可正常使用

### 安全验收

- [ ] 前端源码不包含 Remove.bg API Key
- [ ] 后端校验文件大小
- [ ] 后端校验文件类型
- [ ] 已配置 Turnstile
- [ ] 已配置 IP 限流
- [ ] 响应头包含 `Cache-Control: no-store`

### SEO 验收

- [ ] 首页 title / description 完成
- [ ] 每个 SEO 页面有唯一 H1
- [ ] 已生成 sitemap.xml
- [ ] 已配置 robots.txt
- [ ] 已配置 canonical
- [ ] 已加入 FAQ

### 性能验收

- [ ] Lighthouse Performance >= 90
- [ ] 移动端首屏可用
- [ ] 示例图片已压缩
- [ ] 无明显布局偏移

---

## 13. 优先级

## P0：MVP 必须完成

- 首页上传工具
- 图片格式和大小校验
- Remove.bg API 转发
- 透明 PNG 返回
- 结果预览
- 下载 PNG
- 错误提示
- 不保存图片
- Privacy / Terms 页面
- 基础 SEO metadata
- API Key 环境变量

## P1：上线前强烈建议

- Cloudflare Turnstile
- IP 限流
- Before / After 对比
- FAQ Schema
- sitemap.xml
- 主要 SEO 场景页
- Cloudflare Web Analytics

## P2：后续优化

- 白底 / 黑底 / 自定义颜色
- 更多 SEO 长尾页面
- 用户登录
- 高清下载
- 付费套餐
- 批量处理
- 自研模型降低成本

---

## 14. 里程碑

### Milestone 1：基础工具闭环

目标：本地可完成上传、去背景、预览、下载。

交付：

- 上传组件
- API Function
- Remove.bg 接入
- 结果预览
- 下载功能

### Milestone 2：上线准备

目标：可部署到 Cloudflare Pages。

交付：

- 环境变量配置
- 错误处理
- 文件校验
- Privacy / Terms
- robots.txt
- sitemap.xml

### Milestone 3：SEO MVP

目标：开始获取搜索流量。

交付：

- 首页 SEO 优化
- 主要场景页
- FAQ Schema
- 示例图和场景文案

### Milestone 4：防刷和数据

目标：控制 API 成本并观察转化。

交付：

- Turnstile
- IP 限流
- 数据分析事件
- 成本监控

---

## 15. 成功标准

MVP 上线后 2-4 周观察：

```text
自然搜索页面开始被索引
用户能完成上传和下载
处理成功率 >= 90%
下载转化率可被追踪
Remove.bg 成本可控
无明显滥用流量
```

更具体的初始目标：

```text
上传转化率：>= 10%
处理成功率：>= 90%
下载 / 成功处理转化率：>= 70%
API 失败率：< 5%
Lighthouse Performance：>= 90
```

---

## 16. 极简笔记版

```md
# Image Background Remover MVP

## 目标
做一个免费在线图片去背景工具：上传图片 → 去背景 → 预览 → 下载透明 PNG。

## 技术
- Vite + React + TypeScript
- Tailwind CSS
- Cloudflare Pages
- Cloudflare Pages Functions
- Remove.bg API
- Cloudflare Turnstile

## P0 功能
- 上传 / 拖拽图片
- 支持 JPG / PNG / WEBP
- 限制 5-8MB
- 后端转发 Remove.bg API
- 返回透明 PNG
- 结果预览
- 下载 PNG
- 错误提示
- 不保存图片
- Privacy / Terms

## 防刷
- API Key 只放后端环境变量
- 文件大小校验
- MIME 校验
- Turnstile
- IP rate limit
- 每 IP 每小时或每天 3 次

## SEO 页面
- /
- /image-background-remover
- /remove-background-from-image
- /remove-white-background
- /make-background-transparent
- /product-photo-background-remover
- /profile-picture-background-remover
- /logo-background-remover
- /privacy
- /terms

## 隐私文案
We do not store your images. Uploaded images are sent to Remove.bg for background removal and discarded after processing.

## 暂不做
- 登录
- 付费
- 历史记录
- 批量处理
- 图片编辑器
- 自研模型
```
