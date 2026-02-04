// File: 00.前端代码/U7_utils/namespace.ts

/**
 * A utility hook for creating BEM-structured class names.
 * @param block The name of the component block.
 * @returns An object with methods to generate class names.
 */
export function useNamespace(block: string) {
  const statePrefix = 'is-';

  /**
   * Generates a block or element class name.
   * @param element (Optional) The name of the element.
   * @returns The BEM class name (e.g., 'el-button' or 'el-button__icon').
   */
  const b = (element?: string) => (element ? `${block}__${element}` : block);

  /**
   * Generates an element class name.
   * @param element The name of the element.
   * @returns The BEM element class name (e.g., 'el-button__icon').
   */
  const e = (element: string) => `${block}__${element}`;

  /**
   * Generates a modifier class name.
   * @param modifier The name of the modifier.
   * @returns The BEM modifier class name (e.g., 'el-button--primary').
   */
  const m = (modifier: string) => `${block}--${modifier}`;

  /**
   * Generates a state class name.
   * @param name The name of the state (e.g., 'active').
   * @returns The state class name (e.g., 'is-active').
   */
  const is = (name: string) => `${statePrefix}${name}`;

  return {
    b,
    e,
    m,
    is,
  };
}