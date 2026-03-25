# sharedTypes 目录约束

- 这里只放跨进程共享的核心类型。
- 当前模板默认用于 renderer / preload / main / utility process 共享。
- 如果一个类型只在某个单独模块内部生效，就不要为了“统一”而硬塞进这里。
