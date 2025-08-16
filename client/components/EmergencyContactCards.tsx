import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, MessageCircle, Radio, Heart, Shield, Anchor } from "lucide-react";
import { toast } from "sonner";

interface EmergencyContact {
  id: string;
  title: string;
  description: string;
  phoneNumber: string;
  whatsappNumber?: string;
  vhfChannel?: string;
  icon: React.ElementType;
  priority: "urgent" | "important" | "normal";
  available24h: boolean;
  response: string;
}

export function EmergencyContactCards() {
  const emergencyContacts: EmergencyContact[] = [
    {
      id: "1",
      title: "Coast Guard Emergency",
      description: "Primary emergency rescue services for maritime incidents",
      phoneNumber: "1554",
      whatsappNumber: "+91-484-2666565",
      vhfChannel: "Channel 16",
      icon: Shield,
      priority: "urgent",
      available24h: true,
      response: "Immediate response"
    },
    {
      id: "2",
      title: "Marine Rescue Unit",
      description: "Local marine rescue and search operations",
      phoneNumber: "+91-484-2388100",
      whatsappNumber: "+91-9447062100",
      vhfChannel: "Channel 67",
      icon: Anchor,
      priority: "urgent",
      available24h: true,
      response: "15-20 min ETA"
    },
    {
      id: "3",
      title: "Medical Emergency",
      description: "Nearest coastal hospital and ambulance services",
      phoneNumber: "108",
      whatsappNumber: "+91-484-2391000",
      icon: Heart,
      priority: "important",
      available24h: true,
      response: "Ambulance dispatch"
    }
  ];

  const handlePhoneCall = (phoneNumber: string, title: string) => {
    // In a real app, this would trigger a phone call
    toast.success(`Calling ${title}: ${phoneNumber}`);
    console.log(`Calling: ${phoneNumber}`);
  };

  const handleWhatsApp = (whatsappNumber: string, title: string) => {
    // In a real app, this would open WhatsApp
    toast.success(`Opening WhatsApp for ${title}`);
    console.log(`WhatsApp: ${whatsappNumber}`);
  };

  const handleVHFRadio = (vhfChannel: string, title: string) => {
    // In a real app, this would provide VHF instructions
    toast.info(`Tune VHF Radio to ${vhfChannel} for ${title}`);
    console.log(`VHF Channel: ${vhfChannel}`);
  };

  const getPriorityColor = (priority: EmergencyContact['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'border-red-200 bg-red-50';
      case 'important':
        return 'border-orange-200 bg-orange-50';
      default:
        return 'border-blue-200 bg-blue-50';
    }
  };

  const getPriorityBadge = (priority: EmergencyContact['priority']) => {
    switch (priority) {
      case 'urgent':
        return <Badge className="bg-red-600 hover:bg-red-700">URGENT</Badge>;
      case 'important':
        return <Badge className="bg-orange-600 hover:bg-orange-700">IMPORTANT</Badge>;
      default:
        return <Badge className="bg-blue-600 hover:bg-blue-700">INFO</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Emergency Contacts</h2>
        <p className="text-gray-600">Quick access to maritime emergency services</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {emergencyContacts.map((contact) => {
          const IconComponent = contact.icon;
          return (
            <Card key={contact.id} className={`${getPriorityColor(contact.priority)} border-2 hover:shadow-lg transition-shadow`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                      contact.priority === 'urgent' ? 'bg-red-100' :
                      contact.priority === 'important' ? 'bg-orange-100' : 'bg-blue-100'
                    }`}>
                      <IconComponent className={`h-6 w-6 ${
                        contact.priority === 'urgent' ? 'text-red-600' :
                        contact.priority === 'important' ? 'text-orange-600' : 'text-blue-600'
                      }`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{contact.title}</CardTitle>
                    </div>
                  </div>
                  {getPriorityBadge(contact.priority)}
                </div>
                
                <p className="text-sm text-gray-600 mt-2">{contact.description}</p>
                
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    {contact.available24h && (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                        24/7 Available
                      </span>
                    )}
                    <span className="font-medium">{contact.response}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {/* Phone Call */}
                  <Button
                    onClick={() => handlePhoneCall(contact.phoneNumber, contact.title)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white"
                    size="sm"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call {contact.phoneNumber}
                  </Button>

                  {/* WhatsApp */}
                  {contact.whatsappNumber && (
                    <Button
                      onClick={() => handleWhatsApp(contact.whatsappNumber!, contact.title)}
                      variant="outline"
                      className="w-full border-green-500 text-green-700 hover:bg-green-50"
                      size="sm"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp
                    </Button>
                  )}

                  {/* VHF Radio */}
                  {contact.vhfChannel && (
                    <Button
                      onClick={() => handleVHFRadio(contact.vhfChannel!, contact.title)}
                      variant="outline"
                      className="w-full border-blue-500 text-blue-700 hover:bg-blue-50"
                      size="sm"
                    >
                      <Radio className="h-4 w-4 mr-2" />
                      VHF {contact.vhfChannel}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Additional Emergency Info */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mt-8">
        <h3 className="font-semibold text-yellow-800 mb-3">Important Emergency Guidelines:</h3>
        <ul className="space-y-2 text-sm text-yellow-700">
          <li>• <strong>Coast Guard (1554)</strong> - Use for immediate life-threatening emergencies</li>
          <li>• <strong>VHF Radio Channel 16</strong> - International distress and calling frequency</li>
          <li>• <strong>State your location clearly</strong> - Provide GPS coordinates if available</li>
          <li>• <strong>Stay calm</strong> - Speak clearly and follow instructions from rescue personnel</li>
        </ul>
      </div>
    </div>
  );
}
