
import { useEffect } from "react";
import { parseGIF, decompressFrames } from "gifuct-js";

export default function AnimatedFavicon() {
  useEffect(() => {
    let active = true;
    let frameIndex = 0;
    let timeout;

    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;

    const ctx = canvas.getContext("2d");
    const favicon = document.querySelector('link[rel="icon"]');

    async function start() {
      const response = await fetch(`${import.meta.env.BASE_URL}jellyfish-icegif-1.gif`);
      const buffer = await response.arrayBuffer();

      const gif = parseGIF(buffer);
      const frames = decompressFrames(gif, true);

      const offscreen = document.createElement("canvas");
      offscreen.width = gif.lsd.width;
      offscreen.height = gif.lsd.height;

      const offCtx = offscreen.getContext("2d");

      function drawFrame() {
        if (!active || !frames.length) return;

        const frame = frames[frameIndex];

        const imageData = new ImageData(
          frame.patch,
          frame.dims.width,
          frame.dims.height
        );

        offCtx.putImageData(
          imageData,
          frame.dims.left,
          frame.dims.top
        );

        ctx.clearRect(0, 0, 32, 32);
        ctx.drawImage(offscreen, 0, 0, 32, 32);

        favicon.href = canvas.toDataURL("image/png");

        const delay = Math.max(frame.delay * 10, 20);

        frameIndex = (frameIndex + 1) % frames.length;

        timeout = setTimeout(drawFrame, delay);
      }

      drawFrame();
    }

    start().catch(console.error);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, []);

  return null;
}
