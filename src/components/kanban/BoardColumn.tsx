import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import TaskCard, { Task } from "./TaskCard";
import { Plus, MoreHorizontal } from "lucide-react";

export interface Column {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
}

interface BoardColumnProps {
  column: Column;
  onAddTask?: () => void;
  onTaskClick?: (task: Task) => void;
}

const BoardColumn = ({ column, onAddTask, onTaskClick }: BoardColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col w-80 flex-shrink-0"
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <div className={`h-3 w-3 rounded-full ${column.color}`} />
          <h3 className="font-semibold text-sm text-foreground">
            {column.title}
          </h3>
          <span className="flex items-center justify-center h-5 w-5 rounded-full bg-muted text-xs font-medium text-muted-foreground">
            {column.tasks.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onAddTask}
            className="h-7 w-7"
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" className="h-7 w-7">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Tasks Container */}
      <div
        ref={setNodeRef}
        className={`flex-1 kanban-column transition-colors ${
          isOver ? "bg-primary/5 ring-2 ring-primary/20" : ""
        }`}
      >
        <SortableContext
          items={column.tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {column.tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => onTaskClick?.(task)}
              />
            ))}
          </div>
        </SortableContext>

        {/* Add Task Button */}
        <Button
          variant="ghost"
          onClick={onAddTask}
          className="w-full mt-3 justify-start text-muted-foreground hover:text-foreground"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </div>
    </motion.div>
  );
};

export default BoardColumn;
