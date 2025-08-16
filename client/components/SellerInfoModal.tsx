import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Phone, MessageCircle, Mail, MapPin, Star, Clock } from "lucide-react";

interface SellerInfo {
  id: string;
  name: string;
  location: string;
  avatar: string;
  bio: string;
  phone: string;
  whatsapp: string;
  email: string;
  rating: number;
  experience: string;
  totalSales: string;
  recentListings: Array<{
    id: string;
    name: string;
    image: string;
    price: string;
  }>;
}

interface SellerInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  seller: SellerInfo | null;
}

export function SellerInfoModal({ isOpen, onClose, seller }: SellerInfoModalProps) {
  if (!seller) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">Seller Information</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Seller Profile */}
          <div className="flex items-start space-x-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src={seller.avatar} alt={seller.name} />
              <AvatarFallback className="text-lg font-semibold bg-ocean-blue text-white">
                {seller.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900">{seller.name}</h3>
              <div className="flex items-center space-x-2 mt-1">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">{seller.location}</span>
              </div>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="font-medium">{seller.rating}</span>
                  <span className="text-gray-500 text-sm">rating</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600 text-sm">{seller.experience} experience</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">About</h4>
            <p className="text-gray-600 leading-relaxed">{seller.bio}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-ocean-blue">{seller.totalSales}</div>
              <div className="text-sm text-gray-600">Total Sales</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-ocean-green">{seller.rating}</div>
              <div className="text-sm text-gray-600">Customer Rating</div>
            </div>
          </div>

          {/* Contact Methods */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Contact Methods</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Button variant="outline" className="flex items-center justify-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>Call</span>
              </Button>
              <Button variant="outline" className="flex items-center justify-center space-x-2 text-green-600 border-green-200 hover:bg-green-50">
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </Button>
              <Button variant="outline" className="flex items-center justify-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </Button>
            </div>
          </div>

          {/* Recent Listings */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Recent Listings</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {seller.recentListings.map((listing) => (
                <div key={listing.id} className="bg-gray-50 rounded-lg p-3">
                  <div className="aspect-square bg-gray-200 rounded-md mb-2 overflow-hidden">
                    <img 
                      src={listing.image} 
                      alt={listing.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="text-sm font-medium text-gray-900 mb-1">{listing.name}</h5>
                  <p className="text-sm font-semibold text-ocean-blue">{listing.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <Button className="flex-1 bg-ocean-blue hover:bg-blue-600">
              <MessageCircle className="h-4 w-4 mr-2" />
              Contact Seller
            </Button>
            <Button variant="outline" className="flex-1">
              View All Listings
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
