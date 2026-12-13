// Sample data for demonstration. Replace with a real backend before actual use.
export interface Listing { id: number; fish: string; pricePerKg: number; kg: number; harbour: string; seller: string }
export interface Order { id: number; fish: string; kg: number; total: number; harbour: string }

export const LISTINGS: Listing[] = [
  { id: 1, fish: 'Seer fish (Vanjaram)', pricePerKg: 850, kg: 40, harbour: 'Thoothukudi', seller: 'Sample boat A' },
  { id: 2, fish: 'Sardine (Mathi)', pricePerKg: 180, kg: 200, harbour: 'Kanyakumari', seller: 'Sample boat B' },
  { id: 3, fish: 'Prawns (Eral)', pricePerKg: 520, kg: 65, harbour: 'Nagapattinam', seller: 'Sample boat C' },
  { id: 4, fish: 'Pomfret (Vavval)', pricePerKg: 700, kg: 30, harbour: 'Chennai', seller: 'Sample boat D' },
  { id: 5, fish: 'Mackerel (Ayala)', pricePerKg: 260, kg: 120, harbour: 'Rameswaram', seller: 'Sample boat E' },
  { id: 6, fish: 'Crab (Nandu)', pricePerKg: 450, kg: 25, harbour: 'Thoothukudi', seller: 'Sample boat F' },
];

export const ALERTS = [
  { level: 'High', area: 'Gulf of Mannar', text: 'Example: strong winds and rough sea. Fishermen advised not to venture out.' },
  { level: 'Medium', area: 'Coromandel coast', text: 'Example: heavy rain expected. Return to harbour before evening.' },
  { level: 'Low', area: 'Kanyakumari', text: 'Example: moderate swell. Normal fishing with caution.' },
];
