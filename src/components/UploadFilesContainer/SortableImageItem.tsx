import { Reorder, useDragControls } from 'motion/react';
import { ImageCard } from './ImageCard';

type Props = {
  img: {
    id: number;
    src: string;
    name: string;
    size: string;
  };
  onDragStart: () => void;
  onDragEnd: () => void;
};

export function SortableImageItem({ img, onDragStart, onDragEnd }: Props) {
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      value={img}
      drag='x'
      dragListener={false}
      dragControls={dragControls}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className='data-[dragging=true]:pointer-events-none shrink-0'
      style={{ scrollSnapAlign: 'start' }}
    >
      <ImageCard {...img} dragControls={dragControls} />
    </Reorder.Item>
  );
}
