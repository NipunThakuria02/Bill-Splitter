import { Receipt } from "lucide-react";

export function Header() {
  return (
    <header className="bg-gradient-to-r from-[#0F766E] to-[#0d5f58] text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-3">
          <Receipt className="w-8 h-8" />
          <div>
            <h1 className="text-2xl font-bold">Bill Splitter Lite</h1>
            <p className="text-sm text-white/80">Split expenses fairly with friends</p>
          </div>
        </div>
      </div>
    </header>
  );
}
