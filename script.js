
const products = [
    {
        id: 1,
        brand: "Rolex",
        name: "Submariner Gold",
        price: 185000000,
        image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700"
    },
    {
        id: 2,
        brand: "Omega",
        name: "Seamaster Luxury",
        price: 95000000,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700"
    },
    {
        id: 3,
        brand: "Patek Philippe",
        name: "Classic Nautilus",
        price: 320000000,
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700"
    },
    {
        id: 4,
        brand: "Audemars Piguet",
        name: "Royal Oak Black",
        price: 275000000,
        image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=700"
    },
    {
        id: 5,
        brand: "Rolex",
        name: "Datejust Silver",
        price: 145000000,
        image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=700"
    },
    {
        id: 6,
        brand: "Omega",
        name: "Speedmaster Pro",
        price: 85000000,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700"
    },
    {
        id: 7,
        brand: "Patek Philippe",
        name: "Grand Complications",
        price: 450000000,
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700"
    },
    {
        id: 8,
        brand: "Audemars Piguet",
        name: "Royal Oak Gold",
        price: 350000000,
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=700"
    }
];

let cart = [];

const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
};

function displayProducts(items) {
    const container = document.getElementById("product-list");

    if (items.length === 0) {
        container.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }

    container.innerHTML = items.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.brand} ${product.name}">
            <div class="product-info">
                <p class="brand">${product.brand.toUpperCase()}</p>
                <h3>${product.name}</h3>
                <p class="price">${formatRupiah(product.price)}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    ADD TO BAG +
                </button>
            </div>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
    alert(product.name + " berhasil ditambahkan ke keranjang!");
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-count").textContent = count;

    const container = document.getElementById("cart-items");

    container.innerHTML = cart.length
        ? cart.map(item => `
            <div class="cart-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>${formatRupiah(item.price * item.quantity)}</span>
                <button onclick="removeItem(${item.id})">✕</button>
            </div>
        `).join("")
        : "<p>Keranjang masih kosong.</p>";

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-total").textContent =
        "Total: " + formatRupiah(total);
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function showCart() {
    document.getElementById("cart-modal").style.display = "flex";
    updateCart();
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function checkout() {
    if (cart.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    const phone = "6281234567890";

    let message = "Halo ROYAL TIME, saya ingin memesan:\n\n";

    cart.forEach(item => {
        message += `${item.name} x ${item.quantity}\n`;
        message += `${formatRupiah(item.price * item.quantity)}\n\n`;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    message += "TOTAL: " + formatRupiah(total);
    message += "\n\nMohon informasi pemesanannya.";

    window.open(
        "https://wa.me/" + phone + "?text=" + encodeURIComponent(message),
        "_blank"
    );
}

function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

function filterProducts() {
    const keyword = document.getElementById("search").value.toLowerCase();
    const brand = document.getElementById("brand-filter").value;

    const filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.brand.toLowerCase().includes(keyword);

        const matchesBrand =
            brand === "all" || product.brand === brand;

        return matchesSearch && matchesBrand;
    });

    displayProducts(filtered);
}

document.getElementById("search").addEventListener("input", filterProducts);
document.getElementById("brand-filter").addEventListener("change", filterProducts);

displayProducts(products);
updateCart();
