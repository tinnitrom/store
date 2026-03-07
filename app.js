const cards = document.querySelectorAll(".card")
const buttons = document.querySelectorAll(".add")

const cartCount = document.getElementById("cartCount")
const cartPanel = document.getElementById("cartPanel")
const cartItems = document.getElementById("cartItems")
const cartIcon = document.querySelector(".cart")
const clearCart = document.getElementById("clearCart")

const checkboxes = document.querySelectorAll(".checkbox input")
const search = document.getElementById("search")
const select = document.getElementById("categorySelect")

let cart = JSON.parse(localStorage.getItem("cart")) || []
updateCart()
/* OPEN CART */

cartIcon.onclick=()=>{
cartPanel.classList.toggle("open")
}

/* ADD TO CART */

buttons.forEach((btn,i)=>{

btn.onclick=()=>{

const card = btn.closest(".card")

const name = card.dataset.name

const existing = cart.find(item=>item.name===name)

if(existing){
existing.qty++
}else{
cart.push({name:name,qty:1})
}

updateCart()

}

})

function updateCart(){

localStorage.setItem("cart", JSON.stringify(cart))

cartItems.innerHTML=""

cart.forEach((item,index)=>{

const div = document.createElement("div")
div.className="cart-item"

div.innerHTML=`
<span>${item.name} x${item.qty}</span>
<button class="remove">X</button>
`

div.querySelector(".remove").onclick=()=>{
cart.splice(index,1)
updateCart()
}

cartItems.appendChild(div)

})

cartCount.textContent = cart.reduce((sum,i)=>sum+i.qty,0)

}


clearCart.onclick=()=>{
cart=[]
updateCart()
}


function filter(){

const activeCategories = Array.from(checkboxes)
.filter(c=>c.checked)
.map(c=>c.value)

const searchText = search.value.toLowerCase()
const selectedCategory = select.value

cards.forEach(card=>{

const category = card.dataset.category
const name = card.dataset.name

const categoryMatch =
activeCategories.includes(category) &&
(selectedCategory==="all" || selectedCategory===category)

const searchMatch = name.includes(searchText)

if(categoryMatch && searchMatch){
card.classList.remove("hide")
}else{
card.classList.add("hide")
}

})

}

/* EVENTS */

checkboxes.forEach(cb=>{
cb.addEventListener("change",filter)
})

search.addEventListener("input",filter)
select.addEventListener("change",filter)

/* CARD TILT */

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect()

const x = e.clientX - rect.left
const y = e.clientY - rect.top

const centerX = rect.width/2
const centerY = rect.height/2

const rotateX = (y-centerY)/10
const rotateY = (centerX-x)/10

card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`

})

card.addEventListener("mouseleave",()=>{
card.style.transform="rotateX(0) rotateY(0) scale(1)"
})

})
/* CLOSE CART WHEN CLICK OUTSIDE */

document.addEventListener("click",(e)=>{

const clickInsideCart = cartPanel.contains(e.target)
const clickOnCartIcon = cartIcon.contains(e.target)

if(!clickInsideCart && !clickOnCartIcon){
cartPanel.classList.remove("open")
}

})