import { Task } from "../types/task";

export const mockTasks: Task[] = [
  { id: "1", title: "Login page – performance issues", status: "backlog" },
  { id: "2", title: "Sprint bugfix", status: "backlog" },

  { id: "3", title: "Shop page – performance issues", status: "ready" },
  { id: "4", title: "Checkout bugfix", status: "ready" },
  { id: "5", title: "Shop bug1", status: "ready" },
  { id: "6", title: "Shop bug2", status: "ready" },
  { id: "7", title: "Shop bug3", status: "ready" },
  { id: "8", title: "Shop bug4", status: "ready" },
  { id: "9", title: "Shop bug5", status: "ready" },
  { id: "10", title: "Shop bug6", status: "ready" },
  { id: "11", title: "Shop page – performance issues", status: "ready" },

  { id: "12", title: "User page – performance issues", status: "inProgress" },
  { id: "13", title: "Auth bugfix", status: "inProgress" },

  { id: "14", title: "Main page – performance issues", status: "finished" },
  { id: "15", title: "Main page bugfix", status: "finished" },
];
