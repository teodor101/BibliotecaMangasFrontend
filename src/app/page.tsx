import { Book } from 'lucide-react';
import { MangaGrid } from '@/app/components/MangaGrid';
import { mangas } from '@/data/mangas';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Book className="h-8 w-8 text-purple-500" />
            <h1 className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-3xl font-bold text-transparent">
              Biblioteca de Mangas
            </h1>
          </div>
          <p className="mt-2 text-gray-400">
            Descubre y lee tus mangas favoritos
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="mb-2 text-2xl font-bold text-white">
            Explora Nuestro Catálogo
          </h2>
          <p className="text-gray-400">
            {mangas.length} mangas disponibles
          </p>
        </div>

        <MangaGrid mangas={mangas} />
      </main>
    </div>
  );
}

