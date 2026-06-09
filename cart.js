// intialize a cart for now

cart = [{
    "Name": "Classic Expresso",
    "image": "assets/images/Premium Espresso.jpg",
    "price": "3.50$"
    , "Qty": 1
}, {
    "Name": "Premium Expresso",
    "image": "assets/images/Premium Espresso.jpg",
    "price": "4.00$",
    "Qty": 2
}, {
    "Name": "Flat White",
    "image": "assets/images/Premium Espresso.jpg",
    "price": "4.75$",
    "Qty": 1
}, {
    "Name": "Americano",
    "image": "assets/images/Premium Espresso.jpg",
    "price": "3.75$",
    "Qty": 1
}]



localStorage.setItem("cart", JSON.stringify(cart));



function update() {
    const data = JSON.parse(localStorage.getItem("cart"));
    const count = data.length;
    let htmlcontent = ``
    console.log(count)
    for (i = 0; i < count; i++) {
        item = data[i];
        htmlcontent = htmlcontent + `
        <div class="cardmenu">
            <img src="${item["image"]}" class="card-img">
            <div class="card-content">
                <h3 class="card-head">${item["Name"]}</h3>
                <div class="price-row">
                    <span class="price">${item["price"]}</span>
                    <div class="quantity-selector">
                        <button class="qty-btn minus" onclick="updateQty(-1, '${item["Name"]}')">-</button>
                        <span class="qty-number">${item["Qty"]}</span>
                        <button class="qty-btn plus" onclick="updateQty(1, '${item["Name"]}')">+</button>
                    </div>
                </div>
            </div>
        </div>

    `
        const container = document.getElementById("cart_container");
        container.innerHTML = htmlcontent;
    }
}
update()


