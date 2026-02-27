let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phu kiện", inStock: true },
{ id: "P03", name: "Ban phím Cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
{ id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];


let filteredProducts = prompt("Nhập ID sản phẩm cần tìm:");
filterById(filteredProducts);

if (!filterById(products, filteredProducts).length) {
        console.log("Không tìm thấy sản phẩm với ID đã nhập.");
} else {
        console.log(filterById(products, filteredProducts));
}

function filterById(filteredProducts) {
    return products.filter(id => id.id == filteredProducts);
}


function verifyProduct() {
    return products.every(price => price.price > 0);
}

if (verifyProduct()) {
    console.log("Tất cả sản phẩm đều có giá lớn hơn 0.");
} else {    
    console.log("Có sản phẩm có giá bằng hoặc nhỏ hơn 0.");
}

let catalogDisplay =[];

function displayCatalog(products) {
    products.forEach(product => {
        catalogDisplay.push(`ID: ${product.id}, Name: ${product.name}, Price: $${product.price}, Category: ${product.category}, In Stock: ${product.inStock}`);
    }); 
    return catalogDisplay;
}

displayCatalog(products)

console.log(displayCatalog(products));
