import { searchMedicine } from './search.js';

document.addEventListener('DOMContentLoaded', () => {

    const input = document.getElementById('searchInput');

    input.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            searchMedicine(input.value);
        }
    });

});