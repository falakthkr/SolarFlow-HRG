import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck } from "lucide-react";

const dispatches = [
  { id: "D001", client: "Adani Green", qty: "5000 Panels", status: "Loading", time: "Now" },
  { id: "D002", client: "Tata Power", qty: "2500 Panels", status: "Scheduled", time: "14:00" },
  { id: "D003", client: "Renew Power", qty: "8000 Panels", status: "Pending", time: "Tomorrow" },
];

export function DispatchWidget() {
  return (
    <Card className="border-border shadow-sm h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-medium font-display tracking-tight flex items-center gap-2">
          <Truck className="w-5 h-5 text-muted-foreground" />
          Dispatch Queue
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {dispatches.map((item) => (
            <div key={item.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
              <div>
                <h5 className="font-medium text-sm">{item.client}</h5>
                <p className="text-xs text-muted-foreground mt-0.5">{item.qty}</p>
              </div>
              <div className="text-right">
                <div className={`text-xs font-medium px-2 py-1 rounded-full inline-block mb-1
                  ${item.status === 'Loading' ? 'bg-blue-50 text-blue-700' : 'bg-muted text-muted-foreground'}
                `}>
                  {item.status}
                </div>
                <p className="text-xs font-mono text-muted-foreground">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
