document.addEventListener('DOMContentLoaded', () => {
    const carYearInput = document.getElementById('carYear');
    const carPriceInput = document.getElementById('carPrice');
    const premiumResultEl = document.getElementById('premiumResult');
    const form = document.getElementById('carInsuranceForm');

    function calculateCarPremium() {
        const year = parseInt(carYearInput.value);
        const price = parseInt(carPriceInput.value);

        if (!year || !price || price <= 0) {
            premiumResultEl.textContent = 'Rp 0';
            return;
        }

        const currentYear = new Date().getFullYear();
        const carAge = currentYear - year;
        let premiumRate = 0;

        
        if (carAge >= 0 && carAge <= 3) {
            premiumRate = 0.025; 
        } else if (carAge > 3 && carAge <= 5) {
            if (price < 200000000) {
                premiumRate = 0.04; 
            } else {
                premiumRate = 0.03; 
            }
        } else if (carAge > 5) {
            premiumRate = 0.05; 
        }

        const totalPremium = price * premiumRate;

        
        premiumResultEl.textContent = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(totalPremium);
    }

    
    carYearInput.addEventListener('input', calculateCarPremium);
    carPriceInput.addEventListener('input', calculateCarPremium);

    
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const premiumText = premiumResultEl.textContent;
        const productName = "Asuransi Mobil"; 

        
        localStorage.setItem('checkoutProductName', productName);
        localStorage.setItem('checkoutPremium', premiumText);

        
        window.location.href = 'checkout.html';
    });
});