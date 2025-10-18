import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScanLine, CheckCircle2, XCircle, Camera, ArrowLeft } from 'lucide-react';

interface ScanResult {
  success: boolean;
  registrationId: string;
  eventName: string;
  userName: string;
  date: string;
}

export function QRScanner({ onBack }: { onBack: () => void }) {
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);

  const handleScan = () => {
    setScanning(true);
    // Simulate scanning
    setTimeout(() => {
      setScanResult({
        success: true,
        registrationId: 'REGABC123XYZ',
        eventName: 'Annual Music Concert 2025',
        userName: 'Alice Johnson',
        date: '2025-11-15',
      });
      setScanning(false);
    }, 2000);
  };

  const handleReset = () => {
    setScanResult(null);
    setScanning(false);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Button>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="w-6 h-6 text-primary" />
              QR Code Scanner
            </CardTitle>
            <CardDescription>
              Scan participant QR codes to verify event entry
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Scanner Area */}
            {!scanResult && (
              <div className="relative">
                <div className="aspect-square max-w-md mx-auto bg-muted/20 rounded-xl border-2 border-dashed border-border/50 flex items-center justify-center overflow-hidden">
                  {scanning ? (
                    <div className="relative w-full h-full">
                      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <ScanLine className="w-16 h-16 text-primary animate-pulse" />
                      </div>
                      <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan" />
                    </div>
                  ) : (
                    <div className="text-center p-8">
                      <ScanLine className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">
                        Position QR code within the frame
                      </p>
                      <Button
                        onClick={handleScan}
                        className="bg-gradient-to-r from-primary to-secondary"
                      >
                        Start Scanning
                      </Button>
                    </div>
                  )}
                </div>

                {/* Corner Markers */}
                {!scanning && (
                  <>
                    <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary" />
                    <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary" />
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary" />
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary" />
                  </>
                )}
              </div>
            )}

            {/* Scan Result */}
            {scanResult && (
              <div className="space-y-4">
                <div className={`
                  rounded-xl p-6 text-center
                  ${scanResult.success 
                    ? 'bg-green-500/10 border border-green-500/20' 
                    : 'bg-red-500/10 border border-red-500/20'
                  }
                `}>
                  {scanResult.success ? (
                    <>
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                      </div>
                      <h3 className="mb-2 text-green-500">Valid Registration</h3>
                      <p className="text-muted-foreground">Entry approved for event</p>
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                        <XCircle className="w-8 h-8 text-red-500" />
                      </div>
                      <h3 className="mb-2 text-red-500">Invalid Registration</h3>
                      <p className="text-muted-foreground">Entry denied</p>
                    </>
                  )}
                </div>

                {scanResult.success && (
                  <Card className="bg-muted/30">
                    <CardContent className="p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Registration ID</span>
                        <code className="text-sm">{scanResult.registrationId}</code>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Participant</span>
                        <span>{scanResult.userName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Event</span>
                        <span className="text-right line-clamp-1">{scanResult.eventName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date</span>
                        <span>{new Date(scanResult.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-border/50">
                        <span className="text-muted-foreground">Status</span>
                        <Badge className="bg-green-500">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="w-full"
                >
                  Scan Another QR Code
                </Button>
              </div>
            )}

            {/* Instructions */}
            {!scanResult && !scanning && (
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="mb-2">Instructions</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span>•</span>
                    <span>Hold the QR code steady within the scanner frame</span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span>Ensure good lighting for accurate scanning</span>
                  </li>
                  <li className="flex gap-2">
                    <span>•</span>
                    <span>Wait for automatic verification after scanning</span>
                  </li>
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <style>{`
        @keyframes scan {
          0%, 100% { transform: translateY(-100%); }
          50% { transform: translateY(100%); }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
