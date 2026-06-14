import { PackageSearch } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export default function EmptyState({
  title = "Nothing here yet",
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-16 px-4",
        className
      )}
    >
      <div className="w-16 h-16 rounded-2xl bg-stone-100 flex items-center justify-center mb-4">
        {icon || <PackageSearch size={28} className="text-stone-400" />}
      </div>
      <h3 className="font-semibold text-charcoal text-lg mb-2">{title}</h3>
      {description && (
        <p className="text-stone-500 text-sm max-w-sm leading-relaxed mb-6">{description}</p>
      )}
      {action}
    </div>
  );
}
