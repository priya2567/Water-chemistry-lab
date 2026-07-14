import React, { useState, useEffect } from 'react';
import { 
  Beaker, BookOpen, FileSpreadsheet, Award, Droplet, Info, HelpCircle 
} from 'lucide-react';
import { LabRecord } from './types';
import LabSimulator from './components/LabSimulator';
import LabTheory from './components/LabTheory';
import LabNotebook from './components/LabNotebook';
import LabQuiz from './components/LabQuiz';

export default function App() {
  const [activeTab, setActiveTab] = useState<'simulator' | 'theory' | 'notebook' | 'quiz'>('simulator');
  const [records, setRecords] = useState<LabRecord[]>([]);

  // Load records from localstorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('water_hardness_lab_records');
      if (stored) {
        setRecords(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading lab records from localStorage:', e);
    }
  }, []);

  // Save records to localstorage on change
  const handleAddRecord = (newRecord: LabRecord) => {
    const updated = [newRecord, ...records];
    setRecords(updated);
    try {
      localStorage.setItem('water_hardness_lab_records', JSON.stringify(updated));
    } catch (e) {
      console.error('Error saving lab record to localStorage:', e);
    }
  };

  const handleClearRecords = () => {
    if (window.confirm('Are you sure you want to delete all entries from your Lab Notebook?')) {
      setRecords([]);
      try {
        localStorage.removeItem('water_hardness_lab_records');
      } catch (e) {
        console.error('Error clearing localStorage records:', e);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A1A1A] font-serif flex flex-col justify-between p-4 sm:p-8 md:p-12 selection:bg-stone-200">
      <div className="max-w-7xl mx-auto w-full">
        {/* Editorial Header Section */}
        <header className="border-b-2 border-[#1A1A1A] pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="max-w-2xl">
            <p className="font-sans uppercase tracking-[0.3em] text-[10px] font-bold mb-2 text-stone-500">
              Inorganic Chemistry • Lab No. 04
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light leading-none tracking-tight text-[#1A1A1A]">
              Water Hardness <br/>
              <span className="italic font-serif">Analysis & Titration</span>
            </h1>
          </div>
          <div className="text-left md:text-right font-sans text-xs uppercase tracking-wider text-stone-600 space-y-1">
            <p><span className="font-bold text-[#1A1A1A]">STUDENT:</span> PRIYA R. SHARMA</p>
            <p><span className="font-bold text-[#1A1A1A]">SEMESTER:</span> AUTUMN 2026</p>
            <p><span className="font-bold text-[#1A1A1A]">SECTION:</span> CHEM-302 (LAB DESK 04)</p>
          </div>
        </header>

        {/* Navigation Tabs - Editorial Style */}
        <div className="mb-8 border-b border-stone-200 pb-4 flex flex-wrap gap-2 items-center justify-between">
          <nav className="flex flex-wrap gap-1">
            <button
              id="tab-simulator"
              onClick={() => setActiveTab('simulator')}
              className={`flex items-center gap-2 px-4 py-2 font-sans text-xs uppercase tracking-widest transition duration-150 ${
                activeTab === 'simulator'
                  ? 'bg-[#1A1A1A] text-white font-bold'
                  : 'text-stone-500 hover:text-[#1A1A1A] hover:bg-stone-100'
              }`}
            >
              <Beaker className="w-3.5 h-3.5" />
              Titration Desk
            </button>

            <button
              id="tab-theory"
              onClick={() => setActiveTab('theory')}
              className={`flex items-center gap-2 px-4 py-2 font-sans text-xs uppercase tracking-widest transition duration-150 ${
                activeTab === 'theory'
                  ? 'bg-[#1A1A1A] text-white font-bold'
                  : 'text-stone-500 hover:text-[#1A1A1A] hover:bg-stone-100'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Scientific Theory
            </button>

            <button
              id="tab-notebook"
              onClick={() => setActiveTab('notebook')}
              className={`flex items-center gap-2 px-4 py-2 font-sans text-xs uppercase tracking-widest transition duration-150 relative ${
                activeTab === 'notebook'
                  ? 'bg-[#1A1A1A] text-white font-bold'
                  : 'text-stone-500 hover:text-[#1A1A1A] hover:bg-stone-100'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Lab Notebook
              {records.length > 0 && (
                <span className="ml-1 bg-amber-500 text-[#1A1A1A] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {records.length}
                </span>
              )}
            </button>

            <button
              id="tab-quiz"
              onClick={() => setActiveTab('quiz')}
              className={`flex items-center gap-2 px-4 py-2 font-sans text-xs uppercase tracking-widest transition duration-150 ${
                activeTab === 'quiz'
                  ? 'bg-[#1A1A1A] text-white font-bold'
                  : 'text-stone-500 hover:text-[#1A1A1A] hover:bg-stone-100'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              Concept Quiz
            </button>
          </nav>

          <div className="text-[11px] font-sans text-stone-500 italic mt-2 md:mt-0 flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            Stoichiometric Equivalence Goal: Wine Red → Steel Blue
          </div>
        </div>

        {/* Main Content Pane */}
        <main className="min-h-[500px]">
          <div className="transition-all duration-300">
            {activeTab === 'simulator' && (
              <div className="space-y-8">
                <LabSimulator onAddRecord={handleAddRecord} />
                
                {/* Editorial Prompt Block */}
                <div className="bg-stone-100 border border-stone-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white text-[#1A1A1A] border border-stone-200 mt-0.5 shrink-0">
                      <Info className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-[#1A1A1A] text-sm uppercase tracking-wider">Reference Materials Required?</h4>
                      <p className="text-xs font-sans text-stone-600 leading-relaxed mt-1">
                        Review the complex chemical equations, EBT indicator forms, and detailed differences between temporary and permanent water hardness inside the Theory guidelines.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab('theory')}
                    className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-stone-800 transition text-white font-sans text-xs uppercase tracking-widest font-bold shrink-0"
                  >
                    Study Theory Desk
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'theory' && <LabTheory />}

            {activeTab === 'notebook' && (
              <LabNotebook records={records} onClearRecords={handleClearRecords} />
            )}

            {activeTab === 'quiz' && <LabQuiz />}
          </div>
        </main>
      </div>

      {/* Editorial Decorative Footer */}
      <footer className="mt-16 pt-6 border-t border-stone-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] font-sans text-stone-400">
        <div className="flex flex-wrap gap-4 md:gap-8 justify-center sm:justify-start">
          <span>© ACADEMIC PRESS 2026</span>
          <span>JOURNAL OF ANALYTICAL CHEMICAL EDUCATION</span>
          <span>ISSN: 0884-2122</span>
        </div>
        <div className="flex gap-4">
          <span className="flex items-center gap-1 text-stone-500 uppercase tracking-widest text-[10px]">
            <Droplet className="w-3.5 h-3.5 text-stone-600" />
            0.01M EDTA Titrant
          </span>
          <span className="flex items-center gap-1 text-stone-500 uppercase tracking-widest text-[10px]">
            <Beaker className="w-3.5 h-3.5 text-stone-600" />
            pH 10 Ammonia Buffer
          </span>
        </div>
      </footer>
    </div>
  );
}
