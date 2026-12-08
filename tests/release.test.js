// @vitest-environment node
// Every place the version lives must agree, or the in-app updater misbehaves.
// (Node environment: it reads the project's files from disk.)
import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { APP_VERSION, isNewerVersion } from "../src/utils/updateChecker";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const pkg = JSON.parse(read("package.json"));

describe("release version", () => {
  it("matches across package.json, lock, gradle and updater fallback", () => {
    const lock = JSON.parse(read("package-lock.json"));
    expect(lock.version).toBe(pkg.version);
    expect(lock.packages[""].version).toBe(pkg.version);
    expect(read("android/app/build.gradle")).toContain(`versionName "${pkg.version}"`);
    expect(read("src/utils/updateChecker.js")).toContain(`: "${pkg.version}";`);
    expect(APP_VERSION).toBe(pkg.version);
  });

  it("versionCode is a positive whole number", () => {
    const m = read("android/app/build.gradle").match(/versionCode (\d+)/);
    expect(Number(m[1])).toBeGreaterThan(0);
  });

  it("looks for this repo's APK", () => {
    const src = read("src/utils/updateChecker.js");
    expect(src).toContain("repos/Rushikesh-Nivalkar/Rush-Tube/releases/latest");
    expect(src).toContain("Rush-Tube_V${latestClean}.apk");
  });
});

describe("isNewerVersion", () => {
  it.each([
    ["1.0.0", "0.1.0", true],
    ["0.1.1", "0.1.0", true],
    ["v1.2.0", "1.1.9", true],
    ["v0.1.0", "0.1.0", false],
    ["0.0.9", "0.1.0", false],
    ["garbage", "0.1.0", false],
    ["1.0", "0.1.0", false],
  ])("%s newer than %s → %s", (a, b, want) => {
    expect(isNewerVersion(a, b)).toBe(want);
  });
});
