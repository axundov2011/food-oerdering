const MAX_SIDE = 800;

// Browser only: picture file -> small data: URL that fits into the database.
export const shrinkImage = async (file) => {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  // Keeps transparency. Browsers without WebP support produce PNG instead.
  return canvas.toDataURL("image/webp", 0.85);
};
