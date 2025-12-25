
import React, { useState } from 'react';
import { Plane, QrCode } from 'lucide-react';

const BoardingPass: React.FC = () => {
  const [rsvpStatus, setRsvpStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRsvpStatus("SUBMITTED");
  };

  return (
    <div className="w-full h-full bg-[#FDFBF7] paper-texture flex flex-col p-6">
      <div className="border-2 border-dashed border-slate-300 p-4 rounded-lg h-full flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6 bg-slate-900 text-amber-500 p-3 rounded">
          <div className="flex items-center gap-2">
            <Plane size={20} />
            <span className="font-['Cinzel'] font-bold tracking-widest text-sm">BOARDING PASS</span>
          </div>
          <span className="font-['Courier_Prime'] text-[10px] font-bold">FLIGHT: RP-1218</span>
        </div>

        <div className="flex-1">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-6">
            <div>
              <p className="text-[9px] text-slate-400 uppercase font-['Courier_Prime']">Passenger</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200">VALUED GUEST</p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400 uppercase font-['Courier_Prime']">Gate</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200">LOVE-01</p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400 uppercase font-['Courier_Prime']">From</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200">SOLITUDE</p>
            </div>
            <div>
              <p className="text-[9px] text-slate-400 uppercase font-['Courier_Prime']">To</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200">FOREVER</p>
            </div>
          </div>

          <div className="bg-amber-50 p-4 rounded-md border border-amber-100 mb-6 relative z-50">
            <h4 className="text-amber-900 font-['Cinzel'] text-xs font-bold mb-3 border-b border-amber-200 pb-1">
              RSVP CONFIRMATION
            </h4>
            
            {!rsvpStatus ? (
              <form onSubmit={handleSubmit} className="space-y-4 pointer-events-auto">
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="rsvp" className="w-4 h-4 accent-amber-600 cursor-pointer" required />
                    <span className="text-xs font-['Courier_Prime'] text-slate-700 group-hover:text-amber-800 transition-colors">Confirm Seat</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="rsvp" className="w-4 h-4 accent-slate-600 cursor-pointer" />
                    <span className="text-xs font-['Courier_Prime'] text-slate-700 group-hover:text-amber-800 transition-colors">Regretfully Decline</span>
                  </label>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-slate-900 text-amber-500 py-2.5 rounded text-xs font-['Cinzel'] font-bold tracking-widest hover:bg-black transition-all shadow-lg active:scale-95 transform cursor-pointer border border-amber-500/20 z-10"
                >
                  VALIDATE TICKET
                </button>
              </form>
            ) : (
              <div className="text-center py-4">
                <div className="text-green-600 font-['Courier_Prime'] font-bold text-sm mb-1 uppercase tracking-tighter">✓ Response Registered</div>
                <p className="text-slate-500 text-[10px] font-['Courier_Prime']">Your seat awaits in Udaipur!</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer/Stubs */}
        <div className="mt-auto border-t-2 border-dashed border-slate-200 pt-4 flex items-end justify-between">
          <div className="flex gap-4">
            <div className="p-1 border border-slate-300 rounded bg-white">
              <QrCode size={48} className="text-slate-800" />
            </div>
            <div className="font-['Courier_Prime'] text-[9px] text-slate-500 uppercase">
              <p>Section: VIP</p>
              <p>Seat: HEART-01</p>
              <p>Ref: RA-PR-121825</p>
            </div>
          </div>
          <div className="text-right">
             <span className="text-amber-800 font-['Cinzel'] text-[10px] font-bold tracking-tighter">UNION AIRWAYS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardingPass;
