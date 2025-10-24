import { AlertCircle, Eye, CheckCircle, Bell } from "lucide-react";

/**
 * Returns Tailwind CSS classes based on urgency
 */
export const getUrgencyColor = (urgency) => {
  switch(urgency) {
    case 'urgent':
      return 'bg-red-500/10 text-red-400 border-red-500/30';
    case 'monitor':
      return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
    case 'info':
      return 'bg-green-500/10 text-green-400 border-green-500/30';
    default:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
  }
};

/**
 * Returns an icon component based on urgency
 */
export const getUrgencyIcon = (urgency) => {
  switch(urgency) {
    case 'urgent':
      return <AlertCircle className="w-4 h-4" />;
    case 'monitor':
      return <Eye className="w-4 h-4" />;
    case 'info':
      return <CheckCircle className="w-4 h-4" />;
    default:
      return <Bell className="w-4 h-4" />;
  }
};
