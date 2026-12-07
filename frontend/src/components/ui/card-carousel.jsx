import { Children, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function CardCarousel({ children }) {
  const items = Children.toArray(children);
  const [index, setIndex] = useState(0);

  const atStart = index === 0;
  const atEnd = index === items.length - 1;

  return (
    <div className="carousel">
      <div className="carousel-item is-active">{items[index]}</div>

      <div className="carousel-nav">
        <button
          type="button"
          className="carousel-arrow"
          aria-label="Anterior"
          disabled={atStart}
          onClick={() => setIndex(index - 1)}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>

        <p className="carousel-count" aria-live="polite">
          {index + 1} de {items.length}
        </p>

        <button
          type="button"
          className="carousel-arrow"
          aria-label="Siguiente"
          disabled={atEnd}
          onClick={() => setIndex(index + 1)}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
