import { describe, expect, it } from "vitest";
import { formatRange } from "./date";
import { getAdjacentProjects, projects } from "../content";

describe("experience dates", () => {
  it("shows Cloudconda as July 2026 to present", () => {
    expect(formatRange("2026-07", null)).toBe("Jul 2026 — Present");
  });
  it("shows Xelinq as August 2025 to June 2026", () => {
    expect(formatRange("2025-08", "2026-06")).toBe("Aug 2025 — Jun 2026");
  });
});

describe("project navigation", () => {
  it("wraps from the last project back to the first", () => {
    const last = projects[projects.length - 1]!;
    expect(getAdjacentProjects(last.slug).next?.slug).toBe(projects[0]!.slug);
  });
});
