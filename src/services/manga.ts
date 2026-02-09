import { Manga } from '@/data/mangas';

export const getMangas = async (): Promise<Manga[]> => {
    try {
        console.log("Fetching mangas from http://localhost:8080/mangas...");
        const response = await fetch('http://localhost:8080/mangas');
        console.log("Response status:", response.status);

        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.statusText}`);
        }

        const data = await response.json();
        console.log("Data received:", data);

        return data.map((item: any) => ({
            ...item,
            id: item._id || item.id,
            chapters: item.chapters || [],
        }));
    } catch (error) {
        console.error('Error fetching mangas:', error);
        return [];
    }
};
