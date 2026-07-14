import React from 'react';
import { 
  FileSpreadsheet, Trash2, ShieldCheck, ShieldAlert, 
  TrendingUp, HelpCircle, Award, Sparkles 
} from 'lucide-react';
import { LabRecord } from '../types';

interface LabNotebookProps {
  records: LabRecord[];
  onClearRecords: () => void;
}

export default function LabNotebook({ records, onClearRecords }: LabNotebookProps) {
  // Classification helper
  const getHardnessClassification = (hardness: number) => {
    if (hardness <= 60) return { label: 'Soft', color: 'bg-blue-50 text-blue-900 border-blue-300' };
    if (hardness <= 120) return { label: 'Moderately Hard', color: 'bg-stone-100 text-stone-800 border-stone-300' };
    if (hardness <= 180) return { label: 'Hard', color: 'bg-amber-50 text-amber-900 border-amber-300' };
    return { label: 'Very Hard', color: 'bg-rose-50 text-rose-900 border-rose-300' };
  };

  return (
    <div id="lab-notebook-panel" className="bg-[#FDFCF8] border-2 border-[#1A1A1A] overflow-hidden rounded-none">
      {/* Header */}
      <div className="px-6 py-5 border-b border-stone-300 flex items-center justify-between bg-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-stone-100 border border-stone-300">
            <FileSpreadsheet className="w-5 h-5 text-[#1A1A1A]" />
          </div>
          <div>
            <h3 className="font-serif italic text-lg text-[#1A1A1A]">Digital Lab Journal</h3>
            <p className="text-xs font-sans uppercase tracking-widest text-stone-500 mt-1">Persistent logs of your virtual chemistry titration trials</p>
          </div>
        </div>

        {records.length > 0 && (
          <button
            id="btn-clear-notebook"
            onClick={onClearRecords}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-sans font-bold uppercase tracking-widest text-rose-700 border border-rose-300 hover:bg-rose-50 transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Journal
          </button>
        )}
      </div>

      <div className="p-6">
        {records.length === 0 ? (
          <div className="py-16 text-center space-y-4 max-w-sm mx-auto">
            <div className="w-12 h-12 bg-stone-50 border border-stone-300 flex items-center justify-center mx-auto text-stone-400">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-sans font-bold uppercase tracking-wider text-[#1A1A1A] text-xs">No Lab Logs Yet</h4>
              <p className="text-xs font-serif text-stone-600 leading-relaxed">
                Run a titration in the <strong>Titration Desk</strong>. At the endpoint, verify your CaCO₃ hardness calculations to save an official record here.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Summary statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-stone-300 p-4 rounded-none flex items-center gap-4">
                <div className="px-3 py-2 bg-stone-100 border border-stone-300 text-[#1A1A1A] font-bold text-lg font-mono">
                  {records.length}
                </div>
                <div>
                  <h5 className="text-[9px] font-sans font-bold text-stone-400 uppercase tracking-widest">Completed Trials</h5>
                  <p className="text-xs font-serif italic text-stone-600">Recorded observations</p>
                </div>
              </div>

              <div className="bg-white border border-stone-300 p-4 rounded-none flex items-center gap-4">
                <div className="px-3 py-2 bg-stone-100 border border-stone-300 text-emerald-800 font-bold text-lg font-mono">
                  {records.filter(r => r.isCorrect).length}
                </div>
                <div>
                  <h5 className="text-[9px] font-sans font-bold text-stone-400 uppercase tracking-widest">Verified Math</h5>
                  <p className="text-xs font-serif italic text-stone-600">Stoichiometry confirmed</p>
                </div>
              </div>

              <div className="bg-white border border-stone-300 p-4 rounded-none flex items-center gap-4">
                <div className="px-3 py-2 bg-stone-100 border border-stone-300 text-indigo-950 font-bold text-xs font-mono flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  Max
                </div>
                <div>
                  <h5 className="text-[9px] font-sans font-bold text-stone-400 uppercase tracking-widest">Highest Hardness</h5>
                  <p className="text-xs font-sans font-bold text-[#1A1A1A]">
                    {Math.max(...records.map(r => r.actualHardness))} ppm
                  </p>
                </div>
              </div>
            </div>

            {/* Main logs table */}
            <div className="overflow-x-auto border border-stone-300">
              <table id="lab-records-table" className="w-full text-left border-collapse text-xs bg-white">
                <thead>
                  <tr className="bg-[#1A1A1A] text-white font-sans uppercase text-[10px] tracking-wider">
                    <th className="p-3.5 pl-4">Timestamp</th>
                    <th className="p-3.5">Water Sample</th>
                    <th className="p-3.5">Sample Vol</th>
                    <th className="p-3.5">EDTA Vol</th>
                    <th className="p-3.5">Your Calc</th>
                    <th className="p-3.5">Actual Hardness</th>
                    <th className="p-3.5 text-center">Result Grading</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-700">
                  {records.map((record) => {
                    const status = getHardnessClassification(record.actualHardness);
                    return (
                      <tr key={record.id} className="hover:bg-stone-50 transition">
                        <td className="p-3.5 pl-4 font-mono text-stone-400">{record.timestamp}</td>
                        <td className="p-3.5 font-sans font-bold text-[#1A1A1A]">{record.sampleName}</td>
                        <td className="p-3.5 font-mono">{record.sampleVolume}.00 mL</td>
                        <td className="p-3.5 font-mono text-stone-900 font-bold">{record.edtaVolumeUsed.toFixed(2)} mL</td>
                        <td className="p-3.5 font-mono">{record.calculatedHardness} ppm</td>
                        <td className="p-3.5 space-y-1.5">
                          <div className="font-mono font-bold text-stone-900">{record.actualHardness} ppm</div>
                          <span className={`inline-block px-1.5 py-0.5 text-[9px] font-sans uppercase tracking-wider font-bold rounded-none border ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                        <td className="p-3.5">
                          <div className="flex justify-center">
                            {record.isCorrect ? (
                              <span className="flex items-center gap-1 text-[9px] font-sans uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-300 px-2.5 py-1 font-bold">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                                Confirmed
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-[9px] font-sans uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-300 px-2.5 py-1 font-bold">
                                <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
                                Deviation
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* USGS Water Hardness Index chart */}
            <div className="p-5 bg-white border border-stone-300 space-y-3">
              <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#1A1A1A]" />
                USGS Classification Index of Water Hardness
              </h4>
              <p className="text-[11px] font-serif text-stone-600 leading-relaxed">
                Water hardness is expressed in mg/L of Calcium Carbonate (CaCO₃) equivalent. This maps your titration values to standard domestic water quality classifications:
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1">
                <div className="p-3 bg-blue-50/70 border border-blue-200 text-center">
                  <div className="text-[9px] font-sans font-bold tracking-widest text-blue-900 uppercase">SOFT WATER</div>
                  <div className="text-xs font-mono font-bold text-blue-950 mt-1">0 - 60 mg/L</div>
                  <div className="text-[10px] font-serif text-blue-800 mt-1">Minimal deposits</div>
                </div>

                <div className="p-3 bg-stone-50 border border-stone-200 text-center">
                  <div className="text-[9px] font-sans font-bold tracking-widest text-stone-700 uppercase">MODERATELY HARD</div>
                  <div className="text-xs font-mono font-bold text-stone-900 mt-1">61 - 120 mg/L</div>
                  <div className="text-[10px] font-serif text-stone-600 mt-1">Standard drinking</div>
                </div>

                <div className="p-3 bg-amber-50/70 border border-amber-200 text-center">
                  <div className="text-[9px] font-sans font-bold tracking-widest text-amber-900 uppercase">HARD WATER</div>
                  <div className="text-xs font-mono font-bold text-amber-950 mt-1">121 - 180 mg/L</div>
                  <div className="text-[10px] font-serif text-amber-800 mt-1">Soap lathers poorly</div>
                </div>

                <div className="p-3 bg-rose-50/70 border border-rose-200 text-center">
                  <div className="text-[9px] font-sans font-bold tracking-widest text-rose-900 uppercase">VERY HARD</div>
                  <div className="text-xs font-mono font-bold text-rose-950 mt-1">&gt; 180 mg/L</div>
                  <div className="text-[10px] font-serif text-rose-800 mt-1">High scaling hazard</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
