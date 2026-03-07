
const products = {

1:{
name:"The Witcher 3: Wild Hunt",
price:20,
description:"An open-world RPG where you play as Geralt of Rivia, a monster hunter searching for his adopted daughter while the Wild Hunt pursues her. Explore a massive fantasy world filled with quests, monsters, and moral choices that affect the story.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg"
},

2:{
name:"Dragon Armor Skin",
price:5,
description:"A legendary cosmetic skin inspired by dragons. Gives your character a fierce look with glowing scales and fiery effects. Perfect for players who want their hero to stand out in battle.",
image:"https://images.unsplash.com/photo-1606112219348-204d7d8b94ee"
},

3:{
name:"Lofi Beats Collection",
price:3,
description:"A relaxing collection of lofi beats designed for studying, coding, or chilling. Includes multiple smooth tracks with warm vinyl sounds and calm melodies.",
image:"https://images.unsplash.com/photo-1511379938547-c1f69419868d"
},

4:{
name:"Pro Editor Studio",
price:40,
description:"A powerful editing software for creators. Includes tools for video editing, photo manipulation, color grading, and advanced export settings for professional workflows.",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475"
},

5:{
name:"Cyberpunk 2077",
price:25,
description:"A futuristic open-world RPG set in Night City, a massive cyberpunk metropolis filled with gangs, corporations, and advanced technology. Customize your character, complete missions, and shape the story.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg"
},

6:{
name:"DayZ",
price:18,
description:"A hardcore survival game set in a zombie apocalypse. Scavenge for food, weapons, and supplies while avoiding infected and other players in a brutal open world.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/221100/header.jpg"
},

7:{
name:"Team Fortress 2",
price:15,
description:"A legendary team-based multiplayer shooter with unique classes, cartoon style graphics, and chaotic gameplay. Choose your class and fight in fast-paced objective matches.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/440/header.jpg"
},

8:{
name:"No Man's Sky",
price:12,
description:"Explore an infinite procedurally generated universe with billions of planets. Discover alien species, build bases, fly starships, and travel between galaxies.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/275850/header.jpg"
},

9:{
name:"Valheim",
price:30,
description:"A survival and exploration game inspired by Viking mythology. Build settlements, craft weapons, sail across oceans, and defeat powerful bosses.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/892970/header.jpg"
},

10:{
name:"Forza Horizon 5",
price:22,
description:"An open-world racing game set in vibrant Mexico. Drive hundreds of cars across deserts, jungles, and cities while competing in races and challenges.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg"
},

11:{
name:"Stardew Valley",
price:14,
description:"A relaxing farming simulator where you build your farm, raise animals, grow crops, and become part of a charming small town community.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg"
},

12:{
name:"Dota 2",
price:28,
description:"One of the most famous competitive MOBA games. Two teams battle to destroy the enemy Ancient using heroes with unique abilities and strategies.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg"
},

13:{
name:"Dark Souls III",
price:26,
description:"A challenging action RPG set in a dark fantasy world. Fight brutal enemies, explore ruined kingdoms, and master deep combat mechanics.",
image:"https://cdn.cloudflare.steamstatic.com/steam/apps/374320/header.jpg"
},

14:{
name:"Synthwave Music Pack",
price:4,
description:"A retro music collection inspired by 80s synthwave culture. Neon melodies, analog synths, and energetic rhythms perfect for gaming or coding.",
image:"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
},

15:{
name:"Photo Editor Pro",
price:35,
description:"A powerful photo editing program with advanced filters, color tools, and AI-based enhancements designed for photographers and designers.",
image:"https://images.unsplash.com/photo-1542744173-8e7e53415bb0"
}

}
/* Получаем id товара из ссылки */
const params = new URLSearchParams(window.location.search)
const id = params.get("id")

const product = products[id]

/* Вывод информации о товаре */
document.getElementById("productName").textContent = product.name
document.getElementById("productDescription").textContent = product.description
document.getElementById("productPrice").textContent = "$" + product.price
document.getElementById("productImage").src = product.image


/* ДОБАВЛЕНИЕ В КОРЗИНУ */

document.getElementById("addToCart").addEventListener("click", () => {

let cart = JSON.parse(localStorage.getItem("cart")) || []

const existing = cart.find(item => item.id == id)

if(existing){
existing.qty++
}else{
cart.push({
id:id,
name:product.name,
price:product.price,
qty:1
})
}

localStorage.setItem("cart", JSON.stringify(cart))

/* маленькое уведомление */
const btn = document.getElementById("addToCart")
btn.textContent = "Added ✓"

setTimeout(()=>{
btn.textContent = "Add to cart"
},1500)

})