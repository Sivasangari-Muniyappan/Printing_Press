let index = 0;
 const slides = document.querySelectorAll(".slide");
 const slidesContainer = document.querySelector(".slides");
 const dotsContainer = document.querySelector(".dots");
 const slider = document.getElementById("slider");

 // Create dots
 slides.forEach((_, i) => {
     let dot = document.createElement("span");
     dot.addEventListener("click", () => showSlide(i));
     dotsContainer.appendChild(dot);
 });

 const dots = document.querySelectorAll(".dots span");

 function showSlide(i) {
     index = i;
     slidesContainer.style.transform = `translateX(-${index * 100}%)`;

     slides.forEach(slide => slide.classList.remove("active"));
     slides[index].classList.add("active");

     dots.forEach(dot => dot.classList.remove("active"));
     dots[index].classList.add("active");
 }

 // Next / Prev
 document.querySelector(".next").onclick = () => {
     index = (index + 1) % slides.length;
     showSlide(index);
 };

 document.querySelector(".prev").onclick = () => {
     index = (index - 1 + slides.length) % slides.length;
     showSlide(index);
 };

 // Auto slide
 let autoSlide = setInterval(() => {
     index = (index + 1) % slides.length;
     showSlide(index);
 }, 3000);

 // Pause on hover
 slider.addEventListener("mouseenter", () => clearInterval(autoSlide));
 slider.addEventListener("mouseleave", () => {
     autoSlide = setInterval(() => {
         index = (index + 1) % slides.length;
         showSlide(index);
     }, 3000);
 });

 // Initialize
 showSlide(0);
// login check
window.onload = function(){

if(localStorage.getItem("loggedIn") === "true"){

document.getElementById("loginNav").style.display="none";
document.getElementById("profileNav").style.display="block";

}

}

window.onload = function(){

    let user = JSON.parse(localStorage.getItem("currentUser"));

    if(user){
        document.getElementById("loginNav").innerHTML =
        `<a href="#" onclick="logout()">👤 ${user.name} (Logout)</a>`;
    }
}

function logout(){
    localStorage.removeItem("currentUser");
    localStorage.removeItem("role");
    window.location.href = "login.html";
}