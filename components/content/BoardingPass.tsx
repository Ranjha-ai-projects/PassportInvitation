
import React, { useState } from 'react';
<<<<<<< HEAD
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
=======
import { Plane, QrCode, Send } from 'lucide-react';

const WHATSAPP_PHONE_NUMBER = '919878627770';

const BoardingPass: React.FC = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState<'Attending' | 'Not Attending'>('Attending');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleWhatsAppRSVP = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Please enter your name to validate your boarding pass. ✨');
      return;
    }

    setIsSubmitting(true);

    let whatsappMessage = `💍 *Rahul ❤️ Priya*\n\n`;
    whatsappMessage += `*Name:* ${name.trim()}\n`;
    whatsappMessage += `*Status:* ${attendance === 'Attending' ? 'Joyfully Attending! ✨' : 'Sadly, Cannot Make It'}\n`;

    if (message.trim()) {
      whatsappMessage += `*Note:* ${message.trim()}\n`;
    }

    whatsappMessage += `\nLooking forward to celebrating! ❤️`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="w-full h-full bg-[#FDFBF7] paper-texture flex flex-col p-5 sm:p-6 overflow-hidden">
      <div className="border-2 border-dashed border-slate-300 p-4 rounded-lg h-full flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between mb-4 bg-slate-900 text-amber-500 p-3 rounded">
          <div className="flex items-center gap-2">
            <Plane size={18} />
            <span className="font-['Cinzel'] font-bold tracking-widest text-xs">BOARDING PASS</span>
          </div>
          <span className="font-['Courier_Prime'] text-[9px] font-bold">FLIGHT: RP-1218</span>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4">
            <div>
              <p className="text-[8px] text-slate-400 uppercase font-['Courier_Prime']">Passenger</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200 text-[10px] truncate">VALUED GUEST</p>
            </div>
            <div>
              <p className="text-[8px] text-slate-400 uppercase font-['Courier_Prime']">Gate</p>
              <p className="text-slate-800 font-bold font-['Courier_Prime'] border-b border-slate-200 text-[10px]">LOVE-01</p>
            </div>
          </div>

          <div className="bg-amber-50/50 p-4 rounded border border-amber-100 mb-4">
            <h4 className="text-amber-900 font-['Cinzel'] text-[10px] font-bold mb-3 border-b border-amber-200 pb-1 flex justify-between">
              RSVP VALIDATION <span>REQUIRED</span>
            </h4>

            <form onSubmit={handleWhatsAppRSVP} className="space-y-3 pointer-events-auto">
              <div>
                <label className="text-[8px] text-slate-400 uppercase font-['Courier_Prime'] block mb-1">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.g., John & Jane Doe"
                  className="w-full bg-white/50 border border-slate-200 rounded px-2 py-1.5 text-[10px] font-['Courier_Prime'] focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="flex gap-4 py-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    checked={attendance === 'Attending'}
                    onChange={() => setAttendance('Attending')}
                    className="w-3 h-3 accent-amber-600"
                  />
                  <span className="text-[9px] font-['Courier_Prime'] text-slate-700">Attending</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    checked={attendance === 'Not Attending'}
                    onChange={() => setAttendance('Not Attending')}
                    className="w-3 h-3 accent-slate-400"
                  />
                  <span className="text-[9px] font-['Courier_Prime'] text-slate-700">Declined</span>
                </label>
              </div>

              <div>
                <label className="text-[8px] text-slate-400 uppercase font-['Courier_Prime'] block mb-1">Special Note</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Any dietary restrictions or wishes..."
                  rows={2}
                  className="w-full bg-white/50 border border-slate-200 rounded px-2 py-1.5 text-[10px] font-['Courier_Prime'] focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-900 text-amber-500 py-2 rounded text-[10px] font-['Cinzel'] font-bold tracking-widest hover:bg-black transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'VALIDATING...' : (
                  <>
                    VALIDATE TICKET <Send size={12} />
                  </>
                )}
              </button>
            </form>
>>>>>>> 19cef8f (additinal changes)
          </div>
        </div>

        {/* Footer/Stubs */}
<<<<<<< HEAD
        <div className="mt-auto border-t-2 border-dashed border-slate-200 pt-4 flex items-end justify-between">
          <div className="flex gap-4">
            <div className="p-1 border border-slate-300 rounded bg-white">
              <QrCode size={48} className="text-slate-800" />
            </div>
            <div className="font-['Courier_Prime'] text-[9px] text-slate-500 uppercase">
=======
        <div className="mt-auto border-t-2 border-dashed border-slate-200 pt-3 flex items-end justify-between">
          <div className="flex gap-3">
            <div className="p-1 border border-slate-200 rounded bg-white">
              <QrCode size={40} className="text-slate-800" />
            </div>
            <div className="font-['Courier_Prime'] text-[8px] text-slate-500 uppercase leading-tight">
>>>>>>> 19cef8f (additinal changes)
              <p>Section: VIP</p>
              <p>Seat: HEART-01</p>
              <p>Ref: RA-PR-121825</p>
            </div>
          </div>
          <div className="text-right">
<<<<<<< HEAD
             <span className="text-amber-800 font-['Cinzel'] text-[10px] font-bold tracking-tighter">UNION AIRWAYS</span>
=======
            <span className="text-amber-800 font-['Cinzel'] text-[9px] font-bold tracking-tighter">UNION AIRWAYS</span>
>>>>>>> 19cef8f (additinal changes)
          </div>
        </div>
      </div>
    </div>
  );
};

<<<<<<< HEAD
=======

>>>>>>> 19cef8f (additinal changes)
export default BoardingPass;
