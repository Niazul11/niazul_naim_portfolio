import { Activity, HardDrive, Layers, Microscope, ShoppingBag } from 'lucide-react';
import type { ProjectSymbolKind } from '../data/portfolioData';

interface ProjectSymbolProps {
  kind: ProjectSymbolKind;
}

export function ProjectSymbol({ kind }: ProjectSymbolProps) {
  const renderIcon = () => {
    switch (kind) {
      case 'store':
        return <ShoppingBag className="h-4 w-4 text-[var(--highlight)]" strokeWidth={1.75} />;
      case 'workflow':
        return <Layers className="h-4 w-4 text-[var(--highlight)]" strokeWidth={1.75} />;
      case 'telemetry':
        return <Activity className="h-4 w-4 text-[var(--highlight)]" strokeWidth={1.75} />;
      case 'disk':
        return <HardDrive className="h-4 w-4 text-[var(--highlight)]" strokeWidth={1.75} />;
      case 'research':
        return <Microscope className="h-4 w-4 text-[var(--highlight)]" strokeWidth={1.75} />;
    }
  };

  return (
    <span
      aria-hidden="true"
      className="glass-chip inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
    >
      {renderIcon()}
    </span>
  );
}
