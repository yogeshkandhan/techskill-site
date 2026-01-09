function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(name === "" || email === "" || password === "") {
        document.getElementById("msg").innerText = "All fields required!";
        return;
    }

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem(email, JSON.stringify(user));
    document.getElementById("msg").innerText = "Signup successful! Go to login.";
}

function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = localStorage.getItem(email);

    if(user == null) {
        document.getElementById("msg").innerText = "User not found!";
        return;
    }

    let data = JSON.parse(user);

    if(data.password === password) {
        localStorage.setItem("loggedUser", data.name);
        window.location.href = "index.html";
    } else {
        document.getElementById("msg").innerText = "Wrong password!";
    }
}