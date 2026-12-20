// Canvas renderer from the published Olly wheel, with local demo controls.
(() => {
  const canvas = document.querySelector("canvas"),
    ctx = canvas.getContext("2d"),
    accentColor = "#C4A47C";
  const prizes = [
    "Бесплатный\nурок",
    "Чек-лист\nпоставщиков",
    "МК новичку\nза 490 ₽",
    "−15% на тариф\nПРОФИ",
    "Гайд\nновичку",
    "−2000 ₽\nна тариф ВИП",
  ];

  const colors = [
    "#F4EBD9",
    accentColor,
    "#F4EBD9",
    accentColor,
    "#F4EBD9",
    accentColor,
  ];

  function drawWheel() {
    if (!ctx || !canvas) return;
    const num = prizes.length;
    const arc = (2 * Math.PI) / num;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = canvas.width / 2 - 40;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(cx, cy, r + 24, 0, 2 * Math.PI);
    ctx.fillStyle = "#C4A47C";
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = "#2A231E";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.lineWidth = 10;
    ctx.stroke();

    for (let i = 0; i < num; i++) {
      const ang = i * arc;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, ang, ang + arc);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();

      ctx.lineWidth = 8;
      ctx.strokeStyle = "#1A1512";
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);

      const textAngle = ang + arc / 2;
      ctx.rotate(textAngle);

      const isUpsideDown =
        textAngle > Math.PI / 2 && textAngle < (3 * Math.PI) / 2;

      ctx.textAlign = isUpsideDown ? "left" : "right";
      ctx.textBaseline = "middle";

      ctx.font = "800 38px 'Inter', sans-serif";

      const lines = prizes[i].split("\n");
      const lineHeight = 46;
      const startY = -((lines.length - 1) * lineHeight) / 2;

      if (isUpsideDown) {
        ctx.rotate(Math.PI);
        lines.forEach((line, index) => {
          const yPos = -(startY + index * lineHeight);
          const xPos = -(r - 55);

          ctx.fillStyle = "#2A231E";
          ctx.fillText(line, xPos, yPos);
        });
      } else {
        lines.forEach((line, index) => {
          const yPos = startY + index * lineHeight;
          const xPos = r - 55;

          ctx.fillStyle = "#2A231E";
          ctx.fillText(line, xPos, yPos);
        });
      }
      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 65, 0, 2 * Math.PI);
    ctx.fillStyle = "#C4A47C";
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, 2 * Math.PI);
    ctx.fillStyle = "#2A231E";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  drawWheel();
  document.fonts.ready.then(drawWheel);
})();
