# 中药材GAP平台移动端

`gap-uniapp/` 是中药材GAP基地全流程服务平台的手机APP工程，基于 uniapp + Vue3 + TypeScript + Pinia + Wot Design Uni 构建。

## 基础能力

- 短信验证码登录，对接 `/app-api/member/auth/sms-login`
- 无感刷新 token，对接 `/app-api/member/auth/refresh-token`
- 用户信息、登出、WebSocket 自动连接与重连
- 请求封装、文件上传、字典缓存、扫码、拍照、定位、文件预览
- 公共主题变量、移动端页面样式、登录页、工作台、我的

## 开发命令

```bash
pnpm install
pnpm dev:h5
pnpm build:h5
pnpm type:check
```

## 环境变量

配置文件位于 `.env*`：

- `VITE_APP_NAME`：项目全称
- `VITE_APP_SHORT_NAME`：项目简称
- `VITE_API_BASE_URL`：后端 APP API 地址，默认 `http://localhost:48080/app-api`
- `VITE_WS_BASE_URL`：WebSocket 地址，默认 `ws://localhost:48080/ws`
- `VITE_TENANT_ENABLE`：是否启用 `tenant-id` 请求头，首版默认 `false`
- `VITE_TENANT_ID`：固定租户编号，启用租户时使用

## 接口约定

后端使用 ruoyi-vue-pro APP 接口风格，统一返回 `{ code, msg, data }`。移动端请求头使用：

```text
Authorization: Bearer {accessToken}
```
