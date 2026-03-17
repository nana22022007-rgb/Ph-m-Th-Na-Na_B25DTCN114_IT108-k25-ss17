const products = [
    { id: 1, name: "Bánh Chưng", price: 150000, img: "" },
    { id: 2, name: "Giò Lụa", price: 180000, img: "" },
    { id: 3, name: "Cành Đào", price: 500000, img: "" },
    { id: 4, name: "Mứt Tết", price: 120000, img: "" },
    { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "" },
    { id: 6, name: "Dưa Hấu", price: 60000, img: "" }
];
let cart = [];
const formatter = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
});
function loadData() {
    let data = localStorage.getItem("cart");
    if(data != null) {
        cart = JSON.parse(data);
    } else {
        cart = [];
    }
    renderProducts(); 
    renderCart();     
}
function renderProducts() {
    let str = "";
    for(let i = 0; i < products.length; i++) {
        str += `<div class="product-card">
                    <img src="" alt="">
                    <h3>${products[i].name}</h3>
                    <p class="price">${products[i].price} đ</p>
                    <button class="btn-add" onclick="saveProductToStorage(${i})">Thêm vào giỏ</button>
                </div>`
    }
    document.getElementById("product-list").innerHTML = str;
}
renderProducts();
function saveProductToStorage(index) {
    let item = {...products[index]}; 
    item.quantity = 1;
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}
function removeProduct(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}
let btnCheckout = document.getElementById("btn-checkout");
btnCheckout.onclick = function() {
    if(cart.length > 0) {
        alert("Đã thanh toán thành công!");
        cart = [];
        localStorage.removeItem("cart");
        renderCart();
    } else {
        alert("Giỏ hàng của bạn đang trống!");
    }
};
function renderCart() {
    const cartListElement = document.getElementById("cart-list");
    const totalPriceElement = document.getElementById("total-price");
    if(cart.length === 0) {
        cartListElement.innerHTML = `<li class="empty-msg">Chưa có món nào...</li>`;
        totalPriceElement.innerText = "0đ";
        return;
    }
    let str = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        str += `
        <li>
            <span class="cart-item-name">${item.name}</span>
            <span>SL: ${item.quantity}</span>
            <div>
                <span class="cart-item-price">${formatter.format(item.price * item.quantity)}</span>
                <button class="btn-remove" onclick="removeProduct(${index})">X</button>
            </div>
        </li>`;
    });
    cartListElement.innerHTML = str;
    totalPriceElement.innerText = formatter.format(total);
}
loadData();