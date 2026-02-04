<template>
  <div v-if="visible" class="logic-trace-panel" @click.stop>
    <div class="header">
      <h3>DCM B9 Trace</h3>
      <button @click="$emit('close')">Close</button>
    </div>
    <div class="content">
      <div v-for="t in traces" :key="t.time" class="trace-item">
        <div class="time">{{ t.time }}</div>
        <div class="trigger">Trigger: {{ t.trigger_type }}</div>
        <div class="rule">Rule: {{ t.matched_rule_id }}</div>
        <div class="voucher">Result: {{ t.result_voucher }}</div>
        <hr />
      </div>
    </div>
    <div class="footer">
      <button @click="refresh">Refresh Logs</button>
    </div>
  </div>
  </template>
  
  <script setup lang="ts">
  import { ref, onMounted, watch } from 'vue';
  import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter';
  
  const props = defineProps<{ visible: boolean }>();
  defineEmits(['close']);
  
  const traces = ref<any[]>([]);
  
  // 刷新日志：初始化 SQLite-WASM，查询逻辑追踪视图
  const refresh = async () => {
    const sqlite = SqliteAdapter.getInstance();
    try {
      await sqlite.init();
      traces.value = sqlite.query('SELECT * FROM v_logic_trace_summary LIMIT 20');
    } catch (e: any) {
      const message = e?.message ? String(e.message) : String(e);
      traces.value = [
        {
          time: new Date().toISOString(),
          trigger_type: 'ERROR',
          matched_rule_id: 'SqliteAdapter.init',
          result_voucher: message,
        },
      ];
    }
  };
  
  // 组件挂载后自动刷新一次
  onMounted(refresh);

  // 当面板变为可见时自动刷新
  watch(() => props.visible, (v) => {
    if (v) refresh();
  });
  </script>
  
  <style scoped>
  .logic-trace-panel {
    position: fixed;
    top: 20px;
    right: 20px;
    width: 400px;
    max-height: 80vh;
    background: rgba(0, 0, 0, 0.9);
    color: #00ff00;
    border: 1px solid #00ff00;
    padding: 15px;
    /* 提升层级以盖过全屏淡入遮罩（fade-overlay z-index: 9999） */
    z-index: 10001;
    font-family: 'Courier New', Courier, monospace;
    overflow-y: auto;
    box-shadow: 0 0 20px rgba(0, 255, 0, 0.3);
  }
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #00ff00;
    margin-bottom: 10px;
  }
  
  .trace-item {
    margin-bottom: 10px;
    font-size: 12px;
  }
  
  .time { color: #888; }
  .rule { color: #ff00ff; }
  .voucher { color: #00ffff; }
  
  button {
    background: #00ff00;
    color: #000;
    border: none;
    padding: 5px 10px;
    cursor: pointer;
  }
  </style>
