export type Station = {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  pricePerUnit: number;
  totalSlots: number;
  availableSlots: number;
  connectors: number;
  chargerTypes: string[];
  isAvailable: boolean;
  rating: number;
  totalRatings: number;
  operatingHours: string;
  amenities: string[];
  network: string;
  powerOutput: string;
  image: string;
  lastUpdated: string;
  charger: Charger[]
};

export type Charger = {
  id: string;
  name: string;
  type: 'AC' | 'DC';
  powerOutput: string;
  pricePerUnit: number;
  isAvailable: boolean;
  connectorType: string;
};