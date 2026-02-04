# 字段编码化实施工具使用指南

## 工具列表

本目录包含以下自动化工具，帮助快速完成字段编码化改造：

### 1. 扫描工具 (`scan-field-mapper.ts`)

**功能**：扫描所有 U3_api 文件，检测 FieldMapper 使用情况

**使用方法**：
```bash
# 方式1: 使用 npm 脚本
cd scripts
npm run scan

# 方式2: 直接运行
ts-node scripts/scan-field-mapper.ts
```

**输出**：
- 控制台报告（统计信息 + 需要更新的文件列表）
- JSON文件：`field-mapper-scan-result.json`

**示例输出**：
```
========================================
     字段编码化实施状态报告
========================================

📊 总体统计:
   总文件数: 45
   ✅ 已完成: 30 (66.7%)
   ⚠️  部分完成: 5 (11.1%)
   ❌ 未开始: 10 (22.2%)

📁 按页面模块统计:
   ✅ P_0: 3/3 (100%)
   ⚠️ P_1: 2/5 (40%)
   ❌ P_3: 0/8 (0%)
   ...
```

---

### 2. 导入添加工具 (`add-field-mapper-import.ts`)

**功能**：自动为文件添加 FieldMapper 导入语句

**使用方法**：

```bash
# 预览模式（不修改文件）
npm run add-imports:preview

# 实际执行（修改文件）
npm run add-imports

# 指定目录
ts-node scripts/add-field-mapper-import.ts U3_api/P_1
```

**安全特性**：
- ✅ 检测已存在的导入，避免重复
- ✅ 智能识别插入位置
- ✅ 支持预览模式（--dry-run）
- ✅ 详细的执行报告

---

## 快速开始

### 步骤1: 安装依赖

```bash
cd scripts
npm install
```

### 步骤2: 扫描current状态

```bash
npm run scan
```

查看输出，识别需要更新的文件。

### 步骤3: 预览导入添加

```bash
npm run add-imports:preview
```

检查哪些文件将被修改。

### 步骤4: 执行导入添加

```bash
npm run add-imports
```

确认无误后，执行实际修改。

### 步骤5: 验证结果

```bash
npm run scan
```

再次扫描，确认导入已添加。

---

## 完整工作流程

```bash
# 1. 备份代码
git add .
git commit -m "backup before field mapper implementation"

# 2. 扫描现状
npm run scan > scan-before.txt

# 3. 预览修改
npm run add-imports:preview

# 4. 执行导入添加
npm run add-imports

# 5. 验证结果
npm run scan > scan-after.txt

# 6. 对比前后
diff scan-before.txt scan-after.txt

# 7. 提交更改
git add .
git commit -m "feat: add FieldMapper imports to U3_api files"
```

---

## 手动步骤（导入后）

自动化工具只添加导入语句，以下步骤需要手动完成：

### 1. 识别API调用点

在每个文件中找到向后端发送数据的位置：
```typescript
// 查找类似这样的代码
const response = await fetch('/api/endpoint', {
  method: 'POST',
  body: JSON.stringify(data)  // ← 需要映射这里的 data
});
```

### 2. 添加映射逻辑

```typescript
// 在调用前添加
const businessData = {
  field1: value1,
  field2: value2
};

const payload = mapToFid(businessData, FieldMapper.P_XX);

const response = await fetch('/api/endpoint', {
  method: 'POST',
  body: JSON.stringify(payload)  // ← 使用映射后的 payload
});
```

### 3. 添加日志（可选但推荐）

```typescript
console.log('[API] Transmitting Payload (FID Mapped):', payload);
```

---

## 常见问题

### Q: 工具会修改我的业务逻辑吗？

A: 不会。工具只添加 import 语句，不修改任何业务逻辑。

### Q: 如果文件已有导入会怎样？

A: 工具会检测并跳过，不会重复添加。

### Q: 我可以只处理特定页面吗？

A: 可以，指定目录即可：
```bash
ts-node scripts/add-field-mapper-import.ts U3_api/P_1
```

### Q: 如何回滚修改？

A: 使用 Git:
```bash
git checkout -- .
```

---

## 下一步

完成工具运行后，参考 `implementation_plan.md` 继续手动实施步骤。

---

## 技术支持

如遇问题，请检查：
1. TypeScript 和 ts-node 是否正确安装
2. 当前工作目录是否正确
3. 文件权限是否足够

需要帮助？查看已实现的示例：
- `U3_api/P_0/A_Auth.ts`
- `U3_api/P_13/A_Message.ts`
