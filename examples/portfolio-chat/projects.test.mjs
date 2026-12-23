import { test } from "node:test";
import assert from "node:assert/strict";
import { projects, searchProjects, describeProject } from "./projects.mjs";

test("empty query returns every project", () => {
  assert.equal(searchProjects("").length, projects.length);
  assert.equal(searchProjects().length, projects.length);
});

test("search matches stack case-insensitively", () => {
  const names = searchProjects("swiftui").map((p) => p.name);
  assert.deepEqual(names, ["Pet Care"]);
});

test("search matches tags", () => {
  const names = searchProjects("mern").map((p) => p.name).sort();
  assert.deepEqual(names, ["EvoCartel", "Sparkfolio"]);
});

test("unknown query returns no projects", () => {
  assert.deepEqual(searchProjects("kubernetes"), []);
});

test("describeProject is a single line with name and stack", () => {
  const line = describeProject(projects[0]);
  assert.ok(line.startsWith("Sparkfolio (React"));
  assert.ok(!line.includes("\n"));
});
