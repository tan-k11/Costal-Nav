import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Upload, Plus, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface TutorialSubmission {
  title: string;
  description: string;
  category: string;
  authorName: string;
  duration: string;
  image: File | null;
}

interface TutorialSubmissionFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (tutorial: TutorialSubmission) => void;
}

export function TutorialSubmissionForm({ isOpen, onClose, onSubmit }: TutorialSubmissionFormProps) {
  const [formData, setFormData] = useState<TutorialSubmission>({
    title: "",
    description: "",
    category: "",
    authorName: "",
    duration: "",
    image: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    "Net Repair",
    "Boat Maintenance", 
    "Sustainable Fishing",
    "Safety at Sea",
    "Other Skills"
  ];

  const handleInputChange = (field: keyof TutorialSubmission, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, image: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.category || !formData.authorName) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      onSubmit(formData);
      setSubmitted(true);
      setIsSubmitting(false);
      toast.success("Tutorial submitted successfully!");
      
      // Reset form after delay
      setTimeout(() => {
        setFormData({
          title: "",
          description: "",
          category: "",
          authorName: "",
          duration: "",
          image: null,
        });
        setSubmitted(false);
        onClose();
      }, 2000);
    }, 1500);
  };

  if (submitted) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Tutorial Submitted!</h3>
            <p className="text-gray-600">
              Thank you for contributing to the fishing community. Your tutorial will be reviewed and published soon.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">Share Your Skill</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Tutorial Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-medium">
              Tutorial Title *
            </Label>
            <Input
              id="title"
              placeholder="e.g., How to Repair Torn Nets in Under 30 Minutes"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              className="border-gray-300 focus:border-ocean-blue focus:ring-ocean-blue"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Description *
            </Label>
            <Textarea
              id="description"
              placeholder="Provide a detailed description of what fishermen will learn from this tutorial..."
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              className="min-h-[120px] border-gray-300 focus:border-ocean-blue focus:ring-ocean-blue"
            />
          </div>

          {/* Category and Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                <SelectTrigger className="border-gray-300 focus:border-ocean-blue focus:ring-ocean-blue">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration" className="text-sm font-medium">
                Estimated Duration
              </Label>
              <Input
                id="duration"
                placeholder="e.g., 15 min read"
                value={formData.duration}
                onChange={(e) => handleInputChange("duration", e.target.value)}
                className="border-gray-300 focus:border-ocean-blue focus:ring-ocean-blue"
              />
            </div>
          </div>

          {/* Author Name */}
          <div className="space-y-2">
            <Label htmlFor="authorName" className="text-sm font-medium">
              Your Name *
            </Label>
            <Input
              id="authorName"
              placeholder="e.g., Anil Kumar"
              value={formData.authorName}
              onChange={(e) => handleInputChange("authorName", e.target.value)}
              className="border-gray-300 focus:border-ocean-blue focus:ring-ocean-blue"
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Tutorial Image</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-ocean-blue transition-colors">
              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">
                Upload an image to make your tutorial more engaging
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <Label
                htmlFor="image-upload"
                className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 cursor-pointer"
              >
                Choose File
              </Label>
              {formData.image && (
                <p className="text-sm text-green-600 mt-2">
                  ✓ {formData.image.name}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-ocean-blue hover:bg-blue-600 px-8"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Submit Tutorial
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Trigger component for easy use
export function TutorialSubmissionTrigger({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (tutorial: TutorialSubmission) => {
    console.log("Tutorial submitted:", tutorial);
    // In a real app, this would send to an API
  };

  return (
    <>
      <div onClick={() => setIsOpen(true)}>
        {children}
      </div>
      <TutorialSubmissionForm
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
      />
    </>
  );
}
