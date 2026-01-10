function generate() {
    let name = document.getElementById("studentName").value;
    let course = document.getElementById("course").value;

    let canvas = document.getElementById("certCanvas");
    let ctx = canvas.getContext("2d");

    ctx.fillStyle = "#fdf6e3";
    ctx.fillRect(0, 0, 800, 600);

    ctx.fillStyle = "#000";
    ctx.font = "30px Arial";
    ctx.fillText("Certificate of Completion", 220, 100);

    ctx.font = "22px Arial";
    ctx.fillText("This is to certify that", 300, 200);

    ctx.font = "28px Arial";
    ctx.fillText(name, 320, 260);

    ctx.font = "22px Arial";
    ctx.fillText("has successfully completed", 280, 320);
    ctx.fillText(course, 340, 360);

    let date = new Date().toLocaleDateString();
    ctx.fillText("Date: " + date, 50, 500);
}

function download() {
    let canvas = document.getElementById("certCanvas");
    let link = document.createElement("a");
    link.download = "certificate.png";
    link.href = canvas.toDataURL();
    link.click();
}
fetch("http://127.0.0.1:5000/certificate", {
method: "POST",
headers: {"Content-Type": "application/json"},
body: JSON.stringify({ name, course })
});