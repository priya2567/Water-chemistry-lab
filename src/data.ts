import { WaterSample, QuizQuestion } from './types';

export const WATER_SAMPLES: WaterSample[] = [
  {
    id: 'distilled',
    name: 'Distilled Water',
    description: 'Demineralized laboratory water. Used as a blank or control sample.',
    expectedHardness: 10,
    trueEndpointVolume: 0.50,
    origin: 'Lab Purification Unit',
    sourceType: 'soft',
  },
  {
    id: 'tap-water',
    name: 'Municipal Tap Water',
    description: 'Chlorinated, processed tap water from municipal water supply pipelines.',
    expectedHardness: 120,
    trueEndpointVolume: 6.00,
    origin: 'City Reservoir',
    sourceType: 'moderate',
  },
  {
    id: 'well-water',
    name: 'Underground Well Water',
    description: 'Groundwater retrieved directly from deep wells in limestone bedrock terrain.',
    expectedHardness: 250,
    trueEndpointVolume: 12.50,
    origin: 'Suburban Aquifer',
    sourceType: 'hard',
  },
  {
    id: 'mineral-water',
    name: 'Commercial Mineral Water',
    description: 'Bottled natural spring water high in mineral salts.',
    expectedHardness: 380,
    trueEndpointVolume: 19.00,
    origin: 'Volcanic Alpine Spring',
    sourceType: 'very-hard',
  },
  {
    id: 'sea-water-diluted',
    name: 'Ocean Sea Water (Diluted 1:10)',
    description: 'Diluted ocean water to fit reasonable titration scale. Has extremely high salt concentrations.',
    expectedHardness: 600,
    trueEndpointVolume: 30.00,
    origin: 'Coastal Estuary',
    sourceType: 'extreme',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'What is the chemical substance used as the titrant to determine water hardness?',
    options: [
      'Sodium Thiosulfate (Na2S2O3)',
      'Ethylenediaminetetraacetic acid (EDTA)',
      'Hydrochloric Acid (HCl)',
      'Potassium Permanganate (KMnO4)'
    ],
    correctAnswer: 1,
    explanation: 'EDTA is a hexadentate chelating agent that forms stable complexes with divalent metal ions like Ca2+ and Mg2+ in a 1:1 ratio.'
  },
  {
    id: 2,
    question: 'Why is it critical to add an Ammonia-Ammonium Chloride buffer to maintain pH at approximately 10 during the titration?',
    options: [
      'To accelerate the rate of EDTA dissolution',
      'To prevent the water sample from evaporating',
      'To ensure the EBT-metal complex is stable and allows a sharp color change',
      'To neutralize any acidity caused by carbonic acid in water'
    ],
    correctAnswer: 2,
    explanation: 'The metal-indicator complex of Eriochrome Black T (EBT) is pH-sensitive. It is stable at pH 10 and displays a sharp wine-red to steel blue change. At other pH levels, the indicator does not exhibit clear end-points.'
  },
  {
    id: 3,
    question: 'What color change is observed at the end-point of a water hardness titration using EBT indicator?',
    options: [
      'Colorless to Pink',
      'Wine Red to Steel Blue',
      'Blue to Pale Yellow',
      'Yellow to Brick Red'
    ],
    correctAnswer: 1,
    explanation: 'EBT forms a wine-red complex with metal ions. When all free metal ions and EBT-bound metal ions are chelated by EDTA, EBT returns to its free, unbound form, which is steel blue.'
  },
  {
    id: 4,
    question: 'Which ions are primarily responsible for the "hardness" of water?',
    options: [
      'Sodium (Na+) and Potassium (K+)',
      'Calcium (Ca2+) and Magnesium (Mg2+)',
      'Chloride (Cl-) and Sulfate (SO4 2-)',
      'Iron (Fe3+) and Carbonate (CO3 2-)'
    ],
    correctAnswer: 1,
    explanation: 'While other divalent ions like Fe2+ or Mn2+ contribute slightly, water hardness is predominantly caused by Calcium (Ca2+) and Magnesium (Mg2+) ions.'
  },
  {
    id: 5,
    question: 'If 10.0 mL of 0.01M EDTA is required to titrate a 50.0 mL water sample, what is the total hardness in ppm CaCO3 equivalent?',
    options: [
      '100 ppm',
      '200 ppm',
      '50 ppm',
      '400 ppm'
    ],
    correctAnswer: 1,
    explanation: 'Formula: Hardness = (V_EDTA * M_EDTA * 100,090) / V_sample. Hardness = (10.0 * 0.01 * 100,090) / 50 = 10009 / 50 ≈ 200 ppm. Wait! Let us calculate: (10.0 * 0.01 * 100090)/50 = 0.1 * 100090 / 50 = 10009 / 50 = 200.18 ppm.'
  },
  {
    id: 6,
    question: 'How is "temporary hardness" chemically distinguished from "permanent hardness"?',
    options: [
      'Temporary hardness can be removed by boiling, as it is caused by calcium/magnesium bicarbonates.',
      'Temporary hardness is non-ionic and does not react with soap.',
      'Permanent hardness can be boiled away easily.',
      'Temporary hardness is caused by calcium sulfate which precipitates upon freezing.'
    ],
    correctAnswer: 0,
    explanation: 'Temporary hardness is due to hydrogen carbonates (bicarbonates) of calcium and magnesium, which decompose on heating to form insoluble carbonates (limescale). Permanent hardness is due to sulfates and chlorides, which do not precipitate upon boiling.'
  }
];

export const THEORY_SECTIONS = [
  {
    title: 'What is Water Hardness?',
    content: 'Water hardness is a measure of the concentration of multivalent metal cations, primarily Calcium (Ca²⁺) and Magnesium (Mg²⁺), dissolved in water. Water is classified by its CaCO₃ equivalent hardness into levels ranging from Soft (< 60 ppm) to Very Hard (> 180 ppm). Hard water forms limescale in pipes and boilers, and reduces soap lathering efficiency.',
    icon: 'Droplet'
  },
  {
    title: 'The Chemical Principles',
    content: 'Determination of hardness is based on complexometric titration using EDTA. Eriochrome Black T (EBT) is added as an indicator. Initially, EBT binds with some Ca²⁺/Mg²⁺ ions to form a wine-red complex. As EDTA is added, it forms stronger complexes with the metal ions, eventually displacing EBT. At the end-point, unbound EBT turns steel blue.',
    icon: 'Atom'
  },
  {
    title: 'Role of the Buffer (pH 10)',
    content: 'The chelation reaction and EBT indicator behavior require strict pH regulation. An NH₃-NH₄Cl buffer is added to keep pH at ~10.0. If pH is too low (< 8.0), EBT does not bind metals properly. If pH is too high (> 11.5), magnesium precipitates as Mg(OH)₂ and calcium forms complexes that do not react sharply with the indicator.',
    icon: 'Beaker'
  }
];
