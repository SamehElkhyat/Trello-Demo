import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import WorkspaceCard, { Workspace } from "@/components/workspace/WorkspaceCard";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Users,
  ArrowUpRight,
  BarChart3,
} from "lucide-react";

const DashboardPage = () => {
  const mockWorkspaces: Workspace[] = [
    {
      id: "1",
      name: "Product Development",
      description: "Main product roadmap and feature development",
      color: "#6366f1",
      boardsCount: 5,
      members: [
        { id: "1", name: "John Doe" },
        { id: "2", name: "Jane Smith" },
        { id: "3", name: "Mike Johnson" },
        { id: "4", name: "Sarah Wilson" },
        { id: "5", name: "Tom Brown" },
      ],
      role: "owner",
    },
    {
      id: "2",
      name: "Marketing Campaigns",
      description: "Q4 marketing initiatives and content calendar",
      color: "#8b5cf6",
      boardsCount: 3,
      members: [
        { id: "1", name: "Emily Chen" },
        { id: "2", name: "Alex Rivera" },
        { id: "3", name: "Jordan Lee" },
      ],
      role: "admin",
    },
    {
      id: "3",
      name: "Engineering Sprint",
      description: "Current sprint planning and bug tracking",
      color: "#22c55e",
      boardsCount: 4,
      members: [
        { id: "1", name: "David Kim" },
        { id: "2", name: "Lisa Wang" },
      ],
      role: "member",
    },
    {
      id: "4",
      name: "Design System",
      description: "Component library and design guidelines",
      color: "#f59e0b",
      boardsCount: 2,
      members: [
        { id: "1", name: "Chris Taylor" },
        { id: "2", name: "Amanda Green" },
        { id: "3", name: "Ryan Murphy" },
      ],
      role: "viewer",
    },
  ];

  const stats = [
    {
      label: "Tasks Completed",
      value: "128",
      change: "+12%",
      icon: CheckCircle2,
      color: "text-success",
    },
    {
      label: "In Progress",
      value: "24",
      change: "+5%",
      icon: Clock,
      color: "text-primary",
    },
    {
      label: "Team Members",
      value: "18",
      change: "+2",
      icon: Users,
      color: "text-accent",
    },
    {
      label: "Productivity",
      value: "94%",
      change: "+8%",
      icon: TrendingUp,
      color: "text-warning",
    },
  ];

  const recentActivity = [
    {
      id: "1",
      action: "completed task",
      task: "Design homepage mockup",
      user: "Sarah Wilson",
      time: "2 minutes ago",
    },
    {
      id: "2",
      action: "added comment on",
      task: "API integration",
      user: "Mike Johnson",
      time: "15 minutes ago",
    },
    {
      id: "3",
      action: "moved task",
      task: "User testing",
      user: "Jane Smith",
      time: "1 hour ago",
    },
    {
      id: "4",
      action: "created task",
      task: "Mobile responsiveness",
      user: "John Doe",
      time: "2 hours ago",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, John! Here's what's happening.
            </p>
          </div>
          <Button variant="hero" className="gap-2">
            <Plus className="h-4 w-4" />
            New Workspace
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-success flex items-center gap-1">
                  {stat.change}
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Workspaces */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Your Workspaces</h2>
              <Button variant="ghost" size="sm">
                View all
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {mockWorkspaces.map((workspace, i) => (
                <motion.div
                  key={workspace.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <WorkspaceCard workspace={workspace} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Recent Activity</h2>
              <Button variant="ghost" size="sm">
                View all
              </Button>
            </div>
            <div className="rounded-xl bg-card border border-border p-4 space-y-4">
              {recentActivity.map((activity, i) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-xs font-medium">
                    {activity.user
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user}</span>{" "}
                      <span className="text-muted-foreground">
                        {activity.action}
                      </span>{" "}
                      <span className="font-medium">{activity.task}</span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {activity.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="rounded-xl bg-gradient-primary p-6 text-primary-foreground">
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="h-6 w-6" />
                <h3 className="font-semibold">Weekly Progress</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Tasks Completed</span>
                    <span>32/40</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full w-[80%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Sprint Progress</span>
                    <span>65%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full w-[65%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
