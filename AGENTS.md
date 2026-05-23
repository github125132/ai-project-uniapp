# {{SUBREPO_APP_DIR}} 移动端

基于 uniapp 构建的移动端应用，面向现场工作人员和移动办公场景。

## 技术栈

- uniapp + Vue 3 + TypeScript
- Pinia 状态管理
- Wot Design Uni 组件库
- pnpm

## 目录结构约定

```text
src/
├── api/                    # 接口封装
│   └── {resource}.ts
├── pages/                  # 页面
│   └── {module}/
│       ├── index.vue       # 列表页
│       └── detail.vue      # 详情/表单页
├── components/             # 公共组件
├── hooks/                  # 组合式函数
├── store/                  # Pinia 状态管理
├── utils/                  # 工具函数
├── static/                 # 静态资源
└── App.vue
```

## 通用功能模块

移动端通常包含以下功能区域：

- **首页**：概览数据、快捷入口、待办提醒、公告
- **业务模块页面**：按项目需求扩展
- **个人中心**：个人信息、修改密码、关于、版本更新

## 编码规范

### 命名

- 页面文件、变量、方法使用英文命名
- 页面标题、按钮、表单标签、提示信息等用户可见内容使用中文

### 接口

- 接口对接后端 `{{API_PREFIX_APP}}/{功能}` 路径
- 使用项目统一封装的请求方法
- 涉及状态字段时，优先使用后端返回的 `status` + `statusName`

### 移动端特色

- 现场操作优先考虑拍照、定位、扫码、时间留痕能力
- 离线场景需要考虑数据缓存和同步策略
- 适配不同屏幕尺寸和安全区

## 展示文案与状态规范

- 页面、按钮、表单、提示、空状态、错误信息、状态标签等用户可见内容**必须使用中文**
- **禁止**将后端状态码、枚举名、英文编码直接展示给用户
- 状态、类型、结论等字段应展示后端返回的中文名或字典 `label`
- 提交接口时使用状态值 `value`，展示时使用中文 `label`
- 扫码、报告、培训学习等面向现场和外部人员的页面，状态含义必须清晰可读

## Git 远端管理

初始化命令模板：

```bash
git remote add origin "http://${GIT_INTERNAL_USER}@${GIT_INTERNAL_HOST}/{{GIT_INTERNAL_GROUP}}/{{SUBREPO_APP_DIR}}.git"
git config user.name  "$GIT_USER_NAME"
git config user.email "$GIT_USER_EMAIL"
```

当前默认分支：`master`

## 提交规范

与根仓一致：`{类型}: {模块}: {简述}`。类型见根仓 `docs/02-Git仓库初始化引导.md` 第 8 节。

## 禁止事项

- 不得在页面上出现用户不可理解的状态码或英文编码
- 不得绕过项目统一的请求封装
- 不得把业务状态映射散落在多个页面中
- 不得提交 `unpackage`、`node_modules`、日志文件
