# Branch Dispatch Controller - Implementation Draft

This document provides a complete implementation draft for the **Dispatch Controller (T03)** sub-module based on the work order analysis.

## Architecture Overview

The implementation follows the **Fact-Voucher-Snapshot (FVS)** pattern with strict separation of concerns:

```mermaid
graph LR
    A[User Clicks Branch] --> B(BranchDispatchDC)
    B -->|FACT_CHOICE_COMMIT_REQ| C[FactStore]
    C --> D(BranchDispatchDEP)
    D -->|T03 Config| E{Beat Dispatch Map}
    E --> F(BranchDispatchDEP)
    F -->|VCH_BRANCH_SWITCH| G[VoucherStore]
    G --> H(BranchDispatchResponder)
    H --> I[Load Pack + Update Snapshot]
    I --> J[UI: P_3.vue]
```

## Implementation Files

### 1. Fact Layer: `BranchDispatchDC.ts`
**Location**: `d:\1212\Aidoll20251213\Aidoll20250912\U7_utils\P_3DC\BranchDispatchDC.ts`

**Responsibilities**:
*   Capture user branch selection.
*   Generate immutable Facts (`FACT_CHOICE_COMMIT_REQ`).
*   Trigger DEP processing.

**Key Methods**:
*   `dc_branch_select(choiceId, nodePtr, sessionId)`: Logs branch selection.
*   `dc_beat_advance(beatId, sessionId)`: Logs main beat progression.

---

### 2. Caliber Layer: `BranchDispatchDEP.ts`
**Location**: `d:\1212\Aidoll20251213\Aidoll20250912\U7_utils\P_3DC\BranchDispatchDEP.ts`

**Responsibilities**:
*   Read session state to validate the current pointer.
*   Query `T03_BeatDispatchMap` to find the routing rule.
*   Generate Vouchers (`VCH_BRANCH_SWITCH`).

**Key Logic**:
```typescript
const routeKey = `${beatId}_${choiceCode}`; // e.g., "A08_TASK"
const route = beatDispatchMap[routeKey];
// route = { target_script_id: "S05", pack_id: "NC_02_01" }
```

---

### 3. Configuration: `T03_BeatDispatchMap.ts`
**Location**: `d:\1212\Aidoll20251213\Aidoll20250912\U8_config\T03_BeatDispatchMap.ts`

**Structure**:
```typescript
{
  "A08_TASK": { target_script_id: "S05", pack_id: "NC_02_01" },
  "A08_LORE": { target_script_id: "S15", pack_id: "NC_02_LORE" },
  "A08_LOVE": { target_script_id: "S01_R02", pack_id: "NC_02_LOVE" }
}
```

**Mapping**:
*   **A08 (Beat) + TASK (Choice)** → Script `S05` (FightR06) + Pack `NC_02_01`
*   **A14 (Beat) + LOVE (Choice)** → Script `S02_R03` (LoveR03) + Pack `NC_03_LOVE`

---

### 4. Poll Layer: `BranchDispatchResponder.ts`
**Location**: `d:\1212\Aidoll20251213\Aidoll20250912\U9_domain\DC\BranchDispatchResponder.ts`

**Responsibilities**:
*   Listen to `VoucherStore` for `VCH_BRANCH_SWITCH` events.
*   Trigger resource pack loading (`RESP_01`).
*   Update session snapshot to `PLAYING` state (`RESP_03`).

**Key Flow**:
1.  Detect `VCH_BRANCH_SWITCH` voucher.
2.  Call `CommandExecutor.dispatch(pack_id)` to load resources.
3.  Update `SnapshotStore` with `{ play_stage: "PLAYING", current_script: newScriptId }`.

---

## Integration with UI (P_3.vue)

### UI Component (Branch Options)
The branch option buttons (`P_3_C_26` - `P_3_C_29`) should trigger the Fact Layer:

```vue
<template>
  <div @click="handleBranchSelect('TASK')">讨伐Boss</div>
  <div @click="handleBranchSelect('LORE')">了解内幕</div>
  <div @click="handleBranchSelect('LOVE')">攻略恋爱</div>
</template>

<script setup lang="ts">
import { BranchDispatchDC } from '@/U7_utils/P_3DC/BranchDispatchDC';

const handleBranchSelect = (choiceCode: string) => {
  const currentNodePtr = 807; // From StorySnapshot
  BranchDispatchDC.dc_branch_select(choiceCode, currentNodePtr);
};
</script>
```

---

## Initialization

Add to `App.vue` or main initialization:

```typescript
import { BranchDispatchDEP } from '@/U7_utils/P_3DC/BranchDispatchDEP';
import { BranchDispatchResponder } from '@/U9_domain/DC/BranchDispatchResponder';

async function initBranchDispatch() {
  await BranchDispatchDEP.init(); // Load T03 config
  BranchDispatchResponder.start(); // Start listening
}
```

---

## Next Steps
1.  **Test** the Fact → Voucher → Snapshot flow with a single branch selection.
2.  **Integrate** with the existing `StoryInputDC` to ensure consistent state management.
3.  **Validate** the resource pack loading against the `预加载表单.txt` definitions.
