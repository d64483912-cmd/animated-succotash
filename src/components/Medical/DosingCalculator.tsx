import { useState } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { Alert, AlertDescription } from '../ui/alert';
import { PEDIATRIC_MEDICATIONS, calculateDose, type DosingResult } from '../../utils/medicalCalculations';
import { useUIStore } from '../../stores/uiStore';

export function DosingCalculator() {
  const { activeModal, closeModal } = useUIStore();
  const [weight, setWeight] = useState('');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
  const [selectedMed, setSelectedMed] = useState('');
  const [result, setResult] = useState<DosingResult | null>(null);

  const handleCalculate = () => {
    if (!weight || !selectedMed) return;

    let weightKg = parseFloat(weight);
    if (weightUnit === 'lbs') {
      weightKg = weightKg / 2.205;
    }

    const calculatedResult = calculateDose(selectedMed, weightKg);
    setResult(calculatedResult);
  };

  const handleReset = () => {
    setWeight('');
    setSelectedMed('');
    setResult(null);
  };

  const handleClose = () => {
    handleReset();
    closeModal();
  };

  return (
    <Dialog open={activeModal === 'dosing'} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Pediatric Dosing Calculator
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Patient Weight</Label>
                <div className="flex gap-2">
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="15"
                    className="flex-1"
                  />
                  <Select value={weightUnit} onValueChange={(v) => setWeightUnit(v as 'kg' | 'lbs')}>
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">kg</SelectItem>
                      <SelectItem value="lbs">lbs</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="medication">Medication</Label>
                <Select value={selectedMed} onValueChange={setSelectedMed}>
                  <SelectTrigger id="medication">
                    <SelectValue placeholder="Select medication" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(PEDIATRIC_MEDICATIONS).map(([key, med]) => (
                      <SelectItem key={key} value={key}>
                        {med.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleCalculate} disabled={!weight || !selectedMed} className="flex-1">
                Calculate Dose
              </Button>
              <Button onClick={handleReset} variant="outline">
                Reset
              </Button>
            </div>
          </div>

          {/* Results Section */}
          {result && (
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-semibold">Calculated Dosing</h3>

              <div className="grid gap-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div>
                  <p className="text-sm text-muted-foreground">Dose per Administration</p>
                  <p className="text-2xl font-bold text-primary">{result.dosePerAdministration}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Frequency</p>
                    <p className="font-semibold">{result.frequency}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Max Daily Dose</p>
                    <p className="font-semibold">{result.maxDailyDose}</p>
                  </div>
                </div>

                {result.notes && (
                  <div>
                    <p className="text-sm text-muted-foreground">Notes</p>
                    <p className="text-sm">{result.notes}</p>
                  </div>
                )}
              </div>

              {result.warnings && result.warnings.length > 0 && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <ul className="list-disc list-inside space-y-1">
                      {result.warnings.map((warning, i) => (
                        <li key={i} className="text-sm">{warning}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}

          {/* Disclaimer */}
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              <strong>Educational purposes only.</strong> Always verify dosing with current guidelines and consider individual patient factors. Consult appropriate references and clinical judgment.
            </AlertDescription>
          </Alert>
        </div>
      </DialogContent>
    </Dialog>
  );
}
