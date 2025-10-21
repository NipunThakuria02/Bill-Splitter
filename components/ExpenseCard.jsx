import { Trash2 } from "lucide-react";
import { Button } from "./ui/button";

export function ExpenseCard({ payer, amount, description, onDelete }) {
  return (
    <div className="flex items-center justify-between p-3 bg-[#EEF2F7] rounded-xl hover:bg-gray-100 transition-colors">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#0B1220]">{payer}</span>
          <span className="text-slate-600">paid</span>
          <span className="font-bold text-[#0F766E]">₹{amount.toFixed(2)}</span>
        </div>
        {description && (
          <p className="text-sm text-slate-500 mt-1">{description}</p>
        )}
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={onDelete}
        className="text-red-600 hover:text-red-700 hover:bg-red-50"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
