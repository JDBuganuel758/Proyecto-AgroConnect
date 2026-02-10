document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener todos los botones de categoría y todas las tarjetas de recurso
    const categoriaBtns = document.querySelectorAll('.btn-categoria');
    const recursosCards = document.querySelectorAll('.recurso-card');

    // Mapear los botones a sus categorías correspondientes (deben coincidir con data-category en el HTML)
    const categoriaMap = {
        'Todo': 'all',
        'Agricultura de Precisión': 'tecnologia',
        'Sostenibilidad': 'sostenibilidad',
        'Gestión de Riego': 'riego',
        'Nuevas Tecnologías': 'tecnologia' // Ambas pueden apuntar al mismo filtro si lo prefieres
    };

    /**
     * Función principal para filtrar los recursos.
     * @param {string} filtro - La categoría a mostrar.
     */
    function filtrarRecursos(filtro) {
        recursosCards.forEach(card => {
            const categoriaCard = card.getAttribute('data-category');

            // Mostrar si el filtro es 'all' o si la categoría de la tarjeta coincide con el filtro
            if (filtro === 'all' || categoriaCard === filtro) {
                card.style.display = 'block'; 
                // Añadimos una pequeña animación de entrada si tienes el CSS preparado
                card.style.opacity = '1';
            } else {
                card.style.display = 'none'; 
            }
        });
    }

    // 2. Añadir Event Listener a cada botón de categoría
    categoriaBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); 

            // 3. Obtener el texto del botón y buscar el filtro clave en nuestro nuevo mapa
            const nombreCategoria = btn.textContent.trim();
            const filtro = categoriaMap[nombreCategoria] || 'all';

            // 4. Actualizar la clase 'active' para el estilo visual (cambio de verdes/azules)
            categoriaBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // 5. Aplicar el filtrado con los nuevos temas agropecuarios
            filtrarRecursos(filtro);
        });
    });

    // Ejecución inicial para mostrar todo al cargar
    filtrarRecursos('all'); 
});