import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, Star, Eye, BookOpen } from "lucide-react";

interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: string;
  author: {
    name: string;
    avatar: string;
    experience: string;
  };
  duration: string;
  image: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  views: number;
  rating: number;
  isFeatured?: boolean;
}

interface TutorialCardProps {
  tutorial: Tutorial;
  onViewTutorial: (tutorial: Tutorial) => void;
  variant?: "default" | "featured";
}

export function TutorialCard({
  tutorial,
  onViewTutorial,
  variant = "default",
}: TutorialCardProps) {
  const difficultyColors = {
    Beginner: "bg-green-100 text-green-800",
    Intermediate: "bg-yellow-100 text-yellow-800",
    Advanced: "bg-red-100 text-red-800",
  };

  if (variant === "featured") {
    return (
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-white">
        <div className="relative">
          {tutorial.isFeatured && (
            <div className="absolute top-4 left-4 z-10">
              <Badge className="bg-warning text-warning-foreground font-semibold">
                <Star className="h-3 w-3 mr-1 fill-current" />
                Editor's Pick
              </Badge>
            </div>
          )}
          <div className="relative overflow-hidden">
            <img
              src={tutorial.image}
              alt={tutorial.title}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>

        <CardContent className="p-6">
          <div className="flex items-center space-x-2 mb-3">
            <Badge variant="outline" className="text-xs font-medium">
              {tutorial.category}
            </Badge>
            <Badge
              className={`text-xs ${difficultyColors[tutorial.difficulty]}`}
            >
              {tutorial.difficulty}
            </Badge>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-ocean-blue transition-colors">
            {tutorial.title}
          </h3>

          <p className="text-gray-600 text-base leading-relaxed mb-4 line-clamp-3">
            {tutorial.description}
          </p>

          {/* Author and Stats */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Avatar className="w-12 h-12">
                <AvatarImage
                  src={tutorial.author.avatar}
                  alt={tutorial.author.name}
                />
                <AvatarFallback className="bg-ocean-blue text-white">
                  {tutorial.author.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-gray-900">
                  {tutorial.author.name}
                </p>
                <p className="text-sm text-gray-600">
                  {tutorial.author.experience}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center space-x-1 mb-1">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="font-medium text-gray-900">
                  {tutorial.rating}
                </span>
              </div>
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Eye className="h-3 w-3" />
                <span>{tutorial.views}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>{tutorial.duration}</span>
            </div>
            <Button
              onClick={() => onViewTutorial(tutorial)}
              className="bg-ocean-blue hover:bg-blue-600 px-6"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Learn Now
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-0 shadow-md hover:scale-[1.02]">
      <div className="relative overflow-hidden">
        <img
          src={tutorial.image}
          alt={tutorial.title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <Badge className={`text-xs ${difficultyColors[tutorial.difficulty]}`}>
            {tutorial.difficulty}
          </Badge>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
      </div>

      <CardContent className="p-4">
        {/* Category */}
        <Badge variant="outline" className="text-xs font-medium mb-2">
          {tutorial.category}
        </Badge>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-ocean-blue transition-colors line-clamp-2">
          {tutorial.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
          {tutorial.description}
        </p>

        {/* Author */}
        <div className="flex items-center space-x-2 mb-4">
          <Avatar className="w-8 h-8">
            <AvatarImage
              src={tutorial.author.avatar}
              alt={tutorial.author.name}
            />
            <AvatarFallback className="bg-ocean-blue text-white text-xs">
              {tutorial.author.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              By {tutorial.author.name}
            </p>
          </div>
        </div>

        {/* Stats and Duration */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3 text-xs text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{tutorial.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-3 w-3 text-yellow-500 fill-current" />
              <span>{tutorial.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye className="h-3 w-3" />
              <span>{tutorial.views}</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <Button
          onClick={() => onViewTutorial(tutorial)}
          className="w-full bg-ocean-blue hover:bg-blue-600"
          style={{ backgroundColor: "rgba(23, 121, 236, 1)" }}
          size="sm"
        >
          <BookOpen className="h-4 w-4 mr-2" />
          View Tutorial
        </Button>
      </CardContent>
    </Card>
  );
}

export type { Tutorial };
