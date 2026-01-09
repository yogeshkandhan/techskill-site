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