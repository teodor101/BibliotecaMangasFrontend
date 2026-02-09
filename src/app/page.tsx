"use client";

import { useEffect, useState } from 'react';
import { Book } from 'lucide-react';
import { MangaGrid } from '@/app/components/MangaGrid';
import { getMangas } from '@/services/manga';
import { Manga } from '@/data/mangas';

export default function Home() {
  const [mangas, setMangas] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMangas = async () => {
      try {
        const data = await getMangas();
        setMangas(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };
    fetchMangas();
  }, []);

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
            {loading ? 'Cargando...' : `${mangas.length} mangas disponibles`}
          </p>
        </div>

        {error ? (
          <div className="rounded-lg bg-red-900/50 p-4 text-red-200">
            Error: {error}. Make sure the backend is running at http://localhost:8080.
          </div>
        ) : loading ? (
          <div className="text-white">Cargando mangas...</div>
        ) : (
          <MangaGrid mangas={mangas} />
        )}
      </main>
    </div>
  );
}

