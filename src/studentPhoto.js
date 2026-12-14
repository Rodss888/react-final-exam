
export async function prepareStudentPhoto(file) {
  if (!file) {
    return '';
  }

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp'
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Please upload a JPG, PNG, or WEBP image.');
  }

  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Image must be smaller than 10 MB.');
  }

  const imageUrl = URL.createObjectURL(file);

  try {
    const image = await new Promise((resolve, reject) => {
      const img = new Image();

      img.onload = () => resolve(img);

      img.onerror = () => {
        reject(new Error('Unable to open the image.'));
      };

      img.src = imageUrl;
    });

    const canvas = document.createElement('canvas');

    const size = 320;

    canvas.width = size;
    canvas.height = size;

    const context = canvas.getContext('2d');

    if (!context) {
      throw new Error('Unable to process the image.');
    }

    const cropSize = Math.min(
      image.naturalWidth,
      image.naturalHeight
    );

    const sourceX =
      (image.naturalWidth - cropSize) / 2;

    const sourceY =
      (image.naturalHeight - cropSize) / 2;

    context.fillStyle = '#ffffff';

    context.fillRect(0, 0, size, size);

    context.drawImage(
      image,
      sourceX,
      sourceY,
      cropSize,
      cropSize,
      0,
      0,
      size,
      size
    );

    return canvas.toDataURL('image/jpeg', 0.85);

  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}
