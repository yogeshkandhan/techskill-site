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
function generateCertificate() {
    const canvas = document.getElementById('certificateCanvas');
    const ctx = canvas.getContext('2d');
    const name = document.getElementById('studentName').value || "Your Name";

    // 1. Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Border
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 20;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);

    // 3. Text - Title
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 50px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText('Certificate of Achievement', 400, 150);

    // 4. Content
    ctx.font = '25px Arial';
    ctx.fillText('This is to certify that', 400, 250);

    // 5. User Name (The dynamic part!)
    ctx.fillStyle = '#2563eb';
    ctx.font = 'italic bold 45px cursive';
    ctx.fillText(name, 400, 330);

    // 6. Footer
    ctx.fillStyle = '#0f172a';
    ctx.font = '20px Arial';
    ctx.fillText('Has successfully completed the Web Development Course', 400, 420);
    ctx.fillText('TechSkill Academy | 2026', 400, 520);
}

// Run once on load
window.onload = generateCertificate;