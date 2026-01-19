'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { mangas } from '@/data/mangas';

export default function MangaReader() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const chapterId = params.chapterId as string;
  const [currentPage, setCurrentPage] = useState(0);

  const manga = mangas.find((m) => m.id === id);
  const chapter = manga?.chapters.find((c) => c.id === chapterId);

  if (!manga || !chapter) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Capítulo no encontrado
          </h2>
          <button
            onClick={() => router.back()}
            className="text-purple-400 underline hover:text-purple-300"
          >
            Volver
          </button>
        </div>
      </div>
    );
  }

  const currentChapterIndex = manga.chapters.findIndex((c) => c.id === chapterId);
  const previousChapter = manga.chapters[currentChapterIndex - 1];
  const nextChapter = manga.chapters[currentChapterIndex + 1];

  const goToPreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < chapter.pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPreviousChapter = () => {
    if (previousChapter) {
      router.push(`/manga/${id}/chapter/${previousChapter.id}`);
      setCurrentPage(0);
    }
  };

  const goToNextChapter = () => {
    if (nextChapter) {
      router.push(`/manga/${id}/chapter/${nextChapter.id}`);
      setCurrentPage(0);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-10 border-b border-gray-800 bg-black/90 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push(`/manga/${id}`)}
              className="flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Volver al manga</span>
            </button>
            <div className="text-center">
              <h2 className="font-bold text-white">{manga.title}</h2>
              <p className="text-sm text-gray-400">
                Capítulo {chapter.number}: {chapter.title}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
              >
                <Home className="h-5 w-5" />
                <span className="hidden sm:inline">Inicio</span>
              </Link>
              <div className="text-sm text-gray-400">
                {currentPage + 1} / {chapter.pages.length}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Reader Area */}
      <main className="container mx-auto px-4 pt-24 pb-8">
        <div className="mx-auto max-w-4xl">
          {/* Page Image */}
          <div className="mb-6 overflow-hidden rounded-lg bg-gray-900 shadow-2xl">
            <img
              src={chapter.pages[currentPage]}
              alt={`Página ${currentPage + 1}`}
              className="w-full"
            />
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-4">
            {/* Previous Button */}
            <button
              onClick={goToPreviousPage}
              disabled={currentPage === 0}
              className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-3 text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Anterior</span>
            </button>

            {/* Page Indicator */}
            <div className="flex items-center gap-2">
              <span className="text-gray-400">
                Página {currentPage + 1} de {chapter.pages.length}
              </span>
            </div>

            {/* Next Button */}
            <button
              onClick={goToNextPage}
              disabled={currentPage === chapter.pages.length - 1}
              className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-3 text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Chapter Navigation */}
          {currentPage === chapter.pages.length - 1 && (
            <div className="mt-8 rounded-lg border border-gray-800 bg-gray-900/50 p-6">
              <h3 className="mb-4 text-center text-lg font-bold text-white">
                Has terminado este capítulo
              </h3>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                {previousChapter && (
                  <button
                    onClick={goToPreviousChapter}
                    className="rounded-lg bg-gray-800 px-6 py-3 text-white transition-colors hover:bg-gray-700"
                  >
                    ← Capítulo anterior
                  </button>
                )}
                <button
                  onClick={() => router.push(`/manga/${id}`)}
                  className="rounded-lg bg-purple-600 px-6 py-3 text-white transition-colors hover:bg-purple-700"
                >
                  Ver todos los capítulos
                </button>
                {nextChapter && (
                  <button
                    onClick={goToNextChapter}
                    className="rounded-lg bg-gray-800 px-6 py-3 text-white transition-colors hover:bg-gray-700"
                  >
                    Siguiente capítulo →
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

