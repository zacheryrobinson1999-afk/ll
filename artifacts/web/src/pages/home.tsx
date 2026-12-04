import { BookOpen, Bolt, Calculator, Droplets, Gauge, Search, Settings2, Truck, Wrench, type LucideIcon } from 'lucide-react';
import { Link } from 'wouter';

import { UnifiedSearchBox } from '@/components/unified-search';
import { FLEET } from '@/data/craneFleet';
import { TECH_DOCS } from '@/data/techDocs';
import { manualCategories } from '../../../api-server/src/lib/catalog/manualLibrary';

const startActions: Array<{ title: string; description: string; href: string; icon: LucideIcon }> = [
  { title: 'Find a manual', description: 'Search the technical library by machine, system, or document number.', href: '/docs', icon: BookOpen },
  { title: 'Select a crane', description: 'Open specifications, related documents, and model-level context.', href: '/fleet', icon: Truck },
  { title: 'Run a tool', description: 'Open the engineering calculators and technician utilities.', href: '/tools', icon: Calculator },
  { title: 'Open service', description: 'Browse maintenance procedures and daily service workflows.', href: '/maintenance', icon: Wrench },
];

const jobShortcuts: Array<{ title: string; description: string; href: string; icon: LucideIcon }> = [
  { title: 'Diagnostics', description: 'Fault codes, troubleshooting, and control references.', href: '/docs?subsystem=Crane%20controls', icon: Gauge },
  { title: 'Hydraulics', description: 'Pumps, circuits, and hydraulic system references.', href: '/docs?subsystem=Hydraulics', icon: Droplets },
  { title: 'Electrical', description: 'Wiring diagrams, schematics, and circuit references.', href: '/docs?subsystem=Electrical', icon: Bolt },
  { title: 'Parts & service', description: 'Parts catalogues, service fills, and workshop material.', href: '/docs?subsystem=Parts', icon: Settings2 },
];

export default function HomePage() {
  const categoryCount = new Set(TECH_DOCS.flatMap(manualCategories)).size;

  return (
    <div className="min-h-full bg-background pb-20 xl:pb-0">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <section className="grid gap-6 border-b border-border py-8 sm:py-10 lg:grid-cols-[1.15fr_.85fr] lg:items-stretch lg:py-12">
          <div className="flex flex-col justify-center">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-1 w-8 bg-primary" />
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Technician workbench</span>
            </div>
            <h1 className="brand-heading max-w-3xl text-4xl font-bold uppercase leading-[0.95] tracking-wide sm:text-6xl">
              Move from machine <span className="text-primary">to answer.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Start with the crane, the job, or the document number. CraneHub keeps the next useful reference within one or two taps.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/fleet" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 text-sm font-extrabold uppercase tracking-wide text-primary-foreground shadow-lg shadow-primary/10 hover:bg-primary/90">
                <Truck className="h-5 w-5" /> Browse fleet
              </Link>
              <Link href="/docs" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm font-extrabold uppercase tracking-wide hover:border-primary/60 hover:bg-secondary">
                <BookOpen className="h-5 w-5 text-primary" /> Open manuals
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-primary/25 bg-card p-4 shadow-2xl shadow-black/20 sm:p-5">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Start here</p>
                <h2 className="mt-1 text-xl font-bold">Choose your next move</h2>
              </div>
              <div className="rounded-md bg-primary/10 p-2 text-primary"><Wrench className="h-5 w-5" /></div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {startActions.map((action) => {
                const Icon = action.icon;
                return <Link key={action.href} href={action.href} className="group rounded-xl border border-border bg-background/45 p-4 transition-colors hover:border-primary/60 hover:bg-secondary">
                  <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span><h3 className="font-bold">{action.title}</h3></div>
                  <p className="mt-3 text-sm leading-5 text-muted-foreground">{action.description}</p>
                </Link>;
              })}
            </div>
          </div>
        </section>

        <section className="relative py-6" aria-labelledby="global-search-heading">
          <div className="mb-3 flex items-center gap-3">
            <Search className="h-5 w-5 text-primary" />
            <h2 id="global-search-heading" className="text-lg font-bold">Search the workbench</h2>
          </div>
          <UnifiedSearchBox />
        </section>

        <section className="grid grid-cols-2 gap-3 border-y border-border py-5 sm:grid-cols-4" aria-label="Library summary">
          <Stat value={FLEET.length} label="fleet models" />
          <Stat value={TECH_DOCS.length} label="indexed manuals" />
          <Stat value={categoryCount} label="job categories" />
          <Stat value="24/7" label="public access" />
        </section>

        <section className="py-8" aria-labelledby="common-jobs-heading">
          <SectionHeading title="Common jobs" subtitle="Jump straight to the reference type you need on site." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {jobShortcuts.map((job) => {
              const Icon = job.icon;
              return <Link key={job.href} href={job.href} className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/60 hover:bg-secondary">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold">{job.title}</h3>
                <p className="mt-2 text-sm leading-5 text-muted-foreground">{job.description}</p>
              </Link>;
            })}
          </div>
        </section>

        <section className="grid gap-5 border-t border-border py-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">A simple field workflow</p>
            <h2 className="mt-2 text-2xl font-bold">Identify. Find. Act.</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Use Fleet to confirm the machine, Manuals to verify the source, and Tools or Maintenance to carry out the next step.</p>
          </div>
          <Link href="/maintenance" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-5 text-sm font-extrabold uppercase tracking-wide text-primary hover:bg-primary/20">
            Open maintenance
          </Link>
        </section>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: number | string; label: string }) {
  return <div className="rounded-lg border border-border bg-card/50 px-4 py-3"><div className="text-2xl font-black text-primary sm:text-3xl">{value}</div><div className="mt-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</div></div>;
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return <div className="mb-5"><div className="flex items-center gap-3"><span className="h-7 w-1 bg-primary" /><h2 className="brand-heading text-2xl font-bold uppercase tracking-wide">{title}</h2></div><p className="mt-2 text-sm text-muted-foreground">{subtitle}</p></div>;
}
