/* ==================================
   DIGI ESCROW KAMILA
   SISTEM PENYIMPANAN DATA
================================== */

const STORAGE_KEY = "digiEscrowKamila";
const SESSION_KEY = "digiEscrowSession";

/* DATA AWAL */

const initialData = {
    users: [
    // account admin
    {
        id: "USR001",
        name: "Admin Digi Escrow",
        email: "admin@gmail.com",
        password: "123456",
        role: "admin"
    },

    // account client
    {
        id: "USR002",
        name: "Client 1",
        email: "client1@gmail.com",
        password: "123456",
        role: "client"
    },
    {
        id: "USR003",
        name: "Client 2",
        email: "client2@gmail.com",
        password: "123456",
        role: "client"
    },
    {
        id: "USR004",
        name: "Client 3",
        email: "client3@gmail.com",
        password: "123456",
        role: "client"
    },

    // account mandor
    {
        id: "USR005",
        name: "Budi",
        email: "budi@gmail.com",
        password: "123456",
        role: "worker",
        isMandor: true
    },
    {
        id: "USR006",
        name: "Andi",
        email: "andi@gmail.com",
        password: "123456",
        role: "worker",
        isMandor: true
    },

    // account tukang
    {
        id: "USR007",
        name: "Rudi",
        email: "rudi@gmail.com",
        password: "123456",
        role: "worker",
        isMandor: false
    },
    {
        id: "USR008",
        name: "Deni",
        email: "deni@gmail.com",
        password: "123456",
        role: "worker",
        isMandor: false
    },
    {
        id: "USR009",
        name: "Fajar",
        email: "fajar@gmail.com",
        password: "123456",
        role: "worker",
        isMandor: false
    },
    {
        id: "USR010",
        name: "Agus",
        email: "agus@gmail.com",
        password: "123456",
        role: "worker",
        isMandor: false
    },
    {
        id: "USR011",
        name: "Doni",
        email: "doni@gmail.com",
        password: "123456",
        role: "worker",
        isMandor: false
    }
    ],

    projects: [],
    consultations: [],
    surveys: [],
    rabs: [],
    teams: [],
    teamMembers: [],
    milestones: [],
    progressReports: [],
    approvals: [],
    commissions: [],
    withdrawals: [],
    transactions: [],
    milestoneDisbursements: []
};


/* ==================================
   MEMBUAT DATA AWAL
================================== */

function initializeData() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(initialData)
        );
        return;
    }

    const data = JSON.parse(savedData);

    if (!data.users) {
        data.users = [];
    }

    // Menyiapkan penyimpanan pencairan milestone
    if (!data.milestoneDisbursements) {
    data.milestoneDisbursements = [];
    }

    // Menyiapkan penyimpanan pencairan milestone
    if (!data.milestoneDisbursements) {
    data.milestoneDisbursements = [];
    }

    // Tambahkan akun baru tanpa menghapus data lama
    initialData.users.forEach(function(newUser) {
        const alreadyExists = data.users.some(function(user) {
            return user.email.toLowerCase() ===
                   newUser.email.toLowerCase();
        });

        if (!alreadyExists) {
            data.users.push(newUser);
        }
    });

    saveData(data);
}


/* ==================================
   MEMBACA DAN MENYIMPAN DATA
================================== */

function getData() {
    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : initialData;
}

function saveData(data) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
    );
}


/* ==================================
   MEMBUAT ID OTOMATIS
================================== */

function createId(prefix) {
    return prefix + Date.now() + Math.floor(Math.random() * 1000);
}


/* ==================================
   FORMAT RUPIAH
================================== */

function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(amount || 0);
}


/* ==================================
   LOGIN
================================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value
            .trim()
            .toLowerCase();

        const password = document.getElementById("password").value;

        const message = document.getElementById("loginMessage");

        const data = getData();

        const user = data.users.find(function(account) {
            return account.email.toLowerCase() === email &&
                   account.password === password;
        });

        if (!user) {
            message.textContent = "Email atau password salah.";
            return;
        }

        localStorage.setItem(
            SESSION_KEY,
            JSON.stringify({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                isMandor: user.isMandor || false
            })
        );

        if (user.role === "client") {
            window.location.href = "client.html";
        } else if (user.role === "admin") {
            window.location.href = "admin.html";
        } else if (user.role === "worker") {
            window.location.href = "tukang.html";
        }
    });
}


/* ==================================
   MENGAMBIL AKUN YANG SEDANG LOGIN
================================== */

function getCurrentUser() {
    const session = localStorage.getItem(SESSION_KEY);

    return session ? JSON.parse(session) : null;
}


/* ==================================
   CEK LOGIN DAN HAK AKSES
================================== */

function requireLogin(requiredRole = null) {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = "index.html";
        return null;
    }

    if (requiredRole && user.role !== requiredRole) {
        alert("Kamu tidak memiliki akses ke halaman ini.");
        window.location.href = getDashboard(user.role);
        return null;
    }

    return user;
}

function getDashboard(role) {
    if (role === "client") return "client.html";
    if (role === "admin") return "admin.html";
    return "tukang.html";
}


/* ==================================
   LOGOUT
================================== */

function logout() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "index.html";
}


/* ==================================
   MENAMPILKAN NAMA PENGGUNA
================================== */

function showUserName(elementId = "userName") {
    const user = getCurrentUser();
    const element = document.getElementById(elementId);

    if (user && element) {
        element.textContent = user.name;
    }
}


/* JALANKAN DATA AWAL */

initializeData();

/* ==================================
   FITUR LIHAT / SEMBUNYIKAN PASSWORD
================================== */

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (passwordInput && togglePassword) {
    togglePassword.addEventListener("click", function() {
        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";

        togglePassword.innerHTML = isHidden
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"
                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 3l18 18"/>
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                <path d="M9.9 5.2A11 11 0 0 1 12 5c6.4 0 10 7 10 7a15 15 0 0 1-4 4.8"/>
                <path d="M6.6 6.6C3.6 8.5 2 12 2 12s3.6 7 10 7a10 10 0 0 0 3-.5"/>
               </svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"
                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/>
                <circle cx="12" cy="12" r="3"/>
               </svg>`;

        togglePassword.setAttribute(
            "aria-label",
            isHidden ? "Sembunyikan password" : "Lihat password"
        );
    });
}
