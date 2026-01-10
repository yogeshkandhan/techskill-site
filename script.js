function joinNow() {
    alert("Thanks for joining TechSkill Academy!");
}

function sendMessage() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name === "" || email === "" || message === "") {
        document.getElementById("result").innerHTML = "Please fill all fields!";
        return;
    }

    document.getElementById("result").innerHTML = 
        "Thank you " + name + "! We will contact you soon.";
}
window.onload = function() {
    let user = localStorage.getItem("loggedUser");
    if(user) {
        alert("Welcome " + user);
    }
}
function logout() {
    localStorage.removeItem("loggedUser");
    alert("Logged out");
    window.location.href = "login.html";
}
window.onload = () => {
  let user = localStorage.getItem("loggedUser");

  if(user){
    document.getElementById("loginBtn").style.display="none";
    document.getElementById("logoutBtn").style.display="inline";
  }
}
data.forEach(c => {
 let div = document.createElement("div");
 div.className="card";
 div.innerHTML = `<h3>${c.course}</h3><p>Issued to: ${c.name}</p>`;
 list.appendChild(div);
});
function toggleTheme(){
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    localStorage.setItem("theme","dark");
    document.getElementById("themeToggle").innerText="☀️";
  } else {
    localStorage.setItem("theme","light");
    document.getElementById("themeToggle").innerText="🌙";
  }
}

window.onload = () => {
  if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    document.getElementById("themeToggle").innerText="☀️";
  }
}
function openDashboard(name,email){
  localStorage.setItem("user",name)
  localStorage.setItem("email",email)
  window.location="dashboard.html"
}

window.onload = () =>{
  if(document.getElementById("username")){
    document.getElementById("username").innerText=localStorage.getItem("user")

    fetch("http://127.0.0.1:5000/mycertificates/"+localStorage.getItem("email"))
    .then(res=>res.json())
    .then(data=>{
      document.getElementById("certCount").innerText=data.length

      let html=""
      data.forEach(c=>{
        html += `<div class="card">${c.course}</div>`
      })
      document.getElementById("certList").innerHTML=html
    })
  }
}

function logout(){
  localStorage.clear()
  window.location="index.html"
}
function generateCert(){
  fetch("http://127.0.0.1:5000/generate-certificate",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({
      name: localStorage.getItem("user"),
      course: document.getElementById("course").value
    })
  })
  .then(res=>res.json())
  .then(data=>{
    window.open("http://127.0.0.1:5000/"+data.file)
  })
}
function downloadCert(){
  window.open("certificate.html");
}