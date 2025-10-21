import { Card } from "./ui/card";

export function SplitBreakdownTable({ participants, expenses, totalExpenses, splitType }) {
  // Calculate how much each person paid
  const paid = {};
  participants.forEach((p) => {
    paid[p.name] = 0;
  });
  expenses.forEach((e) => {
    paid[e.payer] = (paid[e.payer] || 0) + e.amount;
  });

  // Get share amounts from the first expense's splits (they all have the same splits)
  const share = expenses[0]?.splits || {};

  // Calculate balances
  const balances = {};
  participants.forEach((p) => {
    balances[p.name] = paid[p.name] - (share[p.name] || 0);
  });

  return (
    <Card className="p-6 shadow-lg border-[#0F766E]/20 bg-gradient-to-br from-white to-[#D1FAE5]/20">
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-[#0F766E]/20">
          <h2 className="text-[#0B1220] font-semibold">Split Breakdown</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#0F766E]/20">
                <th className="text-left py-3 px-2 text-slate-600 font-semibold">Person</th>
                <th className="text-right py-3 px-2 text-slate-600 font-semibold">Paid</th>
                <th className="text-right py-3 px-2 text-slate-600 font-semibold">Share</th>
                <th className="text-right py-3 px-2 text-slate-600 font-semibold">Balance</th>
                <th className="text-right py-3 px-2 text-slate-600 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((participant) => {
                const paidAmount = paid[participant.name] || 0;
                const shareAmount = share[participant.name] || 0;
                const balance = balances[participant.name] || 0;

                return (
                  <tr
                    key={participant.name}
                    className="border-b border-gray-100 hover:bg-[#D1FAE5]/20 transition-colors"
                  >
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: participant.color }}
                        />
                        <span className="font-medium text-[#0B1220]">{participant.name}</span>
                      </div>
                    </td>
                    <td className="text-right py-3 px-2 font-semibold text-[#0F766E]">
                      ₹{paidAmount.toFixed(2)}
                    </td>
                    <td className="text-right py-3 px-2 text-slate-700">
                      ₹{shareAmount.toFixed(2)}
                    </td>
                    <td className={`text-right py-3 px-2 font-bold ${
                      balance > 0.01 ? "text-green-600" : balance < -0.01 ? "text-red-600" : "text-slate-400"
                    }`}>
                      {balance > 0.01 ? "+" : ""}₹{balance.toFixed(2)}
                    </td>
                    <td className="text-right py-3 px-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        balance > 0.01
                          ? "bg-green-100 text-green-700"
                          : balance < -0.01
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-600"
                      }`}>
                        {balance > 0.01 ? "To Receive" : balance < -0.01 ? "To Pay" : "Settled"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#0F766E]/20 font-bold">
                <td className="py-3 px-2 text-[#0B1220]">Total</td>
                <td className="text-right py-3 px-2 text-[#0F766E]">₹{totalExpenses.toFixed(2)}</td>
                <td className="text-right py-3 px-2 text-[#0F766E]">₹{totalExpenses.toFixed(2)}</td>
                <td className="text-right py-3 px-2 text-slate-400">₹0.00</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </Card>
  );
}
