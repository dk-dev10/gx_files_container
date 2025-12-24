import { useEffect, useRef, useState } from 'react';
import { Reorder } from 'motion/react';

import { UploadCard } from './UploadCard';
import { Icon } from '../Icon';
import { SortableImageItem } from './SortableImageItem';

type ImageItem = {
  id: number;
  src: string;
  name: string;
  size: string;
};

export function ImageSlider({ images }: { images: ImageItem[] }) {
  const containerRef = useRef<HTMLUListElement | null>(null);
  const uploadRef = useRef<HTMLDivElement | null>(null);

  const isDraggingRef = useRef(false);

  const EDGE = 120; // зона активации (px)
  const SPEED = 30; // макс скорость

  const autoScroll = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();

    // слева
    if (clientX < rect.left + EDGE) {
      const delta = Math.min(
        SPEED,
        ((rect.left + EDGE - clientX) / EDGE) * SPEED
      );
      el.scrollLeft -= delta;
    }

    // справа
    if (clientX > rect.right - EDGE) {
      const delta = Math.min(
        SPEED,
        ((clientX - (rect.right - EDGE)) / EDGE) * SPEED
      );
      el.scrollLeft += delta;
    }
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      autoScroll(e.clientX);
    };

    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const [items, setItems] = useState(images);

  const scrollBy = (dir: 'left' | 'right') => {
    if (!containerRef.current) return;
    containerRef.current.scrollBy({
      left: dir === 'left' ? -240 : 240,
      behavior: 'smooth',
    });
  };

  const updateScrollState = () => {
    const el = containerRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;

    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    updateScrollState();

    el.addEventListener('scroll', updateScrollState);
    window.addEventListener('resize', updateScrollState);

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  return (
    <div className='relative group/scroll'>
      {canScrollLeft && (
        <button
          onClick={() => scrollBy('left')}
          className={`absolute left-1 top-1/2 z-20 -translate-y-1/2
                   rounded-full text-black bg-white p-2 shadow
                   opacity-0 group-hover/scroll:opacity-100 transition`}
        >
          <Icon name='chevronLeft' size={18} />
        </button>
      )}
      {canScrollRight && (
        <button
          onClick={() => scrollBy('right')}
          className={`absolute right-1 top-1/2 z-20 -translate-y-1/2
                   rounded-full text-black bg-white p-2 shadow
                   opacity-0 group-hover/scroll:opacity-100 transition`}
        >
          <Icon name='chevronRight' size={18} />
        </button>
      )}

      <Reorder.Group
        axis='x'
        values={items}
        onReorder={setItems}
        ref={containerRef}
        className='flex gap-4 overflow-x-auto px-2 scroll-smooth'
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {items.map((img) => (
          <SortableImageItem
            key={img.id}
            img={img}
            onDragStart={() => (isDraggingRef.current = true)}
            onDragEnd={() => (isDraggingRef.current = false)}
          />
        ))}

        <div ref={uploadRef} className='shrink-0'>
          <UploadCard />
        </div>
      </Reorder.Group>
    </div>
  );
}
