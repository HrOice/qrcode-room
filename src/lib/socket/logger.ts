function timestamp(): string {
  const d = new Date();
  const pad = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`;
}

function formatData(data?: Record<string, unknown>): string {
  if (!data || Object.keys(data).length === 0) return '';
  const parts = Object.entries(data).map(([k, v]) => {
    if (v === undefined) return `${k}=undefined`;
    if (v === null) return `${k}=null`;
    if (v instanceof Error) return `${k}=${v.message}`;
    if (typeof v === 'object') return `${k}=${JSON.stringify(v)}`;
    return `${k}=${v}`;
  });
  return ' | ' + parts.join(' ');
}

export type Logger = {
  info(event: string, data?: Record<string, unknown>): void;
  warn(event: string, data?: Record<string, unknown>): void;
  error(event: string, data?: Record<string, unknown>): void;
};

export function createLogger(module: string): Logger {
  const tag = `[${module}]`;
  return {
    info(event, data) {
      console.log(`[${timestamp()}] ${tag} [INFO] [${event}]${formatData(data)}`);
    },
    warn(event, data) {
      console.warn(`[${timestamp()}] ${tag} [WARN] [${event}]${formatData(data)}`);
    },
    error(event, data) {
      console.error(`[${timestamp()}] ${tag} [ERROR] [${event}]${formatData(data)}`);
    },
  };
}
