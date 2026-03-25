# main/services 目录约束

- 主进程的具体业务服务都放这里，按业务域拆目录。
- `main/index.ts` 只负责应用生命周期和装配，不要把具体业务逻辑继续堆进去。
- 如果某个能力需要调起 utility process，也必须先在这里做 bridge，再暴露给 preload。
