'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Book, User, Tag, Circle, Home } from 'lucide-react';
import { mangas } from '@/data/mangas';

export default function MangaDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const manga = mangas.find((m) => m.id === id);

  if (!manga) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Manga no encontrado
          </h2>
          <Link
            href="/"
            className="text-purple-400 underline hover:text-purple-300"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Header with Back Button */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Volver</span>
            </button>
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
            >
              <Home className="h-5 w-5" />
              <span className="hidden sm:inline">Inicio</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          {/* Cover Image */}
          <div className="mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-lg shadow-2xl">
              <img
                src={manga.cover}
                alt={manga.title}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Manga Info */}
          <div>
            <h1 className="mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-4xl font-bold text-transparent">
              {manga.title}
            </h1>

            {/* Meta Information */}
            <div className="mb-6 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-gray-300">
                <User className="h-5 w-5" />
                <span>{manga.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Circle
                  className={`h-3 w-3 ${
                    manga.status === 'ongoing'
                      ? 'fill-green-500 text-green-500'
                      : 'fill-blue-500 text-blue-500'
                  }`}
                />
                <span className="text-gray-300">
                  {manga.status === 'ongoing' ? 'En emisión' : 'Finalizado'}
                </span>
              </div>
            </div>

            {/* Genres */}
            <div className="mb-6">
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <Tag className="h-5 w-5" />
                <span className="text-sm font-medium">Géneros</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {manga.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full bg-purple-600/30 px-3 py-1 text-sm text-purple-300 ring-1 ring-purple-500/50"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            {/* Synopsis */}
            <div className="mb-8">
              <h2 className="mb-3 text-xl font-bold text-white">Sinopsis</h2>
              <p className="leading-relaxed text-gray-300">{manga.synopsis}</p>
            </div>

            {/* Read Button */}
            <Link
              href={`/manga/${manga.id}/chapter/${manga.chapters[0].id}`}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-105"
            >
              <Book className="h-6 w-6" />
              <span>Leer manga</span>
            </Link>

            {/* Chapters List */}
            <div className="mt-8">
              <h2 className="mb-4 text-xl font-bold text-white">
                Capítulos disponibles
              </h2>
              <div className="space-y-2">
                {manga.chapters.map((chapter) => (
                  <Link
                    key={chapter.id}
                    href={`/manga/${manga.id}/chapter/${chapter.id}`}
                    className="block rounded-lg bg-gray-800/50 p-4 transition-colors hover:bg-gray-700/50"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-white">
                          Capítulo {chapter.number}
                        </h3>
                        <p className="text-sm text-gray-400">{chapter.title}</p>
                      </div>
                      <div className="text-sm text-gray-400">
                        {chapter.pages.length} páginas
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

