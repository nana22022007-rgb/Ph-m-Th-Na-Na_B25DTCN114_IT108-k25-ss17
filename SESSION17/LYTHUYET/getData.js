/* LẤY DỮ LIỆU
localStorage.getItem("tên key")
Đối với mảng hoặc object khi lấy về phải chuyển từ định dạng JSON sang dạng ban đầu 
của nó
XÓA DỮ LIỆU
1. Xóa từng key
    localStorage.removeItem("tên key")
2. Xóa hết
    localStorage.clear()
*/
let age = localStorage.getItem("age");
console.log("age", age);
let fullName = localStorage.getItem("fullName");
console.log("fullName", fullName);
let products = JSON.parse(localStorage.getItem("products"));
console.log("products", products);
let aging = localStorage.removeItem("age");