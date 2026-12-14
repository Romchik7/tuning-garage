const products=[
{id:1,name:"Спортивный руль GT",category:"interior",categoryName:"Интерьер",price:12500,imageIndex:0,tag:"ХИТ"},
{id:2,name:"Легкосплавные диски",category:"exterior",categoryName:"Экстерьер",price:38900,imageIndex:2,tag:"ПОПУЛЯРНОЕ"},
{id:3,name:"Карбоновый спойлер",category:"exterior",categoryName:"Экстерьер",price:8900,imageIndex:4,tag:"НОВИНКА"},
{id:4,name:"Спортивный воздушный фильтр",category:"performance",categoryName:"Тюнинг",price:4200,imageIndex:6,tag:""},
{id:5,name:"Спортивный выхлоп",category:"performance",categoryName:"Тюнинг",price:13900,imageIndex:3,tag:""},
{id:6,name:"Тормозная система Sport",category:"performance",categoryName:"Тюнинг",price:24500,imageIndex:5,tag:""},
{id:7,name:"Спортивная подвеска",category:"performance",categoryName:"Тюнинг",price:24500,imageIndex:1,tag:""},
{id:8,name:"LED-фары",category:"exterior",categoryName:"Экстерьер",price:16700,imageIndex:7,tag:""}];
const money=n=>new Intl.NumberFormat("ru-RU").format(n)+" ₽";
let cart=[];try{cart=JSON.parse(localStorage.getItem("tg-cart")||"[]");if(!Array.isArray(cart))cart=[];}catch{cart=[];}
let category="all";const grid=document.getElementById("productGrid"),search=document.getElementById("searchInput");
function renderProducts(){
const q=search.value.trim().toLowerCase();
const list=products.filter(p=>(category==="all"||p.category===category)&&p.name.toLowerCase().includes(q));
grid.innerHTML=list.length?list.map(p=>{
const x=(p.imageIndex%4)*100/3;
const y=Math.floor(p.imageIndex/4)*100;
return '<article class="product-card"><div class="product-image" role="img" aria-label="'+p.name+'" style="background-image:url(images/product-sprite.webp);background-size:400% 200%;background-position:'+x+'% '+y+'%;background-repeat:no-repeat">'+(p.tag?'<span class="product-tag">'+p.tag+'</span>':'')+'</div><div class="product-info"><span class="product-category">'+p.categoryName+'</span><h3>'+p.name+'</h3><div class="product-bottom"><span class="price">'+money(p.price)+'</span><button class="add-btn" data-add="'+p.id+'" aria-label="Добавить в корзину">+</button></div></div></article>';
}).join(""):'<p class="no-results">По вашему запросу ничего не найдено.</p>';
}
function renderCart(){cart=cart.filter(x=>products.some(p=>p.id===x.id)&&Number.isInteger(x.qty)&&x.qty>0);document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(z=>z.id===x.id);return `<div class="cart-item"><div><b>${p.name}</b><small>${money(p.price)} × ${x.qty}</small></div><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Уменьшить">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Увеличить">+</button></div></div>`;}).join(""):'<p class="empty-cart">Корзина пока пуста.</p>';document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));localStorage.setItem("tg-cart",JSON.stringify(cart));}
function add(id){const x=cart.find(x=>x.id===id);if(x)x.qty++;else cart.push({id,qty:1});renderCart();}
function qty(id,delta){const x=cart.find(x=>x.id===id);if(x){x.qty+=delta;renderCart();}}
function toggleCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("overlay").classList.toggle("show",open);}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)add(Number(b.dataset.add));});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(b)qty(Number(b.dataset.qty),Number(b.dataset.delta));});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
search.addEventListener("input",renderProducts);document.getElementById("cartOpen").addEventListener("click",()=>toggleCart(true));document.getElementById("cartClose").addEventListener("click",()=>toggleCart(false));document.getElementById("overlay").addEventListener("click",()=>toggleCart(false));
document.getElementById("checkoutBtn").addEventListener("click",()=>alert(cart.length?"Это демонстрационный проект. Для настоящего заказа нужно подключить сервер и платёжную систему.":"Сначала добавьте товары в корзину."));
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("name").value.trim(),email=document.getElementById("email").value.trim(),message=document.getElementById("message").value.trim(),out=document.getElementById("formMessage");if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||message.length<5){out.textContent="Проверьте заполнение полей и адрес электронной почты.";return;}out.textContent="Спасибо, "+name+"! Форма проверена. Для отправки сообщения нужен сервер.";e.target.reset();});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
renderProducts();renderCart();