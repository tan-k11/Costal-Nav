import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Cloud, Fish, Waves, Anchor } from "lucide-react";

export default function Index() {
  const quickFeatures = [
    {
      icon: MapPin,
      title: "Live GPS Tracking",
      description:
        "Real-time location monitoring with maritime boundary alerts",
    },
    {
      icon: Fish,
      title: "AI Fish Hotspot Prediction",
      description: "Machine learning predictions for optimal fishing zones",
    },
    {
      icon: Cloud,
      title: "Weather & Safety Alerts",
      description:
        "Comprehensive weather forecasting and emergency notifications",
    },
  ];

  return (
    <div className="min-h-screen font-open-sans">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-ocean-deep via-blue-600 to-ocean-light text-white overflow-hidden min-h-screen">
        {/* Ocean wave background pattern */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC02LjYzIDUuMzctMTIgMTItMTJzMTIgNS4zNyAxMiAxMi01LjM3IDEyLTEyIDEyLTEyLTUuMzctMTItMTJ6bTAtMjBjMC02LjYzIDUuMzctMTIgMTItMTJzMTIgNS4zNyAxMiAxMi01LjM3IDEyLTEyIDEyLTEyLTUuMzctMTItMTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] repeat"></div>
        </div>

        {/* Subtle wave shapes */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 320" className="w-full h-auto">
            <path
              fill="rgba(255,255,255,0.1)"
              fillOpacity="1"
              d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>

        <div className="relative container mx-auto px-4 py-20 lg:py-32 flex items-center min-h-screen">
          <div className="max-w-4xl mx-auto text-center">
            {/* Animated wave icon */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <Waves className="h-20 w-20 text-white opacity-90 animate-pulse" />
                <Anchor className="h-8 w-8 text-ocean-accent absolute -bottom-2 -right-2" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold font-poppins mb-8 leading-tight">
              Empowering Coastal Fishermen with{" "}
              <span className="text-ocean-accent">Real-Time Insights</span>
            </h1>

            <p className="text-xl md:text-2xl mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed font-medium">
              Plan safer, fish smarter, and sustain the seas with data-driven
              decisions for every fishing trip.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/dashboard">
                <Button
                  size="lg"
                  className="bg-white text-ocean-deep hover:bg-gray-100 hover:scale-105 transition-all duration-300 px-10 py-5 text-lg font-semibold font-poppins rounded-full shadow-lg"
                >
                  Open Dashboard
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  size="lg"
                  className="bg-white text-ocean-deep hover:bg-gray-100 hover:scale-105 transition-all duration-300 px-10 py-5 text-lg font-semibold font-poppins rounded-full shadow-lg"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Wave bottom border */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-poppins text-gray-900 mb-6">
              Complete Fishing Solution
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need for safe, efficient, and sustainable fishing
              operations in one powerful platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="p-6 bg-white rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-ocean-deep to-ocean-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold font-poppins text-gray-900 mb-2">
                  GPS Safety Alerts
                </h3>
                <p className="text-gray-600 text-sm">
                  Maritime boundary monitoring and zone alerts
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="p-6 bg-white rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-ocean-deep to-ocean-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <Fish className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold font-poppins text-gray-900 mb-2">
                  AI Fish Hotspots
                </h3>
                <p className="text-gray-600 text-sm">
                  ML predictions based on environmental data
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="p-6 bg-white rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-ocean-deep to-ocean-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cloud className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold font-poppins text-gray-900 mb-2">
                  Weather Forecasting
                </h3>
                <p className="text-gray-600 text-sm">
                  Comprehensive marine weather conditions
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="p-6 bg-white rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-ocean-deep to-ocean-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <Anchor className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold font-poppins text-gray-900 mb-2">
                  Community Hub
                </h3>
                <p className="text-gray-600 text-sm">
                  Marketplace and skill-sharing platform
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-deep to-ocean-light text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-poppins mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-blue-100">
              Real impact for fishing communities worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm group-hover:bg-white/20 transition-colors duration-300">
                <h3 className="text-5xl font-bold font-poppins mb-2 text-ocean-accent">
                  99.9%
                </h3>
                <p className="text-xl font-medium">Safety Alert Accuracy</p>
                <p className="text-blue-200 mt-2">
                  Keeping fishermen safe at sea
                </p>
              </div>
            </div>
            <div className="group">
              <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm group-hover:bg-white/20 transition-colors duration-300">
                <h3 className="text-5xl font-bold font-poppins mb-2 text-ocean-accent">
                  35%
                </h3>
                <p className="text-xl font-medium">Average Catch Increase</p>
                <p className="text-blue-200 mt-2">
                  Through AI-powered insights
                </p>
              </div>
            </div>
            <div className="group">
              <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm group-hover:bg-white/20 transition-colors duration-300">
                <h3 className="text-5xl font-bold font-poppins mb-2 text-ocean-accent">
                  5,000+
                </h3>
                <p className="text-xl font-medium">Active Fishermen</p>
                <p className="text-blue-200 mt-2">Across coastal regions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-poppins text-gray-900 mb-6">
              Ready to Transform Your Fishing Experience?
            </h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Join thousands of fishermen already using CoastalNav to make
              smarter, safer decisions on the water.
            </p>
            <Link to="/dashboard" onClick={() => window.scrollTo(0, 0)}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-ocean-deep to-ocean-light hover:shadow-xl hover:scale-105 transition-all duration-300 text-white px-12 py-6 text-xl font-semibold font-poppins rounded-full"
              >
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Anchor className="h-8 w-8 text-ocean-accent" />
                <span className="text-xl font-bold font-poppins">
                  CoastalNav
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Empowering coastal fishermen with data-driven insights for
                safer, smarter fishing.
              </p>
            </div>
            <div>
              <h4 className="font-semibold font-poppins mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    to="/dashboard"
                    className="hover:text-ocean-accent transition-colors"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    to="/marketplace"
                    className="hover:text-ocean-accent transition-colors"
                  >
                    Marketplace
                  </Link>
                </li>
                <li>
                  <Link
                    to="/skills"
                    className="hover:text-ocean-accent transition-colors"
                  >
                    Skills
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold font-poppins mb-4">Safety</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    to="/sos"
                    className="hover:text-ocean-accent transition-colors"
                  >
                    Emergency SOS
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-ocean-accent transition-colors"
                  >
                    Safety Guidelines
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-ocean-accent transition-colors"
                  >
                    Weather Alerts
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold font-poppins mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-ocean-accent transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-ocean-accent transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-ocean-accent transition-colors"
                  >
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CoastalNav. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
