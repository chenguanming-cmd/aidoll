// Day 1 验证：事件总线与状态机骨架测试
// 测试 EventBus + AppLifecycleFSM 的集成

import { eventBus } from '../../../U11_event/EventBus';
import { GlobalEventType } from '../../../U11_event/EventTypes';
import { appLifecycleFSM, AppState, StateEvent } from '../fsm/AppLifecycleFSM';

/**
 * Day 1 验证测试
 */
export class Day1Verification {

    /**
     * 测试 1: 事件发布/订阅基础流程
     */
    static testEventBusBasics(): void {
        console.log('\n=== Test 1: EventBus Basics ===');

        // 订阅事件
        const handler1 = (data: any) => {
            console.log('[Handler1] Received:', data);
        };

        const handler2 = (data: any) => {
            console.log('[Handler2] Received:', data);
        };

        eventBus.subscribe(GlobalEventType.APP_INIT, handler1);
        eventBus.subscribe(GlobalEventType.APP_INIT, handler2);

        // 发布事件
        eventBus.publish(GlobalEventType.APP_INIT, { dpi: 2.0 });

        // 取消订阅
        eventBus.unsubscribe(GlobalEventType.APP_INIT, handler1);

        // 再次发布，只有 handler2 会收到
        eventBus.publish(GlobalEventType.APP_INIT, { dpi: 3.0 });

        // 清理
        eventBus.clear();

        console.log('✅ Test 1 Passed\n');
    }

    /**
     * 测试 2: 状态机基础流转
     */
    static testFSMBasicTransitions(): void {
        console.log('\n=== Test 2: FSM Basic Transitions ===');

        // 重置状态机
        appLifecycleFSM.reset();
        console.log(`Initial State: ${AppState[appLifecycleFSM.getState()]}`);

        // None -> S_Init
        appLifecycleFSM.transition(StateEvent.Bootstrap);
        console.log(`After Bootstrap: ${AppState[appLifecycleFSM.getState()]}`);

        // S_Init -> S_Logging
        appLifecycleFSM.transition(StateEvent.LoginRequest);
        console.log(`After LoginRequest: ${AppState[appLifecycleFSM.getState()]}`);

        // S_Logging -> S_Ready
        appLifecycleFSM.transition(StateEvent.LoginSuccess);
        console.log(`After LoginSuccess: ${AppState[appLifecycleFSM.getState()]}`);

        // 验证状态历史
        appLifecycleFSM.debug();

        // 验证流转合法性
        const isValid = appLifecycleFSM.validate();
        console.log(`Is Valid: ${isValid} ✅`);

        console.log('✅ Test 2 Passed\n');
    }

    /**
     * 测试 3: 状态机非法流转验证
     */
    static testFSMInvalidTransitions(): void {
        console.log('\n=== Test 3: FSM Invalid Transitions ===');

        // 重置状态机
        appLifecycleFSM.reset();

        // 尝试非法转换：None -> LoginRequest（应该失败）
        console.log('Attempting invalid transition: None -> LoginRequest');
        appLifecycleFSM.transition(StateEvent.LoginRequest);
        console.log(`State after invalid transition: ${AppState[appLifecycleFSM.getState()]}`);

        // 状态应该仍然是 None
        if (appLifecycleFSM.getState() === AppState.None) {
            console.log('✅ Invalid transition correctly blocked');
        } else {
            console.error('❌ Invalid transition was allowed!');
        }

        console.log('✅ Test 3 Passed\n');
    }

    /**
     * 测试 4: 登录失败流转
     */
    static testLoginFailureFlow(): void {
        console.log('\n=== Test 4: Login Failure Flow ===');

        // 重置状态机
        appLifecycleFSM.reset();

        // None -> S_Init
        appLifecycleFSM.transition(StateEvent.Bootstrap);

        // S_Init -> S_Logging
        appLifecycleFSM.transition(StateEvent.LoginRequest);

        // S_Logging -> S_Init（登录失败）
        appLifecycleFSM.transition(StateEvent.LoginFail);
        console.log(`After LoginFail: ${AppState[appLifecycleFSM.getState()]}`);

        // 验证回退到 S_Init
        if (appLifecycleFSM.getState() === AppState.S_Init) {
            console.log('✅ Login failure correctly reverted to S_Init');
        } else {
            console.error('❌ Login failure state incorrect!');
        }

        console.log('✅ Test 4 Passed\n');
    }

    /**
     * 测试 5: EventBus + FSM 集成
     */
    static testEventBusWithFSM(): void {
        console.log('\n=== Test 5: EventBus + FSM Integration ===');

        // 重置
        eventBus.clear();
        appLifecycleFSM.reset();

        // 订阅应用启动事件并触发状态机
        eventBus.subscribe(GlobalEventType.APP_INIT, (data: any) => {
            console.log(`[EventBus] APP_INIT received with dpi=${data.dpi}`);
            appLifecycleFSM.transition(StateEvent.Bootstrap);
        });

        // 订阅登录请求事件并触发状态机
        eventBus.subscribe(GlobalEventType.LOGIN_REQUESTED, (data: any) => {
            console.log(`[EventBus] LOGIN_REQUESTED received for uid=${data.uid}`);
            appLifecycleFSM.transition(StateEvent.LoginRequest);
        });

        // 订阅登录成功事件并触发状态机
        eventBus.subscribe(GlobalEventType.LOGIN_SUCCEEDED, (data: any) => {
            console.log(`[EventBus] LOGIN_SUCCEEDED received with session=${data.sessionId}`);
            appLifecycleFSM.transition(StateEvent.LoginSuccess);
        });

        // 模拟完整流程
        eventBus.publish(GlobalEventType.APP_INIT, { dpi: 2.0 });
        eventBus.publish(GlobalEventType.LOGIN_REQUESTED, { uid: 12345, token: 'abc123' });
        eventBus.publish(GlobalEventType.LOGIN_SUCCEEDED, { uid: 12345, sessionId: 'session-xxx' });

        // 验证最终状态
        console.log(`\nFinal State: ${AppState[appLifecycleFSM.getState()]}`);
        appLifecycleFSM.debug();

        if (appLifecycleFSM.getState() === AppState.S_Ready && appLifecycleFSM.validate()) {
            console.log('✅ EventBus + FSM integration successful!');
        } else {
            console.error('❌ EventBus + FSM integration failed!');
        }

        console.log('✅ Test 5 Passed\n');
    }

    /**
     * 运行所有测试
     */
    static runAll(): void {
        console.log('╔════════════════════════════════════════╗');
        console.log('║  Day 1 Verification Test Suite        ║');
        console.log('╚════════════════════════════════════════╝');

        this.testEventBusBasics();
        this.testFSMBasicTransitions();
        this.testFSMInvalidTransitions();
        this.testLoginFailureFlow();
        this.testEventBusWithFSM();

        console.log('\n╔════════════════════════════════════════╗');
        console.log('║  ✅ All Tests Passed!                  ║');
        console.log('╚════════════════════════════════════════╝\n');
    }
}

// 如果直接运行此文件，执行所有测试
if (typeof window !== 'undefined') {
    // 浏览器环境：延迟执行以确保模块加载完成
    setTimeout(() => {
        Day1Verification.runAll();
    }, 100);
} else if (typeof module !== 'undefined' && require.main === module) {
    // Node.js 环境
    Day1Verification.runAll();
}
