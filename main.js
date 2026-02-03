// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products ít nhất 6 sản phẩm, 2 danh mục
const products = [
    new Product(1, "iPhone 15", 25000000, 10, "Electronics", true),
    new Product(2, "MacBook M3", 45000000, 5, "Electronics", true),
    new Product(3, "Chuột Magic Mouse", 2000000, 0, "Accessories", false),
    new Product(4, "Bàn phím cơ", 3500000, 15, "Accessories", true),
    new Product(5, "Ốp lưng iPhone", 500000, 50, "Accessories", true),
    new Product(6, "Samsung S24 Ultra", 31000000, 8, "Electronics", true)
];

// Câu 3: Tạo mảng mới chỉ chứa name và price
const nameAndPrice = products.map(p => ({ name: p.name, price: p.price }));
console.log("Câu 3:", nameAndPrice);

// Câu 4: Lọc các sản phẩm còn hàng (quantity > 0)
const availableProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4:", availableProducts);

// Câu 5: Kiểm tra ít nhất một sản phẩm giá trên 30.000.000
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log("Câu 5:", hasExpensiveProduct);

// Câu 6: Kiểm tra tất cả sp "Accessories" có đang bán (isAvailable = true) không
const allAccessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);
console.log("Câu 6:", allAccessoriesAvailable);

// Câu 7: Tính tổng giá trị kho hàng (price * quantity)
const totalInventoryValue = products.reduce((total, p) => total + (p.price * p.quantity), 0);
console.log("Câu 7 - Tổng giá trị kho:", totalInventoryValue.toLocaleString() + " VND");

// Câu 8: Dùng for...of duyệt mảng và in ra: Tên - Danh mục - Trạng thái
console.log("Câu 8:");
for (const p of products) {
    const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${p.name} - ${p.category} - ${status}`);
}

// Câu 9: Dùng for...in để in ra tên thuộc tính và giá trị (ví dụ cho sp đầu tiên)
console.log("Câu 9 (Duyệt thuộc tính sản phẩm đầu tiên):");
const firstProduct = products[0];
for (const key in firstProduct) {
    console.log(`${key}: ${firstProduct[key]}`);
}

// Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
const activeProductNames = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);
console.log("Câu 10:", activeProductNames);