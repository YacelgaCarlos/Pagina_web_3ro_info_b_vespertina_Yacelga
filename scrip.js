// Animación suave de elevación para las tarjetas de la página principal
document.querySelectorAll('.card').forEach(card => {
    const img = card.querySelector('img');

    card.addEventListener('mouseover', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.transition = '0.3s';
        if (img) {
            img.classList.add('zoom');
        }
    });

    card.addEventListener('mouseout', () => {
        card.style.transform = 'translateY(0)';
        if (img) {
            img.classList.remove('zoom');
        }
    });
});

// ==========================================
// CONTROL DE NAVEGACIÓN ENTRE APARTADOS
// ==========================================

const mainView = document.getElementById('main-view');
const viewFlavorDetail = document.getElementById('view-flavor-detail');
const viewFullMenu = document.getElementById('view-full-menu');
const viewMoreInfo = document.getElementById('view-more-info');
const viewHistory = document.getElementById('view-history');

// Función auxiliar para ocultar todas las vistas
function ocultarTodo() {
    if (mainView) mainView.style.display = 'none';
    if (viewFlavorDetail) viewFlavorDetail.style.display = 'none';
    if (viewFullMenu) viewFullMenu.style.display = 'none';
    if (viewMoreInfo) viewMoreInfo.style.display = 'none';
    if (viewHistory) viewHistory.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 1. Mostrar apartado al hacer clic en un sabor especial
function verApartadoSabor(titulo, descripcion, imagenSrc) {
    ocultarTodo();
    document.getElementById('detail-title').textContent = titulo;
    document.getElementById('detail-desc').textContent = descripcion;
    document.getElementById('detail-img').src = imagenSrc;
    if (viewFlavorDetail) viewFlavorDetail.style.display = 'block';
}

// 2. Mostrar apartado de menú completo
function verApartadoMenuCompleto() {
    ocultarTodo();
    if (viewFullMenu) viewFullMenu.style.display = 'block';
}

// 3. Mostrar apartado de "Ver más"
function verApartadoVerMas() {
    ocultarTodo();
    if (viewMoreInfo) viewMoreInfo.style.display = 'block';
}

// 4. Mostrar apartado de "Nuestra Historia"
function verApartadoHistoria() {
    ocultarTodo();
    if (viewHistory) viewHistory.style.display = 'block';
}

// 5. Volver a la página principal
function volverAlInicio() {
    ocultarTodo();
    if (mainView) mainView.style.display = 'block';
}