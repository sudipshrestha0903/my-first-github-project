let h1 = document.querySelector("h1");
h1Text = h1.textContent;
let splitText = h1Text.split("");
let clutter = "";
splitText.forEach( function(element){
    clutter += `<span>${element}</span>`
})
h1.innerHTML = clutter;
gsap.from("h1 span", {
    y:100,
    stagger:0.2,
    opacity:0,
    delay:0.5,
    duration:1
   
    
})
