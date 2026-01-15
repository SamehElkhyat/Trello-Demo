import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronLeft,
  Plus,
  Search,
  MoreHorizontal,
  Star,
  Users,
  Settings,
  FolderKanban,
  Grid3X3,
  List,
  Clock,
  ArrowUpRight,
  Trash2,
  Edit2,
  Share2,
  UserPlus,
} from "lucide-react";

interface Board {
  id: string;
  name: string;
  description?: string;
  color: string;
  tasksCount: number;
  completedCount: number;
  lastUpdated: string;
  isFavorite: boolean;
}

const WorkspacePage = () => {
  const { workspaceId } = useParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const workspace = {
    id: workspaceId,
    name: "Product Development",
    description:
      "Main product roadmap and feature development for our core platform",
    color: "#6366f1",
    role: "owner",
  };

  const boards: Board[] = [
    {
      id: "1",
      name: "Sprint Board",
      description: "Current sprint planning and tracking",
      color: "#6366f1",
      tasksCount: 24,
      completedCount: 18,
      lastUpdated: "2 hours ago",
      isFavorite: true,
    },
    {
      id: "2",
      name: "Product Backlog",
      description: "Feature requests and future roadmap items",
      color: "#8b5cf6",
      tasksCount: 56,
      completedCount: 12,
      lastUpdated: "1 day ago",
      isFavorite: false,
    },
    {
      id: "3",
      name: "Bug Tracking",
      description: "Active bugs and issues to resolve",
      color: "#ef4444",
      tasksCount: 15,
      completedCount: 8,
      lastUpdated: "3 hours ago",
      isFavorite: true,
    },
    {
      id: "4",
      name: "Research & Discovery",
      description: "User research and competitor analysis",
      color: "#22c55e",
      tasksCount: 8,
      completedCount: 6,
      lastUpdated: "2 days ago",
      isFavorite: false,
    },
    {
      id: "5",
      name: "Design System",
      description: "Component library and design guidelines",
      color: "#f59e0b",
      tasksCount: 32,
      completedCount: 28,
      lastUpdated: "5 hours ago",
      isFavorite: false,
    },
  ];

  const members = [
    { id: "1", name: "John Doe", email: "john@example.com", role: "owner" },
    { id: "2", name: "Jane Smith", email: "jane@example.com", role: "admin" },
    { id: "3", name: "Mike Johnson", email: "mike@example.com", role: "member" },
    { id: "4", name: "Sarah Wilson", email: "sarah@example.com", role: "member" },
    { id: "5", name: "Tom Brown", email: "tom@example.com", role: "viewer" },
  ];

  const filteredBoards = boards.filter((board) =>
    board.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4"
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              to="/dashboard"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Dashboard
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">{workspace.name}</span>
          </div>

          {/* Workspace Header */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-xl text-white shadow-lg"
                style={{ backgroundColor: workspace.color }}
              >
                <FolderKanban className="h-7 w-7" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold">{workspace.name}</h1>
                  <Badge
                    variant="secondary"
                    className="bg-label-purple/10 text-label-purple"
                  >
                    {workspace.role.charAt(0).toUpperCase() +
                      workspace.role.slice(1)}
                  </Badge>
                </div>
                <p className="text-muted-foreground mt-1 max-w-xl">
                  {workspace.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="hero" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Board
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Boards", value: boards.length },
            {
              label: "Total Tasks",
              value: boards.reduce((acc, b) => acc + b.tasksCount, 0),
            },
            {
              label: "Completed",
              value: boards.reduce((acc, b) => acc + b.completedCount, 0),
            },
            { label: "Team Members", value: members.length },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-4 rounded-xl bg-card border border-border"
            >
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Boards Section */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-xl font-semibold">Boards</h2>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search boards..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 pl-9 pr-4 rounded-lg border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-[200px]"
                />
              </div>

              {/* View Toggle */}
              <div className="flex items-center rounded-lg border border-border p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded transition-colors ${
                    viewMode === "grid"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded transition-colors ${
                    viewMode === "list"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Boards Grid/List */}
          {viewMode === "grid" ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBoards.map((board, i) => (
                <motion.div
                  key={board.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group"
                >
                  <Link to={`/workspace/${workspaceId}/board/${board.id}`}>
                    <div className="relative p-5 rounded-xl bg-card border border-border hover:shadow-lg transition-all">
                      {/* Favorite */}
                      <button
                        className={`absolute top-4 right-4 p-1.5 rounded-lg transition-all ${
                          board.isFavorite
                            ? "text-warning"
                            : "text-muted-foreground opacity-0 group-hover:opacity-100"
                        } hover:bg-muted`}
                        onClick={(e) => {
                          e.preventDefault();
                          // Toggle favorite
                        }}
                      >
                        <Star
                          className={`h-4 w-4 ${board.isFavorite ? "fill-warning" : ""}`}
                        />
                      </button>

                      {/* Header */}
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="h-10 w-10 rounded-lg flex items-center justify-center text-white"
                          style={{ backgroundColor: board.color }}
                        >
                          <FolderKanban className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold group-hover:text-primary transition-colors">
                            {board.name}
                          </h3>
                        </div>
                      </div>

                      {/* Description */}
                      {board.description && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {board.description}
                        </p>
                      )}

                      {/* Progress */}
                      <div className="mb-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">
                            {Math.round(
                              (board.completedCount / board.tasksCount) * 100
                            )}
                            %
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${(board.completedCount / board.tasksCount) * 100}%`,
                              backgroundColor: board.color,
                            }}
                          />
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>
                          {board.completedCount}/{board.tasksCount} tasks
                        </span>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{board.lastUpdated}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}

              {/* Add Board Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: filteredBoards.length * 0.05 }}
              >
                <button className="w-full h-full min-h-[200px] rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary">
                  <Plus className="h-8 w-8" />
                  <span className="font-medium">Create New Board</span>
                </button>
              </motion.div>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredBoards.map((board, i) => (
                <motion.div
                  key={board.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link to={`/workspace/${workspaceId}/board/${board.id}`}>
                    <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:shadow-md transition-all group">
                      <div className="flex items-center gap-4">
                        <div
                          className="h-10 w-10 rounded-lg flex items-center justify-center text-white"
                          style={{ backgroundColor: board.color }}
                        >
                          <FolderKanban className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold group-hover:text-primary transition-colors">
                            {board.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {board.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {board.completedCount}/{board.tasksCount} tasks
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Updated {board.lastUpdated}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {board.isFavorite && (
                            <Star className="h-4 w-4 text-warning fill-warning" />
                          )}
                          <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Team Members Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Team Members</h2>
            <Button variant="outline" size="sm">
              <UserPlus className="h-4 w-4 mr-2" />
              Invite Member
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {members.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-4 rounded-xl bg-card border border-border"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {member.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={
                      member.role === "owner"
                        ? "bg-label-purple/10 text-label-purple"
                        : member.role === "admin"
                        ? "bg-label-blue/10 text-label-blue"
                        : "bg-muted text-muted-foreground"
                    }
                  >
                    {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                  </Badge>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon-sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit2 className="h-4 w-4 mr-2" />
                        Change Role
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Remove
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default WorkspacePage;
