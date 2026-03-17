/* BROWSER STORAGE
- Dịch vụ cho phép lưu trữ dữ liệu phía trình duyệt web
- Cung cấp 3 kiểu lưu dữ liệu:
    1. Local Storage
        + Dung lượng lưu: 5-10 MB
        + Dữ liệu khi lưu (đóng trình duyệt, tắt máy) thì dữ liệu không bị mất
    2. Session Storage
        + Dung lượng lưu: 5-10 MB
        + Phiên làm việc: Khi đóng trình duyệt, tắt máy thì dữ liệu bị mất
    3. Cookies
        + Có thể set được thời gian tồn tại
- Cách lưu trữ dữ liệu
I Lưu: localStorage.setItem(tên key, value)
Đối với dữ liệu là mảng hoặc object khi lưu phải chuyển sang định dạng JSON
Cú pháp: JSON.stringify(dữ liệu)
*/
let fullName = "Vũ Hồng Vân";
localStorage.setItem("fullName", fullName);
let age = 18;
localStorage.setItem("age", age);
let students = ["Thu", "Hồng", "Huyền"];
localStorage.setItem("students", JSON.stringify(students));
let products = [
    {
        id: 1,
        name: "sản phẩm 1",
    }, 
    {
        id: 2,
        name: "sản phẩm 2",
    }
];
localStorage.setItem("products", JSON.stringify(products));