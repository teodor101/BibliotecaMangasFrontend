export interface Manga {
  id: string;
  title: string;
  author: string;
  genres: string[];
  coverUrl: string;
  synopsis: string;
  status: 'ongoing' | 'completed';
  chapters: Chapter[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  pages: string[];
}

export const mangas: Manga[] = [
  {
    id: '1',
    title: 'Tokyo Shadows',
    author: 'Yuki Tanaka',
    genres: ['Acción', 'Misterio', 'Sobrenatural'],
    coverUrl: 'https://images.unsplash.com/photo-1666153184660-a09d73e5b755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGFuaW1lJTIwY292ZXIlMjBhcnR8ZW58MXx8fHwxNzY4ODUwOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    synopsis: 'En las sombras de Tokyo, un joven estudiante descubre que tiene poderes sobrenaturales. Junto a un grupo de aliados, deberá enfrentarse a fuerzas oscuras que amenazan con destruir la ciudad.',
    status: 'ongoing',
    chapters: [
      {
        id: 'c1',
        number: 1,
        title: 'El Despertar',
        pages: [
          'https://images.unsplash.com/photo-1760113671986-63ccb46ae202?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMHBhZ2UlMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzY4ODUwOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1631582053308-40f482e7ace5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFuaW1lJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2ODg1MDk2MHww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1763315371250-4ecc8bcd0638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGNvbWljJTIwYXJ0fGVufDF8fHx8MTc2ODg1MDk2MXww&ixlib=rb-4.1.0&q=80&w=1080',
        ],
      },
      {
        id: 'c2',
        number: 2,
        title: 'La Primera Batalla',
        pages: [
          'https://images.unsplash.com/photo-1631582053308-40f482e7ace5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFuaW1lJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2ODg1MDk2MHww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1763315371250-4ecc8bcd0638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGNvbWljJTIwYXJ0fGVufDF8fHx8MTc2ODg1MDk2MXww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1760113671986-63ccb46ae202?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMHBhZ2UlMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzY4ODUwOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'Dragon Heart',
    author: 'Kenji Yamamoto',
    genres: ['Fantasía', 'Aventura', 'Shonen'],
    coverUrl: 'https://images.unsplash.com/photo-1631582053308-40f482e7ace5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFuaW1lJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2ODg1MDk2MHww&ixlib=rb-4.1.0&q=80&w=1080',
    synopsis: 'Un joven guerrero busca el legendario Corazón de Dragón para salvar su aldea de la destrucción. En su viaje, descubrirá secretos antiguos y forjará lazos inquebrantables.',
    status: 'ongoing',
    chapters: [
      {
        id: 'c1',
        number: 1,
        title: 'El Comienzo del Viaje',
        pages: [
          'https://images.unsplash.com/photo-1763315371250-4ecc8bcd0638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGNvbWljJTIwYXJ0fGVufDF8fHx8MTc2ODg1MDk2MXww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1760113671986-63ccb46ae202?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMHBhZ2UlMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzY4ODUwOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1631582053308-40f482e7ace5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFuaW1lJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2ODg1MDk2MHww&ixlib=rb-4.1.0&q=80&w=1080',
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'Cyber Knights',
    author: 'Akira Sato',
    genres: ['Ciencia Ficción', 'Acción', 'Cyberpunk'],
    coverUrl: 'https://images.unsplash.com/photo-1763732397784-c5ff2651d40c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGNvbWljJTIwYm9va3xlbnwxfHx8fDE3Njg4NDYzNTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    synopsis: 'En un futuro distópico donde la tecnología y la humanidad se fusionan, un grupo de hackers rebeldes lucha contra un gobierno corporativo totalitario.',
    status: 'completed',
    chapters: [
      {
        id: 'c1',
        number: 1,
        title: 'Neo Tokyo 2087',
        pages: [
          'https://images.unsplash.com/photo-1666153184660-a09d73e5b755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGFuaW1lJTIwY292ZXIlMjBhcnR8ZW58MXx8fHwxNzY4ODUwOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1631582053308-40f482e7ace5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFuaW1lJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2ODg1MDk2MHww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1760113671986-63ccb46ae202?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMHBhZ2UlMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzY4ODUwOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
        ],
      },
    ],
  },
  {
    id: '4',
    title: 'Love & Destiny',
    author: 'Mei Nakamura',
    genres: ['Romance', 'Drama', 'Shoujo'],
    coverUrl: 'https://images.unsplash.com/photo-1695747003335-ac77eeea43c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNoYXJhY3RlciUyMGFydHxlbnwxfHx8fDE3Njg4NTA5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    synopsis: 'Dos almas destinadas a encontrarse a través de diferentes vidas. Una historia de amor que trasciende el tiempo y el espacio.',
    status: 'ongoing',
    chapters: [
      {
        id: 'c1',
        number: 1,
        title: 'Primera Vida',
        pages: [
          'https://images.unsplash.com/photo-1631582053308-40f482e7ace5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFuaW1lJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2ODg1MDk2MHww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1763315371250-4ecc8bcd0638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGNvbWljJTIwYXJ0fGVufDF8fHx8MTc2ODg1MDk2MXww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1760113671986-63ccb46ae202?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMHBhZ2UlMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzY4ODUwOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
        ],
      },
    ],
  },
  {
    id: '5',
    title: 'Samurai Soul',
    author: 'Takeshi Mori',
    genres: ['Histórico', 'Acción', 'Drama'],
    coverUrl: 'https://images.unsplash.com/photo-1763732397784-c5ff2651d40c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGNvbWljJTIwYm9va3xlbnwxfHx8fDE3Njg4NDYzNTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    synopsis: 'En el Japón feudal, un samurai errante busca redención por un pasado oscuro. Su espada cortará no solo a sus enemigos, sino también las cadenas de su destino.',
    status: 'completed',
    chapters: [
      {
        id: 'c1',
        number: 1,
        title: 'El Ronin',
        pages: [
          'https://images.unsplash.com/photo-1666153184660-a09d73e5b755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGFuaW1lJTIwY292ZXIlMjBhcnR8ZW58MXx8fHwxNzY4ODUwOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1631582053308-40f482e7ace5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFuaW1lJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2ODg1MDk2MHww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1763315371250-4ecc8bcd0638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGNvbWljJTIwYXJ0fGVufDF8fHx8MTc2ODg1MDk2MXww&ixlib=rb-4.1.0&q=80&w=1080',
        ],
      },
    ],
  },
  {
    id: '6',
    title: 'Magic Academy',
    author: 'Hana Fujimoto',
    genres: ['Fantasía', 'Comedia', 'Escolar'],
    coverUrl: 'https://images.unsplash.com/photo-1666153184660-a09d73e5b755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGFuaW1lJTIwY292ZXIlMjBhcnR8ZW58MXx8fHwxNzY4ODUwOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    synopsis: 'En una prestigiosa academia de magia, estudiantes de todo el mundo compiten por convertirse en los mejores magos. Entre hechizos y risas, descubrirán el verdadero significado de la amistad.',
    status: 'ongoing',
    chapters: [
      {
        id: 'c1',
        number: 1,
        title: 'Primer Día de Clases',
        pages: [
          'https://images.unsplash.com/photo-1760113671986-63ccb46ae202?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMHBhZ2UlMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzY4ODUwOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1631582053308-40f482e7ace5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFuaW1lJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2ODg1MDk2MHww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1763315371250-4ecc8bcd0638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGNvbWljJTIwYXJ0fGVufDF8fHx8MTc2ODg1MDk2MXww&ixlib=rb-4.1.0&q=80&w=1080',
        ],
      },
    ],
  },
];
