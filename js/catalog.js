import { api } from './api.js';
import { ui } from './ui.js';

let filterState = { q: '', category: 'all' };
let idToDelete = null;

export async function initCatalogPage() {
    const table = document.getElementById('crudTable');
    if (!table) return;

    initFilters();
    initModalEvents();
    
    window.refreshTable = refreshTable;
    
    await refreshTable();
}

async function refreshTable() {
    ui.showState('loading');
    try {
        const params = new URLSearchParams();
        if (filterState.q) params.set('title', filterState.q);
        if (filterState.category !== 'all') params.set('category', filterState.category);

        let items = [];
        
        try {
            items = await api.getItems(params.toString());
        } catch (fetchError) {
            if (filterState.q || filterState.category !== 'all') {
                items = []; 
            } else {
                throw fetchError;
            }
        }
        
        if (!Array.isArray(items)) {
            items = [];
        }

        if (items.length === 0) {
            const emptyBlock = document.getElementById('crudEmpty');
            if (emptyBlock) {
                const isSearching = filterState.q || filterState.category !== 'all';
                
                if (isSearching) {
                    emptyBlock.innerHTML = `🔍 <strong>Нічого не знайдено.</strong> Спробуйте змінити критерії пошуку або вибрати іншу категорію.`;
                } else {
                    emptyBlock.innerHTML = `📦 <strong>База даних порожня.</strong> Додайте свій перший компонент за допомогою кнопки вище!`;
                }
            }
            ui.showState('empty');
            return;
        }

        ui.showState('success');
        const tbody = document.getElementById('crudTableBody');
        tbody.innerHTML = '';

        items.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${item.title}</strong></td>
                <td><span class="badge">${item.category.toUpperCase()}</span></td>
                <td><span class="status-${item.status}">${item.status === 'published' ? '● Активний' : '○ Чернетка'}</span></td>
                <td><strong>${Number(item.price).toLocaleString()} ₴</strong></td>
                <td>
                    <button class="action-btn edit-btn" data-id="${item.id}">📝 Редагувати</button>
                    <button class="action-btn delete-btn" data-id="${item.id}">❌ Видалити</button>
                </td>
            `;

            tr.querySelector('.edit-btn').addEventListener('click', () => {
                window.location.href = `item-form.html?id=${item.id}`;
            });
            
            tr.querySelector('.delete-btn').addEventListener('click', () => {
                idToDelete = item.id;
                document.getElementById('deleteModal').style.display = 'flex';
            });

            tbody.appendChild(tr);
        });
    } catch (err) {
        ui.showState('error');
    }
}

function initFilters() {
    document.getElementById('crudSearch')?.addEventListener('input', (e) => {
        filterState.q = e.target.value.trim();
        refreshTable();
    });
    document.getElementById('crudCategoryFilter')?.addEventListener('change', (e) => {
        filterState.category = e.target.value;
        refreshTable();
    });
}

function initModalEvents() {
    const modal = document.getElementById('deleteModal');
    if (!modal) return;

    document.getElementById('closeDeleteModalBtn').addEventListener('click', () => {
        modal.style.display = 'none';
        idToDelete = null;
    });

    document.getElementById('confirmDeleteBtn').addEventListener('click', async () => {
        if (!idToDelete) return;
        try {
            ui.showToast('Видалення з віддаленого сервера...');
            await api.deleteItem(idToDelete);
            modal.style.display = 'none';
            idToDelete = null;
            ui.showToast('Компонент успішно видалено з сервера!');
            await refreshTable();
        } catch (err) {
            alert(err.message);
        }
    });
}