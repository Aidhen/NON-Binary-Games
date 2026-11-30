import { afterEach, describe, expect, it, vi } from "vitest";
import { logger } from "./logger";

describe("logger", () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });

  it("drops debug lines unless LOG_LEVEL=debug", () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    vi.stubEnv("LOG_LEVEL", "");
    logger.debug("hidden");
    expect(log).not.toHaveBeenCalled();
    vi.stubEnv("LOG_LEVEL", "debug");
    logger.debug("shown");
    expect(log).toHaveBeenCalledTimes(1);
  });

  it("always writes warnings and errors", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    logger.warn("w");
    logger.error("e");
    expect(warn).toHaveBeenCalledTimes(1);
    expect(error).toHaveBeenCalledTimes(1);
  });
});
