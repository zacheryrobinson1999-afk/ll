import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { BookOpen, Calculator, Home, Search, Truck, Wrench } from 'lucide-react';

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/fleet', label: 'Fleet', icon: Truck },
    { href: '/maintenance', label: 'Maintenance', icon: Wrench },
    { href: '/docs', label: 'Manuals', icon: BookOpen },
    { href: '/tools', label: 'Tools', icon: Calculator },
  ];

  const mobileNavItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/fleet', label: 'Fleet', icon: Truck },
    { href: '/docs', label: 'Manuals', icon: BookOpen },
    { href: '/tools', label: 'Tools', icon: Calculator },
    { href: '/maintenance', label: 'Service', icon: Wrench },
  ];

  const isActive = (href: string) => href === '/' ? location === '/' : location.startsWith(href);

  return (
    <div className="dark flex min-h-[100dvh] bg-background text-foreground">
      <aside className="sticky top-0 hidden h-[100dvh] w-64 shrink-0 flex-col border-r border-border bg-card/35 px-4 py-5 xl:flex">
        <Link href="/" className="flex items-center gap-3 px-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-sm font-black text-primary-foreground shadow-lg">CH</div>
          <div className="leading-none">
            <div className="brand-heading text-[27px] font-bold uppercase tracking-wide"><span className="text-foreground">CRANE</span><span className="text-primary">HUB</span></div>
            <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.28em] text-muted-foreground">Technician workbench</div>
          </div>
        </Link>

        <div className="mt-10 px-3 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Workbench</div>
        <nav className="mt-3 space-y-1" aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={`flex min-h-12 items-center gap-3 rounded-lg px-3 text-sm font-bold transition-colors ${active ? 'bg-primary/12 text-primary' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}><Icon className="h-5 w-5" />{item.label}</Link>;
          })}
        </nav>

        <div className="mt-auto space-y-3">
          <Link href="/search" className="flex min-h-12 items-center gap-3 rounded-lg border border-border bg-card px-3 text-sm font-bold hover:border-primary/60"><Search className="h-5 w-5 text-primary" />Search library</Link>
          <div className="rounded-lg border border-border bg-background/50 p-3 text-xs leading-5 text-muted-foreground"><span className="font-bold text-foreground">Public access</span><br />Manuals, fleet references, and tools are available without an account.</div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-[1480px] items-center px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-3 xl:hidden"><div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-xs font-black text-primary-foreground">CH</div><div className="brand-heading text-xl font-bold uppercase tracking-wide"><span>CRANE</span><span className="text-primary">HUB</span></div></Link>
            <div className="hidden xl:block"><p className="text-sm font-bold uppercase tracking-[0.16em]">Technician workbench</p><p className="text-xs text-muted-foreground">Identify the machine. Find the reference. Keep moving.</p></div>
            <Link href="/search" className="ml-auto flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card hover:border-primary/60 hover:bg-secondary" aria-label="Search technical library"><Search className="h-5 w-5" /></Link>
          </div>
        </header>

        <main className="min-h-[calc(100dvh-64px)] pb-[calc(68px+env(safe-area-inset-bottom))] xl:pb-0">{children}</main>

        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/98 backdrop-blur xl:hidden" aria-label="Mobile navigation">
          <div className="grid grid-cols-5 pb-[env(safe-area-inset-bottom)]">
            {mobileNavItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={`flex min-h-[68px] flex-col items-center justify-center gap-1 ${active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}><Icon className="h-5 w-5" /><span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span></Link>;
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
