// Pediatric medication dosing calculations

export interface Medication {
  name: string;
  doseMgPerKg: number | [number, number]; // Single dose or range
  frequency: string;
  maxDailyDoseMgPerKg: number;
  maxSingleDose?: number;
  ageRestrictions?: string;
  notes?: string;
}

export const PEDIATRIC_MEDICATIONS: Record<string, Medication> = {
  acetaminophen: {
    name: 'Acetaminophen (Tylenol)',
    doseMgPerKg: [10, 15],
    frequency: 'q4-6h',
    maxDailyDoseMgPerKg: 75,
    maxSingleDose: 1000,
    notes: 'Max 5 doses per day',
  },
  ibuprofen: {
    name: 'Ibuprofen (Motrin/Advil)',
    doseMgPerKg: [5, 10],
    frequency: 'q6-8h',
    maxDailyDoseMgPerKg: 40,
    maxSingleDose: 800,
    ageRestrictions: '≥6 months',
  },
  amoxicillin: {
    name: 'Amoxicillin',
    doseMgPerKg: [20, 40],
    frequency: 'q8h (divided)',
    maxDailyDoseMgPerKg: 90,
    maxSingleDose: 1000,
    notes: 'Higher dose for otitis media/sinusitis',
  },
  azithromycin: {
    name: 'Azithromycin (Z-pack)',
    doseMgPerKg: 10,
    frequency: 'Day 1, then 5mg/kg Days 2-5',
    maxDailyDoseMgPerKg: 10,
    maxSingleDose: 500,
  },
  cefdinir: {
    name: 'Cefdinir (Omnicef)',
    doseMgPerKg: 14,
    frequency: 'daily or 7mg/kg q12h',
    maxDailyDoseMgPerKg: 14,
    maxSingleDose: 600,
  },
  ondansetron: {
    name: 'Ondansetron (Zofran)',
    doseMgPerKg: 0.15,
    frequency: 'q8h PRN',
    maxDailyDoseMgPerKg: 0.45,
    maxSingleDose: 8,
    ageRestrictions: '≥6 months',
  },
};

export interface DosingResult {
  dosePerAdministration: string;
  maxDailyDose: string;
  frequency: string;
  notes?: string;
  warnings?: string[];
}

export function calculateDose(
  medicationKey: string,
  weightKg: number
): DosingResult | null {
  const med = PEDIATRIC_MEDICATIONS[medicationKey];
  if (!med) return null;
  
  const warnings: string[] = [];
  
  // Calculate dose per administration
  let doseMin: number, doseMax: number;
  if (Array.isArray(med.doseMgPerKg)) {
    doseMin = med.doseMgPerKg[0] * weightKg;
    doseMax = med.doseMgPerKg[1] * weightKg;
  } else {
    doseMin = doseMax = med.doseMgPerKg * weightKg;
  }
  
  // Apply max single dose limits
  if (med.maxSingleDose) {
    if (doseMin > med.maxSingleDose) {
      warnings.push(`Calculated dose exceeds max single dose of ${med.maxSingleDose}mg`);
      doseMin = med.maxSingleDose;
    }
    if (doseMax > med.maxSingleDose) {
      doseMax = med.maxSingleDose;
    }
  }
  
  // Calculate max daily dose
  const maxDaily = Math.min(
    med.maxDailyDoseMgPerKg * weightKg,
    med.maxSingleDose ? med.maxSingleDose * 5 : Infinity
  );
  
  const dosePerAdministration =
    doseMin === doseMax
      ? `${doseMin.toFixed(1)}mg`
      : `${doseMin.toFixed(1)}-${doseMax.toFixed(1)}mg`;
  
  return {
    dosePerAdministration,
    maxDailyDose: `${maxDaily.toFixed(1)}mg`,
    frequency: med.frequency,
    notes: [med.notes, med.ageRestrictions].filter(Boolean).join('. '),
    warnings: warnings.length > 0 ? warnings : undefined,
  };
}

// Growth chart percentile calculations (simplified WHO/CDC)
export interface GrowthInput {
  ageMonths: number;
  weightKg: number;
  heightCm: number;
  sex: 'male' | 'female';
  headCircumferenceCm?: number;
}

export interface GrowthResult {
  weightPercentile: number;
  heightPercentile: number;
  bmi: number;
  bmiPercentile: number;
  headCircumferencePercentile?: number;
  interpretation: string;
}

// Simplified percentile calculation (in production, use WHO/CDC lookup tables)
function calculatePercentile(value: number, mean: number, sd: number): number {
  // Simple z-score to percentile approximation
  const z = (value - mean) / sd;
  const percentile = 0.5 * (1 + erf(z / Math.sqrt(2))) * 100;
  return Math.max(0, Math.min(100, percentile));
}

function erf(x: number): number {
  // Approximation of error function for percentile calculation
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  
  const sign = x >= 0 ? 1 : -1;
  x = Math.abs(x);
  
  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  
  return sign * y;
}

export function calculateGrowthPercentiles(input: GrowthInput): GrowthResult {
  // Simplified calculations - in production, use WHO/CDC tables
  // These are rough approximations for demonstration
  
  const { ageMonths, weightKg, heightCm, sex } = input;
  const ageYears = ageMonths / 12;
  
  // Simplified mean/SD calculations (should use actual WHO/CDC tables)
  const weightMean = sex === 'male' ? 3.5 + ageYears * 2.5 : 3.3 + ageYears * 2.3;
  const weightSD = 1.5;
  
  const heightMean = sex === 'male' ? 50 + ageYears * 7 : 49 + ageYears * 6.8;
  const heightSD = 5;
  
  const weightPercentile = calculatePercentile(weightKg, weightMean, weightSD);
  const heightPercentile = calculatePercentile(heightCm, heightMean, heightSD);
  
  // Calculate BMI
  const bmi = weightKg / Math.pow(heightCm / 100, 2);
  const bmiMean = 16.5 + ageYears * 0.5;
  const bmiSD = 2;
  const bmiPercentile = calculatePercentile(bmi, bmiMean, bmiSD);
  
  // Interpretation
  let interpretation = '';
  if (weightPercentile < 5 || heightPercentile < 5) {
    interpretation = 'Below 5th percentile - Consider evaluation for growth delay';
  } else if (weightPercentile > 95 || bmiPercentile > 95) {
    interpretation = 'Above 95th percentile - Consider evaluation for obesity';
  } else if (weightPercentile > 85 && bmiPercentile > 85) {
    interpretation = 'Above 85th percentile - Monitor for overweight';
  } else {
    interpretation = 'Normal growth pattern';
  }
  
  return {
    weightPercentile,
    heightPercentile,
    bmi,
    bmiPercentile,
    interpretation,
  };
}

// Differential diagnosis helper
export interface Symptom {
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
}

export interface Diagnosis {
  name: string;
  probability: 'high' | 'medium' | 'low';
  keyFeatures: string[];
  redFlags?: string[];
}

export function generateDifferential(
  symptoms: Symptom[],
  ageMonths: number
): Diagnosis[] {
  // Simplified differential diagnosis logic
  const diagnoses: Diagnosis[] = [];
  
  const symptomNames = symptoms.map(s => s.name.toLowerCase());
  
  // Fever-related conditions
  if (symptomNames.includes('fever')) {
    if (symptomNames.includes('rash')) {
      diagnoses.push({
        name: 'Viral Exanthem',
        probability: 'high',
        keyFeatures: ['Fever with rash', 'Upper respiratory symptoms', 'Self-limited'],
      });
    }
    
    if (symptomNames.includes('cough') || symptomNames.includes('congestion')) {
      diagnoses.push({
        name: 'Upper Respiratory Infection',
        probability: 'high',
        keyFeatures: ['Fever', 'Rhinorrhea', 'Cough', 'Usually viral'],
      });
    }
    
    if (ageMonths < 60 && symptomNames.includes('ear pain')) {
      diagnoses.push({
        name: 'Acute Otitis Media',
        probability: 'medium',
        keyFeatures: ['Ear pain/tugging', 'Fever', 'Irritability'],
      });
    }
  }
  
  return diagnoses;
}
