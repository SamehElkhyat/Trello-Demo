import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  MessageSquare,
  Paperclip,
  CheckSquare,
  MoreHorizontal,
} from "lucide-react";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: "urgent" | "high" | "medium" | "low";
  labels: { id: string; name: string; color: string }[];
  assignees: { id: string; name: string; avatar?: string }[];
  dueDate?: string;
  commentsCount: number;
  attachmentsCount: number;
  subtasksComplete: number;
  subtasksTotal: number;
}

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

const priorityColors = {
  urgent: "bg-priority-urgent",
  high: "bg-priority-high",
  medium: "bg-priority-medium",
  low: "bg-priority-low",
};

const TaskCard = ({ task, onClick }: TaskCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isOverdue =
    task.dueDate && new Date(task.dueDate) < new Date() ? true : false;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={`task-card group ${isDragging ? "dragging" : ""}`}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Priority Indicator */}
      <div
        className={`absolute top-0 left-0 w-1 h-full rounded-l-lg ${priorityColors[task.priority]}`}
      />

      {/* Labels */}
      {task.labels.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {task.labels.map((label) => (
            <span
              key={label.id}
              className="px-2 py-0.5 text-[10px] font-medium rounded-full text-white"
              style={{ backgroundColor: label.color }}
            >
              {label.name}
            </span>
          ))}
        </div>
      )}

      {/* Title */}
      <h4 className="font-medium text-sm text-foreground leading-snug mb-2 line-clamp-2">
        {task.title}
      </h4>

      {/* Description Preview */}
      {task.description && (
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/50">
        <div className="flex items-center gap-3 text-muted-foreground">
          {/* Due Date */}
          {task.dueDate && (
            <div
              className={`flex items-center gap-1 text-xs ${isOverdue ? "text-destructive" : ""}`}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {new Date(task.dueDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          )}

          {/* Comments */}
          {task.commentsCount > 0 && (
            <div className="flex items-center gap-1 text-xs">
              <MessageSquare className="h-3.5 w-3.5" />
              <span>{task.commentsCount}</span>
            </div>
          )}

          {/* Attachments */}
          {task.attachmentsCount > 0 && (
            <div className="flex items-center gap-1 text-xs">
              <Paperclip className="h-3.5 w-3.5" />
              <span>{task.attachmentsCount}</span>
            </div>
          )}

          {/* Subtasks */}
          {task.subtasksTotal > 0 && (
            <div className="flex items-center gap-1 text-xs">
              <CheckSquare className="h-3.5 w-3.5" />
              <span>
                {task.subtasksComplete}/{task.subtasksTotal}
              </span>
            </div>
          )}
        </div>

        {/* Assignees */}
        {task.assignees.length > 0 && (
          <div className="flex -space-x-2">
            {task.assignees.slice(0, 3).map((assignee) => (
              <Avatar
                key={assignee.id}
                className="h-6 w-6 border-2 border-card"
              >
                <AvatarImage src={assignee.avatar} />
                <AvatarFallback className="text-[10px] bg-primary text-primary-foreground">
                  {assignee.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            ))}
            {task.assignees.length > 3 && (
              <div className="flex items-center justify-center h-6 w-6 rounded-full bg-muted text-[10px] font-medium border-2 border-card">
                +{task.assignees.length - 3}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Hover Actions */}
      <button className="absolute top-2 right-2 p-1 rounded hover:bg-muted opacity-0 group-hover:opacity-100 transition-opacity">
        <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
      </button>
    </motion.div>
  );
};

export default TaskCard;
