import { useState } from "react";
import { Header } from "./components/Header";
import { ParticipantCard } from "./components/ParticipantCard";
import { ExpenseCard } from "./components/ExpenseCard";
import { SplitTypeToggle } from "./components/SplitTypeToggle";
import { ResultRow } from "./components/ResultRow";
import { ContactsDialog } from "./components/ContactsDialog";
import { CustomSplitInput } from "./components/CustomSplitInput";
import { InteractiveSplitSlider } from "./components/InteractiveSplitSlider";
import { SettlementTracker } from "./components/SettlementTracker";
import { SplitBreakdownTable } from "./components/SplitBreakdownTable";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { Card } from "./components/ui/card";
import { UserPlus, Users, Plus, Calculator, Download, RotateCcw, Receipt } from "lucide-react";
import { toast } from "sonner";

// Function to round amounts to .00 or .50 only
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

// Mock contacts for demo
const mockContacts = [
  { id: "1", name: "Alice Johnson", color: "#0F766E" },
  { id: "2", name: "Bob Smith", color: "#8B5CF6" },
  { id: "3", name: "Charlie Davis", color: "#EC4899" },
  { id: "4", name: "Diana Wilson", color: "#F59E0B" },
  { id: "5", name: "Ethan Brown", color: "#10B981" },
  { id: "6", name: "Fiona Garcia", color: "#EF4444" },
];

const participantColors = [
  "#0F766E", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981", "#EF4444", "#3B82F6", "#14B8A6"
];

function App() {
  const [participants, setParticipants] = useState([]);
  const [participantName, setParticipantName] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [selectedPayer, setSelectedPayer] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseDescription, setExpenseDescription] = useState("");
  const [splitType, setSplitType] = useState("interactive");
  const [customAmounts, setCustomAmounts] = useState({});
  const [settlements, setSettlements] = useState([]);
  const [showContacts, setShowContacts] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const addParticipant = () => {
    if (participantName.trim()) {
      const colorIndex = participants.length % participantColors.length;
      setParticipants([
        ...participants,
        { name: participantName.trim(), color: participantColors[colorIndex] },
      ]);
      setParticipantName("");
      toast.success(`${participantName.trim()} added!`);
    }
  };

  const removeParticipant = (name) => {
    setParticipants(participants.filter((p) => p.name !== name));
    setExpenses(expenses.filter((e) => e.payer !== name));
    if (selectedPayer === name) setSelectedPayer("");
    toast.info(`${name} removed`);
  };

  const addFromContacts = (name, color) => {
    if (!participants.find((p) => p.name === name)) {
      setParticipants([...participants, { name, color }]);
      toast.success(`${name} added from contacts!`);
    }
  };

  const addExpense = () => {
    if (selectedPayer && expenseAmount && parseFloat(expenseAmount) > 0) {
      const amount = parseFloat(expenseAmount);
      
      // For now, we'll just add the expense without splits
      // Splits will be calculated when "Calculate Split" is clicked
      setExpenses([
        ...expenses,
        {
          id: Date.now().toString(),
          payer: selectedPayer,
          amount: amount,
          description: expenseDescription.trim(),
        },
      ]);
      setExpenseAmount("");
      setExpenseDescription("");
      toast.success("Expense added!");
    }
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
    toast.info("Expense deleted");
  };

  const calculateSplit = () => {
    if (participants.length === 0) {
      toast.error("Add participants first!");
      return;
    }

    if (expenses.length === 0) {
      toast.error("Add expenses first!");
      return;
    }

    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    // Calculate how much each person paid
    const paid = {};
    participants.forEach((p) => {
      paid[p.name] = 0;
    });
    expenses.forEach((e) => {
      paid[e.payer] = (paid[e.payer] || 0) + e.amount;
    });

    // Calculate how much each person should pay based on split type
    const shouldPay = {};
    participants.forEach((p) => {
      shouldPay[p.name] = 0;
    });
    
    if (splitType === "custom" || splitType === "interactive") {
      // Use custom amounts directly
      const totalCustom = Object.values(customAmounts).reduce((sum, val) => sum + val, 0);
      
      // Validate that custom amounts equal total expenses (allow 1 rupee tolerance for rounding)
      const tolerance = splitType === "interactive" ? 1.0 : 0.01;
      if (Math.abs(totalCustom - totalExpenses) > tolerance) {
        toast.error(`Custom amounts (₹${totalCustom.toFixed(2)}) must equal total expenses (₹${totalExpenses.toFixed(2)})!`);
        return;
      }
      
      // If there's a small difference due to rounding, adjust it
      let adjustedAmounts = { ...customAmounts };
      const difference = totalExpenses - totalCustom;
      
      if (Math.abs(difference) > 0.01) {
        // Adjust the first participant's amount to compensate
        const firstParticipant = participants[0].name;
        adjustedAmounts[firstParticipant] = (customAmounts[firstParticipant] || 0) + difference;
      }
      
      participants.forEach((p) => {
        shouldPay[p.name] = adjustedAmounts[p.name] || 0;
      });
    } else {
      // Equal split
      const perPerson = totalExpenses / participants.length;
      participants.forEach((p) => {
        shouldPay[p.name] = perPerson;
      });
    }

    // Calculate balances (positive = owed, negative = owes)
    const balances = {};
    participants.forEach((p) => {
      balances[p.name] = paid[p.name] - shouldPay[p.name];
    });

    // Calculate settlements using greedy algorithm
    const creditors = Object.entries(balances)
      .filter(([_, balance]) => balance > 0)
      .map(([name, balance]) => ({ name, balance }))
      .sort((a, b) => b.balance - a.balance);

    const debtors = Object.entries(balances)
      .filter(([_, balance]) => balance < 0)
      .map(([name, balance]) => ({ name, balance: -balance }))
      .sort((a, b) => b.balance - a.balance);

    const newSettlements = [];

    let i = 0,
      j = 0;
    while (i < creditors.length && j < debtors.length) {
      const creditor = creditors[i];
      const debtor = debtors[j];

      const amount = Math.min(creditor.balance, debtor.balance);

      if (amount > 0.01) {
        newSettlements.push({
          id: `${debtor.name}-${creditor.name}-${Date.now()}-${Math.random()}`,
          from: debtor.name,
          to: creditor.name,
          amount: roundToHalfOrWhole(amount),
          settled: false,
        });
      }

      creditor.balance -= amount;
      debtor.balance -= amount;

      if (creditor.balance < 0.01) i++;
      if (debtor.balance < 0.01) j++;
    }

    // Update expenses with splits for the breakdown table
    const updatedExpenses = expenses.map((expense) => ({
      ...expense,
      splits: shouldPay,
    }));
    setExpenses(updatedExpenses);
    
    setSettlements(newSettlements);
    setShowResults(true);
    toast.success("Split calculated!");
  };

  const toggleSettlement = (id) => {
    setSettlements(
      settlements.map((s) =>
        s.id === id ? { ...s, settled: !s.settled } : s
      )
    );
    const settlement = settlements.find((s) => s.id === id);
    if (settlement) {
      if (!settlement.settled) {
        toast.success(`Payment from ${settlement.from} to ${settlement.to} marked as paid!`);
      } else {
        toast.info(`Payment from ${settlement.from} to ${settlement.to} marked as pending`);
      }
    }
  };

  const resetAll = () => {
    setParticipants([]);
    setExpenses([]);
    setSettlements([]);
    setParticipantName("");
    setSelectedPayer("");
    setExpenseAmount("");
    setExpenseDescription("");
    setSplitType("interactive");
    setCustomAmounts({});
    setShowResults(false);
    toast.info("Everything reset!");
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2F7] to-[#D1FAE5]/30">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-8">
          {/* Add Participants Section */}
          <Card className="p-6 shadow-lg border-gray-200">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b">
                <Users className="w-5 h-5 text-[#0F766E]" />
                <h2 className="text-[#0B1220]">Add Participants</h2>
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Enter participant name"
                  value={participantName}
                  onChange={(e) => setParticipantName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addParticipant()}
                  className="flex-1"
                />
                <Button
                  onClick={addParticipant}
                  className="bg-gradient-to-r from-[#0F766E] to-[#0d5f58] hover:from-[#0d5f58] hover:to-[#0a4d47] text-white px-6 rounded-xl shadow-md"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Person
                </Button>
              </div>

              <Button
                variant="outline"
                onClick={() => setShowContacts(true)}
                className="w-full rounded-xl border-[#0F766E]/20 hover:bg-[#D1FAE5] hover:border-[#0F766E] text-[#0F766E]"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Add from Contacts
              </Button>

              {participants.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {participants.map((participant) => (
                    <ParticipantCard
                      key={participant.name}
                      name={participant.name}
                      color={participant.color}
                      onRemove={() => removeParticipant(participant.name)}
                    />
                  ))}
                </div>
              )}

              {participants.length === 0 && (
                <div className="text-center py-8 text-slate-400">
                  <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No participants yet. Add people to get started!</p>
                </div>
              )}
            </div>
          </Card>

          {/* Add Expenses Section */}
          {participants.length > 0 && (
            <Card className="p-6 shadow-lg border-gray-200">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b">
                  <Receipt className="w-5 h-5 text-[#0F766E]" />
                  <h2 className="text-[#0B1220]">Add Expenses</h2>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label htmlFor="payer" className="text-slate-700 mb-1.5 block">
                      Who paid?
                    </Label>
                    <Select value={selectedPayer} onValueChange={setSelectedPayer}>
                      <SelectTrigger id="payer" className="rounded-xl">
                        <SelectValue placeholder="Select payer" />
                      </SelectTrigger>
                      <SelectContent>
                        {participants.map((p) => (
                          <SelectItem key={p.name} value={p.name}>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: p.color }}
                              />
                              {p.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="amount" className="text-slate-700 mb-1.5 block">
                      Amount (₹)
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={expenseAmount}
                      onChange={(e) => setExpenseAmount(e.target.value)}
                      className="rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-slate-700 mb-1.5 block">
                      Description (optional)
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="What was this expense for?"
                      value={expenseDescription}
                      onChange={(e) => setExpenseDescription(e.target.value)}
                      className="rounded-xl resize-none"
                      rows={2}
                    />
                  </div>

                  <Button
                    onClick={addExpense}
                    className="w-full bg-gradient-to-r from-[#0F766E] to-[#0d5f58] hover:from-[#0d5f58] hover:to-[#0a4d47] text-white rounded-xl shadow-md"
                    disabled={!selectedPayer || !expenseAmount || parseFloat(expenseAmount) <= 0}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Expense
                  </Button>
                </div>

                {expenses.length > 0 && (
                  <div className="space-y-2 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-600">
                        {expenses.length} expense{expenses.length !== 1 ? "s" : ""}
                      </span>
                      <span className="text-slate-900">
                        Total: ₹{totalExpenses.toFixed(2)}
                      </span>
                    </div>
                    {expenses.map((expense) => (
                      <ExpenseCard
                        key={expense.id}
                        payer={expense.payer}
                        amount={expense.amount}
                        description={expense.description}
                        onDelete={() => deleteExpense(expense.id)}
                      />
                    ))}
                  </div>
                )}

                {expenses.length === 0 && (
                  <div className="text-center py-8 text-slate-400 border-t border-gray-200">
                    <Receipt className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No expenses added yet</p>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Split Type Selection */}
          {expenses.length > 0 && (
            <Card className="p-6 shadow-lg border-gray-200">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b">
                  <Calculator className="w-5 h-5 text-[#0F766E]" />
                  <h2 className="text-[#0B1220]">Split Type</h2>
                </div>

                <SplitTypeToggle splitType={splitType} onChange={setSplitType} />

                {splitType === "interactive" && (
                  <InteractiveSplitSlider
                    participants={participants}
                    totalExpenses={totalExpenses}
                    onAmountsChange={setCustomAmounts}
                  />
                )}

                {splitType === "custom" && (
                  <CustomSplitInput
                    participants={participants}
                    customAmounts={customAmounts}
                    onAmountChange={(name, amount) =>
                      setCustomAmounts({ ...customAmounts, [name]: amount })
                    }
                    totalExpenses={totalExpenses}
                  />
                )}
              </div>
            </Card>
          )}

          {/* Calculate Button */}
          {expenses.length > 0 && (
            <Button
              onClick={calculateSplit}
              className="w-full bg-gradient-to-r from-[#0F766E] to-[#0d5f58] hover:from-[#0d5f58] hover:to-[#0a4d47] text-white rounded-xl shadow-lg py-6"
              size="lg"
            >
              <Calculator className="w-5 h-5 mr-2" />
              Calculate Split
            </Button>
          )}

          {/* Results Section - Split Breakdown Table */}
          {showResults && (
            <SplitBreakdownTable
              participants={participants}
              expenses={expenses}
              totalExpenses={totalExpenses}
              splitType={splitType}
            />
          )}

          {/* Results Section - Settlement Tracker */}
          {showResults && settlements.length > 0 && (
            <Card className="p-6 shadow-lg border-[#0F766E]/20 bg-gradient-to-br from-white to-[#D1FAE5]/50">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-[#0F766E]/20">
                  <Calculator className="w-5 h-5 text-[#0F766E]" />
                  <h2 className="text-[#0B1220]">Settlement Plan</h2>
                </div>

                <SettlementTracker
                  settlements={settlements}
                  onToggleSettlement={toggleSettlement}
                />
              </div>
            </Card>
          )}

          {showResults && settlements.length === 0 && (
            <Card className="p-6 shadow-lg border-green-200 bg-gradient-to-br from-white to-green-50/50">
              <div className="text-center py-4 text-green-700">
                <p>🎉 All settled up! Everyone has paid their fair share.</p>
              </div>
            </Card>
          )}

          {/* Action Buttons */}
          {expenses.length > 0 && (
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => toast.info("Export feature coming soon!")}
                className="flex-1 rounded-xl border-[#0F766E]/20 hover:bg-[#D1FAE5] hover:border-[#0F766E] text-[#0F766E]"
              >
                <Download className="w-4 h-4 mr-2" />
                Export as PDF
              </Button>
              <Button
                variant="outline"
                onClick={resetAll}
                className="flex-1 rounded-xl border-red-200 hover:bg-red-50 hover:border-red-300 text-red-700"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset All
              </Button>
            </div>
          )}
        </div>
      </main>

      <ContactsDialog
        open={showContacts}
        onOpenChange={setShowContacts}
        contacts={mockContacts}
        onAddContact={addFromContacts}
      />
    </div>
  );
}

export default App;
