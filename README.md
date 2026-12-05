# FanHua Chemical B2B Website

资料驱动的英文洗护工厂独立站，包含 Next.js 前台、Payload CMS 管理后台、PostgreSQL 数据库、草稿/发布、媒体、SEO、WhatsApp 点击统计和手工询盘管理。

未核实的产品、工厂数据、证书和文章不会自动公开。项目目前是本地预览交付；公司英文全称、地址、正式域名、真实产品与实拍素材仍需补齐后才能生产发布。

## 本地启动

```bash
cp .env.example .env
docker compose up -d postgres
npm ci
npm run dev
```

访问：

- 网站：http://localhost:3000
- 后台：http://localhost:3000/admin

第一次进入后台会创建首个管理员。随后运行 `npm run seed`，幂等写入已确认的分类、FAQ、联系方式与首页文字；不会创建假产品、工厂数字、证书或文章。

## 常用命令

```bash
npm run dev
npm run seed
npm run generate:types
npm run build
npm run check
```

## 目录

- `src/app/(frontend)`：公开网站、多页面、sitemap、robots。
- `src/app/(payload)`：Payload 后台与 API。
- `src/collections`：用户、媒体、产品、分类、方案、文章、FAQ、工厂、证书、询盘与点击事件。
- `src/globals`：站点设置和首页内容。
- `src/scripts/seed.ts`：安全、幂等的确认内容种子。
- `docs/ADMIN-GUIDE.md`：后台操作。
- `docs/DEPLOYMENT.md`：生产部署、对象存储与备份。
- `VALIDATION.md`：实际验证记录。

## 关键规则

- 公开产品必须同时为 published、`contentVerified=true`、`isPlaceholder=false`。
- 工厂数据和证书必须 verified + published。
- WhatsApp 点击由 `/api/whatsapp-click` 单独记录；真实询盘需运营在后台手工登记。
- `media/` 仅用于本地持久开发。生产设置 `S3_*` 后使用官方 S3/R2 适配器。
- 所有密钥仅放服务端环境变量，不使用 `NEXT_PUBLIC_*`。

完整运营与部署说明见 [后台指南](docs/ADMIN-GUIDE.md) 和 [部署指南](docs/DEPLOYMENT.md)。
# fhshampoo-website
