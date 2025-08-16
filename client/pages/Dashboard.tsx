import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Cloud, 
  Thermometer, 
  Wind, 
  Waves,
  AlertTriangle,
  Fish,
  Navigation,
  Fuel,
  Clock,
  Activity,
  Compass
} from "lucide-react";

export default function Dashboard() {
  // Mock data for demonstration
  const mockWeatherData = {
    windSpeed: "12 km/h",
    windDirection: "NE",
    waveHeight: "1.2 m",
    tideLevel: "High - 2.8m",
    waterTemp: "24°C",
    visibility: "8 km",
    uvIndex: "High"
  };

  const mockFishHotspots = [
    { zone: "Zone A-1", probability: 85, species: "Tuna", depth: "15-25m" },
    { zone: "Zone B-3", probability: 72, species: "Mackerel", depth: "10-18m" },
    { zone: "Zone C-2", probability: 68, species: "Sardine", depth: "5-12m" },
    { zone: "Zone A-4", probability: 45, species: "Snapper", depth: "20-30m" }
  ];

  const mockAlerts = [
    { type: "warning", message: "Strong current advisory in Zone B-2", time: "2 hours ago" },
    { type: "info", message: "Maritime boundary change in northern sector", time: "5 hours ago" },
    { type: "success", message: "Weather conditions optimal for fishing", time: "1 hour ago" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Fishing Dashboard</h1>
          <p className="text-gray-600">Real-time insights for your fishing operations</p>
        </div>

        {/* Alert Banner */}
        <div className="mb-8">
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <span className="text-yellow-800 font-medium">Weather Alert:</span>
                <span className="text-yellow-700">Moderate wind conditions expected after 3 PM. Plan accordingly.</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            {/* GPS Map Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-ocean-blue" />
                  <span>Live GPS & Maritime Boundaries</span>
                </CardTitle>
                <CardDescription>Current location and restricted zones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-100 rounded-lg h-64 flex items-center justify-center relative overflow-hidden">
                  {/* Mock map background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-500 opacity-20"></div>
                  <div className="absolute top-4 left-4 bg-white rounded-full p-2 shadow-md">
                    <MapPin className="h-4 w-4 text-red-500" />
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white rounded-lg p-2 shadow-md">
                    <span className="text-xs font-medium">12°34'N 75°56'E</span>
                  </div>
                  {/* Boundary zones */}
                  <div className="absolute top-8 right-8 w-20 h-16 border-2 border-red-500 border-dashed rounded opacity-60"></div>
                  <div className="absolute bottom-12 left-8 w-24 h-20 border-2 border-green-500 border-dashed rounded opacity-60"></div>
                  <div className="text-center">
                    <Compass className="h-12 w-12 text-ocean-blue mx-auto mb-2" />
                    <p className="text-gray-600 font-medium">Live GPS Tracking</p>
                    <p className="text-sm text-gray-500">Maritime boundaries overlay</p>
                  </div>
                </div>
                <div className="mt-4 flex justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 border-2 border-red-500 border-dashed rounded-sm"></div>
                    <span>Restricted Zone</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 border-2 border-green-500 border-dashed rounded-sm"></div>
                    <span>Safe Zone</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Fish Hotspots */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Fish className="h-5 w-5 text-ocean-green" />
                  <span>AI Fish Hotspot Predictor</span>
                </CardTitle>
                <CardDescription>Machine learning predictions based on current conditions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockFishHotspots.map((hotspot, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant={hotspot.probability > 70 ? "default" : "secondary"}>
                            {hotspot.zone}
                          </Badge>
                          <span className="font-medium text-gray-900">{hotspot.species}</span>
                        </div>
                        <p className="text-sm text-gray-600">Depth: {hotspot.depth}</p>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${hotspot.probability > 70 ? 'text-green-600' : 'text-yellow-600'}`}>
                          {hotspot.probability}%
                        </div>
                        <p className="text-xs text-gray-500">Success rate</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4" variant="outline">
                  <Activity className="h-4 w-4 mr-2" />
                  View Detailed Heatmap
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Weather & Ocean Conditions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Cloud className="h-5 w-5 text-blue-500" />
                  <span>Weather & Ocean Conditions</span>
                </CardTitle>
                <CardDescription>Real-time environmental data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <Wind className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Wind</p>
                    <p className="font-semibold">{mockWeatherData.windSpeed}</p>
                    <p className="text-xs text-gray-500">{mockWeatherData.windDirection}</p>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <Waves className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Wave Height</p>
                    <p className="font-semibold">{mockWeatherData.waveHeight}</p>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <Thermometer className="h-6 w-6 text-yellow-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Water Temp</p>
                    <p className="font-semibold">{mockWeatherData.waterTemp}</p>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <Activity className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Tide Level</p>
                    <p className="font-semibold text-xs">{mockWeatherData.tideLevel}</p>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-orange-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">UV Index</span>
                    <Badge variant="destructive">{mockWeatherData.uvIndex}</Badge>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-medium text-gray-700">Visibility</span>
                    <span className="text-sm text-gray-600">{mockWeatherData.visibility}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fuel Optimization */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Fuel className="h-5 w-5 text-orange-500" />
                  <span>Trip Planner & Fuel Optimization</span>
                </CardTitle>
                <CardDescription>Optimal route suggestions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Recommended Route</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Distance</p>
                        <p className="font-semibold">12.5 km</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Est. Fuel</p>
                        <p className="font-semibold">8.2 L</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Duration</p>
                        <p className="font-semibold">2h 15m</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Cost Savings</p>
                        <p className="font-semibold text-green-600">₹240</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button className="flex-1">
                      <Navigation className="h-4 w-4 mr-2" />
                      Start Navigation
                    </Button>
                    <Button variant="outline">
                      <Clock className="h-4 w-4 mr-2" />
                      Schedule
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <span>Recent Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAlerts.map((alert, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        alert.type === 'warning' ? 'bg-yellow-500' :
                        alert.type === 'info' ? 'bg-blue-500' : 'bg-green-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{alert.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
