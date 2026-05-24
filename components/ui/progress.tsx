import { cn } from "@/lib/utils"

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
}

const Progress = ({ className, value = 0, ...props }: ProgressProps) => (
  <div className={cn("relative h-4 w-full overflow-hidden rounded-full bg-secondary", className)} {...props}>
    <div
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ width: `${Math.min(value, 100)}%` }}
    />
  </div>
)

export { Progress }
