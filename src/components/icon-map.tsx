import {
  BarChart3,
  BookOpenCheck,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  Clock,
  Compass,
  Cpu,
  Database,
  FileCheck2,
  FileText,
  FolderKanban,
  GitBranch,
  GraduationCap,
  Layers,
  Lock,
  MessageSquare,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

interface IconMapProps {
  readonly name: string;
  readonly className?: string;
}

export function SpecIcon({ name, className = "h-5 w-5" }: IconMapProps) {
  switch (name) {
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "git-branch":
    case "workflow":
      return <GitBranch className={className} aria-hidden="true" />;
    case "trending-up":
    case "chart":
      return <TrendingUp className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "bot":
      return <Bot className={className} aria-hidden="true" />;
    case "graduation-cap":
      return <GraduationCap className={className} aria-hidden="true" />;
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
    case "file-text":
      return <FileText className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "refresh-cw":
      return <RefreshCw className={className} aria-hidden="true" />;
    case "book-open-check":
      return <BookOpenCheck className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "check-circle":
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case "message-square":
      return <MessageSquare className={className} aria-hidden="true" />;
    case "clock":
      return <Clock className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
    case "zap":
      return <Zap className={className} aria-hidden="true" />;
    case "bar-chart":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "sliders":
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case "settings":
      return <Settings className={className} aria-hidden="true" />;
    case "search":
      return <Search className={className} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    default:
      return <Layers className={className} aria-hidden="true" />;
  }
}
