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