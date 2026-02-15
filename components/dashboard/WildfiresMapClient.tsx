"use client";

import { MapContainer, TileLayer, Popup, CircleMarker } from "react-leaflet";
import { LatLngExpression } from "leaflet";
import { Wildfire } from "@/types";
import { useMemo } from "react";

interface WildfiresMapClientProps {
  fires: Wildfire[];
}

export default function WildfiresMapClient({ fires }: WildfiresMapClientProps) {
  const center: LatLngExpression = [20, 0]; // Center of world map

  // Calculate marker colors based on confidence
  const getMarkerColor = (confidence: number | string): string => {
    const conf = typeof confidence === "number" ? confidence : 0;
    if (conf >= 90) return "#ef4444"; // red-500
    if (conf >= 80) return "#f97316"; // orange-500
    if (conf >= 70) return "#f59e0b"; // amber-500
    return "#eab308"; // yellow-500
  };

  const markers = useMemo(() => {
    return fires.map((fire) => {
      const conf = typeof fire.confidence === "number" ? fire.confidence : 0;
      const color = getMarkerColor(conf);

      return (
        <CircleMarker
          key={fire.id}
          center={[fire.latitude, fire.longitude]}
          radius={8}
          pathOptions={{
            fillColor: color,
            color: color,
            weight: 2,
            opacity: 0.8,
            fillOpacity: 0.6,
          }}
        >
          <Popup>
            <div className="p-2 min-w-[200px]">
              <h3 className="font-semibold mb-2 text-foreground">Wildfire Detected</h3>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="text-muted-foreground">Location:</span>{" "}
                  <span className="font-medium">
                    {fire.latitude.toFixed(4)}, {fire.longitude.toFixed(4)}
                  </span>
                </p>
                <p>
                  <span className="text-muted-foreground">Brightness:</span>{" "}
                  <span className="font-medium">{Math.round(fire.brightness)}K</span>
                </p>
                <p>
                  <span className="text-muted-foreground">Confidence:</span>{" "}
                  <span className="font-medium">{conf}%</span>
                </p>
                <p>
                  <span className="text-muted-foreground">FRP:</span>{" "}
                  <span className="font-medium">{fire.frp.toFixed(1)} MW</span>
                </p>
                <p>
                  <span className="text-muted-foreground">Satellite:</span>{" "}
                  <span className="font-medium">{fire.satellite}</span>
                </p>
                <p>
                  <span className="text-muted-foreground">Acquired:</span>{" "}
                  <span className="font-medium">
                    {fire.acquisitionDate} {fire.acquisitionTime}
                  </span>
                </p>
              </div>
            </div>
          </Popup>
        </CircleMarker>
      );
    });
  }, [fires]);

  return (
    <MapContainer
      center={center}
      zoom={2}
      style={{ height: "400px", width: "100%" }}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers}
    </MapContainer>
  );
}
