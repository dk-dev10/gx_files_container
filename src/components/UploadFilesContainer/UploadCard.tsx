import { forwardRef } from 'react';
import { Icon } from '../Icon';

export const UploadCard = forwardRef<HTMLDivElement>((_, ref) => {
  const handleAddUploadFile = () => {
    console.log('Upload File(s)!')
  }

  return (
    <div
      ref={ref}
      className='flex w-50 aspect-3/4 shrink-0 items-center justify-center rounded-2xl border-2 border-dashed border-black/20 bg-[#EFFAFF] text-center p-0.5 select-none cursor-pointer'
      onClick={handleAddUploadFile}
    >
      <div>
        <div className='flex justify-center text-3xl text-[#00527A]'>
          <Icon name='cloudUpload' />
        </div>
        <p className='font-medium text-[#00527A]'>Загрузка файлов</p>
        <p className='text-[12px] leading-[14px] text-[#00527A] opacity-50'>
          Загрузить с компьютера или выбрать хранилища
        </p>
      </div>
    </div>
  );
});
