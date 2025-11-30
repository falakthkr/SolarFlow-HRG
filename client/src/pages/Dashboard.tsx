import { useState } from "react";
import { 
  LayoutDashboard, 
  Package, 
  Truck, 
  ClipboardCheck, 
  Settings, 
  LogOut, 
  Menu,
  Sun
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ProductionLineWidget } from "@/components/dashboard/ProductionLineWidget";
import { InventoryTable } from "@/components/dashboard/InventoryTable";
import { QualityChart } from "@/components/dashboard/QualityChart";
import { DispatchWidget } from "@/components/dashboard/DispatchWidget";
import { Card, CardContent } from "@/components/ui/card";
import generatedImage from '@assets/generated_images/abstract_geometric_solar_panel_pattern.png';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const NavItem = ({ icon: Icon, label, id, active }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
        ${active 
          ? 'bg-primary text-primary-foreground shadow-sm' 
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }
      `}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 pb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shadow-sm">
             <Sun className="w-6 h-6 text-accent-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl leading-none tracking-tight">HRG</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium mt-1">Solar OS v1.0</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-1 flex-1">
        <p className="px-3 text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-2 mt-2">Operations</p>
        <NavItem icon={LayoutDashboard} label="Overview" id="dashboard" active={activeTab === "dashboard"} />
        <NavItem icon={Package} label="Inventory" id="inventory" active={activeTab === "inventory"} />
        <NavItem icon={ClipboardCheck} label="Quality Control" id="qc" active={activeTab === "qc"} />
        <NavItem icon={Truck} label="Dispatch" id="dispatch" active={activeTab === "dispatch"} />
        
        <p className="px-3 text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-2 mt-6">System</p>
        <NavItem icon={Settings} label="Settings" id="settings" active={activeTab === "settings"} />
      </div>

      <div className="p-4 mt-auto border-t border-border">
        <button className="flex items-center gap-3 px-3 py-2 w-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex font-sans selection:bg-accent selection:text-accent-foreground">
      {/* Desktop Sidebar */}
      <aside className="w-64 border-r border-border hidden md:block fixed h-screen bg-sidebar">
        <SidebarContent />
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 border-b border-border bg-background/80 backdrop-blur-md z-50 flex items-center px-4 justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
             <Sun className="w-4 h-4 text-accent-foreground" />
          </div>
          <span className="font-display font-bold text-lg">HRG</span>
        </div>
        <Sheet>
          <SheetTrigger>
            <Menu className="w-6 h-6 text-muted-foreground" />
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 max-w-[1600px] mx-auto">
        
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-display font-bold tracking-tight">Factory Overview</h2>
            <p className="text-muted-foreground text-sm mt-1">Saturday, 30 Nov • Shift A (06:00 - 14:00)</p>
          </div>
          <div className="flex gap-3">
            <Card className="border-border shadow-sm bg-card/50 backdrop-blur-sm">
              <CardContent className="p-3 px-4 flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  System Status: <span className="text-foreground font-bold ml-1">Optimal</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
          
          {/* Top Metrics */}
          <Card className="md:col-span-1 border-border shadow-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardContent className="p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground font-display">Daily Output</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-display">1.2</span>
                <span className="text-sm font-medium text-muted-foreground">MW</span>
              </div>
              <div className="mt-4 h-1 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-accent w-[75%]" />
              </div>
              <p className="text-[10px] text-muted-foreground mt-2 text-right">Target: 1.6 MW</p>
            </CardContent>
          </Card>

          <Card className="md:col-span-1 border-border shadow-sm">
            <CardContent className="p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground font-display">Avg. Efficiency</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-display">21.8</span>
                <span className="text-sm font-medium text-muted-foreground">%</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-emerald-600 font-medium">
                <span>+0.2%</span>
                <span className="text-muted-foreground">vs yesterday</span>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-1 border-border shadow-sm">
            <CardContent className="p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground font-display">Active Orders</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-display">8</span>
                <span className="text-sm font-medium text-muted-foreground">Pending</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="text-foreground font-medium">3</span>
                <span>shipping today</span>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-1 border-border shadow-sm">
             <CardContent className="p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground font-display">Defect Rate</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-display text-emerald-600">0.4</span>
                <span className="text-sm font-medium text-muted-foreground">%</span>
              </div>
               <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="text-emerald-600 font-medium">Good</span>
                <span>(Target &lt; 0.5%)</span>
              </div>
            </CardContent>
          </Card>

          {/* Main Production Visualization */}
          <div className="md:col-span-3 lg:col-span-3">
             <ProductionLineWidget />
          </div>

          {/* Side Widgets */}
          <div className="md:col-span-1 lg:col-span-1 h-full">
             <QualityChart />
          </div>

          {/* Bottom Row */}
          <div className="md:col-span-2 lg:col-span-2">
             <InventoryTable />
          </div>

          <div className="md:col-span-2 lg:col-span-2">
             <DispatchWidget />
          </div>

        </div>
      </main>
    </div>
  );
}
