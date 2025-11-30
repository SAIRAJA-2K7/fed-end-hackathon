import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, User, LogOut, AlertCircle, CheckCircle, MapPin, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReportIssue from "@/components/ReportIssue";
import Transport from "@/components/Transport";
import Amenities from "@/components/Amenities";
import Feedback from "@/components/Feedback";
import { toast } from "sonner";

const Dashboard = ({ user, role, setUser }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("services");

  const handleLogout = () => {
    setUser(null);
    toast.success("Logged out successfully");
    navigate("/");
  };

  const stats = [
    { label: "Active Reports", value: "2", icon: AlertCircle, color: "text-info" },
    { label: "Resolved Issues", value: "5", icon: CheckCircle, color: "text-success" },
    { label: "Services Nearby", value: "15", icon: MapPin, color: "text-success" },
    { label: "Air Quality", value: "Good", icon: Wind, color: "text-warning" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-header-bg text-header-foreground shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Smart City Portal</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4" />
              <span>{user || "Guest"}</span>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout} className="bg-white text-foreground hover:bg-secondary">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6">Citizen Dashboard</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-statCard rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-statCard rounded-lg shadow">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="border-b px-6">
              <TabsList className="h-14 bg-transparent">
                <TabsTrigger value="services" className="text-base">Services</TabsTrigger>
                <TabsTrigger value="report" className="text-base">Report Issue</TabsTrigger>
                <TabsTrigger value="transport" className="text-base">Transport</TabsTrigger>
                <TabsTrigger value="amenities" className="text-base">Amenities</TabsTrigger>
                <TabsTrigger value="feedback" className="text-base">Feedback</TabsTrigger>
              </TabsList>
            </div>
            
            <div className="p-6">
              <TabsContent value="services" className="mt-0">
                <div className="text-center py-12">
                  <h3 className="text-2xl font-bold mb-4">Welcome to Citizen Services</h3>
                  <p className="text-muted-foreground mb-8">
                    Select a service from the tabs above to get started
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
                    <Button 
                      variant="outline" 
                      onClick={() => setActiveTab("report")} 
                      className="h-24 flex flex-col gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <AlertCircle className="h-6 w-6" />
                      <span className="text-sm font-medium">Report Issue</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setActiveTab("transport")} 
                      className="h-24 flex flex-col gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <MapPin className="h-6 w-6" />
                      <span className="text-sm font-medium">Transport</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setActiveTab("amenities")} 
                      className="h-24 flex flex-col gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Building2 className="h-6 w-6" />
                      <span className="text-sm font-medium">Amenities</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setActiveTab("feedback")} 
                      className="h-24 flex flex-col gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <CheckCircle className="h-6 w-6" />
                      <span className="text-sm font-medium">Feedback</span>
                    </Button>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="report" className="mt-0">
                <ReportIssue />
              </TabsContent>
              <TabsContent value="transport" className="mt-0">
                <Transport />
              </TabsContent>
              <TabsContent value="amenities" className="mt-0">
                <Amenities />
              </TabsContent>
              <TabsContent value="feedback" className="mt-0">
                <Feedback />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
