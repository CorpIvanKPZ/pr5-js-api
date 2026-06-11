export const ui = {
    showState(state) {
        const loading = document.getElementById('crudLoading');
        const error = document.getElementById('crudError');
        const empty = document.getElementById('crudEmpty');
        const table = document.getElementById('crudTable');

        if (!loading || !error || !empty) return;

        loading.style.setProperty('display', 'none', 'important');
        error.style.setProperty('display', 'none', 'important');
        empty.style.setProperty('display', 'none', 'important');
        if (table) table.style.setProperty('display', 'none', 'important');

        if (state === 'loading') {
            loading.style.setProperty('display', 'block', 'important');
        } else if (state === 'error') {
            error.style.setProperty('display', 'block', 'important');
        } else if (state === 'empty') {
            empty.style.setProperty('display', 'block', 'important');
        } else if (state === 'success' && table) {
            table.style.setProperty('display', 'table', 'important');
        }
    },

    showToast(msg) {
        const toast = document.getElementById('successToast');
        if (!toast) return;
        toast.textContent = msg;
        toast.style.display = 'block';
        setTimeout(() => { toast.style.display = 'none'; }, 3500);
    },

    initGlobalUI() {
        const year = document.getElementById('currentYear');
        if (year) year.textContent = new Date().getFullYear();

        handleNavigation();
        handleMobileMenu();

        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            const updateThemeButtonText = () => {
                const isDark = document.body.classList.contains('theme-dark');
                themeBtn.textContent = isDark ? '☀️ Світла тема' : '🌙 Темна тема';
            };

            if (localStorage.getItem('siteTheme') === 'dark') {
                document.body.classList.add('theme-dark');
            }
            
            updateThemeButtonText();

            themeBtn.addEventListener('click', () => {
                document.body.classList.toggle('theme-dark');
                const isDarkNow = document.body.classList.contains('theme-dark');
                localStorage.setItem('siteTheme', isDarkNow ? 'dark' : 'light');
                
                updateThemeButtonText();
                handleNavigation();
            });
        }

        const serverBtn = document.getElementById('serverToggle');
        if (serverBtn) {
            const updateButtonText = () => {
                const isLocal = localStorage.getItem('useLocalServer') === 'true';
                
                serverBtn.textContent = isLocal ? 'Перейти на MockApi' : 'Перейти на Локальний';
                serverBtn.style.borderColor = isLocal ? '#eab308' : 'var(--color-border)';
            };

            updateButtonText();

            serverBtn.addEventListener('click', () => {
                const isLocal = localStorage.getItem('useLocalServer') === 'true';
                localStorage.setItem('useLocalServer', !isLocal);
                updateButtonText();

                if (typeof window.refreshTable === 'function') {
                    window.refreshTable();
                } else {
                    window.location.reload();
                }
            });
        }
    }
};

function handleNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    let currentPath = window.location.pathname.toLowerCase();

    if (currentPath === '/' || currentPath.endsWith('/') || currentPath.endsWith('index.html')) {
        navLinks.forEach(link => {
            if (link.getAttribute('href').includes('index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        return;
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href').toLowerCase();
        
        const currentFile = currentPath.split('/').pop();
        const linkFile = linkHref.split('/').pop();

        if (currentFile === linkFile) {
            link.classList.add('active');
        }
    });
}

function handleMobileMenu() {
    const toggleBtn = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (!toggleBtn || !navList) return;
    
    const newToggleBtn = toggleBtn.cloneNode(true);
    toggleBtn.parentNode.replaceChild(newToggleBtn, toggleBtn);

    newToggleBtn.addEventListener('click', () => {
        const isExpanded = newToggleBtn.getAttribute('aria-expanded') === 'true';
        newToggleBtn.setAttribute('aria-expanded', !isExpanded);
        navList.classList.toggle('mobile-open');
    });
}