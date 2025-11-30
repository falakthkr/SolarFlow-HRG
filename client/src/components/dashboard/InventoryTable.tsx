import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package2 } from "lucide-react";

const inventory = [
  { id: "M1", name: "Solar Cells (M10)", stock: "45,000", unit: "pcs", status: "low" },
  { id: "M2", name: "EVA Film", stock: "120", unit: "rolls", status: "good" },
  { id: "M3", name: "Tempered Glass", stock: "2,400", unit: "sheets", status: "good" },
  { id: "M4", name: "Backsheet (White)", stock: "85", unit: "rolls", status: "critical" },
  { id: "M5", name: "Alu Frames (Silver)", stock: "5,000", unit: "sets", status: "good" },
];

export function InventoryTable() {
  return (
    <Card className="border-border shadow-sm h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-medium font-display tracking-tight flex items-center gap-2">
          <Package2 className="w-5 h-5 text-muted-foreground" />
          Raw Material Inventory
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b border-border">
              <TableHead className="h-9 text-xs font-medium uppercase tracking-wider text-muted-foreground pl-6">Material</TableHead>
              <TableHead className="h-9 text-xs font-medium uppercase tracking-wider text-muted-foreground text-right">Stock</TableHead>
              <TableHead className="h-9 text-xs font-medium uppercase tracking-wider text-muted-foreground text-right pr-6">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((item) => (
              <TableRow key={item.id} className="hover:bg-muted/50 border-border">
                <TableCell className="font-medium text-sm py-3 pl-6">{item.name}</TableCell>
                <TableCell className="text-right py-3 font-mono text-sm text-muted-foreground">
                  {item.stock} <span className="text-[10px]">{item.unit}</span>
                </TableCell>
                <TableCell className="text-right py-3 pr-6">
                  <Badge 
                    variant="outline" 
                    className={`uppercase text-[10px] tracking-wider font-medium border-0
                      ${item.status === 'good' ? 'bg-emerald-50 text-emerald-700' : 
                        item.status === 'low' ? 'bg-amber-50 text-amber-700' : 
                        'bg-red-50 text-red-700'}
                    `}
                  >
                    {item.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
