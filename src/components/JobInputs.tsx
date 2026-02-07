import * as R from 'remeda';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface JobData {
  coilWidth: number;
  gauge: number;
  material: string;
  weight: number;
}

interface JobInputsProps {
  data: JobData;
  onUpdate: (newData: JobData) => void;
}

export const JobInputs = ({ data, onUpdate }: JobInputsProps) => {

  const handleUpdate = (field: keyof JobData, isNumber: boolean = false) =>
    (value: string) => {
      const parsedValue = isNumber ? (parseFloat(value) || 0) : value;
      onUpdate(R.merge(data, { [field]: parsedValue }));
    };

  const onInputChange = (field: keyof JobData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    handleUpdate(field, true)(e.target.value);
  }

  return (
    <Card className="w-full print:shadow-none print:border-none">
      <CardHeader className="pb-4">
        <CardTitle>Job Specifications</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Coil Width */}
          <div className="space-y-2">
            <Label htmlFor="width">Coil Width (in)</Label>
            <Input
              id="width"
              type="number"
              step="0.001"
              placeholder="48.000"
              value={data.coilWidth || ''}
              onChange={onInputChange('coilWidth')}
            />
          </div>

          {/* Gauge */}
          <div className="space-y-2">
            <Label htmlFor="gauge">Gauge (in)</Label>
            <Input
              id="gauge"
              type="number"
              step="0.001"
              placeholder="0.060"
              value={data.gauge || ''}
              onChange={onInputChange('gauge')}
            />
          </div>

          {/* Material */}
          <div className="space-y-2">
            <Label>Material</Label>
            <Select
              value={data.material}
              onValueChange={handleUpdate('material', false)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Material" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CR">Cold Rolled</SelectItem>
                <SelectItem value="HR">Hot Rolled</SelectItem>
                <SelectItem value="GALV">Galvanized</SelectItem>
                <SelectItem value="SS">Stainless Steel</SelectItem>
                <SelectItem value="ALUM">Aluminum</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Weight */}
          <div className="space-y-2">
            <Label htmlFor="weight">Coil Weight (lbs)</Label>
            <Input
              id="weight"
              type="number"
              placeholder="15000"
              value={data.weight || ''}
              onChange={onInputChange('weight')}
            />
          </div>

        </div>
      </CardContent>
    </Card>
  );
};