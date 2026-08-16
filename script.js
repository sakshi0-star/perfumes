const openShopping = document.querySelector('.shopping');
const closeShopping = document.querySelector('.closeshooping'); // Fixed typo
const list = document.querySelector('.list');
const listCard = document.querySelector('.listcard');
const card = document.querySelector('.card');
const checkout = document.querySelector('.checkout'); // Added checkout
const total = document.querySelector('.total');
const quantity = document.querySelector('.quantity');

// Open Shopping Cart
openShopping.addEventListener('click', () => {
    card.classList.add('active');
    checkout.classList.add('active');
})

// Close Shopping Cart
closeShopping.addEventListener('click', () => {
    card.classList.remove('active');
    checkout.classList.remove('active');
})

// Products Array
let products = [
    {
        id: 1,
        name: 'Product 1',
        image: 'https://tse4.mm.bing.net/th/id/OIP.r_3ezmcHcN98aDHb9YdywAHaHa?r=0&pid=Api&P=0&h=180',
        price: 100
    },
    {
        id: 2,
        name: 'Product 2',
        image: 'https://tse2.mm.bing.net/th/id/OIP.xBKqteFiJ56yFWW5ejH8NAHaJ1?r=0&pid=Api&P=0&h=180',
        price: 200
    },
    {
        id: 3,
        name: 'Product 3',
        image: 'https://tse2.mm.bing.net/th/id/OIP.xweqVPOIfPogP5ODrneaJAHaEK?r=0&pid=Api&P=0&h=180',
        price: 300
    },
    {
        id: 4,
        name: 'Product 4',
        image: 'https://tse1.mm.bing.net/th/id/OIP.fz8yNZIe47NBw8HVOPy8nwHaHa?r=0&pid=Api&P=0&h=180',
        price: 400
    },
    {
        id: 5,
        name: 'Product 5',
        image: 'https://tse1.mm.bing.net/th/id/OIP.haltEMMrvkAeTPbYV5MTxwHaE3?r=0&pid=Api&P=0&h=180',
        price: 500
    },
    {
        id: 6,
        name: 'Product 6',
        image: 'https://tse3.mm.bing.net/th/id/OIP.DBSkqP1keiIpNoJDZ65PmAHaDg?r=0&pid=Api&P=0&h=180',
        price: 600
    },
];

// Cart Array
let listcards = []

// Initialize App - Display Products
const initApp = () => {
    products.forEach((value, key) => {
        let newDiv = document.createElement('div');
        newDiv.classList.add('item');
        newDiv.innerHTML = `
            <img src="${value.image}">
            <div class="item-info">
                <h2>${value.name}</h2>
                <div class="item-price">
                    <span class="price">₹${value.price.toLocaleString()}</span>
                    <button class="addCart" onclick="addToCart(${key})">Add to Cart</button>
                </div>
            </div>
        `;
        list.appendChild(newDiv);
    })
}

// Add to Cart Function
const addToCart = (key) => {
    if (listcards[key] == null) {
        listcards[key] = JSON.parse(JSON.stringify(products[key]));
        listcards[key].quantity = 1;
    } else {
        listcards[key].quantity++;
    }
    reloadCart();
}

// Remove from Cart Function
const removeFromCart = (key) => {
    if (listcards[key].quantity > 1) {
        listcards[key].quantity--;
    } else {
        delete listcards[key];
    }
    reloadCart();
}

// Delete Item from Cart
const deleteFromCart = (key) => {
    delete listcards[key];
    reloadCart();
}

// Reload Cart Display
const reloadCart = () => {
    listCard.innerHTML = '';
    let count = 0;
    let totalPrice = 0;

    listcards.forEach((value, key) => {
        totalPrice += value.price * value.quantity;
        count += value.quantity;

        if (value != null) {
            let newDiv = document.createElement('li');
            newDiv.innerHTML = `
                <img src="${value.image}">
                <div>
                    <h2>${value.name}</h2>
                    <p>₹${value.price.toLocaleString()}</p>
                </div>
                <div class="quantity">
                    <button onclick="removeFromCart(${key})">-</button>
                    <span>${value.quantity}</span>
                    <button onclick="addToCart(${key})">+</button>
                </div>
                <button onclick="deleteFromCart(${key})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            listCard.appendChild(newDiv);
        }
    })

    quantity.innerText = count;
    total.innerText = '₹' + totalPrice.toLocaleString();
}

// Initialize App on Page Load
initApp();
reloadCart();