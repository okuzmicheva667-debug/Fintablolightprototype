import { Sparkles } from "lucide-react";

interface AIHintProps {
  title: string;
  description: string;
  type?: "info" | "warning" | "success";
}

export function AIHint({ title, description, type = "info" }: AIHintProps) {
  const typeColors = {
    info: "border-primary text-primary",
    warning: "border-warning text-warning",
    success: "border-success text-success",
  };

  return (
    <div className={`bg-card rounded-2xl p-4 border-l-4 ${typeColors[type]} shadow-md`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg bg-opacity-10 ${typeColors[type]}`}>
          <Sparkles className={`w-5 h-5 ${typeColors[type]}`} />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold mb-1">{title}</h4>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
}
