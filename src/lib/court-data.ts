
export type Court = {
  city: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
};

export const courtData: Court[] = [
  // Delhi
  { city: 'Delhi', name: 'Supreme Court of India', address: 'Tilak Marg, Mandi House, New Delhi', lat: 28.6205, lng: 77.2403 },
  { city: 'Delhi', name: 'High Court of Delhi', address: 'Sher Shah Rd, Justice S. K. Murthy Lane, New Delhi', lat: 28.6083, lng: 77.2386 },
  { city: 'Delhi', name: 'Patiala House Court Complex', address: 'India Gate Cir, Patiala House, New Delhi', lat: 28.6128, lng: 77.2289 },
  { city: 'Delhi', name: 'Tis Hazari Courts Complex', address: 'Tis Hazari, New Delhi', lat: 28.6665, lng: 77.2102 },
  { city: 'Delhi', name: 'Saket Court Complex', address: 'Saket, New Delhi', lat: 28.5282, lng: 77.2158 },

  // Mumbai
  { city: 'Mumbai', name: 'Bombay High Court', address: 'Dr Kane Rd, Fort, Mumbai', lat: 18.9401, lng: 72.8348 },
  { city: 'Mumbai', name: 'Mumbai City Civil and Sessions Court', address: 'Fort, Mumbai', lat: 18.935, lng: 72.834 },
  { city: 'Mumbai', name: 'Bandra Family Court', address: 'Kala Nagar, Bandra East, Mumbai', lat: 19.0628, lng: 72.8427 },
  { city: 'Mumbai', name: 'Dindoshi Sessions Court', address: 'Goregaon East, Mumbai', lat: 19.165, lng: 72.8624 },

  // Bangalore
  { city: 'Bangalore', name: 'High Court of Karnataka', address: 'Opp. Vidhana Soudha, Ambedkar Veedhi, Bengaluru', lat: 12.9791, lng: 77.5913 },
  { city: 'Bangalore', name: 'City Civil Court Complex', address: 'Kempegowda Rd, Gandhi Nagar, Bengaluru', lat: 12.9767, lng: 77.5755 },
  { city: 'Bangalore', name: 'Mayo Hall', address: 'MG Road, Bengaluru', lat: 12.9739, lng: 77.6101 },
  { city: 'Bangalore', name: 'National Green Tribunal, Southern Zone Bench', address: 'Vanavikas, 18th Cross, Malleshwaram, Bengaluru', lat: 13.0076, lng: 77.5714 },

  // Chennai
  { city: 'Chennai', name: 'Madras High Court', address: 'High Ct Rd, Parry\'s Corner, George Town, Chennai', lat: 13.0878, lng: 80.2847 },
  { city: 'Chennai', name: 'City Civil Court', address: 'NSC Bose Rd, Parry\'s Corner, George Town, Chennai', lat: 13.0883, lng: 80.2858 },
  { city: 'Chennai', name: 'Saidapet Court', address: 'Anna Salai, Saidapet, Chennai', lat: 13.0216, lng: 80.2223 },
  
  // Kolkata
  { city: 'Kolkata', name: 'Calcutta High Court', address: '3, Esplanade Row W, B.B.D. Bagh, Kolkata', lat: 22.5697, lng: 88.3510 },
  { city: 'Kolkata', name: 'City Sessions Court', address: '2&3, Bankshall St, B.B.D. Bagh, Kolkata', lat: 22.5733, lng: 88.3477 },
  { city: 'Kolkata', name: 'Alipore Court', address: 'Alipore, Kolkata', lat: 22.5225, lng: 88.3375 }
];

export const cities = [
    { name: 'Delhi', lat: 28.7041, lng: 77.1025 },
    { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
    { name: 'Bangalore', lat: 12.9716, lng: 77.5946 },
    { name: 'Chennai', lat: 13.0827, lng: 80.2707 },
    { name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
]
