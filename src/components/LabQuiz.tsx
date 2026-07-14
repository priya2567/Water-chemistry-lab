import React, { useState } from 'react';
import { 
  Award, HelpCircle, CheckCircle2, XCircle, RotateCcw, 
  ArrowRight, ShieldCheck, Sparkles 
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data';

export default function LabQuiz() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const activeQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswered) return;
    setIsAnswered(true);
    if (selectedOption === activeQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  const getPerformanceFeedback = (finalScore: number) => {
    const ratio = finalScore / QUIZ_QUESTIONS.length;
    if (ratio === 1) return { title: 'Water Hardness Specialist!', desc: 'Perfect score! You have completely mastered the chemistry of EDTA complexometry.' };
    if (ratio >= 0.7) return { title: 'Experienced Lab Analyst', desc: 'Excellent job! You have a solid grasp of indicators, buffers, and stoichiometric math calculations.' };
    return { title: 'Chemistry Cadet', desc: 'Good effort! Review the chemical theory and equations panel to solidify your understanding of titration concepts.' };
  };

  return (
    <div id="lab-quiz-panel" className="bg-[#FDFCF8] border-2 border-[#1A1A1A] overflow-hidden max-w-3xl mx-auto rounded-none">
      {/* Header bar */}
      <div className="px-6 py-5 border-b border-stone-300 flex items-center justify-between bg-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-stone-100 border border-stone-300">
            <Award className="w-5 h-5 text-[#1A1A1A]" />
          </div>
          <div>
            <h3 className="font-serif italic text-lg text-[#1A1A1A]">Concept Mastery Challenge</h3>
            <p className="text-xs font-sans uppercase tracking-widest text-stone-500 mt-1">Test your knowledge on complexometric titrations and safety practices</p>
          </div>
        </div>

        {!quizFinished && (
          <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#1A1A1A] bg-stone-100 border border-stone-300 px-3 py-1">
            Question {currentIdx + 1} / {QUIZ_QUESTIONS.length}
          </span>
        )}
      </div>

      <div className="p-6">
        {quizFinished ? (
          <div className="py-8 text-center space-y-6 max-w-md mx-auto">
            <div className="w-16 h-16 bg-stone-100 border border-stone-300 flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8 text-[#1A1A1A]" />
            </div>

            <div className="space-y-2">
              <h4 className="font-serif italic text-xl text-[#1A1A1A]">
                {getPerformanceFeedback(score).title}
              </h4>
              <p className="text-xs font-serif text-stone-600 leading-relaxed font-normal">
                {getPerformanceFeedback(score).desc}
              </p>
            </div>

            {/* Score circle */}
            <div className="bg-white p-5 border-2 border-[#1A1A1A] inline-block">
              <span className="text-[9px] font-sans font-bold text-stone-400 uppercase tracking-widest block mb-1">Your Final Score</span>
              <div className="text-3xl font-bold text-[#1A1A1A] font-mono">
                {score} <span className="text-stone-400 text-lg">/ {QUIZ_QUESTIONS.length}</span>
              </div>
            </div>

            <button
              id="btn-restart-quiz"
              onClick={handleRestartQuiz}
              className="w-full py-3 bg-[#1A1A1A] hover:bg-stone-800 text-white text-xs font-sans uppercase tracking-widest font-bold transition flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Challenge
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Question Text */}
            <div className="space-y-2">
              <span className="text-[9px] font-sans font-bold text-stone-400 tracking-widest uppercase block">Current Question</span>
              <h4 className="font-serif italic text-base text-[#1A1A1A] leading-relaxed">
                {activeQuestion.question}
              </h4>
            </div>

            {/* Options list */}
            <div className="space-y-3">
              {activeQuestion.options.map((option, idx) => {
                let optionStyle = "border-stone-300 hover:border-[#1A1A1A] hover:bg-stone-50";
                
                if (selectedOption === idx && !isAnswered) {
                  optionStyle = "border-[#1A1A1A] bg-stone-100 text-[#1A1A1A] font-bold";
                }

                if (isAnswered) {
                  if (idx === activeQuestion.correctAnswer) {
                    optionStyle = "border-emerald-600 bg-emerald-50/50 text-emerald-950 font-bold";
                  } else if (selectedOption === idx) {
                    optionStyle = "border-rose-600 bg-rose-50/50 text-rose-950 font-bold";
                  } else {
                    optionStyle = "border-stone-200 opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    id={`quiz-option-${idx}`}
                    onClick={() => handleSelectOption(idx)}
                    disabled={isAnswered}
                    className={`w-full text-left p-4 border rounded-none transition text-xs font-medium flex items-center justify-between font-sans ${optionStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && idx === activeQuestion.correctAnswer && (
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-700 shrink-0" />
                    )}
                    {isAnswered && selectedOption === idx && idx !== activeQuestion.correctAnswer && (
                      <XCircle className="w-4.5 h-4.5 text-rose-700 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Action buttons */}
            <div className="pt-4 border-t border-stone-300 flex items-center justify-between">
              <div>
                {selectedOption !== null && !isAnswered && (
                  <p className="text-[10px] font-serif text-stone-500 italic">Ready to check your answer?</p>
                )}
              </div>
              
              {!isAnswered ? (
                <button
                  id="btn-submit-answer"
                  onClick={handleSubmitAnswer}
                  disabled={selectedOption === null}
                  className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-stone-800 disabled:opacity-40 text-white text-xs font-sans uppercase tracking-widest font-bold transition"
                >
                  Verify Answer
                </button>
              ) : (
                <button
                  id="btn-next-question"
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 bg-stone-800 hover:bg-stone-900 text-white text-xs font-sans uppercase tracking-widest font-bold transition flex items-center gap-1"
                >
                  {currentIdx + 1 === QUIZ_QUESTIONS.length ? 'Show Results' : 'Next Question'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Scientific Explanation card */}
            {isAnswered && (
              <div className="p-4 bg-white border border-stone-300 text-xs space-y-2">
                <h5 className="font-sans font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
                  Chemistry Insight
                </h5>
                <p className="text-stone-600 font-serif leading-relaxed font-normal">{activeQuestion.explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
