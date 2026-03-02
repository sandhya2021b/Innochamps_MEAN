let products = [];

if(localStorage.getItem("products")){
    products = JSON.parse(localStorage.getItem("products"));
    display(products);
}

// Higher order function
function processData(data, Operation){
    return Operation(data);
}

function addProduct(){
    let name = document.getElementById("productName").value.trim();
    let price = parseFloat(document.getElementById("productPrice").value);

    if(!name || !price){
        alert("Enter valid details");
        return;
    }

    let newProduct ={
        id: Date.now(),
        name,
        price,
        source: "local "
    }

    //spread operator
    products = [...products, newProduct];
    saveToLocal();
    displayProducts();

}

//Fetch products from API + promise + .then/catch
function loadProducts(){
    fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        let apiproducts = data.map(item => ({
            id: item.id,
            name: item.title,
            price: item.price,
            source: "api"
        }));
        products = [...products, ...apiproducts];
        saveToLocal(products);
        displayProducts(products);
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });
}

// Save to local storage
function saveToLocal(products){
    localStorage.setItem("products", JSON.stringify(products));
}

function displayProducts(){
    let tableBody = document.getElementById("productTable");
    tableBody.innerHTML = ""; 
    processData(products, list => {
        list.map(product => {
            const {id, name, price, source} = product;
            tableBody.innerHTML += `
            <tr>
                <td>${id}</td>
                <td>${name}</td>
                <td>${price}</td>
                <td>${source}</td>                
                <td><button onclick="editProduct(${id})">Edit</button></td>
                <td><button onclick="deleteProduct(${id})">Delete</button></td>
            </tr>
            `;
        });
    });
}

function editProduct(id){
    let product = products.filter(p => p.id === id);
    let newName = prompt("Enter new product name", product.name);
    let newPrice = parseFloat(prompt("Enter new product price", product.price));
    if(!newName || !newPrice){
        alert("Enter valid details");
        return;
    }

    products = products.map(p => {
        if(p.id === id){
            return {
                ...p,
                name: newName,
                price: newPrice
            };
        }   
        return p;
    });
    saveToLocal(products);
    displayProducts();
}

function deleteProduct(id){
    products = products.filter(p => p.id !== id);
    saveToLocal(products);
    displayProducts();
}  

function showTotalValue(){
    let total = processData(products, list => {
        return list.reduce((sum, product) => sum + product.price, 0);
    });
    document.getElementById("results").innerText = `Total Value: $${total.toFixed(2)}`;
}