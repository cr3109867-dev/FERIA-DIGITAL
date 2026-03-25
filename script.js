import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.11/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/9.6.11/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBpNVOLzoGR1z0cTmBwWqCGNuRc1sXJjXc",
    authDomain: "feria-digital-a2b40.firebaseapp.com",
    projectId: "feria-digital-a2b40",
    storageBucket: "feria-digital-a2b40.appspot.com",
    messagingSenderId: "1071145458120",
    appId: "1:1071145458120:web:43947b88c22a664f6f08fd",
    measurementId: "G-L06JV8GKLE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// -------------------- Registro --------------------
document.getElementById("registerForm").addEventListener("submit", async(e) => {
    e.preventDefault();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        console.log("Registro exitoso:", userCredential.user);
        alert("Usuario registrado: " + userCredential.user.email);
    } catch (error) {
        console.error("Error en registro:", error);
        alert("Error en registro: " + error.message);
    }
});

// -------------------- Login --------------------
document.getElementById("loginForm").addEventListener("submit", async(e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log("Login exitoso:", userCredential.user);
        alert("Inicio de sesión exitoso: " + userCredential.user.email);
    } catch (error) {
        console.error("Error en login:", error);
        alert("Error en login: " + error.message);
    }
});

// -------------------- Logout --------------------
document.getElementById("logoutBtn").addEventListener("click", async() => {
    try {
        await signOut(auth);
        console.log("Logout exitoso");
        alert("Sesión cerrada");
    } catch (error) {
        console.error("Error en logout:", error);
        alert("Error al cerrar sesión: " + error.message);
    }
});

// -------------------- Estado de sesión --------------------
onAuthStateChanged(auth, (user) => {
    if (user) {
        document.getElementById("auth").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
        document.getElementById("logoutBtn").style.display = "inline-block";

        const nombreUsuario = user.email.split("@")[0];
        const nombreCapitalizado = nombreUsuario.charAt(0).toUpperCase() + nombreUsuario.slice(1);
        document.getElementById("welcomeMessage").innerText = `👋 Hola ${nombreCapitalizado}, bienvenido a la Feria Digital`;
        document.getElementById("userStatus").innerText = "Sesión activa";
    } else {
        document.getElementById("auth").style.display = "block";
        document.getElementById("mainContent").style.display = "none";
        document.getElementById("logoutBtn").style.display = "none";
        document.getElementById("welcomeMessage").innerText = "";
        document.getElementById("userStatus").innerText = "No has iniciado sesión";
    }
});