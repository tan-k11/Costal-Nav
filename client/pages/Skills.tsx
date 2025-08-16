import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { TutorialCard, type Tutorial } from "@/components/TutorialCard";
import { TutorialSubmissionTrigger } from "@/components/TutorialSubmissionForm";
import {
  Search,
  Plus,
  Wrench,
  Fish,
  Shield,
  Anchor,
  Settings,
  BookOpen,
  Users,
  Award,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

export default function Skills() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Mock tutorial data
  const tutorials: Tutorial[] = [
    {
      id: "1",
      title: "How to Repair Torn Nets in Under 30 Minutes",
      description:
        "Learn professional net repair techniques that will save you time and money. Master the basic stitches and knot patterns used by experienced fishermen.",
      category: "Net Repair",
      author: {
        name: "Anil Kumar",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
        experience: "25+ years fishing",
      },
      duration: "15 min read",
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80",
      difficulty: "Beginner",
      views: 1247,
      rating: 4.8,
      isFeatured: true,
    },
    {
      id: "2",
      title: "Engine Maintenance for Small Fishing Boats",
      description:
        "Complete guide to maintaining your boat engine for optimal performance and longevity. Includes troubleshooting common issues.",
      category: "Boat Maintenance",
      author: {
        name: "Ravi Menon",
        avatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
        experience: "Expert mechanic",
      },
      duration: "25 min read",
      image:
        "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?auto=format&fit=crop&w=400&q=80",
      difficulty: "Intermediate",
      views: 892,
      rating: 4.7,
    },
    {
      id: "3",
      title: "Sustainable Fishing: Protecting Our Ocean's Future",
      description:
        "Learn eco-friendly fishing practices that help maintain fish populations while ensuring profitable catches for future generations.",
      category: "Sustainable Fishing",
      author: {
        name: "Dr. Priya Shah",
        avatar:
          "https://images.unsplash.com/photo-1494790108755-2616b612b1c4?auto=format&fit=crop&w=100&q=80",
        experience: "Marine biologist",
      },
      duration: "20 min read",
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=400&q=80",
      difficulty: "Beginner",
      views: 1156,
      rating: 4.9,
    },
    {
      id: "4",
      title: "Emergency Safety Procedures at Sea",
      description:
        "Essential safety protocols every fisherman should know. From storm preparation to emergency communications and rescue procedures.",
      category: "Safety at Sea",
      author: {
        name: "Captain Suresh",
        avatar:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80",
        experience: "Coast Guard veteran",
      },
      duration: "30 min read",
      image:
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=400&q=80",
      difficulty: "Intermediate",
      views: 2034,
      rating: 4.9,
    },
    {
      id: "5",
      title: "Reading Weather Patterns for Better Catches",
      description:
        "Understand how weather affects fish behavior and learn to predict optimal fishing conditions using natural indicators.",
      category: "Other Skills",
      author: {
        name: "Ramesh Patel",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
        experience: "Traditional fisherman",
      },
      duration: "18 min read",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80",
      difficulty: "Advanced",
      views: 743,
      rating: 4.6,
    },
    {
      id: "6",
      title: "Proper Fish Handling and Storage Techniques",
      description:
        "Maximize your catch value with proper handling, cleaning, and storage methods that maintain freshness and quality.",
      category: "Other Skills",
      author: {
        name: "Maya Krishnan",
        avatar:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
        experience: "Processing expert",
      },
      duration: "22 min read",
      image:
        "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=400&q=80",
      difficulty: "Beginner",
      views: 1389,
      rating: 4.7,
    },
    {
      id: "7",
      title: "Building and Maintaining Fish Traps",
      description:
        "Traditional fish trap construction techniques using local materials. Learn sustainable trapping methods from coastal communities.",
      category: "Net Repair",
      author: {
        name: "Gopal Reddy",
        avatar:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
        experience: "Traditional craftsman",
      },
      duration: "35 min read",
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80",
      difficulty: "Advanced",
      views: 567,
      rating: 4.5,
    },
    {
      id: "8",
      title: "GPS and Navigation Tools for Modern Fishing",
      description:
        "Master modern navigation technology to find fishing spots and ensure safe return to harbor. Includes smartphone apps and GPS devices.",
      category: "Safety at Sea",
      author: {
        name: "Tech Guru Amit",
        avatar:
          "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?auto=format&fit=crop&w=100&q=80",
        experience: "Technology instructor",
      },
      duration: "28 min read",
      image:
        "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=400&q=80",
      difficulty: "Intermediate",
      views: 934,
      rating: 4.6,
    },
  ];

  const categories = [
    { name: "All", icon: BookOpen },
    { name: "Net Repair", icon: Settings },
    { name: "Boat Maintenance", icon: Wrench },
    { name: "Sustainable Fishing", icon: Fish },
    { name: "Safety at Sea", icon: Shield },
    { name: "Other Skills", icon: Anchor },
  ];

  // Filter tutorials
  const filteredTutorials = tutorials.filter((tutorial) => {
    const matchesSearch =
      tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutorial.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutorial.author.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || tutorial.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredTutorial = tutorials.find((t) => t.isFeatured);
  const regularTutorials = filteredTutorials.filter((t) => !t.isFeatured);

  const handleViewTutorial = (tutorial: Tutorial) => {
    console.log("Viewing tutorial:", tutorial.title);
    // In a real app, this would navigate to tutorial detail page
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header Section */}
      <section className="relative bg-gradient-to-br from-ocean-blue via-blue-600 to-blue-700 text-white overflow-hidden">
        {/* Wave pattern background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC02LjYzIDUuMzctMTIgMTItMTJzMTIgNS4zNyAxMiAxMi01LjM3IDEyLTEyIDEyLTEyLTUuMzctMTItMTJ6bTAtMjBjMC02LjYzIDUuMzctMTIgMTItMTJzMTIgNS4zNyAxMiAxMi01LjM3IDEyLTEyIDEyLTEyLTUuMzctMTItMTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] repeat"></div>
        </div>

        <div className="relative container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Skill-Sharing Hub
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Learn, teach, and share knowledge within the fishing community.
            </p>

            <TutorialSubmissionTrigger>
              <Button
                size="lg"
                className="bg-white text-blue-800 border border-blue-200 hover:bg-blue-50 hover:text-blue-900 hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-bold rounded-lg shadow-lg"
              >
                <Plus className="h-5 w-5 mr-2" />
                Submit a Tutorial
              </Button>
            </TutorialSubmissionTrigger>
          </div>
        </div>

        {/* Wave bottom border */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search tutorials, authors, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-3 text-lg border-gray-300 focus:border-ocean-blue focus:ring-ocean-blue"
            />
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Button
                  key={category.name}
                  variant={
                    selectedCategory === category.name ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setSelectedCategory(category.name)}
                  className={`rounded-full px-6 py-2 flex items-center space-x-2 ${
                    selectedCategory === category.name
                      ? "text-white hover:bg-blue-700"
                      : "hover:bg-blue-50 hover:border-ocean-blue"
                  }`}
                  style={
                    selectedCategory === category.name
                      ? {
                          backgroundColor:
                            category.name === "All"
                              ? "rgba(35, 93, 229, 1)"
                              : category.name === "Net Repair"
                                ? "#225ce4"
                                : category.name === "Boat Maintenance"
                                  ? "#225ce5"
                                  : category.name === "Sustainable Fishing"
                                    ? "#235de5"
                                    : category.name === "Safety at Sea"
                                      ? "#225ce5"
                                      : category.name === "Other Skills"
                                        ? "#235de5"
                                        : "#225ce4",
                        }
                      : {}
                  }
                >
                  <IconComponent
                    className={`h-4 w-4 ${selectedCategory === category.name ? "text-white" : ""}`}
                  />
                  <span
                    className={
                      selectedCategory === category.name ? "text-white" : ""
                    }
                  >
                    {category.name}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center p-6 border-0 shadow-md">
            <CardContent className="pt-2">
              <BookOpen className="h-8 w-8 text-ocean-blue mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {tutorials.length}
              </div>
              <div className="text-sm text-gray-600">Tutorials Available</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6 border-0 shadow-md">
            <CardContent className="pt-2">
              <Users className="h-8 w-8 text-ocean-green mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">150+</div>
              <div className="text-sm text-gray-600">
                Community Contributors
              </div>
            </CardContent>
          </Card>
          <Card className="text-center p-6 border-0 shadow-md">
            <CardContent className="pt-2">
              <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">4.7</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6 border-0 shadow-md">
            <CardContent className="pt-2">
              <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">12k+</div>
              <div className="text-sm text-gray-600">Skills Learned</div>
            </CardContent>
          </Card>
        </div>

        {/* Featured Tutorial Section */}
        {featuredTutorial && selectedCategory === "All" && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Featured Tutorial
            </h2>
            <div className="max-w-4xl mx-auto">
              <TutorialCard
                tutorial={featuredTutorial}
                onViewTutorial={handleViewTutorial}
                variant="featured"
              />
            </div>
          </div>
        )}

        {/* Tutorial Grid */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {selectedCategory === "All"
                ? "All Tutorials"
                : `${selectedCategory} Tutorials`}
            </h2>
            <span className="text-gray-600">
              {filteredTutorials.length} tutorial
              {filteredTutorials.length !== 1 ? "s" : ""} found
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularTutorials.map((tutorial) => (
              <TutorialCard
                key={tutorial.id}
                tutorial={tutorial}
                onViewTutorial={handleViewTutorial}
              />
            ))}
          </div>

          {filteredTutorials.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No tutorials found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search terms or category filter.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Community Contribution Callout */}
        <div className="bg-white border border-blue-200 rounded-2xl p-8 md:p-12 text-center shadow-lg">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-100 rounded-full">
              <Lightbulb className="h-12 w-12 text-ocean-blue" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Got a skill to share?
          </h2>
          <p className="text-xl mb-8 text-gray-700 max-w-2xl mx-auto font-medium">
            Help fellow fishermen by posting your tutorial. Share your knowledge
            and build a stronger fishing community together.
          </p>
          <TutorialSubmissionTrigger>
            <Button
              size="lg"
              className="bg-ocean-blue text-white hover:bg-blue-800 hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-bold rounded-lg shadow-lg"
              style={{ backgroundColor: "rgba(21, 113, 221, 1)" }}
            >
              <Plus className="h-5 w-5 mr-2" />
              Share Your Skill
            </Button>
          </TutorialSubmissionTrigger>
        </div>
      </div>
    </div>
  );
}
