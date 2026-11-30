type Level = "debug" | "info" | "warn" | "error";

// Debug lines (a pair per socket) stay off unless LOG_LEVEL=debug: they flood the logs of the free plan.
const write = (level: Level, message: string, ...details: unknown[]) => {
  if (level === "debug" && process.env.LOG_LEVEL !== "debug") return;
  console[level === "debug" ? "log" : level](`${new Date().toISOString()} [${level}] ${message}`, ...details);
};

export const logger = {
  debug: (message: string, ...details: unknown[]) => write("debug", message, ...details),
  info: (message: string, ...details: unknown[]) => write("info", message, ...details),
  warn: (message: string, ...details: unknown[]) => write("warn", message, ...details),
  error: (message: string, ...details: unknown[]) => write("error", message, ...details),
};
