import { api } from './api.js';
import { ui } from './ui.js';

export async function initItemFormPage() {
    const form = document.getElementById('itemForm');
    if (!form) return;

    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (id) {
        document.getElementById('formTitle').textContent = 'Редагування елемента заліза';
        document.getElementById('itemId').value = id;
        ui.showToast('Завантаження характеристик девайса з сервера...');
        try {
            const item = await api.getItemById(id);
            document.getElementById('itemTitle').value = item.title;
            document.getElementById('itemCategory').value = item.category;
            document.getElementById('itemStatus').value = item.status;
            document.getElementById('itemPrice').value = item.price;
            document.getElementById('itemDesc').value = item.description;
        } catch (err) {
            ui.showToast('Помилка зчитування об\'єкта з бази даних');
        }
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const currentId = document.getElementById('itemId').value;
        const payload = {
            title: document.getElementById('itemTitle').value.trim(),
            category: document.getElementById('itemCategory').value,
            status: document.getElementById('itemStatus').value,
            price: Number(document.getElementById('itemPrice').value),
            description: document.getElementById('itemDesc').value.trim()
        };

        try {
            if (currentId) {
                await api.updateItem(currentId, payload);
                alert('Дані комплектуючого успішно оновлено на сервері!');
            } else {
                await api.createItem(payload);
                alert('Новий компонент успішно додано до бази даних сервера!');
            }
            window.location.href = 'catalog.html';
        } catch (err) {
            alert(err.message);
        }
    });
}

function validateForm() {
    let isValid = true;
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

    const title = document.getElementById('itemTitle').value.trim();
    const price = document.getElementById('itemPrice').value;
    const desc = document.getElementById('itemDesc').value.trim();

    if (title.length < 2) {
        document.getElementById('titleErr').textContent = "Вкажіть назву моделі заліза (мінімум 2 символи).";
        isValid = false;
    }
    if (!price || Number(price) <= 0) {
        document.getElementById('priceErr').textContent = "Ціна повинна бути більшою за нуль.";
        isValid = false;
    }
    if (!desc) {
        document.getElementById('descErr').textContent = "Технічні специфікації не можуть бути порожніми.";
        isValid = false;
    }
    return isValid;
}