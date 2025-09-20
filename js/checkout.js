document.addEventListener('DOMContentLoaded', () => {
    const productNameEl = document.getElementById('productName');
    const totalPremiumEl = document.getElementById('totalPremium');
    const paymentForm = document.getElementById('paymentForm');

    // Ambil data dari localStorage
    const productName = localStorage.getItem('checkoutProductName');
    const totalPremium = localStorage.getItem('checkoutPremium');

    // Tampilkan data di halaman
    if (productName && totalPremium) {
        productNameEl.textContent = productName;
        totalPremiumEl.textContent = totalPremium;
    }

    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simulasi pembayaran berhasil
        alert('Pembayaran Berhasil!');

        // Siapkan data untuk disimpan ke histori
        const historyItem = {
            name: productName,
            type: getProductType(productName), // Fungsi untuk menentukan jenis asuransi
            date: new Date().toLocaleDateString('id-ID'),
            price: totalPremium,
            status: 'Lunas'
        };

        // Ambil histori yang sudah ada, atau buat array baru
        let purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];
        purchaseHistory.push(historyItem);
        
        // Simpan kembali ke localStorage
        localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory));

        // Arahkan ke halaman histori
        window.location.href = 'histori.html';
    });

    function getProductType(name) {
        if (name.toLowerCase().includes('mobil')) return 'Mobil';
        if (name.toLowerCase().includes('kesehatan')) return 'Kesehatan';
        if (name.toLowerCase().includes('jiwa')) return 'Jiwa';
        return 'Lainnya';
    }
});