// Step 1
const api = "https://fakestoreapi.com/products";

// Step 2
let products = [];

const productsDiv = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
let cart = [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const grandTotal = document.getElementById("grandTotal");

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeBtn = document.getElementById("close");
// Step 4
function displayProducts(items) {

    productsDiv.innerHTML = "";

    if (items.length === 0) {
        productsDiv.innerHTML = "<h2 class='noData'>No Products Found</h2>";
        return;
    }

    items.forEach(product => {
        productsDiv.innerHTML += `
        <div class="card">
            <img src="${product.image}" onclick="showDetails(${product.id})" style="cursor:pointer;">
            <h3>${product.title}</h3>
            <p>₹ ${product.price}</p>
            <button onclick="addToCart(${product.id})">
    Add To Cart
</button>
        </div>
        `;
    });
}

// Step 3
async function getProducts() {

    const response = await fetch(api);

    products = await response.json();

    displayProducts(products);

}

getProducts();

// Step 5
searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {
        return product.title.toLowerCase().includes(value);
    });

    displayProducts(filteredProducts);

});

function filterCategory(category){

    if(category === "all"){

        displayProducts(products);

        return;

    }

    const filteredProducts = products.filter(product => {

        return product.category === category;

    });

    displayProducts(filteredProducts);

}

function sortLowToHigh(){

    const sortedProducts = [...products].sort((a,b)=>{

        return a.price - b.price;

    });

    displayProducts(sortedProducts);

}

function sortHighToLow(){

    const sortedProducts = [...products].sort((a,b)=>{

        return b.price - a.price;

    });

    displayProducts(sortedProducts);

}

function showDetails(id){

    const product = products.find(item => item.id === id);

    modal.style.display = "block";

    modalBody.innerHTML = `

        <img src="${product.image}">

        <h2>${product.title}</h2>

        <p>${product.description}</p>

        <h3>₹ ${product.price}</h3>

        <p><b>Category :</b> ${product.category}</p>

        <p><b>Rating :</b> ${product.rating.rate}</p>

    `;

}
if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });
}
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {

    cartItems.innerHTML = "";

    let grand = 0;

    cart.forEach(item => {

        const total = item.price * item.quantity;
        grand += total;

        cartItems.innerHTML += `
            <p>
                <b>${item.title}</b><br>
                Qty : ${item.quantity}<br>
                Total : ₹ ${total.toFixed(2)}
            </p>
            <hr>
        `;
    });

    cartCount.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);

    grandTotal.innerText = "₹ " + grand.toFixed(2);
}
