const foods = [
  {id:1,name:"Classic Burger",desc:"Juicy veggie burger with fresh toppings.",price:120,emoji:"🍔"},
  {id:2,name:"Cheese Pizza",desc:"Cheesy pizza with a delicious crust.",price:220,emoji:"🍕"},
  {id:3,name:"Chicken Biryani",desc:"Aromatic rice served with tasty spices.",price:180,emoji:"🍛"},
  {id:4,name:"French Fries",desc:"Crispy golden fries with seasoning.",price:90,emoji:"🍟"},
  {id:5,name:"Sandwich",desc:"Fresh sandwich packed with flavour.",price:100,emoji:"🥪"},
  {id:6,name:"Chocolate Shake",desc:"Creamy and chilled chocolate drink.",price:110,emoji:"🥤"}
];
let cart = [];

function showFoods(){
  document.getElementById("food-list").innerHTML = foods.map(food => `
    <article class="food-card">
      <div class="food-image">${food.emoji}</div>
      <div class="food-info">
        <h3>${food.name}</h3><p>${food.desc}</p>
        <div class="food-row"><span class="price">₹${food.price}</span>
        <button class="add-btn" onclick="addToCart(${food.id})">+ Add</button></div>
      </div>
    </article>`).join("");
}
function addToCart(id){
  const item = cart.find(product => product.id === id);
  if(item) item.qty++;
  else cart.push({...foods.find(food => food.id === id),qty:1});
  showCart();
}
function changeQty(id,amount){
  const item = cart.find(product => product.id === id);
  if(!item) return;
  item.qty += amount;
  cart = cart.filter(product => product.qty > 0);
  showCart();
}
function showCart(){
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  const total = cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  document.getElementById("cart-count").textContent = count;
  document.getElementById("total").textContent = total;
  document.getElementById("cart-items").innerHTML = cart.length ? cart.map(item => `
    <div class="cart-row"><span>${item.emoji} ${item.name} × ${item.qty}</span>
    <span>₹${item.price*item.qty} <button onclick="changeQty(${item.id},-1)">−</button>
    <button onclick="changeQty(${item.id},1)">+</button></span></div>`).join("") : "Your cart is empty. Add something tasty!";
}
document.getElementById("checkout-btn").addEventListener("click",()=>{
  if(!cart.length){alert("Please add food to your cart first.");return;}
  document.getElementById("order-form").hidden = false;
  document.getElementById("order-form").scrollIntoView({behavior:"smooth"});
});
document.getElementById("order-form").addEventListener("submit",event=>{
  event.preventDefault();
  if(!cart.length) return;
  const name = document.getElementById("customer-name").value.trim();
  document.getElementById("message").textContent =
    `Thank you, ${name}! Your demo order total is ₹${cart.reduce((s,i)=>s+i.price*i.qty,0)}. No real order was sent.`;
  cart = [];
  showCart();
  document.getElementById("order-form").reset();
  document.getElementById("order-form").hidden = true;
});
showFoods();
showCart();
