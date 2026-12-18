export interface CityPreset {
  id: string;
  name: string;
  area?: string;
  region: string;
  country: string;
  lat: number;
  lng: number;
  timeZone: string;
  elevationMeters: number; // Verified mean elevation above sea level (meters)
}

export const CITY_PRESETS: CityPreset[] = [
  { id: 'makkah', name: 'Makkah', region: 'Makkah Province', country: 'Saudi Arabia', lat: 21.4225, lng: 39.8262, timeZone: 'Asia/Riyadh', elevationMeters: 277 },
  { id: 'madinah', name: 'Madinah', region: 'Madinah Province', country: 'Saudi Arabia', lat: 24.4672, lng: 39.6111, timeZone: 'Asia/Riyadh', elevationMeters: 608 },
  { id: 'delhi', name: 'New Delhi', region: 'Delhi', country: 'India', lat: 28.6139, lng: 77.209, timeZone: 'Asia/Kolkata', elevationMeters: 216 },
  { id: 'moradabad', name: 'Moradabad', area: 'Zahid Nagar', region: 'Uttar Pradesh', country: 'India', lat: 28.8075, lng: 78.7744, timeZone: 'Asia/Kolkata', elevationMeters: 198 },
  { id: 'bareilly', name: 'Bareilly', region: 'Uttar Pradesh', country: 'India', lat: 28.367, lng: 79.4304, timeZone: 'Asia/Kolkata', elevationMeters: 166 },
  { id: 'mumbai', name: 'Mumbai', region: 'Maharashtra', country: 'India', lat: 19.076, lng: 72.8777, timeZone: 'Asia/Kolkata', elevationMeters: 14 },
  { id: 'hyderabad', name: 'Hyderabad', region: 'Telangana', country: 'India', lat: 17.385, lng: 78.4867, timeZone: 'Asia/Kolkata', elevationMeters: 505 },
  { id: 'lucknow', name: 'Lucknow', region: 'Uttar Pradesh', country: 'India', lat: 26.8467, lng: 80.9462, timeZone: 'Asia/Kolkata', elevationMeters: 123 },
  { id: 'ajmer', name: 'Ajmer', region: 'Rajasthan', country: 'India', lat: 26.4499, lng: 74.6399, timeZone: 'Asia/Kolkata', elevationMeters: 486 },
  { id: 'srinagar', name: 'Srinagar', region: 'Jammu & Kashmir', country: 'India', lat: 34.0837, lng: 74.7973, timeZone: 'Asia/Kolkata', elevationMeters: 1585 },
  { id: 'karachi', name: 'Karachi', region: 'Sindh', country: 'Pakistan', lat: 24.8607, lng: 67.0011, timeZone: 'Asia/Karachi', elevationMeters: 10 },
  { id: 'lahore', name: 'Lahore', region: 'Punjab', country: 'Pakistan', lat: 31.5204, lng: 74.3587, timeZone: 'Asia/Karachi', elevationMeters: 217 },
  { id: 'dhaka', name: 'Dhaka', region: 'Dhaka Division', country: 'Bangladesh', lat: 23.8103, lng: 90.4125, timeZone: 'Asia/Dhaka', elevationMeters: 4 },
  { id: 'riyadh', name: 'Riyadh', region: 'Riyadh Province', country: 'Saudi Arabia', lat: 24.7136, lng: 46.6753, timeZone: 'Asia/Riyadh', elevationMeters: 612 },
  { id: 'dubai', name: 'Dubai', region: 'Dubai', country: 'UAE', lat: 25.2048, lng: 55.2708, timeZone: 'Asia/Dubai', elevationMeters: 5 },
  { id: 'istanbul', name: 'Istanbul', region: 'Istanbul', country: 'Turkey', lat: 41.0082, lng: 28.9784, timeZone: 'Europe/Istanbul', elevationMeters: 40 },
  { id: 'cairo', name: 'Cairo', region: 'Cairo Governorate', country: 'Egypt', lat: 30.0444, lng: 31.2357, timeZone: 'Africa/Cairo', elevationMeters: 23 },
  { id: 'baghdad', name: 'Baghdad', region: 'Baghdad Governorate', country: 'Iraq', lat: 33.3152, lng: 44.3661, timeZone: 'Asia/Baghdad', elevationMeters: 34 },
  { id: 'london', name: 'London', region: 'England', country: 'UK', lat: 51.5072, lng: -0.1276, timeZone: 'Europe/London', elevationMeters: 11 },
  { id: 'new-york', name: 'New York', region: 'New York', country: 'USA', lat: 40.7128, lng: -74.006, timeZone: 'America/New_York', elevationMeters: 10 },
  { id: 'toronto', name: 'Toronto', region: 'Ontario', country: 'Canada', lat: 43.6532, lng: -79.3832, timeZone: 'America/Toronto', elevationMeters: 76 },
  { id: 'kuala-lumpur', name: 'Kuala Lumpur', region: 'Federal Territory', country: 'Malaysia', lat: 3.139, lng: 101.6869, timeZone: 'Asia/Kuala_Lumpur', elevationMeters: 22 },
  { id: 'jakarta', name: 'Jakarta', region: 'Jakarta', country: 'Indonesia', lat: -6.2088, lng: 106.8456, timeZone: 'Asia/Jakarta', elevationMeters: 8 },
  { id: 'tokyo', name: 'Tokyo', region: 'Tokyo', country: 'Japan', lat: 35.6762, lng: 139.6503, timeZone: 'Asia/Tokyo', elevationMeters: 40 },
];

export const QUICK_LOCATION_PRESET_IDS = [
  'moradabad',
  'bareilly',
  'delhi',
  'lucknow',
  'mumbai',
  'makkah',
  'madinah',
  'london',
];

export function findCityById(id: string): CityPreset {
  return CITY_PRESETS.find((city) => city.id === id) ?? CITY_PRESETS[2];
}
