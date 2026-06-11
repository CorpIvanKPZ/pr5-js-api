import { ui } from './ui.js';
import { initCatalogPage } from './catalog.js';
import { initItemFormPage } from './form.js';

document.addEventListener('DOMContentLoaded', init);

async function init() {
    ui.initGlobalUI();     
    await initCatalogPage(); 
    await initItemFormPage(); 
}