


// let products = [
//     { id: 1, name: "Bánh Chưng", price: 150000},
//     { id: 2, name: "Giò Lụa", price: 180000},
//     { id: 3, name: "Cành Đào", price: 500000},
//     { id: 4, name: "Mứt Tết", price: 120000},
//     { id: 5, name: "Lì Xì (Tệp)", price: 20000},
//     { id: 6, name: "Dưa Hấu", price: 60000}
// ];

// localStorage.setItem("products", JSON.stringify(products));
let products = JSON.parse(localStorage.getItem("products"));

let productListElement = document.getElementById("product-list");

function renderProduct() {

    productListElement.innerHTML = "";

    products.forEach((product) => {
        let productListElement = document.getElementById("product-list");
        productListElement.innerHTML += 
        `<li>
            <div class="product">
                <p>Tên sản phẩm: ${product.name}</p>
                <p>Gía sản phẩm: ${product.price}</p>
                <button onclick = "handleDeleteProduct(${product.id})">Xóa</button>
            </div>
        </li>`;
    });
}

function handleAddProduct(event) {
    event.preventDefault();
    let nameInputElement = document.getElementById("product-name");
    let priceInputElement = document.getElementById("product-price");
    let newProductName = nameInputElement.value;
    let newProductPrice = +priceInputElement.value;

    let newProduct = {
        id: products.length !== 0 ? products[products.length - 1].id +1 : 1,
        name: newProductName,
        price: newProductPrice,
    }

    products.push(newProduct);
    renderProduct();
}

function handleDeleteProduct(id) {
    products = products.filter((product) => product.id !== id);
    localStorage.setItem("product", JSON.stringify(products));
    renderProduct();
    
}
document.addEventListener("DOMContentLoaded", renderProduct);