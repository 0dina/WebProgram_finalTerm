
const btn = document.getElementById("darkToggle");
if(localStorage.theme==="dark") document.body.classList.add("dark");
btn.onclick=()=>{
  document.body.classList.toggle("dark");
  localStorage.theme=document.body.classList.contains("dark")?"dark":"light";
};


const lb=document.getElementById("lightbox");
const lbImg=document.getElementById("lightboxImg");
document.querySelectorAll("figure img").forEach(img=>{
  img.onclick=()=>{
    lbImg.src=img.src;lb.classList.add("active");
  };
});
lb.onclick=()=>lb.classList.remove("active");


const buttons=[...document.querySelectorAll(".project-nav button")];
const sections=buttons.map(b=>document.getElementById(b.dataset.target));
const navObs=new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(e.isIntersecting){
      buttons.forEach(b=>b.classList.remove("active"));
      buttons[sections.indexOf(e.target)]?.classList.add("active");
    }
  });
},{threshold:.4});
sections.forEach(s=>navObs.observe(s));


const cards=document.querySelectorAll(".project-card");
const cardObs=new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("visible");
      cardObs.unobserve(e.target);
    }
  });
},{threshold:.15});
cards.forEach(c=>cardObs.observe(c));
