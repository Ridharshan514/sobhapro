import { Sun, Moon, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function ThemeSection() {
  // Simple localStorage-based theme since next-themes isn't wired to a provider here
  const getTheme = () => {
    if (typeof window === 'undefined') return 'system';
    return localStorage.getItem('admin-theme') ?? 'system';
  };

  const setTheme = (theme: string) => {
    localStorage.setItem('admin-theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      // system
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.toggle('dark', prefersDark);
    }
    // Force re-render
    window.dispatchEvent(new Event('theme-change'));
  };

  const currentTheme = getTheme();

  const options = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ];

  return (
    <section className="rounded-xl border border-border/50 bg-card p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Sun className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
          <p className="text-sm text-muted-foreground">Customize the admin panel look</p>
        </div>
      </div>
      <div className="flex gap-3">
        {options.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            variant={currentTheme === value ? 'default' : 'outline'}
            className={cn('flex-1 gap-2', currentTheme === value && 'ring-2 ring-primary/30')}
            onClick={() => setTheme(value)}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Button>
        ))}
      </div>
    </section>
  );
}
