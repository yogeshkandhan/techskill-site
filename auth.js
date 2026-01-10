function signup() {
fetch("http://127.0.0.1:5000/signup", {
method: "POST",
headers: {"Content-Type": "application/json"},
body: JSON.stringify({
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
})
})
.then(res => res.json())
.then(data => alert(data.msg));
}
function login() {
fetch("http://127.0.0.1:5000/login", {
method: "POST",
headers: {"Content-Type": "application/json"},
body: JSON.stringify({
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
})
})
.then(res => res.json())
.then(data => {
if(data.msg === "success"){
    localStorage.setItem("loggedUser", data.name);
    window.location.href="index.html";
}else{
    alert("Invalid login");
}
});
}
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // In a real app, you would check the database here.
    // For now, let's simulate a successful login!
    alert('Login Successful! Redirecting to your dashboard...');
    window.location.href = 'dashboard.html';
});

if(data.msg=="admin"){
  window.location="admin.html"
}