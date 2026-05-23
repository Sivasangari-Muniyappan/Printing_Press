function showRegister(){
document.getElementById("loginForm").style.display="none";
document.getElementById("registerForm").style.display="block";
document.getElementById("formTitle").innerText="Register";
}

function showLogin(){
document.getElementById("registerForm").style.display="none";
document.getElementById("loginForm").style.display="block";
document.getElementById("formTitle").innerText="Login";
}

// fake login system
document.getElementById("loginForm").addEventListener("submit",function(e){
e.preventDefault();

localStorage.setItem("loggedIn","true");

window.location.href="index.html";
});
