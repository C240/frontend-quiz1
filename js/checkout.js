document.addEventListener('DOMContentLoaded', () => {
    const productNameEl = document.getElementById('productName');
    const totalPremiumEl = document.getElementById('totalPremium');
    const paymentForm = document.getElementById('paymentForm');

    
    const productName = localStorage.getItem('checkoutProductName');
    const totalPremium = localStorage.getItem('checkoutPremium');

    
    if (productName && totalPremium) {
        productNameEl.textContent = productName;
        totalPremiumEl.textContent = totalPremium;
    }

    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        
        alert('Pembayaran Berhasil!');

        
        const historyItem = {
            name: productName,
            type: getProductType(productName), 
            date: new Date().toLocaleDateString('id-ID'),
            price: totalPremium,
            status: 'Lunas'
        };

        
        let purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];
        purchaseHistory.push(historyItem);
        
        
        localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory));

        
        window.location.href = 'histori.html';
    });

    function getProductType(name) {
        if (name.toLowerCase().includes('mobil')) return 'Mobil';
        if (name.toLowerCase().includes('kesehatan')) return 'Kesehatan';
        if (name.toLowerCase().includes('jiwa')) return 'Jiwa';
        return 'Lainnya';
    }
});