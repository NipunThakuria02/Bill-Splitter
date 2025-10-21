import { ArrowRight } from "lucide-react";

export function ResultRow({ from, to, amount }) {
  return (
    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#D1FAE5]/30 to-white rounded-xl border border-[#0F766E]/10">
      <div className="flex items-center gap-3 flex-1">
        <div className="font-semibold text-[#0B1220]">{from}</div>
        <ArrowRight className="w-4 h-4 text-[#0F766E]" />
        <div className="font-semibold text-[#0B1220]">{to}</div>
      </div>
      <div className="font-bold text-lg text-[#0F766E]">₹{amount.toFixed(2)}</div>
    </div>
  );
}
