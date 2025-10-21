import { CheckCircle2, Circle, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function SettlementTracker({ settlements, onToggleSettlement }) {
  const settledCount = settlements.filter((s) => s.settled).length;
  const progressPercentage = settlements.length > 0 
    ? (settledCount / settlements.length) * 100 
    : 0;

  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-slate-600">Payment Progress</span>
          <span className="text-sm font-semibold text-[#0F766E]">
            {settledCount} / {settlements.length} completed
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-[#0F766E] to-[#0d5f58] h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Settlement List */}
      <div className="space-y-2">
        {settlements.map((settlement) => (
          <Button
            key={settlement.id}
            variant="ghost"
            onClick={() => onToggleSettlement(settlement.id)}
            className={`w-full justify-start p-4 h-auto rounded-xl transition-all ${
              settlement.settled
                ? "bg-green-50 border-green-200 hover:bg-green-100"
                : "bg-white border-[#0F766E]/10 hover:bg-[#D1FAE5]/30"
            }`}
          >
            <div className="flex items-center gap-3 w-full">
              {settlement.settled ? (
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-slate-400 flex-shrink-0" />
              )}
              
              <div className="flex items-center gap-2 flex-1">
                <span className={`font-semibold ${settlement.settled ? "text-green-700" : "text-[#0B1220]"}`}>
                  {settlement.from}
                </span>
                <ArrowRight className="w-4 h-4 text-[#0F766E]" />
                <span className={`font-semibold ${settlement.settled ? "text-green-700" : "text-[#0B1220]"}`}>
                  {settlement.to}
                </span>
              </div>

              <span className={`font-bold text-lg ${settlement.settled ? "text-green-700 line-through" : "text-[#0F766E]"}`}>
                ₹{settlement.amount.toFixed(2)}
              </span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
