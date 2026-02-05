function showCompliments() {
  const compliments = [
    "Eres hermosa",
    "Eres increíble",
    "Eres única",
    "Eres encantadora",
    "Eres maravillosa"
  ];

  // Join compliments with line breaks and add "Te amo ❤️"
  let text = compliments.join("<br>") + "<br><br>Te amo ❤️";

  document.getElementById("message").innerHTML = text;

  createHearts(20); // Generate 20 hearts in background
}

function createHearts(num) {
  const container = document.querySelector(".hearts");

  for (let i = 0; i < num; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 20 + Math.random() * 20 + "px";
    heart.style.animationDuration = 4 + Math.random() * 3 + "s";
    heart.style.animationDelay = Math.random() * 5 + "s";

    container.appendChild(heart);

    setTimeout(() => {
      container.removeChild(heart);
    }, 8000);
  }
}
