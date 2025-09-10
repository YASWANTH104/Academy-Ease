import PriorityBadge from "./PriorityBadge";
import { useTasks } from "../context/TaskContext";

const TaskCard = ({ task }) => {
  const { deleteTask } = useTasks();

  const formattedDate = new Date(task.dueDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="task-card">
      <div className="task-card-header">
        <PriorityBadge priority={task.priority} />
        <span className="task-due-date">{formattedDate}</span>
      </div>
      <p className="task-text">{task.text}</p>
      <button onClick={() => deleteTask(task.id)} className="delete-btn">
        Delete
      </button>
    </div>
  );
};

export default TaskCard;
