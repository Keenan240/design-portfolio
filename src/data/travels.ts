export interface TravelPin {
  id: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  story?: string;
}

export const travels: TravelPin[] = [
  {
    id: "toronto",
    city: "Toronto",
    country: "Canada",
    lat: 43.65,
    lng: -79.38,
    story: "Home base 🇨🇦",
  },
  {
    id: "vancouver",
    city: "Vancouver",
    country: "Canada",
    lat: 49.28,
    lng: -123.12,
    story: "lowkey the better part of Canada",
  },
  {
    id: "florida",
    city: "Florida",
    country: "USA",
    lat: 28.47,
    lng: -81.47,
    story: "Universal Studios 🌎🎢",
  },
  {
    id: "japan",
    city: "Tokyo",
    country: "Japan",
    lat: 35.68,
    lng: 139.69,
    story: "animeland",
  },
  {
    id: "south-korea",
    city: "Seoul",
    country: "South Korea",
    lat: 37.57,
    lng: 126.98,
    story: "Favuorite food",
  },
  {
    id: "china",
    city: "Beijing",
    country: "China",
    lat: 39.9,
    lng: 116.4,
    story: "The motherland",
  },
];

