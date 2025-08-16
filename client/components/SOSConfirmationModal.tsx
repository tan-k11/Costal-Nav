import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, MapPin, Clock, CheckCircle, Phone, Radio } from "lucide-react";
import { toast } from "sonner";

interface SOSConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SOSConfirmationModal({ isOpen, onClose }: SOSConfirmationModalProps) {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSendSOS = async () => {
    setIsSending(true);
    
    // Simulate API call to send SOS
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      toast.success("SOS Alert Sent Successfully");
      
      // Auto-close after showing success
      setTimeout(() => {
        setIsSent(false);
        onClose();
      }, 3000);
    }, 2000);
  };

  const handleCancel = () => {
    if (!isSending) {
      onClose();
    }
  };

  // Success state
  if (isSent) {
    return (
      <Dialog open={isOpen} onOpenChange={handleCancel}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">SOS Alert Sent!</h3>
            <p className="text-gray-600 mb-6">
              Your location has been transmitted to the nearest coast guard station. Help is on the way.
            </p>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2 text-green-800">
                <MapPin className="h-4 w-4" />
                <span className="text-sm font-medium">Location: 12°34'N 75°56'E</span>
              </div>
              <div className="flex items-center space-x-2 text-green-800 mt-2">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">Time Sent: {new Date().toLocaleTimeString()}</span>
              </div>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <p>• Stay calm and visible</p>
              <p>• Keep your communication device ready</p>
              <p>• Coast guard ETA: 15-20 minutes</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleCancel}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-red-600 flex items-center space-x-2">
            <AlertTriangle className="h-6 w-6" />
            <span>Confirm Emergency SOS</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <Alert className="border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              Are you sure you want to send an SOS alert? This will immediately notify the coast guard of your emergency.
            </AlertDescription>
          </Alert>

          {/* Location and Info */}
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Your Information:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span>Current Location: 12°34'N 75°56'E</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span>Time: {new Date().toLocaleTimeString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Will be sent to:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-blue-600" />
                  <span>Kochi Coast Guard Station</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Radio className="h-4 w-4 text-blue-600" />
                  <span>Marine Rescue Coordination Center</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              onClick={handleCancel}
              variant="outline"
              className="flex-1"
              disabled={isSending}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSendSOS}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              disabled={isSending}
            >
              {isSending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending SOS...
                </>
              ) : (
                <>
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Confirm SOS Alert
                </>
              )}
            </Button>
          </div>

          {/* Warning */}
          <p className="text-xs text-gray-500 text-center">
            Only use SOS for genuine emergencies. False alarms may result in rescue service charges.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
