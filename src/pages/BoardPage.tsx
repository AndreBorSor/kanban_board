import { useEffect, useMemo, useState } from "react";
import { Board } from "../components/Board/Board";
import { Footer } from "../components/Footer/Footer";
import { Header } from "../components/Header/Header";
import { Task } from "../types/task";
import { loadTasks, saveTasks } from "../utils/storage";
import { tasksByStatus } from "../utils/helpers";
import { mockTasks } from "../data/mock";

export function BoardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const stored = loadTasks();
    setTasks(stored.length ? stored : mockTasks);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const activeCount = useMemo(() => tasksByStatus(tasks, "backlog").length, [tasks]);
  const finishedCount = useMemo(() => tasksByStatus(tasks, "finished").length, [tasks]);

  return (
    <div className="appRoot">
      <Header />
      <main className="main">
        <Board tasks={tasks} setTasks={setTasks} />
      </main>
      <Footer activeCount={activeCount} finishedCount={finishedCount} />
    </div>
  );
}
