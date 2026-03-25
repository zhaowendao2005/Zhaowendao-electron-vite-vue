# utilityprocess 目录约束

- 一个子进程一个目录，并且目录里必须有自己的 `entry` 入口。
- 每个子进程都必须在 `main/services` 下拥有对应 bridge 服务，渲染进程不能绕过主进程直连。
- 主进程和子进程之间使用 message 通讯；如果未来协议复杂，再在各自目录里补消息协议文件。
- 子进程日志统一复用 `utilityprocess/logger.ts`，不要在每个子进程里手写 `logger:write` 消息协议。
