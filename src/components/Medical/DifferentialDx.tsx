import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Alert, AlertDescription } from '../ui/alert';
import { AlertCircle, Plus, X } from 'lucide-react';
import { Badge } from '../ui/badge';
import { generateDifferential, type Diagnosis } from '../../utils/medicalCalculations';
import { useUIStore } from '../../stores/uiStore';

export function DifferentialDx() {
  const { activeModal, closeModal } = useUIStore();
  const [ageMonths, setAgeMonths] = useState('');
  const [symptomInput, setSymptomInput] = useState('');
  const [symptoms, setSymptoms] = useState<Array<{ name: string; severity: 'mild' | 'moderate' | 'severe' }>>([]);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);

  const handleAddSymptom = () => {
    if (!symptomInput.trim()) return;
    setSymptoms([...symptoms, { name: symptomInput.trim(), severity: 'moderate' }]);
    setSymptomInput('');
  };

  const handleRemoveSymptom = (index: number) => {
    setSymptoms(symptoms.filter((_, i) => i !== index));
  };

  const handleGenerate = () => {
    if (symptoms.length === 0) return;
    const result = generateDifferential(symptoms, parseFloat(ageMonths) || 24);
    setDiagnoses(result);
  };

  const handleReset = () => {
    setAgeMonths('');
    setSymptomInput('');
    setSymptoms([]);
    setDiagnoses([]);
  };

  const handleClose = () => {
    handleReset();
    closeModal();
  };

  const getProbabilityColor = (probability: string) => {
    switch (probability) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Dialog open={activeModal === 'differential'} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Differential Diagnosis Tool</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="age-dx">Patient Age (months)</Label>
              <Input
                id="age-dx"
                type="number"
                value={ageMonths}
                onChange={(e) => setAgeMonths(e.target.value)}
                placeholder="24"
              />
            </div>

            <div className="space-y-2">
              <Label>Symptoms</Label>
              <div className="flex gap-2">
                <Input
                  value={symptomInput}
                  onChange={(e) => setSymptomInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSymptom())}
                  placeholder="e.g., fever, rash, cough"
                />
                <Button onClick={handleAddSymptom} size="icon" variant="outline">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {symptoms.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {symptoms.map((symptom, index) => (
                  <Badge key={index} variant="secondary" className="gap-2">
                    {symptom.name}
                    <button onClick={() => handleRemoveSymptom(index)} className="hover:text-destructive">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}

            <div className="flex gap-2">
              <Button onClick={handleGenerate} disabled={symptoms.length === 0} className="flex-1">
                Generate Differential
              </Button>
              <Button onClick={handleReset} variant="outline">
                Reset
              </Button>
            </div>
          </div>

          {/* Results Section */}
          {diagnoses.length > 0 && (
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-semibold">Differential Diagnoses</h3>

              <div className="space-y-3">
                {diagnoses.map((diagnosis, index) => (
                  <div key={index} className="p-4 rounded-lg border hover:border-primary/50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">{diagnosis.name}</h4>
                      <Badge className={getProbabilityColor(diagnosis.probability)}>
                        {diagnosis.probability} probability
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground font-semibold mb-1">Key Features:</p>
                        <ul className="text-sm space-y-1">
                          {diagnosis.keyFeatures.map((feature, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {diagnosis.redFlags && diagnosis.redFlags.length > 0 && (
                        <div>
                          <p className="text-xs text-destructive font-semibold mb-1">Red Flags:</p>
                          <ul className="text-sm space-y-1">
                            {diagnosis.redFlags.map((flag, i) => (
                              <li key={i} className="flex items-start gap-2 text-destructive">
                                <AlertCircle className="w-3 h-3 mt-1" />
                                <span>{flag}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              <strong>Educational tool only.</strong> This simplified differential generator is for learning purposes. 
              Clinical diagnosis requires comprehensive history, physical exam, and appropriate testing.
            </AlertDescription>
          </Alert>
        </div>
      </DialogContent>
    </Dialog>
  );
}
