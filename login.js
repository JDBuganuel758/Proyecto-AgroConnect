document.addEventListener('DOMContentLoaded', () => {
    
    // ===========================================
    // 1. Lógica de Inicialización (Lectura de URL)
    // ===========================================
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');

    // Valores por defecto: Productor y Login
    let initialRol = 'productor'; 
    let initialTab = 'login';      

    // Verifica el parámetro de la URL para inicializar el formulario correcto
    if (action === 'register_proveedor') {
        initialRol = 'proveedor';
        initialTab = 'register';
    } else if (action === 'register_productor') {
        initialRol = 'productor';
        initialTab = 'register';
    }


    // ===========================================
    // 2. Lógica de Login y Registro (Pestañas y Roles)
    // ===========================================
    const rolButtons = document.querySelectorAll('.btn-rol');
    const tabButtons = document.querySelectorAll('.btn-tab');
    const allForms = document.querySelectorAll('.login-form');

    /**
     * Muestra el formulario correcto según el rol y la pestaña activa.
     */
    const mostrarFormulario = (rol, tab) => {
        allForms.forEach(form => {
            const formRol = form.getAttribute('data-rol');
            const formTab = form.getAttribute('data-tab');

            if (formRol === rol && formTab === tab) {
                form.classList.add('active');
            } else {
                form.classList.remove('active');
            }
        });
    };

    /**
     * Actualiza la clase 'active' en los botones de la interfaz (Visual).
     */
    const updateInterface = (rol, tab) => {
        rolButtons.forEach(b => {
            b.classList.remove('active');
            if (b.getAttribute('data-rol') === rol) {
                b.classList.add('active');
            }
        });
        tabButtons.forEach(b => {
            b.classList.remove('active');
            if (b.getAttribute('data-tab') === tab) {
                b.classList.add('active');
            }
        });
    }

    rolButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const nuevoRol = btn.getAttribute('data-rol');
            const activeTab = document.querySelector('.btn-tab.active').getAttribute('data-tab');
            updateInterface(nuevoRol, activeTab);
            mostrarFormulario(nuevoRol, activeTab);
        });
    });

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const nuevaTab = btn.getAttribute('data-tab');
            const activeRol = document.querySelector('.btn-rol.active').getAttribute('data-rol');
            updateInterface(activeRol, nuevaTab);
            mostrarFormulario(activeRol, nuevaTab);
        });
    });

    // Inicialización al cargar la página
    updateInterface(initialRol, initialTab);
    mostrarFormulario(initialRol, initialTab);


    // ===========================================
    // 4. LÓGICA DE ENVÍO (Redirección adaptada)
    // ===========================================
    allForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); 
            
            const formRol = form.getAttribute('data-rol');
            const formTab = form.getAttribute('data-tab');
            
            console.log(`Simulando envío de ${formTab} para ${formRol} en AgroConnect...`);

            if (formRol === 'proveedor') {
                // Los proveedores son redirigidos a la suscripción del plan
                console.log("Acceso de proveedor exitoso. Redirigiendo a pasarela de pago.");
                window.location.href = 'pago_plan_pro.html';

            } else {
                // Los productores son redirigidos al Mercado Agro
                console.log("Acceso de productor exitoso. Redirigiendo a Mercado.html");
                window.location.href = 'Mercado.html'; 
            }
        });
    });
});