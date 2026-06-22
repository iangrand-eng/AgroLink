function registrar() {
    // Capturamos los elementos de entrada del formulario
    const inputs = document.querySelectorAll('.grupo-input input');
    const nombre = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const password = inputs[2].value.trim();
    
    // Capturamos el rol seleccionado en el menú desplegable
    const tipoUsuario = document.getElementById('tipo-usuario').value;

    // 1. Validar que los campos no estén vacíos y que hayan elegido un rol
    if (nombre === "" || email === "" || password === "" || tipoUsuario === "") {
        alert("🚨 Por favor, complete todos los campos del formulario y seleccione su rol operativo.");
        return; // Detiene la ejecución
    }

    // 2. Validar estructura básica de correo electrónico
    if (!email.includes('@') || !email.includes('.')) {
        alert("🚨 Ingrese un correo electrónico válido (ejemplo: usuario@dominio.com).");
        return; // Detiene la ejecución
    }

    // 3. Simulación de éxito según el rol seleccionado
    alert(`🟢 Registro de cuenta operativa exitoso como: ${tipoUsuario.toUpperCase()}`);
    
    // 4. Redirección inteligente (CORREGIDA)
    if (tipoUsuario === 'productor') {
        window.location.href = 'subir-catalogo.html'; // Al panel de carga del agricultor
    } else {
        window.location.href = 'productos.html'; // 👈 ¡Cambiado aquí para que apunte a tu archivo real!
    }
}

// ====== NUEVA FUNCIÓN AGREGADA PARA RESOLVER EL ERROR DE AUTENTICACIÓN ======
function login() {
    // Capturamos los campos de entrada del formulario de login
    const inputs = document.querySelectorAll('.grupo-input input');
    const email = inputs[0].value.trim();
    const password = inputs[1].value.trim();

    // 1. Validar que no envíe campos vacíos
    if (email === "" || password === "") {
        alert("🚨 Por favor, ingrese sus credenciales operativas completas.");
        return;
    }

    // 2. Simulación de autenticación exitosa en la red
    alert("🟢 Autenticación exitosa. Accediendo al Mercado Disponible de AgroLink...");
    
    // 3. Redirección automática al catálogo global de productos
    window.location.href = 'productos.html'; 
}

// ============================================================================
// ====== LÓGICA DE CONTROL INTERACTIVO PARA EL CARRUSEL DE PRODUCTOS =========
// ============================================================================
function moveAgroGallery(button, direction) {
    // Detectamos el contenedor específico de la tarjeta que presionó el usuario
    const galleryContainer = button.parentElement;
    const images = galleryContainer.querySelectorAll('.gallery-img');
    
    if (images.length === 0) return; 

    let currentIndex = -1;
    
    // Buscamos cuál es la imagen que se está mostrando actualmente
    for (let i = 0; i < images.length; i++) {
        if (window.getComputedStyle(images[i]).display === 'block') {
            currentIndex = i;
            break;
        }
    }
    
    // Si la inicialización falla por CSS, forzamos la visualización de la primera
    if (currentIndex === -1) {
        images[0].style.display = 'block';
        return;
    }
    
    // Ocultamos la imagen actual
    images[currentIndex].style.display = 'none';
    
    // Calculamos el siguiente índice permitiendo un bucle circular infinito (0, 1, 2)
    let nextIndex = currentIndex + direction;
    if (nextIndex >= images.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = images.length - 1;
    
    // Mostramos la nueva imagen correspondiente en el bloque
    images[nextIndex].style.display = 'block';
}

// Función para abrir el modal con la imagen seleccionada en grande
function ampliarAgroImagen(src) {
    const modal = document.getElementById('agroModal');
    const imgAmpliada = document.getElementById('imgModalAmpliada');
    
    if (modal && imgAmpliada) {
        imgAmpliada.src = src;
        modal.style.display = 'flex'; // Muestra el modal centrado
    }
}

// Función para cerrar el modal al hacer clic en cualquier parte oscura
function cerrarAgroModal() {
    const modal = document.getElementById('agroModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Vincula automáticamente el clic a TODAS las imágenes de los bloques
document.addEventListener("DOMContentLoaded", function() {
    const imagenesGaleria = document.querySelectorAll('.gallery-img');
    imagenesGaleria.forEach(img => {
        img.style.cursor = 'zoom-in'; // Agrega la lupa de aumento al pasar el mouse
        img.addEventListener('click', function() {
            ampliarAgroImagen(this.src);
        });
    });
});
