import TaskFilter from "./ TaskFilter";
import TaskItem from "./TaskItem";
import { useState, useEffect } from "react";
// types/index.ts
export type TaskStatus = "pending" | "in-progress" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: "low" | "medium" | "high";
  dueDate: string;
}

export interface TaskListProps {
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}

// 1. Map over the tasks and render a TaskListItem for each task
// 2. Pass the onStatusChange and onDelete to the TaskListItem
// 3. Add the select5 and delete button and use the nStatusChange and onDelete to handle the user interactions
// 4. Implement the filter feature

// Type for filters
type Filters = {
  status?: TaskStatus;
  priority?: "low" | "medium" | "high";
};

function TaskList({ tasks, onStatusChange, onDelete }: TaskListProps) {
  const [filteredTasks, setFilteredTasks] = useState<Task[]>(tasks);

  const [currentFilters, setCurrentFilters] = useState<Filters>({});

  const applyFilters = (filters: Filters, tasksToFilter: Task[]) => {
    const results = tasks.filter((task) => {
      if (filters.status && filters.priority) {
        return (
          task.status === filters.status && task.priority == filters.priority
        );
      }

      if (filters.status) {
        return task.status === filters.status;
      }

      if (filters.priority) {
        return task.priority === filters.priority;
      }

      if (!filters.status && !filters.priority) {
        return true;
      }
    });

    console.log(results);
    setFilteredTasks(results);
    return results;
  };

  useEffect(() => {
    // This runs whenever the 'tasks' array changes (i.e., after a delete/add).
    // It reapplies the current filters to the new, updated list.
    applyFilters(currentFilters, tasks);

    // The effect depends on 'tasks' and 'currentFilters' to ensure it runs correctly
  }, [tasks, currentFilters]);

  // Update onFilterChange to store filters and use the helper function
  const onFilterChange = (filters: Filters) => {
    console.log(filters);

    // Store the new filters
    setCurrentFilters(filters);

    // Apply filters to the current tasks list
    applyFilters(filters, tasks);
  };

  return (
    <div className="w-[50%] h-full">

      <TaskFilter onFilterChange={onFilterChange} />

      {filteredTasks.map((task) => (
        <TaskItem
          task={task}
          key={task.id}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;
