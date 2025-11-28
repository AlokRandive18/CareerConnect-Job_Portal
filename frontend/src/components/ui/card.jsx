import { cn } from "../../lib/utils";

const Card = ({ className, ...props }) => (
  <div
    className={cn(
      "glass-panel rounded-2xl p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg",
      className
    )}
    {...props}
  />
);

const CardHeader = ({ className, ...props }) => (
  <div className={cn("mb-4 flex flex-col gap-2", className)} {...props} />
);

const CardTitle = ({ className, ...props }) => (
  <h3 className={cn("text-lg font-semibold tracking-tight", className)} {...props} />
);

const CardDescription = ({ className, ...props }) => (
  <p
    className={cn("text-sm text-slate-500 dark:text-slate-400", className)}
    {...props}
  />
);

const CardContent = ({ className, ...props }) => (
  <div
    className={cn("text-sm text-slate-600 dark:text-slate-300", className)}
    {...props}
  />
);

export { Card, CardHeader, CardTitle, CardDescription, CardContent };

