
import React, { useState, useEffect } from 'react';
import PassportBook from './components/PassportBook';

const App: React.FC = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const targetWidth = 850;
      const targetHeight = 700;
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      const widthScale = windowWidth / targetWidth;
      const heightScale = windowHeight / targetHeight;
      
      // Use the smaller scale to ensure it fits in both dimensions
      const finalScale = Math.min(widthScale, heightScale, 1);
      setScale(finalScale);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#050b14] overflow-hidden fixed inset-0">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-900 rounded-full blur-[120px]" />
      </div>

      <main className="w-full flex flex-col items-center justify-center z-10">
        <header className="text-center mb-6">
          <h1 className="text-amber-500/40 font-['Cinzel'] text-xs tracking-[0.3em] mb-2 uppercase">
            A Journey of Love Awaits
          </h1>
          <div className="h-[1px] w-12 bg-amber-500/20 mx-auto" />
        </header>
        
        <div className="perspective-1500 w-full flex items-center justify-center relative">
          <div 
            style={{ 
              transform: `scale(${scale})`, 
              transition: 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
              transformOrigin: 'center center'
            }}
          >
            <PassportBook />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
