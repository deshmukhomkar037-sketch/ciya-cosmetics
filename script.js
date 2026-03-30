let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

// LOGIN
function login(){
  let user = document.getElementById("username").value;
  localStorage.setItem("user",user);
  alert("Welcome "+user);
}

// ADD
function addToCart(name,price){
  cart.push({name,price});
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCart();
}

// UPDATE
function updateCart(){
  let list=document.getElementById("cart-items");
  list.innerHTML="";
  total=0;

  cart.forEach((item,i)=>{
    total+=item.price;
    list.innerHTML+=`<li>${item.name} ₹${item.price} <button onclick="removeItem(${i})">❌</button></li>`;
  });

  document.getElementById("total").innerText=total;
  document.getElementById("cart-count").innerText=cart.length;
}

// REMOVE
function removeItem(i){
  cart.splice(i,1);
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCart();
}

// CART
function toggleCart(){
  document.getElementById("cartBox").classList.toggle("active");
}

// SEARCH
function searchProduct(){
  let input=document.getElementById("search").value.toLowerCase();
  document.querySelectorAll(".product").forEach(p=>{
    p.style.display=p.innerText.toLowerCase().includes(input)?"block":"none";
  });
}

// FILTER
function filter(cat){
  document.querySelectorAll(".product").forEach(p=>{
    p.style.display=(cat==="all"||p.dataset.cat===cat)?"block":"none";
  });
}

// THEME
function toggleTheme(){
  document.body.classList.toggle("light");
}

// CHECKOUT
function checkout(){
  alert("Order Placed 🎉");
  cart=[];
  localStorage.removeItem("cart");
  updateCart();
}

updateCart();