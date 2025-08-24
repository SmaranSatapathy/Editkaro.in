document.querySelectorAll(".section").forEach(section=>{
    let currIdx=0
const cards=section.querySelectorAll(".card")
const prevBtn=section.querySelector(".prev_btn")
const nextBtn=section.querySelector(".nxt_btn")

function displayCards (idx){
    cards.forEach((card,i)=>{
        card.classList.remove("active")

        if(i===idx) card.classList.add("active")
    })
}

prevBtn.addEventListener("click",()=>{
    currIdx=(currIdx-1+cards.length)%cards.length
    displayCards(currIdx)
})

nextBtn.addEventListener("click",()=>{
    currIdx=(currIdx+1)%cards.length
    displayCards(currIdx)
})

displayCards(currIdx)
})

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".fade-section");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); 
      }
    });
  }, { threshold: 0.2 }); 
  sections.forEach(section => observer.observe(section));
});