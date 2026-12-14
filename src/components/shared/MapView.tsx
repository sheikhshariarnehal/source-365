'use client';
import 'leaflet/dist/leaflet.css';
import type { Icon } from 'leaflet';
import { useEffect, useState } from 'react';
import { Marker, Popup, TileLayer } from 'react-leaflet';
import { MapContainer } from 'react-leaflet/MapContainer';

const position: [number, number] = [23.8925413, 90.3296914];

const Map = () => {
  const [icon, setIcon] = useState<Icon | null>(null);
  useEffect(() => {
    import('leaflet').then((L) =>
      setIcon(
        L.icon({
          iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
          iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
          shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41],
        }),
      ),
    );
  }, []);
  if (!icon) {
    return null;
  }
  return (
    <MapContainer className="h-full w-full" center={position} zoom={17} scrollWheelZoom={false}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={position} icon={icon}>
        <Popup>SOURCE 365</Popup>
      </Marker>
    </MapContainer>
  );
};

export default Map;

