import { addDays, isBefore, startOfDay } from "date-fns";
import type { LocationOption } from "@/components/search/pickers";

export type Airport = { code: string; city: string; country: string; name: string };

export const airports: Airport[] = [
  { code: "MCT", city: "Muscat", country: "Oman", name: "Muscat International Airport" },
  { code: "DXB", city: "Dubai", country: "UAE", name: "Dubai International Airport" },
  { code: "AUH", city: "Abu Dhabi", country: "UAE", name: "Zayed International Airport" },
  { code: "DOH", city: "Doha", country: "Qatar", name: "Hamad International Airport" },
  { code: "BAH", city: "Bahrain", country: "Bahrain", name: "Bahrain International Airport" },
  { code: "KWI", city: "Kuwait City", country: "Kuwait", name: "Kuwait International Airport" },
  {
    code: "RUH",
    city: "Riyadh",
    country: "Saudi Arabia",
    name: "King Khalid International Airport",
  },
  {
    code: "JED",
    city: "Jeddah",
    country: "Saudi Arabia",
    name: "King Abdulaziz International Airport",
  },
  { code: "BLR", city: "Bangalore", country: "India", name: "Kempegowda International Airport" },
  { code: "BOM", city: "Mumbai", country: "India", name: "Chhatrapati Shivaji Maharaj Airport" },
  { code: "DEL", city: "Delhi", country: "India", name: "Indira Gandhi International Airport" },
  { code: "LHR", city: "London", country: "United Kingdom", name: "Heathrow Airport" },
  { code: "CDG", city: "Paris", country: "France", name: "Charles de Gaulle Airport" },
  { code: "SIN", city: "Singapore", country: "Singapore", name: "Singapore Changi Airport" },
  { code: "BKK", city: "Bangkok", country: "Thailand", name: "Suvarnabhumi Airport" },
];

export const airportByCode = (code: unknown) => airports.find((a) => a.code === code) ?? undefined;

export const airportOptions: LocationOption[] = airports.map((a) => ({
  id: a.code,
  title: `${a.city}, ${a.country}`,
  sub: a.name,
  badge: a.code,
}));

export type City = { id: string; label: string; country: string; hotels: number };

export const hotelCities: City[] = [
  { id: "dubai", label: "Dubai, United Arab Emirates", country: "UAE", hotels: 312 },
  { id: "abu-dhabi", label: "Abu Dhabi, United Arab Emirates", country: "UAE", hotels: 148 },
  { id: "muscat", label: "Muscat, Oman", country: "Oman", hotels: 96 },
  { id: "doha", label: "Doha, Qatar", country: "Qatar", hotels: 121 },
  { id: "riyadh", label: "Riyadh, Saudi Arabia", country: "Saudi Arabia", hotels: 134 },
  { id: "bangalore", label: "Bangalore, India", country: "India", hotels: 210 },
  { id: "mumbai", label: "Mumbai, India", country: "India", hotels: 265 },
  { id: "london", label: "London, United Kingdom", country: "UK", hotels: 480 },
  { id: "paris", label: "Paris, France", country: "France", hotels: 402 },
  { id: "singapore", label: "Singapore", country: "Singapore", hotels: 188 },
];

export const cityById = (id: unknown) => hotelCities.find((c) => c.id === id) ?? undefined;

export const cityOptions: LocationOption[] = hotelCities.map((c) => ({
  id: c.id,
  title: c.label,
  sub: `${c.hotels} corporate hotels`,
}));

/** The original sample dates (12–15 Nov 2026), moved forward if they are already past. */
export function defaultTripDates() {
  const today = startOfDay(new Date());
  const start = new Date(2026, 10, 12);
  if (!isBefore(start, today)) return { start, end: new Date(2026, 10, 15) };
  return { start: addDays(today, 7), end: addDays(today, 10) };
}
