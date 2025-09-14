import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, Lightbulb, Droplet, Wifi, DoorOpen } from "lucide-react";

const FloorDetails = () => {
  const { floorNumber } = useParams<{ floorNumber: string }>();

  // In a real app, you'd fetch data for this specific floor
  const floorData = {
    temperature: "23°C",
    humidity: "45%",
    lights: "8/15 active",
    waterLeak: "None detected",
    occupancy: "12 people",
    wifiStatus: "Online",
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Floor {floorNumber} Details</h2>
      <p className="text-muted-foreground">
        Detailed IoT data for floor {floorNumber}.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{floorData.temperature}</div>
            <p className="text-xs text-muted-foreground">Current ambient temperature</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lights Status</CardTitle>
            <Lightbulb className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{floorData.lights}</div>
            <p className="text-xs text-muted-foreground">Active lights on this floor</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Water Leak Detection</CardTitle>
            <Droplet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{floorData.waterLeak}</div>
            <p className="text-xs text-muted-foreground">Status of water sensors</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupancy</CardTitle>
            <DoorOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{floorData.occupancy}</div>
            <p className="text-xs text-muted-foreground">Estimated people on floor</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wi-Fi Status</CardTitle>
            <Wifi className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{floorData.wifiStatus}</div>
            <p className="text-xs text-muted-foreground">Network connectivity</p>
          </CardContent>
        </Card>
      </div>
      {/* More detailed charts or device lists could go here */}
    </div>
  );
};

export default FloorDetails;