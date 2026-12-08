const translations={
uk:{announcement:"Безкоштовна консультація щодо індивідуального дизайну",catalog:"Каталог",cart:"Кошик",heroTitle:"ТВІЙ СТИЛЬ.<br>ТВОЇ ПРАВИЛА.<br><em>ТВІЙ LEON.</em>",heroSub:"Створюй власний образ. Обирай готові дизайни або персоналізуй одяг під себе.",shopNow:"Переглянути каталог",makeDesign:"Створити дизайн",collectionsTitle:"Обери свій напрям",collectionsDesc:"Чотири способи виразити себе. Один характер.",handPaintNav:"Ручний розпис",reviewsNav:"Відгуки",handPaintTitle:"РУЧНИЙ<br>РОЗПИС",handPaintDesc:"Одяг з унікальним ручним розписом.",reviewsHeading:"Відгуки покупців",reviewsDesc:"Фото та враження тих, хто вже обрав LEON OF PRINT.",blankDesc:"Чиста база. Твій стиль.",printDesc:"Готові дизайни з характером.",designDesc:"Твоя ідея. Твій принт.",featured:"Обрані товари",allProducts:"Усі категорії ↗",customTitle:"Створи річ,<br><em>якої ще немає.</em>",customDesc:"Завантаж зображення, додай власний текст і створи унікальний принт. Попередній перегляд — перед замовленням.",startDesign:"Почати створення ↗",customNote:"Макет можна налаштувати та завантажити для подальшого оформлення замовлення.",quality:"Якість у деталях",qualityDesc:"Речі, які хочеться носити.",identity:"Твоя індивідуальність",identityDesc:"Дизайн починається з тебе.",delivery:"Доставка по світу",deliveryDesc:"Україна та міжнародні замовлення.",footerLine:"Твій стиль. Твої правила. Твій LEON.",yourCart:"Твій кошик",emptyCart:"Поки що тут порожньо.",total:"Разом",checkout:"Перейти до оформлення",checkoutNote:"Передоплату вносять онлайн, залишок оплачується при отриманні.",garment:"ОБЕРИ РІЧ",garmentColor:"КОЛІР ВИРОБУ",tshirt:"Футболка",hoodie:"Худі",mug:"Кружка",mugProduct:"Кружка LEON Core",mugProductDesc:"Кераміка · Індивідуальний принт",uploadArt:"ЗАВАНТАЖ ЗОБРАЖЕННЯ",addText:"ДОДАЙ ТЕКСТ",printColor:"КОЛІР ПРИНТА",printSize:"РОЗМІР ПРИНТА",reset:"Скинути макет",downloadMockup:"Завантажити макет ↓",dragHint:"Перетягуй принт мишкою або пальцем, щоб змінити його розташування.",preview:"ПОПЕРЕДНІЙ ПЕРЕГЛЯД",previewNote:"Це попередній візуальний макет. Фінальний вигляд залежить від виробу та технології друку."},
en:{announcement:"Free consultation for your custom design",catalog:"Catalog",cart:"Cart",heroTitle:"YOUR STYLE.<br>YOUR RULES.<br><em>YOUR LEON.</em>",heroSub:"Create your own look. Choose ready-made designs or personalize apparel your way.",shopNow:"Explore collection",makeDesign:"Create a design",collectionsTitle:"Choose your direction",collectionsDesc:"Four ways to express yourself. One identity.",handPaintNav:"Hand painting",reviewsNav:"Reviews",handPaintTitle:"HAND<br>PAINTED",handPaintDesc:"Apparel with unique hand-painted artwork.",reviewsHeading:"Customer reviews",reviewsDesc:"Photos and stories from people who chose LEON OF PRINT.",blankDesc:"A clean base. Your style.",printDesc:"Ready-made designs with attitude.",designDesc:"Your idea. Your print.",featured:"Featured pieces",allProducts:"All categories ↗",customTitle:"Create a piece,<br><em>that doesn't exist yet.</em>",customDesc:"Upload an image, add your own text and create a unique print. Preview it before ordering.",startDesign:"Start creating ↗",customNote:"Customize your mockup and download it for the next ordering step.",quality:"Quality in details",qualityDesc:"Pieces you'll want to wear.",identity:"Your individuality",identityDesc:"Design starts with you.",delivery:"Worldwide delivery",deliveryDesc:"Ukraine and international orders.",footerLine:"Your style. Your rules. Your LEON.",yourCart:"Your cart",emptyCart:"Your cart is empty for now.",total:"Total",checkout:"Proceed to checkout",checkoutNote:"The prepayment is paid online, the rest on delivery.",garment:"CHOOSE A PRODUCT",garmentColor:"PRODUCT COLOR",tshirt:"T-shirt",hoodie:"Hoodie",mug:"Mug",mugProduct:"LEON Core Mug",mugProductDesc:"Ceramic · Custom print",uploadArt:"UPLOAD AN IMAGE",addText:"ADD TEXT",printColor:"PRINT COLOR",printSize:"PRINT SIZE",reset:"Reset design",downloadMockup:"Download mockup ↓",dragHint:"Drag the print with your mouse or finger to reposition it.",preview:"LIVE PREVIEW",previewNote:"This is a visual mockup. The final result depends on the garment and print technology."}
};
translations.uk.account="КАБІНЕТ";translations.en.account="ACCOUNT";
Object.assign(translations.uk,{coTitle:"Оформлення замовлення",coName:"Ім’я та прізвище",coPhone:"Телефон",coDelivery:"Доставка",coCity:"Місто",coAddress:"Відділення або адреса",coComment:"Коментар (необов’язково)",coPrepay:"Передоплата сьогодні",coRest:"Залишок при отриманні",coPay:"Сплатити передоплату",coNote:"Оплата карткою відбувається на захищеній сторінці WayForPay. Дані картки на цьому сайті не вводяться й не зберігаються.",payNotice:"Дякуємо! Ми перевіряємо оплату, підтвердження надійде на вашу пошту. Якщо оплата не пройшла, оформіть замовлення ще раз.",coMap:"Перевірити адресу на карті ↗"});
Object.assign(translations.en,{coTitle:"Checkout",coName:"Full name",coPhone:"Phone",coDelivery:"Delivery",coCity:"City",coAddress:"Branch or address",coComment:"Comment (optional)",coPrepay:"Prepayment today",coRest:"Balance on delivery",coPay:"Pay prepayment",coNote:"Card payment happens on the secure WayForPay page. Card details are never entered or stored on this site.",payNotice:"Thank you! We are confirming your payment and will email you. If the payment did not go through, please place the order again.",coMap:"Check the address on the map ↗"});
const $=s=>document.querySelector(s);
const lang=()=>$("#language").value;
const t=(uk,en)=>lang()==="uk"?uk:en;
const money=n=>"₴ "+Number(n||0).toLocaleString("uk-UA");
let cart=[];
try{const saved=JSON.parse(localStorage.getItem("leonCart")||"[]");if(Array.isArray(saved))cart=saved.filter(x=>x&&typeof x.name==="string").map(x=>({name:x.name,price:Number(x.price)||0}))}catch(e){}
function renderCart(){
  $("#cartCount").textContent=cart.length;
  $("#cartItems").innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-row"><span>${safeText(x.name)}</span><span class="cart-price">${money(x.price)} <button type="button" aria-label="Remove item" data-remove="${i}" style="background:none;border:0;color:#d9ad50;cursor:pointer;font-size:18px;margin-left:8px">×</button></span></div>`).join(""):`<p>${translations[lang()].emptyCart}</p>`;
  $("#cartTotal").textContent=money(cart.reduce((a,x)=>a+x.price,0));
  try{localStorage.setItem("leonCart",JSON.stringify(cart))}catch(e){}
}
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");
  if(add){cart.push({name:add.dataset.add,price:Number(add.dataset.price)||0});renderCart();add.textContent="✓";setTimeout(()=>add.textContent="+",700)}
  const rem=e.target.closest("[data-remove]");
  if(rem){cart.splice(+rem.dataset.remove,1);renderCart()}
});
function toggleCart(open){$("#cartDrawer").classList.toggle("open",open);$("#cartBackdrop").classList.toggle("open",open)}
$("#cartOpen").addEventListener("click",()=>toggleCart(true));$("#cartClose").addEventListener("click",()=>toggleCart(false));$("#cartBackdrop").addEventListener("click",()=>toggleCart(false));const mainNav=$("#mainNav"),menuBtn=$("#menuToggle");
function setMenu(open){mainNav.classList.toggle("show",open);menuBtn.setAttribute("aria-expanded",String(open))}
menuBtn.addEventListener("click",()=>setMenu(!mainNav.classList.contains("show")));
mainNav.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){toggleCart(false);closeAccount();closeCheckout();setMenu(false)}});
function applyLanguage(l){document.documentElement.lang=l;document.querySelectorAll("[data-i18n]").forEach(el=>{const val=translations[l][el.dataset.i18n];if(val)el.innerHTML=val});document.querySelectorAll("[data-en]").forEach(el=>{el.textContent=l==="en"?el.dataset.en:el.dataset.uk});renderCart();updatePrint();try{localStorage.setItem("leonLang",l)}catch(e){}}
$("#language").addEventListener("change",e=>applyLanguage(e.target.value));
$("#checkout").addEventListener("click",()=>{if(!cart.length){alert(t("Кошик порожній. Додайте товар, щоб продовжити.","Your cart is empty. Add an item to continue."));return}openCheckout()});

// Checkout: order is recorded with Netlify Forms, prepayment is paid on WayForPay (signed by a Netlify Function).
const checkoutPanel=$("#checkoutPanel"),checkoutBackdrop=$("#checkoutBackdrop"),checkoutForm=$("#checkoutForm"),coStatus=$("#coStatus");
let prepayAmount=250;
const cartTotal=()=>cart.reduce((a,x)=>a+x.price,0);
function setCoStatus(msg,isError){coStatus.textContent=msg||"";coStatus.classList.toggle("error",!!isError)}
function renderCheckoutSummary(){
  const total=cartTotal(),pre=Math.min(prepayAmount,total);
  $("#coItems").innerHTML=cart.map(x=>`<p><span>${safeText(x.name)}</span><span>${money(x.price)}</span></p>`).join("");
  $("#coTotal").textContent=money(total);$("#coPrepay").textContent=money(pre);$("#coRest").textContent=money(total-pre);
}
function openCheckout(){
  toggleCart(false);setCoStatus("");$("#coPay").disabled=false;renderCheckoutSummary();
  checkoutPanel.classList.add("open");checkoutBackdrop.classList.add("open");
  fetch("/.netlify/functions/create-payment").then(r=>r.ok?r.json():null).then(d=>{if(d&&d.prepay>0){prepayAmount=d.prepay;renderCheckoutSummary()}}).catch(()=>{});
  setTimeout(()=>checkoutForm.elements.name.focus({preventScroll:true}),50);
}
function closeCheckout(){checkoutPanel.classList.remove("open");checkoutBackdrop.classList.remove("open")}
$("#checkoutClose").addEventListener("click",closeCheckout);checkoutBackdrop.addEventListener("click",closeCheckout);
function postToGateway(pay){
  const f=document.createElement("form");f.method="POST";f.action=pay.action;
  Object.entries(pay.fields).forEach(([k,v])=>[].concat(v).forEach(val=>{const i=document.createElement("input");i.type="hidden";i.name=k;i.value=val;f.appendChild(i)}));
  document.body.appendChild(f);f.submit();
}
checkoutForm.addEventListener("submit",async e=>{
  e.preventDefault();
  if(!cart.length){setCoStatus(t("Кошик порожній.","Your cart is empty."),true);return}
  if(!checkoutForm.reportValidity())return;
  const btn=$("#coPay"),d=Object.fromEntries(new FormData(checkoutForm).entries());
  btn.disabled=true;setCoStatus(t("Готуємо оплату…","Preparing payment…"));
  try{
    const total=cartTotal();
    const res=await fetch("/.netlify/functions/create-payment",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:d.name,phone:d.phone,email:d.email,total})});
    const pay=await res.json().catch(()=>({}));
    if(!res.ok)throw new Error(pay.error||"http_"+res.status);
    const order=new URLSearchParams({"form-name":"order",mapLink:mapLinkFor(),"bot-field":d["bot-field"]||"",orderReference:pay.orderReference,name:d.name,phone:d.phone,email:d.email,delivery:d.delivery,city:d.city,address:d.address,comment:d.comment||"",items:cart.map(x=>`${x.name} — ${x.price}`).join("\n"),total:String(total),prepay:String(pay.amount),language:lang(),mapLink:mapLinkFor()});
    const saved=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:order});
    if(!saved.ok)throw new Error("order_not_saved");
    setCoStatus(t("Переходимо на сторінку оплати…","Redirecting to the payment page…"));
    postToGateway(pay);
  }catch(err){
    const msg=err.message==="not_configured"?t("Онлайн-оплата ще не налаштована. Напишіть нам: hello@leonofprint.com","Online payment is not set up yet. Please email hello@leonofprint.com"):err.message==="invalid_input"?t("Перевірте ім’я, телефон і email.","Please check your name, phone and email."):t("Не вдалося почати оплату. Спробуйте ще раз або напишіть: hello@leonofprint.com","Could not start the payment. Try again or email hello@leonofprint.com");
    setCoStatus(msg,true);btn.disabled=false;
  }
});

// Google Maps: address suggestions (Places API New) + "check on map" link. Suggestions turn on when config.js has a key.
const mapsKey=(window.LEON_CONFIG&&window.LEON_CONFIG.googleMapsKey)||"";
const cityInput=checkoutForm.elements.city,addressInput=checkoutForm.elements.address,mapLink=$("#coMapLink");
function mapLinkFor(){const a=addressInput.value.trim(),c=cityInput.value.trim(),q=(c&&a.toLowerCase().includes(c.toLowerCase())?[a]:[a,c]).filter(Boolean).join(", ");return q?"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q):""}
function updateMapLink(){const href=mapLinkFor();mapLink.hidden=!href;if(href)mapLink.href=href}
[cityInput,addressInput].forEach(i=>i.addEventListener("input",updateMapLink));
let placesPromise=null;
function loadPlaces(){
  const has=()=>window.google&&google.maps&&google.maps.importLibrary;
  if(!mapsKey&&!has())return Promise.resolve(null);
  if(placesPromise)return placesPromise;
  placesPromise=new Promise((resolve,reject)=>{
    const ready=()=>google.maps.importLibrary("places").then(resolve,reject);
    if(has())return ready();
    const s=document.createElement("script");
    s.src=`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(mapsKey)}&loading=async&language=uk&v=weekly`;
    s.async=true;s.onload=ready;s.onerror=()=>reject(new Error("maps_load"));document.head.appendChild(s);
  }).catch(()=>null);
  return placesPromise;
}
function attachGeo(input,opts){
  const list=document.createElement("ul");list.className="geo-list";list.hidden=true;list.setAttribute("role","listbox");input.parentElement.appendChild(list);
  let items=[],active=-1,token=null,timer=null,seq=0;
  const hide=()=>{list.hidden=true;active=-1;items=[]};
  const mark=()=>[...list.children].forEach((li,i)=>li.classList.toggle("active",i===active));
  function pick(i){const it=items[i];if(!it)return;input.value=opts.fill(it);token=null;hide();updateMapLink();if(opts.after)opts.after()}
  function render(){
    list.innerHTML=items.map((it,i)=>`<li role="option" data-i="${i}">${safeText(it.main)}<small>${safeText(it.sec)}</small></li>`).join("")+'<li class="geo-attr" aria-hidden="true">Powered by Google</li>';
    list.hidden=!items.length;active=-1;
  }
  async function search(){
    const value=input.value.trim(),my=++seq;
    if(value.length<2){hide();return}
    const lib=await loadPlaces();if(!lib||my!==seq)return;
    try{
      token=token||new lib.AutocompleteSessionToken();
      const req={input:opts.query(value),sessionToken:token,language:lang()==="en"?"en":"uk"};
      if(!/International|Міжнародна/.test(checkoutForm.elements.delivery.value))req.includedRegionCodes=["ua"];
      if(opts.types)req.includedPrimaryTypes=opts.types;
      const {suggestions}=await lib.AutocompleteSuggestion.fetchAutocompleteSuggestions(req);
      if(my!==seq)return;
      items=(suggestions||[]).filter(s=>s.placePrediction).slice(0,5).map(s=>{const p=s.placePrediction;return{main:p.mainText?.text||p.text.toString(),sec:p.secondaryText?.text||"",full:p.text.toString()}});
      render();
    }catch(e){hide()}
  }
  input.addEventListener("input",()=>{clearTimeout(timer);if(!mapsKey&&!(window.google&&google.maps))return;input.setAttribute("autocomplete","off");timer=setTimeout(search,250)});
  input.addEventListener("keydown",e=>{
    if(list.hidden)return;
    if(e.key==="ArrowDown"){e.preventDefault();active=(active+1)%items.length;mark()}
    else if(e.key==="ArrowUp"){e.preventDefault();active=(active-1+items.length)%items.length;mark()}
    else if(e.key==="Enter"&&active>=0){e.preventDefault();pick(active)}
    else if(e.key==="Escape"){e.stopPropagation();hide()}
  });
  input.addEventListener("blur",()=>setTimeout(hide,150));
  list.addEventListener("mousedown",e=>{const li=e.target.closest("li[data-i]");if(li){e.preventDefault();pick(Number(li.dataset.i))}});
}
attachGeo(cityInput,{types:["locality"],query:v=>v,fill:it=>it.main,after:()=>addressInput.focus()});
attachGeo(addressInput,{query:v=>[cityInput.value.trim(),v].filter(Boolean).join(", "),fill:it=>it.full.replace(/,\s*(Україна|Ukraine)(,\s*\d+)?$/,"")});
const payNotice=$("#payNotice");
$("#payNoticeClose").addEventListener("click",()=>{payNotice.hidden=true});
if(new URLSearchParams(location.search).get("payment")==="return"){payNotice.hidden=false;history.replaceState(null,"",location.pathname)}

// LEON DESIGN in-browser mockup editor
const garment=$("#previewGarment"), printArea=$("#printArea"), artwork=$("#uploadedArtwork"), textField=$("#designText"), printSize=$("#printSize"), sizeValue=$("#sizeValue");
let printColor="#d9ad50", garmentColor="#17191d", artUrl=null, dragOffset=null, printPosition={x:50,y:43}, printWidthCm=35, printHeightCm=45;
function updatePrint(){
  const scale=Math.max(10,Math.min(100,Number(printSize.value)||100));printSize.value=String(scale);
  printWidthCm=Math.max(1,Math.min(35,Number(printWidthCm)||35));printHeightCm=Math.max(1,Math.min(45,Number(printHeightCm)||45));
  const fmt=v=>v.toFixed(1).replace(/\.0$/,""),w=printWidthCm*scale/100,h=printHeightCm*scale/100,mug=$("#garmentType").value==="mug";
  sizeValue.textContent=`${fmt(w)} × ${fmt(h)} ${t("см","cm")}`;
  const dimLabel=document.querySelector("#printDimensions");
  if(dimLabel)dimLabel.textContent=t(`Ширина ${fmt(w)} см · Висота ${fmt(h)} см`,`Width ${fmt(w)} cm · Height ${fmt(h)} cm`)+(mug?t(" · розмір для одягу"," · apparel size"):"");
  printArea.style.left=printPosition.x+"%";printArea.style.top=printPosition.y+"%";printArea.style.transform=`translate(-50%,-50%) scale(${scale/100})`;
  $("#previewText").textContent=textField.value.trim();$("#previewText").style.color=printColor;
}
textField.addEventListener("input",updatePrint);printSize.addEventListener("input",updatePrint);
let garmentColorChosen=false;
function applyGarmentColor(){const mug=$("#garmentType").value==="mug";garment.style.background=(mug||!garmentColorChosen)?"":`linear-gradient(110deg,${shadeColor(garmentColor,-18)},${garmentColor} 50%,${shadeColor(garmentColor,-12)})`}
$("#garmentType").addEventListener("change",e=>{const type=e.target.value;garment.classList.toggle("hoodie-shape",type==="hoodie");garment.classList.toggle("tee-shape",type==="tee");garment.classList.toggle("mug-shape",type==="mug");document.querySelector("#garmentColorOptions").style.display=type==="mug"?"none":"flex";applyGarmentColor();updatePrint()});
document.querySelectorAll(".garment-color").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".garment-color").forEach(x=>x.classList.remove("selected"));btn.classList.add("selected");garmentColor=btn.dataset.garmentColor;garmentColorChosen=true;applyGarmentColor()}));
function shadeColor(hex,percent){const n=parseInt(hex.slice(1),16),t=percent<0?0:255,p=Math.abs(percent)/100;const R=n>>16,G=n>>8&255,B=n&255;return `rgb(${Math.round((t-R)*p+R)},${Math.round((t-G)*p+G)},${Math.round((t-B)*p+B)})`;}
$("#artUpload").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;if(!file.type.startsWith("image/")){alert(t("Оберіть файл зображення.","Please choose an image file."));return}if(artUrl)URL.revokeObjectURL(artUrl);artUrl=URL.createObjectURL(file);artwork.src=artUrl;artwork.hidden=false;$("#previewText").style.display="none";});
textField.addEventListener("input",()=>{$("#previewText").style.display=artwork.hidden?"block":"none"});
document.querySelectorAll(".color-dot").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".color-dot").forEach(x=>x.classList.remove("selected"));btn.classList.add("selected");printColor=btn.dataset.color;updatePrint()}));
printArea.addEventListener("pointerdown",e=>{e.preventDefault();printArea.setPointerCapture(e.pointerId);dragOffset={x:e.clientX,y:e.clientY,startX:printPosition.x,startY:printPosition.y}});
printArea.addEventListener("pointermove",e=>{if(!dragOffset)return;const r=garment.getBoundingClientRect();printPosition.x=Math.max(18,Math.min(82,dragOffset.startX+(e.clientX-dragOffset.x)/r.width*100));printPosition.y=Math.max(12,Math.min(84,dragOffset.startY+(e.clientY-dragOffset.y)/r.height*100));updatePrint()});
function stopDrag(){dragOffset=null}printArea.addEventListener("pointerup",stopDrag);printArea.addEventListener("pointercancel",stopDrag);
$("#resetDesign").addEventListener("click",()=>{textField.value="YOUR DESIGN";$("#artUpload").value="";if(artUrl)URL.revokeObjectURL(artUrl);artUrl=null;artwork.hidden=true;artwork.removeAttribute("src");$("#previewText").style.display="block";printSize.value=100;printColor="#d9ad50";printPosition={x:50,y:43};garmentColor="#17191d";garmentColorChosen=false;document.querySelectorAll(".garment-color").forEach((x,i)=>x.classList.toggle("selected",i===0));applyGarmentColor();document.querySelectorAll(".color-dot").forEach(x=>x.classList.toggle("selected",x.dataset.color===printColor));updatePrint()});
$("#focusCustomizer").addEventListener("click",()=>{$("#designer").scrollIntoView({behavior:"smooth",block:"center"});$("#artUpload").focus({preventScroll:true})});
$("#downloadDesign").addEventListener("click",()=>{const canvas=document.createElement("canvas");canvas.width=900;canvas.height=1100;const ctx=canvas.getContext("2d");ctx.fillStyle="#090d17";ctx.fillRect(0,0,900,1100);const isMug=$("#garmentType").value==="mug";ctx.fillStyle=isMug?"#eeeae1":(garmentColorChosen?garmentColor:"#171f2e");ctx.strokeStyle="#b88d43";ctx.lineWidth=4;if(isMug){ctx.beginPath();ctx.roundRect(220,300,430,500,42);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(680,545,100,155,0,Math.PI*1.5,Math.PI*.5);ctx.stroke();}else{ctx.beginPath();ctx.moveTo(260,150);ctx.lineTo(365,105);ctx.lineTo(535,105);ctx.lineTo(640,150);ctx.lineTo(790,310);ctx.lineTo(680,430);ctx.lineTo(615,370);ctx.lineTo(615,980);ctx.lineTo(285,980);ctx.lineTo(285,370);ctx.lineTo(220,430);ctx.lineTo(110,310);ctx.closePath();ctx.fill();ctx.stroke();}const draw=()=>{const x=450+(printPosition.x-50)*(isMug?3.8:4.2),y=(isMug?550:540)+(printPosition.y-43)*(isMug?4.2:5.2);const scale=Number(printSize.value)/100;if(!artwork.hidden&&artwork.complete){const max=220*scale;let w=artwork.naturalWidth,h=artwork.naturalHeight;const ratio=Math.min(max/w,max/h);w*=ratio;h*=ratio;ctx.drawImage(artwork,x-w/2,y-h/2,w,h)}else{ctx.fillStyle=printColor;ctx.textAlign="center";ctx.font=`bold ${42*scale}px Arial`;ctx.fillText(textField.value.trim()||"YOUR DESIGN",x,y,400)}};if(!artwork.hidden&&!artwork.complete){artwork.onload=()=>{draw();save()};return}draw();save();function save(){const a=document.createElement("a");a.download="leon-design-mockup.png";a.href=canvas.toDataURL("image/png");a.click()}});
updatePrint();renderCart();

// Customer account and admin dashboard: browser-only demo; production persistence requires backend.
const accountPanel=document.querySelector('#accountPanel');
const accountBackdrop=document.querySelector('#accountBackdrop');
const accountGate=document.querySelector('#accountGate');
const customerDashboard=document.querySelector('#customerDashboard');
const adminDashboard=document.querySelector('#adminDashboard');
const demoStore={
  products:[
    {name:'Худі LEON Core',price:1890,category:'LEON PRINT',type:'regular',sizes:{XS:{active:true,stock:0},S:{active:true,stock:2},M:{active:true,stock:4},L:{active:true,stock:3},XL:{active:true,stock:1},XXL:{active:false,stock:0}},colors:['Чорний'],stock:10},
    {name:'Футболка Rules',price:890,category:'LEON PRINT',type:'regular',sizes:{S:{active:true,stock:2},M:{active:true,stock:5},L:{active:true,stock:4},XL:{active:true,stock:1}},colors:['Чорний','Білий'],stock:12},
    {name:'Світшот Limited',price:1590,category:'LEON PRINT',type:'regular',sizes:{M:{active:true,stock:2},L:{active:true,stock:2},XL:{active:false,stock:0}},colors:['Чорний'],stock:4},
    {name:'Кружка LEON Core',price:390,category:'LEON PRINT',type:'regular',sizes:{'Без розміру':{active:true,stock:8}},colors:['Білий'],stock:8}
  ], reviews:[], production:{customPrintMin:3,customPrintMax:5,handPaintMin:5,handPaintMax:10,printWidthCm:35,printHeightCm:45}
};
demoStore.slogans={};
let demoProducts=demoStore.products, demoReviews=demoStore.reviews;
try{const saved=JSON.parse(localStorage.getItem('leonAdminDemo')||'null');if(saved){if(Array.isArray(saved.products))demoProducts=saved.products;if(Array.isArray(saved.reviews))demoReviews=saved.reviews;if(saved.production)demoStore.production={...demoStore.production,...saved.production};if(saved.slogans&&typeof saved.slogans==='object')demoStore.slogans=saved.slogans;}}catch(e){}
printWidthCm=Number(demoStore.production.printWidthCm)||35;printHeightCm=Number(demoStore.production.printHeightCm)||45;
function persistDemo(){try{localStorage.setItem('leonAdminDemo',JSON.stringify({products:demoProducts,reviews:demoReviews,production:demoStore.production,slogans:demoStore.slogans}))}catch(e){alert(t('Сховище браузера переповнене. Спробуйте фото меншого розміру.','Browser storage is full. Try a smaller photo.'))}renderCatalog()}

// Catalog follows the admin product list: removed products are hidden, new products are added to the grid.
function renderCatalog(){
  const grid=document.querySelector(".product-grid");if(!grid)return;
  grid.querySelectorAll(".product.generated").forEach(el=>el.remove());
  const known=new Set();
  grid.querySelectorAll(".product:not(.generated)").forEach(card=>{
    const name=card.querySelector("[data-add]")?.dataset.add;known.add(name);
    card.hidden=!demoProducts.some(p=>p.name===name);
  });
  demoProducts.filter(p=>!known.has(p.name)).forEach(p=>{
    const inStock=(Number(p.stock)||0)>0,initials=safeText(String(p.name).trim().slice(0,2).toUpperCase());
    const el=document.createElement("article");el.className="product generated";
    el.innerHTML=`<div class="product-image tee"><div class="garment"><b>${initials}</b><small>${safeText(p.category)}</small></div><button class="quick-add" type="button" data-add="${safeText(p.name)}" data-price="${Number(p.price)||0}" ${inStock?"":"disabled"} aria-label="${safeText(p.name)}">${inStock?"+":"–"}</button></div><div class="product-info"><div><h3>${safeText(p.name)}</h3><p>${safeText((p.colors||[]).join(", ")||p.category)}${inStock?"":" · "+t("Немає в наявності","Out of stock")}</p></div><strong>${money(p.price)}</strong></div>`;
    grid.appendChild(el);
  });
}
function safeText(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function openAccount(){accountPanel.classList.add('open');accountBackdrop.classList.add('open');if(typeof refreshAccountView==='function')refreshAccountView()}
function closeAccount(){accountPanel.classList.remove('open');accountBackdrop.classList.remove('open')}
function showAccount(view){accountGate.hidden=view!=='gate';customerDashboard.hidden=view!=='customer';adminDashboard.hidden=view!=='admin';document.querySelector('#adminLogin').hidden=view!=='adminLogin';}
$('#accountOpen').addEventListener('click',openAccount);$('#accountClose').addEventListener('click',closeAccount);accountBackdrop.addEventListener('click',closeAccount);
const typeLabels={regular:'Звичайний товар',handpaint:'Ручний розпис',customprint:'Принт на замовлення'};
function renderAdminProducts(){
  $('#adminProductCount').textContent=demoProducts.length;
  $('#adminProductList').innerHTML=demoProducts.map((p,i)=>`<div class="admin-product-card"><div class="admin-product-row"><span><strong>${safeText(p.name)}</strong> · ₴ ${Number(p.price).toLocaleString('uk-UA')}<br><small>${safeText(p.category)} · ${typeLabels[p.type]||typeLabels.regular} · Залишок: ${Number(p.stock)||0}</small><br><small>Кольори: ${safeText((p.colors||[]).join(', ')||'—')}</small></span><button type="button" data-demo-delete="${i}">Видалити</button></div><div class="size-stock-list"><b>Розміри та залишки</b>${Object.entries(p.sizes||{}).map(([size,v])=>`<div class="size-stock-row"><label><input type="checkbox" data-size-active="${i}" data-size="${safeText(size)}" ${v.active?'checked':''}> ${safeText(size)}</label><label>К-сть <input type="number" min="0" value="${Number(v.stock)||0}" data-size-stock="${i}" data-size="${safeText(size)}"></label></div>`).join('')}</div></div>`).join('')||'<p class="account-muted">Товарів поки немає.</p>';
}
$('#addProduct').addEventListener('click',()=>{
  const name=$('#newProductName').value.trim(),price=Number($('#newProductPrice').value),category=$('#newProductCategory').value,type=$('#newProductType').value,stock=Math.max(0,Number($('#newProductStock').value)||0);
  if(!name||!Number.isFinite(price)||price<0){alert('Вкажіть назву та коректну ціну товару.');return;}
  const sizes={};$('#newProductSizes').value.split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>sizes[x]={active:true,stock:0});if(!Object.keys(sizes).length)sizes['Без розміру']={active:true,stock};
  demoProducts.push({name,price,category,type,stock,sizes,colors:$('#newProductColors').value.split(',').map(x=>x.trim()).filter(Boolean)});
  ['newProductName','newProductPrice'].forEach(id=>$('#'+id).value='');persistDemo();renderAdminProducts();
});
$('#adminProductList').addEventListener('click',e=>{const b=e.target.closest('[data-demo-delete]');if(!b)return;demoProducts.splice(Number(b.dataset.demoDelete),1);persistDemo();renderAdminProducts()});
$('#adminProductList').addEventListener('change',e=>{const el=e.target;if(!el.matches('[data-size-active]'))return;const p=demoProducts[Number(el.dataset.sizeActive)],v=p?.sizes?.[el.dataset.size];if(v){v.active=el.checked;persistDemo()}});
$('#adminProductList').addEventListener('change',e=>{const el=e.target;if(!el.matches('[data-size-stock]'))return;const p=demoProducts[Number(el.dataset.sizeStock)],v=p?.sizes?.[el.dataset.size];if(v){v.stock=Math.max(0,Number(el.value)||0);p.stock=Object.values(p.sizes).reduce((a,x)=>a+(Number(x.stock)||0),0);persistDemo();renderAdminProducts()}});
function loadProductionSettings(){Object.entries(demoStore.production).forEach(([k,v])=>{const el=$('#'+k);if(el)el.value=v});printWidthCm=Number(demoStore.production.printWidthCm)||35;printHeightCm=Number(demoStore.production.printHeightCm)||45;updatePrint()}
$('#saveProduction').addEventListener('click',()=>{const keys=['customPrintMin','customPrintMax','handPaintMin','handPaintMax','printWidthCm','printHeightCm'];const vals={};for(const k of keys){const n=Number($('#'+k).value);if(!Number.isFinite(n)||n<0||(['printWidthCm','printHeightCm'].includes(k)&&n===0)|| (k==='printWidthCm'&&n>35) || (k==='printHeightCm'&&n>45)){alert('Максимальний розмір принта — 35 см завширшки та 45 см заввишки. Зменште значення.');return;}vals[k]=n;}if(vals.customPrintMin>vals.customPrintMax||vals.handPaintMin>vals.handPaintMax){alert('Мінімальний термін не може бути більшим за максимальний.');return;}demoStore.production=vals;printWidthCm=vals.printWidthCm;printHeightCm=vals.printHeightCm;persistDemo();updatePrint();alert('Демо: терміни та розміри нанесення збережено в цьому браузері.')});
function renderAdminReviews(){
  $('#adminReviewCount').textContent=demoReviews.length;
  $('#adminReviewList').innerHTML=demoReviews.map((r,i)=>`<div class="admin-review-row">${r.photo?`<img src="${r.photo}" alt="Фото до відгуку">`:''}<div><strong>${safeText(r.author)}</strong><div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><p>${safeText(r.text)}</p><small>${r.published?'Опубліковано':'Приховано'}</small></div><div class="review-actions"><button type="button" data-review-toggle="${i}">${r.published?'Приховати':'Опублікувати'}</button><button type="button" data-review-delete="${i}">Видалити</button></div></div>`).join('')||'<p class="account-muted">Відгуків поки немає.</p>';
  renderPublicReviews();
}
function renderPublicReviews(){const published=demoReviews.filter(r=>r.published);$('#publicReviewList').innerHTML=published.length?published.map(r=>`<article class="public-review-card">${r.photo?`<img src="${r.photo}" alt="Фото від покупця">`:''}<div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><h3>${safeText(r.author)}</h3><p>${safeText(r.text)}</p></article>`).join(''):'<p class="account-muted">Відгуки покупців з’являться тут після публікації.</p>'}
$('#addReview').addEventListener('click',()=>{const author=$('#reviewAuthor').value.trim(),text=$('#reviewText').value.trim(),rating=Number($('#reviewRating').value),file=$('#reviewPhoto').files[0];if(!author||!text){alert('Вкажіть ім’я покупця та текст відгуку.');return;}const save=photo=>{demoReviews.unshift({author,text,rating,photo,published:$('#reviewPublished').checked});persistDemo();renderAdminReviews();$('#reviewAuthor').value='';$('#reviewText').value='';$('#reviewPhoto').value=''};if(file){if(!file.type.startsWith('image/')){alert('Оберіть файл зображення.');return;}if(file.size>1500000){alert('Для демо оберіть фото до 1,5 МБ. У production фото завантажуватимуться на сервер.');return;}const reader=new FileReader();reader.onload=()=>save(reader.result);reader.readAsDataURL(file)}else save('')});
$('#adminReviewList').addEventListener('click',e=>{const t=e.target.closest('[data-review-toggle]'),d=e.target.closest('[data-review-delete]');if(t){const r=demoReviews[Number(t.dataset.reviewToggle)];r.published=!r.published;}else if(d){demoReviews.splice(Number(d.dataset.reviewDelete),1)}else return;persistDemo();renderAdminReviews()});
document.querySelectorAll('[data-admin-tab]').forEach(btn=>btn.addEventListener('click',()=>{const map={products:'#adminProducts',orders:'#adminOrders',content:'#adminContent',settings:'#adminSettings',production:'#adminProduction',reviews:'#adminReviews'};document.querySelectorAll('.admin-section').forEach(el=>el.hidden=true);document.querySelector(map[btn.dataset.adminTab]).hidden=false;}));
$('#saveCommerceSettings').addEventListener('click',()=>alert('Демо: вибір способів оплати й доставки позначено. Реальне збереження та інтеграція потребують backend і договорів/API перевізників та платіжного провайдера.'));
$('#saveSlogans').addEventListener('click',()=>{
  const uk=$('#sloganUk').value.trim(),en=$('#sloganEn').value.trim();
  if(uk){translations.uk.footerLine=uk;demoStore.slogans.uk=uk}
  if(en){translations.en.footerLine=en;demoStore.slogans.en=en}
  persistDemo();applyLanguage(lang());
  alert('Демо: текст оновлено та збережено в цьому браузері. Для публікації для всіх відвідувачів потрібен backend.');
});

// Init (runs last, after every function and variable above exists)
if(demoStore.slogans.uk)translations.uk.footerLine=demoStore.slogans.uk;
if(demoStore.slogans.en)translations.en.footerLine=demoStore.slogans.en;
$('#sloganUk').value=translations.uk.footerLine||$('#sloganUk').value;
$('#sloganEn').value=translations.en.footerLine||$('#sloganEn').value;
try{const l=localStorage.getItem('leonLang');if(l&&translations[l])$('#language').value=l}catch(e){}
applyLanguage(lang());renderCatalog();renderPublicReviews();


// ===== Accounts: customers (Supabase Auth) + hidden admin entrance (Netlify Function) =====
const cfg=window.LEON_CONFIG||{};
let sb=null,sbUser=null,authMode="login";
const authForm=$("#authForm"),authStatus=$("#authStatus"),newPassForm=$("#newPassForm");
function setStatus(el,msg,isError){el.textContent=msg||"";el.classList.toggle("error",!!isError)}
function authMsg(e){
  const m=String(e&&(e.message||e.msg)||"").toLowerCase(),code=e&&e.code;
  if(m.includes("invalid login"))return t("Невірний email або пароль.","Wrong email or password.");
  if(m.includes("email not confirmed"))return t("Підтвердіть email: ми надіслали лист із посиланням.","Please confirm your email: we sent you a link.");
  if(m.includes("already registered")||m.includes("already been registered"))return t("Користувач із таким email уже існує. Спробуйте увійти.","This email is already registered. Try signing in.");
  if(m.includes("password")&&(m.includes("least")||m.includes("weak")||m.includes("short")||m.includes("different")))return t("Пароль занадто простий, короткий або збігається зі старим (мінімум 8 символів).","Password is too weak, too short or the same as before (min 8 characters).");
  if(m.includes("rate limit")||m.includes("too many")||code==="over_email_send_rate_limit")return t("Забагато спроб. Зачекайте кілька хвилин.","Too many attempts. Please wait a few minutes.");
  if(m.includes("failed to fetch")||m.includes("network"))return t("Немає зв’язку із сервером. Перевірте інтернет.","No connection to the server. Check your internet.");
  return t("Не вдалося виконати дію. Спробуйте ще раз.","Something went wrong. Please try again.");
}
function loadSupabase(){
  return new Promise(res=>{
    if(window.supabase&&window.supabase.createClient)return res(window.supabase);
    const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.0/dist/umd/supabase.js";
    s.onload=()=>res(window.supabase||null);s.onerror=()=>res(null);document.head.appendChild(s);
  });
}
function setAuthMode(mode){
  authMode=mode;
  document.querySelectorAll("[data-auth-tab]").forEach(b=>b.classList.toggle("active",b.dataset.authTab===mode));
  $("#authNameWrap").hidden=mode!=="signup";$("#authForgot").hidden=mode==="signup";
  authForm.elements.password.autocomplete=mode==="signup"?"new-password":"current-password";
  $("#authSubmit").textContent=mode==="signup"?t("Створити акаунт","Create account"):t("Увійти","Sign in");
  setStatus(authStatus,"");
}
document.querySelectorAll("[data-auth-tab]").forEach(b=>b.addEventListener("click",()=>setAuthMode(b.dataset.authTab)));
$("#language").addEventListener("change",()=>setAuthMode(authMode));

function fillProfile(){
  if(!sbUser)return;
  const m=sbUser.user_metadata||{},cf=checkoutForm.elements;
  $("#profileName").value=m.name||"";$("#profileEmail").value=sbUser.email||"";$("#profilePhone").value=m.phone||"";
  if(!cf.name.value)cf.name.value=m.name||"";if(!cf.email.value)cf.email.value=sbUser.email||"";if(!cf.phone.value)cf.phone.value=m.phone||"";
}
function refreshAccountView(){
  if(!adminDashboard.hidden||!$("#adminLogin").hidden)return;
  showAccount(sbUser?"customer":"gate");
}
function busy(btn,on){btn.disabled=on}
authForm.addEventListener("submit",async e=>{
  e.preventDefault();if(!sb)return;
  const f=new FormData(authForm),email=String(f.get("email")||"").trim(),password=String(f.get("password")||""),name=String(f.get("name")||"").trim(),btn=$("#authSubmit");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return setStatus(authStatus,t("Введіть правильний email.","Enter a valid email."),true);
  if(password.length<8)return setStatus(authStatus,t("Пароль має містити щонайменше 8 символів.","Password must be at least 8 characters."),true);
  if(authMode==="signup"&&!name)return setStatus(authStatus,t("Вкажіть ім’я.","Please enter your name."),true);
  busy(btn,true);setStatus(authStatus,t("Зачекайте…","Please wait…"));
  try{
    if(authMode==="signup"){
      const {data,error}=await sb.auth.signUp({email,password,options:{data:{name},emailRedirectTo:location.origin}});
      if(error)throw error;
      if(data.user&&Array.isArray(data.user.identities)&&data.user.identities.length===0)throw {message:"already registered"};
      if(!data.session){setStatus(authStatus,t("Ми надіслали лист для підтвердження email. Відкрийте посилання з листа, потім увійдіть.","We emailed you a confirmation link. Open it, then sign in."));setAuthMode("login");setStatus(authStatus,t("Ми надіслали лист для підтвердження email. Відкрийте посилання з листа, потім увійдіть.","We emailed you a confirmation link. Open it, then sign in."))}
    }else{
      const {error}=await sb.auth.signInWithPassword({email,password});if(error)throw error;
      setStatus(authStatus,"");authForm.reset();
    }
  }catch(err){setStatus(authStatus,authMsg(err),true)}
  finally{busy(btn,false)}
});
$("#authForgot").addEventListener("click",async()=>{
  if(!sb)return;const email=String(authForm.elements.email.value||"").trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return setStatus(authStatus,t("Введіть email, на який зареєстровано акаунт.","Enter the email of your account."),true);
  const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin});
  setStatus(authStatus,error?authMsg(error):t("Якщо такий акаунт існує, ми надіслали лист для скидання пароля.","If this account exists, we emailed a password reset link."),!!error);
});
$("#authGoogle").addEventListener("click",async()=>{
  if(!sb)return;const {error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin}});
  if(error)setStatus(authStatus,authMsg(error),true);
});
newPassForm.addEventListener("submit",async e=>{
  e.preventDefault();if(!sb)return;const st=$("#newPassStatus"),pw=String(newPassForm.elements.password.value||"");
  if(pw.length<8)return setStatus(st,t("Пароль має містити щонайменше 8 символів.","Password must be at least 8 characters."),true);
  const {error}=await sb.auth.updateUser({password:pw});
  if(error)return setStatus(st,authMsg(error),true);
  newPassForm.reset();newPassForm.hidden=true;authForm.hidden=false;$(".dash-tabs.two").hidden=false;setStatus(st,"");showAccount("customer");
});
$("#saveProfile").addEventListener("click",async()=>{
  const st=$("#profileStatus");if(!sb||!sbUser)return;
  const {error}=await sb.auth.updateUser({data:{name:$("#profileName").value.trim(),phone:$("#profilePhone").value.trim()}});
  setStatus(st,error?authMsg(error):t("Збережено.","Saved."),!!error);
});
$("#logoutCustomer").addEventListener("click",async()=>{if(sb)await sb.auth.signOut();sbUser=null;showAccount("gate")});

async function initAuth(){
  const on=!!(cfg.supabaseUrl&&cfg.supabaseAnonKey);
  $("#authOn").hidden=!on;$("#authOff").hidden=on;setAuthMode("login");
  if(!on)return;
  const lib=await loadSupabase();
  if(!lib){$("#authOn").hidden=true;$("#authOff").hidden=false;return}
  sb=lib.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  $("#authGoogle").hidden=!cfg.googleLogin;
  sb.auth.onAuthStateChange((event,session)=>{
    sbUser=session?session.user:null;
    if(sbUser)fillProfile();
    if(event==="SIGNED_IN"&&!accountGate.hidden)showAccount("customer");
    if(event==="SIGNED_OUT")showAccount("gate");
    if(event==="PASSWORD_RECOVERY"){openAccount();showAccount("gate");authForm.hidden=true;$(".dash-tabs.two").hidden=true;newPassForm.hidden=false}
  });
}

// Hidden admin entrance: open  https://your-site/#leon-admin  (name is set in config.js). Real check happens on the server.
const adminFn="/.netlify/functions/admin-auth",adminStatus=$("#adminStatus");
const adminCall=(method,body)=>fetch(adminFn,{method,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
async function isAdminSession(){try{const r=await adminCall("GET");return r.ok&&!!(await r.json()).admin}catch(e){return false}}
function showAdmin(){showAccount("admin");renderAdminProducts();renderAdminReviews();loadProductionSettings()}
async function enterAdmin(){
  openAccount();showAccount("adminLogin");setStatus(adminStatus,"");$("#adminPassword").value="";
  if(await isAdminSession())showAdmin();else $("#adminPassword").focus();
}
function checkAdminHash(){if(location.hash==="#"+(cfg.adminHash||"leon-admin")){history.replaceState(null,"",location.pathname+location.search);enterAdmin()}}
window.addEventListener("hashchange",checkAdminHash);
$("#adminLoginForm").addEventListener("submit",async e=>{
  e.preventDefault();const pw=$("#adminPassword").value;if(!pw)return setStatus(adminStatus,"Введіть пароль.",true);
  const btn=e.submitter||$("#adminLoginForm button[type=submit]");btn.disabled=true;setStatus(adminStatus,"Перевірка…");
  try{
    const r=await adminCall("POST",{password:pw});
    if(r.ok){$("#adminPassword").value="";setStatus(adminStatus,"");showAdmin()}
    else setStatus(adminStatus,r.status===401?"Невірний пароль.":r.status===429?"Забагато спроб. Спробуйте за 15 хвилин.":r.status===503?"Вхід адміністратора ще не налаштовано на сервері (змінна ADMIN_PASSWORD).":"Не вдалося увійти. Спробуйте ще раз.",true);
  }catch(err){setStatus(adminStatus,"Немає зв’язку із сервером.",true)}
  finally{btn.disabled=false}
});
$("#adminCancel").addEventListener("click",()=>{showAccount("gate");closeAccount()});
$("#logoutAdmin").addEventListener("click",async()=>{try{await adminCall("DELETE")}catch(e){}showAccount("gate");closeAccount()});

initAuth();checkAdminHash();
