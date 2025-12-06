

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const container = document.getElementById("qrcode");
let qr='';


btn.addEventListener("click", () => {  
    if (input.value === "") {
      alert("Please enter a text");
    }
    container.innerHTML = "";
    qr = new QRCode(container, {
      text: input.value,
      width: 200,
      height: 200,
      colorDark: "#000",
      colorLight: "#fff",
      correctLevel: QRCode.CorrectLevel.H,
    });
});

