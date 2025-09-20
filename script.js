document.addEventListener('DOMContentLoaded', () => {
    updateNavbar();
    // Handler untuk Halaman Login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const messageDiv = document.getElementById('loginMessage');

            // Ambil data pengguna dari Local
            const users = JSON.parse(localStorage.getItem('users')) || [];
            
            // Cari pengguna berdasarkan email
            const user = users.find(u => u.email === email);

            // Validasi pengguna dan password
            if (user && user.password === password) {
                // Jika berhasil, simpan status login di SessionStorage
                sessionStorage.setItem('loggedInUser', JSON.stringify(user));
                
                showMessage('Login berhasil! Mengarahkan ke halaman utama...', 'success', messageDiv);
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                showMessage('Email atau kata sandi salah.', 'error', messageDiv);
            }
        });
    }

    // Handler untuk Halaman Sign Up
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('fullName').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const messageDiv = document.getElementById('signupMessage');

            if (!fullName || !phone || !email || !password || !confirmPassword) {
                showMessage('Semua kolom harus diisi.', 'error', messageDiv);
                return;
            }
            if (password !== confirmPassword) {
                showMessage('Konfirmasi kata sandi tidak cocok.', 'error', messageDiv);
                return;
            }
            const users = JSON.parse(localStorage.getItem('users')) || [];

            // Cek apakah email sudah terdaftar
            if (users.some(user => user.email === email)) {
                showMessage('Email ini sudah terdaftar. Silakan gunakan email lain.', 'error', messageDiv);
                return;
            }

            // Tambahkan pengguna baru
            const newUser = { fullName, phone, email, password };
            users.push(newUser);

            // Simpan kembali ke Local
            localStorage.setItem('users', JSON.stringify(users));

            showMessage('Sign up berhasil! Anda akan diarahkan ke halaman login.', 'success', messageDiv);
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        });
    }

    function updateNavbar() {
        const navAuthLinks = document.getElementById('nav-auth-links');
        const loggedInUser = sessionStorage.getItem('loggedInUser');

        if (loggedInUser && navAuthLinks) {
            // Jika pengguna sudah login, tampilkan tombol Logout
            navAuthLinks.innerHTML = '<a href="#" id="logoutBtn" class="btn">Logout</a>';

            // Tambahkan event listener untuk tombol logout
            const logoutBtn = document.getElementById('logoutBtn');
            if(logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    sessionStorage.removeItem('loggedInUser');
                    window.location.href = 'index.html';
                });
            }

        } else if (navAuthLinks) {
            navAuthLinks.innerHTML = `
                <a href="login.html" class="btn">Login</a>
                <a href="signup.html" class="btn btn-primary">Sign Up</a>
            `;
        }
    }

    // Premi Asuransi Mobil
    const purchaseMobilForm = document.getElementById('purchaseMobilForm');
    if (purchaseMobilForm) {
        purchaseMobilForm.addEventListener('input', () => {
            const harga = parseFloat(document.getElementById('hargaMobil').value) || 0;
            const tahun = parseInt(document.getElementById('tahunMobil').value) || new Date().getFullYear();
            const resultDiv = document.getElementById('hargaPremiMobil');
            const umurMobil = new Date().getFullYear() - tahun;
            let premi = 0;

            if (umurMobil >= 0 && umurMobil <= 3) premi = 0.025 * harga;
            else if (umurMobil > 3 && umurMobil <= 5) premi = (harga < 200000000) ? 0.04 * harga : 0.03 * harga;
            else if (umurMobil > 5) premi = 0.05 * harga;
            
            resultDiv.innerHTML = `<h4>Perkiraan Premi per Tahun: <strong>Rp ${premi.toLocaleString('id-ID')}</strong></h4>`;
        });
    }

    //  Premi Asuransi Kesehatan
    const purchaseKesehatanForm = document.getElementById('purchaseKesehatanForm');
    if (purchaseKesehatanForm) {
        purchaseKesehatanForm.addEventListener('input', () => {
            const tglLahir = document.getElementById('tglLahir').value;
            const k1 = parseInt(document.getElementById('merokok').value);
            const k2 = parseInt(document.getElementById('hipertensi').value);
            const k3 = parseInt(document.getElementById('diabetes').value);
            const resultDiv = document.getElementById('hargaPremiKesehatan');
            
            if (!tglLahir) return;

            const umur = new Date().getFullYear() - new Date(tglLahir).getFullYear();
            const P = 2000000;
            let m = 0;

            if (umur <= 20) m = 0.1;
            else if (umur > 20 && umur <= 35) m = 0.2;
            else if (umur > 35 && umur <= 50) m = 0.25;
            else if (umur > 50) m = 0.4;

            const premi = P + (m * P) + (k1 * 0.5 * P) + (k2 * 0.4 * P) + (k3 * 0.5 * P);
            resultDiv.innerHTML = `<h4>Perkiraan Premi per Tahun: <strong>Rp ${premi.toLocaleString('id-ID')}</strong></h4>`;
        });
    }

    // Premi Asuransi Jiwa
    const purchaseJiwaForm = document.getElementById('purchaseJiwaForm');
    if (purchaseJiwaForm) {
        purchaseJiwaForm.addEventListener('input', () => {
            const tglLahir = document.getElementById('tglLahirJiwa').value;
            const t = parseFloat(document.getElementById('pertanggungan').value);
            const resultDiv = document.getElementById('hargaPremiJiwa');

            if (!tglLahir || !t) return;
            
            const umur = new Date().getFullYear() - new Date(tglLahir).getFullYear();
            let m = 0;

            if (umur <= 30) m = 0.002;
            else if (umur > 30 && umur <= 50) m = 0.004;
            else if (umur > 50) m = 0.01;

            const premi = m * t;
            resultDiv.innerHTML = `<h4>Premi per Bulan: <strong>Rp ${premi.toLocaleString('id-ID')}</strong></h4>`;
        });
    }
    const payBtn = document.getElementById('payBtn');
    if (payBtn) {
        payBtn.addEventListener('click', () => {
            alert('Pembayaran berhasil! Anda akan diarahkan ke histori pembelian.');
            window.location.href = 'histori.html';
        });
    }
    function showMessage(message, type, element) {
        if(element) {
            element.textContent = message;
            element.className = `message ${type}`;
        }
    }
});