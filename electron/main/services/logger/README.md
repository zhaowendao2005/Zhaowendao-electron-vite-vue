# logger 服务约束

- 日志统一由主进程 `logger` 服务输出，底层使用 `electron-log`。
- renderer 和 utility process 都不要直接写本地日志文件，而是把日志送回主进程。
- 日志等级规范：
  - `error`：功能失败、异常抛出、必须立即关注的问题。
  - `warn`：已降级但仍可继续运行的问题，例如 fallback、生效异常、配置缺失。
  - `info`：关键生命周期和重要业务节点，例如启动、窗口创建、服务注册、核心动作完成。
  - `verbose`：较详细但仍有稳定价值的流程记录，适合排查复杂链路。
  - `debug`：主要给开发期定位问题使用的调试信息，通常包含入参和中间状态。
  - `silly`：高频、细颗粒度、通常只在重度排查时才开启。
- 默认建议：
  - `dev` 使用 `debug`
  - `build:desktop` 使用 `info`
  - `release:win` 使用 `warn`
