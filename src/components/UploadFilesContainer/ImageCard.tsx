import { DragControls } from 'motion/react';
import { Icon } from '../Icon';

type ImageCardProps = {
  src: string;
  name: string;
  size: string;
  onDelete?: () => void;
  dragControls: DragControls;
};

export function ImageCard({ src, name, size, dragControls }: ImageCardProps) {
  const handleDelete = () => {
    console.log('Click delete!');
  };

  const handleSetting = () => {
    console.log('Click Setting!');
  };

  // const handleDnD = () => {
  //   console.log('Click Drag&Drop!');
  // };

  const handleDownload = () => {
    console.log('Click Download!');
  };

  const handleOpenPreviewModal = () => {
    console.log('Click Open Preview Modal!');
  };

  return (
    <div
      className='relative flex flex-col w-50 shrink-0 rounded-2xl bg-white shadow-md p-0 overflow-hidden group hover:p-1.5 transition-[padding]'
      style={{
        aspectRatio: '3/4',
        clipPath: 'inset(0 round 16px)',
      }}
    >
      <div className='flex flex-row justify-between h-0 group-hover:h-5 transition-[height,padding] pb-0 group-hover:pb-0.5 px-1.5 '>
        <span
          className='text-black size-4.5 cursor-pointer'
          onClick={handleSetting}
        >
          <Icon name='settings' size={18} />
        </span>
        <span
          className='text-black size-4.5 cursor-grab active:cursor-grabbing select-none'
          onPointerDown={(e) => dragControls.start(e)}
        >
          <Icon name='sort' size={18} />
        </span>
        <span
          className='text-black size-4.5 cursor-pointer'
          onClick={handleDelete}
        >
          <Icon name='trash' size={18} />
        </span>
      </div>

      <div
        className='overflow-hidden rounded-xl flex-1 relative cursor-pointer select-none'
        onClick={handleOpenPreviewModal}
      >
        <img src={src} className='h-full w-full object-cover' />
        <div className='absolute inset-0 items-center justify-center flex group-hover:opacity-100 opacity-0 transition-all'>
          <div className='rounded-full bg-black/50 text-white p-2 backdrop-blur-xs transition'>
            <Icon name='magnifier' size={16} />
          </div>
        </div>
      </div>

      <div className='h-0 group-hover:h-11 transition-all px-1'>
        <p className='truncate text-start font-[14px] text-[black]'>{name}</p>
        <div className='flex items-center justify-between transition-all'>
          <p className='text-[12px] text-gray-400 leading-3'>{size}</p>
          <span
            className='size-5 text-black aspect-square cursor-pointer'
            onClick={handleDownload}
          >
            <Icon name='download' size={20} />
          </span>
        </div>
      </div>
    </div>
  );
}
