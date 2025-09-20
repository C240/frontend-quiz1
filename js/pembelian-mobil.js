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

        // Logika perhitungan premi sesuai soal
        if (carAge >= 0 && carAge <= 3) {
            premiumRate = 0.025; // 2.5%
        } else if (carAge > 3 && carAge <= 5) {
            if (price < 200000000) {
                premiumRate = 0.04; // 4%
            } else {
                premiumRate = 0.03; // 3%
            }
        } else if (carAge > 5) {
            premiumRate = 0.05; // 5%
        }

        const totalPremium = price * premiumRate;

        // Format ke dalam format Rupiah
        premiumResultEl.textContent = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(totalPremium);
    }

    // Hitung premi setiap kali ada perubahan pada input tahun atau harga
    carYearInput.addEventListener('input', calculateCarPremium);
    carPriceInput.addEventListener('input', calculateCarPremium);

    // Mencegah form submit dan mengarah ke halaman checkout
    // Kode baru untuk pembelian-mobil.js
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const premiumText = premiumResultEl.textContent;
        const productName = "Asuransi Mobil"; // Sesuaikan nama produk

        // Simpan data ke localStorage untuk dibawa ke halaman checkout
        localStorage.setItem('checkoutProductName', productName);
        localStorage.setItem('checkoutPremium', premiumText);

        // Arahkan ke halaman checkout
        window.location.href = 'checkout.html';
    });
});