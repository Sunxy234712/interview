// vue响应式更新和react状态更新 差异

/**
 * 1.触发方式
 * Vue依赖收集：getter/setter 隐士触发
 * React:setState 显式触发
 */

/**
 * 2.批处理机制
 * Vue: 以微任务为边界批量更新
 * React: 事件与异步任务中统一自动批处理，并使用flushSync手动强制更新
 */



/**
 * 3.更新细粒度
 * Vue: 默认组件定向更新，精确到具体组件
 * React: 自顶向下全量更新，需配合React.memo或useMemo优化来实现精准定向更新
 */





