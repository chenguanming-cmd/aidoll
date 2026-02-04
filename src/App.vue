<script>
  // 预加载注册：应用启动时导入《预加载表单.txt》并写入 Registry
  import { importFromTextAndRegister } from '@/U9_domain/DC/core/FormImporter';
  import { SysCommands } from '@/U9_domain/login/cmd/SysCommands';
  import { useS99_7Store } from '@/U4_stores/S_106/S_99_7';
  import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
  import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';
  import { useSnapshotStore } from '@/U4_stores/S_Snapshot/SnapshotStore';
  import { DepEngine } from '@/U9_domain/DEP/DepEngine';
  import { AuthResponder } from '@/U9_domain/Responder/AuthResponder';
  import { RewardResponder } from '@/U9_domain/Responder/RewardResponder';
  import { UnlockResponder } from '@/U9_domain/DC/UnlockResponder';

  export default {
    // 应用启动钩子（方案B）：通过网络请求读取《预加载表单.txt》并注册
    async onLaunch() {
      console.log('App 已启动');

      try {
        const voucherStore = useVoucherStore();
        voucherStore.init();
      } catch { }

      try {
        const factStore = useFactStore();
        factStore.init();
      } catch { }

      try {
        DepEngine.getInstance().start();
      } catch { }

      try {
        AuthResponder.getInstance().start();
      } catch { }

      try {
        RewardResponder.getInstance().start();
      } catch { }

      try {
        UnlockResponder.getInstance().start();
      } catch { }

      try {
        const snapshotStore = useSnapshotStore();
        void snapshotStore.syncConfig('APP_LAUNCH', { force: true });
      } catch { }

      // 说明：将《预加载表单.txt》放到打包器的公共目录（如 Vite 的 public/）
      // 这样运行时可以通过 URL 直接访问：/预加载表单.txt
      const ts = Date.now();
      const candidateUrls = [
        `/src/static/预加载表单.txt?t=${ts}`,
        `/static/预加载表单.txt?t=${ts}`,
        `/预加载表单.txt?t=${ts}`,
        `./预加载表单.txt?t=${ts}`,
      ];

      // 尝试使用 fetch（浏览器/H5环境）读取原始文本
      const tryFetchText = async (url) => {
        try {
          if (typeof fetch === 'function') {
            const res = await fetch(url, { cache: 'no-cache' });
            if (res && res.ok) {
              return await res.text();
            }
          }
        } catch (e) {}
        return null;
      };

      // 尝试使用 uni.request（uni-app 环境）读取原始文本
      const tryUniRequestText = async (url) => {
        try {
          if (typeof uni !== 'undefined' && typeof uni.request === 'function') {
            const res = await new Promise((resolve, reject) => {
              uni.request({
                url,
                method: 'GET',
                success: resolve,
                fail: reject,
              });
            });
            if (res && res.data) {
              return typeof res.data === 'string' ? res.data : JSON.stringify(res.data);
            }
          }
        } catch (e) {}
        return null;
      };

      let formText = '';
      for (const url of candidateUrls) {
        formText = (await tryFetchText(url)) || (await tryUniRequestText(url)) || '';
        if (!formText) continue;
        try {
          const result = importFromTextAndRegister(formText);
          console.log(`[Preload] 注册完成（网络文本） packs=${result.packs} ncs=${result.ncs}`);
          break;
        } catch (e) {
          formText = '';
        }
      }

      if (!formText) {
        console.warn('[Preload] 预加载表单注册失败（未获取到有效文本）。请确认 预加载表单.txt 可通过 /static/预加载表单.txt 访问');
      }
    },
    mounted() {
      try {
        const voucherStore = useVoucherStore();
        voucherStore.init();
      } catch { }

      try {
        const factStore = useFactStore();
        factStore.init();
      } catch { }

      try {
        DepEngine.getInstance().start();
      } catch { }

      try {
        AuthResponder.getInstance().start();
      } catch { }

      try {
        RewardResponder.getInstance().start();
      } catch { }

      try {
        UnlockResponder.getInstance().start();
      } catch { }

      try {
        const snapshotStore = useSnapshotStore();
        void snapshotStore.syncConfig('APP_MOUNTED');
      } catch { }

      // 初始化系统状态机
      const dpi = (typeof window !== 'undefined') ? window.devicePixelRatio : 1.0;
      console.log('[App] Initializing system with DPI:', dpi);
      
      // 动态导入以避免循环依赖或过早加载
      // import('@/U9_domain/login/cmd/SysCommands').then(({ SysCommands }) => {
        SysCommands.initApp({ dpi });
      // });

      try {
        const store = useS99_7Store();
        store.startRedDotTicker();
      } catch { }
    },
    onShow() {
      console.log('App 已显示');
    },
    onHide() {
      console.log('App 已隐藏');
    }
  }
</script>
<style>
  html,
  body {
    margin: 0;
    padding: 0;
    overflow: hidden;
    background-color: #000;
  }
  #app {
    height: 100vh;
    width: 100vw;
  }
</style>
