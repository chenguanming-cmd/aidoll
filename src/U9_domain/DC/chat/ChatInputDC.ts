import { useFactStore } from '@/U4_stores/S_Fact/FactStore';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';
import { SqliteAdapter } from '@/U9_domain/DC/core/SqliteAdapter';
import { ChatSerializer } from './ChatSerializer';
import { apiClient } from '@/U3_api/apiClient';
import { useVoucherStore } from '@/U4_stores/S_Voucher/VoucherStore';

export type ChatStreamOptions = {
  maxCharsPerStep?: number;
  stepDelayMs?: number;
  maxSteps?: number;
};

export type ChatSendOptions = {
  useSql?: boolean;
};

export class ChatInputDC {
  private static getChatInteractPath(): string {
    try {
      const v = globalThis?.localStorage?.getItem('AIDOLL_API_CHAT_INTERACT_PATH');
      if (v && typeof v === 'string' && v.trim().length > 0) return v.trim();
    } catch { }
    return '/chat/interact';
  }

  private static getChatLogSelectionPath(): string {
    try {
      const v = globalThis?.localStorage?.getItem('AIDOLL_API_CHAT_LOG_PATH');
      if (v && typeof v === 'string' && v.trim().length > 0) return v.trim();
    } catch { }
    return '/chat/log_client_selection';
  }

  private static readUseSql(opts?: ChatSendOptions): boolean {
    if (typeof opts?.useSql === 'boolean') return opts.useSql;
    try {
      const v = globalThis?.localStorage?.getItem('dc_chat_sql');
      return v === '1' || v === 'true';
    } catch {
      return false;
    }
  }

  private static renderTemplate(template: string, vars: Record<string, string>): string {
    return String(template || '').replace(/\{(\w+)\}/g, (_, k: string) => (vars[k] ?? ''));
  }

  private static async buildReplyBySql(characterId: string, userText: string): Promise<{
    replyText: string;
    intent: string;
    templateId: string;
    decisionPath: string;
  }> {
    const intent = userText.length === 0 ? 'EMPTY' : 'ECHO';
    const normalizedUserText = userText.length > 180 ? userText.substring(0, 180) : userText;

    const db = SqliteAdapter.getInstance();
    await db.init();

    let templateId = '';
    let template = '';
    try {
      const rows = db.query(
        `
        SELECT tpl_id, template
        FROM chat_templates
        WHERE is_active = 1
          AND intent = ?
          AND (char_id = ? OR char_id = '*')
        ORDER BY (char_id = ?) DESC, priority DESC
        LIMIT 1
        `,
        [intent, characterId, characterId]
      );
      if (rows && rows.length) {
        templateId = String(rows[0]?.tpl_id ?? '');
        template = String(rows[0]?.template ?? '');
      }
    } catch { }

    if (!template) {
      templateId = intent === 'EMPTY' ? 'tpl_fallback_empty' : 'tpl_fallback_echo';
      template =
        intent === 'EMPTY'
          ? '({charId}) 我在。'
          : '({charId}) 我听到你说：“{userText}”。我在这儿，继续聊吧。';
    }

    const replyText = ChatInputDC.renderTemplate(template, { charId: characterId, userText: normalizedUserText });
    const decisionPath = `intent=${intent};template=${templateId}`;
    return { replyText, intent, templateId, decisionPath };
  }

  static async dc_select_char(characterId: string): Promise<boolean> {
    const traceId = `chat-select-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    try {
      const factStore = useFactStore();
      factStore.append({
        header: {
          traceId,
          timestamp: Date.now(),
          type: 'FACT' as const,
          domain: 'CHAT',
        },
        payload: {
          event: 'FACT_CHAT_SELECT_CHAR',
          character_id: String(characterId || ''),
          ts: Date.now(),
        },
      } as any);
    } catch { }

    try {
      const now = Date.now();
      const resp = await apiClient.post(ChatInputDC.getChatLogSelectionPath(), {
        event: 'client_selection',
        character_id: String(characterId || ''),
        ts: now,
      });

      try {
        const voucherStore = useVoucherStore();
        voucherStore.append({
          header: { traceId, timestamp: now, type: 'VOUCHER', domain: 'CHAT' },
          payload: { event: 'VCH_CHAT_CLIENT_SELECTION_LOGGED', ok: true, ts: now, character_id: String(characterId || ''), status: (resp as any)?.status },
        } as any);
      } catch { }
    } catch {
      try {
        const now = Date.now();
        const voucherStore = useVoucherStore();
        voucherStore.append({
          header: { traceId, timestamp: now, type: 'VOUCHER', domain: 'CHAT' },
          payload: { event: 'VCH_CHAT_CLIENT_SELECTION_LOGGED', ok: false, ts: now, character_id: String(characterId || '') },
        } as any);
      } catch { }
    }

    const result = await ChatSerializer.selectChar(characterId);

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_select_char',
      status: result.ok ? 'success' : 'rejected',
      data: { characterId, state: result.state },
    });

    return result.ok;
  }

  static async dc_chat_send(characterId: string, userText: string, opts?: ChatSendOptions): Promise<boolean> {
    const traceId = `chat-send-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    try {
      const factStore = useFactStore();
      factStore.append({
        header: {
          traceId,
          timestamp: Date.now(),
          type: 'FACT' as const,
          domain: 'CHAT',
        },
        payload: {
          event: 'FACT_CHAT_SEND_REQ',
          character_id: String(characterId || ''),
          text_len: typeof userText === 'string' ? userText.length : 0,
          ts: Date.now(),
        },
      } as any);
    } catch { }

    try {
      const now = Date.now();
      const resp = await apiClient.post(ChatInputDC.getChatInteractPath(), {
        character_id: String(characterId || ''),
        text: String(userText || ''),
        ts: now,
      });

      try {
        const voucherStore = useVoucherStore();
        voucherStore.append({
          header: { traceId, timestamp: now, type: 'VOUCHER', domain: 'CHAT' },
          payload: {
            event: 'VCH_CHAT_INTERACT_RESULT',
            ok: true,
            ts: now,
            character_id: String(characterId || ''),
            status: (resp as any)?.status,
            matchID: (resp as any)?.matchID,
          },
        } as any);
      } catch { }
    } catch {
      try {
        const now = Date.now();
        const voucherStore = useVoucherStore();
        voucherStore.append({
          header: { traceId, timestamp: now, type: 'VOUCHER', domain: 'CHAT' },
          payload: { event: 'VCH_CHAT_INTERACT_RESULT', ok: false, ts: now, character_id: String(characterId || '') },
        } as any);
      } catch { }
    }

    try {
      await ChatSerializer.selectChar(characterId);
    } catch { }

    const useSql = ChatInputDC.readUseSql(opts);

    let result: { ok: boolean; state: number; pos: number; total: number } | null = null;
    let usedSql = false;
    if (useSql) {
      try {
        const picked = await ChatInputDC.buildReplyBySql(characterId, userText || '');
        result = await ChatSerializer.sendWithReply(userText || '', picked.replyText);
        usedSql = true;

        try {
          const db = SqliteAdapter.getInstance();
          db.run(
            `
            INSERT INTO chat_trace (char_id, user_text, intent, template_id, reply_text, decision_path)
            VALUES (?, ?, ?, ?, ?, ?)
            `,
            [characterId, userText || '', picked.intent, picked.templateId, picked.replyText, picked.decisionPath]
          );
        } catch { }
      } catch { }
    }

    if (!result) {
      result = await ChatSerializer.send(userText || '');
    }

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_chat_send',
      status: result.ok ? 'success' : 'rejected',
      data: { characterId, textLen: typeof userText === 'string' ? userText.length : 0, state: result.state, total: result.total, usedSql },
    });

    return result.ok;
  }

  static async *dc_chat_stream(opts?: ChatStreamOptions): AsyncGenerator<string, void, void> {
    const traceId = `chat-stream-${Date.now()}`;
    TelemetryReporter.setTraceId(traceId);

    const maxCharsPerStep = Math.max(1, Number(opts?.maxCharsPerStep ?? 6) | 0);
    const stepDelayMs = Math.max(0, Number(opts?.stepDelayMs ?? 24) | 0);
    const maxSteps = Math.max(1, Number(opts?.maxSteps ?? 2000) | 0);

    let steps = 0;

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_chat_stream',
      status: 'running',
      data: { maxCharsPerStep, stepDelayMs, maxSteps },
    });

    while (steps < maxSteps) {
      steps += 1;
      const r = await ChatSerializer.streamStep(maxCharsPerStep);
      if (!r.ok) {
        void TelemetryReporter.report({
          type: 'CMD',
          name: 'dc_chat_stream',
          status: 'failure',
          data: { reason: 'WASM_REJECTED', steps },
        });
        return;
      }

      if (r.chunk) yield r.chunk;
      if (r.done) {
        void TelemetryReporter.report({
          type: 'CMD',
          name: 'dc_chat_stream',
          status: 'success',
          data: { steps, total: r.total },
        });

        try {
          const factStore = useFactStore();
          factStore.append({
            header: {
              traceId,
              timestamp: Date.now(),
              type: 'FACT' as const,
              domain: 'CHAT',
            },
            payload: {
              event: 'FACT_CHAT_STREAM_DONE',
              steps,
              total: r.total,
              ts: Date.now(),
            },
          } as any);
        } catch { }

        return;
      }

      if (stepDelayMs > 0) {
        await new Promise<void>((resolve) => setTimeout(resolve, stepDelayMs));
      }
    }

    void TelemetryReporter.report({
      type: 'CMD',
      name: 'dc_chat_stream',
      status: 'failure',
      data: { reason: 'MAX_STEPS', steps },
    });
  }
}
