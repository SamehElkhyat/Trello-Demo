import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { FolderKanban, Users, MoreHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

export interface Workspace {
  id: string;
  name: string;
  description?: string;
  color: string;
  boardsCount: number;
  members: { id: string; name: string; avatar?: string }[];
  role: "owner" | "admin" | "member" | "viewer";
}

interface WorkspaceCardProps {
  workspace: Workspace;
}

const roleColors = {
  owner: "bg-label-purple text-white",
  admin: "bg-label-blue text-white",
  member: "bg-label-green text-white",
  viewer: "bg-muted text-muted-foreground",
};

const WorkspaceCard = ({ workspace }: WorkspaceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="card-interactive"
    >
      <Link to={`/workspace/${workspace.id}`} className="block">
        <div className="relative p-6 rounded-xl bg-card border border-border overflow-hidden group">
          {/* Background Gradient */}
          <div
            className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity"
            style={{
              background: `linear-gradient(135deg, ${workspace.color} 0%, transparent 50%)`,
            }}
          />

          {/* Header */}
          <div className="relative flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg"
                style={{ backgroundColor: workspace.color }}
              >
                <FolderKanban className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {workspace.name}
                </h3>
                <Badge variant="secondary" className={`text-xs mt-1 ${roleColors[workspace.role]}`}>
                  {workspace.role.charAt(0).toUpperCase() + workspace.role.slice(1)}
                </Badge>
              </div>
            </div>
            <button className="p-1.5 rounded-lg hover:bg-muted transition-colors opacity-0 group-hover:opacity-100">
              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>

          {/* Description */}
          {workspace.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {workspace.description}
            </p>
          )}

          {/* Footer */}
          <div className="relative flex items-center justify-between pt-4 border-t border-border">
            {/* Stats */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <FolderKanban className="h-4 w-4" />
                <span>{workspace.boardsCount} boards</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                <span>{workspace.members.length} members</span>
              </div>
            </div>

            {/* Members */}
            <div className="flex -space-x-2">
              {workspace.members.slice(0, 4).map((member) => (
                <Avatar
                  key={member.id}
                  className="h-7 w-7 border-2 border-card"
                >
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              ))}
              {workspace.members.length > 4 && (
                <div className="flex items-center justify-center h-7 w-7 rounded-full bg-muted text-xs font-medium border-2 border-card">
                  +{workspace.members.length - 4}
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default WorkspaceCard;
