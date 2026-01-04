import { Dispatch, SetStateAction, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Status, Task } from "../../types/task";
import { prevStatus, tasksByStatus, uid } from "../../utils/helpers";
import { AddCard } from "../AddCard/AddCard";
import { TaskCard } from "../TaskCard/TaskCard";

type Props = {
  status: Status;
  title: string;
  tasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
};

export function Column({ status, title, tasks, setTasks }: Props) {
  const list = useMemo(() => tasksByStatus(tasks, status), [tasks, status]);

  const isBacklog = status === "backlog";
  const [selectMode, setSelectMode] = useState(false);

  const availableFromPrev = useMemo(() => {
    if (isBacklog) return [];
    const source = prevStatus[status as Exclude<Status, "backlog">];
    return tasksByStatus(tasks, source);
  }, [tasks, status, isBacklog]);

  const addToBacklog = (titleText: string) => {
    setTasks((prev) => [...prev, { id: uid(), title: titleText, status: "backlog" }]);
  };

  const moveFromPrev = (taskId: string) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status } : t)));
    setSelectMode(false);
  };

  return (
    <section className="column">
      <h2 className="columnTitle">{title}</h2>

      <div className={`columnList ${status === "ready" ? "columnListScrollable" : ""}`}>
        {list.map((task) => (
          <Link key={task.id} className="taskLink" to={`/tasks/${task.id}`}>
            <TaskCard title={task.title} />
          </Link>
        ))}
      </div>

      {isBacklog ? (
        <AddCard onSubmit={addToBacklog} />
      ) : (
        <div className="addWrap">
          {!selectMode ? (
            <button
              className={`addButton ${availableFromPrev.length === 0 ? "addButtonDisabled" : ""}`}
              disabled={availableFromPrev.length === 0}
              onClick={() => {
                if (availableFromPrev.length === 0) return;
                setSelectMode(true);
              }}
            >
              + Add card
            </button>
          ) : (
            <select
              className="select"
              defaultValue=""
              onChange={(e) => {
                const val = e.target.value;
                if (!val) return;
                moveFromPrev(val);
              }}
            >
              <option value="" disabled>
                Select task...
              </option>
              {availableFromPrev.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          )}
        </div>
      )}
    </section>
  );
}
