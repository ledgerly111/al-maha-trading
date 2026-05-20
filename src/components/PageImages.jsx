function getImageLayoutClass(count) {
  if (count === 1) return 'layout-single';
  if (count === 2) return 'layout-double';
  if (count === 3) return 'layout-triple';
  if (count >= 4) return 'layout-multi';
  return '';
}

export default function PageImages({ images }) {
  if (!images || images.length === 0) return null;

  const layoutClass = getImageLayoutClass(images.length);

  return (
    <div className={`page-images ${layoutClass}`} aria-label="Images from this PDF page">
      {images.map((image, index) => (
        <figure
          className={`page-image reveal reveal-delay-${Math.min(index + 1, 4)}`}
          key={image.src}
        >
          <img src={image.src} alt={image.alt} loading="lazy" />
        </figure>
      ))}
    </div>
  );
}
