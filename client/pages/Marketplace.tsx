import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SellerInfoModal } from "@/components/SellerInfoModal";
import {
  Search,
  MapPin,
  ShoppingCart,
  Phone,
  Plus,
  Clock,
  AlertCircle,
  CheckCircle,
  Fish,
} from "lucide-react";

interface FishListing {
  id: string;
  name: string;
  price: string;
  pricePerKg: number;
  image: string;
  seller: {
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
  };
  availability: {
    status: "fresh" | "limited" | "sold";
    label: string;
  };
  category: string;
  weight: string;
  caughtDate: string;
}

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("freshness");
  const [selectedSeller, setSelectedSeller] = useState<
    FishListing["seller"] | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState<string[]>([]);

  // Mock data for fish listings
  const fishListings: FishListing[] = [
    {
      id: "1",
      name: "Yellowfin Tuna",
      price: "₹450/kg",
      pricePerKg: 450,
      image:
        "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=400&q=80",
      seller: {
        id: "seller1",
        name: "Rajesh Kumar",
        location: "Kochi, Kerala",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
        bio: "3rd generation fisherman specializing in sustainable deep-sea fishing. Member of local fishermen's cooperative with 15+ years experience.",
        phone: "+91 98765 43210",
        whatsapp: "+91 98765 43210",
        email: "rajesh.fisher@example.com",
        rating: 4.8,
        experience: "15+ years",
        totalSales: "2.5k kg",
        recentListings: [
          {
            id: "r1",
            name: "Tuna",
            image:
              "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=100&q=80",
            price: "₹450/kg",
          },
          {
            id: "r2",
            name: "Mackerel",
            image:
              "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=100&q=80",
            price: "₹180/kg",
          },
        ],
      },
      availability: { status: "fresh", label: "Fresh Today" },
      category: "Tuna",
      weight: "12 kg available",
      caughtDate: "Today, 6:00 AM",
    },
    {
      id: "2",
      name: "King Prawns",
      price: "₹680/kg",
      pricePerKg: 680,
      image:
        "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=400&q=80",
      seller: {
        id: "seller2",
        name: "Priya Nair",
        location: "Mangalore, Karnataka",
        avatar:
          "https://images.unsplash.com/photo-1494790108755-2616b612b1c4?auto=format&fit=crop&w=100&q=80",
        bio: "Expert in coastal fishing with focus on prawns and crabs. Uses traditional and sustainable fishing methods passed down through generations.",
        phone: "+91 87654 32109",
        whatsapp: "+91 87654 32109",
        email: "priya.coastal@example.com",
        rating: 4.9,
        experience: "12 years",
        totalSales: "1.8k kg",
        recentListings: [
          {
            id: "r3",
            name: "King Prawns",
            image:
              "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=100&q=80",
            price: "₹680/kg",
          },
          {
            id: "r4",
            name: "Mud Crab",
            image:
              "https://images.unsplash.com/photo-1608306448197-e83633f1261c?auto=format&fit=crop&w=100&q=80",
            price: "₹850/kg",
          },
        ],
      },
      availability: { status: "limited", label: "Limited Stock" },
      category: "Prawns",
      weight: "5 kg available",
      caughtDate: "Today, 4:30 AM",
    },
    {
      id: "3",
      name: "Fresh Mackerel",
      price: "₹180/kg",
      pricePerKg: 180,
      image:
        "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=400&q=80",
      seller: {
        id: "seller1",
        name: "Rajesh Kumar",
        location: "Kochi, Kerala",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
        bio: "3rd generation fisherman specializing in sustainable deep-sea fishing. Member of local fishermen's cooperative with 15+ years experience.",
        phone: "+91 98765 43210",
        whatsapp: "+91 98765 43210",
        email: "rajesh.fisher@example.com",
        rating: 4.8,
        experience: "15+ years",
        totalSales: "2.5k kg",
        recentListings: [
          {
            id: "r1",
            name: "Tuna",
            image:
              "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=100&q=80",
            price: "₹450/kg",
          },
          {
            id: "r2",
            name: "Mackerel",
            image:
              "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=100&q=80",
            price: "₹180/kg",
          },
        ],
      },
      availability: { status: "fresh", label: "Fresh Today" },
      category: "Others",
      weight: "25 kg available",
      caughtDate: "Today, 5:15 AM",
    },
    {
      id: "4",
      name: "Mud Crab",
      price: "₹850/kg",
      pricePerKg: 850,
      image:
        "https://images.unsplash.com/photo-1608306448197-e83633f1261c?auto=format&fit=crop&w=400&q=80",
      seller: {
        id: "seller2",
        name: "Priya Nair",
        location: "Mangalore, Karnataka",
        avatar:
          "https://images.unsplash.com/photo-1494790108755-2616b612b1c4?auto=format&fit=crop&w=100&q=80",
        bio: "Expert in coastal fishing with focus on prawns and crabs. Uses traditional and sustainable fishing methods passed down through generations.",
        phone: "+91 87654 32109",
        whatsapp: "+91 87654 32109",
        email: "priya.coastal@example.com",
        rating: 4.9,
        experience: "12 years",
        totalSales: "1.8k kg",
        recentListings: [
          {
            id: "r3",
            name: "King Prawns",
            image:
              "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=100&q=80",
            price: "₹680/kg",
          },
          {
            id: "r4",
            name: "Mud Crab",
            image:
              "https://images.unsplash.com/photo-1608306448197-e83633f1261c?auto=format&fit=crop&w=100&q=80",
            price: "₹850/kg",
          },
        ],
      },
      availability: { status: "fresh", label: "Fresh Today" },
      category: "Crab",
      weight: "8 kg available",
      caughtDate: "Today, 4:00 AM",
    },
    {
      id: "5",
      name: "Rock Lobster",
      price: "₹1200/kg",
      pricePerKg: 1200,
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=400&q=80",
      seller: {
        id: "seller3",
        name: "Suresh Menon",
        location: "Thiruvananthapuram, Kerala",
        avatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
        bio: "Specialist in premium seafood including lobsters and specialty fish. Provides direct delivery to restaurants and premium buyers.",
        phone: "+91 76543 21098",
        whatsapp: "+91 76543 21098",
        email: "suresh.premium@example.com",
        rating: 4.7,
        experience: "20+ years",
        totalSales: "800 kg",
        recentListings: [
          {
            id: "r5",
            name: "Rock Lobster",
            image:
              "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=100&q=80",
            price: "₹1200/kg",
          },
          {
            id: "r6",
            name: "Red Snapper",
            image:
              "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=100&q=80",
            price: "₹320/kg",
          },
        ],
      },
      availability: { status: "limited", label: "Limited Stock" },
      category: "Lobster",
      weight: "3 kg available",
      caughtDate: "Yesterday, 11:30 PM",
    },
    {
      id: "6",
      name: "Tiger Prawns",
      price: "₹950/kg",
      pricePerKg: 950,
      image:
        "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=400&q=80",
      seller: {
        id: "seller3",
        name: "Suresh Menon",
        location: "Thiruvananthapuram, Kerala",
        avatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
        bio: "Specialist in premium seafood including lobsters and specialty fish. Provides direct delivery to restaurants and premium buyers.",
        phone: "+91 76543 21098",
        whatsapp: "+91 76543 21098",
        email: "suresh.premium@example.com",
        rating: 4.7,
        experience: "20+ years",
        totalSales: "800 kg",
        recentListings: [
          {
            id: "r5",
            name: "Rock Lobster",
            image:
              "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=100&q=80",
            price: "₹1200/kg",
          },
          {
            id: "r6",
            name: "Red Snapper",
            image:
              "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=100&q=80",
            price: "₹320/kg",
          },
        ],
      },
      availability: { status: "fresh", label: "Fresh Today" },
      category: "Prawns",
      weight: "7 kg available",
      caughtDate: "Today, 3:45 AM",
    },
  ];

  const categories = ["All", "Tuna", "Prawns", "Crab", "Lobster", "Others"];

  // Filter and sort logic
  const filteredListings = fishListings
    .filter((listing) => {
      const matchesSearch =
        listing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.seller.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.seller.location
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || listing.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.pricePerKg - b.pricePerKg;
        case "freshness":
          if (
            a.availability.status === "fresh" &&
            b.availability.status !== "fresh"
          )
            return -1;
          if (
            b.availability.status === "fresh" &&
            a.availability.status !== "fresh"
          )
            return 1;
          return 0;
        default:
          return 0;
      }
    });

  const handleContactSeller = (seller: FishListing["seller"]) => {
    setSelectedSeller(seller);
    setIsModalOpen(true);
  };

  const handleAddToCart = (listingId: string) => {
    setAddedToCart((prev) => [...prev, listingId]);
    // Remove from cart after 2 seconds (for demo purposes)
    setTimeout(() => {
      setAddedToCart((prev) => prev.filter((id) => id !== listingId));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Fresh Catch Marketplace
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Buy directly from fishermen. Support local. Eat fresh.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search fish, seller, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 text-lg border-gray-300 focus:border-ocean-blue focus:ring-ocean-blue"
              />
            </div>
          </div>

          {/* Filters and Sort */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-8">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-6 font-semibold transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-blue-900 hover:bg-blue-800 text-white border-blue-900 shadow-md"
                      : "bg-white hover:bg-blue-50 hover:border-blue-600 hover:text-blue-800 text-gray-700 border-gray-300"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">
                Sort by:
              </span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="freshness">Freshness</SelectItem>
                  <SelectItem value="price">Price (Low to High)</SelectItem>
                  <SelectItem value="distance">Distance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Product Listing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {filteredListings.map((listing) => (
            <Card
              key={listing.id}
              className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-0 shadow-md"
            >
              <div className="relative overflow-hidden">
                <img
                  src={listing.image}
                  alt={listing.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <Badge
                    variant={
                      listing.availability.status === "fresh"
                        ? "default"
                        : "secondary"
                    }
                    className={`${
                      listing.availability.status === "fresh"
                        ? "bg-green-500 hover:bg-green-600"
                        : listing.availability.status === "limited"
                          ? "bg-orange-500 hover:bg-orange-600"
                          : "bg-gray-500"
                    } text-white`}
                  >
                    {listing.availability.status === "fresh" && (
                      <CheckCircle className="h-3 w-3 mr-1" />
                    )}
                    {listing.availability.status === "limited" && (
                      <AlertCircle className="h-3 w-3 mr-1" />
                    )}
                    {listing.availability.label}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-4">
                {/* Fish Info */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {listing.name}
                </h3>
                <div className="text-2xl font-bold text-ocean-blue mb-3">
                  {listing.price}
                </div>
                <p className="text-sm text-gray-600 mb-3">{listing.weight}</p>

                {/* Seller Info */}
                <div className="flex items-center space-x-3 mb-4">
                  <Avatar className="w-10 h-10">
                    <AvatarImage
                      src={listing.seller.avatar}
                      alt={listing.seller.name}
                    />
                    <AvatarFallback className="bg-ocean-blue text-white text-sm">
                      {listing.seller.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">
                      {listing.seller.name}
                    </p>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3 text-gray-500" />
                      <p className="text-sm text-gray-600 truncate">
                        {listing.seller.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Caught Time */}
                <div className="flex items-center space-x-1 mb-4">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    Caught: {listing.caughtDate}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleContactSeller(listing.seller)}
                    className="flex-1 bg-ocean-blue hover:bg-blue-600"
                    size="sm"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Contact
                  </Button>
                  <Button
                    onClick={() => handleAddToCart(listing.id)}
                    variant="outline"
                    size="sm"
                    className={`flex-1 ${
                      addedToCart.includes(listing.id)
                        ? "bg-green-50 border-green-500 text-green-700"
                        : "hover:bg-blue-50 hover:border-ocean-blue"
                    }`}
                    disabled={addedToCart.includes(listing.id)}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    {addedToCart.includes(listing.id)
                      ? "Added!"
                      : "Add to Cart"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call-to-Action Section */}
        <div className="bg-white border-2 border-blue-200 rounded-2xl p-8 md:p-12 text-center shadow-xl">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-100 rounded-full">
              <Fish className="h-12 w-12 text-blue-800" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">
            Are you a fisherman?
          </h2>
          <p className="text-xl mb-8 text-gray-700 font-medium">
            List your fresh catch and connect directly with buyers. No
            middlemen, better prices.
          </p>
          <Button
            size="lg"
            className="bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-bold shadow-lg"
            style={{ backgroundColor: "rgba(28, 117, 224, 1)" }}
          >
            <Plus className="h-5 w-5 mr-2" />
            Create a Listing
          </Button>
        </div>
      </div>

      {/* Seller Info Modal */}
      <SellerInfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        seller={selectedSeller}
      />
    </div>
  );
}
