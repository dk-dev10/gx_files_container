import './App.css';
import { ImageSlider } from './components/UploadFilesContainer/ImageSlider';

import first from './assets/first.jpg';
import second from './assets/second.jpg';
import mid from './assets/mid.jpg';
import last from './assets/last.jpg';

function App() {
  return (
    <div className='w-200'>
      <ImageSlider
        images={[
          {
            id: 1,
            src: first,
            name: 'File name more text an...',
            size: 'JPG · 123KB',
          },
          {
            id: 2,
            src: second,
            name: 'Mountain.jpg',
            size: 'JPG · 540KB',
          },
          {
            id: 3,
            src: mid,
            name: 'Mountain.jpg',
            size: 'JPG · 540KB',
          },
          {
            id: 4,
            src: last,
            name: 'Mountain.jpg',
            size: 'JPG · 540KB',
          },
        ]}
      />
    </div>
  );
}

export default App;
