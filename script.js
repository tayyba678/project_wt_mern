const API = "http://localhost:3000/api/products";

function loadProducts() {
    $.get(API, (response) => {
        let html = "<table><tr><th>Name</th><th>Price</th></tr>";

        response.data.forEach(p => {
            html += `<tr>
                        <td>${p.name}</td>
                        <td>${p.price}</td>
                     </tr>`;
        });

        html += "</table>";
        $("#product-list").html(html);
    });
}

function createProduct() {
    const data = {
        name: $("#name").val(),
        description: $("#description").val(),
        price: $("#price").val(),
        category: $("#category").val(),
        stock_quantity: $("#stock_quantity").val()
    };

    $.ajax({
        url: API,
        method: "POST",
        data: JSON.stringify(data),
        contentType: "application/json",
        success: function () {
            alert("Product added!");
            loadProducts();
        }
    });
}
