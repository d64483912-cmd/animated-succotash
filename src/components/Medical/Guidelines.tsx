import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Alert, AlertDescription } from '../ui/alert';
import { AlertCircle } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';

export function Guidelines() {
  const { activeModal, closeModal } = useUIStore();

  return (
    <Dialog open={activeModal === 'guidelines'} onOpenChange={closeModal}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Clinical Guidelines Quick Reference</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="immunizations" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="immunizations">Immunizations</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="pals">PALS</TabsTrigger>
            <TabsTrigger value="labs">Lab Values</TabsTrigger>
          </TabsList>

          <TabsContent value="immunizations" className="space-y-4">
            <h3 className="font-semibold">AAP Immunization Schedule (Birth - 18 months)</h3>
            <div className="space-y-3">
              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">Birth</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Hepatitis B (HepB) - 1st dose</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">2 Months</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• DTaP (Diphtheria, Tetanus, Pertussis)</li>
                  <li>• IPV (Polio)</li>
                  <li>• Hib (Haemophilus influenzae type b)</li>
                  <li>• PCV13 (Pneumococcal)</li>
                  <li>• RV (Rotavirus)</li>
                  <li>• HepB - 2nd dose</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">4 Months</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• DTaP, IPV, Hib, PCV13, RV (all 2nd doses)</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">6 Months</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• DTaP, IPV, Hib, PCV13 (all 3rd doses)</li>
                  <li>• HepB - 3rd dose</li>
                  <li>• Influenza (annually, starting at 6 months)</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">12-15 Months</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• MMR (Measles, Mumps, Rubella)</li>
                  <li>• Varicella</li>
                  <li>• Hib - 4th dose</li>
                  <li>• PCV13 - 4th dose</li>
                  <li>• HepA - 1st dose</li>
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="milestones" className="space-y-4">
            <h3 className="font-semibold">Developmental Milestones (0-5 years)</h3>
            <div className="space-y-3">
              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">2 Months</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Social smile</li>
                  <li>• Coos and makes sounds</li>
                  <li>• Follows objects to midline</li>
                  <li>• Holds head up briefly</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">6 Months</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Sits without support</li>
                  <li>• Babbles</li>
                  <li>• Reaches for objects</li>
                  <li>• Rolls over both directions</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">12 Months</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Walks with support</li>
                  <li>• Says "mama" and "dada" specifically</li>
                  <li>• Plays pat-a-cake</li>
                  <li>• Pincer grasp</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">18 Months</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Walks independently</li>
                  <li>• 10-25 words</li>
                  <li>• Uses spoon</li>
                  <li>• Scribbles</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">2 Years</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Runs well</li>
                  <li>• 2-word phrases</li>
                  <li>• Follows 2-step commands</li>
                  <li>• Parallel play</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">3 Years</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Pedals tricycle</li>
                  <li>• 3-word sentences</li>
                  <li>• Copies circle</li>
                  <li>• Interactive play</li>
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="pals" className="space-y-4">
            <h3 className="font-semibold">PALS Quick Reference</h3>
            <div className="space-y-3">
              <div className="p-3 rounded border bg-destructive/10">
                <p className="font-semibold text-sm text-destructive">Pediatric Assessment Triangle</p>
                <ul className="text-sm mt-2 space-y-1 ml-4">
                  <li><strong>Appearance:</strong> Tone, interactiveness, consolability, look/gaze, speech/cry</li>
                  <li><strong>Work of Breathing:</strong> Sounds, positioning, retractions, flaring</li>
                  <li><strong>Circulation to Skin:</strong> Pallor, mottling, cyanosis</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">CPR Compression Rates</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Rate: 100-120 per minute (all ages)</li>
                  <li>• Depth: At least 1/3 AP diameter of chest</li>
                  <li>• Infant (&lt; 1 year): 4 cm (1.5 inches)</li>
                  <li>• Child (1 year - puberty): 5 cm (2 inches)</li>
                  <li>• Compression-ventilation ratio: 30:2 (single rescuer), 15:2 (2 rescuers)</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">Defibrillation Doses</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Initial: 2 J/kg</li>
                  <li>• Subsequent: 4 J/kg (max 10 J/kg or adult dose)</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">Key Medications</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Epinephrine: 0.01 mg/kg (0.1 mL/kg of 1:10,000) IV/IO</li>
                  <li>• Atropine: 0.02 mg/kg IV/IO (min 0.1 mg, max single dose 0.5 mg)</li>
                  <li>• Amiodarone: 5 mg/kg IV/IO bolus</li>
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="labs" className="space-y-4">
            <h3 className="font-semibold">Pediatric Laboratory Values</h3>
            <div className="space-y-3">
              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">Complete Blood Count</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• WBC: 5,000-15,000/μL (varies by age)</li>
                  <li>• Hemoglobin (6mo-6yr): 10.5-14 g/dL</li>
                  <li>• Platelets: 150,000-450,000/μL</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">Chemistry</p>
                <ul className="text-sm mt-1 space-y-1 ml-4">
                  <li>• Sodium: 135-145 mEq/L</li>
                  <li>• Potassium: 3.5-5.0 mEq/L</li>
                  <li>• Glucose: 70-100 mg/dL (fasting)</li>
                  <li>• BUN: 5-18 mg/dL</li>
                  <li>• Creatinine: 0.3-0.7 mg/dL (age-dependent)</li>
                </ul>
              </div>

              <div className="p-3 rounded border">
                <p className="font-semibold text-sm">Vital Signs (Normal Ranges)</p>
                <div className="text-sm mt-1 space-y-2">
                  <div>
                    <p className="font-semibold">Heart Rate (bpm):</p>
                    <ul className="ml-4">
                      <li>• Newborn: 100-160</li>
                      <li>• Infant: 100-150</li>
                      <li>• Toddler: 90-140</li>
                      <li>• School age: 70-120</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold">Respiratory Rate (breaths/min):</p>
                    <ul className="ml-4">
                      <li>• Newborn: 30-60</li>
                      <li>• Infant: 25-40</li>
                      <li>• Toddler: 20-30</li>
                      <li>• School age: 15-25</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-xs">
            <strong>Quick Reference Only.</strong> Always consult current AAP guidelines, 
            institution-specific protocols, and appropriate references for clinical care.
          </AlertDescription>
        </Alert>
      </DialogContent>
    </Dialog>
  );
}