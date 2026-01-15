import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Task } from "@/components/kanban/TaskCard";
import {
  Calendar,
  Clock,
  Flag,
  Tag,
  Users,
  Paperclip,
  MessageSquare,
  CheckSquare,
  Plus,
  X,
  Send,
  MoreHorizontal,
  Edit2,
  Trash2,
  ChevronRight,
} from "lucide-react";

interface TaskDetailModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
}

const priorityLabels = {
  urgent: { label: "Urgent", color: "bg-priority-urgent" },
  high: { label: "High", color: "bg-priority-high" },
  medium: { label: "Medium", color: "bg-priority-medium" },
  low: { label: "Low", color: "bg-priority-low" },
};

const TaskDetailModal = ({ task, isOpen, onClose }: TaskDetailModalProps) => {
  const [comment, setComment] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  if (!task) return null;

  const mockComments = [
    {
      id: "1",
      author: { name: "John Doe", avatar: "" },
      content: "This looks great! Let's move forward with the implementation.",
      timestamp: "2 hours ago",
    },
    {
      id: "2",
      author: { name: "Jane Smith", avatar: "" },
      content: "I've added the initial design files. Please review when you get a chance.",
      timestamp: "1 day ago",
    },
  ];

  const mockSubtasks = [
    { id: "1", title: "Research competitors", completed: true },
    { id: "2", title: "Create wireframes", completed: true },
    { id: "3", title: "Design high-fidelity mockups", completed: false },
    { id: "4", title: "Get stakeholder approval", completed: false },
  ];

  const mockActivity = [
    { id: "1", action: "created this task", user: "John Doe", time: "3 days ago" },
    { id: "2", action: "changed priority to High", user: "Jane Smith", time: "2 days ago" },
    { id: "3", action: "added a comment", user: "John Doe", time: "2 hours ago" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0">
        <div className="flex h-full">
          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            <DialogHeader className="p-6 pb-4 border-b border-border">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Labels */}
                  {task.labels.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {task.labels.map((label) => (
                        <span
                          key={label.id}
                          className="px-2 py-0.5 text-xs font-medium rounded-full text-white"
                          style={{ backgroundColor: label.color }}
                        >
                          {label.name}
                        </span>
                      ))}
                    </div>
                  )}
                  <DialogTitle className="text-xl font-semibold">
                    {task.title}
                  </DialogTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </DialogHeader>

            <div className="p-6 space-y-6">
              {/* Description */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                  <Edit2 className="h-4 w-4" />
                  Description
                </h4>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-foreground">
                    {task.description || "No description provided. Click to add one."}
                  </p>
                </div>
              </div>

              {/* Subtasks */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                  <CheckSquare className="h-4 w-4" />
                  Subtasks ({mockSubtasks.filter((s) => s.completed).length}/{mockSubtasks.length})
                </h4>
                <div className="space-y-2">
                  {mockSubtasks.map((subtask) => (
                    <div
                      key={subtask.id}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={subtask.completed}
                        className="h-4 w-4 rounded border-border"
                        readOnly
                      />
                      <span
                        className={`text-sm ${
                          subtask.completed ? "text-muted-foreground line-through" : "text-foreground"
                        }`}
                      >
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground">
                    <Plus className="h-4 w-4 mr-2" />
                    Add subtask
                  </Button>
                </div>
              </div>

              {/* Attachments */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                  <Paperclip className="h-4 w-4" />
                  Attachments ({task.attachmentsCount})
                </h4>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Paperclip className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Drop files here or click to upload
                  </p>
                  <Button variant="outline" size="sm">
                    Browse Files
                  </Button>
                </div>
              </div>

              {/* Comments */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Comments ({mockComments.length})
                </h4>
                <div className="space-y-4">
                  {/* Comment Input */}
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        JD
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Textarea
                        placeholder="Add a comment..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="min-h-[80px] resize-none"
                      />
                      <div className="flex justify-end mt-2">
                        <Button size="sm" disabled={!comment.trim()}>
                          <Send className="h-4 w-4 mr-2" />
                          Send
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Comments List */}
                  {mockComments.map((c) => (
                    <div key={c.id} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                          {c.author.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">{c.author.name}</span>
                          <span className="text-xs text-muted-foreground">{c.timestamp}</span>
                        </div>
                        <p className="text-sm text-foreground bg-muted/30 rounded-lg p-3">
                          {c.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity */}
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Activity
                </h4>
                <div className="space-y-3">
                  {mockActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-2 text-sm">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="bg-muted text-muted-foreground text-[10px]">
                          {activity.user
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{activity.user}</span>
                      <span className="text-muted-foreground">{activity.action}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-72 border-l border-border bg-muted/20 p-6 space-y-6 overflow-y-auto">
            {/* Priority */}
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Priority
              </h4>
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${priorityLabels[task.priority].color}`} />
                <span className="text-sm font-medium">{priorityLabels[task.priority].label}</span>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Due Date
              </h4>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>
                  {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "No due date"}
                </span>
              </div>
            </div>

            {/* Assignees */}
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Assignees
              </h4>
              <div className="space-y-2">
                {task.assignees.map((assignee) => (
                  <div key={assignee.id} className="flex items-center gap-2">
                    <Avatar className="h-7 w-7">
                      <AvatarImage src={assignee.avatar} />
                      <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                        {assignee.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{assignee.name}</span>
                  </div>
                ))}
                <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground">
                  <Plus className="h-4 w-4 mr-2" />
                  Add assignee
                </Button>
              </div>
            </div>

            {/* Labels */}
            <div>
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Labels
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {task.labels.map((label) => (
                  <span
                    key={label.id}
                    className="px-2 py-0.5 text-xs font-medium rounded-full text-white"
                    style={{ backgroundColor: label.color }}
                  >
                    {label.name}
                  </span>
                ))}
                <Button variant="ghost" size="sm" className="h-6 text-muted-foreground">
                  <Plus className="h-3 w-3 mr-1" />
                  Add
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-border space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Edit2 className="h-4 w-4 mr-2" />
                Edit Task
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start text-destructive hover:text-destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Task
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TaskDetailModal;
