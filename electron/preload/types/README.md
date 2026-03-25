# preload/types 目录约束

- 这里只放预加载层对外暴露的类型定义，按业务域拆目录。
- 如果类型需要被 renderer / preload / main / utility process 共用，就继续下沉到 `public/sharedTypes`。
- 不要把 preload 专属类型反向塞进共享目录，避免不同进程边界变得混乱。
