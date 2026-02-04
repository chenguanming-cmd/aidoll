// 全局事件类型定义
// 用于约束事件名称和事件数据结构

/**
 * 全局事件名称枚举
 */
export enum GlobalEventType {
    // 系统级事件
    APP_INIT = 'sys:app:init',
    APP_READY = 'sys:app:ready',
    APP_ERROR = 'sys:app:error',

    // 登录认证事件
    LOGIN_REQUESTED = 'login:requested',
    LOGIN_SUCCEEDED = 'login:succeeded',
    LOGIN_FAILED = 'login:failed',
    LOGOUT_REQUESTED = 'logout:requested',

    // 路由事件
    ROUTE_CHANGE = 'route:change',
    ROUTE_BEFORE_ENTER = 'route:before_enter',
    ROUTE_AFTER_LEAVE = 'route:after_leave',
}

/**
 * 事件数据类型映射
 */
export interface EventDataMap {
    [GlobalEventType.APP_INIT]: { dpi: number };
    [GlobalEventType.APP_READY]: { timestamp: number };
    [GlobalEventType.APP_ERROR]: { code: number; message: string };

    [GlobalEventType.LOGIN_REQUESTED]: { uid: number; token: string };
    [GlobalEventType.LOGIN_SUCCEEDED]: { uid: number; sessionId: string };
    [GlobalEventType.LOGIN_FAILED]: { errorCode: number; reason: string };
    [GlobalEventType.LOGOUT_REQUESTED]: Record<string, never>;

    [GlobalEventType.ROUTE_CHANGE]: { from: string; to: string };
    [GlobalEventType.ROUTE_BEFORE_ENTER]: { path: string };
    [GlobalEventType.ROUTE_AFTER_LEAVE]: { path: string };
}
