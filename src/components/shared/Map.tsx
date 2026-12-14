'use client';
import dynamic from 'next/dynamic';

const MapView = dynamic(() => import('./MapView'), { ssr: false });

const Map = () => <MapView />;

export default Map;
