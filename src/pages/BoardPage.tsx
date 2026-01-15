import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import KanbanBoard from "@/components/kanban/KanbanBoard";
import TaskDetailModal from "@/components/modals/TaskDetailModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Task } from "@/components/kanban/TaskCard";
import { Column } from "@/components/kanban/BoardColumn";
import {
  ChevronLeft,
  Plus,
  Filter,
  Search,
  MoreHorizontal,
  Star,
  Users,
  Settings,
  Share2,
} from "lucide-react";

const BoardPage = () => {
  const { workspaceId, boardId } = useParams();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [columns, setColumns] = useState<Column[]>([
    {
      id: "todo",
      title: "To Do",
      color: "bg-status-todo",
      tasks: [
        {
          id: "task-1",
          title: "Research competitor analysis",
          description:
            "Analyze top 5 competitors and create a comprehensive report",
          priority: "high",
          labels: [
            { id: "l1", name: "Research", color: "#6366f1" },
            { id: "l2", name: "Strategy", color: "#8b5cf6" },
          ],
          assignees: [
            { id: "u1", name: "John Doe" },
            { id: "u2", name: "Jane Smith" },
          ],
          dueDate: "2024-01-15",
          commentsCount: 5,
          attachmentsCount: 2,
          subtasksComplete: 2,
          subtasksTotal: 5,
        },
        {
          id: "task-2",
          title: "Create wireframes for new dashboard",
          priority: "medium",
          labels: [{ id: "l3", name: "Design", color: "#22c55e" }],
          assignees: [{ id: "u3", name: "Mike Johnson" }],
          dueDate: "2024-01-18",
          commentsCount: 3,
          attachmentsCount: 1,
          subtasksComplete: 0,
          subtasksTotal: 3,
        },
        {
          id: "task-3",
          title: "Review API documentation",
          priority: "low",
          labels: [{ id: "l4", name: "Documentation", color: "#f59e0b" }],
          assignees: [],
          commentsCount: 0,
          attachmentsCount: 0,
          subtasksComplete: 0,
          subtasksTotal: 0,
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      color: "bg-status-in-progress",
      tasks: [
        {
          id: "task-4",
          title: "Implement user authentication",
          description: "Set up JWT-based auth with refresh tokens",
          priority: "urgent",
          labels: [
            { id: "l5", name: "Backend", color: "#ef4444" },
            { id: "l6", name: "Security", color: "#f97316" },
          ],
          assignees: [
            { id: "u1", name: "John Doe" },
            { id: "u4", name: "Sarah Wilson" },
          ],
          dueDate: "2024-01-12",
          commentsCount: 12,
          attachmentsCount: 4,
          subtasksComplete: 3,
          subtasksTotal: 6,
        },
        {
          id: "task-5",
          title: "Design system updates",
          priority: "medium",
          labels: [{ id: "l3", name: "Design", color: "#22c55e" }],
          assignees: [{ id: "u3", name: "Mike Johnson" }],
          commentsCount: 8,
          attachmentsCount: 6,
          subtasksComplete: 5,
          subtasksTotal: 8,
        },
      ],
    },
    {
      id: "review",
      title: "In Review",
      color: "bg-warning",
      tasks: [
        {
          id: "task-6",
          title: "Code review: Payment integration",
          priority: "high",
          labels: [
            { id: "l5", name: "Backend", color: "#ef4444" },
            { id: "l7", name: "Review", color: "#ec4899" },
          ],
          assignees: [
            { id: "u2", name: "Jane Smith" },
            { id: "u5", name: "Tom Brown" },
          ],
          dueDate: "2024-01-14",
          commentsCount: 15,
          attachmentsCount: 2,
          subtasksComplete: 4,
          subtasksTotal: 4,
        },
      ],
    },
    {
      id: "done",
      title: "Done",
      color: "bg-status-done",
      tasks: [
        {
          id: "task-7",
          title: "Setup project infrastructure",
          priority: "medium",
          labels: [{ id: "l8", name: "DevOps", color: "#06b6d4" }],
          assignees: [{ id: "u1", name: "John Doe" }],
          commentsCount: 6,
          attachmentsCount: 3,
          subtasksComplete: 5,
          subtasksTotal: 5,
        },
        {
          id: "task-8",
          title: "Initial database schema design",
          priority: "high",
          labels: [{ id: "l5", name: "Backend", color: "#ef4444" }],
          assignees: [
            { id: "u4", name: "Sarah Wilson" },
            { id: "u2", name: "Jane Smith" },
          ],
          commentsCount: 10,
          attachmentsCount: 5,
          subtasksComplete: 8,
          subtasksTotal: 8,
        },
      ],
    },
  ]);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const boardMembers = [
    { id: "u1", name: "John Doe" },
    { id: "u2", name: "Jane Smith" },
    { id: "u3", name: "Mike Johnson" },
    { id: "u4", name: "Sarah Wilson" },
    { id: "u5", name: "Tom Brown" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Board Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4"
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              to={`/workspace/${workspaceId}`}
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Product Development
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">Sprint Board</span>
          </div>

          {/* Board Info & Actions */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Sprint Board</h1>
              <Button variant="ghost" size="icon-sm">
                <Star className="h-4 w-4" />
              </Button>
              <Badge variant="secondary" className="bg-success/10 text-success">
                Active
              </Badge>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 pl-9 pr-4 rounded-lg border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-[200px]"
                />
              </div>

              {/* Filters */}
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>

              {/* Members */}
              <div className="flex items-center">
                <div className="flex -space-x-2">
                  {boardMembers.slice(0, 4).map((member) => (
                    <Avatar
                      key={member.id}
                      className="h-8 w-8 border-2 border-background"
                    >
                      <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  {boardMembers.length > 4 && (
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-muted text-xs font-medium border-2 border-background">
                      +{boardMembers.length - 4}
                    </div>
                  )}
                </div>
                <Button variant="ghost" size="icon-sm" className="ml-1">
                  <Users className="h-4 w-4" />
                </Button>
              </div>

              <div className="h-6 w-px bg-border" />

              {/* Actions */}
              <Button variant="ghost" size="icon-sm">
                <Share2 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon-sm">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>

              {/* Add Column */}
              <Button variant="hero" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Column
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Kanban Board */}
        <KanbanBoard
          columns={columns}
          onColumnsChange={setColumns}
          onTaskClick={handleTaskClick}
          onAddTask={(columnId) => console.log("Add task to", columnId)}
        />

        {/* Task Detail Modal */}
        <TaskDetailModal
          task={selectedTask}
          isOpen={isTaskModalOpen}
          onClose={() => {
            setIsTaskModalOpen(false);
            setSelectedTask(null);
          }}
        />
      </div>
    </DashboardLayout>
  );
};

export default BoardPage;
