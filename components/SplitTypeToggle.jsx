import { Sliders, Edit3 } from "lucide-react";
import { Button } from "./ui/button";

export function SplitTypeToggle({ splitType, onChange }) {
  return (
    <div className="flex gap-2 p-1 bg-[#EEF2F7] rounded-xl">
      <Button
        variant={splitType === "interactive" ? "default" : "ghost"}
        onClick={() => onChange("interactive")}
        className={`flex-1 rounded-lg ${
          splitType === "interactive"
            ? "bg-gradient-to-r from-[#0F766E] to-[#0d5f58] text-white shadow-md"
            : "text-slate-600 hover:text-[#0F766E] hover:bg-white"
        }`}
      >
        <Sliders className="w-4 h-4 mr-2" />
        Interactive Slider
      </Button>
      <Button
        variant={splitType === "custom" ? "default" : "ghost"}
        onClick={() => onChange("custom")}
        className={`flex-1 rounded-lg ${
          splitType === "custom"
            ? "bg-gradient-to-r from-[#0F766E] to-[#0d5f58] text-white shadow-md"
            : "text-slate-600 hover:text-[#0F766E] hover:bg-white"
        }`}
      >
        <Edit3 className="w-4 h-4 mr-2" />
        Custom Split
      </Button>
    </div>
  );
}
