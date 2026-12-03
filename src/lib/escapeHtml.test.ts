import { describe, expect, it } from "vitest";
import { escapeHtml } from "./escapeHtml";

describe("escapeHtml", () => {
  it("escapes html tags and script payloads", () => {
    const out = escapeHtml('<img src=x onerror=alert(1)>');
    expect(out).not.toContain("<img");
    expect(out).toContain("&lt;img");
    expect(out).toContain("&gt;");
  });

  it("escapes quotes and ampersands", () => {
    expect(escapeHtml(`<img src=x onerror="alert('xss')">`)).toBe(
      `&lt;img src=x onerror=&quot;alert(&#039;xss&#039;)&quot;&gt;`,
    );
    expect(escapeHtml("A & B")).toBe("A &amp; B");
  });

  it("leaves plain text unchanged", () => {
    expect(escapeHtml("Hello world")).toBe("Hello world");
  });
});
