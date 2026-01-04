import { Status, Task } from "../types/task";

export const statusTitle: Record<Status, string> = {
  backlog: "Backlog",
  ready: "Ready",
  inProgress: "In Progress",
  finished: "Finished",
};

export const prevStatus: Record<Exclude<Status, "backlog">, Status> = {
  ready: "backlog",
  inProgress: "ready",
  finished: "inProgress",
};

export function uid(): string {
  // no comments requested; ok
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const c: any = typeof crypto !== "undefined" ? crypto : null;
  if (c?.randomUUID) return c.randomUUID();
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function tasksByStatus(tasks: Task[], status: Status): Task[] {
  return tasks.filter((t) => t.status === status);
}
