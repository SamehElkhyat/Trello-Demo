import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import BoardColumn, { Column } from "./BoardColumn";
import TaskCard, { Task } from "./TaskCard";

interface KanbanBoardProps {
  columns: Column[];
  onColumnsChange: (columns: Column[]) => void;
  onTaskClick?: (task: Task) => void;
  onAddTask?: (columnId: string) => void;
}

const KanbanBoard = ({
  columns,
  onColumnsChange,
  onTaskClick,
  onAddTask,
}: KanbanBoardProps) => {
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const findColumnByTaskId = (taskId: string): Column | undefined => {
    return columns.find((col) => col.tasks.some((t) => t.id === taskId));
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const column = findColumnByTaskId(active.id as string);
    if (column) {
      const task = column.tasks.find((t) => t.id === active.id);
      setActiveTask(task || null);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeColumn = findColumnByTaskId(activeId);
    const overColumn =
      findColumnByTaskId(overId) || columns.find((col) => col.id === overId);

    if (!activeColumn || !overColumn || activeColumn.id === overColumn.id)
      return;

    const activeTask = activeColumn.tasks.find((t) => t.id === activeId);
    if (!activeTask) return;

    const newColumns = columns.map((col) => {
      if (col.id === activeColumn.id) {
        return {
          ...col,
          tasks: col.tasks.filter((t) => t.id !== activeId),
        };
      }
      if (col.id === overColumn.id) {
        const overTaskIndex = col.tasks.findIndex((t) => t.id === overId);
        const newTasks = [...col.tasks];
        if (overTaskIndex >= 0) {
          newTasks.splice(overTaskIndex, 0, activeTask);
        } else {
          newTasks.push(activeTask);
        }
        return {
          ...col,
          tasks: newTasks,
        };
      }
      return col;
    });

    onColumnsChange(newColumns);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId === overId) return;

    const activeColumn = findColumnByTaskId(activeId);
    if (!activeColumn) return;

    const oldIndex = activeColumn.tasks.findIndex((t) => t.id === activeId);
    const newIndex = activeColumn.tasks.findIndex((t) => t.id === overId);

    if (oldIndex !== -1 && newIndex !== -1) {
      const newColumns = columns.map((col) => {
        if (col.id === activeColumn.id) {
          return {
            ...col,
            tasks: arrayMove(col.tasks, oldIndex, newIndex),
          };
        }
        return col;
      });
      onColumnsChange(newColumns);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6 overflow-x-auto pb-4 min-h-[600px]">
        {columns.map((column) => (
          <BoardColumn
            key={column.id}
            column={column}
            onAddTask={() => onAddTask?.(column.id)}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask && (
          <div className="rotate-3 opacity-90">
            <TaskCard task={activeTask} />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
};

export default KanbanBoard;
