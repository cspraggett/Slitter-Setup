import { useState } from 'react';
import { JobInputs, type JobData } from '@/components/JobInputs';
import { CutList, type Cut } from '@/components/CutList';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

function App() {
  // 1. State: Job Details
  const [jobData, setJobData] = useState<JobData>({
    coilWidth: 0,
    gauge: 0,
    material: '',
    weight: 0,
  });

  // 2. State: Cuts (Start with one empty row)
  const [cuts, setCuts] = useState<Cut[]>([
    { id: crypto.randomUUID(), size: 0, quantity: 1 },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 p-8 print:p-0 print:bg-white">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header - Hides the print button when actually printing */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Slitter Setup</h1>
            <p className="text-slate-500">Operator: Christopher Spraggett</p>
          </div>
          <Button
            onClick={() => window.print()}
            className="print:hidden gap-2"
          >
            <Printer className="h-4 w-4" />
            Print Sheet
          </Button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <JobInputs data={jobData} onUpdate={setJobData} />

            {/* Placeholder for the future Tooling Summary */}
            <div className="p-4 border-2 border-dashed border-slate-300 rounded-lg text-slate-400 text-center">
              Tooling Calculator Visualization will go here
            </div>
          </div>

          <div>
            <CutList cuts={cuts} onUpdate={setCuts} />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;