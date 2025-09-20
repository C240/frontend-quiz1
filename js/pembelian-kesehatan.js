document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('healthInsuranceForm');
    const birthDateInput = document.getElementById('birthDate');
    const premiumResultEl = document.getElementById('premiumResult');
    const inputs = [birthDateInput, ...form.querySelectorAll('input[type="radio"]')];

    function calculateHealthPremium() {
        const birthDate = new Date(birthDateInput.value);
        if (!birthDateInput.value) {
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

        // Tentukan faktor pengali umur (m)
        let mFactor = 0;
        if (age <= 20) mFactor = 0.1;
        else if (age > 20 && age <= 35) mFactor = 0.2;
        else if (age > 35 && age <= 50) mFactor = 0.25;
        else if (age > 50) mFactor = 0.4;// [cite: 91]

        // Ambil nilai k1, k2, k3
        const k1 = parseInt(form.querySelector('input[name="isSmoker"]:checked')?.value || 0);
        const k2 = parseInt(form.querySelector('input[name="hasHypertension"]:checked')?.value || 0);
        const k3 = parseInt(form.querySelector('input[name="hasDiabetes"]:checked')?.value || 0);

        // Hitung premi
        const P = 2000000;
        const totalPremium = P + (mFactor * P) + (k1 * 0.5 * P) + (k2 * 0.4 * P) + (k3 * 0.5 * P); [cite_start]// [cite: 93]
        
        premiumResultEl.textContent = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(totalPremium);
    }

    inputs.forEach(input => input.addEventListener('change', calculateHealthPremium));
    
    // Kode baru untuk pembelian-mobil.js
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const premiumText = premiumResultEl.textContent;
        const productName = "Asuransi Kesehatan"; // Sesuaikan nama produk

        // Simpan data ke localStorage untuk dibawa ke halaman checkout
        localStorage.setItem('checkoutProductName', productName);
        localStorage.setItem('checkoutPremium', premiumText);

        // Arahkan ke halaman checkout
        window.location.href = 'checkout.html';
    });
});