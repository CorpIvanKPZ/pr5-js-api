const MOCK_API_URL = 'https://6a29f02ef59cb8f65f1dd6aa.mockapi.io/api/v1/items';
const LOCAL_API_URL = 'http://localhost:3000/items';

function getTargetUrl() {
    if (localStorage.getItem('useLocalServer') === null) {
        localStorage.setItem('useLocalServer', 'false');
    }

    const useLocal = localStorage.getItem('useLocalServer') === 'true';
    return useLocal ? LOCAL_API_URL : MOCK_API_URL;
}

export const api = {
    async getItems(queryString = '') {
        const baseUrl = getTargetUrl();
        const url = queryString ? `${baseUrl}?${queryString}` : baseUrl;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Не вдалося отримати дані з сервера');
        return await response.json();
    },

    async getItemById(id) {
        const response = await fetch(`${getTargetUrl()}/${id}`);
        if (!response.ok) throw new Error('Елемент не знайдено на сервісі');
        return await response.json();
    },

    async createItem(data) {
        const response = await fetch(getTargetUrl(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('Помилка сервера при створенні об\'єкта');
        return await response.json();
    },

    async updateItem(id, data) {
        const response = await fetch(`${getTargetUrl()}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('Помилка сервера при оновленні запису');
        return await response.json();
    },

    async deleteItem(id) {
        const response = await fetch(`${getTargetUrl()}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Не вдалося видалити об\'єкт із сервера');
        return true;
    }
};