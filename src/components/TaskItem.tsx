import type { TaskStatus, Task } from "./TaskList";
import { useState } from "react";


export interface TaskItemProps {
  task: Task;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}

type Priority = "low" | "medium" | "high";

function TaskItem({ task, onStatusChange, onDelete }: TaskItemProps) {
  const [currentStatus, setCurrentStatus] = useState(task.status);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrentStatus(e.target.value as TaskStatus);
    onStatusChange(task.id, e.target.value as TaskStatus);
  };

  const statusStyles: { [key in TaskStatus]: string } = {
    pending: "text-yellow-500 bg-yellow-100 rounded-sm",
    "in-progress": "text-blue-500 bg-blue-100 rounded-sm",
    completed: "text-green-500 bg-green-100 rounded-sm",
  };

  const priorityStyles: { [key in Priority]: string } = {
    low: "text-yellow-500",
    medium: "text-blue-500",
    high: "text-red-500",
  };

  
  return (
    <div className="mb-5 grid grid-cols-2 border-2 border-gray-700 rounded-md p-5">
      <div className="flex flex-col gap-2">
        <div className="text-xl font-semibold">{task.title}</div>
        <div className="text-[#EEEEEE] text-[12px]">{task.description}</div>
        {/* <div>
          Status:{" "}
          <span className={statusStyles[task.status]}>{task.status}</span>
        </div> */}
        <div className="grid grid-cols-2">
          <div
            className={`text-[#EEEEEE] text-[11px] w-[100px] ${
              priorityStyles[task.priority]
            }`}
          >
            Priority:{" "}
            <span className={priorityStyles[task.priority]}>
              {task.priority}
            </span>
          </div>
          <div className="text-[#EEEEEE] text-[10px] ml-[-40px]">
            Due Date: {task.dueDate}
          </div>
        </div>
      </div>

      <select
        value={currentStatus}
        onChange={handleChange}
        className={`ml-auto h-10 ${statusStyles[currentStatus]}`}
      >
        <option value="pending">
          <span>Pending</span>
        </option>
        <option value="in-progress">
          <span>In Progress</span>
        </option>
        <option value="completed">
          <span>Completed</span>
        </option>
      </select>
   
      <div>
     
      </div>
            <div className="text-right">
      <button className="text-red-500 rounded-md py-2 w-20 border border-red-500 " onClick={() => onDelete(task.id)}>delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
