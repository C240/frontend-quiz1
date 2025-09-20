document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const messageDiv = document.getElementById('message');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        // Reset pesan
        messageDiv.innerHTML = '';
        document.getElementById('emailError').textContent = '';
        document.getElementById('passwordError').textContent = '';

        // Ambil nilai input
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        let isValid = true;

        // Validasi input
        if (email === '') {
            document.getElementById('emailError').textContent = 'Email harus diisi.'; 
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById('emailError').textContent = 'Format email tidak valid.'; 
            isValid = false;
        }

        if (password === '') {
            document.getElementById('passwordError').textContent = 'Kata sandi harus diisi.'; 
            isValid = false;
        }

        if (isValid) {
            // Simulasi pengecekan login
            // Untuk contoh, kita anggap login benar jika email "test@example.com" & password "password123"
            if (email === 'test@example.com' && password === 'password123') {
                messageDiv.innerHTML = '<p class="success-message">Login berhasil!</p>'; 
                window.location.href = 'index.html';
            } else {
                messageDiv.innerHTML = '<p class="error-message" style="text-align: center;">Email atau kata sandi salah.</p>'; 
            }
        }
    });
});