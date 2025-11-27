let menu = document.querySelector("#menu");
let ul = document.querySelector(".ul");

menu.onclick = () => {
    ul.classList.toggle("ul_show");
}

gsap.from("nav ul li", {
    opacity: 0,
    y: 25,
    duration: 0.5,
    ease: "power3.inOut",
    stagger: 0.1
});

const tl = gsap.timeline();
tl.from(".hero-section h1 span", {
    opacity: 0,
    y: 100,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.inOut",
});

tl.from(".btns button", {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: "power1.inOut",
});
