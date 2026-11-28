
/* Cambiar el color del fondo */



/* SCRIPT 2: Cambiar el color del fondo */
function cambiarFondo() {
    document.body.style.backgroundColor = "#ffb3c6";
}


/* SCRIPT 3: Mostrar un mensaje sobre Sabrina */
function mostrarMensaje() {
    alert("Sabrina Carpenter: cantante, compositora y estrella pop. 🩷");
}


/* SCRIPT 4: Cambiar el título de la página */
function cambiarTitulo() {
    document.querySelector("h1").textContent =
        "¡Bienvenidos al mundo de Sabrina!";
}


/* SCRIPT 5: Mostrar la fecha actual */
function mostrarFecha() {
    alert("Hoy es: " + new Date().toLocaleDateString());
}


// 1. Datos de conexión con Supabase
const SUPABASE_URL = " https://hypxybgvxvpwfqflijty.supabase.co";
const SUPABASE_PUBLISHABLE_KEYS  = "sb_publishable_x6A2XiGzM9F2Qlk9xwBUvA_UK3HoJJz";

// 2. Crear conexión
const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEYS 
);

// 3. Obtener el formulario
const formulario = document.getElementById("loginForm");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", async function(event) {
    event.preventDefault();

    // 4. Obtener los datos escritos
    const usuario = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contrasena").value;
    const boton = formulario.querySelector('button[type="submit"]');

    boton.disabled = true;
    mensaje.textContent = "Verificando usuario...";

    try {
        // 5. Validar con Supabase
        const { error } = await supabaseClient.auth.signInWithPassword({
            email: usuario,
            password: contrasena
        });

        // 6. Mostrar resultado
        if (error) {
            mensaje.textContent = "Usuario o contraseña inválidos.";
            return;
        }

        document.getElementById("login").hidden = true;
        document.getElementById("bienvenida").hidden = false;
    } catch (error) {
        console.error("No se pudo completar el inicio de sesión.", error);
        mensaje.textContent =
            "No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.";
    } finally {
        boton.disabled = false;
    }
});
