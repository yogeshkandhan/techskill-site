let ADMIN_PASSWORD = "admin123";

function loginAdmin() {
    let pass = document.getElementById("adminPass").value;

    if(pass === ADMIN_PASSWORD) {
        document.getElementById("panel").style.display = "block";
        document.getElementById("msg").innerText = "Welcome Admin";
        loadUsers();
    } else {
        document.getElementById("msg").innerText = "Wrong password!";
    }
}

function loadUsers() {
    let list = document.getElementById("userList");
    list.innerHTML = "";

    for(let i=0; i<localStorage.length; i++) {
        let key = localStorage.key(i);
        let user = localStorage.getItem(key);

        if(key !== "loggedUser") {
            try {
                let data = JSON.parse(user);
                if(data.email) {
                    let li = document.createElement("li");
                    li.innerText = data.name + " (" + data.email + ")";
                    list.appendChild(li);
                }
            } catch(e){}
        }
    }
}
const api = "http://127.0.0.1:5000";

fetch(api+"/users")
.then(res=>res.json())
.then(data=>{
  let html="<tr><th>Name</th><th>Email</th></tr>";
  data.forEach(u=>{
    html += `<tr><td>${u.name}</td><td>${u.email}</td></tr>`
  })
  document.getElementById("usersTable").innerHTML = html
})

fetch(api+"/certificates")
.then(res=>res.json())
.then(data=>{
  let html="<tr><th>Name</th><th>Course</th></tr>";
  data.forEach(c=>{
    html += `<tr><td>${c.name}</td><td>${c.course}</td></tr>`
  })
  document.getElementById("certTable").innerHTML = html
})