import { useState } from 'react';
import './App.css';

function App() {
  const [activeBtn, setActiveBtn] = useState('on');

  return (
    <>
      <div className="container">
        <h1>Hello World!</h1>
        <p>This my first react site</p>
      </div>

      <div className="clicks">
        {}
        <button
          className={activeBtn === 'on' ? 'on btn active' : 'on btn'}
          onClick={() => setActiveBtn('on')}
        >
          On me
        </button>

        <button
          className={activeBtn === 'off' ? 'off btn active' : 'off btn'}
          onClick={() => setActiveBtn('off')}
        >
          Off me
        </button>
      </div>
    </>
  );
}

export default App;
