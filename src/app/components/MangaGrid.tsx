import { Manga } from '@/data/mangas';
import { MangaCard } from '@/app/components/MangaCard';

interface MangaGridProps {
  mangas: Manga[];
}

export function MangaGrid({ mangas }: MangaGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {mangas.map((manga) => (
        <MangaCard key={manga.id} manga={manga} />
      ))}
    </div>
  );
}
