const products = [
 {id:'DhQymtzzRh8',name:'Blush & Bow',type:'romantic',desc:'Soft floral blush, a ruffled sweetheart bib and layered cream skirt.',date:'December 22 release'},
 {id:'DhMfEXZGK6K',name:'Midnight Picnic',type:'classic',desc:'Black-and-white polka dots, gingham tiers and a statement bow.',date:'December 20 release'},
 {id:'DhMe9zKmGy7',name:'Cranberry Cottage',type:'romantic',desc:'Rich red accents, delicate floral prints and a sweeping tiered skirt.',date:'December 20 release'},
 {id:'DhMe2Y-mEqo',name:'Cherry Sweetheart',type:'playful',desc:'Playful cherry print, cherry-red gingham and a generous side bow.',date:'December 20 release'},
 {id:'DhMevUbmLnl',name:'Bluebell Patchwork',type:'playful',desc:'Blue sweetheart bib, vintage floral patchwork and pom-pom detail.',date:'December 20 release'},
 {id:'DhMemjamEkJ',name:'Vanilla Lace',type:'romantic',desc:'Cream tones, soft blush floral layers and a delicate pom-pom hem.',date:'December 20 release'},
 {id:'DhMeboYGInj',name:'Heirloom Plaid',type:'classic',desc:'Cozy multicolor plaid, cream paneling and a decorative waist bow.',date:'December 20 release'}
];
const ig = 'https://www.instagram.com/milashandmadecreations/p/';
const grid=document.getElementById('products');
let selectedFilter='all';
function render(){
 grid.replaceChildren();
 for(const product of products.filter(p=>selectedFilter==='all'||p.type===selectedFilter)){
  const card=document.createElement('article');card.className='product-card';
  card.innerHTML='<a class="product-photo" target="_blank" rel="noopener"><img loading="lazy" alt=""></a><div class="product-info"><span class="product-label"></span><div class="product-title"><h3></h3></div><p></p><div class="product-stock">Sold out</div><button class="button outline" type="button">Request a remake</button></div>';
  const link=card.querySelector('a');link.href='aprons/'+product.name.toLowerCase().replaceAll('&','and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.html';link.removeAttribute('target');link.setAttribute('aria-label','View '+product.name+' apron details');
  const img=card.querySelector('img');img.src=product.id+'.jpg';img.alt=product.desc;
  card.querySelector('.product-label').textContent=product.date;
  const titleLink=document.createElement('a');titleLink.href=link.href;titleLink.textContent=product.name;card.querySelector('h3').append(titleLink);
  card.querySelector('p').textContent=product.desc;
  card.querySelector('button').onclick=()=>openRequest('Apron remake inquiry', 'Hi Mila’s! I love this handmade apron design: '+product.name+'.\nOriginal post: '+ig+product.id+'/\n\nI saw that this design is sold out. Could a similar one be commissioned? I am interested in '+document.getElementById('fulfillment').value.toLowerCase()+'. Could you share the price and timing? Thank you!');
  grid.append(card);
 }
}
for(const b of document.querySelectorAll('.filter')) b.onclick=()=>{selectedFilter=b.dataset.filter;for(const f of document.querySelectorAll('.filter')){f.classList.toggle('active',f===b);f.setAttribute('aria-pressed',f===b?'true':'false')}render()};
render();
const style=document.getElementById('style');
for(const p of products){const o=document.createElement('option');o.value=p.id;o.textContent=p.name;style.append(o)}
style.addEventListener('change',()=>{const p=products.find(p=>p.id===style.value);document.getElementById('customImg').src=p.id+'.jpg';document.getElementById('customImg').alt=p.desc;document.getElementById('inspiration').textContent=p.name+' · design inspiration'});
const dialog=document.getElementById('requestDialog'),msg=document.getElementById('message');
function openRequest(title,text){document.getElementById('dialogTitle').textContent=title;msg.value=text;document.getElementById('copyStatus').textContent='';dialog.showModal()}
document.getElementById('closeDialog').onclick=()=>dialog.close();
document.getElementById('customForm').addEventListener('submit',e=>{e.preventDefault();const p=products.find(p=>p.id===style.value);openRequest('Your custom apron request','Hi Mila’s! I would love to discuss a custom apron.\n\nFit: '+document.getElementById('size').value+'\nInspiration: '+p.name+' ('+ig+p.id+'/)\nDetails: '+document.getElementById('trim').value+'\nNotes: '+(document.getElementById('notes').value.trim()||'None yet')+'\nFulfillment: '+document.getElementById('fulfillment').value+'\n\nCould you confirm available fabrics, measurements, final pricing and estimated completion time? Thank you!')});
document.getElementById('wholesaleForm').addEventListener('submit',e=>{e.preventDefault();openRequest('Your boutique inquiry','Hello! I’m interested in a possible partnership with Mila’s Handmade Creations.\n\nBusiness: '+document.getElementById('store').value+'\nEmail: '+document.getElementById('buyer').value+'\nInterest: '+document.getElementById('model').value+'\nDetails: '+(document.getElementById('quantity').value.trim()||'To discuss')+'\n\nDo you offer wholesale, made-to-order arrangements, or boutique collaborations? I would love to learn about your terms, minimums, pricing and capacity. Thank you!')});
document.querySelector('[data-type="party"]').onclick=()=>openRequest('Your party décor inquiry','Hi Mila’s! I am interested in handmade party décor.\n\nEvent type: \nDate: \nColors / theme: \nItems needed: \n\nCould you share what is available and provide a quote? Thank you!');
document.getElementById('copyMessage').onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);document.getElementById('copyStatus').textContent='Copied! Paste it into an Instagram message when you’re ready.'}catch{msg.focus();msg.select();document.getElementById('copyStatus').textContent='Select and copy the highlighted message.'}};
const menu=document.querySelector('.menu-btn'),nav=document.getElementById('navlinks');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
