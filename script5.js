let products = [

{
name:"Laptop",
price:60000,
category:"electronics",
image:"https://via.placeholder.com/200"
},

{
name:"Headphones",
price:2000,
category:"electronics",
image:"https://via.placeholder.com/200"
},

{
name:"JavaScript Book",
price:500,
category:"books",
image:"https://via.placeholder.com/200"
},

{
name:"T-Shirt",
price:800,
category:"clothing",
image:"https://via.placeholder.com/200"
},

{
name:"CSS Guide",
price:400,
category:"books",
image:"https://via.placeholder.com/200"
}

]

let filteredProducts = [...products]

function displayProducts(){

let container = document.getElementById("productContainer")

container.innerHTML = ""

filteredProducts.forEach(product=>{

let card = document.createElement("div")

card.className="product"

card.innerHTML = `

<img src="${product.image}">

<h3>${product.name}</h3>

<p class="price">₹${product.price}</p>

<p>${product.category}</p>

`

container.appendChild(card)

})

}

function filterProducts(){

let category = document.getElementById("categoryFilter").value

if(category === "all"){

filteredProducts = [...products]

}

else{

filteredProducts = products.filter(product => product.category === category)

}

displayProducts()

}

function sortProducts(){

let option = document.getElementById("priceSort").value

if(option === "low"){

filteredProducts.sort((a,b)=>a.price-b.price)

}

else if(option === "high"){

filteredProducts.sort((a,b)=>b.price-a.price)

}

displayProducts()

}

displayProducts()