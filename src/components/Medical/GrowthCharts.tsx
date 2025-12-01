import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { Alert, AlertDescription } from '../ui/alert';
import { AlertCircle } from 'lucide-react';
import { calculateGrowthPercentiles, type GrowthResult } from '../../utils/medicalCalculations';
import { useUIStore } from '../../stores/uiStore';

export function GrowthCharts() {
  const { activeModal, closeModal } = useUIStore();
  const [ageMonths, setAgeMonths] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [result, setResult] = useState<GrowthResult | null>(null);

  const handleCalculate = () => {
    if (!ageMonths || !weight || !height) return;

    const calculatedResult = calculateGrowthPercentiles({
      ageMonths: parseFloat(ageMonths),
      weightKg: parseFloat(weight),
      heightCm: parseFloat(height),
      sex,
    });
    setResult(calculatedResult);
  };

  const handleReset = () => {
    setAgeMonths('');
    setWeight('');
    setHeight('');
    setResult(null);
  };

  const handleClose = () => {
    handleReset();
    closeModal();
  };

  const formatPercentile = (percentile: number) => {
    return `${percentile.toFixed(1)}th`;
  };

  return (
    <Dialog open={activeModal === 'growth'} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Growth Chart Calculator</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sex">Sex</Label>
                <Select value={sex} onValueChange={(v) => setSex(v as 'male' | 'female')}>
                  <SelectTrigger id="sex">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="age">Age (months)</Label>
                <Input
                  id="age"
                  type="number"
                  step="1"
                  value={ageMonths}
                  onChange={(e) => setAgeMonths(e.target.value)}
                  placeholder="24"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="12.5"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  step="0.1"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="85"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleCalculate} disabled={!ageMonths || !weight || !height} className="flex-1">
                Calculate Percentiles
              </Button>
              <Button onClick={handleReset} variant="outline">
                Reset
              </Button>
            </div>
          </div>

          {/* Results Section */}
          {result && (
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-semibold">Growth Percentiles</h3>

              <div className="grid gap-4">
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Weight Percentile</p>
                      <p className="text-2xl font-bold text-primary">
                        {formatPercentile(result.weightPercentile)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Height Percentile</p>
                      <p className="text-2xl font-bold text-primary">
                        {formatPercentile(result.heightPercentile)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-muted">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">BMI</p>
                      <p className="text-xl font-semibold">{result.bmi.toFixed(1)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">BMI Percentile</p>
                      <p className="text-xl font-semibold">
                        {formatPercentile(result.bmiPercentile)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border">
                  <p className="text-sm font-semibold mb-2">Interpretation</p>
                  <p className="text-sm">{result.interpretation}</p>
                </div>
              </div>
            </div>
          )}

          {/* Info */}
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              <strong>Note:</strong> This calculator uses simplified approximations for educational purposes. 
              For clinical decisions, use official WHO/CDC growth charts with precise percentile tables.
            </AlertDescription>
          </Alert>
        </div>
      </DialogContent>
    </Dialog>
  );
}
