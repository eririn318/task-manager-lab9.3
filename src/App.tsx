import { useState } from "react";
import TaskList, { type Task, type TaskStatus } from "./components/TaskList";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Task 1",
      description: "Description 1",
      status: "pending",
      priority: "high",
      dueDate: "2025-06-20",
    },
    {
      id: "2",
      title: "Task 2",
      description: "Description 2",
      status: "pending",
      priority: "medium",
      dueDate: "2025-06-18",
    },
    {
      id: "3",
      title: "Task 3",
      description: "Description 3",
      status: "in-progress",
      priority: "low",
      dueDate: "2025-06-14",
    },
    // {
    //   id: "4",
    //   title: "Write unit tests",
    //   description: "Add coverage for the user service module.",
    //   status: "in-progress",
    //   priority: "low",
    //   dueDate: "2025-06-22",
    // },
    // {
    //   id: "5",
    //   title: "Deploy to staging",
    //   description: "Push the latest build to the staging environment for QA.",
    //   status: "completed",
    //   priority: "medium",
    //   dueDate: "2025-06-10",
    // },
  ]);
  const onDelete = (id: string) => {
    
    console.log("deleting tasks..." + id);
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const onStatusChange = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  return (
    <div className="flex flex-col items-center justify-center bg-zinc-900 text-white h-full">
      <h1 className="text-5xl my-10">Tasks Manager App</h1>

      <TaskList
        tasks={tasks}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
      />
    </div>
  );
}

export default App;
