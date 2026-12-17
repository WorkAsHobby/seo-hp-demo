import {
  BookOpenCheck,
  Bot,
  ClipboardList,
  Compass,
  Cpu,
  FileCheck2,
  FolderKanban,
  GraduationCap,
  Layers,
  Lock,
  RefreshCw,
  ShieldCheck,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";

interface IconMapProps {
  readonly name: string;
  readonly className?: string;
}

export function SpecIcon({ name, className = "h-5 w-5" }: IconMapProps) {
  switch (name) {
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "bot":
      return <Bot className={className} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "graduation-cap":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "trending-up":
      return <TrendingUp className={className} aria-hidden="true" />;
    case "folder-kanban":
      return <FolderKanban className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "clipboard-list":
      return <ClipboardList className={className} aria-hidden="true" />;
    case "target":
      return <Target className={className} aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "lock":
      return <Lock className={className} aria-hidden="true" />;
    case "user-check":
      return <UserCheck className={className} aria-hidden="true" />;
    case "file-check":
      return <FileCheck2 className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "refresh-cw":
      return <RefreshCw className={className} aria-hidden="true" />;
    case "book-open-check":
      return <BookOpenCheck className={className} aria-hidden="true" />;
    default:
      return <Layers className={className} aria-hidden="true" />;
  }
}
