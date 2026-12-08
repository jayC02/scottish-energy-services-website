// Premises types on the fire risk page. `value` is what the quote form sends as the
// property type, so the tiles and the form's dropdown always agree.
export type FirePremises = { value: string; name: string; text: string; icon: string };

export const firePremises: FirePremises[] = [
  { value: 'Office or workplace', name: 'Offices and workplaces', text: 'Shared floors, escape routes and alarm testing.',
    icon: 'M4 21V5l8-2v18M12 7l8 2v12M7.5 8h1.5M7.5 12h1.5M7.5 16h1.5M15 12h1.5M15 16h1.5M2 21h20' },
  { value: 'Shop or retail unit', name: 'Shops and retail units', text: 'Stock and waste storage, and exits kept clear.',
    icon: 'M4 10v11h16V10M3.5 6 5 3h14l1.5 3v1.5a2.8 2.8 0 0 1-5.6 0 2.8 2.8 0 0 1-5.8 0 2.8 2.8 0 0 1-5.6 0ZM10 21v-6h4v6' },
  { value: 'HMO', name: 'HMOs', text: 'Detection, fire doors and a safe way out for every tenant.',
    icon: 'M3 11.5 12 4l9 7.5M5 10v11h14V10M9.5 21v-5h5v5M8 13h1.5M14.5 13H16' },
  { value: 'Hotel, guest house or B&B', name: 'Hotels, guest houses and B&Bs', text: 'Guests asleep in a building they don’t know.',
    icon: 'M3 19V6M3 15h18v4M21 15v-2.5A2.5 2.5 0 0 0 18.5 10H11v5M7 12.5a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z' },
  { value: 'Care home or sleeping accommodation', name: 'Care and sleeping accommodation', text: 'Residents who need help to get out.',
    icon: 'M12 20s-7-4.3-7-9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4C19 15.7 12 20 12 20Z' },
  { value: 'Pub, restaurant or licensed premises', name: 'Pubs, restaurants and licensed premises', text: 'Busy kitchens, crowds and late opening.',
    icon: 'M6 3v7a2.5 2.5 0 0 0 5 0V3M8.5 12.5V21M17 3c-2.2 2.2-2.2 7 0 9v9' },
  { value: 'Church or community hall', name: 'Churches and community halls', text: 'Large gatherings, often in older buildings.',
    icon: 'M12 2v4M10 4h4M5 21V11l7-5 7 5v10M10 21v-4.5a2 2 0 0 1 4 0V21M3 21h18' },
  { value: 'Mixed-use building', name: 'Mixed-use buildings', text: 'Shared areas, and who is responsible for each part.',
    icon: 'M3 21V11h7v10M10 21V3h10v18M2 21h20M13.5 7H16M13.5 11H16M13.5 15H16M6 15h1.5' }
];

export const premisesOptions = [...firePremises.map(item => item.value), 'Something else'];
