import { Construction } from "lucide-react";
import { Button } from "./ui/button";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <Construction className="h-24 w-24 text-ocean-blue mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
          <p className="text-xl text-gray-600 mb-8">{description}</p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-blue-800 mb-4">
              This page is currently being developed. Continue prompting to fill in this page content!
            </p>
            <Button variant="outline" className="border-ocean-blue text-ocean-blue">
              Ask me to build this page
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
