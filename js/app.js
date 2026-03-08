import { Producto } from "./producto.class.js";

function inicio() {
    renderizarCatalogo();
    configurarEventosPrincipales();
    configurarEventosFiltros();
}

const catalogo = [
    new Producto(
        1,
        "SONIDO",
        "SonicPro 900 Wireless",
        4.8,
        120,
        299.00,
        null,
        null,
        "producto-1.jpg",
        true,
        new Date('2003-01-15').getTime()
    ),
    new Producto(2,"TELEVISORES","LG SMART TV",2,85,1490.00,1990.00,"Oferta","producto-1.jpg",true,new Date('2003-05-20').getTime()),
    new Producto(3,"LAPTOPS","Laptop Gamer X",4.5,200,1200.00,null,null,"producto-1.jpg",true,new Date('2003-03-10').getTime()),
    new Producto(4,"SONIDO","Bose SoundLink",4.7,150,199.00,null,null,"producto-1.jpg",true,new Date('2003-02-05').getTime()),
    new Producto(5,"CONSOLAS","PlayStation 5",4.9,300,499.00,null,null,"producto-1.jpg",true,new Date('2003-04-01').getTime()),
    new Producto(6,"ACCESORIOS","Mouse Inalámbrico",4.3,80,25.00,null,null,"producto-1.jpg",true,new Date('2003-06-01').getTime()),
    new Producto(7,"SONIDO","Sony WH-1000XM4",4.8,250,350.00,null,null,"producto-1.jpg",true,new Date('2003-01-25').getTime()),
    new Producto(8,"TELEVISORES","Samsung QLED TV",4.6,180,1200.00,null,null,"producto-1.jpg",true,new Date('2003-02-15').getTime())
];

// Estado de los filtros
const filterState = {
    categories: [],
    maxPrice: 2000,
    minRating: 0,
    inStockOnly: false,
    sortBy: 'newest',
    searchQuery: ''
};

let carrito = [];
const DOM = {
    productosGrid: document.getElementById('productos'),
    cartToggleBtn: document.getElementById('cart-toggle'),
    closeCartBtn: document.getElementById('close-cart'),
    cartSidebar: document.getElementById('carrito-sidebar'),
    cartOverlay: document.getElementById('cart-overlay'),
    cartItemsContainer: document.getElementById('cart-items'),
    cartCount: document.getElementById('cart-count'),
    cartTotal: document.getElementById('cart-total'),
    btnEmptyCart: document.getElementById('btn-empty-cart'),
    showingCount: document.getElementById('showing-count'),
    totalCount: document.getElementById('total-count'),
    // Nodos de filtros
    filterCategoriesContainer: document.getElementById('filter-categories'),
    priceRange: document.getElementById('price-range'),
    priceLabelMax: document.getElementById('price-label-max'),
    ratingRadios: document.getElementsByName('rating'),
    stockFilter: document.getElementById('stock-filter'),
    sortSelect: document.getElementById('sort-select'),
    searchInput: document.getElementById('search-input'),
    btnSearch: document.getElementById('btn-search')
};

function renderizarCatalogo() {
        // 1. Aplicar filtros
    let productosFiltrados = catalogo.filter(producto => {
        // Filtrar por categoría (si el array no está vacío, debe incluir la categoría)
        const matchCategory = filterState.categories.length === 0 || filterState.categories.includes(producto.categoria);

        // Filtrar por precio
        const matchPrice = producto.precio <= filterState.maxPrice;

        // Filtrar por rating
        const matchRating = producto.rating >= filterState.minRating;

        // Filtrar por stock
        const matchStock = filterState.inStockOnly ? producto.inStock : true;

        // Filtrar por búsqueda de texto (Título o Categoría)
        const query = filterState.searchQuery.toLowerCase().trim();
        const matchSearch = query === '' ||
            producto.nombre.toLowerCase().includes(query) ||
            producto.categoria.toLowerCase().includes(query);

        return matchCategory && matchPrice && matchRating && matchStock && matchSearch;
    });

    // 2. Ordenar
    productosFiltrados.sort((a, b) => {
        switch (filterState.sortBy) {
            case 'price-asc':
                return a.precio - b.precio;
            case 'price-desc':
                return b.precio - a.precio;
            case 'oldest':
                return a.fechaAgregado - b.fechaAgregado;
            case 'newest':
            default:
                return b.fechaAgregado - a.fechaAgregado;
        }
    });

    // 3. Renderizar vista final
    let htmlContent = '';
    productosFiltrados.forEach(producto => {
        htmlContent += producto.render();
    });

    //no hay productos
    if (productosFiltrados.length === 0) {
        htmlContent = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">
            
            <h3>No se encontraron productos</h3>
            <p>Intenta ajustar tus filtros para encontrar lo que estás buscando.</p>
        </div>`;
    }

    DOM.productosGrid.innerHTML = htmlContent;

    // Actualizar contadores
    DOM.showingCount.textContent = productosFiltrados.length;
    DOM.totalCount.textContent = catalogo.length;
}

// Lógicas de Filtros interactivos
function configurarEventosFiltros() {
    // 1. Categorías
    DOM.filterCategoriesContainer.addEventListener('change', (e) => {
        if (e.target.tagName === 'INPUT' && e.target.type === 'checkbox') {
            const checkboxes = DOM.filterCategoriesContainer.querySelectorAll('input:checked');
            filterState.categories = Array.from(checkboxes).map(cb => cb.value);
            renderizarCatalogo();
        }
    });

    // 2. Precio Rango
    DOM.priceRange.addEventListener('input', (e) => {
        DOM.priceLabelMax.textContent = `€${parseInt(e.target.value).toLocaleString()}`;
    });

    DOM.priceRange.addEventListener('change', (e) => {
        filterState.maxPrice = parseInt(e.target.value);
        renderizarCatalogo();
    });

    // 3. Estrellas / Rating
    DOM.ratingRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            filterState.minRating = parseFloat(e.target.value);
            renderizarCatalogo();
        });
    });

    // 4. In Stock Only (Switch)
    DOM.stockFilter.addEventListener('change', (e) => {
        filterState.inStockOnly = e.target.checked;
        renderizarCatalogo();
    });

    // 5. Order by
    DOM.sortSelect.addEventListener('change', (e) => {
        filterState.sortBy = e.target.value;
        renderizarCatalogo();
    });

    // 6. Barra de búsqueda (buscar por título o categoría)
    const handleSearch = () => {
        filterState.searchQuery = DOM.searchInput.value;
        renderizarCatalogo();
    };

    // Escuchar presionar "Enter" en el input
    DOM.searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Escuchar click en el icono de la lupa
    DOM.btnSearch.addEventListener('click', handleSearch);
}

// Lógica del Carrito y Delegación
function configurarEventosPrincipales() {
    // Abrir / Cerrar Carrito UI
    DOM.cartToggleBtn.addEventListener('click', toggleCart);
    DOM.closeCartBtn.addEventListener('click', toggleCart);
    DOM.cartOverlay.addEventListener('click', toggleCart);

    // Delegación de eventos para "Añadir al carrito" en la sección de productos
    DOM.productosGrid.addEventListener('click', (e) => {
        
        const btnAdd = e.target.closest('.btn-add');
        if (btnAdd) {
            const productId = parseInt(btnAdd.dataset.id);
            agregarAlCarrito(productId);
            mostrarToastFeedback();
        }

        
        const btnFav = e.target.closest('.card-favorite');
        if (btnFav) {
            btnFav.style.color = btnFav.style.color === 'rgb(239, 68, 68)' ? 'var(--text-tertiary)' : '#ef4444';
        }
    });

    // Delegación de eventos dentro del carrito
    DOM.cartItemsContainer.addEventListener('click', (e) => {
        const btnRemove = e.target.closest('.remove-item');
        if (btnRemove) {
            const id = parseInt(btnRemove.dataset.id);
            eliminarDelCarrito(id);
            return;
        }

        const btnIncrement = e.target.closest('.btn-inc');
        if (btnIncrement) {
            const id = parseInt(btnIncrement.dataset.id);
            cambiarCantidad(id, 1);
            return;
        }

        const btnDecrement = e.target.closest('.btn-dec');
        if (btnDecrement) {
            const id = parseInt(btnDecrement.dataset.id);
            cambiarCantidad(id, -1);
            return;
        }
    });

    // Vaciar todo el carrito
    DOM.btnEmptyCart.addEventListener('click', vaciarCarrito);
}
function toggleCart() {
    DOM.cartSidebar.classList.toggle('open');
    DOM.cartOverlay.classList.toggle('active');
}

// Añadir un artículo al carrito
function agregarAlCarrito(productoId) {
    const productoBase = catalogo.find(p => p.id === productoId);
    if (!productoBase) return;

    const indexEnCarrito = carrito.findIndex(item => item.producto.id === productoId);

    if (indexEnCarrito !== -1) {
        carrito[indexEnCarrito].cantidad++;
    } else {
        carrito.push({
            producto: productoBase,
            cantidad: 1
        });
    }

    actualizarUICarrito();
}

// Cambiar la cantidad de un item existente
function cambiarCantidad(productoId, cambio) {
    const index = carrito.findIndex(item => item.producto.id === productoId);
    if (index !== -1) {
        carrito[index].cantidad += cambio;
        if (carrito[index].cantidad <= 0) {
            carrito.splice(index, 1);
        }
    }
    actualizarUICarrito();
}

// Eliminar un artículo completamente
function eliminarDelCarrito(productoId) {
    carrito = carrito.filter(item => item.producto.id !== productoId);
    actualizarUICarrito();
}

// Vaciar carrito
function vaciarCarrito() {
    carrito = [];
    actualizarUICarrito();
}

// Modificar DOM para reflejar el estado actual del carrito
function actualizarUICarrito() {
    renderizarItemsCarrito();
    actualizarTotales();
}


// Dibujar lista de items en el sidebar del carrito
function renderizarItemsCarrito() {
    if (carrito.length === 0) {
        DOM.cartItemsContainer.innerHTML = `
            <div class="empty-cart-msg">
                <p>Tu carrito está vacío</p>
                <button class="btn btn-outline" style="margin-top: 1rem;" onclick="document.getElementById('cart-toggle').click()">Explorar articulos</button>
            </div>`;
        return;
    }

    let html = '';
    carrito.forEach(item => {
        const { producto, cantidad } = item;
        const totalPorItem = (producto.precio * cantidad).toFixed(2);

        const imgSrc = `images/${producto.imagen}`;

        html += `
            <div class="cart-item">
                <img src="${imgSrc}" alt="${producto.nombre}" class="item-img">
                <div class="item-details">
                    <h4 class="item-title">${producto.nombre}</h4>
                    <p class="item-price">€${producto.precio.toFixed(2)}</p>
                    <div class="item-quantity">
                        <button class="qty-btn btn-dec" data-id="${producto.id}" aria-label="Decrease quantity">-</button>
                        <span class="qty-display">${cantidad}</span>
                        <button class="qty-btn btn-inc" data-id="${producto.id}" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <div style="text-align: right; display:flex; flex-direction:column; justify-content:space-between; align-items:flex-end; height: 100%;">
                    <button class="remove-item" data-id="${producto.id}" title="Remove item" aria-label="Eliminar ${producto.nombre} del carrito">
                        <img src="images/remove-50.png" alt="Remove" width="20" height="20">
                    </button>
                    <span style="font-weight:700; font-size:0.95rem; margin-top:15px; color: var(--text-primary);">€${totalPorItem}</span>
                </div>
            </div>
        `;
    });

    DOM.cartItemsContainer.innerHTML = html;
}


// Recalcular contador y total
function actualizarTotales() {
    let cantTotal = 0;
    let precioTotal = 0;

    carrito.forEach(item => {
        cantTotal += item.cantidad;
        precioTotal += (item.producto.precio * item.cantidad);
    });

    DOM.cartCount.textContent = cantTotal;
    DOM.cartTotal.textContent = `€${precioTotal.toFixed(2)}`;

    // Pequeño efecto en el badge
    DOM.cartCount.style.transform = 'scale(1.2)';
    setTimeout(() => {
        DOM.cartCount.style.transform = 'scale(1)';
    }, 150);
}

// Feedback visual simple con un Toast
function mostrarToastFeedback() {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span class="toast-icon">
            <img src="images/correct-30.png" alt="Correct" width="20" height="20">
        </span>
        <span>Item added to your cart</span>
    `;

    document.body.appendChild(toast);

    // Trigger animación
    setTimeout(() => toast.classList.add('show'), 50);

    // Ocultar al rato
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

document.addEventListener('DOMContentLoaded', inicio);