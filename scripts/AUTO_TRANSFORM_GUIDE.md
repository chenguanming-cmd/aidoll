# 🤖 全自动字段编码化转换工具

## ⚡ 一键完成，无需手动修改！

### 核心功能

这个工具可以**完全自动**完成字段编码化改造：

✅ 自动添加 FieldMapper 导入  
✅ 智能检测 API 函数  
✅ 自动插入 mapToFid 调用  
✅ 自动添加日志语句  
✅ 保留原有代码格式  
✅ 自动备份原文件  

---

## 🚀 快速开始（3步完成）

### 1️⃣ 预览将要做的修改

```bash
cd scripts
npm run auto-transform:preview
```

这会显示哪些文件将被修改，预计修改多少函数和代码行。

### 2️⃣ 执行自动转换

```bash
npm run auto-transform
```

工具会：
- 自动备份所有文件（.backup）
- 添加 FieldMapper 导入
- 在每个 API 函数中插入映射逻辑
- 添加控制台日志

### 3️⃣ 验证结果

```bash
# 方法1: 查看 Git 变更
git diff

# 方法2: 查看备份对比
# 所有原文件都保存为 *.backup

# 方法3: 运行扫描
npm run scan
```

---

## 📋 工具能识别的函数模式

自动转换工具会处理以下类型的函数：

```typescript
// ✅ 会被自动处理
export async function API_SendSmsCode(params: any) { }
export async function fetchUserProfile() { }
export function sendMessage(data: any) { }
export async function updateAvatar(avatarUrl: string) { }
export function submitForm(formData: any) { }

// ❌ 不会被处理（不是 API 函数）
function helperFunction() { }
const utilFunction = () => { }
```

---

## 🎯 转换示例

### 转换前：

```typescript
export async function API_SendSmsCode(phoneNumber: string) {
  const response = await fetch('/api/send-code', {
    method: 'POST',
    body: JSON.stringify({ phoneNumber })
  });
  return response.json();
}
```

### 转换后：

```typescript
import { FieldMapper, mapToFid } from '@/U7_utils/FieldMapper';

export async function API_SendSmsCode(phoneNumber: string) {
  // [字段编码化] 自动添加的映射逻辑
  const mappedPayload = mapToFid({ phoneNumber }, FieldMapper.P_0);
  console.log('[P_0] Transmitting Payload (FID Mapped):', mappedPayload);
  
  const response = await fetch('/api/send-code', {
    method: 'POST',
    body: JSON.stringify(mappedPayload)
  });
  return response.json();
}
```

---

## ⚙️ 高级选项

### 只处理特定页面

```bash
# 只处理 P_1 页面
ts-node ./auto-transform.ts ../U3_api/P_1

# 只处理 P_0 和 P_1
ts-node ./auto-transform.ts ../U3_api/P_0
ts-node ./auto-transform.ts ../U3_api/P_1
```

### 完整工作流

```bash
# 1. 扫描现状
npm run scan

# 2. 预览转换（不修改文件）
npm run auto-transform:preview

# 3. 如果满意，执行转换
npm run auto-transform

# 4. 验证结果
npm run scan
git diff

# 5. 如果有问题，回滚
git checkout .
# 或者从备份恢复单个文件
cp file.ts.backup file.ts
```

---

## 🛡️ 安全特性

1. **自动备份**：每个文件修改前都会创建 `.backup` 备份
2. **预览模式**：可以先预览再执行
3. **Git 友好**：修改后可以轻松用 Git 回滚
4. **智能检测**：已有 mapToFid 的函数会被跳过
5. **3秒确认**：执行模式有3秒等待时间可以取消

---

## 📊 输出报告示例

```
========================================
     全自动字段编码化转换报告
========================================

📊 总体统计:
   处理文件数: 45
   ✅ 成功: 45
   📝 已修改: 12
   🔧 转换函数数: 28
   ➕ 新增代码行: 112

详细结果:
1. A_Auth.ts
   ✅ 成功添加映射逻辑
   📝 修改 3 个函数
   ➕ 新增 15 行代码

2. A_Message.ts
   ✅ 成功添加映射逻辑
   📝 修改 2 个函数
   ➕ 新增 10 行代码
...
```

---

## ❓ 常见问题

### Q: 如果我不满意自动转换的结果怎么办？

**A:** 三种方法回滚：
```bash
# 方法1: Git 回滚全部
git checkout .

# 方法2: 从备份恢复单个文件
cp file.ts.backup file.ts

# 方法3: 从备份恢复所有文件
find . -name "*.backup" -exec sh -c 'cp "$1" "${1%.backup}"' _ {} \;
```

### Q: 工具会破坏我的代码吗？

**A:** 不会。工具只在函数开始处插入代码，不修改原有逻辑。而且有自动备份。

### Q: 如果自动转换不够完美怎么办？

**A:** 可以：
1. 先用自动工具完成90%的工作
2. 再手动微调少数特殊情况
3. 这样比完全手动快得多

### Q: 我能先在测试分支上试试吗？

**A:** 强烈推荐！
```bash
git checkout -b feature/auto-field-mapper
npm run auto-transform:preview  # 预览
npm run auto-transform          # 执行
git diff                        # 检查变更
git commit -am "feat: auto field mapper transformation"
```

---

## 🎯 完整实施流程（推荐）

```bash
# ============ 准备阶段 ============
# 1. 创建功能分支
git checkout -b feature/field-mapper-auto

# 2. 提交当前状态
git add .
git commit -m "backup before auto transformation"

# ============ 执行阶段 ============
# 3. 进入 scripts 目录
cd scripts

# 4. 预览转换
npm run auto-transform:preview

# 5. 仔细查看预览结果，确认无误

# 6. 执行转换
npm run auto-transform

# ============ 验证阶段 ============
# 7. 查看变更
git diff

# 8. 检查几个关键文件
code ../U3_api/P_0/A_Auth.ts
code ../U3_api/P_1/A_Home.ts

# 9. 运行项目测试
cd ..
npm run dev  # 或你的启动命令

# 10. 测试核心功能（登录、主页等）

# ============ 完成阶段 ============
# 11. 如果一切正常，提交
git add .
git commit -m "feat: implement field mapper automation"

# 12. 删除备份文件
find . -name "*.backup" -delete

# 13. 合并到主分支
git checkout main
git merge feature/field-mapper-auto
```

---

## 💡 最佳实践

1. **先小范围测试**：先在1-2个页面上试用
2. **仔细检查输出**：查看自动生成的代码是否合理
3. **保持备份**：在确认无误前保留 .backup 文件
4. **增量提交**：每完成几个页面就提交一次
5. **功能测试**：每次修改后测试相关功能

---

## 🚀 开始使用

准备好了吗？运行这个命令开始：

```bash
npm run auto-transform:preview
```

如果预览结果满意，执行：

```bash
npm run auto-transform
```

就这么简单！🎉
