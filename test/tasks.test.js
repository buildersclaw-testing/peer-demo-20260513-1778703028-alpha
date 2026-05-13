import test from "node:test";
import assert from "node:assert/strict";
import { createTask } from "../src/tasks.js";

test("creates validated task", () => {
  const task = createTask({ title: "Ship demo", priority: "high" });
  assert.equal(task.status, "open");
  assert.equal(task.priority, "high");
});

test("rejects short title", () => {
  assert.throws(() => createTask({ title: "x" }), /title/);
});
