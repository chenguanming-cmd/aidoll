# Day 1 测试运行指南

## 🎯 测试目标

验证 Event Bus（事件总线）和 FSM（有限状态机）的集成是否正常工作。

---

## 🚀 快速开始

### 方法 1：使用专用测试页面（推荐）

1.  **在 HBuilderX 中运行项目**（运行到浏览器）

2.  **访问测试页面**：
    ```
    http://localhost:端口号/static/test_day1.html
    ```

3.  **点击"运行所有测试"按钮**

4.  **查看页面上的测试输出**（绿色 = 成功，红色 = 失败）

---

### 方法 2：在浏览器控制台运行

1.  **打开任意页面**（例如首页）

2.  **按 F12 打开浏览器开发者工具**

3.  **切换到 Console（控制台）标签**

4.  **在控制台输入以下代码**：
    ```javascript
    import('../U9_domain/login/tests/Day1Verification.ts').then(module => {
      module.Day1Verification.runAll();
    });
    ```

5.  **按 Enter 键执行**

---

## 📊 预期输出

成功运行后，你会看到类似以下的输出：

```
╔════════════════════════════════════════╗
║  Day 1 Verification Test Suite        ║
╚════════════════════════════════════════╝

=== Test 1: EventBus Basics ===
[EventBus] Subscribed to: sys:app:init
[EventBus] Subscribed to: sys:app:init
[EventBus] Publishing: sys:app:init { dpi: 2 }
[Handler1] Received: { dpi: 2 }
[Handler2] Received: { dpi: 2 }
[EventBus] Unsubscribed from: sys:app:init
[EventBus] Publishing: sys:app:init { dpi: 3 }
[Handler2] Received: { dpi: 3 }
✅ Test 1 Passed

=== Test 2: FSM Basic Transitions ===
[AppLifecycleFSM] Reset to None
Initial State: None
[AppLifecycleFSM] None -> S_Init (Bootstrap)
After Bootstrap: S_Init
[AppLifecycleFSM] S_Init -> S_Logging (LoginRequest)
After LoginRequest: S_Logging
[AppLifecycleFSM] S_Logging -> S_Ready (LoginSuccess)
After LoginSuccess: S_Ready
[AppLifecycleFSM] Debug Info:
  Current State: S_Ready (3)
  History: None -> S_Init -> S_Logging
  Is Valid: true
✅ Test 2 Passed

... (更多测试输出)

╔════════════════════════════════════════╗
║  ✅ All Tests Passed!                  ║
╚════════════════════════════════════════╝
```

---

## 🐛 故障排查

### 问题 1：模块加载失败

**错误信息**：`Failed to load module` 或 `Cannot find module`

**解决方案**：
*   确保项目已正确编译（Vite 需要先启动开发服务器）
*   检查文件路径是否正确
*   刷新浏览器并清除缓存（Ctrl + Shift + R）

### 问题 2：测试没有输出

**解决方案**：
*   确保浏览器控制台没有被过滤（Filter 输入框应为空）
*   检查 Console 级别设置（应显示 Info、Warn、Error）
*   尝试刷新页面重新运行

### 问题 3：测试失败（红色错误）

**解决方案**：
*   查看具体的错误信息
*   检查 `EventBus.ts` 和 `AppLifecycleFSM.ts` 是否正确创建
*   确认文件路径和导入路径是否匹配

---

## 📁 相关文件

*   测试入口：`U9_domain/login/tests/Day1Verification.ts`
*   事件总线：`U11_event/EventBus.ts`
*   状态机：`U9_domain/login/fsm/AppLifecycleFSM.ts`
*   测试页面：`static/test_day1.html`（新创建）

---

## ✅ 验收标准

所有 5 个测试都应该显示 `✅ Passed`：
1.  EventBus Basics（事件总线基础功能）
2.  FSM Basic Transitions（状态机基本转换）
3.  FSM Invalid Transitions（非法转换拦截）
4.  Login Failure Flow（登录失败流程）
5.  EventBus + FSM Integration（集成测试）
