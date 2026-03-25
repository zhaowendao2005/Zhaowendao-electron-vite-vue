# preload/ipc 目录约束

- 一个业务域一个文件，例如 `app.ts`、`chat.ts`。
- 这里只负责把 `ipcRenderer.invoke` 之类的细节收口成业务 API。
- 渲染进程不要直接依赖 `ipcRenderer`，而是依赖这里导出的领域桥接对象。
