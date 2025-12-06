
function displayProducts(list) {
    const container = document.getElementById("productsContainer");
    container.innerHTML = "";

    list.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toLocaleString()} FCFA</p>
                <button onclick="addToCart(${product.id})">Ajouter au panier</button>
            </div>
        `;
    });
}



function filterProducts(category) {
    if (category === "tous") {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}



function searchProducts(keyword) {
    const result = products.filter(p =>
        p.name.toLowerCase().includes(keyword.toLowerCase())
    );
    displayProducts(result);
}



let cart = [];

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);

    document.getElementById("cartCount").textContent = cart.length;
    updateCart();
}


function toggleCart() {
    const modal = document.getElementById("cartModal");
    modal.style.display = (modal.style.display === "block") ? "none" : "block";
}

function updateCart() {
    let total = 0;
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(item => {
        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <p>${item.name}</p>
                <p>${item.price.toLocaleString()} FCFA</p>
            </div>
        `;
    });

    document.getElementById("totalPrice").textContent = total.toLocaleString() + " FCFA";
}

function checkout() {
    alert("Votre commande est en cours de traitement…");
}



window.onload = () => displayProducts(products);


