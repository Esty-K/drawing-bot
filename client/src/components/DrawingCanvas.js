import React, { useRef, useEffect } from "react";

export default function DrawingCanvas({ commands,canvasRef, clearTrigger  }) {

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    const limit = (val, min, max) => Math.max(min, Math.min(val, max));

    if (clearTrigger) {
      ctx.clearRect(0, 0, width, height);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < commands.length; i++) {
      const cmd = commands[i];
      const col = cmd.color || "black";
      ctx.fillStyle = col;
      ctx.strokeStyle = col;
      ctx.lineWidth = cmd.lineWidth || 2;

      const x = limit(cmd.x, 0, width);
      const y = limit(cmd.y, 0, height);

      switch (cmd.type) {
        case "circle":
  ctx.beginPath();
  const radius = (cmd.width ? cmd.width / 2 : 10);
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
  break;


        case "rectangle":
          ctx.fillRect(x, y, cmd.width || 50, cmd.height || 50);
          break;

        case "triangle":
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + (cmd.width || 50), y + (cmd.height || 50));
          ctx.lineTo(x - (cmd.width || 50), y + (cmd.height || 50));
          ctx.closePath();
          ctx.fill();
          break;

        case "line":
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + (cmd.width || 0), y + (cmd.height || 0));
          ctx.stroke();
          break;

        default:
          console.warn("Unknown cmd type:", cmd.type);
      }
    }
  }, [commands, clearTrigger]);

  return <canvas ref={canvasRef} width={1000} height={600}  />;
}
