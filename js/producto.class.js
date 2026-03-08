export class Producto {
    constructor(id, categoria, nombre, rating, reviews, precio, precioAntiguo, etiqueta, imagen, inStock, fechaAgregado) {
        this.id = id;
        this.categoria = categoria;
        this.nombre = nombre;
        this.rating = rating;
        this.reviews = reviews;
        this.precio = precio;
        this.precioAntiguo = precioAntiguo; // null si no tiene
        this.etiqueta = etiqueta; // null, "SALE"
        this.imagen = imagen || 'producto-1.jpg';
        this.inStock = inStock !== undefined ? inStock : true;
        this.fechaAgregado = fechaAgregado || new Date().getTime();
    }

    
    render() {
        const imgSrc = `images/${this.imagen}`;

        
        const badgeHtml = this.etiqueta ? `<span class="card-badge">${this.etiqueta}</span>` : '';
        const oldPriceHtml = this.precioAntiguo ? `<span class="card-old-price">€${this.precioAntiguo.toFixed(2)}</span>` : '';

        return `
            <article class="card" data-id="${this.id}">
                <div class="card-image-wrap">
                    ${badgeHtml}
                    <button class="card-favorite" aria-label="Add to wishlist"><img src="images/favorite-50.png" width="16" alt="fav"></button>
                    <img src="${imgSrc}" alt="${this.nombre}" class="card-image" loading="lazy">
                </div>
                <div class="card-content">
                    <div class="card-meta">
                        <span class="card-category">${this.categoria}</span>
                        <div class="card-rating">
                            <img src="images/star-50.png" width="12" alt="star" style="margin-right:2px">
                            <span>${this.rating}</span>
                        </div>
                    </div>
                    <h3 class="card-title">${this.nombre}</h3>
                    <p class="card-desc">balblalblalbbllbalalblalbalblablabllbalblalblbalblablblablalbllbalblablblbalbalbla.</p>
                    <div class="card-footer">
                        <div class="price-wrap">
                            <span class="card-price">€${this.precio.toFixed(2)}</span>
                            ${oldPriceHtml}
                        </div>
                        <button class="btn-add" data-id="${this.id}" aria-label="Añadir ${this.nombre} al carrito">
                           <img src="images/add-shopping-cart.png" width="20" style="mix-blend-mode: multiply;" alt="carrito">
                        </button>
                    </div>
                </div>
            </article>
        `;
    }
}
