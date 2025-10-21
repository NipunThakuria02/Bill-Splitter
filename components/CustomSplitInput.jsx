import { useState, useEffect } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function CustomSplitInput({ participants, customAmounts, onAmountChange, totalExpenses }) {
  const [remaining, setRemaining] = useState(totalExpenses);

  useEffect(() => {
    const total = Object.values(customAmounts).reduce((sum, val) => sum + val, 0);
    setRemaining(totalExpenses - total);
  }, [customAmounts, totalExpenses]);

  const handleAmountChange = (name, value) => {
    const numValue = parseFloat(value) || 0;
    
    // Validate to allow only .00, .50, or whole numbers
    const decimal = numValue - Math.floor(numValue);
    if (decimal !== 0 && decimal !== 0.5) {
      return; // Ignore invalid decimals
    }
    
    onAmountChange(name, numValue);
  };

  const handleBlur = (index) => {
    // Auto-fill last participant if all others are filled
    if (index === participants.length - 1) {
      const lastParticipant = participants[index].name;
      const othersTotal = participants
        .slice(0, -1)
        .reduce((sum, p) => sum + (customAmounts[p.name] || 0), 0);
      
      const lastAmount = totalExpenses - othersTotal;
      if (lastAmount >= 0) {
        onAmountChange(lastParticipant, lastAmount);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="p-4 bg-[#D1FAE5]/30 rounded-xl border border-[#0F766E]/20">
        <div className="flex justify-between items-center">
          <span className="text-sm text-slate-600">Total to split:</span>
          <span className="font-bold text-[#0F766E]">₹{totalExpenses.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm text-slate-600">Remaining:</span>
          <span className={`font-bold ${remaining < 0 ? "text-red-600" : remaining === 0 ? "text-green-600" : "text-amber-600"}`}>
            ₹{remaining.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {participants.map((participant, index) => (
          <div key={participant.name}>
            <Label htmlFor={`amount-${participant.name}`} className="text-slate-700 mb-1.5 block">
              {participant.name}
            </Label>
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: participant.color }}
              />
              <Input
                id={`amount-${participant.name}`}
                type="number"
                min="0"
                step="0.5"
                placeholder="0.00"
                value={customAmounts[participant.name] || ""}
                onChange={(e) => handleAmountChange(participant.name, e.target.value)}
                onBlur={() => handleBlur(index)}
                className="flex-1 rounded-xl"
              />
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-500 italic">
        💡 Tip: Enter amounts for all but the last person, then click away to auto-fill the remaining amount.
      </p>
    </div>
  );
}
