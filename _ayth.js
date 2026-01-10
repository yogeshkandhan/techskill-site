const api = "http://127.0.0.1:5000";

function signup(){
  fetch(api + "/signup",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("pass").value
    })
  })
  .then(res=>res.json())
  .then(data=>{
    alert(data.msg);
    window.location="login.html";
  })
}

function login(){
  fetch(api + "/login",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("pass").value
    })
  })
  .then(res=>res.json())
  .then(data=>{
    if(data.msg=="success"){
      localStorage.setItem("user",data.name)
      window.location="dashboard.html"
    } else {
      alert("Invalid login")
    }
  })
}