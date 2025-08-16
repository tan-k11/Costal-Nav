import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { SOSConfirmationModal } from "@/components/SOSConfirmationModal";
import { EmergencyContactCards } from "@/components/EmergencyContactCards";
import { 
  AlertTriangle, 
  MapPin, 
  LifeBuoy, 
  Radio, 
  Battery, 
  Waves,
  Navigation,
  Shield,
  Eye,
  Clock
} from "lucide-react";

export default function SOS() {
  const [isSOSModalOpen, setIsSOSModalOpen] = useState(false);

  const handleSOSClick = () => {
    setIsSOSModalOpen(true);
  };

  const safetyTips = [
    {
      icon: LifeBuoy,
      title: "Wear a life jacket at all times",
      description: "Essential safety equipment that can save your life in emergencies"
    },
    {
      icon: Radio,
      title: "Keep a waterproof communication device",
      description: "VHF radio, satellite phone, or emergency beacon for reliable contact"
    },
    {
      icon: Battery,
      title: "Store emergency rations and water",
      description: "Minimum 3 days supply of food and fresh water per person"
    },
    {
      icon: Navigation,
      title: "Maintain GPS navigation equipment",
      description: "Always know your exact location for rescue coordination"
    },
    {
      icon: Eye,
      title: "Stay visible to rescuers",
      description: "Use flares, bright colors, and reflective materials"
    },
    {
      icon: Shield,
      title: "Know emergency protocols",
      description: "Practice emergency procedures and inform others of your plans"
    }
  ];

  const coastGuardStations = [
    { name: "Kochi Coast Guard", location: "12°58'N 74°48'E", distance: "5.2 km", contact: "1554" },
    { name: "Mangalore Station", location: "12°52'N 74°50'E", distance: "12.8 km", contact: "+91-824-2441205" },
    { name: "Kannur Rescue Unit", location: "11°52'N 75°22'E", distance: "45.6 km", contact: "+91-497-2763423" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white">
      {/* Header Section */}
      <section className="relative bg-gradient-to-br from-gray-200 via-gray-100 to-white overflow-hidden">
        {/* Subtle wave pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC02LjYzIDUuMzctMTIgMTItMTJzMTIgNS4zNyAxMiAxMi01LjM3IDEyLTEyIDEyLTEyLTUuMzctMTItMTJ6bTAtMjBjMC02LjYzIDUuMzctMTIgMTItMTJzMTIgNS4zNyAxMiAxMi01LjM3IDEyLTEyIDEyLTEyLTUuMzctMTItMTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] repeat"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Emergency SOS
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              Alert the nearest coast guard with your live location.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Emergency Alert */}
        <Alert className="mb-8 border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Emergency Services Active:</strong> Coast Guard monitoring 24/7. Your location is automatically shared when SOS is activated.
          </AlertDescription>
        </Alert>

        {/* Primary SOS Button Section */}
        <div className="text-center mb-16">
          <div className="max-w-md mx-auto">
            <div className="relative">
              {/* Main SOS Button */}
              <Button
                onClick={handleSOSClick}
                className="relative w-64 h-64 rounded-full bg-red-500 hover:bg-red-600 hover:shadow-2xl hover:animate-pulse text-white text-4xl font-bold shadow-xl transition-all duration-300 hover:scale-105"
                style={{ fontSize: '3rem', backgroundColor: '#FF3333' }}
              >
                SOS
              </Button>
            </div>
            
            <p className="text-lg text-gray-700 mt-8 font-medium">
              Tap to send your location to the nearest coast guard
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Emergency response will be dispatched immediately
            </p>
          </div>
        </div>

        {/* Two Column Layout for Desktop */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Map and Coast Guard Stations */}
          <div className="space-y-8">
            {/* Map Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-red-600" />
                  <span>Your Location & Rescue Stations</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-100 rounded-lg h-64 flex items-center justify-center relative overflow-hidden">
                  {/* Mock map background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-blue-400 opacity-30"></div>
                  
                  {/* Current location marker */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 bg-red-600 rounded-full animate-pulse"></div>
                    <div className="absolute -top-8 -left-8 text-xs bg-white px-2 py-1 rounded shadow font-medium">
                      You are here
                    </div>
                  </div>
                  
                  {/* Coast guard stations */}
                  <div className="absolute top-8 right-8 w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="absolute bottom-12 left-12 w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="absolute top-16 left-20 w-3 h-3 bg-blue-600 rounded-full"></div>
                  
                  {/* Map legend */}
                  <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-md">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                      <span className="text-xs">Your Location</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <span className="text-xs">Coast Guard</span>
                    </div>
                  </div>
                  
                  <div className="text-center z-10">
                    <Navigation className="h-12 w-12 text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-700 font-medium">Live GPS Tracking</p>
                    <p className="text-sm text-gray-500">12°34'N 75°56'E</p>
                  </div>
                </div>
                
                {/* Coast Guard Stations List */}
                <div className="mt-6 space-y-3">
                  <h4 className="font-semibold text-gray-900">Nearest Coast Guard Stations:</h4>
                  {coastGuardStations.map((station, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{station.name}</p>
                        <p className="text-sm text-gray-600">{station.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-blue-600">{station.distance}</p>
                        <p className="text-xs text-gray-500">{station.contact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Safety Tips */}
          <div className="space-y-8">
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-blue-900">
                  <Shield className="h-5 w-5" />
                  <span>Essential Safety Tips</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {safetyTips.map((tip, index) => {
                    const IconComponent = tip.icon;
                    return (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <IconComponent className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-blue-900 mb-1">{tip.title}</h4>
                          <p className="text-sm text-blue-700">{tip.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Checklist */}
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-orange-900">
                  <Clock className="h-5 w-5" />
                  <span>Emergency Checklist</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2 text-orange-800">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span>✓ Location shared automatically with SOS</span>
                  </div>
                  <div className="flex items-center space-x-2 text-orange-800">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span>✓ Multiple rescue services alerted</span>
                  </div>
                  <div className="flex items-center space-x-2 text-orange-800">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span>✓ Emergency contacts notified</span>
                  </div>
                  <div className="flex items-center space-x-2 text-orange-800">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                    <span>✓ Rescue coordination activated</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Emergency Contacts Section */}
        <div className="mt-16">
          <EmergencyContactCards />
        </div>
      </div>

      {/* SOS Confirmation Modal */}
      <SOSConfirmationModal
        isOpen={isSOSModalOpen}
        onClose={() => setIsSOSModalOpen(false)}
      />
    </div>
  );
}
