export interface KfcBranch {
  id: string;
  ar: string;
  en: string;
  addrAr: string;
  addrEn: string;
  hoursAr: string;
  hoursEn: string;
}

export interface KfcCity {
  ar: string;
  en: string;
  branches: KfcBranch[];
}

export const KFC_CITIES: KfcCity[] = [
  {
    ar: 'مدينة الكويت',
    en: 'Kuwait City',
    branches: [
      { id: 'kc-fahad', ar: 'فرع شارع فهد السالم', en: 'Fahad Al Salem St Branch', addrAr: 'شارع فهد السالم، مدينة الكويت', addrEn: 'Fahad Al Salem St, Kuwait City', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
      { id: 'kc-sharq', ar: 'فرع شرق - سوق شرق', en: 'Souq Sharq Branch', addrAr: 'مجمع سوق شرق، شرق', addrEn: 'Souq Sharq Mall, Sharq', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
  {
    ar: 'حولي',
    en: 'Hawally',
    branches: [
      { id: 'hw-salmiya', ar: 'فرع السالمية', en: 'Salmiya Branch', addrAr: 'شارع سالم المبارك، السالمية', addrEn: 'Salem Al Mubarak St, Salmiya', hoursAr: '١٠:٠٠ ص - ٢:٠٠ م', hoursEn: '10:00 - 02:00' },
      { id: 'hw-tunis', ar: 'فرع شارع تونس', en: 'Tunis St Branch', addrAr: 'شارع تونس، حولي', addrEn: 'Tunis St, Hawally', hoursAr: '١٠:٠٠ ص - ٢:٠٠ م', hoursEn: '10:00 - 02:00' },
      { id: 'hw-jabriya', ar: 'فرع الجابرية', en: 'Jabriya Branch', addrAr: 'قطعة 1، الجابرية', addrEn: 'Block 1, Jabriya', hoursAr: '١٠:٠٠ ص - ١:٠٠ م', hoursEn: '10:00 - 01:00' },
    ],
  },
  {
    ar: 'الفروانية',
    en: 'Farwaniya',
    branches: [
      { id: 'fw-avenues', ar: 'فرع الأفنيوز - الراي', en: 'The Avenues Branch', addrAr: 'مجمع الأفنيوز، الراي', addrEn: 'The Avenues Mall, Al Rai', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
      { id: 'fw-farwaniya', ar: 'فرع الفروانية', en: 'Farwaniya Branch', addrAr: 'شارع حبيب مناور، الفروانية', addrEn: 'Habib Munawer St, Farwaniya', hoursAr: '١٠:٠٠ ص - ١:٠٠ م', hoursEn: '10:00 - 01:00' },
    ],
  },
  {
    ar: 'الأحمدي',
    en: 'Ahmadi',
    branches: [
      { id: 'ah-fahaheel', ar: 'فرع الفحيحيل - المنار', en: 'Fahaheel Al Manar Branch', addrAr: 'مجمع المنار، الفحيحيل', addrEn: 'Al Manar Mall, Fahaheel', hoursAr: '١٠:٠٠ ص - ١:٠٠ م', hoursEn: '10:00 - 01:00' },
      { id: 'ah-mangaf', ar: 'فرع المنقف', en: 'Mangaf Branch', addrAr: 'قطعة 4، المنقف', addrEn: 'Block 4, Mangaf', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
  {
    ar: 'الجهراء',
    en: 'Jahra',
    branches: [
      { id: 'jh-airport', ar: 'فرع شارع المطار', en: 'Airport Rd Branch', addrAr: 'شارع المطار، الجهراء', addrEn: 'Airport Rd, Jahra', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
  {
    ar: 'مبارك الكبير',
    en: 'Mubarak Al-Kabeer',
    branches: [
      { id: 'mk-qurain', ar: 'فرع القرين', en: 'Qurain Branch', addrAr: 'مجمع القرين، القرين', addrEn: 'Qurain Mall, Qurain', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
];
