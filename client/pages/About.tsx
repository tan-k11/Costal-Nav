import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ContactForm";
import { Anchor, Waves, Navigation, Mail, Phone } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Simplified Hero Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-deep to-ocean-light text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Simple icon */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <Waves className="h-20 w-20 text-white opacity-90" />
                <Anchor className="h-8 w-8 text-ocean-accent absolute -bottom-2 -right-2" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold font-poppins mb-8">
              About CoastalNav
            </h1>
            
            <div className="max-w-3xl mx-auto">
              <p className="text-xl md:text-2xl leading-relaxed mb-6 text-blue-100">
                CoastalNav empowers coastal fishermen with real-time data and AI-powered insights for safer, 
                more efficient fishing operations. Our platform combines traditional maritime knowledge with 
                modern technology to support sustainable fishing practices and strengthen coastal communities.
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-blue-200">
                From GPS safety alerts to AI fish hotspot predictions, we provide the tools fishermen need 
                to make smarter decisions on the water while preserving our oceans for future generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 mb-12">
              Our Mission & Vision
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-ocean-deep to-ocean-light rounded-full flex items-center justify-center mx-auto mb-6">
                  <Navigation className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-poppins text-gray-900 mb-4">Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To bridge traditional fishing wisdom with modern technology, ensuring safer, 
                  more profitable, and sustainable fishing practices for coastal communities worldwide.
                </p>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-ocean-deep to-ocean-light rounded-full flex items-center justify-center mx-auto mb-6">
                  <Waves className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-poppins text-gray-900 mb-4">Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  A future where every fishing community has access to data-driven insights, 
                  creating a balance between ocean abundance and coastal prosperity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Stats Section */}
      <section className="py-16 bg-gradient-to-r from-ocean-deep to-ocean-light">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold font-poppins mb-2 text-ocean-accent">5,000+</div>
              <div className="text-xl">Fishermen Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-poppins mb-2 text-ocean-accent">99.9%</div>
              <div className="text-xl">Safety Alert Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-poppins mb-2 text-ocean-accent">35%</div>
              <div className="text-xl">Average Catch Increase</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions or want to learn more about CoastalNav? We'd love to hear from you.
            </p>
          </div>
          
          {/* Simplified Contact Info */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-lg text-center border border-blue-100">
                <Mail className="h-8 w-8 text-ocean-deep mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Email Us</h3>
                <p className="text-gray-600">support@coastalnav.com</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-lg text-center border border-blue-100">
                <Phone className="h-8 w-8 text-ocean-deep mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600">+91-484-2666565</p>
              </div>
            </div>
          </div>
          
          <ContactForm />
        </div>
      </section>

      {/* Simple CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold font-poppins text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of fishermen using CoastalNav for smarter, safer fishing.
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="bg-ocean-deep hover:bg-blue-700 text-white px-8 py-4 text-lg font-bold rounded-lg shadow-lg hover:scale-105 transition-all duration-300">
              <Navigation className="h-5 w-5 mr-2" />
              Open Dashboard
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
