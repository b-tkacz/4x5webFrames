/**
 * Transform an image to fit in a 4:5 canvas with white borders.
 * @param {HTMLImageElement | ImageBitmap} sourceImage - The source image
 * @param {Object} options - Configuration object
 * @param {number} options.borderPercent - Border size as percentage (0.1 = 10%, default 0.1)
 * @param {number} options.outputWidth - Output canvas width in pixels (default 1200)
 * @returns {Promise<Blob>} PNG blob of the transformed image
 */
export async function transformImage(sourceImage, options = {}) {
  const { borderPercent = 0.1, outputWidth = 1200 } = options;
  const canvasWidth = outputWidth;
  const canvasHeight = Math.round((outputWidth * 5) / 4);
  const borderPx = Math.round(canvasWidth * borderPercent);
  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  // TODO: fit source image inside inner area (centered)
  ctx.drawImage(sourceImage, borderPx, borderPx, canvasWidth - borderPx * 2, canvasHeight - borderPx * 2);
  return canvas.toBlob();

  // TODO: export as PNG blob
  
}
