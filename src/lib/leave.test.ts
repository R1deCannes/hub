import { describe, expect, it } from "vitest";
import { countWorkingDays, covers, toDay } from "./leave";

describe("countWorkingDays", () => {
  it("skips the weekend", () => {
    expect(countWorkingDays(toDay("2026-11-20"), toDay("2026-11-23"))).toBe(2); // Fri + Mon
  });
  it("skips a holiday", () => {
    expect(countWorkingDays(toDay("2026-12-21"), toDay("2026-12-25"), [toDay("2026-12-25")])).toBe(4);
  });
  it("covers both ends", () => {
    expect(covers({ startDate: toDay("2026-11-23"), endDate: toDay("2026-11-27") }, toDay("2026-11-27"))).toBe(true);
  });
});
