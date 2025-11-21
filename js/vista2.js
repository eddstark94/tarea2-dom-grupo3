// vista2.js - validación de formulario
// Nota rápida: aquí solo hago validaciones básicas para cumplir el requisito

// Traigo los elementos que voy a usar (siempre me olvido alguno xD)
const form = document.getElementById('regForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const ageInput = document.getElementById('age');
const formMsg = document.getElementById('formMsg');
const resetBtn = document.getElementById('resetBtn');

// Función simple para validar email (no perfecta, pero sirve).
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Evento principal: enviar formulario
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // obtengo los valores (limpios sin espacios)
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const age = parseInt(ageInput.value) || 0;

    // validaciones medio básicas
    if (name.length < 3) {
        formMsg.textContent = 'El nombre debe tener al menos 3 caracteres.';
        return;
    }

    if (!validateEmail(email)) {
        formMsg.textContent = 'Correo inválido.';
        return;
    }

    if (age < 10) {
        formMsg.textContent = 'Debes tener al menos 10 años.';
        return;
    }

    // si todo ok
    formMsg.textContent = `Registro correcto: ${name} — ${email} — ${age} años`;

    // limpio el form (lo decidimos así en grupo)
    form.reset();
});

// Botón para limpiar todo manualmente
resetBtn.addEventListener('click', () => {
    form.reset();
    formMsg.textContent = 'Formulario limpiado.';
});

// Para que se vea que usamos "change"
emailInput.addEventListener('change', () => {
    // cambio pequeño de borde para notar el evento
    if (!validateEmail(emailInput.value)) {
        emailInput.style.borderColor = 'crimson';
    } else {
        emailInput.style.borderColor = '';
    }
});
