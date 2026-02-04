/**
 * U7_utils/StorageMapper.ts
 * LocalStorage 字段编码工具
 * 
 * 功能：
 * 1. 自动将字段名编码为 FID 存储
 * 2. 读取时自动解码
 * 3. 支持批量操作
 * 4. 完全透明，使用简单
 */

import { FieldMapper } from './FieldMapper';

/**
 * LocalStorage 字段编码工具类
 */
export class StorageMapper {

    /**
     * 保存数据（自动编码字段名）
     * @param key - 业务字段名（如 'phoneNumber'）
     * @param value - 要保存的值
     * @param moduleId - 模块ID（如 'P_0'）
     */
    static setItem(
        key: string,
        value: any,
        moduleId: string
    ): void {
        const mapping = FieldMapper[moduleId];

        if (!mapping) {
            console.warn(`[StorageMapper] 未找到映射规则: ${moduleId}，使用原字段名`);
            localStorage.setItem(key, JSON.stringify(value));
            return;
        }

        // 使用 FID 作为 storage key
        const encodedKey = mapping[key] || key;

        if (encodedKey !== key) {
            console.log(`[StorageMapper] 保存编码: ${key} → ${encodedKey}`);
        }

        localStorage.setItem(encodedKey, JSON.stringify(value));
    }

    /**
     * 读取数据（自动解码字段名）
     * @param key - 业务字段名
     * @param moduleId - 模块ID
     * @returns 解析后的值
     */
    static getItem<T = any>(
        key: string,
        moduleId: string
    ): T | null {
        const mapping = FieldMapper[moduleId];

        if (!mapping) {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        }

        // 使用 FID 读取
        const encodedKey = mapping[key] || key;
        const raw = localStorage.getItem(encodedKey);

        return raw ? JSON.parse(raw) : null;
    }

    /**
     * 删除数据
     * @param key - 业务字段名
     * @param moduleId - 模块ID
     */
    static removeItem(key: string, moduleId: string): void {
        const mapping = FieldMapper[moduleId];
        const encodedKey = mapping?.[key] || key;
        localStorage.removeItem(encodedKey);
    }

    /**
     * 清除指定模块的所有数据
     * @param moduleId - 模块ID
     * @param prefix - 可选的key前缀
     */
    static clearModule(moduleId: string, prefix?: string): void {
        const mapping = FieldMapper[moduleId];
        if (!mapping) return;

        Object.keys(mapping).forEach(key => {
            const encodedKey = mapping[key];
            const storageKey = prefix ? `${prefix}_${encodedKey}` : encodedKey;
            localStorage.removeItem(storageKey);
        });
    }

    /**
     * 批量保存（对象的所有字段都编码）
     * @param obj - 要保存的对象
     * @param moduleId - 模块ID
     * @param prefix - 可选的key前缀
     */
    static setObject(
        obj: Record<string, any>,
        moduleId: string,
        prefix: string = ''
    ): void {
        const mapping = FieldMapper[moduleId];

        if (!mapping) {
            console.warn(`[StorageMapper] 未找到映射规则: ${moduleId}`);
            return;
        }

        Object.entries(obj).forEach(([key, value]) => {
            const encodedKey = mapping[key] || key;
            const storageKey = prefix ? `${prefix}_${encodedKey}` : encodedKey;
            localStorage.setItem(storageKey, JSON.stringify(value));
        });

        console.log(`[StorageMapper] 批量保存: ${Object.keys(obj).length} 个字段`);
    }

    /**
     * 批量读取
     * @param keys - 要读取的字段名数组
     * @param moduleId - 模块ID
     * @param prefix - 可选的key前缀
     * @returns 包含所有字段的对象
     */
    static getObject(
        keys: string[],
        moduleId: string,
        prefix: string = ''
    ): Record<string, any> {
        const mapping = FieldMapper[moduleId];
        const result: Record<string, any> = {};

        if (!mapping) {
            keys.forEach(key => {
                const storageKey = prefix ? `${prefix}_${key}` : key;
                const raw = localStorage.getItem(storageKey);
                result[key] = raw ? JSON.parse(raw) : null;
            });
            return result;
        }

        keys.forEach(key => {
            const encodedKey = mapping[key] || key;
            const storageKey = prefix ? `${prefix}_${encodedKey}` : encodedKey;
            const raw = localStorage.getItem(storageKey);
            result[key] = raw ? JSON.parse(raw) : null;
        });

        return result;
    }

    /**
     * 检查某个字段是否存在
     * @param key - 业务字段名
     * @param moduleId - 模块ID
     * @returns 是否存在
     */
    static hasItem(key: string, moduleId: string): boolean {
        const mapping = FieldMapper[moduleId];
        const encodedKey = mapping?.[key] || key;
        return localStorage.getItem(encodedKey) !== null;
    }
}

/**
 * Vue 组合式 API 封装
 * @param moduleId - 模块ID（如 'P_0', 'P_12'）
 * @returns 存储操作方法
 */
export function useStorage(moduleId: string) {
    return {
        /**
         * 保存单个值
         */
        set: (key: string, value: any) =>
            StorageMapper.setItem(key, value, moduleId),

        /**
         * 读取单个值
         */
        get: <T = any>(key: string): T | null =>
            StorageMapper.getItem<T>(key, moduleId),

        /**
         * 删除单个值
         */
        remove: (key: string) =>
            StorageMapper.removeItem(key, moduleId),

        /**
         * 批量保存对象
         */
        setObject: (obj: Record<string, any>, prefix?: string) =>
            StorageMapper.setObject(obj, moduleId, prefix),

        /**
         * 批量读取对象
         */
        getObject: (keys: string[], prefix?: string) =>
            StorageMapper.getObject(keys, moduleId, prefix),

        /**
         * 清除当前模块所有数据
         */
        clear: (prefix?: string) =>
            StorageMapper.clearModule(moduleId, prefix),

        /**
         * 检查是否存在
         */
        has: (key: string) =>
            StorageMapper.hasItem(key, moduleId)
    };
}

/**
 * 使用示例：
 * 
 * // 在登录页面
 * const storage = useStorage('P_0');
 * 
 * // 保存手机号（自动编码为 FID_P0_001）
 * storage.set('phoneNumber', '13800138000');
 * 
 * // 读取手机号
 * const phone = storage.get('phoneNumber');
 * 
 * // 批量保存
 * storage.setObject({
 *   phoneNumber: '138...',
 *   verificationCode: '123',
 *   codeSent: true
 * }, 'user');
 * 
 * // 批量读取
 * const userData = storage.getObject(['phoneNumber', 'verificationCode'], 'user');
 * 
 * // 删除
 * storage.remove('phoneNumber');
 * 
 * // 清空当前模块
 * storage.clear('user');
 */
