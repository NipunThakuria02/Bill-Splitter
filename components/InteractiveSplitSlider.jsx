import { useState, useEffect } from "react";
import { Lock, Unlock } from "lucide-react";
import { Slider } from "./ui/slider";
import { Button } from "./ui/button";

export function InteractiveSplitSlider({ participants, totalExpenses, onAmountsChange }) {
  const [amounts, setAmounts] = useState({});
  const [locked, setLocked] = useState({});

  // Initialize equal split
  useEffect(() => {
    const equalAmount = totalExpenses / participants.length;
    const initialAmounts = {};
    participants.forEach((p) => {
      initialAmounts[p.name] = roundToHalfOrWhole(equalAmount);
    });
    setAmounts(initialAmounts);
    onAmountsChange(initialAmounts);
  }, [participants, totalExpenses]);

  const roundToHalfOrWhole = (value) => {
    const decimal = value - Math.floor(value);
    if (decimal < 0.25) {
      return Math.floor(value);
    } else if (decimal < 0.75) {
      return Math.floor(value) + 0.5;
    } else {
      return Math.ceil(value);
    }
  };

  const handleSliderChange = (name, value) => {
    const newAmount = roundToHalfOrWhole(value[0]);
    const oldAmount = amounts[name];
    const difference = newAmount - oldAmount;

    // Get unlocked participants (excluding the one being changed)
    const unlockedParticipants = participants.filter(
      (p) => p.name !== name && !locked[p.name]
    );

    if (unlockedParticipants.length === 0) return;

    // Distribute the difference proportionally among unlocked participants
    const newAmounts = { ...amounts, [name]: newAmount };
    const distributionPerPerson = -difference / unlockedParticipants.length;

    unlockedParticipants.forEach((p) => {
      const adjustedAmount = amounts[p.name] + distributionPerPerson;
      newAmounts[p.name] = Math.max(0, roundToHalfOrWhole(adjustedAmount));
    });

    setAmounts(newAmounts);
    onAmountsChange(newAmounts);
  };

  const toggleLock = (name) => {
    setLocked({ ...locked, [name]: !locked[name] });
  };

  const maxAmount = totalExpenses * 0.8; // Max 80% of total for any single person

  return (
    <div className="space-y-4">
      <div className="p-4 bg-[#D1FAE5]/30 rounded-xl border border-[#0F766E]/20">
        <div className="flex justify-between items-center">
          <span className="text-sm text-slate-600">Total to split:</span>
          <span className="font-bold text-[#0F766E]">₹{totalExpenses.toFixed(2)}</span>
        </div>
      </div>

      <div className="space-y-4">
        {participants.map((participant) => (
          <div key={participant.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: participant.color }}
                />
                <span className="font-medium text-[#0B1220]">{participant.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#0F766E]">
                  ₹{(amounts[participant.name] || 0).toFixed(2)}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleLock(participant.name)}
                  className={`h-8 w-8 p-0 ${
                    locked[participant.name]
                      ? "text-[#0F766E] bg-[#D1FAE5]"
                      : "text-slate-400 hover:text-[#0F766E]"
                  }`}
                >
                  {locked[participant.name] ? (
                    <Lock className="h-4 w-4" />
                  ) : (
                    <Unlock className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
            <Slider
              value={[amounts[participant.name] || 0]}
              onValueChange={(value) => handleSliderChange(participant.name, value)}
              max={maxAmount}
              step={0.5}
              disabled={locked[participant.name]}
              className={locked[participant.name] ? "opacity-50" : ""}
            />
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-500 italic">
        💡 Tip: Lock individual amounts to prevent them from changing. Unlocked amounts will adjust automatically.
      </p>
    </div>
  );
}
