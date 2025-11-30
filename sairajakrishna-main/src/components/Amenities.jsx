import { MapPin, Phone, Clock, Star, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const Amenities = () => {
  const services = [
    {
      name: "City General Hospital",
      address: "123 Main St",
      phone: "+1234-567-8900",
      hours: "24/7",
      distance: "2.5 km away",
      rating: 4.5
    },
    {
      name: "Central Public School",
      address: "456 Education Ave",
      phone: "+1 234-567-8901",
      hours: "8:00 AM - 3:00 PM",
      distance: "1.2 km away",
      rating: 4.8
    },
    {
      name: "Police Station District 1",
      address: "789 Safety Blvd",
      phone: "911",
      hours: "24/7",
      distance: "3.0 km away",
      rating: 4.2
    }
  ];

  return (
    <div>
      <h3 className="text-2xl font-bold mb-4">City Services Directory</h3>
      <p className="text-muted-foreground mb-6">Find and access essential city services near you</p>
      
      <div className="space-y-4">
        {services.map((service, index) => (
          <div key={index} className="border rounded-lg p-4">
            <div className="grid md:grid-cols-5 gap-4 items-center">
              <div className="md:col-span-2">
                <h4 className="font-semibold mb-2">{service.name}</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3 w-3" />
                    {service.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-3 w-3" />
                    {service.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3 w-3" />
                    {service.hours}
                  </p>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Distance</p>
                <p className="font-semibold">{service.distance}</p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Rating</p>
                <div className="flex items-center justify-center gap-1">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span className="font-semibold">{service.rating}</span>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button size="sm" className="gap-2 h-9 px-4">
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Amenities;
