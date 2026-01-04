import { Dispatch, SetStateAction } from "react";
import { Column } from "../Column/Column";
import { Status, Task } from "../../types/task";
import { statusTitle } from "../../utils/helpers";

type Props = {
  tasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
};

const order: Status[] = ["backlog", "ready", "inProgress", "finished"];

export function Board({ tasks, setTasks }: Props) {
  return (
    <div className="board">
      {order.map((status) => (
        <Column key={status} status={status} title={statusTitle[status]} tasks={tasks} setTasks={setTasks} />
      ))}
    </div>
  );
}
