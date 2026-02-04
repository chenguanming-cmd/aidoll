import { ref, Ref } from 'vue';
import { IProps, IEmits } from './P_6_C_19_inside_Obj';

export function useControl(props: IProps, emit: IEmits, inputEl: Ref<HTMLInputElement | null>) {
  const composing = ref(false);
  const lastValue = ref(props.modelValue ?? '');
  // ✅ 防重复触发（keydown/keyup 双绑定会各来一次）
  const lastEnterTs = ref(0);

  const extract = (e: Event) => {
    const t1 = (e?.target as HTMLInputElement | null)?.value;
    const t2 = (e?.currentTarget as HTMLInputElement | null)?.value;
    const t3 = (e as any)?.detail?.value;
    const t4 = inputEl?.value?.value;
    const t5 = (document?.activeElement as HTMLInputElement | null)?.value;
    const picked = [t1, t2, t3, t4, t5].find(v => typeof v === 'string');
    console.log('[P_6_C_19] extract candidates =', { t1, t2, t3, t4, t5, picked });
    return picked ?? '';
  };

  const handleCompositionStart = () => {
    composing.value = true;
    console.log('[P_6_C_19] compositionstart');
  };

  const handleCompositionEnd = (e: Event) => {
    composing.value = false;
    const v = extract(e);
    console.log('[P_6_C_19] compositionend -> emit(update:modelValue):', JSON.stringify(v));
    emit('update:modelValue', v);
    lastValue.value = v;
  };

  const handleInput = (e: Event) => {
    const v = extract(e);
    console.log('[P_6_C_19] input -> emit(update:modelValue):', JSON.stringify(v));
    emit('update:modelValue', v);
    lastValue.value = v;
  };

  const handleChange = (e: Event) => {
    const v = extract(e);
    console.log('[P_6_C_19] change -> emit(update:modelValue):', JSON.stringify(v));
    emit('update:modelValue', v);
    lastValue.value = v;
  };

  const shouldFireEnter = (e: KeyboardEvent) => {
    if (composing.value || (e as any)?.isComposing) return false;
    // 关键：用受控值/兜底值判断是否允许发送
    const v = (props.modelValue ?? lastValue.value ?? '').trim();
    if (!v) return false;

    const now = Date.now();
    if (now - lastEnterTs.value < 120) return false; // 去抖，避免 keydown+keyup 连续触发
    lastEnterTs.value = now;
    return true;
  };

  // keydown 通道（主通道）
  const handleEnterDown = (e: KeyboardEvent) => {
    if (shouldFireEnter(e)) {
      e.preventDefault?.();
      console.log('[P_6_C_19] enter (keydown) -> emit("enter")');
      emit('enter');
    } else {
      e.preventDefault?.(); // 空文本或组合态：禁止默认行为
    }
  };

  // keyup 通道（备用通道，某些环境只会触发 keyup）
  const handleEnterUp = (e: KeyboardEvent) => {
    if (shouldFireEnter(e)) {
      e.preventDefault?.();
      console.log('[P_6_C_19] enter (keyup) -> emit("enter")');
      emit('enter');
    } else {
      e.preventDefault?.();
    }
  };

  return {
    handleInput,
    handleChange,
    handleCompositionStart,
    handleCompositionEnd,
    handleEnterDown,
    handleEnterUp,
  };
}
