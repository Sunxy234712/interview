# Vue 3 全家桶

基于 Vite 的 Vue 3 起步项目，包含：

- Vue 3
- Vue Router 4
- Pinia
- Axios
- Element Plus（按需自动引入）

## 命令

```bash
npm install
npm run dev
npm run build
```

开发地址默认是 `http://localhost:5173`。

## 目录

```
src/
  api/           接口封装
  directives/    全局自定义指令（如 v-copy）
  router/        路由
  stores/        Pinia 仓库
  utils/request  Axios 实例与拦截器
  views/         页面
    demoCode/    Vue 3 练习页，访问 /demo/文件名
```
