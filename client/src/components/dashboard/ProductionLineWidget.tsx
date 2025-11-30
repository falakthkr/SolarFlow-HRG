import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Zap, Settings, AlertCircle, CheckCircle2 } from "lucide-react";

const stations = [
  { id: "stringing", name: "Stringing", status: "running", efficiency: 98 },
  { id: "layup", name: "Layup", status: "running", efficiency: 96 },
  { id: "lamination", name: "Lamination", status: "warning", efficiency: 85, issue: "Temp fluctuation" },
  { id: "framing", name: "Framing", status: "running", efficiency: 99 },
  { id: "el-testing", name: "EL Testing", status: "running", efficiency: 97 },
];

export function ProductionLineWidget() {
  return (
    <Card className="col-span-full lg:col-span-2 border-border shadow-sm overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4">
        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-200 gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Live Production
        </Badge>
      </div>
      <CardHeader>
        <CardTitle className="text-lg font-medium font-display tracking-tight flex items-center gap-2">
          <Settings className="w-5 h-5 text-muted-foreground" />
          Assembly Line A
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative py-8">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -z-10 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {stations.map((station, index) => (
              <motion.div 
                key={station.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border p-4 rounded-lg relative group hover:border-primary/20 transition-colors"
              >
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-background z-10
                  ${station.status === 'running' ? 'bg-emerald-500' : station.status === 'warning' ? 'bg-amber-500' : 'bg-destructive'}
                `} />
                
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider font-display">
                      0{index + 1}
                    </span>
                    {station.status === 'warning' && (
                      <AlertCircle className="w-4 h-4 text-amber-500 animate-pulse" />
                    )}
                    {station.status === 'running' && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500/50" />
                    )}
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-sm">{station.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{station.efficiency}% Eff.</p>
                  </div>

                  <Progress value={station.efficiency} className="h-1" indicatorClassName={
                    station.status === 'warning' ? 'bg-amber-500' : 'bg-primary'
                  } />
                  
                  {station.issue && (
                    <div className="text-[10px] bg-amber-50 text-amber-700 px-2 py-1 rounded mt-1 border border-amber-100">
                      {station.issue}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
            <div className="text-center md:text-left">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-display">Current Rate</p>
                <p className="text-2xl font-bold font-display mt-1">450 <span className="text-sm font-normal text-muted-foreground">modules/hr</span></p>
            </div>
            <div className="text-center md:text-left border-l border-border pl-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-display">Shift Output</p>
                <p className="text-2xl font-bold font-display mt-1">2,840 <span className="text-sm font-normal text-muted-foreground">modules</span></p>
            </div>
            <div className="text-center md:text-left border-l border-border pl-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-display">Est. Completion</p>
                <p className="text-2xl font-bold font-display mt-1">18:30 <span className="text-sm font-normal text-muted-foreground">hrs</span></p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
