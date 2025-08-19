import { Calculator } from '@/components/calculator/calculator';
import { ThemeToggle } from '@/components/calculator/theme-toggle';

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-2 sm:p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Calculator />
    </main>
  );
}
