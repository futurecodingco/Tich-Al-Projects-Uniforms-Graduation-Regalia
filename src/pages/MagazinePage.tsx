import { FlipbookMagazine } from '../components/FlipbookMagazine';
import { PageRoute, Product } from '../types';

interface MagazinePageProps {
  onNavigate: (next: PageRoute) => void;
  onQuickAdd: (product: Product, size: string, color: string) => void;
  onOpenSizeGuide: () => void;
}

export function MagazinePage({
  onNavigate,
  onQuickAdd,
  onOpenSizeGuide,
}: MagazinePageProps) {
  return (
    <section aria-label="2026 Interactive Catalogue Magazine">
      <FlipbookMagazine
        onNavigate={onNavigate}
        onQuickAdd={onQuickAdd}
        onOpenSizeGuide={onOpenSizeGuide}
      />
    </section>
  );
}
