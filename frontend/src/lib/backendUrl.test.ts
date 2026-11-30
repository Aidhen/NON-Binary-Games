import { afterEach, describe, expect, it, vi } from "vitest";
import { backendUrl } from "./backendUrl";

describe("backendUrl", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("uses the configured address", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SOCKET_URL", "https://api.example.com");
    expect(backendUrl()).toBe("https://api.example.com");
  });

  it("falls back to localhost outside production", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_SOCKET_URL", "");
    expect(backendUrl()).toBe("http://localhost:4000");
  });

  it("throws in production when the address is missing", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SOCKET_URL", "");
    expect(() => backendUrl()).toThrow(/NEXT_PUBLIC_SOCKET_URL/);
  });
});
