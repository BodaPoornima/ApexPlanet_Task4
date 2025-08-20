// Section Switcher
function showSection(id) {
    document.querySelectorAll('.switchable-section').forEach(sec => {
        sec.style.display = sec.id === id ? 'block' : 'none';
    });
}
// Portfolio Contact Form
document.addEventListener('DOMContentLoaded', function() {
    showSection('portfolio');
    updateCartStatus();
    const contactForm = document.getElementById('contactForm');
    if(contactForm){
        contactForm.addEventListener('submit', function(e){
            e.preventDefault();
            alert("Thank you for contacting! I'll get back shortly.");
            contactForm.reset();
        });
    }
    renderTasks();
    displayProducts(products);
});
// To-Do App
function getTasks() {
    return JSON.parse(localStorage.getItem('tasks') || '[]');
}
function setTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function renderTasks() {
    const tasks = getTasks();
    const list = document.getElementById('taskList');
    if(list){
        list.innerHTML = '';
        tasks.forEach((task, idx) => {
            const li = document.createElement('li');
            li.className = task.completed ? "completed" : "";
            li.innerHTML = `
                <span onclick="toggleComplete(${idx})">${task.text}</span>
                <button class="delete-btn" onclick="deleteTask(${idx})">Delete</button>
            `;
            list.appendChild(li);
        });
    }
}
function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim()) {
        const tasks = getTasks();
        tasks.push({ text: input.value.trim(), completed: false });
        setTasks(tasks);
        input.value = '';
        renderTasks();
    }
}
function deleteTask(idx) {
    const tasks = getTasks();
    tasks.splice(idx, 1);
    setTasks(tasks);
    renderTasks();
}
function toggleComplete(idx) {
    const tasks = getTasks();
    tasks[idx].completed = !tasks[idx].completed;
    setTasks(tasks);
    renderTasks();
}
// Product Listing + Cart
const products = [
    { name: "Laptop", category: "Electronics", price: 65000, rating: 4.8 },
    { name: "T-Shirt", category: "Clothing", price: 499, rating: 4.2 },
    { name: "Earphones", category: "Electronics", price: 1299, rating: 4.5 },
    { name: "Smart Watch", category: "Electronics", price: 6999, rating: 4.4 },
    { name: "Novel Book", category: "Books", price: 350, rating: 4.7 },
    { name: "Denim Jeans", category: "Clothing", price: 1199, rating: 4.1 },
    { name: "Water Bottle", category: "Accessories", price: 299, rating: 4.5 },
    { name: "Football", category: "Sports", price: 799, rating: 4.3 },
    { name: "Notebook", category: "Stationery", price: 89, rating: 4.0 },
    { name: "Bluetooth Speaker", category: "Electronics", price: 2150, rating: 4.6 },
    { name: "Running Shoes", category: "Clothing", price: 1550, rating: 4.4 },
    { name: "Pen Set", category: "Stationery", price: 120, rating: 4.2 },
    { name: "Fitness Band", category: "Electronics", price: 2799, rating: 4.3 }
];
// Cart
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}
function setCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}
function addToCart(productIdx) {
    const cart = getCart();
    cart.push(products[productIdx]);
    setCart(cart);
    updateCartStatus();
    alert(`Added "${products[productIdx].name}" to cart!`);
}
function updateCartStatus() {
    const cart = getCart();
    document.getElementById('cart-status').textContent = `🛒 Cart (${cart.length})`;
}
function purchaseNow(productIdx) {
    alert(`Thank you for purchasing "${products[productIdx].name}"!`);
}
// Product Listing 
function displayProducts(prodList) {
    const container = document.getElementById('productList');
    if(container){
        container.innerHTML = '';
        prodList.forEach((prod, idx) => {
            const div = document.createElement('div');
            div.className = 'product-card';
            div.innerHTML = `
                <h3>${prod.name}</h3>
                <div class="price">₹${prod.price}</div>
                <div class="rating">⭐ ${prod.rating}</div>
                <div class="category">${prod.category}</div>
                <div class="product-actions">
                    <button class="add-btn" onclick="addToCart(${products.indexOf(prod)})">Add to Cart</button>
                    <button class="purchase-btn" onclick="purchaseNow(${products.indexOf(prod)})">Purchase</button>
                </div>
            `;
            container.appendChild(div);
        });
    }
}
function applyFilters() {
    const category = document.getElementById('categoryFilter').value;
    const sortOption = document.getElementById('sortOption').value;
    let filtered = products;
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }
    filtered = filtered.slice().sort((a, b) => {
        if (sortOption === 'price') {
            return a.price - b.price;
        } else {
            return b.rating - a.rating;
        }
    });
    displayProducts(filtered);
}
// Cart modal 
function openCart() {
    const modal = document.getElementById('cartModal');
    const cartList = document.getElementById('cartItemsList');
    const cart = getCart();
    cartList.innerHTML = '';
    if(cart.length === 0) {
        cartList.innerHTML = "<li>Your cart is empty.</li>";
    } else {
        cart.forEach((item, idx) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>
                    ${item.name}&nbsp;<span style="color:#e67e22;">₹${item.price}</span>
                </span>
                <button class="remove-from-cart" onclick="removeCartItem(${idx})">Remove</button>
            `;
            cartList.appendChild(li);
        });
    }
    modal.style.display = "block";
}
function closeCart() {
    document.getElementById('cartModal').style.display = "none";
}
function removeCartItem(idx) {
    let cart = getCart();
    cart.splice(idx, 1);
    setCart(cart);
    updateCartStatus();
    openCart(); // Re-render list
}
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        closeCart();
    }
};
