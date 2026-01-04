import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Header } from "../components/Header/Header";
import { Task } from "../types/task";
import { loadTasks, saveTasks } from "../utils/storage";

export function TaskPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [descDraft, setDescDraft] = useState("");

  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const task = useMemo(() => tasks.find((t) => t.id === id), [tasks, id]);

  useEffect(() => {
    if (task) setDescDraft(task.description ?? "");
  }, [task]);

  if (!id) {
    return (
      <div className="appRoot">
        <Header />
        <main className="main">
          <div className="taskCard">Task id is missing</div>
        </main>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="appRoot">
        <Header />
        <main className="main">
          <div className="taskCard">
            <div className="taskHeaderRow">
              <h2 className="taskTitle">Task not found</h2>
              <button className="iconButton" onClick={() => navigate("/")}>
                ✕
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const shownDescription =
    task.description && task.description.trim().length > 0 ? task.description : "This task has no description";

  const saveDescription = () => {
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, description: descDraft } : t)));
  };

  return (
    <div className="appRoot">
      <Header />
      <main className="main">
        <div className="taskCard">
          <div className="taskHeaderRow">
            <h2 className="taskTitle">{task.title}</h2>
            <button className="iconButton" onClick={() => navigate("/")}>
              ✕
            </button>
          </div>

          <div className="taskDescriptionPreview">{shownDescription}</div>

          <textarea className="taskTextarea" value={descDraft} onChange={(e) => setDescDraft(e.target.value)} />

          <button className="primaryButton" onClick={saveDescription}>
            Save
          </button>
        </div>
      </main>
    </div>
  );
}
