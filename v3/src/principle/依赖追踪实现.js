// 依赖追踪实现
// step1.初始化两个关键变量
let activeEffect = null; // 当前活动的副作用函数
let bucket = new WeakMap(); // 存储目标对象和其依赖的副作用函数

// step2.定义一个副作用函数(effect)
/**
 * 它的作用是：当一个响应式对象的属性被访问时，它会自动收集副作用函数，当属性值发生变化时，它会自动执行副作用函数。
 */
function effect(fn) {
  activeEffect = fn; //临时将fn标记为当前活动的副作用函数
  fn(); //执行时 会触发响应式对象的属性访问，从而收集副作用函数
  activeEffect = null; //收集完副作用函数后，将当前活动的副作用函数设置为null
}

// step3.get捕获器
/**
 * 原理：如果有activeEffect，说明当前副作用函数依赖这个属性，按target=>key=>set的结构将副作用函数存储到bucket中
 */

const state = new Proxy(
  { count: 0 },
  {
    // step3.创建响应式对象，通过 Proxy 的 get 捕获器实现依赖收集
    /**
     * 原理：如果有 activeEffect，说明当前副作用函数依赖这个属性，
     * 按 target => key => Set 的结构将副作用函数存储到 bucket 中
     * 数据结构：WeakMap(target) -> Map(key) -> Set(effects)
     */
    get(target, key) {
      // 只有存在活动副作用函数时才进行依赖收集
      if (activeEffect) {
        // 1. 取出当前 target 对应的 depsMap（存放该对象所有 key 的依赖集合）
        let depsMap = bucket.get(target);
        // 若不存在，则为该 target 新建一个 Map，并写入 bucket
        if (!depsMap) {
          bucket.set(target, (depsMap = new Map()));
        }
        // 2. 取出当前 key 对应的 deps（存放依赖该属性的所有副作用函数）
        let deps = depsMap.get(key);
        // 若不存在，则为该 key 新建一个 Set，并写入 depsMap
        if (!deps) {
          depsMap.set(key, (deps = new Set()));
        }
        // 3. 将当前活动的副作用函数加入依赖集合，完成依赖收集
        deps.add(activeEffect);
      }
      // 返回目标对象上对应属性的真实值
      return target[key];
    },
    // step4.set捕获器
    /**
     * 原理：当响应式对象的属性被修改时，会自动触发副作用函数重新执行
     */
    set(target, key, value) {
      target[key] = value; // 设置目标对象上对应属性的值
      // 取出当前 target 对应的 depsMap
      let depsMap = bucket.get(target);
      // 若不存在，则不进行任何操作
      if (!depsMap) return;
      // 取出当前 key 对应的 deps
      let deps = depsMap.get(key);
      // 若不存在，则不进行任何操作
      if (!deps) return;
      // 遍历 deps，执行所有副作用函数
      deps.forEach((fn) => fn());
      return true;
    },
  },
);

// vue3响应式原理总结
/**
 * 1. 依赖收集(track)：当一个响应式对象的属性被访问时，会自动收集副作用函数，按target=>key=>set的结构将副作用函数存储到bucket中
 * 2. 依赖触发(trigger)：当响应式对象的属性被修改时，会自动触发副作用函数重新执行
 * 3. 数据结构(bucket)：WeakMap(target) -> Map(key) -> Set(effects)
 */