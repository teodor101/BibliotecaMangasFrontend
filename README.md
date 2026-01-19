# 📚 Biblioteca de Mangas

Una aplicación web moderna para descubrir y leer mangas, construida con Next.js 16 y Tailwind CSS.

## 🎯 Descripción

Biblioteca de Mangas es una plataforma web interactiva que permite a los usuarios explorar un catálogo de mangas, ver información detallada de cada obra y leer capítulos completos con una experiencia de lectura fluida y moderna.

## ✨ Características

- **Catálogo de Mangas**: Explora una colección de mangas con información detallada
- **Vista de Detalles**: Consulta sinopsis, autor, géneros y estado de cada manga
- **Lector de Capítulos**: Navega página por página con controles intuitivos
- **Navegación entre Capítulos**: Accede fácilmente al capítulo anterior o siguiente
- **Diseño Responsivo**: Interfaz optimizada para dispositivos móviles y desktop
- **UI Moderna**: Diseño elegante con gradientes y efectos visuales atractivos

## 🛠️ Tecnologías Utilizadas

- **Next.js 16**: Framework de React con App Router
- **React 18**: Biblioteca de JavaScript para interfaces de usuario
- **TypeScript**: Tipado estático para mayor seguridad en el código
- **Tailwind CSS**: Framework de CSS utility-first para estilos
- **Radix UI**: Componentes de UI accesibles y personalizables
- **Lucide React**: Iconos modernos y ligeros

## 📁 Estructura del Proyecto

```
BibliotecaMangas/
├── src/
│   ├── app/
│   │   ├── components/          # Componentes reutilizables
│   │   │   ├── MangaCard.tsx    # Tarjeta de manga individual
│   │   │   ├── MangaGrid.tsx     # Grid de mangas
│   │   │   └── ui/               # Componentes de UI (shadcn/ui)
│   │   ├── manga/
│   │   │   └── [id]/             # Página de detalle del manga
│   │   │       └── chapter/
│   │   │           └── [chapterId]/  # Lector de capítulos
│   │   ├── layout.tsx            # Layout principal
│   │   ├── page.tsx              # Página de inicio
│   │   └── globals.css           # Estilos globales
│   ├── data/
│   │   └── mangas.ts             # Datos de los mangas
│   └── styles/                   # Archivos de estilos
├── next.config.js                # Configuración de Next.js
├── tailwind.config.ts            # Configuración de Tailwind CSS
└── tsconfig.json                 # Configuración de TypeScript
```

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js 18.17 o superior
- npm, pnpm o yarn

### Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd BibliotecaMangas
```

2. Instala las dependencias:
```bash
npm install
# o
pnpm install
# o
yarn install
```

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
# o
pnpm dev
# o
yarn dev
```

4. Abre tu navegador en [http://localhost:3000](http://localhost:3000)

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter de ESLint

## 📖 Funcionalidades Principales

### Página de Inicio
- Muestra un grid con todos los mangas disponibles
- Cada tarjeta muestra la portada, título, autor y géneros principales
- Diseño responsive que se adapta a diferentes tamaños de pantalla

### Página de Detalle del Manga
- Información completa del manga (sinopsis, autor, géneros, estado)
- Lista de todos los capítulos disponibles
- Botón para comenzar a leer desde el primer capítulo
- Navegación fácil de vuelta al catálogo

### Lector de Capítulos
- Visualización página por página
- Controles de navegación (anterior/siguiente)
- Indicador de página actual
- Navegación automática al siguiente capítulo al finalizar
- Opción para volver al detalle del manga o al inicio

## 🎨 Diseño

La aplicación cuenta con un diseño moderno y oscuro que incluye:
- Gradientes de color púrpura y rosa
- Efectos de hover y transiciones suaves
- Tipografía clara y legible
- Paleta de colores consistente
- Componentes UI accesibles

## 📝 Datos

Los mangas se almacenan actualmente en `src/data/mangas.ts`. Cada manga incluye:
- ID único
- Título y autor
- Géneros
- Portada (URL de imagen)
- Sinopsis
- Estado (en emisión/finalizado)
- Lista de capítulos con sus páginas

## 🔮 Futuras Mejoras

- [ ] Sistema de autenticación de usuarios
- [ ] Marcadores de lectura (progreso guardado)
- [ ] Búsqueda y filtrado de mangas
- [ ] Sistema de favoritos
- [ ] Comentarios y reseñas
- [ ] Integración con API externa de mangas
- [ ] Modo claro/oscuro configurable
- [ ] Soporte para múltiples idiomas

## 📄 Licencia

Este proyecto es privado y está bajo la licencia del propietario.

## 👨‍💻 Desarrollo

Este proyecto fue desarrollado como una aplicación de demostración de las capacidades de Next.js 16 con TypeScript y Tailwind CSS.

---

**Nota**: Este proyecto utiliza imágenes de ejemplo de Unsplash para las portadas y páginas de los mangas.
