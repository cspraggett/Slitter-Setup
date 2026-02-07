import * as R from 'remeda';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

// Define the Cut shape
export interface Cut {
  id: string;
  size: number;
  quantity: number;
}

interface CutListProps {
  cuts: Cut[];
  onUpdate: (cuts: Cut[]) => void;
}

export const CutList = ({ cuts, onUpdate }: CutListProps) => {

  const addCut = () => {
    const newCut: Cut = {
      id: crypto.randomUUID(),
      size: 0,
      quantity: 1
    };
    onUpdate([...cuts, newCut]);
  };

  const removeCut = (id: string) => {
    onUpdate(R.filter(cuts, (c) => c.id !== id));
  };

  const updateCut = (id: string, field: keyof Cut, value: string) => {
    const numValue = parseFloat(value) || 0;

    const updatedCuts = R.map(cuts, (cut) => {
      if (cut.id !== id) return cut;
      return R.merge(cut, { [field]: numValue });
    });

    onUpdate(updatedCuts);
  };

  return (
    <Card className="w-full print:shadow-none print:border-none">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle>Cut List</CardTitle>
        <Button onClick={addCut} size="sm" variant="outline" className="print:hidden">
          <Plus className="h-4 w-4 mr-2" />
          Add Cut
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Quantity</TableHead>
              <TableHead>Size (in)</TableHead>
              <TableHead className="w-[100px] text-right print:hidden">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cuts.map((cut) => (
              <TableRow key={cut.id}>
                <TableCell>
                  <Input
                    type="number"
                    value={cut.quantity || ''}
                    onChange={(e) => updateCut(cut.id, 'quantity', e.target.value)}
                    className="h-8"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    step="0.001"
                    value={cut.size || ''}
                    onChange={(e) => updateCut(cut.id, 'size', e.target.value)}
                    className="h-8"
                  />
                </TableCell>
                <TableCell className="text-right print:hidden">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive/90"
                    onClick={() => removeCut(cut.id)}
                    disabled={cuts.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};