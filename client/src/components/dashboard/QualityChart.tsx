import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, AlertTriangle } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Pass", value: 98.5 },
  { name: "Micro-cracks", value: 0.8 },
  { name: "Soldering", value: 0.5 },
  { name: "Framing", value: 0.2 },
];

const COLORS = ["hsl(142 71% 45%)", "hsl(38 92% 50%)", "hsl(0 84% 60%)", "hsl(215 25% 27%)"];

export function QualityChart() {
  return (
    <Card className="border-border shadow-sm h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium font-display tracking-tight flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-muted-foreground" />
            Quality Control
          </div>
          <span className="text-2xl font-bold text-emerald-600">98.5%</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 min-h-[200px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
              ))}
            </Pie>
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                itemStyle={{ fontSize: '12px', fontWeight: 500, fontFamily: 'Inter' }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
                Pass
            </div>
            <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                Defect
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
