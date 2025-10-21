import { X } from "lucide-react";
import { Button } from "./ui/button";

export function ParticipantCard({ name, color, onRemove }) {
  return (
    <div 
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white font-medium shadow-sm"
      style={{ backgroundColor: color }}
    >
      <span>{name}</span>
      <Button
        variant="ghost"
        size="sm"
        onClick={onRemove}
        className="h-5 w-5 p-0 rounded-full hover:bg-white/20 text-white"
      >
        <X className="h-3 w-3" />
      </Button>
    </div>
  );
}
