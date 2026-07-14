export interface WaterSample {
  id: string;
  name: string;
  description: string;
  expectedHardness: number; // in ppm (mg/L CaCO3)
  trueEndpointVolume: number; // mL of 0.01M EDTA needed for 50mL sample
  origin: string;
  sourceType: 'soft' | 'moderate' | 'hard' | 'very-hard' | 'extreme';
}

export type SimStep = 
  | 'SELECT_SAMPLE'
  | 'ADD_BUFFER'
  | 'ADD_INDICATOR'
  | 'TITRATE'
  | 'COMPLETED';

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // index of options
  explanation: string;
}

export interface LabRecord {
  id: string;
  timestamp: string;
  sampleName: string;
  sampleVolume: number; // mL
  edtaConcentration: number; // M
  edtaVolumeUsed: number; // mL
  calculatedHardness: number; // ppm (user calculation)
  actualHardness: number; // ppm
  isCorrect: boolean;
}
