// Matrix Background Effect
document.addEventListener("DOMContentLoaded", function () {
  const canvas = document.getElementById("matrix");
  const ctx = canvas.getContext("2d");

  // Set canvas to full window size
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // Characters - taken from the Katakana charset
  const chars =
    "010101010100101010101010101010100101010101010101010101010101010101010101010101010";
  const fontSize = 16;
  const columns = canvas.width / fontSize;

  // Set of drops - one per column
  const drops = [];
  for (let i = 0; i < columns; i++) {
    drops[i] = 1;
  }

  // Color for the characters
  function getMatrixColor() {
    return document.body.classList.contains("dark-mode")
      ? "#00ff41"
      : "#00ff41";
  }

  // Drawing the characters
  function draw() {
    // Black BG for the canvas
    // Translucent BG to show trail
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = getMatrixColor();
    ctx.font = fontSize + "px monospace";

    // Loop over drops
    for (let i = 0; i < drops.length; i++) {
      // Random character to print
      const text = chars[Math.floor(Math.random() * chars.length)];

      // x = i*fontSize, y = value of drops[i]*fontSize
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      // Sending the drop back to the top randomly after it has crossed the screen
      // Adding randomness to the reset to make the drops scattered on the Y axis
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      // Increment Y coordinate
      drops[i]++;
    }
  }

  // Adjust canvas size when window is resized
  window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  // Start animation
  setInterval(draw, 33);
});
