# stores 目录约束

- 每个业务域一个目录，例如 `stores/chat`、`stores/app`。
- 同一业务域内部允许存在多组三件套：`*.store.ts`、`*.mock.ts`、`*.datasource.ts`。
- `store` 负责承接业务状态，优先代替页面里的业务型 `ref`。
- `mock` 只负责模拟数据和模拟读写，不要直接写 store。
- `datasource` 是 `mock / IPC / 其他数据来源 -> store` 的桥梁，未来要切数据来源时优先改这里。
