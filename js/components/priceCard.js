export function createPriceCard(priceInfo, isCheapest) {

    const card = document.createElement('div');
    card.className = `bg-white/20 backdrop-blur-xl shadow-2xl shadow-sm rounded-2xl shadow-xl p-6 mb-8 text-white ${
        isCheapest ? 'border-4 border-green-500' : 'border border-gray-200'
    }`;

    const title = document.createElement('h3');
    title.className = "text-xl font-bold";
    title.textContent = priceInfo.platform;

    const price = document.createElement('p');
    price.className = "text-3xl font-bold text-white mt-4";
    price.textContent = `₹${priceInfo.price}`;

    const delivery = document.createElement('p');
    delivery.className = "text-white/80 text-sm";
    delivery.textContent = `🚚 ${priceInfo.deliveryTime}`;

    const button = document.createElement('a');
    button.href = priceInfo.url;
    button.target = "_blank";
    button.className = "block mt-4 bg-blue-600 text-white py-2 text-center rounded";
    button.textContent = "Order Now";
    card.append(title, price, delivery, button);

    return card;
}