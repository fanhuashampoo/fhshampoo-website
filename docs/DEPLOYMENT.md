# 部署、媒体与备份

## 生产要求

- Node.js 20.18.1+（当前锁定 Next.js 16.3.3 / Payload 3.90.2）。
- 持久 PostgreSQL 数据库；不要在生产启动时自动重置数据库。
- S3 兼容对象存储（AWS S3、Cloudflare R2 等），通过 `.env.example` 中的 `S3_*` 变量启用。未配置时的 `media/` 目录只适合本地开发。
- HTTPS、正式 `PUBLIC_SITE_URL`、高强度 `PAYLOAD_SECRET`。

## 发布流程

1. 备份数据库和对象存储。
2. 安装锁定依赖：`npm ci`。
3. 生成并审查迁移：`npm run payload migrate:create`。
4. 在生产数据库执行：`npm run payload migrate`。
5. 构建：`npm run build`；启动：`npm start`。
6. 核对正式域名、WhatsApp、邮箱、公开地址、真实产品、证书与媒体。

## 备份与恢复

- PostgreSQL：定期 `pg_dump`，恢复演练使用隔离数据库执行 `pg_restore`。
- 媒体：开启对象存储版本控制或定期复制整个 bucket；数据库备份与媒体备份使用同一时间点标签。
- 恢复后检查产品主图、证书权限、草稿隔离、询盘访问权限和 WhatsApp 点击写入。
