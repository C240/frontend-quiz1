document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');
    const messageDiv = document.getElementById('message');

    signupForm.addEventListener('submit', (event) => {
        event.preventDefault();

        // Reset pesan error
        messageDiv.innerHTML = '';
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

        // Ambil nilai input
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const password = document.getElementById('password').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();
        let isValid = true;

        // Validasi input
        if (fullName === '') {
            document.getElementById('fullNameError').textContent = 'Nama lengkap harus diisi.';
            isValid = false;
        } else if (fullName.length < 3 || fullName.length > 32) {
            document.getElementById('fullNameError').textContent = 'Nama lengkap minimal 3 dan maksimal 32 karakter.';
            isValid = false;
        } else if (/\d/.test(fullName)) {
            document.getElementById('fullNameError').textContent = 'Nama lengkap tidak boleh mengandung angka.'; 
            isValid = false;
        }

        if (email === '') {
            document.getElementById('emailError').textContent = 'Email harus diisi.'; 
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById('emailError').textContent = 'Format email tidak valid.'; 
            isValid = false;
        }

        if (phone === '') {
            document.getElementById('phoneError').textContent = 'Nomor handphone harus diisi.'; 
            isValid = false;
        } else if (!/^08[0-9]{8,14}$/.test(phone)) {
            // Format: 08xx, hanya angka, panjang 10-16
            document.getElementById('phoneError').textContent = 'Format nomor handphone tidak valid (contoh: 081234567890).'; 
            isValid = false;
        }

        if (password === '') {
            document.getElementById('passwordError').textContent = 'Kata sandi harus diisi.'; 
            isValid = false;
        } else if (password.length < 8) {
            document.getElementById('passwordError').textContent = 'Kata sandi minimal 8 karakter.'; 
            isValid = false;
        }
        
        if (password !== confirmPassword) {
            document.getElementById('confirmPasswordError').textContent = 'Konfirmasi kata sandi tidak sesuai.'; 
        }

        if (isValid) {
            messageDiv.innerHTML = '<p class="success-message">Sign up berhasil! Silakan login.</p>'; 
            signupForm.reset();
        } else {
             messageDiv.innerHTML = '<p class="error-message" style="text-align: center;">Periksa kembali input Anda.</p>'; 
        }
    });
});