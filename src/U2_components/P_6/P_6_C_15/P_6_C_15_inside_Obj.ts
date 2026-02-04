export interface IProps {
  options: string[];
  locked?: boolean; // ✅ 新增：被父级锁定后禁用所有选项
}
