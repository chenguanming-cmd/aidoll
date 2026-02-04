# Day 5: WASM Migration Preparation & Acceptance

## 1. Architecture Overview (WASM vs JS Runtime)

The goal is to separate the "Decision Core" (WASM) from the "Execution Runtime" (JS).

### WASM Core (Decision Maker)
- **Responsibility**: State management, Logic calculation, Command generation.
- **Input**: Events (User actions, System triggers).
- **Output**: `PreloadCommand[]` (JSON Serializable).
- **State**: Pure data (structs/arrays), serializable to IndexedDB.

### JS Runtime (Executor)
- **Responsibility**: Resource fetching, DOM manipulation, Caching, Audio/Video playback.
- **Input**: `PreloadCommand[]` from WASM.
- **Output**: Events (e.g., `LOAD_SUCCESS`, `PLAY_ENDED`) sent back to WASM.

## 2. Protocol Definition

### PreloadCommand Schema
The `PreloadCommand` must be a pure JSON object.

```typescript
type PreloadCommand =
  | { type: 'LOAD_PACK'; packId: string; priority: number; cancelable: boolean; trigger: string; reason: string }
  | { type: 'UNLOAD_PACK'; packId: string }
  | { type: 'LOAD_NC'; ncId: string; priority: number; cancelable: boolean; trigger: string; reason: string }
  | { type: 'UNLOAD_NC'; ncId: string }
  | { type: 'CANCEL_PACK'; packId: string; reason: string }
  | { type: 'CANCEL_NC'; ncId: string; reason: string };
```

### Validation
We introduced `SerializationValidator` to enforce this rule in DEV mode. Any command containing functions or circular references will throw an error.

## 3. Decoupling Checklist

- [ ] **No Direct Fetch**: Pages must NOT call `fetch` or `uni.request` for game resources directly.
    - *Exception*: Components marked as `LS_00 (Local Bundle)` may manage their own resources if necessary (e.g., Rhythm Game audio buffers), but should ideally still use `AssetResolver` for paths.
- [ ] **No Direct Preload**: Pages must NOT call `CommandExecutor.prefetchImage` directly.
- [ ] **Event Driven**: Pages should only emit events (e.g., `dispatch('P_1_C_17 点击')`).

## 4. Traceability

All resource loads must be traceable to a `LOAD_PACK` or `LOAD_NC` command.
- **Log Pattern**: `[CommandExecutor] dispatch -> [LOAD_PACK] -> [CacheManager] Registered`

## 5. Migration Steps (Future)

1.  **Compile WASM**: Implement `CommandBuilder` logic in AssemblyScript/Rust.
2.  **Replace Builder**: Switch `CommandExecutor.dispatch` to call WASM function instead of TS `getPacksByTrigger`.
3.  **State Sync**: Implement `exportState` / `importState` for Save/Load.
