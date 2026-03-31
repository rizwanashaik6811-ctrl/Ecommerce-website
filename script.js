// 🔥 PRODUCTS WITH FINAL CORRECT IMAGES
const products = [
    {id:1, name:"Luxury Sofa", price:25000, image:"https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:2, name:"Wooden Chair", price:5000, image:"https://images.pexels.com/photos/2762247/pexels-photo-2762247.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:3, name:"Dining Table", price:15000, image:"https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:4, name:"King Size Bed", price:30000, image:"https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:5, name:"Wardrobe", price:20000, image:"https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=600"},

    // ✅ FIXED ONES
    {id:6, name:"Coffee Table", price:7000, image:"https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:7, name:"Office Chair", price:8000, image:"https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:8, name:"Bookshelf", price:12000, image:"https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:9, name:"TV Unit", price:18000, image:"https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:10, name:"Recliner Sofa", price:35000, image:"https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=600"},

    {id:11, name:"Study Table", price:9000, image:"https://images.pexels.com/photos/4050291/pexels-photo-4050291.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:12, name:"Shoe Rack", price:4000, image:"https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:13, name:"Dressing Table", price:14000, image:"https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:14, name:"Outdoor Chair", price:6000, image:"https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=600"},
    {id:15, name:"Side Table", price:3500, image:"https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=600"}
];

// 🔥 PAGINATION
let currentPage = 1;
const itemsPerPage = 4;

// 🛒 CART WITH QUANTITY
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// 🔥 DISPLAY PRODUCTS
function displayProducts(data) {
    let container = document.getElementById("products");
    if (!container) return;

    container.innerHTML = "";

    let start = (currentPage - 1) * itemsPerPage;
    let paginated = data.slice(start, start + itemsPerPage);

    paginated.forEach(p => {
        container.innerHTML += `
        <div class="card" onclick="viewProduct(${p.id})">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p class="price">₹${p.price}</p>

            <button onclick="event.stopPropagation(); addToCart(${p.id})">
                Add to Cart
            </button>
        </div>`;
    });

    showPagination(data);
}

// 🔢 PAGINATION
function showPagination(data) {
    let container = document.getElementById("pagination");
    if (!container) return;

    let pages = Math.ceil(data.length / itemsPerPage);
    container.innerHTML = "";

    for (let i = 1; i <= pages; i++) {
        container.innerHTML += `<button onclick="changePage(${i})">${i}</button>`;
    }
}

function changePage(page) {
    currentPage = page;
    displayProducts(products);
}

// 🔍 SEARCH
function searchProducts() {
    let value = document.getElementById("search").value.toLowerCase();
    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );
    currentPage = 1;
    displayProducts(filtered);
}

// 🔃 SORT
function sortProducts(type) {
    let sorted = [...products];
    if (type === "low") sorted.sort((a,b)=>a.price-b.price);
    if (type === "high") sorted.sort((a,b)=>b.price-a.price);
    displayProducts(sorted);
}

// 🛒 ADD TO CART
function addToCart(id) {
    let item = cart.find(i => i.id === id);

    if (item) item.qty++;
    else cart.push({id, qty:1});

    saveCart();
    updateCartCount();
}

// 🔢 CART COUNT
function updateCartCount() {
    let count = document.getElementById("cart-count");
    if (count) {
        let total = cart.reduce((sum,i)=>sum+i.qty,0);
        count.innerText = total;
    }
}

// 👁 VIEW PRODUCT
function viewProduct(id) {
    localStorage.setItem("product", id);
    window.location.href = "product.html";
}

// 🔥 PRODUCT PAGE
function loadProductPage() {
    let id = localStorage.getItem("product");
    let p = products.find(x => x.id == id);

    let container = document.getElementById("product-details");

    if (container && p) {
        container.innerHTML = `
            <img src="${p.image}">
            <div>
                <h2>${p.name}</h2>
                <p class="price">₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    }
}

// 🛒 CART PAGE
function loadCart() {
    let container = document.getElementById("cart-items");
    let totalEl = document.getElementById("total");

    if (!container) return;

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        let p = products.find(x => x.id == item.id);
        let itemTotal = p.price * item.qty;
        total += itemTotal;

        container.innerHTML += `
        <div class="cart-item">
            <h4>${p.name}</h4>
            <p>₹${p.price}</p>

            <div>
                <button onclick="decreaseQty(${index})">-</button>
                ${item.qty}
                <button onclick="increaseQty(${index})">+</button>
            </div>

            <p><b>₹${itemTotal}</b></p>
        </div>`;
    });

    totalEl.innerText = "Total: ₹" + total;
}

// ➕ INCREASE
function increaseQty(index) {
    cart[index].qty++;
    saveCart();
    loadCart();
    updateCartCount();
}

// ➖ DECREASE
function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty--;
    } else {
        cart.splice(index,1);
    }
    saveCart();
    loadCart();
    updateCartCount();
}

// 🧹 CLEAR CART
function clearCart() {
    cart = [];
    saveCart();
    loadCart();
    updateCartCount();
}

// 💳 CHECKOUT
function checkout() {
    if (cart.length === 0) return alert("Cart is empty!");
    alert("Order placed successfully 🎉");
    clearCart();
}

// 🚀 INIT
if (document.getElementById("products")) displayProducts(products);
if (document.getElementById("product-details")) loadProductPage();
if (document.getElementById("cart-items")) loadCart();

updateCartCount();