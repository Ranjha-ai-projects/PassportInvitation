
import React from 'react';
import { COUPLE_DATA } from '../../constants';

interface IdentityPageProps {
  side: 'left' | 'right';
}

const IdentityPage: React.FC<IdentityPageProps> = ({ side }) => {
  if (side === 'left') {
    return (
      <div className="w-full h-full bg-[#FDFBF7] paper-texture p-8 flex flex-col border-r border-slate-200">
        <div className="mb-12">
          <h3 className="text-slate-800 font-['Cinzel'] text-lg font-bold border-b border-slate-300 pb-2">VISAS</h3>
        </div>
        
        <div className="flex-1 flex flex-col justify-center items-center text-center px-4">
          <p className="text-slate-500 font-['Courier_Prime'] italic mb-4">
            "We travel not to escape life, but for life not to escape us."
          </p>
          <div className="w-16 h-16 border-2 border-slate-300 rounded-full flex items-center justify-center mb-4">
            <span className="text-slate-300 font-['Cinzel']">S</span>
          </div>
          <p className="text-slate-700 font-['Playfair_Display'] text-sm leading-relaxed">
            You are cordially invited to witness the union of two souls as they embark on their greatest journey yet.
          </p>
        </div>

        <div className="mt-auto pt-8 border-t border-slate-200">
          <p className="text-slate-400 font-['Courier_Prime'] text-[10px] uppercase text-center tracking-widest">
            Page 01
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#FDFBF7] paper-texture p-6 flex flex-col border-l border-slate-200">
      <div className="flex justify-between items-start mb-6">
        <div className="text-slate-800 font-['Courier_Prime'] text-xs font-bold leading-none">
          REPUBLIC OF UNION<br/>PASSPORT
        </div>
        <div className="text-amber-600 font-['Cinzel'] font-bold text-lg">RP</div>
      </div>

      <div className="flex gap-4 mb-4">
        {/* Passport Photo */}
        <div className="w-32 h-40 bg-slate-200 rounded border-2 border-slate-300 overflow-hidden relative grayscale sepia-[0.3]">
          <img 
            src={COUPLE_DATA.photoUrl} 
            alt="Couple" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-800/10 pointer-events-none" />
        </div>

        {/* Top Data Fields */}
        <div className="flex-1 space-y-3">
          <div>
            <label className="text-slate-400 font-['Courier_Prime'] text-[9px] uppercase block">Type / Type / Code</label>
            <span className="text-slate-800 font-['Courier_Prime'] text-xs font-bold">P / RP</span>
          </div>
          <div>
            <label className="text-slate-400 font-['Courier_Prime'] text-[9px] uppercase block">Surname / Nom</label>
            <span className="text-slate-800 font-['Courier_Prime'] text-sm font-bold uppercase">{COUPLE_DATA.surname}</span>
          </div>
          <div>
            <label className="text-slate-400 font-['Courier_Prime'] text-[9px] uppercase block">Given Names / Prénoms</label>
            <span className="text-slate-800 font-['Courier_Prime'] text-sm font-bold uppercase">{COUPLE_DATA.groomName} & {COUPLE_DATA.brideName}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-slate-400 font-['Courier_Prime'] text-[9px] uppercase block">Nationality / Nationalité</label>
          <span className="text-slate-800 font-['Courier_Prime'] text-xs font-bold uppercase">{COUPLE_DATA.nationality}</span>
        </div>
        <div>
          <label className="text-slate-400 font-['Courier_Prime'] text-[9px] uppercase block">Date of Issue / Date d'émission</label>
          <span className="text-slate-800 font-['Courier_Prime'] text-xs font-bold">{COUPLE_DATA.weddingDate}</span>
        </div>
        <div>
          <label className="text-slate-400 font-['Courier_Prime'] text-[9px] uppercase block">Place of Birth / Lieu de naissance</label>
          <span className="text-slate-800 font-['Courier_Prime'] text-xs font-bold uppercase">{COUPLE_DATA.location}</span>
        </div>
        <div>
          <label className="text-slate-400 font-['Courier_Prime'] text-[9px] uppercase block">Sex / Sexe</label>
          <span className="text-slate-800 font-['Courier_Prime'] text-xs font-bold uppercase">U / UNIFIED</span>
        </div>
      </div>

      {/* Machine Readable Zone (MRZ) */}
      <div className="mt-auto p-3 bg-slate-200/50 rounded-sm font-['Courier_Prime'] text-[10px] leading-tight tracking-[0.15em] text-slate-600 border-t border-slate-300">
        P&lt;RP{COUPLE_DATA.surname}&lt;&lt;{COUPLE_DATA.groomName}&lt;{COUPLE_DATA.brideName}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br/>
        WED20251218&lt;RP&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
      </div>
    </div>
  );
};

export default IdentityPage;
