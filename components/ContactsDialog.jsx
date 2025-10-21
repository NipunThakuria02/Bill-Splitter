import { UserPlus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";

export function ContactsDialog({ open, onOpenChange, contacts, onAddContact }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add from Contacts</DialogTitle>
          <DialogDescription>
            Select contacts to add as participants
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2 mt-4">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center justify-between p-3 bg-[#EEF2F7] rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
                  style={{ backgroundColor: contact.color }}
                >
                  {contact.name.charAt(0)}
                </div>
                <span className="font-medium text-[#0B1220]">{contact.name}</span>
              </div>
              <Button
                size="sm"
                onClick={() => {
                  onAddContact(contact.name, contact.color);
                  onOpenChange(false);
                }}
                className="bg-[#0F766E] hover:bg-[#0d5f58] text-white rounded-lg"
              >
                <UserPlus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
