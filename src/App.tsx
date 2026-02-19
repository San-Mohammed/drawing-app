import { useEffect, useRef } from "react";
import "./App.css";

function App() {
  const canvaElement = useRef<null | HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvaElement.current?.getContext("2d");
    ctx?.strokeRect(2, 2, 10, 10);
    ctx?.fillRect(7, 7, 1, 1);
    canvaElement.current?.addEventListener("mousedown", (e) => {
      ctx?.beginPath();
      ctx?.moveTo(e.clientX, e.clientY);
    });
    canvaElement.current?.addEventListener("mousemove", (e) => {
      ctx?.lineTo(e.clientX, e.clientY);
      ctx?.stroke();
    });
    canvaElement.current?.addEventListener("mouseup", (e) => {
      ctx?.beginPath();
    });
  }, []);
  return (
    <div className="h-screen flex">
      <canvas
        style={{ imageRendering: "pixelated" }}
        width="150"
        height="150"
        className="flex-1"
        ref={canvaElement}
      ></canvas>
    </div>
  );
}

export default App;
