const pages=[...document.querySelectorAll(".page")];
const dots=[...document.querySelectorAll(".dots button")];

function goTo(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}
document.getElementById("enterBtn").addEventListener("click",()=>goTo("welcome"));
document.querySelectorAll("[data-next]").forEach(b=>b.addEventListener("click",()=>goTo(b.dataset.next)));
dots.forEach(b=>b.addEventListener("click",()=>goTo(b.dataset.page)));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      const index=pages.indexOf(entry.target);
      dots.forEach((dot,i)=>dot.classList.toggle("active",i===index));
    }
  });
},{threshold:.35});
pages.forEach(p=>observer.observe(p));

/* Countdown: 21 August 2026, 6:00 PM Egypt time (UTC+3) */
const target=new Date("2026-08-21T18:00:00+03:00").getTime();
function updateCountdown(){
  let diff=Math.max(0,target-Date.now());
  const days=Math.floor(diff/86400000); diff-=days*86400000;
  const hours=Math.floor(diff/3600000); diff-=hours*3600000;
  const minutes=Math.floor(diff/60000); diff-=minutes*60000;
  const seconds=Math.floor(diff/1000);
  document.getElementById("days").textContent=String(days).padStart(2,"0");
  document.getElementById("hours").textContent=String(hours).padStart(2,"0");
  document.getElementById("minutes").textContent=String(minutes).padStart(2,"0");
  document.getElementById("seconds").textContent=String(seconds).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown,1000);
