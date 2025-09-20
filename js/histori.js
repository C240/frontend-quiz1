document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('historyTableBody');
    const purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];

    if (purchaseHistory.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Anda belum memiliki riwayat pembelian.</td></tr>';
    } else {
        purchaseHistory.forEach(item => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.type}</td>
                <td>${item.date}</td>
                <td>${item.price}</td>
                <td><span class="status status-lunas">${item.status}</span></td>
            `;
            
            tableBody.appendChild(row);
        });
    }
});