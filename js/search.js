import { medicinesDatabase } from './data/medicines.js';
import { createPriceCard } from './components/priceCard.js';

export function searchMedicine(query) {

    const searchTerm = query.toLowerCase().trim();

    const medicine = medicinesDatabase.find(med =>
        med.name.toLowerCase().includes(searchTerm)
    );

    if (!medicine) {
        document.getElementById('noResults').classList.remove('hidden');
        document.getElementById('resultsSection').classList.add('hidden');
        return;
    }

    document.getElementById('resultsSection').classList.remove('hidden');
    document.getElementById('noResults').classList.add('hidden');

    document.getElementById('medicineName').textContent = medicine.name;
    document.getElementById('medicineInfo').textContent =
        `${medicine.category} • ${medicine.packSize}`;

    const sorted = [...medicine.prices].sort((a,b)=>a.price-b.price);

    const container = document.getElementById('priceCards');
    container.innerHTML='';

    sorted.forEach((price,index)=>{
        container.appendChild(createPriceCard(price,index===0));
    });

    const savings=sorted[sorted.length-1].price-sorted[0].price;
    document.getElementById('savingsAmount').textContent=`Save ₹${savings}`;
}