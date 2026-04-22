const canavakoch = document.getElementById("canavakoch");
const ctx = canavakoch.getContext("2d");

ctx.strokeStyle = "#2c3e50";
ctx.lineWidth = 2;

function drawKoch(x1, y1, x2, y2, n) {
  if (n === 0) {
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  } else {
    let xA = x1 + (x2 - x1) * (1 / 3);
    let yA = y1 + (y2 - y1) * (1 / 3);
    let xC = x1 + (x2 - x1) * (2 / 3);
    let yC = y1 + (y2 - y1) * (2 / 3);

    let xB = (xA + xC) / 2 + ((yC - yA) * Math.sqrt(3)) / 2;
    let yB = (yA + yC) / 2 - ((xC - xA) * Math.sqrt(3)) / 2;

    drawKoch(x1, y1, xA, yA, n - 1);
    drawKoch(xA, yA, xB, yB, n - 1);
    drawKoch(xB, yB, xC, yC, n - 1);
    drawKoch(xC, yC, x2, y2, n - 1);
  }
}

ctx.beginPath();
drawKoch(50, 300, 550, 300, 1);
ctx.stroke();
