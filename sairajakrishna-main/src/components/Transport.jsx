import { Bus, AlertCircle, MapPin, Zap, Droplet, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Transport = () => {
  const busRoutes = [
    { route: "Route 1", time: "5 min", destination: "To Downtown", color: "bg-success" },
    { route: "Route 5", time: "12 min", destination: "To Airport", color: "bg-success" },
    { route: "Route 8", time: "20 min", destination: "To University", color: "bg-success" }
  ];

  const utilities = [
    {
      title: "Electricity",
      status: "No scheduled outages",
      icon: Zap,
      badge: "Normal",
      badgeColor: "bg-success"
    },
    {
      title: "Water Supply",
      status: "Maintenance: Tue 2-4 PM",
      icon: Droplet,
      badge: "Scheduled",
      badgeColor: "bg-warning"
    },
    {
      title: "Waste Collection",
      status: "Next: Monday 7 AM",
      icon: Trash2,
      badge: "Weekly",
      badgeColor: "bg-info"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-4">Public Transport</h3>
        <p className="text-muted-foreground mb-4">Real-time bus schedules and routes</p>
        
        <div className="space-y-3">
          {busRoutes.map((route, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-lg bg-card">
              <div className="flex items-center gap-4">
                <Bus className="h-6 w-6 text-info" />
                <div>
                  <p className="font-semibold">{route.route}</p>
                  <p className="text-sm text-muted-foreground">{route.destination}</p>
                </div>
              </div>
              <Badge className={`${route.color} text-white`}>{route.time}</Badge>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-4">Traffic & Parking</h3>
        <p className="text-muted-foreground mb-4">Current traffic conditions</p>
        
        <div className="space-y-4">
          <div className="p-4 border rounded-lg bg-warning/10 border-warning">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-5 w-5 text-warning" />
              <span className="font-semibold">Traffic Alert</span>
            </div>
            <p className="text-sm">Moderate - Expected delays on Main St</p>
          </div>

          <div className="p-4 border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="font-semibold">Downtown Parking</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">85% occupied in Downtown area</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-4">Utility Services</h3>
        <p className="text-muted-foreground mb-4">Water, electricity, and waste management schedules</p>
        
        <div className="grid md:grid-cols-3 gap-4">
          {utilities.map((utility, index) => (
            <div key={index} className="p-4 border rounded-lg text-center">
              <utility.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
              <h4 className="font-semibold mb-2">{utility.title}</h4>
              <p className="text-sm text-muted-foreground mb-3">{utility.status}</p>
              <Badge className={`${utility.badgeColor} text-white`}>{utility.badge}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Transport;
