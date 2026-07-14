import React from 'react';
import { 
  Atom, Beaker, HelpCircle, Info, BookOpen, 
  Lightbulb, ShieldAlert, Sparkles, TestTube2 
} from 'lucide-react';
import { THEORY_SECTIONS } from '../data';

export default function LabTheory() {
  return (
    <div id="lab-theory-panel" className="bg-[#FDFCF8] border-2 border-[#1A1A1A] overflow-hidden space-y-8 p-6 lg:p-10 rounded-none">
      {/* Title block */}
      <div className="border-b border-stone-300 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-stone-100 border border-stone-300">
            <BookOpen className="w-5 h-5 text-[#1A1A1A]" />
          </div>
          <div>
            <h3 className="font-serif italic text-xl text-[#1A1A1A]">Theory & Chemical Principles</h3>
            <p className="text-xs font-sans uppercase tracking-widest text-stone-500 mt-1">Master the science of EDTA complexometry and calcium-magnesium titration</p>
          </div>
        </div>
      </div>

      {/* Grid of core topics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {THEORY_SECTIONS.map((section, idx) => (
          <div key={idx} className="bg-white border border-stone-300 p-5 rounded-none space-y-3 hover:bg-stone-50/50 transition">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-stone-100 border border-stone-200 text-[#1A1A1A]">
                {section.icon === 'Droplet' && <TestTube2 className="w-4 h-4" />}
                {section.icon === 'Atom' && <Atom className="w-4 h-4" />}
                {section.icon === 'Beaker' && <Beaker className="w-4 h-4" />}
              </span>
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#1A1A1A]">{section.title}</h4>
            </div>
            <p className="text-xs font-serif text-stone-600 leading-relaxed font-normal">{section.content}</p>
          </div>
        ))}
      </div>

      {/* Structured chemical formulas card */}
      <div className="border-2 border-[#1A1A1A] rounded-none p-6 bg-white">
        <h4 className="text-[10px] font-sans font-bold text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
          <Atom className="w-4 h-4 text-[#1A1A1A]" />
          Reaction Mechanism Equations
        </h4>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-white border border-stone-200 p-4 rounded-none space-y-2 text-center">
            <div className="text-[9px] font-sans font-bold text-rose-700 tracking-widest uppercase">1. Indicator Dye Complexation</div>
            <div className="font-mono bg-rose-50/40 p-2 text-rose-900 text-xs font-semibold border border-rose-200">
              M²⁺ + HIn²⁻ ⇌ [M-In]⁻ + H⁺
            </div>
            <p className="text-[11px] font-serif text-stone-600 leading-normal">
              Divalent metals (<strong className="text-stone-800 font-sans">M = Ca/Mg</strong>) chelate with EBT indicator (blue) to yield a <strong className="text-rose-700">Wine Red complex</strong>.
            </p>
          </div>

          <div className="bg-white border border-stone-200 p-4 rounded-none space-y-2 text-center">
            <div className="text-[9px] font-sans font-bold text-stone-700 tracking-widest uppercase">2. EDTA Primary Titration</div>
            <div className="font-mono bg-stone-50 p-2 text-stone-800 text-xs font-semibold border border-stone-200">
              M²⁺ + H₂Y²⁻ ⇌ [M-Y]²⁻ + 2H⁺
            </div>
            <p className="text-[11px] font-serif text-stone-600 leading-normal">
              As EDTA is added, it reacts with free uncomplexed metal cations to form a highly stable, colorless metal-EDTA chelate.
            </p>
          </div>

          <div className="bg-white border border-stone-200 p-4 rounded-none space-y-2 text-center">
            <div className="text-[9px] font-sans font-bold text-blue-700 tracking-widest uppercase">3. Equivalence End-point</div>
            <div className="font-mono bg-blue-50/40 p-2 text-blue-900 text-xs font-semibold border border-blue-200">
              [M-In]⁻ + H₂Y²⁻ ⇌ [M-Y]²⁻ + HIn²⁻ + H⁺
            </div>
            <p className="text-[11px] font-serif text-stone-600 leading-normal">
              EDTA is stronger than EBT, displacing the indicator from the metal. The free EBT returns to its <strong className="text-blue-700">Steel Blue color</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Step by Step Lab Procedure */}
      <div className="space-y-4">
        <h4 className="text-xs font-sans font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
          <TestTube2 className="w-4 h-4 text-stone-700" />
          Lab Bench Procedural Checklist
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-stone-50 border border-stone-300 p-5 rounded-none space-y-3">
            <h5 className="font-sans font-bold text-xs uppercase tracking-wider text-[#1A1A1A]">Reagents List:</h5>
            <ul className="text-xs font-serif text-stone-600 space-y-2 font-normal list-disc pl-4 leading-normal">
              <li><span className="font-sans font-semibold text-[#1A1A1A]">Water Sample (50.0 mL)</span>: Contains Ca²⁺ and Mg²⁺ concentrations.</li>
              <li><span className="font-sans font-semibold text-[#1A1A1A]">EDTA Standard Solution (0.01M)</span>: The metal chelating titrant in the burette.</li>
              <li><span className="font-sans font-semibold text-[#1A1A1A]">Ammonia Buffer (pH 10)</span>: Keeps solution basic to stabilize EBT color.</li>
              <li><span className="font-sans font-semibold text-[#1A1A1A]">Eriochrome Black T (EBT)</span>: The metallochromic visual indicator.</li>
            </ul>
          </div>

          <div className="bg-stone-50 border border-stone-300 p-5 rounded-none space-y-3">
            <h5 className="font-sans font-bold text-xs uppercase tracking-wider text-[#1A1A1A]">Safety & Lab Precautions:</h5>
            <ul className="text-xs font-serif text-stone-600 space-y-2 font-normal list-decimal pl-4 leading-normal">
              <li>Wear eye protective safety goggles and rubber gloves at all times.</li>
              <li>Avoid breathing ammonia gas vapors from the pH 10 buffer solution. Dispense inside the fume hood if needed.</li>
              <li>Perform a rough first titration to find the expected endpoint volume, then a second slow titration for high precision.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Difference between temporary and permanent hardness */}
      <div className="border-2 border-[#1A1A1A] rounded-none overflow-hidden">
        <div className="bg-[#1A1A1A] px-5 py-3 font-sans font-bold text-xs text-white uppercase tracking-wider">
          Difference: Temporary vs. Permanent Hardness
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-300 text-xs text-stone-600 bg-white">
          <div className="p-5 space-y-2">
            <h5 className="font-sans font-bold text-[#1A1A1A] text-xs uppercase tracking-wider">Temporary Hardness</h5>
            <p className="font-serif leading-relaxed">
              Caused by the presence of dissolved calcium and magnesium hydrogencarbonates (bicarbonates) like <code className="bg-stone-100 border border-stone-200 font-mono px-1 py-0.5 text-stone-800">Ca(HCO₃)₂</code>.
            </p>
            <p className="font-serif leading-relaxed text-[11px] text-stone-500">
              <strong>Removal:</strong> Can be easily removed by boiling. The bicarbonates decompose to form insoluble calcium carbonate (limescale crust) which precipitates out:
              <br />
              <code className="block bg-stone-50 border border-stone-200 p-2 text-stone-700 font-mono text-[9px] mt-2 text-center">
                Ca(HCO₃)₂ (aq) + Heat ⇌ CaCO₃ (s)↓ + H₂O + CO₂
              </code>
            </p>
          </div>

          <div className="p-5 space-y-2">
            <h5 className="font-sans font-bold text-[#1A1A1A] text-xs uppercase tracking-wider">Permanent Hardness</h5>
            <p className="font-serif leading-relaxed">
              Caused by dissolved calcium and magnesium sulfates (<code className="bg-stone-100 border border-stone-200 font-mono px-1 py-0.5 text-stone-800">CaSO₄</code>, <code className="bg-stone-100 border border-stone-200 font-mono px-1 py-0.5 text-stone-800">MgSO₄</code>) or chlorides.
            </p>
            <p className="font-serif leading-relaxed text-[11px] text-stone-500">
              <strong>Removal:</strong> Cannot be removed by simple boiling, as these salts do not decompose upon heating. Requires chemical treatment such as ion-exchange resins or water softeners:
              <br />
              <code className="block bg-stone-50 border border-stone-200 p-2 text-stone-700 font-mono text-[9px] mt-2 text-center">
                Ca²⁺ (aq) + Na₂CO₃ (aq) ⇌ CaCO₃ (s)↓ + 2Na⁺
              </code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
