import { describe, expect, test } from "bun:test";
import { greet } from "./index";

describe("greet", () => {
  test("greets by name", () => {
    expect(greet({ name: "abner" })).toBe("hello, abner.");
  });

  test("trims and can be excited", () => {
    expect(greet({ name: "  ts  ", excited: true })).toBe("hello, ts!");
  });

  test("rejects an empty name", () => {
    expect(() => greet({ name: "   " })).toThrow("name must not be empty");
  });
});

// Type tests: checked by `tsc --noEmit`, never run. Every line marked
// as an expected error must fail to compile, or typecheck fails.
void (() => {
  // @ts-expect-error name is required
  greet({});
  // @ts-expect-error excited is a boolean
  greet({ name: "abner", excited: "yes" });
});
