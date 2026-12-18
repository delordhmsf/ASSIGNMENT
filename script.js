const menuBtn=document.querySelector("#menu-btn");
const nav=document.querySelector("#nav");

if (menuBtn) {
    menuBtn.addEventListener("click", function() {
    nav.classList.toggle("open");
    });
}
