import Link from 'next/link';
import { Manga } from '@/data/mangas';

interface MangaCardProps {
  manga: Manga;
}

export function MangaCard({ manga }: MangaCardProps) {
  return (
    <Link href={`/manga/${manga.id}`} className="group block">
      <div className="relative overflow-hidden rounded-lg bg-gray-900 shadow-lg transition-transform duration-300 hover:scale-105">
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={manga.coverUrl}
            alt={manga.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="mb-1 line-clamp-2 text-lg font-bold text-white">
            {manga.title}
          </h3>
          <p className="mb-2 text-sm text-gray-300">{manga.author}</p>
          <div className="flex flex-wrap gap-1">
            {manga.genres.slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-purple-600/80 px-2 py-0.5 text-xs text-white"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
