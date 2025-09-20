document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('lifeInsuranceForm');
    const birthDateInput = document.getElementById('birthDate');
    const coverageAmountInput = document.getElementById('coverageAmount');
    const premiumResultEl = document.getElementById('premiumResult');
    
    function calculateLifePremium() {
        const birthDate = new Date(birthDateInput.value);
        const t = parseInt(coverageAmountInput.value);

        if (!birthDateInput.value || !t) {
            premiumResultEl.textContent = 'Rp 0';
            return;
        }

        // Hitung umur
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        // Tentukan tarif premi (m)
        let mRate = 0;
        if (age <= 30) mRate = 0.002;
        else if (age > 30 && age <= 50) mRate = 0.004;
        else if (age > 50) mRate = 0.01;
        
       
        const totalPremium = mRate * t;
        
        premiumResultEl.textContent = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(totalPremium);
    }

    birthDateInput.addEventListener('change', calculateLifePremium);
    coverageAmountInput.addEventListener('change', calculateLifePremium);

    // Kode baru untuk pembelian-mobil.js
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const premiumText = premiumResultEl.textContent;
        const productName = "Asuransi Jiwa"; // Sesuaikan nama produk

        // Simpan data ke localStorage untuk dibawa ke halaman checkout
        localStorage.setItem('checkoutProductName', productName);
        localStorage.setItem('checkoutPremium', premiumText);

        // Arahkan ke halaman checkout
        window.location.href = 'checkout.html';
    });
});