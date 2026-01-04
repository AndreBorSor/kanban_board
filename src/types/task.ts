export type Status = "backlog" | "ready" | "inProgress" | "finished";

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: Status;
};
