
import React, { useRef, useState, useEffect } from 'react';
import { Eraser, Trash2, Download } from 'lucide-react';

const DrawingSection: React.FC<{ onBack: () => void }> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#ec4899');
  const [brushSize, setBrushSize] = useState(8);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    draw(e);
  };

  const endDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    ctx?.beginPath();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    ctx.lineWidth = brushSize;
    ctx.strokeStyle = color;
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className="space-y-4 flex flex-col h-full">
      <div className="flex gap-2 overflow-x-auto pb-2 items-center">
        {['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#000000'].map(c => (
          <button 
            key={c}
            onClick={() => setColor(c)}
            className={`w-10 h-10 rounded-full border-4 flex-shrink-0 transition-transform ${color === c ? 'scale-125 border-gray-300 shadow-lg' : 'border-white'}`}
            style={{ backgroundColor: c }}
          />
        ))}
        <button 
          onClick={() => setColor('#ffffff')}
          className={`p-2 rounded-full border-2 ${color === '#ffffff' ? 'bg-gray-200' : 'bg-white'}`}
        >
          <Eraser size={24} />
        </button>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-inner border-4 border-pink-100 overflow-hidden touch-none relative">
        <canvas 
          ref={canvasRef}
          width={window.innerWidth > 800 ? 800 : window.innerWidth - 40}
          height={400}
          onMouseDown={startDrawing}
          onMouseUp={endDrawing}
          onMouseMove={draw}
          onTouchStart={startDrawing}
          onTouchEnd={endDrawing}
          onTouchMove={draw}
          className="w-full h-full cursor-crosshair"
        />
        <div className="absolute top-4 left-4 bg-white/80 p-2 rounded-lg pointer-events-none text-xs font-bold text-gray-500 uppercase tracking-widest">
          Draw something fun! 🎨
        </div>
      </div>

      <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-4">
          <input 
            type="range" 
            min="2" 
            max="30" 
            value={brushSize} 
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-24 accent-pink-500"
          />
          <span className="text-sm font-bold text-gray-400">Brush Size</span>
        </div>
        <button 
          onClick={clearCanvas}
          className="flex items-center gap-2 bg-red-50 text-red-500 px-4 py-2 rounded-xl font-bold hover:bg-red-100 bubbly-button"
        >
          <Trash2 size={20} /> Clear
        </button>
      </div>
    </div>
  );
};

export default DrawingSection;
