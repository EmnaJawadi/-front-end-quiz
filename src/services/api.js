const API_URL = "http://localhost:8080/api";

export async function getCategories() {
    try {
        const res = await fetch(`${API_URL}/categories`);
        return await res.json();
    } catch (error) {
        console.error("Erreur API Categories:", error);
        return [];
    }
}

export async function getQuestions(categoryId) {
    try {
        const res = await fetch(`${API_URL}/questions/${categoryId}`);
        return await res.json();
    } catch (error) {
        console.error("Erreur API Questions:", error);
        return [];
    }
}