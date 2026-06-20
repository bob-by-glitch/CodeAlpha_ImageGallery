// Image data
const images = [
  {id:1015,cat:'nature',title:'Mountains'},
  {id:1025,cat:'city',title:'City Lights'},
  {id:1005,cat:'people',title:'Portrait'},
  {id:1003,cat:'nature',title:'Lake'},
  {id:1011,cat:'city',title:'Streets'},
  {id:1012,cat:'people',title:'Smile'},
  {id:1016,cat:'nature',title:'Forest'},
  {id:1020,cat:'city',title:'Bridge'}
];

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lbImage = lightbox.querySelector('img');
const lbCaption = lightbox.querySelector('.caption');
let currentIndex = 0;
let currentEffect = 'none';

function buildGallery(filter='all'){
  gallery.innerHTML='';
  images.filter(i=>filter==='all'||i.cat===filter).forEach((img,idx)=>{
    const el = document.createElement('div'); el.className='item';
    const image = document.createElement('img');
    image.src = `https://picsum.photos/id/${img.id}/600/400`;
    image.alt = img.title; image.dataset.index = idx;
    image.dataset.cat = img.cat;
    el.appendChild(image); gallery.appendChild(el);
    el.addEventListener('click', ()=>openLightbox(idx, filter));
  });
  applyEffect(currentEffect);
}

function openLightbox(idx, filter='all'){
  const all = images.filter(i=>filter==='all'||i.cat===filter);
  currentIndex = idx;
  const item = all[currentIndex];
  lbImage.src = `https://picsum.photos/id/${item.id}/1200/800`;
  lbCaption.textContent = item.title + ' — ' + item.cat;
  lightbox.setAttribute('aria-hidden','false');
}

function closeLightbox(){ lightbox.setAttribute('aria-hidden','true'); lbImage.src=''; }
function showNext(){ navigateLightbox(1); }
function showPrev(){ navigateLightbox(-1); }

function navigateLightbox(dir){
  const visibleIds = Array.from(gallery.querySelectorAll('img')).map(i=>parseInt(i.src.split('/').slice(-2,-1)[0]));
  const currentId = parseInt(lbImage.src.split('/').slice(-2,-1)[0]);
  const idx = visibleIds.indexOf(currentId);
  let next = (idx + dir + visibleIds.length) % visibleIds.length;
  const id = visibleIds[next];
  lbImage.src = lbImage.src.replace(/id\/\d+\//, `id/${id}/`);
}

document.querySelector('.lightbox .close').addEventListener('click', closeLightbox);
document.querySelector('.lightbox .next').addEventListener('click', showNext);
document.querySelector('.lightbox .prev').addEventListener('click', showPrev);
lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) closeLightbox(); });
document.addEventListener('keydown',(e)=>{
  if(lightbox.getAttribute('aria-hidden')==='false'){
    if(e.key==='ArrowRight') showNext();
    if(e.key==='ArrowLeft') showPrev();
    if(e.key==='Escape') closeLightbox();
  }
});

// Filters
document.querySelectorAll('.filter-buttons button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filter-buttons button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); buildGallery(btn.dataset.filter);
  });
});

// Effects
document.querySelectorAll('.effect-buttons button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.effect-buttons button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active'); currentEffect = btn.dataset.effect; applyEffect(currentEffect);
  });
});

function applyEffect(effect){
  gallery.querySelectorAll('img').forEach(img=>{
    if(effect==='grayscale') img.style.filter='grayscale(100%)';
    else if(effect==='sepia') img.style.filter='sepia(60%)';
    else img.style.filter='';
  });
}

// Initialize gallery
buildGallery();
