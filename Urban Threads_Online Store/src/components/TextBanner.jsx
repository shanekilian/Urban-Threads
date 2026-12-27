const messages = [
  "15% off first orders",
  "new products weekly",
  "free shipping on orders over R650",
];

const REPEATS = 4;

export default function TextBanner() {
  const oneCopy = Array.from({ length: REPEATS }, () => messages).flat();

  return (
    <div className="text-banner">
      <div className="text-banner-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="text-banner-group"
            aria-hidden={copy === 1}
          >
            {oneCopy.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
