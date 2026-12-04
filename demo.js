const folders={
 pro:{name:'Work',color:'#ffd600',cards:[{name:'Colleagues',role:'Let’s work together.',links:['Work email','Team calendar']},{name:'Networking',role:'Freelance designer',links:['LinkedIn','Portfolio','Book a call']},{name:'Job interviews',role:'Selected work & experience',links:['Résumé','Selected projects','Email']}]},
 perso:{name:'Personal',color:'#edb6cf',cards:[{name:'Friends',role:'Always up for a coffee.',links:['WhatsApp','Instagram']}]},
 creator:{name:'Creator',color:'#c6c0ef',cards:[{name:'My content',role:'Design, ideas & inspiration.',links:['YouTube','TikTok','Instagram']},{name:'Collaborations',role:'Let’s create something together.',links:['Media kit','Email','Book a call']}]}
};
let currentFolder='pro';
const picker=document.querySelector('#fast-select');
function selectFast(index){const folder=folders[currentFolder],card=folder.cards[index];document.querySelector('#card-type').textContent=card.name.toUpperCase();document.querySelector('#card-role').textContent=card.role;document.querySelector('.fast-card').style.background=folder.color;document.querySelector('#profile').style.color=folder.color;document.querySelector('#card-links').replaceChildren(...card.links.map(label=>{const span=document.createElement('span');span.textContent=label;return span}));document.querySelector('#qr-panel').hidden=true;document.querySelector('#share').textContent='Show my QR code';document.querySelector('#share').setAttribute('aria-expanded','false');document.querySelector('#share').setAttribute('aria-label','Show QR code for '+card.name)}
function choose(mode){currentFolder=mode;const folder=folders[mode];document.querySelector('#folder-caption').textContent=folder.name.toUpperCase()+' · '+folder.cards.length+(folder.cards.length===1?' FAST':' FASTS');picker.replaceChildren(...folder.cards.map((card,i)=>{const option=document.createElement('option');option.value=i;option.textContent=card.name;return option}));document.querySelectorAll('[data-mode]').forEach(button=>{const active=button.dataset.mode===mode;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});selectFast(0)}
picker.addEventListener('change',()=>selectFast(Number(picker.value)));
document.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>choose(button.dataset.mode)));
const shareButton=document.querySelector('#share');
shareButton.addEventListener('click',()=>{
 const panel=document.querySelector('#qr-panel');
 panel.hidden=!panel.hidden;
 shareButton.textContent=panel.hidden?'Show my QR code':'Back to wallet';
 shareButton.setAttribute('aria-label',shareButton.textContent);
 shareButton.setAttribute('aria-expanded',String(!panel.hidden));
});
// Deliberately illustrative QR pattern; this demo never shares personal data.
let rects='';for(let y=0;y<25;y++)for(let x=0;x<25;x++){let finder=false,ink=false;for(const [a,b] of [[1,1],[17,1],[1,17]])if(x>=a&&x<a+7&&y>=b&&y<b+7){finder=true;let dx=x-a,dy=y-b;ink=dx===0||dx===6||dy===0||dy===6||(dx>=2&&dx<=4&&dy>=2&&dy<=4)}if(finder?ink:((x*19+y*13+x*y)%7<3))rects+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}document.querySelector('#qr').innerHTML=`<svg viewBox="0 0 25 25" aria-label="Illustrative QR, not scannable" role="img"><g fill="#161616">${rects}</g></svg>`;choose('pro');
