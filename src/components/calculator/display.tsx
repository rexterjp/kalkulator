interface DisplayProps {
  value: string;
}

export function Display({ value }: DisplayProps) {
  return (
    <div className="bg-muted/50 rounded-lg p-4 text-right overflow-hidden">
      <p 
        className="text-5xl sm:text-6xl font-light text-foreground tracking-wide break-words"
        style={{minHeight: '4.5rem'}}
      >
        {value}
      </p>
    </div>
  );
}
