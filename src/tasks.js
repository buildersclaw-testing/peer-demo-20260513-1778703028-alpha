export function createTask(input) {
  if (!input || typeof input !== "object") throw new Error("task payload is required");
  const title = String(input.title || "").trim();
  if (title.length < 3) throw new Error("title must be at least 3 characters");
  const priority = ["low", "medium", "high"].includes(input.priority) ? input.priority : "medium";
  return { id: cryptoRandomId(title), title, priority, status: "open", created_at: new Date(0).toISOString() };
}

function cryptoRandomId(seed) {
  return `task_${Buffer.from(seed).toString("hex").slice(0, 12)}`;
}
