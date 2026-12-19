/**
 * Comprehensive structured frontend demo dataset for Zolo Tours & Travels.
 * All prices are stored internally in USD base units and formatted dynamically
 * using the active currency selector (INR / USD / EUR / GBP / AED / SGD).
 * Every simulated rate, availability count, and booking record is clearly marked as demo data.
 */

export const MOCK_FLIGHTS = [
  { id: 'fl-1', airline: 'AirZolo International', code: 'AZ-204', from: 'MAA', to: 'DXB', depart: '06:15', arrive: '09:00', duration: '4h 15m', stops: 'Non-stop', priceUSD: 245, fareType: 'Saver', baggage: '25 kg + 7 kg cabin', cabin: 'Economy' },
  { id: 'fl-2', airline: 'EmiraSky (Sample)', code: 'ES-513', from: 'MAA', to: 'CDG', depart: '09:40', arrive: '18:20', duration: '11h 10m', stops: '1 Stop (DXB)', priceUSD: 620, fareType: 'Flexi', baggage: '30 kg + 7 kg cabin', cabin: 'Economy' },
  { id: 'fl-3', airline: 'EuroWing (Sample)', code: 'EW-118', from: 'BOM', to: 'ZRH', depart: '02:10', arrive: '07:55', duration: '9h 15m', stops: 'Non-stop', priceUSD: 590, fareType: 'Regular', baggage: '30 kg + 8 kg cabin', cabin: 'Economy' },
  { id: 'fl-4', airline: 'NipponAir (Sample)', code: 'NA-802', from: 'DEL', to: 'HND', depart: '20:30', arrive: '07:45', duration: '7h 45m', stops: 'Non-stop', priceUSD: 540, fareType: 'Student', baggage: '40 kg + 7 kg cabin', cabin: 'Economy' },
  { id: 'fl-5', airline: 'SkyIndia (Sample)', code: 'SI-412', from: 'MAA', to: 'SXR', depart: '07:05', arrive: '12:40', duration: '5h 35m', stops: '1 Stop (DEL)', priceUSD: 145, fareType: 'Regular', baggage: '15 kg + 7 kg cabin', cabin: 'Economy' },
  { id: 'fl-6', airline: 'OceanLine (Sample)', code: 'OL-309', from: 'BLR', to: 'MLE', depart: '10:15', arrive: '11:45', duration: '2h 00m', stops: 'Non-stop', priceUSD: 280, fareType: 'Senior', baggage: '25 kg + 7 kg cabin', cabin: 'Economy' },
  { id: 'fl-7', airline: 'SingaJet (Sample)', code: 'SJ-527', from: 'MAA', to: 'SIN', depart: '23:10', arrive: '06:00', duration: '4h 20m', stops: 'Non-stop', priceUSD: 215, fareType: 'Regular', baggage: '25 kg + 7 kg cabin', cabin: 'Economy' },
  { id: 'fl-8', airline: 'AeroCrown (Sample)', code: 'AC-901', from: 'DEL', to: 'JFK', depart: '01:55', arrive: '07:40', duration: '15h 15m', stops: 'Non-stop', priceUSD: 1480, fareType: 'Business', baggage: '2 × 32 kg', cabin: 'Business' },
];

export const MOCK_HOTELS = [
  { id: 'ht-1', name: 'Velvet Seine Palace', city: 'Paris', type: 'Luxury', stars: 5, rating: 4.9, reviews: 412, priceUSD: 340, amenities: ['Breakfast', 'Spa', 'River View', 'Wi-Fi'], refundable: true, roomType: 'Deluxe Terrace King', image: './images/cards/paris.webp' },
  { id: 'ht-2', name: 'Aegean Rim Cave Suites', city: 'Santorini', type: 'Resort', stars: 5, rating: 4.9, reviews: 289, priceUSD: 410, amenities: ['Infinity Pool', 'Breakfast', 'Caldera View'], refundable: true, roomType: 'Plunge Pool Cave Suite', image: './images/cards/santorini.webp' },
  { id: 'ht-3', name: 'Burj Horizon Residences', city: 'Dubai', type: 'Luxury', stars: 5, rating: 4.8, reviews: 620, priceUSD: 295, amenities: ['Pool', 'Gym', 'Valet', 'Sky Lounge'], refundable: false, roomType: 'Downtown Skyline Suite', image: './images/cards/dubai.webp' },
  { id: 'ht-4', name: 'Atoll Glass Water Villa', city: 'Maldives', type: 'Villa', stars: 5, rating: 5.0, reviews: 184, priceUSD: 680, amenities: ['Overwater Deck', 'Half-Board', 'Reef Access'], refundable: true, roomType: 'Lagoon Pool Villa', image: './images/cards/maldives.webp' },
  { id: 'ht-5', name: 'Ubud Canopy Homestay', city: 'Bali', type: 'Homestay', stars: 4, rating: 4.8, reviews: 310, priceUSD: 118, amenities: ['Private Pool', 'Breakfast', 'Jungle View'], refundable: true, roomType: 'Garden Villa', image: './images/cards/bali.webp' },
  { id: 'ht-6', name: 'Ginza Lantern Tower', city: 'Tokyo', type: 'Boutique', stars: 4, rating: 4.8, reviews: 503, priceUSD: 235, amenities: ['Station Access', 'Onsen Bath', 'Wi-Fi'], refundable: true, roomType: 'Superior City Queen', image: './images/cards/tokyo.webp' },
  { id: 'ht-7', name: 'Dal Cedar Houseboat', city: 'Kashmir', type: 'Homestay', stars: 4, rating: 4.9, reviews: 196, priceUSD: 98, amenities: ['Lake View', 'Dinner Included', 'Shikara Ride'], refundable: true, roomType: 'Royal Cedar Suite', image: './images/cards/swiss-alps.webp' },
  { id: 'ht-8', name: 'Pink City Haveli', city: 'Jaipur', type: 'Boutique', stars: 4, rating: 4.7, reviews: 274, priceUSD: 86, amenities: ['Courtyard Pool', 'Heritage Dining', 'Parking'], refundable: false, roomType: 'Maharaja Heritage Room', image: './images/gallery/jaipur.webp' },
];

export const MOCK_TRAINS = [
  { id: 'tr-1', name: 'Vande Bharat Express (Sample)', number: '20607', from: 'Chennai (MAS)', to: 'Mysuru (MYS)', depart: '05:50', arrive: '12:20', duration: '6h 30m', classes: { CC: 18, EC: 34 }, status: 'Sample — Available' },
  { id: 'tr-2', name: 'Rajdhani Superfast (Sample)', number: '12951', from: 'Mumbai (MMCT)', to: 'New Delhi (NDLS)', depart: '17:00', arrive: '08:32', duration: '15h 32m', classes: { '3A': 28, '2A': 42, '1A': 68 }, status: 'Sample — RAC 4' },
  { id: 'tr-3', name: 'Glacier Express Panorama (Sample)', number: 'GX-902', from: 'Zermatt', to: 'St. Moritz', depart: '08:52', arrive: '16:37', duration: '7h 45m', classes: { '2nd': 168, '1st': 286 }, status: 'Sample — Available' },
  { id: 'tr-4', name: 'Tokaido Shinkansen Nozomi (Sample)', number: 'NZ-21', from: 'Tokyo', to: 'Kyoto', depart: '10:00', arrive: '12:11', duration: '2h 11m', classes: { Ordinary: 96, Green: 132 }, status: 'Sample — Available' },
];

export const MOCK_BUSES = [
  { id: 'bs-1', operator: 'Zolo Sleeper Coach (Sample)', type: 'AC Volvo Multi-Axle Sleeper', from: 'Chennai', to: 'Bengaluru', depart: '22:00', arrive: '05:15', duration: '7h 15m', rating: 4.8, priceUSD: 18, amenities: ['Wi-Fi', 'Charging', 'Blanket'], boarding: ['Koyambedu Hub', 'Guindy Metro', 'Sriperumbudur'], dropping: ['Electronic City', 'Madiwala', 'Majestic'], bookedSeats: ['1B', '2A', '3C', '4B'] },
  { id: 'bs-2', operator: 'Himalayan Cruiser (Sample)', type: 'AC Semi-Sleeper Executive', from: 'Delhi', to: 'Manali', depart: '19:30', arrive: '08:00', duration: '12h 30m', rating: 4.7, priceUSD: 24, amenities: ['Water', 'Recliner', 'USB'], boarding: ['Kashmere Gate', 'Majnu Ka Tilla'], dropping: ['Kullu Stop', 'Manali Mall Rd'], bookedSeats: ['1A', '2C', '5A'] },
  { id: 'bs-3', operator: 'Malabar Express Coaches (Sample)', type: 'AC Luxury Sleeper', from: 'Bengaluru', to: 'Munnar', depart: '21:15', arrive: '06:45', duration: '9h 30m', rating: 4.6, priceUSD: 22, amenities: ['Pillow', 'Charging', 'GPS'], boarding: ['Shantinagar', 'Silk Board'], dropping: ['Adimali', 'Munnar Town'], bookedSeats: ['2B', '4A', '6C'] },
];

export const MOCK_CABS = [
  { id: 'cb-1', category: 'Sedan (4 Pax)', model: 'Dzire / Etios / Similar', type: 'Airport / City / One-Way', priceUSD: 24, bags: '2 Bags', features: ['AC', 'Chauffeur', 'Flight Tracking'] },
  { id: 'cb-2', category: 'SUV (6 Pax)', model: 'Innova Crysta / Similar', type: 'Outstation / Round-Trip', priceUSD: 44, bags: '4 Bags', features: ['AC', 'Carrier', 'Hill Experienced'] },
  { id: 'cb-3', category: 'Luxury Executive (3 Pax)', model: 'Mercedes E-Class / Similar', type: 'VIP Transfer / Hourly', priceUSD: 118, bags: '3 Bags', features: ['Meet & Greet', 'Wi-Fi', 'Refreshments'] },
  { id: 'cb-4', category: 'Tempo Traveller (12 Pax)', model: 'Executive Urbania / Similar', type: 'Group / Family Tour', priceUSD: 82, bags: '10 Bags', features: ['Pushback Seats', 'AC', 'Tour Guide Ready'] },
];

export const MOCK_CRUISES = [
  { id: 'cr-1', name: 'Marina Bay & Penang Voyager', line: 'OceanStar (Sample)', port: 'Singapore', duration: '4 Days / 3 Nights', cabins: { Interior: 380, Oceanview: 520, Balcony: 690, Suite: 1120 }, itinerary: 'Singapore → Penang → At Sea → Singapore', activities: ['Deck Shows', 'Fine Dining', 'Kids Club', 'Spa'], image: './images/gallery/singapore.webp' },
  { id: 'cr-2', name: 'Aegean Caldera Discovery', line: 'MedSails (Sample)', port: 'Athens (Piraeus)', duration: '5 Days / 4 Nights', cabins: { Interior: 620, Oceanview: 790, Balcony: 1050, Suite: 1640 }, itinerary: 'Athens → Mykonos → Santorini → Crete → Athens', activities: ['Sunset Deck', 'Live Music', 'Shore Excursions'], image: './images/cards/santorini.webp' },
  { id: 'cr-3', name: 'Arabian Gulf Luxury Sailing', line: 'DuneSea (Sample)', port: 'Dubai', duration: '6 Days / 5 Nights', cabins: { Interior: 540, Oceanview: 690, Balcony: 920, Suite: 1490 }, itinerary: 'Dubai → Abu Dhabi → Sir Bani Yas → Muscat → Dubai', activities: ['Infinity Pool', 'Observatory Lounge', 'Gala Night'], image: './images/cards/dubai.webp' },
];

export const MOCK_ACTIVITIES = [
  { id: 'ac-1', title: 'After-Hours Louvre Guided Walk', city: 'Paris', type: 'Museum', duration: '3 Hours', priceUSD: 95, rating: 4.9, image: './images/cards/paris.webp' },
  { id: 'ac-2', title: 'Caldera Sunset Catamaran & BBQ', city: 'Santorini', type: 'Water Sports', duration: '5 Hours', priceUSD: 145, rating: 4.9, image: './images/cards/santorini.webp' },
  { id: 'ac-3', title: 'Red Dune Desert Safari & Dinner', city: 'Dubai', type: 'Adventure', duration: '6 Hours', priceUSD: 72, rating: 4.8, image: './images/cards/dubai.webp' },
  { id: 'ac-4', title: 'Coral Reef Snorkel & Dolphin Cruise', city: 'Maldives', type: 'Water Sports', duration: '4 Hours', priceUSD: 110, rating: 5.0, image: './images/cards/maldives.webp' },
  { id: 'ac-5', title: 'Mount Batur Dawn Jeep Experience', city: 'Bali', type: 'Adventure', duration: '5 Hours', priceUSD: 58, rating: 4.8, image: './images/cards/bali.webp' },
  { id: 'ac-6', title: 'Shinjuku Food & Lantern Alley Tour', city: 'Tokyo', type: 'Cultural', duration: '3 Hours', priceUSD: 84, rating: 4.9, image: './images/cards/tokyo.webp' },
  { id: 'ac-7', title: 'Blue Mountains Scenic Day Trip', city: 'Sydney', type: 'Sightseeing', duration: '9 Hours', priceUSD: 115, rating: 4.8, image: './images/cards/sydney.webp' },
  { id: 'ac-8', title: 'Midtown Summit Deck & Brooklyn Walk', city: 'New York', type: 'City Tour', duration: '4 Hours', priceUSD: 79, rating: 4.9, image: './images/cards/new-york.webp' },
];

export const VISA_COUNTRIES = [
  { country: 'Thailand', category: 'Tourist / e-Visa (Sample)', processing: '3–7 working days (verify)', feeNote: 'Check current embassy fee', docs: ['Valid passport (6+ months)', 'Return flight itinerary', 'Confirmed stay details', 'Recent photograph'], note: 'Entry rules change periodically — verify officially before travel.' },
  { country: 'UAE / Dubai', category: 'Tourist e-Visa', processing: '3–5 working days (sample)', feeNote: 'Indicative upon enquiry', docs: ['Passport copy (front/back)', 'Passport-size photo', 'Confirmed flight & hotel details'], note: 'Verify current sponsorship rules prior to departure.' },
  { country: 'Singapore', category: 'e-Visa / Entry Pass', processing: '4–6 working days (sample)', feeNote: 'Indicative upon enquiry', docs: ['Passport bio page', 'Digital white-background photo', 'Cover letter & itinerary', 'Financial summary'], note: 'SG Arrival Card rules must be checked close to travel.' },
  { country: 'Maldives', category: 'Tourist Entry / IMUGA', processing: 'On arrival / online declaration', feeNote: 'Confirm current govt levies', docs: ['Valid passport', 'Confirmed resort voucher', 'Return ticket', 'Travel declaration form'], note: 'Always confirm current health & declaration rules.' },
  { country: 'Indonesia / Bali', category: 'VoA / e-VOA', processing: 'Online prior or arrival', feeNote: 'Check current govt levy', docs: ['Passport (6+ months)', 'Return flight', 'Hotel booking'], note: 'Verify Bali tourist levy updates before flying.' },
  { country: 'Sri Lanka', category: 'ETA / e-Visa', processing: '2–5 working days (sample)', feeNote: 'Verify official portal fee', docs: ['Valid passport', 'Travel dates & accommodation', 'Return ticket'], note: 'Check official ETA portal notices for updates.' },
  { country: 'Malaysia', category: 'Tourist / MDAC', processing: 'Verify current visa exemption', feeNote: 'Check official fee', docs: ['Passport', 'Return flight', 'MDAC arrival card'], note: 'Visa-free policies are subject to official revision.' },
  { country: 'Japan', category: 'Sticker / e-Visa', processing: '7–14 working days (sample)', feeNote: 'Embassy / VFS schedule', docs: ['Original passport', 'Photo', 'Day-wise itinerary', 'Bank statements & employment proof'], note: 'Submit early during cherry-blossom & autumn peaks.' },
  { country: 'United Kingdom', category: 'Standard Visitor Visa', processing: '15–21 working days (sample)', feeNote: 'UKVI official fee', docs: ['Valid passport', 'Biometrics appointment', 'Financial & employment docs', 'Travel plan'], note: 'Timelines depend on UKVI appointment slots.' },
  { country: 'Schengen Region', category: 'Short-Stay Type C', processing: '15–30 working days (sample)', feeNote: 'Consulate / VFS schedule', docs: ['Passport', 'Travel insurance', 'Flight & hotel plan', 'Financial proofs', 'Biometrics'], note: 'Apply to the country of main stay well in advance.' },
  { country: 'Nepal', category: 'Regional Entry', processing: 'Verify ID requirements', feeNote: 'Varies by nationality', docs: ['Valid Passport / accepted ID for eligible citizens', 'Hotel details'], note: 'Check airline documentation rules before departure.' },
  { country: 'Bhutan', category: 'Tourist Permit / SDF', processing: '5–10 working days (sample)', feeNote: 'Official SDF applies', docs: ['Valid passport', 'Tour confirmation', 'Travel insurance'], note: 'Sustainable Development Fee rules should be confirmed officially.' },
];

export const FOREX_RATES_INR = [
  { code: 'USD', name: 'US Dollar', buy: 83.2, sell: 84.45 },
  { code: 'EUR', name: 'Euro', buy: 90.1, sell: 91.85 },
  { code: 'GBP', name: 'British Pound', buy: 105.4, sell: 107.6 },
  { code: 'AED', name: 'UAE Dirham', buy: 22.55, sell: 23.15 },
  { code: 'SGD', name: 'Singapore Dollar', buy: 61.8, sell: 63.1 },
  { code: 'THB', name: 'Thai Baht', buy: 2.28, sell: 2.48 },
  { code: 'MYR', name: 'Malaysian Ringgit', buy: 17.6, sell: 18.6 },
  { code: 'JPY', name: 'Japanese Yen (100)', buy: 54.2, sell: 56.1 },
  { code: 'AUD', name: 'Australian Dollar', buy: 54.8, sell: 56.4 },
  { code: 'CHF', name: 'Swiss Franc', buy: 94.1, sell: 96.3 },
  { code: 'IDR', name: 'Indonesian Rupiah (1000)', buy: 5.1, sell: 5.65 },
  { code: 'LKR', name: 'Sri Lankan Rupee', buy: 0.27, sell: 0.31 },
];

export const ALL_SERVICES_CATALOGUE = [
  { id: 'sv-flight', idx: '01', name: 'Flight Booking Assistance', cat: 'Air Mobility', desc: 'Domestic, international, multi-city, student & group airfare enquiries.', action: 'book:flights' },
  { id: 'sv-hotel', idx: '02', name: 'Hotel Booking', cat: 'Stays', desc: '5-star city hotels, cliffside resorts, boutique properties & business stays.', action: 'book:hotels' },
  { id: 'sv-villa', idx: '03', name: 'Villas & Homestays', cat: 'Private Stays', desc: 'Pool villas in Bali & Goa, houseboats in Kashmir & Kerala retreats.', action: 'book:villas' },
  { id: 'sv-train', idx: '04', name: 'Train Ticket Assistance', cat: 'Rail', desc: 'Domestic expresses, scenic European rails & Japanese bullet trains.', action: 'book:trains' },
  { id: 'sv-bus', idx: '05', name: 'Bus Ticket Assistance', cat: 'Road', desc: 'AC sleeper & luxury intercity coaches with interactive seat selection.', action: 'book:buses' },
  { id: 'sv-cab', idx: '06', name: 'Cab & Vehicle Rental', cat: 'Transfers', desc: 'One-way, round-trip, outstation SUVs, sedans & tempo travellers.', action: 'book:cabs' },
  { id: 'sv-airport', idx: '07', name: 'Airport Transfers', cat: 'Transfers', desc: 'Meet-and-greet terminal pickups synchronized to your flight arrival.', action: 'modal:transfers' },
  { id: 'sv-cruise', idx: '08', name: 'Cruise Booking Assistance', cat: 'Ocean', desc: 'Regional, Mediterranean & Gulf cruise cabin enquiries with excursions.', action: 'book:cruises' },
  { id: 'sv-visa', idx: '09', name: 'Visa Assistance', cat: 'Documents', desc: '12+ country checklist guides, consultation & filing support.', action: 'route:/visa' },
  { id: 'sv-passport', idx: '10', name: 'Passport Assistance', cat: 'Documents', desc: 'Renewal reminders, appointment guidance & fresh application checklist.', action: 'modal:visa' },
  { id: 'sv-forex', idx: '11', name: 'Foreign Currency Exchange', cat: 'Forex', desc: 'Indicative INR conversion calculator & currency note enquiries.', action: 'route:/forex' },
  { id: 'sv-forexcard', idx: '12', name: 'Forex Card Assistance', cat: 'Forex', desc: 'Multi-currency travel card guidance for international trips.', action: 'route:/forex' },
  { id: 'sv-insurance', idx: '13', name: 'Travel Insurance', cat: 'Protection', desc: 'General guidance on medical, delay & baggage protection plans.', action: 'modal:insurance' },
  { id: 'sv-esim', idx: '14', name: 'Travel SIM / eSIM Assistance', cat: 'Connectivity', desc: 'Country data eSIM planning so you land connected.', action: 'modal:forex-esim' },
  { id: 'sv-sight', idx: '15', name: 'Guided Sightseeing', cat: 'Experiences', desc: 'Licensed local guides across heritage cities and landmarks.', action: 'book:activities' },
  { id: 'sv-tours', idx: '16', name: 'Tours & Activities', cat: 'Experiences', desc: 'Museums, water sports, desert safaris & day excursions.', action: 'book:activities' },
  { id: 'sv-group', idx: '17', name: 'Group Travel', cat: 'Groups', desc: 'Curated domestic & international fixed-departure sample batches.', action: 'route:/group-tours' },
  { id: 'sv-corp', idx: '18', name: 'Corporate Travel & MICE', cat: 'Business', desc: 'Offsites, conferences, incentive tours & executive travel desks.', action: 'route:/packages/corporate' },
  { id: 'sv-edu', idx: '19', name: 'Educational Travel', cat: 'Campus', desc: 'Structured school & college excursions with safety-first pacing.', action: 'route:/packages/educational' },
  { id: 'sv-wedding', idx: '20', name: 'Destination Wedding Travel', cat: 'Celebrations', desc: 'Guest hotel blocks, airport fleets & celebration itineraries.', action: 'route:/packages/wedding' },
  { id: 'sv-honey', idx: '21', name: 'Honeymoon Arrangements', cat: 'Romance', desc: 'Secluded overwater villas, cliffside dinners & couple upgrades.', action: 'route:/packages/honeymoon' },
  { id: 'sv-custom', idx: '22', name: 'Customized Holidays', cat: 'Bespoke', desc: 'Interactive 8-step custom trip planner for multi-city routes.', action: 'route:/enquiry' },
];

export const SEED_OFFERS = [
  { id: 'of-1', code: 'ZOLO3D10', title: 'Early Orbital Explorer', desc: 'Sample 10% off eligible international holiday package enquiries.', discountType: 'percent', discountValue: 10, discountLabel: '10% OFF (Sample)', category: 'International', validUntil: '2027-06-30', active: true, terms: 'Applicable on sample demo booking total. One coupon per enquiry.' },
  { id: 'of-2', code: 'HONEYMOON150', title: 'Romantic Horizon Credit', desc: 'Indicative $150 savings on curated honeymoon villa bookings.', discountType: 'fixed', discountValue: 150, discountLabel: '$150 OFF (Sample)', category: 'Honeymoon', validUntil: '2027-09-30', active: true, terms: 'Valid on sample totals over $1,000.' },
  { id: 'of-3', code: 'INDIAROAM', title: 'Domestic India Discovery', desc: 'Sample $60 credit on Kashmir, Kerala, Jaipur, Ladakh & Goa trips.', discountType: 'fixed', discountValue: 60, discountLabel: '$60 OFF (Sample)', category: 'Domestic', validUntil: '2027-12-31', active: true, terms: 'Illustrative demo promotion only.' },
  { id: 'of-4', code: 'GROUPFIVE', title: 'Group Departure Perk', desc: 'Sample 8% savings on group circuits and family batches.', discountType: 'percent', discountValue: 8, discountLabel: '8% OFF (Sample)', category: 'Group', validUntil: '2027-08-31', active: true, terms: 'Illustrative promotion for demo bookings.' },
];

export const SEED_BLOGS = [
  { slug: 'swiss-alps-timing-guide', title: 'Timing the Swiss Alps: Winter Powder vs. Summer Ridgelines', category: 'Seasonal Guide', author: 'Zolo Editorial (Sample)', date: '2026-11-18', readTime: '4 min read', image: './images/hero/swiss-alps.webp', excerpt: 'Compare panoramic Glacier Express rides in snow against lush June–September ridge walks around Zermatt.', body: 'Choosing between winter and summer in the Swiss Alps shapes every memory. Between December and March, Zermatt and Grindelwald glow with powder snow, outdoor steaming pools, and crisp starlit evenings. From June through September, glacial lakes thaw into vivid turquoise and alpine meadows open for effortless panoramic rail and cableway exploration.\n\nPair your rail leg with unhurried overnight stays in car-free villages so mornings remain calm before day-trippers arrive.' },
  { slug: 'maldives-vs-santorini-honeymoon', title: 'Maldives vs. Santorini: Picking Your First Island Escape', category: 'Honeymoon', author: 'Zolo Editorial (Sample)', date: '2026-11-04', readTime: '5 min read', image: './images/hero/santorini.webp', excerpt: 'Weigh quiet overwater lagoon seclusion against dramatic Cycladic cliff sunsets and volcanic wine tastings.', body: 'If your dream honeymoon centers on barefoot quiet, mirror-calm coral lagoons, and waking above turquoise water, the Maldives delivers unmatched privacy. Choose Santorini when you love wandering cobblestone lanes, tasting crisp Assyrtiko wines, sailing past volcanic beaches, and watching amber candlelight wash over Oia’s cliffside domes.\n\nMany couples also combine city energy (Paris or Dubai) for 3 nights before settling into island serenity.' },
  { slug: 'tokyo-48-hours-after-dark', title: '48 Hours After Dark in Tokyo: Laneways to Sky Decks', category: 'City Guides', author: 'Zolo Editorial (Sample)', date: '2026-10-22', readTime: '6 min read', image: './images/hero/tokyo.webp', excerpt: 'Navigate illuminated Shinjuku towers, hidden listening bars, and peaceful cedar shrine mornings with ease.', body: 'Tokyo shines brightest during blue hour and after dark. Begin on an elevated observation deck as neon canyons blink awake toward Mount Fuji. Step down into intimate side alleys for counter omakase or steaming ramen, then start the next morning inside the tranquil cedar hush of Meiji Shrine before exploring Ginza and Omotesando design icons.' },
  { slug: 'slow-india-royal-backwaters', title: 'Designing a Slow Royal & Backwater Circuit Across India', category: 'Domestic India', author: 'Zolo Editorial (Sample)', date: '2026-10-08', readTime: '4 min read', image: './images/gallery/jaipur.webp', excerpt: 'Link Jaipur’s sandstone forts with Kerala’s emerald canals and Andaman coastlines without rushing.', body: 'India rewards unhurried pacing. Pairing two nights in a restored Rajasthan haveli with lush tea plantations in Munnar and a private Alleppey houseboat night highlights extraordinary architectural and landscape contrast within a single domestic itinerary.' },
];

export const SEED_BOOKINGS = [
  { ref: 'ZOLO-DEMO-4012', serviceType: 'Holiday Package', title: 'Paris Velvet Skyline Escape', destination: 'Paris', route: 'MAA → CDG', travelerName: 'Aarav Menon (Sample)', email: 'sample.guest@example.com', phone: 'Configurable', departDate: '2027-04-12', returnDate: '2027-04-17', passengers: 2, partySummary: '2 Adults · 1 Room', baseAmount: 4980, taxes: 249, discount: 0, totalAmount: 5229, status: 'Confirmed (Demo)', paymentStatus: 'Demo Paid', supplierStatus: 'Simulated Hold', timeline: [{ label: 'Enquiry Created', date: '2026-12-02' }, { label: 'Confirmed (Demo)', date: '2026-12-03' }] },
  { ref: 'ZOLO-DEMO-4088', serviceType: 'Hotel Stay', title: 'Aegean Rim Cave Suites', destination: 'Santorini', route: 'JTR · Oia Cliff', travelerName: 'Maya Rao (Sample)', email: 'maya.sample@example.com', phone: 'Configurable', departDate: '2027-05-20', returnDate: '2027-05-24', passengers: 2, partySummary: '2 Adults · 1 Suite', baseAmount: 1640, taxes: 164, discount: 150, totalAmount: 1654, status: 'Pending', paymentStatus: 'Demo Pending', supplierStatus: 'Awaiting Desk', timeline: [{ label: 'Enquiry Created', date: '2026-12-10' }] },
  { ref: 'ZOLO-DEMO-3821', serviceType: 'Flight', title: 'AirZolo International AZ-204', destination: 'Dubai', route: 'MAA → DXB', travelerName: 'Karan Shah (Sample)', email: 'karan.sample@example.com', phone: 'Configurable', departDate: '2026-09-14', returnDate: '2026-09-18', passengers: 1, partySummary: '1 Adult · Economy', baseAmount: 245, taxes: 36, discount: 0, totalAmount: 281, status: 'Completed', paymentStatus: 'Demo Paid', supplierStatus: 'Simulated Issued', timeline: [{ label: 'Confirmed (Demo)', date: '2026-08-12' }, { label: 'Completed', date: '2026-09-18' }] },
  { ref: 'ZOLO-DEMO-4105', serviceType: 'Holiday Package', title: 'Maldives Overwater Sanctuary', destination: 'Maldives', route: 'BLR → MLE', travelerName: 'Elena R. (Sample)', email: 'elena.sample@example.com', phone: 'Configurable', departDate: '2027-02-08', returnDate: '2027-02-13', passengers: 2, partySummary: '2 Adults · Overwater Villa', baseAmount: 7780, taxes: 389, discount: 0, totalAmount: 8169, status: 'Recovery Required', paymentStatus: 'Demo Review', supplierStatus: 'Simulated Check', timeline: [{ label: 'Enquiry Created', date: '2026-12-14' }, { label: 'Recovery Required', date: '2026-12-15' }] },
];

export const SEED_ENQUIRIES = [
  { id: 'ENQ-901', name: 'Priya N. (Sample)', email: 'priya.sample@example.com', destination: 'Kashmir', date: '2027-03-18', passengers: 4, budget: '$3,000', assignedAgent: 'Unassigned', status: 'New', notes: ['Requested Dal Lake houseboat + Gulmarg gondola guidance.'] },
  { id: 'ENQ-902', name: 'Rohan D. (Sample)', email: 'rohan.sample@example.com', destination: 'Tokyo', date: '2027-04-04', passengers: 2, budget: '$6,500', assignedAgent: 'Agent Demo 1', status: 'In Progress', notes: ['Interested in cherry blossom timing and Kyoto rail add-on.'] },
  { id: 'ENQ-903', name: 'Corporate Team Alpha', email: 'corp.sample@example.com', destination: 'Dubai', date: '2027-01-25', passengers: 28, budget: '$42,000', assignedAgent: 'MICE Desk', status: 'Quoted', notes: ['Needs conference hall + desert gala dinner quote.'] },
];

export const SEED_USERS = [
  { id: 'u-1', name: 'Aarav Menon', email: 'aarav.sample@example.com', role: 'Customer', status: 'Active', bookings: 2 },
  { id: 'u-2', name: 'Partner Horizon Travels', email: 'partner@example.com', role: 'B2B Agent', status: 'Active', bookings: 14 },
  { id: 'u-3', name: 'Zolo Operations Demo', email: 'admin@example.com', role: 'Admin', status: 'Active', bookings: 0 },
  { id: 'u-4', name: 'Vikram S. (Sample)', email: 'vikram.sample@example.com', role: 'Customer', status: 'Suspended', bookings: 1 },
];

export const SEED_SUBAGENTS = [
  { id: 'sa-1', agency: 'Coastal Wing Tours (Demo)', contact: 'Neha Verma', email: 'neha.sub@example.com', phone: 'Configurable', status: 'Active', bookings: 9 },
  { id: 'sa-2', agency: 'Summit Path Travels (Demo)', contact: 'Arjun Iyer', email: 'arjun.sub@example.com', phone: 'Configurable', status: 'Active', bookings: 6 },
  { id: 'sa-3', agency: 'Deccan Voyages (Demo)', contact: 'Samira K.', email: 'samira.sub@example.com', phone: 'Configurable', status: 'Inactive', bookings: 2 },
];

export const SEED_MARKUP_RULES = [
  { id: 'mk-1', category: 'Domestic', type: 'percent', value: 6, enabled: true },
  { id: 'mk-2', category: 'International', type: 'percent', value: 8, enabled: true },
  { id: 'mk-3', category: 'Honeymoon', type: 'fixed', value: 120, enabled: true },
  { id: 'mk-4', category: 'Flights', type: 'fixed', value: 25, enabled: true },
  { id: 'mk-5', category: 'Hotels', type: 'percent', value: 10, enabled: true },
  { id: 'mk-6', category: 'Cruise', type: 'percent', value: 7, enabled: true },
  { id: 'mk-7', category: 'Visa', type: 'fixed', value: 15, enabled: true },
];

export const LEGAL_PAGES = {
  '/privacy-policy': {
    title: 'Privacy Policy (Template Notice)',
    summary: 'Sample structure requiring review and approval by Zolo’s legal counsel before production launch.',
    sections: [
      { h: 'Information Collected', p: 'This demo frontend stores preferences, wishlists, and simulated enquiries locally in your browser via localStorage. No external server transmits your entries.' },
      { h: 'Production Requirements', p: 'Before launch, specify actual data controllers, retention windows, cookie disclosures, GDPR/DPDP compliance details, and contact channels.' },
    ],
  },
  '/terms': {
    title: 'Terms & Conditions (Template Notice)',
    summary: 'Placeholder terms presented for layout completeness. Legal approval is required prior to commercial use.',
    sections: [
      { h: 'Indicative Pricing & Enquiries', p: 'All fares, package rates, and itinerary durations shown in this demonstration are illustrative samples and do not form a binding contract.' },
      { h: 'Supplier Terms', p: 'Final bookings will be governed by airline, hotel, cruise, and tour operator terms issued at the time of verified confirmation.' },
    ],
  },
  '/cancellation-policy': {
    title: 'Cancellation & Refund Policy (Template Notice)',
    summary: 'Sample placeholder policy. Confirm actual business refund tiers and airline/hotel penalties before going live.',
    sections: [
      { h: 'Requesting Changes', p: 'Customers may preview cancellation requests inside the My Bookings dashboard. Actual refund eligibility depends on live supplier rules.' },
      { h: 'Non-Refundable Options', p: 'Discounted promotional hotel rooms, flights, and seasonal departures may carry strict change or cancellation charges.' },
    ],
  },
};
