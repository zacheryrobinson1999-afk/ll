import { manualDetailHref } from '../../../api-server/src/lib/catalog/manualDetail';
import { useMemo, useState } from 'react';
import { Link } from 'wouter';
import type { CraneModel } from '@/data/craneFleet';
import { TECH_DOCS } from '@/data/techDocs';
import { relatedManuals } from '../../../api-server/src/lib/catalog/fleetRelevance';
import { Button } from './ui/button';

export function FleetWorkspace({ crane }: { crane: CraneModel }) {
  const manuals = useMemo(() => relatedManuals(crane), [crane]);
  const [showAll, setShowAll] = useState(false);
  const manualRows = (rows: typeof manuals) => rows.map((match) => {
    const doc = TECH_DOCS.find((item) => item.id === match.documentId)!;
    return <article key={doc.id} className="space-y-2 rounded-md border border-border p-3">
      <Link href={manualDetailHref(doc.id, { from: `/fleet?crane=${encodeURIComponent(crane.id)}` })} className="block font-medium text-primary">{doc.title}</Link>
      <p className="text-xs text-muted-foreground">{doc.type} · {doc.system}</p>
      <p className="text-xs text-muted-foreground">{match.reason}</p>
      <Button asChild><Link href={manualDetailHref(doc.id, { from: `/fleet?crane=${encodeURIComponent(crane.id)}` })}>View manual</Link></Button>
    </article>;
  });
  return <div className="space-y-6">
    <section><h3 className="font-semibold">Fleet identity</h3><p className="break-words text-sm">{crane.units.length ? `Fleet numbers: ${crane.units.join(', ')}` : `Catalogue ID: ${crane.id}`}</p>
      <p className="text-xs text-muted-foreground">Serial number and year are not recorded in this catalogue.</p></section>
    <section className="space-y-2"><h3 className="font-semibold">Related manuals</h3><p className="text-xs text-muted-foreground">Check model, serial and control-system applicability before use.</p>{manuals.length ? manualRows(showAll ? manuals : manuals.slice(0, 3)) : <p className="text-sm">No supported catalogue matches.</p>}
      {manuals.length > 3 && <Button variant="outline" onClick={() => setShowAll((value) => !value)} aria-expanded={showAll}>{showAll ? 'Show fewer manuals' : `Show all ${manuals.length} related manuals`}</Button>}</section>
  </div>;
}
