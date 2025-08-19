"use client";

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';

interface HistoryProps {
  history: string[];
  clearHistory: () => void;
}

export function History({ history, clearHistory }: HistoryProps) {
  return (
    <div className="flex flex-col h-full">
      <SheetHeader className="mb-4">
        <SheetTitle>Calculation History</SheetTitle>
        <SheetDescription>
          Here are your recent calculations.
        </SheetDescription>
      </SheetHeader>
      
      <ScrollArea className="flex-grow pr-4">
        <div className="space-y-2">
          {history.length > 0 ? (
            history.map((item, index) => (
              <div key={index} className="p-2 rounded-md bg-muted text-sm text-right">
                {item}
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center pt-8">
              No history yet.
            </p>
          )}
        </div>
      </ScrollArea>
      
      <div className="mt-4 border-t pt-4">
        <Button
          variant="destructive"
          className="w-full"
          onClick={clearHistory}
          disabled={history.length === 0}
        >
          Clear History
        </Button>
      </div>
    </div>
  );
}
