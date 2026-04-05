import type { Trip, TripMember, CityStay, Hotel, Place, DayPlan, Booking, TransportLeg, Note, FoodPlace } from '@/types'

export const TRIP: Trip = {
  id: 'trip-1',
  name: 'Japan 2026',
  start_date: '2026-06-11',
  end_date: '2026-06-24',
  description: 'Family Japan trip — Tokyo, Osaka, Hiroshima, Kyoto',
  created_at: '2026-01-01',
}

export const MEMBERS: TripMember[] = [
  { id: 'm1', trip_id: 'trip-1', name: 'Me', role: 'organizer', age_group: 'adult' },
  { id: 'm2', trip_id: 'trip-1', name: 'Dad', role: 'member', age_group: 'adult' },
  { id: 'm3', trip_id: 'trip-1', name: 'Mom', role: 'member', age_group: 'adult' },
  { id: 'm4', trip_id: 'trip-1', name: 'Sister', role: 'member', age_group: 'young_adult' },
  { id: 'm5', trip_id: 'trip-1', name: 'Brother', role: 'member', age_group: 'teen' },
]

export const CITY_STAYS: CityStay[] = [
  {
    id: 'cs1', trip_id: 'trip-1', city: 'Tokyo',
    start_date: '2026-06-11', end_date: '2026-06-16',
    recommended_neighborhoods: ['Shibuya', 'Shinjuku'],
    selected_neighborhood: 'Shibuya', hotel_id: null,
    booking_status: 'researching',
    notes: 'First Tokyo leg — shopping, anime, sightseeing. Close to Harajuku, easy access to Shibuya Crossing and PokéPark.'
  },
  {
    id: 'cs2', trip_id: 'trip-1', city: 'Osaka',
    start_date: '2026-06-16', end_date: '2026-06-19',
    recommended_neighborhoods: ['Namba', 'Dotonbori'],
    selected_neighborhood: 'Namba', hotel_id: null,
    booking_status: 'not_started',
    notes: 'USJ day + Hiroshima day trip base. Namba Walk, Kuromon Market all walking distance.'
  },
  {
    id: 'cs3', trip_id: 'trip-1', city: 'Kyoto',
    start_date: '2026-06-19', end_date: '2026-06-22',
    recommended_neighborhoods: ['Gion', 'Downtown', 'Sanjo', 'Kawaramachi'],
    selected_neighborhood: 'Gion', hotel_id: null,
    booking_status: 'not_started',
    notes: 'Temples, Fushimi Inari, Arashiyama. Gion is perfect for walkable charm and proximity to shrines.'
  },
  {
    id: 'cs4', trip_id: 'trip-1', city: 'Tokyo',
    start_date: '2026-06-22', end_date: '2026-06-24',
    recommended_neighborhoods: ['Shinjuku', 'Shibuya'],
    selected_neighborhood: null, hotel_id: null,
    booking_status: 'not_started',
    notes: 'Final Tokyo days before departure. Last-minute shopping, Golden Gai evening, departure from Narita or Haneda.'
  },
]

export const HOTELS: Hotel[] = [
  // ── TOKYO — 1st leg (Jun 11–16, 5 nights) ────────────────────────────────

  // Shibuya / Harajuku
  {
    id: 'h1', city_stay_id: 'cs1', name: 'Shibuya Excel Hotel Tokyu',
    neighborhood: 'Shibuya', price_per_night: 180, total_price: 900,
    booking_url: 'https://www.tokyuhotels.co.jp/shibuya-e/',
    booking_status: 'researching', confirmation_number: '',
    notes: 'Connected to Shibuya Mark City mall. Corner rooms have direct views of Shibuya Crossing.',
    station_distance_minutes: 1,
    star_rating: 4, price_level: 'upscale', vibe: 'Modern city hotel right in the action',
    amenities: ['Direct mall connection', 'Crossing views', 'Multiple restaurants on-site', 'Fitness room'],
    best_for: 'Shoppers, easy transport',
    pros: ['Literally steps from the crossing', 'Connected to Mark City for rainy days', 'Great transport links'],
    cons: ['Pricier than the neighborhood average', 'Area noisy at night'],
  },
  {
    id: 'h2', city_stay_id: 'cs1', name: 'Cerulean Tower Tokyu Hotel',
    neighborhood: 'Shibuya', price_per_night: 250, total_price: 1250,
    booking_url: 'https://www.ceruleantower-hotel.com/en/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'One of Shibuya\'s most iconic upscale hotels. Stunning floor-to-ceiling city views, jazz bar, multiple restaurants.',
    station_distance_minutes: 5,
    star_rating: 5, price_level: 'luxury', vibe: 'Sophisticated luxury with sweeping Tokyo views',
    amenities: ['Panoramic city views', 'Jazz bar', 'Fine dining', 'Fitness center', 'Tea ceremony room'],
    best_for: 'Splurge nights, adults who want a calm base',
    pros: ['Best views in Shibuya', 'Quieter and more refined than adjacent busy streets', 'Top-tier service'],
    cons: ['One of the priciest options', '5-min walk to station'],
  },
  {
    id: 'h3', city_stay_id: 'cs1', name: 'Dormy Inn Premium Shibuya-Jingumae',
    neighborhood: 'Harajuku', price_per_night: 120, total_price: 600,
    booking_url: 'https://www.dormyinn.com/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Walking distance from Takeshita Street and Meiji Shrine. Natural hot spring bath (onsen) on-site — rare at this price.',
    station_distance_minutes: 3,
    star_rating: 3, price_level: 'mid', vibe: 'Comfortable business hotel with onsen bonus',
    amenities: ['Natural hot spring bath', 'Free breakfast option', 'Coin laundry', 'Yukata provided'],
    best_for: 'Families wanting value + onsen experience',
    pros: ['Onsen at this price is exceptional', 'Harajuku shopping on your doorstep', 'Good breakfast'],
    cons: ['Rooms are compact', 'Less nightlife access than Shibuya proper'],
  },
  {
    id: 'h3b', city_stay_id: 'cs1', name: 'Shibuya Stream Excel Hotel Tokyu',
    neighborhood: 'Shibuya', price_per_night: 195, total_price: 975,
    booking_url: 'https://www.tokyuhotels.co.jp/shibuya-stream-e/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Brand-new feel, connected to Shibuya Stream complex along the Shibuya River. Younger, trendier crowd. Rooftop terrace.',
    station_distance_minutes: 2,
    star_rating: 4, price_level: 'upscale', vibe: 'Modern & trendy, Shibuya redevelopment zone',
    amenities: ['Rooftop terrace', 'River-side location', 'Restaurant', 'Modern rooms'],
    best_for: 'Anyone who wants a fresh, modern Shibuya base',
    pros: ['Newer building than Excel', 'Great riverside atmosphere', 'Close to Google Tokyo campus'],
    cons: ['Slightly south of main Shibuya action'],
  },

  // Shinjuku
  {
    id: 'h3c', city_stay_id: 'cs1', name: 'Hyatt Regency Tokyo',
    neighborhood: 'Shinjuku', price_per_night: 230, total_price: 1150,
    booking_url: 'https://www.hyatt.com/en-US/hotel/japan/hyatt-regency-tokyo/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Established luxury hotel in west Shinjuku. Great access to Shinjuku station (biggest station in world) and Narita Express.',
    station_distance_minutes: 8,
    star_rating: 5, price_level: 'upscale', vibe: 'Classic international luxury',
    amenities: ['Multiple restaurants', 'Pool', 'Spa', 'Fitness center', 'City views'],
    best_for: 'Families who want reliable 5-star service',
    pros: ['Consistent quality', 'Easy airport access from Shinjuku', 'Big rooms vs Tokyo average'],
    cons: ['West Shinjuku is corporate/less atmospheric', 'Need subway for east side Harajuku/Shibuya'],
  },
  {
    id: 'h3d', city_stay_id: 'cs1', name: 'Shinjuku Granbell Hotel',
    neighborhood: 'Shinjuku', price_per_night: 145, total_price: 725,
    booking_url: 'https://www.granbellhotel.jp/en/shinjuku/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Boutique design hotel in Kabukicho (east Shinjuku). Walking distance to Golden Gai, Omoide Yokocho, and the action.',
    station_distance_minutes: 5,
    star_rating: 3, price_level: 'mid', vibe: 'Stylish boutique in the thick of east Shinjuku',
    amenities: ['Rooftop bar', 'Design-forward rooms', 'Golden Gai 10-min walk'],
    best_for: 'Night owls, adults wanting nightlife access',
    pros: ['Best location for Golden Gai evenings', 'Stylish rooms', 'Good price for the area'],
    cons: ['Kabukicho can be chaotic/loud at night', 'Not ideal for families with young kids'],
  },

  // Asakusa — quiet, traditional
  {
    id: 'h12', city_stay_id: 'cs1', name: 'Asakusa View Hotel',
    neighborhood: 'Asakusa', price_per_night: 130, total_price: 650,
    booking_url: 'https://www.viewhotels.co.jp/asakusa/en/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Old-school Tokyo charm. Quiet Sumida riverside area, 5-min walk to Senso-ji Temple. Much calmer evenings than Shibuya.',
    station_distance_minutes: 5,
    star_rating: 4, price_level: 'mid', vibe: 'Classic Tokyo hotel, traditional neighborhood',
    amenities: ['Temple views from upper floors', 'Japanese restaurant', 'Good transport to east Tokyo'],
    best_for: 'Families who want to be near temples + traditional Japan',
    pros: ['Quiet area — great sleep', 'Walk to Senso-ji, Nakamise', 'Authentic neighborhood feel'],
    cons: ['Farther from Shibuya/Harajuku (30 min transit)', 'Older building'],
  },
  {
    id: 'h13', city_stay_id: 'cs1', name: 'Wired Hotel Asakusa',
    neighborhood: 'Asakusa', price_per_night: 95, total_price: 475,
    booking_url: 'https://wiredhotel.com/asakusa/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Boutique design hotel with a rooftop bar overlooking Senso-ji. Local art, craft beer, relaxed atmosphere. Great value.',
    station_distance_minutes: 4,
    star_rating: 3, price_level: 'mid', vibe: 'Hip boutique meets old Tokyo',
    amenities: ['Rooftop bar with temple views', 'Craft beer on-site', 'Local art installations', 'Coin laundry'],
    best_for: 'Design-conscious travelers, anyone wanting a quieter base',
    pros: ['Best value boutique in Asakusa', 'Rooftop bar is special', 'Low-key neighborhood'],
    cons: ['Smaller rooms', 'Far from west Tokyo (Harajuku, Shibuya)'],
  },
  {
    id: 'h13b', city_stay_id: 'cs1', name: 'Ryokan Kamogawa Asakusa',
    neighborhood: 'Asakusa', price_per_night: 105, total_price: 525,
    booking_url: 'https://www.booking.com/hotel/jp/ryokan-kamogawa.html',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Genuine budget ryokan experience — tatami rooms, futon beds, shared bath. Very quiet. Great intro to traditional Japan for families.',
    station_distance_minutes: 6,
    star_rating: 2, price_level: 'budget', vibe: 'Traditional ryokan, very authentic',
    amenities: ['Tatami rooms', 'Futon beds', 'Shared onsen bath', 'Japanese breakfast available'],
    best_for: 'Families who want a taste of traditional Japanese inn life',
    pros: ['Most authentic Tokyo experience', 'Very quiet', 'Breakfast included option'],
    cons: ['Shared bathrooms', 'No en-suite', 'Small rooms'],
  },

  // Ueno — calm, museum district
  {
    id: 'h14', city_stay_id: 'cs1', name: 'Hotel Cello Ueno',
    neighborhood: 'Ueno', price_per_night: 90, total_price: 450,
    booking_url: 'https://www.booking.com/hotel/jp/hotel-cello-ueno.html',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Near Ueno Park, zoo, and National Museum. Very quiet residential area. Easy Yamanote Line access. Family-friendly.',
    station_distance_minutes: 3,
    star_rating: 3, price_level: 'budget', vibe: 'Simple and practical, great family base',
    amenities: ['Ueno Park 5-min walk', 'Yamanote Line access', 'Family rooms available'],
    best_for: 'Budget-conscious families, museum fans',
    pros: ['One of the best-value areas in central Tokyo', 'Very safe, calm neighborhood', 'Easy transit everywhere'],
    cons: ['Less glamorous area', 'Farther from Shibuya/Harajuku'],
  },

  // Ginza — upscale, very quiet
  {
    id: 'h15', city_stay_id: 'cs1', name: 'Mitsui Garden Hotel Ginza Premier',
    neighborhood: 'Ginza', price_per_night: 175, total_price: 875,
    booking_url: 'https://www.gardenhotels.co.jp/ginza-premier/eng/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Ginza is Tokyo\'s upscale shopping and arts district. Nights are calm and quiet. Sky lounge views. Walkable to Tsukiji.',
    station_distance_minutes: 4,
    star_rating: 4, price_level: 'upscale', vibe: 'Refined luxury, quiet evenings',
    amenities: ['Sky lounge', 'City panorama views', 'Close to Tsukiji market', 'Fine dining area'],
    best_for: 'Adults who want peace + upscale shopping/dining',
    pros: ['Ginza is genuinely quiet after dark', 'Walkable to Tsukiji for breakfast', 'Excellent restaurants nearby'],
    cons: ['More corporate feel', 'Farther from Harajuku/Shibuya', 'Higher price'],
  },

  // ── OSAKA — 2nd leg (Jun 16–19, 3 nights) ────────────────────────────────

  // Namba / Dotonbori — in the action
  {
    id: 'h4', city_stay_id: 'cs2', name: 'Cross Hotel Osaka',
    neighborhood: 'Namba', price_per_night: 110, total_price: 330,
    booking_url: 'https://www.crosshotel.com/osaka/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Modern design hotel in the heart of Namba. Walk to Dotonbori in 5 min, Kuromon Market in 10.',
    station_distance_minutes: 3,
    star_rating: 3, price_level: 'mid', vibe: 'Modern and central, great value',
    amenities: ['Namba walk access', 'Restaurant', 'Fitness room', 'Dotonbori nearby'],
    best_for: 'Anyone wanting the full Osaka food/neon experience',
    pros: ['Perfect location for Dotonbori', 'Affordable for the location', 'Modern rooms'],
    cons: ['Area noisy on weekends', 'Busy street outside'],
  },
  {
    id: 'h5', city_stay_id: 'cs2', name: 'Dormy Inn Namba',
    neighborhood: 'Namba', price_per_night: 95, total_price: 285,
    booking_url: 'https://www.dormyinn.com/namba/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Famous for the free midnight ramen perk. Natural hot spring bath on top floor. Excellent value in a great spot.',
    station_distance_minutes: 4,
    star_rating: 3, price_level: 'budget', vibe: 'Budget-friendly with surprise perks',
    amenities: ['Free midnight ramen', 'Hot spring bath', 'Free breakfast option', 'Coin laundry'],
    best_for: 'Budget travelers who still want onsen + great location',
    pros: ['Midnight ramen is genuinely great', 'Onsen at this price', 'Walk to Dotonbori and Kuromon'],
    cons: ['Rooms on the smaller side', 'Hallways can be busy'],
  },
  {
    id: 'h6', city_stay_id: 'cs2', name: 'Candeo Hotels Osaka Namba',
    neighborhood: 'Namba', price_per_night: 130, total_price: 390,
    booking_url: 'https://www.candeohotels.com/en/osaka-namba/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Sky-high open-air bath with panoramic Osaka views. One of the nicest rooftop onsens in the city. Well-run and modern.',
    station_distance_minutes: 2,
    star_rating: 4, price_level: 'mid', vibe: 'Upscale mid-range with spectacular rooftop bath',
    amenities: ['Rooftop open-air onsen', 'City panorama views', 'Modern rooms', 'Namba 2-min walk'],
    best_for: 'Families wanting comfort + the rooftop onsen experience',
    pros: ['Rooftop bath is a highlight of the trip', 'Great central location', 'Modern and clean'],
    cons: ['Slightly pricier than neighbors', 'Busy check-in area'],
  },
  {
    id: 'h6b', city_stay_id: 'cs2', name: 'APA Hotel Shinsaibashi',
    neighborhood: 'Shinsaibashi', price_per_night: 80, total_price: 240,
    booking_url: 'https://www.apahotel.com/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Budget chain right next to Shinsaibashi shopping arcade. Small rooms but great location and price for Osaka.',
    station_distance_minutes: 2,
    star_rating: 2, price_level: 'budget', vibe: 'No-frills but central',
    amenities: ['Shopping arcade next door', 'Coin laundry', 'Vending machines'],
    best_for: 'Anyone on a tight budget who wants a good location',
    pros: ['Cheapest decent option near Namba', 'Shinsaibashi shopping seconds away'],
    cons: ['Very small rooms', 'APA rooms are compact even by Tokyo standards'],
  },

  // Osaka — quieter options
  {
    id: 'h16', city_stay_id: 'cs2', name: 'Hankyu International Osaka',
    neighborhood: 'Umeda', price_per_night: 140, total_price: 420,
    booking_url: 'https://www.hankyu-hotel.com/hotel/hi/osaka/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'North Osaka in the business/shopping hub of Umeda. Less chaotic than Namba. Connected to major train lines. Quieter nights.',
    station_distance_minutes: 3,
    star_rating: 4, price_level: 'upscale', vibe: 'Elegant north Osaka, calmer than Namba',
    amenities: ['Direct train station connection', 'Multiple restaurants', 'Spa', 'Luxury shopping nearby'],
    best_for: 'Families who want comfort without Namba chaos',
    pros: ['Umeda is quieter at night than Namba', 'Best transport to Shin-Osaka for Shinkansen', 'Great department stores nearby'],
    cons: ['Slightly farther from Dotonbori (15 min walk or subway)', 'Less "Osaka" atmosphere'],
  },
  {
    id: 'h17', city_stay_id: 'cs2', name: 'Remm Plus Osaka Kitahama',
    neighborhood: 'Kitahama', price_per_night: 85, total_price: 255,
    booking_url: 'https://www.hankyu-hotel.com/hotel/remm/osaka-kitahama/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Quiet riverside location between Umeda and Namba. Low-key neighbourhood, no tourist crowds. Dotonbori 15 min walk.',
    station_distance_minutes: 3,
    star_rating: 3, price_level: 'budget', vibe: 'Calm riverside hideaway',
    amenities: ['Riverside views', 'Coin laundry', 'Easy subway access', 'Quiet street'],
    best_for: 'Travelers who want a quiet Osaka base',
    pros: ['Genuinely calm area', 'Good price', 'Equal access to both Umeda and Namba'],
    cons: ['No particularly exciting neighborhood', 'Need subway for Dotonbori'],
  },
  {
    id: 'h18', city_stay_id: 'cs2', name: 'Osaka Marriott Miyako Hotel',
    neighborhood: 'Tennoji', price_per_night: 150, total_price: 450,
    booking_url: 'https://www.miyakohotels.ne.jp/osaka-marriott/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Located inside the Abeno Harukas skyscraper — tallest building in Japan. Rooms start on floor 38. Jaw-dropping views. Tennoji is local Osaka.',
    station_distance_minutes: 1,
    star_rating: 5, price_level: 'upscale', vibe: 'Sky-high luxury in local Osaka',
    amenities: ['Rooms from 38th floor up', 'Tallest building in Japan', 'Observation deck access', 'Fine dining', 'Tennoji zoo nearby'],
    best_for: 'View-seekers, families wanting calm + luxury',
    pros: ['Most spectacular views of any Osaka hotel', 'Very quiet residential area at night', 'Authentic local neighborhood'],
    cons: ['Farther from Dotonbori (25 min transit)', 'Less convenient for Shinkansen'],
  },
  {
    id: 'h18b', city_stay_id: 'cs2', name: 'Hotel Monterey Le Frere Osaka',
    neighborhood: 'Shinsaibashi', price_per_night: 115, total_price: 345,
    booking_url: 'https://www.hotelmonterey.co.jp/en/osaka/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'European baroque-themed boutique hotel between Namba and Shinsaibashi. Elegant common areas, unexpectedly quiet despite location.',
    station_distance_minutes: 4,
    star_rating: 3, price_level: 'mid', vibe: 'Quirky boutique, European baroque aesthetic',
    amenities: ['Distinctive interior design', 'Restaurant', 'Close to shopping'],
    best_for: 'Families who want something with personality',
    pros: ['Charming aesthetic', 'Good balance of location and quiet', 'Interesting common areas'],
    cons: ['Theme may not suit everyone', 'Older building'],
  },

  // ── KYOTO — 3rd leg (Jun 19–22, 3 nights) ────────────────────────────────

  // Central / Kawaramachi
  {
    id: 'h7', city_stay_id: 'cs3', name: 'Hotel Granvia Kyoto',
    neighborhood: 'Kyoto Station', price_per_night: 160, total_price: 480,
    booking_url: 'https://www.granvia-kyoto.co.jp/en/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Literally inside Kyoto Station — the most practical hotel in Kyoto. Step off any train and walk to your room. Great for day trips.',
    station_distance_minutes: 1,
    star_rating: 4, price_level: 'upscale', vibe: 'Maximum convenience, station-connected',
    amenities: ['In-station location', 'Multiple restaurants', 'Easy Nara/Osaka day trips', 'Luggage storage'],
    best_for: 'Families who prize convenience and transport ease',
    pros: ['Unbeatable transport access', 'Perfect for Nara and Hiroshima day trips', 'Multiple dining options in station'],
    cons: ['Kyoto Station area less atmospheric than Gion/Kawaramachi', 'Far from north Kyoto temples'],
  },
  {
    id: 'h8', city_stay_id: 'cs3', name: 'The Millennials Kyoto',
    neighborhood: 'Kawaramachi', price_per_night: 85, total_price: 255,
    booking_url: 'https://www.the-millennials.jp/kyoto/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Smart pod-style hotel for younger travelers. App-controlled rooms, great rooftop, excellent central Kyoto location on the Kamo River.',
    station_distance_minutes: 2,
    star_rating: 3, price_level: 'budget', vibe: 'Tech-forward, fun and social',
    amenities: ['App-controlled room settings', 'Rooftop lounge', 'Kamo River 3-min walk', 'Smart pod beds'],
    best_for: 'Younger travelers, tech-curious family members',
    pros: ['Best value in central Kyoto', 'Interesting experience', 'Walkable to Gion and Nishiki Market'],
    cons: ['Pod-style may not suit everyone', 'Less suited to parents wanting private space'],
  },
  {
    id: 'h9', city_stay_id: 'cs3', name: 'Dormy Inn Premium Kyoto Ekimae',
    neighborhood: 'Kyoto Station', price_per_night: 100, total_price: 300,
    booking_url: 'https://www.dormyinn.com/kyoto/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Natural hot spring next to Kyoto Station. Excellent breakfast buffet. Family-friendly. One of the best value picks in Kyoto.',
    station_distance_minutes: 2,
    star_rating: 3, price_level: 'mid', vibe: 'Reliable family hotel with onsen',
    amenities: ['Natural hot spring', 'Breakfast buffet', 'Family rooms available', 'Coin laundry'],
    best_for: 'Families who want value + onsen comfort near great transport',
    pros: ['Onsen + breakfast combo at this price is excellent', 'Easy temple access', 'Family room options'],
    cons: ['Station area, not atmospheric at street level'],
  },

  // Gion — atmospheric
  {
    id: 'h9b', city_stay_id: 'cs3', name: 'Mume Gion Boutique Hotel',
    neighborhood: 'Gion', price_per_night: 195, total_price: 585,
    booking_url: 'https://www.mumegion.com/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Gorgeous townhouse-style boutique hotel in the heart of Gion. Quiet cobblestone streets, chance to see maiko. Most atmospheric option.',
    station_distance_minutes: 12,
    star_rating: 4, price_level: 'upscale', vibe: 'Enchanting boutique in the most atmospheric part of Kyoto',
    amenities: ['Historic townhouse building', 'Garden courtyard', 'Gion district location', 'Private-feel rooms'],
    best_for: 'Anyone who wants the ultimate Kyoto atmosphere',
    pros: ['Best neighborhood experience in Kyoto', 'Quiet cobblestone streets at night', 'Unique architecture'],
    cons: ['Less convenient for Kyoto Station (taxi/bus needed)', 'Pricier', 'Limited availability'],
  },
  {
    id: 'h9c', city_stay_id: 'cs3', name: 'Ibis Styles Kyoto Station',
    neighborhood: 'Kyoto Station', price_per_night: 72, total_price: 216,
    booking_url: 'https://all.accor.com/hotel/ibis-styles-kyoto/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Colorful, cheerful budget hotel right next to Kyoto Station. Compact but well-designed rooms. Great value for 3-night stay.',
    station_distance_minutes: 3,
    star_rating: 2, price_level: 'budget', vibe: 'Bright and budget-friendly',
    amenities: ['Station proximity', 'Colorful interiors', 'Breakfast available'],
    best_for: 'Budget-conscious travelers',
    pros: ['Lowest price for a decent room near Kyoto Station', 'Cheerful atmosphere', 'Good reviews'],
    cons: ['Small rooms', 'No onsen'],
  },

  // Quiet Kyoto options
  {
    id: 'h19', city_stay_id: 'cs3', name: 'Kyoto Tower Hotel Annex',
    neighborhood: 'Kyoto Station', price_per_night: 75, total_price: 225,
    booking_url: 'https://www.keihanhotels-resorts.co.jp/kyoto-tower-hotel/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Right next to Kyoto Tower. Calm south side of the city. Excellent for Nara day trips and getting to all temple routes easily.',
    station_distance_minutes: 2,
    star_rating: 3, price_level: 'budget', vibe: 'Reliable and practical',
    amenities: ['Kyoto Tower views', 'Station nearby', 'Quiet side streets'],
    best_for: 'Practical travelers, families doing many day trips',
    pros: ['Great price for the central location', 'Quiet at night', 'Easy access to all temple routes'],
    cons: ['No onsen', 'Generic building'],
  },
  {
    id: 'h20', city_stay_id: 'cs3', name: 'Fushimi Inari Guest House Ōsaka-ya',
    neighborhood: 'Fushimi', price_per_night: 65, total_price: 195,
    booking_url: 'https://www.booking.com/hotel/jp/fushimi-inari-guesthouse.html',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Quiet guesthouse 7 min walk from Fushimi Inari gates. Be at the torii gates at 5:30am before any tourists arrive — unforgettable.',
    station_distance_minutes: 8,
    star_rating: 2, price_level: 'budget', vibe: 'Super quiet, guesthouse feel',
    amenities: ['Walking distance to Fushimi Inari', 'Local neighborhood', 'Common room'],
    best_for: 'Anyone prioritizing early-morning Fushimi Inari access',
    pros: ['Unique early-gate access advantage', 'Very quiet area', 'Local vibe'],
    cons: ['Far from central Kyoto (30 min to Kawaramachi)', 'Simple facilities'],
  },
  {
    id: 'h21', city_stay_id: 'cs3', name: 'Arashiyama Benkei Ryokan',
    neighborhood: 'Arashiyama', price_per_night: 280, total_price: 840,
    booking_url: 'https://www.arashiyama-benkei.com/en/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Full ryokan experience — kaiseki dinner, yukata, private onsen, tatami rooms overlooking the Oi River. Most memorable accommodation of the trip.',
    station_distance_minutes: 10,
    star_rating: 4, price_level: 'luxury', vibe: 'Full traditional Japanese inn experience',
    amenities: ['Kaiseki multi-course dinner included', 'Traditional breakfast included', 'Private onsen', 'Tatami rooms', 'Yukata provided', 'River views'],
    best_for: 'Anyone wanting the quintessential ryokan experience',
    pros: ['Includes dinner + breakfast (biggest meals of the trip)', 'Bamboo grove and river views', 'Once-in-a-lifetime stay'],
    cons: ['Priciest option', 'Far from Kyoto Station (30 min)', 'Shared bath in some room types'],
  },
  {
    id: 'h21b', city_stay_id: 'cs3', name: 'Higashiyama Hostel & Café',
    neighborhood: 'Higashiyama', price_per_night: 55, total_price: 165,
    booking_url: 'https://www.booking.com/hotel/jp/higashiyama-hostel.html',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'On the famous stone-paved Sannenzaka / Ninenzaka lanes. Walk to Kiyomizudera, Gion, and east Kyoto temples. Budget-friendly private rooms.',
    station_distance_minutes: 20,
    star_rating: 2, price_level: 'budget', vibe: 'Atmospheric cobblestone streets, backpacker-friendly',
    amenities: ['On Sannenzaka lanes', 'Walk to Kiyomizudera', 'Café downstairs', 'Common kitchen'],
    best_for: 'Budget travelers who want the most atmospheric Kyoto location',
    pros: ['Waking up on Sannenzaka is magical', 'Cheapest option in a great location', 'Walk everywhere in east Kyoto'],
    cons: ['Hilly area with lots of stairs', 'No parking', 'Far from Kyoto Station'],
  },

  // ── TOKYO — Return leg (Jun 22–24, 2 nights) ─────────────────────────────

  // Shinjuku
  {
    id: 'h10', city_stay_id: 'cs4', name: 'Park Hyatt Tokyo',
    neighborhood: 'Shinjuku', price_per_night: 400, total_price: 800,
    booking_url: 'https://www.hyatt.com/en-US/hotel/japan/park-hyatt-tokyo/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'The "Lost in Translation" hotel. Floors 39–52 of a Shinjuku skyscraper. Legendary bar, pool, and city views. The ultimate Tokyo splurge.',
    station_distance_minutes: 10,
    star_rating: 5, price_level: 'luxury', vibe: 'Iconic cinematic luxury',
    amenities: ['Legendary New York Bar (from Lost in Translation)', 'Indoor pool', 'Spa', 'Floors 39–52', 'Panoramic city views'],
    best_for: 'Final-night splurge, special occasion',
    pros: ['Literally a bucket-list hotel', 'Views are unreal', 'Bar is an experience in itself'],
    cons: ['Very expensive', '10-min walk to station'],
  },
  {
    id: 'h11', city_stay_id: 'cs4', name: 'Keio Plaza Hotel Tokyo',
    neighborhood: 'Shinjuku', price_per_night: 165, total_price: 330,
    booking_url: 'https://www.keioplaza.com/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Reliable classic Shinjuku hotel. Great city views, multiple restaurants, easy Narita Express access for departure day.',
    station_distance_minutes: 5,
    star_rating: 4, price_level: 'upscale', vibe: 'Dependable upscale classic',
    amenities: ['Multiple restaurants', 'Fitness center', 'Easy NEX access', 'Kids programs available'],
    best_for: 'Families wanting reliable quality for the final nights',
    pros: ['Easy airport departure logistics', 'Multiple room types for families', 'Good views'],
    cons: ['West Shinjuku is corporate', 'Less fun area for last-night wandering'],
  },
  {
    id: 'h11b', city_stay_id: 'cs4', name: 'Citadines Shinjuku Tokyo',
    neighborhood: 'Shinjuku', price_per_night: 135, total_price: 270,
    booking_url: 'https://www.discoverasr.com/en/citadines/japan/citadines-shinjuku-tokyo',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Serviced apartment-style rooms with kitchenette. Great for families — more space, fridge, ability to store last-minute konbini hauls.',
    station_distance_minutes: 7,
    star_rating: 3, price_level: 'mid', vibe: 'Apartment-style, spacious for families',
    amenities: ['Kitchenette in rooms', 'Larger rooms than standard hotels', 'Washing machine in some units', 'Living area'],
    best_for: 'Families wanting extra space for final nights and packing',
    pros: ['Most living space per dollar', 'Great for storing all your Japan shopping hauls', 'Kitchenette useful'],
    cons: ['Less hotel "experience"', 'Slightly far from east Shinjuku action'],
  },

  // Quiet Tokyo return options
  {
    id: 'h22', city_stay_id: 'cs4', name: 'APA Hotel Akihabara Ekimae',
    neighborhood: 'Akihabara', price_per_night: 100, total_price: 200,
    booking_url: 'https://www.apahotel.com/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Right in Akihabara for final anime/game/electronics shopping. Less overwhelming than Shinjuku at night. Easy Yamanote Line to airport.',
    station_distance_minutes: 2,
    star_rating: 3, price_level: 'budget', vibe: 'Compact and functional in anime heartland',
    amenities: ['Akihabara shopping seconds away', 'Yamanote Line access', 'Coin laundry'],
    best_for: 'Anime and tech fans who want final-night shopping access',
    pros: ['Best location for last Akihabara shopping spree', 'Good price', 'Easy airport access via Narita Express'],
    cons: ['Very small rooms', 'Area can be loud/bright at night'],
  },
  {
    id: 'h23', city_stay_id: 'cs4', name: 'Ryokan Asakusa Shigetsu',
    neighborhood: 'Asakusa', price_per_night: 115, total_price: 230,
    booking_url: 'https://www.shigetsu.com/en/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Traditional ryokan for your final nights. Tatami rooms, river and Senso-ji views, private onsen options. A beautiful, calm goodbye to Japan.',
    station_distance_minutes: 5,
    star_rating: 3, price_level: 'mid', vibe: 'Peaceful traditional end to the trip',
    amenities: ['Tatami rooms', 'Temple views', 'Private onsen options', 'Yukata provided', 'Japanese breakfast'],
    best_for: 'A meaningful, traditional send-off for the trip',
    pros: ['Waking up to Senso-ji views on your last morning', 'Quiet neighborhood', 'Authentic experience'],
    cons: ['Far from Shinjuku for NEX (need Asakusa line to Narita)', 'Older building'],
  },
  {
    id: 'h23b', city_stay_id: 'cs4', name: 'Trunk Hotel Shibuya',
    neighborhood: 'Shibuya', price_per_night: 220, total_price: 440,
    booking_url: 'https://www.trunk-hotel.com/',
    booking_status: 'not_started', confirmation_number: '',
    notes: 'Stylish design hotel with a rooftop terrace and buzzy bar. Great for a celebratory final night. Social atmosphere. Highly photogenic.',
    station_distance_minutes: 8,
    star_rating: 4, price_level: 'upscale', vibe: 'Trendy lifestyle hotel, celebration-worthy',
    amenities: ['Rooftop terrace', 'Restaurant and bar', 'Design rooms', 'Social common areas'],
    best_for: 'A celebratory final-night vibe',
    pros: ['Rooftop for a final Tokyo toast', 'Stylish and photogenic', 'Great energy'],
    cons: ['Pricier', '8-min walk to station'],
  },
]

export const PLACES: Place[] = [
  // Tokyo - Harajuku / Shibuya area
  {
    id: 'p1', trip_id: 'trip-1', name: 'Harajuku Takeshita Street',
    city: 'Tokyo', neighborhood: 'Harajuku', category: 'shopping',
    subcategory: 'fashion district', address: 'Takeshita St, Harajuku, Shibuya City',
    notes: 'Crepe shops, quirky fashion, great for Sister and Brother. Get the rainbow crepes!',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-12', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p2', trip_id: 'trip-1', name: 'Shibuya Crossing',
    city: 'Tokyo', neighborhood: 'Shibuya', category: 'sightseeing',
    subcategory: 'iconic landmark', address: 'Shibuya Crossing, Shibuya City',
    notes: 'The worlds busiest scramble crossing. Best viewed from Starbucks or Mag\'s Park rooftop.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-11', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p3', trip_id: 'trip-1', name: 'Asakusa & Senso-ji Temple',
    city: 'Tokyo', neighborhood: 'Asakusa', category: 'temple_shrine',
    subcategory: 'Buddhist temple', address: '2-3-1 Asakusa, Taito City',
    notes: 'Oldest temple in Tokyo. Arrive early to beat crowds. Nakamise shopping street for souvenirs.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-13', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p4', trip_id: 'trip-1', name: 'Akihabara Electric Town',
    city: 'Tokyo', neighborhood: 'Akihabara', category: 'anime',
    subcategory: 'electronics & anime shopping', address: 'Akihabara, Chiyoda City',
    notes: 'Multi-floor anime shops, retro game stores, maid cafes. Brother will love this.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-13', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p5', trip_id: 'trip-1', name: 'teamLab Planets',
    city: 'Tokyo', neighborhood: 'Toyosu', category: 'museum',
    subcategory: 'digital art museum', address: '6-1-16 Toyosu, Koto City',
    notes: 'Immersive digital art experience. Book tickets well in advance — sells out fast.',
    priority: 'high', reservation_needed: true, booked: false,
    planned_date: null, status: 'want_to', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p6', trip_id: 'trip-1', name: 'PokePark KANTO',
    city: 'Tokyo', neighborhood: 'Shibuya', category: 'theme_park',
    subcategory: 'Pokemon themed park', address: 'Shibuya, Tokyo',
    notes: 'New Pokemon theme park opening 2026! Book tickets immediately when available. Priority for Brother and Sister.',
    priority: 'must_do', reservation_needed: true, booked: false,
    planned_date: '2026-06-14', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p7', trip_id: 'trip-1', name: 'Shinjuku Golden Gai',
    city: 'Tokyo', neighborhood: 'Shinjuku', category: 'nightlife',
    subcategory: 'bar alley', address: 'Kabukicho, Shinjuku City',
    notes: 'Dozens of tiny bars each with unique themes. Adults only. Best experienced late night.',
    priority: 'high', reservation_needed: false, booked: false,
    planned_date: '2026-06-23', status: 'want_to', added_by: 'Me', age_restriction: 'adult_only'
  },
  {
    id: 'p8', trip_id: 'trip-1', name: 'Omoide Yokocho',
    city: 'Tokyo', neighborhood: 'Shinjuku', category: 'food',
    subcategory: 'yakitori alley', address: 'West Shinjuku, Shinjuku City',
    notes: 'Memory Lane — tiny yakitori bars under the train tracks. Smoky, atmospheric, quintessentially Tokyo.',
    priority: 'high', reservation_needed: false, booked: false,
    planned_date: '2026-06-14', status: 'want_to', added_by: 'Me', age_restriction: 'adult_only'
  },
  {
    id: 'p9', trip_id: 'trip-1', name: 'Shinjuku Gyoen National Garden',
    city: 'Tokyo', neighborhood: 'Shinjuku', category: 'sightseeing',
    subcategory: 'park & garden', address: '11 Naito-machi, Shinjuku City',
    notes: 'Beautiful Japanese garden. Great afternoon break from shopping. No alcohol allowed inside.',
    priority: 'medium', reservation_needed: false, booked: false,
    planned_date: null, status: 'want_to', added_by: 'Mom', age_restriction: 'family_friendly'
  },
  {
    id: 'p10', trip_id: 'trip-1', name: 'Capybara Cafe',
    city: 'Tokyo', neighborhood: 'Asakusa', category: 'cafe',
    subcategory: 'animal cafe', address: 'Tokyo area (TBD)',
    notes: 'Pet capybaras while having drinks. Must book in advance — reservation required.',
    priority: 'must_do', reservation_needed: true, booked: false,
    planned_date: '2026-06-13', status: 'must_do', added_by: 'Sister', age_restriction: 'family_friendly'
  },
  {
    id: 'p11', trip_id: 'trip-1', name: 'Meiji Shrine',
    city: 'Tokyo', neighborhood: 'Harajuku', category: 'temple_shrine',
    subcategory: 'Shinto shrine', address: '1-1 Yoyogikamizonocho, Shibuya City',
    notes: 'Peaceful forested shrine right next to Harajuku. Free entry. Great morning visit.',
    priority: 'medium', reservation_needed: false, booked: false,
    planned_date: '2026-06-12', status: 'want_to', added_by: 'Mom', age_restriction: 'family_friendly'
  },
  {
    id: 'p12', trip_id: 'trip-1', name: 'Vintage Denim Shopping — Shimokitazawa',
    city: 'Tokyo', neighborhood: 'Shimokitazawa', category: 'shopping',
    subcategory: 'vintage clothing', address: 'Shimokitazawa, Setagaya City',
    notes: 'Best vintage clothing neighborhood in Tokyo. Dad\'s must-do. Lots of thrift shops, vinyl records.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-15', status: 'must_do', added_by: 'Dad', age_restriction: 'family_friendly'
  },
  {
    id: 'p13', trip_id: 'trip-1', name: 'Tokyo Dome Baseball Game',
    city: 'Tokyo', neighborhood: 'Bunkyo', category: 'sightseeing',
    subcategory: 'sports event', address: '1-3-61 Koraku, Bunkyo City',
    notes: 'Yomiuri Giants or Yakult Swallows game. Great family experience. Book tickets early.',
    priority: 'high', reservation_needed: true, booked: false,
    planned_date: '2026-06-15', status: 'want_to', added_by: 'Dad', age_restriction: 'family_friendly'
  },
  // Osaka
  {
    id: 'p14', trip_id: 'trip-1', name: 'Universal Studios Japan',
    city: 'Osaka', neighborhood: 'Sakurajima', category: 'theme_park',
    subcategory: 'theme park', address: '2-1-33 Sakurajima, Konohana Ward',
    notes: 'Mario World, Harry Potter, Minion Park. Get Express Pass — lines are brutal without it.',
    priority: 'must_do', reservation_needed: true, booked: false,
    planned_date: '2026-06-17', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p15', trip_id: 'trip-1', name: 'Dotonbori',
    city: 'Osaka', neighborhood: 'Namba', category: 'food',
    subcategory: 'food street', address: 'Dotonbori, Chuo Ward, Osaka',
    notes: 'Iconic neon-lit food street. Glico running man sign. Takoyaki, ramen, kushikatsu everywhere.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-16', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p16', trip_id: 'trip-1', name: 'Kuromon Ichiba Market',
    city: 'Osaka', neighborhood: 'Namba', category: 'food',
    subcategory: 'market', address: '2-4-1 Nipponbashi, Chuo Ward',
    notes: 'Osakans kitchen market. Fresh tuna, wagyu beef skewers, crab. Go in the morning.',
    priority: 'high', reservation_needed: false, booked: false,
    planned_date: '2026-06-18', status: 'want_to', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p17', trip_id: 'trip-1', name: 'Namba Walk Shopping',
    city: 'Osaka', neighborhood: 'Namba', category: 'shopping',
    subcategory: 'underground mall', address: 'Namba Walk, Chuo Ward, Osaka',
    notes: 'Massive underground shopping arcade. Great for clothes, cosmetics, snacks.',
    priority: 'medium', reservation_needed: false, booked: false,
    planned_date: null, status: 'want_to', added_by: 'Sister', age_restriction: 'family_friendly'
  },
  {
    id: 'p18', trip_id: 'trip-1', name: 'Osaka Castle',
    city: 'Osaka', neighborhood: 'Chuo Ward', category: 'sightseeing',
    subcategory: 'castle & museum', address: '1-1 Osakajo, Chuo Ward, Osaka',
    notes: 'Beautiful castle with museum inside. Great photo spot with the moat. Free to walk around grounds.',
    priority: 'medium', reservation_needed: false, booked: false,
    planned_date: null, status: 'maybe', added_by: 'Dad', age_restriction: 'family_friendly'
  },
  // Hiroshima (day trip from Osaka)
  {
    id: 'p19', trip_id: 'trip-1', name: 'Hiroshima Peace Memorial Park',
    city: 'Hiroshima', neighborhood: 'Naka Ward', category: 'museum',
    subcategory: 'memorial & museum', address: '1-2 Nakajimacho, Naka Ward, Hiroshima',
    notes: 'Deeply moving experience. Atomic Bomb Dome, Peace Museum (must book museum tix), Children\'s Peace Monument.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-18', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p20', trip_id: 'trip-1', name: 'Miyajima Island & Itsukushima Shrine',
    city: 'Hiroshima', neighborhood: 'Hatsukaichi', category: 'temple_shrine',
    subcategory: 'floating torii gate', address: 'Miyajimacho, Hatsukaichi, Hiroshima',
    notes: 'The floating torii gate — one of Japan\'s top 3 views. Take ferry from Miyajimaguchi. Feed the deer!',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-18', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  // Kyoto
  {
    id: 'p21', trip_id: 'trip-1', name: 'Fushimi Inari Taisha',
    city: 'Kyoto', neighborhood: 'Fushimi', category: 'temple_shrine',
    subcategory: 'Shinto shrine', address: '68 Fukakusa Yabunouchicho, Fushimi Ward',
    notes: 'Thousands of orange torii gates. Go early morning or evening to avoid crowds. Full hike ~2 hours.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-19', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p22', trip_id: 'trip-1', name: 'Arashiyama Bamboo Grove',
    city: 'Kyoto', neighborhood: 'Arashiyama', category: 'sightseeing',
    subcategory: 'natural landmark', address: 'Sagaogurayama Tabuchiyamacho, Ukyo Ward',
    notes: 'Iconic bamboo path. Also visit Tenryu-ji garden nearby. Monkey Park up the mountain.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-22', status: 'must_do', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p23', trip_id: 'trip-1', name: 'Kinkaku-ji (Golden Pavilion)',
    city: 'Kyoto', neighborhood: 'Kita Ward', category: 'temple_shrine',
    subcategory: 'Zen Buddhist temple', address: '1 Kinkakujicho, Kita Ward, Kyoto',
    notes: 'Gold-covered pavilion. Always busy but iconic. Go early. Stunning reflection in the pond.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-20', status: 'must_do', added_by: 'Mom', age_restriction: 'family_friendly'
  },
  {
    id: 'p24', trip_id: 'trip-1', name: 'Gion District',
    city: 'Kyoto', neighborhood: 'Gion', category: 'sightseeing',
    subcategory: 'historic geisha district', address: 'Gion, Higashiyama Ward, Kyoto',
    notes: 'Traditional geisha district. Hanamikoji Street is pedestrian-friendly. Chance to spot geiko or maiko.',
    priority: 'must_do', reservation_needed: false, booked: false,
    planned_date: '2026-06-19', status: 'must_do', added_by: 'Mom', age_restriction: 'family_friendly'
  },
  {
    id: 'p25', trip_id: 'trip-1', name: 'Nijo Castle',
    city: 'Kyoto', neighborhood: 'Nijo', category: 'sightseeing',
    subcategory: 'historical castle', address: '541 Nijojocho, Nijo Ward, Kyoto',
    notes: 'UNESCO World Heritage. Famous nightingale floors squeak to warn of intruders. Beautiful palace interiors.',
    priority: 'high', reservation_needed: false, booked: false,
    planned_date: '2026-06-20', status: 'want_to', added_by: 'Dad', age_restriction: 'family_friendly'
  },
  {
    id: 'p26', trip_id: 'trip-1', name: 'Ryoanji Temple — Rock Garden',
    city: 'Kyoto', neighborhood: 'Kita Ward', category: 'temple_shrine',
    subcategory: 'Zen Buddhist temple', address: '13 Ryoanji Goryonoshitacho, Ukyo Ward',
    notes: 'Famous Zen rock garden with 15 stones (you can never see all 15 at once). Very meditative.',
    priority: 'high', reservation_needed: false, booked: false,
    planned_date: '2026-06-20', status: 'want_to', added_by: 'Mom', age_restriction: 'family_friendly'
  },
  {
    id: 'p27', trip_id: 'trip-1', name: 'Nara Deer Park',
    city: 'Kyoto', neighborhood: 'Nara (day trip)', category: 'day_trip',
    subcategory: 'nature park', address: 'Nara Park, Nara City, Nara',
    notes: 'Day trip option from Kyoto. Free-roaming sacred deer. Todai-ji Great Buddha temple nearby.',
    priority: 'high', reservation_needed: false, booked: false,
    planned_date: '2026-06-21', status: 'want_to', added_by: 'Brother', age_restriction: 'family_friendly'
  },
  {
    id: 'p28', trip_id: 'trip-1', name: 'Kyoto Nishiki Market',
    city: 'Kyoto', neighborhood: 'Downtown Kyoto', category: 'food',
    subcategory: 'food market', address: 'Nishiki Market, Nakagyo Ward, Kyoto',
    notes: 'Kyoto\'s kitchen — narrow covered arcade with pickled vegetables, tofu, street food. Best daytime snack stop.',
    priority: 'medium', reservation_needed: false, booked: false,
    planned_date: null, status: 'want_to', added_by: 'Me', age_restriction: 'family_friendly'
  },
  {
    id: 'p29', trip_id: 'trip-1', name: 'Don Quijote Shibuya',
    city: 'Tokyo', neighborhood: 'Shibuya', category: 'shopping',
    subcategory: 'variety store', address: 'Udagawacho, Shibuya City',
    notes: 'Multi-floor discount store open late. Great for cheap snacks, cosmetics, souvenirs, quirky items.',
    priority: 'medium', reservation_needed: false, booked: false,
    planned_date: null, status: 'want_to', added_by: 'Sister', age_restriction: 'family_friendly'
  },
  {
    id: 'p30', trip_id: 'trip-1', name: 'Tokyo Skytree',
    city: 'Tokyo', neighborhood: 'Asakusa', category: 'sightseeing',
    subcategory: 'observation tower', address: '1-1-2 Oshiage, Sumida City',
    notes: 'Worlds tallest tower. Book advance tickets online. Best visibility on clear days.',
    priority: 'medium', reservation_needed: true, booked: false,
    planned_date: null, status: 'maybe', added_by: 'Dad', age_restriction: 'family_friendly'
  },
]

export const DAY_PLANS: DayPlan[] = [
  {
    id: 'd1', trip_id: 'trip-1', date: '2026-06-11', day_number: 1,
    title: 'Arrival in Tokyo',
    city: 'Tokyo',
    morning: 'Long flight. Land at Narita/Haneda. Clear customs and immigration.',
    afternoon: 'Airport to hotel via Narita Express or Limousine Bus (~90 min). Check in, drop bags, freshen up.',
    evening: 'Gentle walk through Shibuya — see the crossing for the first time! Grab yakitori or ramen nearby. Early night.',
    late_night: 'Rest up — jet lag recovery.',
    notes: 'Pick up IC cards (Suica) at the airport. Get eSIM activated beforehand.',
    backup_plan: 'If tired, convenience store dinner (7-Eleven or FamilyMart) is totally fine and part of the experience.',
    transport_notes: 'Narita Express: ~3,000 yen/person. Limousine Bus: ~3,200 yen, less transfers with luggage.'
  },
  {
    id: 'd2', trip_id: 'trip-1', date: '2026-06-12', day_number: 2,
    title: 'Harajuku + Shibuya Shopping Day',
    city: 'Tokyo',
    morning: 'Meiji Shrine opening walk (free, opens at sunrise). Then head to Takeshita Street for crepes and quirky shops.',
    afternoon: 'Omotesando Avenue window shopping → Cat Street vintage → Shibuya 109 for Sister\'s shopping.',
    evening: 'Shibuya Crossing at night — incredible. Dinner at Gonpachi or ramen in the area.',
    late_night: 'Walk through Center-gai, catch the vibe.',
    notes: 'Harajuku and Shibuya are walkable from each other. Comfortable shoes essential.',
    backup_plan: 'If weather is bad, head to Shibuya Hikarie mall.',
    transport_notes: 'Meiji-Jingumae or Harajuku station to start.'
  },
  {
    id: 'd3', trip_id: 'trip-1', date: '2026-06-13', day_number: 3,
    title: 'Asakusa + Capybara Cafe + Akihabara',
    city: 'Tokyo',
    morning: 'Asakusa: Senso-ji Temple before crowds arrive (aim for 8am). Nakamise shopping street for souvenirs.',
    afternoon: 'Capybara cafe (pre-booked). Then Akihabara for anime, manga, and electronics shopping.',
    evening: 'Akihabara arcades and multi-floor shops. Dinner at anime-themed restaurant or Ichiran Ramen.',
    late_night: 'Optional: Akihabara is fun until late.',
    notes: 'Senso-ji is free. Book capybara cafe in advance. Brother will want hours in Akihabara.',
    backup_plan: 'Add Tokyo Skytree if time allows — nearby Asakusa.',
    transport_notes: 'Asakusa line from Shibuya, then subway to Akihabara.'
  },
  {
    id: 'd4', trip_id: 'trip-1', date: '2026-06-14', day_number: 4,
    title: 'PokePark KANTO + Shinjuku Evening',
    city: 'Tokyo',
    morning: 'Early arrival at PokePark KANTO — get there for opening. Pre-booked timed entry.',
    afternoon: 'Continue in PokePark, collect all stamps, Pokemon Center merchandise shopping.',
    evening: 'Shinkansen-speed to Shinjuku: Omoide Yokocho for yakitori (adults). Kabukicho lights.',
    late_night: 'Walk through Shinjuku station area — watch the crowds.',
    notes: 'PokePark will be busy — have tickets on phone. Wear comfortable shoes for walking.',
    backup_plan: 'If PokePark runs shorter than expected, Shinjuku Gyoen is beautiful in afternoon.',
    transport_notes: 'PokePark is in Shibuya area. Train to Shinjuku from Shibuya — 5 min.'
  },
  {
    id: 'd5', trip_id: 'trip-1', date: '2026-06-15', day_number: 5,
    title: 'Shimokitazawa Vintage + Baseball',
    city: 'Tokyo',
    morning: 'Shimokitazawa: vintage denim, vinyl records, indie cafes. Dad\'s dream neighborhood.',
    afternoon: 'Head back to hotel to rest before evening game. Early dinner near Tokyo Dome.',
    evening: 'Baseball game at Tokyo Dome — Giants or Swallows. Incredible atmosphere, great food stalls.',
    late_night: 'Post-game drinks at nearby izakaya.',
    notes: 'Shimokitazawa is 10 min from Shibuya by Keio Inokashira Line. Baseball tickets booked in advance.',
    backup_plan: 'If baseball is sold out, karaoke instead.',
    transport_notes: 'Shimokitazawa by Keio line. Tokyo Dome by Chuo line to Suidobashi.'
  },
  {
    id: 'd6', trip_id: 'trip-1', date: '2026-06-16', day_number: 6,
    title: 'Shinkansen to Osaka + Dotonbori Food Crawl',
    city: 'Osaka',
    morning: 'Pack up and check out Tokyo hotel. Shinkansen from Shinagawa to Shin-Osaka (~2h30m).',
    afternoon: 'Check in Osaka hotel in Namba. Explore Namba Walk underground shopping.',
    evening: 'Dotonbori food crawl: takoyaki, ramen, kushikatsu, crab legs. Walk along canal.',
    late_night: 'Osaka is lively late — walk around Shinsaibashi.',
    notes: 'Reserve Shinkansen seats in advance (JR Pass). Window seat on the right for Fuji views.',
    backup_plan: 'American Village in Shinsaibashi if shopping needed.',
    transport_notes: 'JR Pass + reservation: Shinagawa → Shin-Osaka Nozomi or Hikari. ~2h30m.'
  },
  {
    id: 'd7', trip_id: 'trip-1', date: '2026-06-17', day_number: 7,
    title: 'Universal Studios Japan — All Day',
    city: 'Osaka',
    morning: 'Early entry to USJ — arrive 30 min before gates open. Super Nintendo World first!',
    afternoon: 'Harry Potter World, Minion Park. Use Express Pass to skip lines for big rides.',
    evening: 'Stay for parades and night shows. Dinner at the park.',
    late_night: 'Exhausted return to hotel. Post-USJ convenience store run.',
    notes: 'Buy Express Pass well in advance — sells out completely. Check USJ app for wait times.',
    backup_plan: 'If rained out, some indoor attractions still operate. Have poncho.',
    transport_notes: 'JR Yumesaki line from Shin-Osaka or Namba. Or USJ direct bus from Namba.'
  },
  {
    id: 'd8', trip_id: 'trip-1', date: '2026-06-18', day_number: 8,
    title: 'Hiroshima Day Trip',
    city: 'Hiroshima',
    morning: 'Early Shinkansen from Shin-Osaka to Hiroshima (~1h30m). Peace Memorial Museum first (emotionally prepare).',
    afternoon: 'A-Bomb Dome, Peace Park. Ferry to Miyajima Island. Floating torii gate.',
    evening: 'Walk Miyajima village, feed deer, try momiji manju (maple leaf cakes). Shinkansen back to Osaka.',
    late_night: 'Back in Osaka ~8-9pm. Kuromon area dinner.',
    notes: 'Bring tissues for the Peace Museum. This is a powerful day. Allow 3+ hours in Hiroshima.',
    backup_plan: 'Hiroshima-style okonomiyaki for lunch — very different from Osaka style.',
    transport_notes: 'JR Pass covers Shinkansen + ferry to Miyajima. Round trip ~3h each way.'
  },
  {
    id: 'd9', trip_id: 'trip-1', date: '2026-06-19', day_number: 9,
    title: 'Osaka to Kyoto + Fushimi Inari',
    city: 'Kyoto',
    morning: 'Check out Osaka hotel. Shinkansen from Shin-Osaka to Kyoto (~15 min). Check in.',
    afternoon: 'Fushimi Inari Taisha — walk through the famous orange torii gates. Go up as high as energy allows.',
    evening: 'Gion District evening stroll. Hanamikoji Street for geisha spotting. Dinner in Gion.',
    late_night: 'Quiet Kyoto night — very different vibe from Tokyo/Osaka.',
    notes: 'Fushimi Inari is always open, free entry. The full hike to the summit takes ~2 hours.',
    backup_plan: 'If too tired, just the lower torii section is the most photogenic anyway.',
    transport_notes: 'JR line from Kyoto Station to Inari Station (10 min, JR Pass covers).'
  },
  {
    id: 'd10', trip_id: 'trip-1', date: '2026-06-20', day_number: 10,
    title: 'Kyoto Temple Day',
    city: 'Kyoto',
    morning: 'Kinkaku-ji (Golden Pavilion) — go early at opening to avoid bus tours.',
    afternoon: 'Ryoanji Rock Garden (nearby). Nijo Castle — nightingale floors and beautiful gardens.',
    evening: 'Nishiki Market for snacks and shopping. Kaiseki dinner or conveyor sushi.',
    late_night: 'Evening walk along Kamogawa River.',
    notes: 'Kinkaku-ji entrance ¥500, Ryoanji ¥600, Nijo Castle ¥1,300. Budget ~¥2,500/person.',
    backup_plan: 'Daitoku-ji temple complex if Kinkaku-ji too crowded.',
    transport_notes: 'City bus 205 is the classic Kyoto loop. Day pass ~¥700 is great value.'
  },
  {
    id: 'd11', trip_id: 'trip-1', date: '2026-06-21', day_number: 11,
    title: 'Family Split — Nara vs Spa Day',
    city: 'Kyoto',
    morning: 'Option A — Nara day trip: bullet train or JR Nara Line (45 min). Deer park, Todai-ji Great Buddha.',
    afternoon: 'Option A continues. Option B — Spa/onsen day in Kyoto or Arashiyama area.',
    evening: 'Regroup in Kyoto for final Kyoto dinner. Try Kyoto-style kaiseki cuisine.',
    late_night: 'Quiet evening, pack for tomorrow\'s move.',
    notes: 'Great day for the family to split by interest. Nara can be done in a half-day.',
    backup_plan: 'Kyoto Imperial Palace if Nara seems too rushed.',
    transport_notes: 'JR Nara Line from Kyoto Station to Nara. 45-75 min depending on train type.'
  },
  {
    id: 'd12', trip_id: 'trip-1', date: '2026-06-22', day_number: 12,
    title: 'Arashiyama + Return to Tokyo',
    city: 'Tokyo',
    morning: 'Arashiyama bamboo grove early (7am for empty paths). Tenryu-ji garden. Monkey Park optional.',
    afternoon: 'Shinkansen from Kyoto back to Tokyo (Shinagawa). Check in final Tokyo hotel.',
    evening: 'Rest after travel. Simple dinner near hotel. Planning final shopping list.',
    late_night: 'Early-ish night — big final shopping day tomorrow.',
    notes: 'Arashiyama is gorgeous but VERY crowded by 10am. Early morning is essential.',
    backup_plan: 'Bamboo grove → directly to station if time is tight.',
    transport_notes: 'Sagano/JR line to Arashiyama. Then Kyoto Station to Tokyo via Shinkansen. ~2h30m.'
  },
  {
    id: 'd13', trip_id: 'trip-1', date: '2026-06-23', day_number: 13,
    title: 'Final Tokyo Day — Shopping + Golden Gai',
    city: 'Tokyo',
    morning: 'Final shopping sweep: Shibuya/Harajuku for last-minute finds. Don Quijote for snacks.',
    afternoon: 'Shinjuku: Isetan department store for food hall treats. Pack suitcases.',
    evening: 'Adults: Golden Gai bar-hopping. Teens: nearby izakaya or ramen.',
    late_night: 'Last ramen in Japan. Soak in the city one final time.',
    notes: 'Set aside ¥30,000-50,000 budget per person for final shopping day.',
    backup_plan: 'Ueno Ameyoko market for cheap last-minute souvenirs.',
    transport_notes: 'All Shinjuku/Shibuya area — walkable or quick subway.'
  },
  {
    id: 'd14', trip_id: 'trip-1', date: '2026-06-24', day_number: 14,
    title: 'Departure Day',
    city: 'Tokyo',
    morning: 'Check out hotel. Head to Narita or Haneda airport with plenty of time.',
    afternoon: 'Airport duty-free: last chance for sake, Kit-Kats, cosmetics. Use remaining yen.',
    evening: 'Flight home. Post-Japan depression begins.',
    late_night: 'In the air over the Pacific.',
    notes: 'Book Narita Express or Airport Limousine Bus tickets online in advance. Allow 3h for international flights.',
    backup_plan: 'N/A — must make the flight.',
    transport_notes: 'Narita Express (NEX) from Shinjuku: ~1h20m. Budget ¥3,070/person.'
  },
]

export const BOOKINGS: Booking[] = [
  {
    id: 'b1', trip_id: 'trip-1',
    title: 'PokePark KANTO — Tickets',
    category: 'attraction', due_date: '2026-04-15',
    booking_window_note: 'Opens April 2026. Expected to sell out within hours of launch.',
    official_url: 'https://www.pokemon.co.jp/corporate/en/',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Need 5 tickets. Monitor Pokemon official site daily. Set phone alarm for release date.',
    urgency: 'urgent'
  },
  {
    id: 'b2', trip_id: 'trip-1',
    title: 'Universal Studios Japan — Express Pass',
    category: 'attraction', due_date: '2026-05-01',
    booking_window_note: 'Express Passes sell out 2-3 months in advance for peak summer season.',
    official_url: 'https://www.usj.co.jp/web/en/us',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Buy Express Pass 7 (covers all major attractions). ~¥10,000/person. Essential for June.',
    urgency: 'urgent'
  },
  {
    id: 'b3', trip_id: 'trip-1',
    title: 'Universal Studios Japan — Entry Tickets',
    category: 'attraction', due_date: '2026-05-01',
    booking_window_note: 'Buy with Express Pass. Better value when bundled.',
    official_url: 'https://www.usj.co.jp/web/en/us',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: '5 adult/young adult tickets. ~¥8,600 adult, ¥5,600 child. Check for family packages.',
    urgency: 'urgent'
  },
  {
    id: 'b4', trip_id: 'trip-1',
    title: 'Tokyo Hotel — First Leg (Jun 11-16)',
    category: 'hotel', due_date: '2026-04-30',
    booking_window_note: 'June is peak season in Tokyo. Book by end of April for best rates.',
    official_url: 'https://www.booking.com',
    status: 'in_progress', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Looking at Shibuya Excel or Dormy Inn Harajuku. Need 5 beds or 2-3 rooms.',
    urgency: 'soon'
  },
  {
    id: 'b5', trip_id: 'trip-1',
    title: 'Osaka Hotel (Jun 16-19)',
    category: 'hotel', due_date: '2026-04-30',
    booking_window_note: 'Namba area hotels book up fast in June.',
    official_url: 'https://www.booking.com',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Namba location preferred. Cross Hotel or Dormy Inn Namba look good.',
    urgency: 'soon'
  },
  {
    id: 'b6', trip_id: 'trip-1',
    title: 'Kyoto Hotel (Jun 19-22)',
    category: 'hotel', due_date: '2026-04-30',
    booking_window_note: 'Kyoto in June fills up fast — cherry blossom late lingerers and early summer.',
    official_url: 'https://www.booking.com',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Gion or Kawaramachi area preferred. Granvia is convenient from station.',
    urgency: 'soon'
  },
  {
    id: 'b7', trip_id: 'trip-1',
    title: 'Tokyo Return Hotel (Jun 22-24)',
    category: 'hotel', due_date: '2026-05-15',
    booking_window_note: 'Less urgent — flexible on neighborhood.',
    official_url: 'https://www.booking.com',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Shinjuku preferred for easy airport access. Keio Plaza or similar.',
    urgency: 'normal'
  },
  {
    id: 'b8', trip_id: 'trip-1',
    title: 'JR Pass — 14 Day',
    category: 'transport', due_date: '2026-05-01',
    booking_window_note: 'Must purchase before arriving in Japan. Buy 2-4 weeks before departure.',
    official_url: 'https://www.japanrailpass.net/en/',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: '14-day ordinary pass: ~¥50,000/person (5 passes = ¥250,000). Compare with individual shinkansen costs first.',
    urgency: 'soon'
  },
  {
    id: 'b9', trip_id: 'trip-1',
    title: 'Shinkansen Seat Reservations',
    category: 'transport', due_date: '2026-05-15',
    booking_window_note: 'Can reserve with JR Pass. Nozomi trains NOT covered by JR Pass.',
    official_url: 'https://www.japanrailpass.net/en/use.html',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Reserve all 5 legs: Tokyo-Osaka, Osaka-Hiroshima (x2), Osaka-Kyoto, Kyoto-Tokyo. Window seats D/E for Fuji view.',
    urgency: 'soon'
  },
  {
    id: 'b10', trip_id: 'trip-1',
    title: 'Capybara Cafe Reservation',
    category: 'experience', due_date: '2026-05-20',
    booking_window_note: 'Limited slots — book 3-4 weeks ahead.',
    official_url: 'https://www.google.com/search?q=capybara+cafe+tokyo',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Research best capybara cafe in Tokyo (several options). Check if Brother qualifies for age requirements.',
    urgency: 'soon'
  },
  {
    id: 'b11', trip_id: 'trip-1',
    title: 'teamLab Planets Tickets',
    category: 'attraction', due_date: '2026-05-01',
    booking_window_note: 'Timed entry only — book 2-3 months in advance for June slots.',
    official_url: 'https://planets.teamlab.art/tokyo/',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: '5 tickets ~¥3,200/person adult. Choose morning time slot for June visit.',
    urgency: 'soon'
  },
  {
    id: 'b12', trip_id: 'trip-1',
    title: 'Baseball Game Tickets',
    category: 'experience', due_date: '2026-05-15',
    booking_window_note: 'Can usually buy 1-2 months out, not urgent.',
    official_url: 'https://www.giants.jp/en/',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Yomiuri Giants at Tokyo Dome preferred. Check schedule for June 15 game.',
    urgency: 'normal'
  },
  {
    id: 'b13', trip_id: 'trip-1',
    title: 'Hiroshima Peace Museum Entry',
    category: 'attraction', due_date: '2026-05-15',
    booking_window_note: 'Timed entry recommended but not always required.',
    official_url: 'https://hpmmuseum.jp/?lang=eng',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Entry ¥200/adult. Small fee but extremely powerful experience. Allow 2-3 hours.',
    urgency: 'normal'
  },
  {
    id: 'b14', trip_id: 'trip-1',
    title: 'Key Restaurant Reservations (Kyoto)',
    category: 'restaurant', due_date: '2026-05-20',
    booking_window_note: 'Popular Kyoto kaiseki restaurants fill up weeks out.',
    official_url: 'https://tableall.com/en/',
    status: 'not_started', confirmation_number: '',
    payment_status: 'unpaid',
    notes: 'Use Tableall or Tablecheck for English restaurant reservations. Look at Nakamura, Mishima-tei, or similar.',
    urgency: 'normal'
  },
]

export const TRANSPORT_LEGS: TransportLeg[] = [
  {
    id: 't1', trip_id: 'trip-1', date: '2026-06-16',
    from_city: 'Tokyo', to_city: 'Osaka',
    mode: 'shinkansen',
    station_from: 'Shinagawa Station', station_to: 'Shin-Osaka Station',
    duration: '2h 30m', pass_coverage: true, reserved_seat: false,
    notes: 'Hikari shinkansen (JR Pass covers, not Nozomi). Aim for morning departure ~9-10am. Right side seats (D/E) for Mt. Fuji views around Shin-Fuji station.'
  },
  {
    id: 't2', trip_id: 'trip-1', date: '2026-06-18',
    from_city: 'Osaka', to_city: 'Hiroshima',
    mode: 'shinkansen',
    station_from: 'Shin-Osaka Station', station_to: 'Hiroshima Station',
    duration: '1h 30m', pass_coverage: true, reserved_seat: false,
    notes: 'Day trip outbound. Early morning departure recommended to maximize Hiroshima time.'
  },
  {
    id: 't3', trip_id: 'trip-1', date: '2026-06-18',
    from_city: 'Hiroshima', to_city: 'Osaka',
    mode: 'shinkansen',
    station_from: 'Hiroshima Station', station_to: 'Shin-Osaka Station',
    duration: '1h 30m', pass_coverage: true, reserved_seat: false,
    notes: 'Return from day trip. Evening departure ~7-8pm after Miyajima.'
  },
  {
    id: 't4', trip_id: 'trip-1', date: '2026-06-19',
    from_city: 'Osaka', to_city: 'Kyoto',
    mode: 'shinkansen',
    station_from: 'Shin-Osaka Station', station_to: 'Kyoto Station',
    duration: '15 min', pass_coverage: true, reserved_seat: false,
    notes: 'Quick hop. JR Pass valid. Alternatively, regular JR Kyoto Line from Osaka is ~30min.'
  },
  {
    id: 't5', trip_id: 'trip-1', date: '2026-06-22',
    from_city: 'Kyoto', to_city: 'Tokyo',
    mode: 'shinkansen',
    station_from: 'Kyoto Station', station_to: 'Shinagawa Station',
    duration: '2h 15m', pass_coverage: true, reserved_seat: false,
    notes: 'Midday departure recommended, afternoon arrival Tokyo. Reserve seats.'
  },
]

export const NOTES: Note[] = [
  {
    id: 'n1', trip_id: 'trip-1', section: 'flights',
    title: 'Flight Information',
    content: `Outbound: Jun 11, 2026 — Check airline for flight number and times once booked.
Return: Jun 24, 2026 — Evening departure from Narita or Haneda.

Airlines to check: ANA, JAL, United, Delta for US routes. Usually 13-14 hour direct flights.

Narita Airport (NRT): Farther from central Tokyo (~60-90 min). Narita Express (NEX) recommended with luggage.
Haneda Airport (HND): Closer to Tokyo (~30-45 min). Better if you can find good fares.

At the airport:
- Pick up Suica card at airport machines (add ~¥2,000 to start)
- Activate JR Pass at airport JR office
- Get pocket WiFi if not using eSIM
- Exchange some yen (~¥50,000/person starting cash recommended)`,
    created_by: 'Me'
  },
  {
    id: 'n2', trip_id: 'trip-1', section: 'packing',
    title: 'Packing List',
    content: `CLOTHING:
- Comfortable walking shoes (will walk 15,000-25,000 steps/day)
- Light layers (June = warm, but indoor AC is strong)
- Rain jacket / compact umbrella (June is rainy season)
- Slip-on shoes ideal for temple visits (remove shoes frequently)
- One nice dinner outfit for kaiseki

TECH & DOCS:
- Passport (valid 6+ months past travel date)
- Travel insurance documents
- Printed hotel confirmations
- eSIM or pocket WiFi reservation
- Power bank (portable charger)
- Japan plug adapter (Type A — same as US, no adapter needed!)
- Universal outlet adapter just in case

HEALTH & COMFORT:
- Motion sickness pills (for shinkansen if needed)
- Medications in carry-on
- Blister patches / moleskin (essential)
- Cooling towel or small hand fan (June heat)
- Tissues (some bathrooms have no paper towels)
- Hand sanitizer

MONEY:
- Notify bank of travel before leaving
- Have at least 2 credit cards
- Cash: Japan is still heavily cash-based outside cities
- Bring a coin purse — lots of coin transactions`,
    created_by: 'Me'
  },
  {
    id: 'n3', trip_id: 'trip-1', section: 'airport',
    title: 'Airport Arrival Tips',
    content: `NARITA AIRPORT ARRIVAL:
1. Immigration & Customs: Allow 45-90 min. Have address of first hotel written down.
2. Baggage claim: Terminal 1 or 2 (check ticket). Take your time.
3. Ground floor: Suica machines, currency exchange, SIM card shops, JR Pass activation.

GETTING TO TOKYO FROM NARITA:
Option A — Narita Express (NEX): ~¥3,070/person. Direct to Shinjuku/Shibuya. ~90 min. Best with luggage.
Option B — Limousine Bus: ~¥3,200/person. Door-to-door hotel area. 90-120 min depending on traffic.
Option C — Keisei Skyliner: ~¥2,520/person. Fastest (41 min to Nippori), then local train.

FIRST DAY TIP: Book airport transport in advance online. Much easier than figuring it out jet-lagged.

HANEDA AIRPORT:
Tokyo Monorail or Keikyu Line to central Tokyo. ~30 min, ~¥500-700/person.`,
    created_by: 'Me'
  },
  {
    id: 'n4', trip_id: 'trip-1', section: 'shopping',
    title: 'Shopping & Tax-Free Tips',
    content: `TAX-FREE SHOPPING:
- Foreign visitors get 10% consumption tax refunded on purchases over ¥5,000 at most major stores
- Show passport at checkout — they'll process immediately
- Common tax-free stores: Don Quijote, department stores, Yodobashi Camera, Bic Camera

BEST SHOPPING SPOTS:
Tokyo:
- Harajuku / Omotesando: Fashion, streetwear, international brands
- Shibuya 109: Teen/young adult fashion
- Akihabara: Electronics, anime, manga
- Shimokitazawa: Vintage clothing, vinyl records
- Shinjuku Isetan: Department store food hall (basement)

Osaka:
- Dotonbori: Souvenirs, food
- Namba Walk: Accessible underground mall
- Shinsaibashi: Fashion district

Kyoto:
- Nishiki Market: Kyoto food specialties
- Arashiyama: Bamboo crafts, matcha treats

BUDGET SOUVENIRS:
- Kit-Kat unique flavors (matcha, sakura, wasabi) at convenience stores
- Dagashi (cheap traditional candy) at specialty shops
- 100 yen shops (Daiso, Seria) for small gifts
- Omamori lucky charms at temples (¥500-800)`,
    created_by: 'Me'
  },
  {
    id: 'n5', trip_id: 'trip-1', section: 'money',
    title: 'Money & Payments',
    content: `CASH IS KING:
Japan is still heavily cash-based, especially:
- Small restaurants, ramen shops
- Temples and shrines
- Local markets
- Taxis

RECOMMENDED CASH:
- Budget ¥10,000-15,000 per person per day for comfort
- Total trip cash per person: ~¥150,000-200,000
- Withdraw at 7-Eleven or Japan Post ATMs (accept foreign cards)

SUICA / IC CARDS:
- Get Suica at airport or train station
- Add money at any train station machine
- Use for: trains, buses, 7-Eleven, vending machines, some restaurants
- Minimum ¥2,000 initial deposit

CREDIT CARDS:
- Mastercard and Visa accepted at most hotels and department stores
- Amex less commonly accepted
- Notify your bank BEFORE you leave to prevent fraud blocks

CURRENCY EXCHANGE:
- Airport: Reasonable rates but not the best
- 7-Eleven ATM: Good rates, no fee from ATM side
- Post Office ATMs: Also good
- Avoid airport currency kiosks labeled "currency exchange" — poor rates`,
    created_by: 'Me'
  },
  {
    id: 'n6', trip_id: 'trip-1', section: 'etiquette',
    title: 'Japanese Etiquette Guide',
    content: `ESSENTIAL RULES:

Trains & Public Transport:
- No talking on phone on trains (silent mode)
- No eating on local trains (Shinkansen is fine)
- Board in orderly lines marked on the platform
- Give up priority seats for elderly/pregnant/disabled
- Keep voice low at all times

Restaurants:
- Say "Irasshaimase" is a greeting — no response needed, just nod
- "Itadakimasu" before eating (gives thanks)
- "Gochisousama deshita" when finished (thanks for the meal)
- Don't tip — it can be considered rude
- Slurping noodles is totally fine and appreciated
- Cash preferred at smaller establishments

Temples & Shrines:
- Be respectful and quiet
- Wash hands at the temizuya (purification fountain) before entering
- Photography: check signs, sometimes restricted inside
- Don't step on the center of the entrance — reserved for gods

General:
- Remove shoes when entering homes and some traditional restaurants
- Don't walk and eat (except specific festivals/street food areas)
- Blowing nose in public: use a tissue discreetly
- Tattoos may restrict some onsen/bath entry
- Trash bins are rare — carry a bag for your waste`,
    created_by: 'Me'
  },
  {
    id: 'n7', trip_id: 'trip-1', section: 'emergency',
    title: 'Emergency Contacts & Info',
    content: `EMERGENCY NUMBERS:
- Police: 110
- Fire & Ambulance: 119
- Japan Coast Guard: 118
- Tourist Hotline (multilingual): 050-3816-2787 (24/7)

US EMBASSY TOKYO:
1-10-5 Akasaka, Minato, Tokyo
Tel: +81-3-3224-5000
Emergency: +81-3-3224-5000

TRAVEL INSURANCE:
- Keep insurance card and policy number accessible
- Photograph all insurance docs and save offline
- Japan has excellent hospitals — seek help if needed

IMPORTANT HOSPITALS:
- International Medical Center of Japan (Tokyo)
- St. Luke's International Hospital, Tokyo
- AMDA International Medical Information Center: 03-5285-8088

MEDICATIONS:
- Some common medications (Sudafed, Adderall) are restricted in Japan
- Bring prescription in original bottle with doctor's note
- Over-the-counter medications available at drugstores (Matsumoto Kiyoshi)

IF SOMETHING GOES WRONG:
- Contact hotel front desk first — they're very helpful
- Use Google Translate camera mode for signage
- Japan is extremely safe — crime rates are very low`,
    created_by: 'Me'
  },
  {
    id: 'n8', trip_id: 'trip-1', section: 'souvenirs',
    title: 'Souvenir Shopping Guide',
    content: `BEST SOUVENIR IDEAS:

Food:
- Matcha Kit-Kats and unique Japanese Kit-Kat flavors
- Wagashi (traditional Japanese sweets)
- Soy sauce / wasabi kits from specialty stores
- Premium Japanese teas from Kyoto
- Yatsuhashi from Kyoto (cinnamon rice crackers)

Crafts & Art:
- Furoshiki wrapping cloths
- Hand-painted fans (sensu)
- Japanese ceramics from Kyoto markets
- Noren fabric door curtains
- Woodblock print postcards

Anime / Pop Culture:
- Pokemon cards (Japan-exclusive sets)
- Ghibli merchandise from Ghibli Museum shop
- Sanrio / Hello Kitty items
- Limited edition figures from Akihabara

Personal Items:
- Japanese skincare products (Hada Labo, Shiseido)
- Unique Band-Aids / stationery from Tokyu Hands
- Omamori lucky charms from specific temples

BUDGET PLANNING:
- Budget ¥5,000-10,000 per person for gifts
- Don't buy at Narita airport — overpriced
- Best value at Don Quijote and 100 yen stores
- Unique finds: local craft markets in Kyoto`,
    created_by: 'Me'
  },
  {
    id: 'n9', trip_id: 'trip-1', section: 'misc',
    title: 'Miscellaneous Tips',
    content: `CONNECTIVITY:
- Best option: eSIM from Airalo or Ubigi (~$30 for 14 days, 10GB)
- Pocket WiFi: Good for groups sharing one device (~¥800/day, rent at airport)
- Download offline maps before leaving: Google Maps, Maps.me
- Download Navitime Japan (best transit app)
- Download Google Translate + Japanese language pack offline

APPS TO INSTALL:
- Google Maps (offline Tokyo, Osaka, Kyoto)
- Navitime Japan — best train route finder
- Tabelog — restaurant finder/reviews (Google Translate the reviews)
- Google Translate — camera mode for menus
- Uber Japan / GO taxi app
- PokePark app (download before arriving in Japan)
- Weather app — check rainy season patterns

RAINY SEASON (TSUYU):
- Japan's rainy season is June–July
- Pack a compact umbrella or buy a cheap one at convenience store
- Humidity will be high — pack light breathable clothes
- Rain doesn't cancel anything — have ponchos for USJ

USEFUL JAPANESE PHRASES:
- Sumimasen (excuse me/sorry) — use constantly
- Arigatou gozaimasu (thank you very much)
- Eigo ga hanasemasu ka? (Can you speak English?)
- Kore wa ikura desu ka? (How much is this?)
- Toire wa doko desu ka? (Where is the bathroom?)
- Kore o kudasai (I'll have this one — point at menu)`,
    created_by: 'Me'
  },
  {
    id: 'n10', trip_id: 'trip-1', section: 'checklist',
    title: 'Pre-Trip Checklist',
    content: `BOOKING TASKS:
[ ] Book international flights
[ ] Book PokePark KANTO tickets (urgent — opens April 2026)
[ ] Book USJ Express Pass + Entry Tickets
[ ] Book Tokyo Hotel 1st leg (Jun 11-16)
[ ] Book Osaka Hotel (Jun 16-19)
[ ] Book Kyoto Hotel (Jun 19-22)
[ ] Book Tokyo Hotel 2nd leg (Jun 22-24)
[ ] Purchase JR Pass (14-day, 5 passes)
[ ] Reserve Shinkansen seats
[ ] Book Capybara Cafe reservation
[ ] Book teamLab Planets tickets
[ ] Book Baseball game tickets

TECH SETUP:
[ ] Set up eSIM (Airalo/Ubigi) or order Pocket WiFi
[ ] Download Google Maps offline (Tokyo, Osaka, Kyoto, Hiroshima)
[ ] Download Navitime Japan app
[ ] Download Google Translate + Japanese language pack
[ ] Install Tabelog app
[ ] Download PokePark official app
[ ] Set up IC Card (Suica/PASMO/ICOCA) knowledge

DOCUMENTS:
[ ] Verify passport validity (6+ months past Jun 24)
[ ] Travel insurance purchased
[ ] Photo copies of all passports saved offline
[ ] Hotel confirmations saved offline
[ ] Emergency contacts list created
[ ] Medication prescriptions + doctor notes

FINANCIAL:
[ ] Notify all banks of Japan travel dates
[ ] Research best cash withdrawal strategy (7-Eleven ATM)
[ ] Exchange initial cash or plan for airport exchange
[ ] Set up IC Card budget plan

HEALTH:
[ ] Check vaccine requirements (none currently for Japan)
[ ] Prescription medications stocked
[ ] Bring any restricted medication documentation`,
    created_by: 'Me'
  },
]

export const FOOD_PLACES: FoodPlace[] = [
  {
    id: 'f1', trip_id: 'trip-1', name: 'Ichiran Ramen Shibuya',
    city: 'Tokyo', neighborhood: 'Shibuya',
    cuisine: 'Ramen', meal_type: 'dinner',
    price_range: '¥¥', notes: 'Solo booth ramen concept. Customize your broth. Perfect for the whole family.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Udagawacho, Shibuya City, Tokyo', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Me'
  },
  {
    id: 'f2', trip_id: 'trip-1', name: 'Gonpachi Nishi-Azabu',
    city: 'Tokyo', neighborhood: 'Nishi-Azabu',
    cuisine: 'Japanese Izakaya', meal_type: 'dinner',
    price_range: '¥¥¥', notes: 'Kill Bill restaurant inspiration! Great atmosphere, yakitori, soba. Make reservation.',
    reservation_needed: true, reservation_status: 'not_started',
    address: '1-13-11 Nishiazabu, Minato City, Tokyo', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Me'
  },
  {
    id: 'f3', trip_id: 'trip-1', name: 'Aoi Marushin',
    city: 'Tokyo', neighborhood: 'Asakusa',
    cuisine: 'Tempura', meal_type: 'lunch',
    price_range: '¥¥', notes: 'Legendary Asakusa tempura set lunch. Line out the door for good reason. Go early.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: '1-4-4 Asakusa, Taito City, Tokyo', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Me'
  },
  {
    id: 'f4', trip_id: 'trip-1', name: 'Ichiran Ramen Dotonbori',
    city: 'Osaka', neighborhood: 'Dotonbori',
    cuisine: 'Ramen', meal_type: 'dinner',
    price_range: '¥¥', notes: 'The Osaka branch of the famous solo-booth ramen. Right on Dotonbori strip.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Dotonbori, Chuo Ward, Osaka', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Me'
  },
  {
    id: 'f5', trip_id: 'trip-1', name: 'Takoyaki — Dotonbori Street Food',
    city: 'Osaka', neighborhood: 'Dotonbori',
    cuisine: 'Street Food', meal_type: 'snack',
    price_range: '¥', notes: 'Multiple stands on Dotonbori. Watch the balls being made. Torch-topped at Ippei-chan.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Dotonbori, Chuo Ward, Osaka', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Me'
  },
  {
    id: 'f6', trip_id: 'trip-1', name: 'Kara-age Fried Chicken Spots',
    city: 'Tokyo', neighborhood: 'Akihabara',
    cuisine: 'Japanese Comfort', meal_type: 'snack',
    price_range: '¥', notes: 'Japanese-style fried chicken — lighter and crispier than American style. Great street food.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Akihabara area, Tokyo', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Brother'
  },
  {
    id: 'f7', trip_id: 'trip-1', name: 'Kura Sushi Conveyor Belt',
    city: 'Tokyo', neighborhood: 'Shibuya',
    cuisine: 'Sushi', meal_type: 'lunch',
    price_range: '¥¥', notes: 'Fun conveyor belt sushi with arcade games for collecting plates. Kids love it.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Multiple locations Tokyo', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Brother'
  },
  {
    id: 'f8', trip_id: 'trip-1', name: 'Omoide Yokocho Yakitori',
    city: 'Tokyo', neighborhood: 'Shinjuku',
    cuisine: 'Yakitori', meal_type: 'dinner',
    price_range: '¥¥', notes: 'Tiny smoky yakitori bars in Memory Lane. Adults only atmosphere but unforgettable.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'West Shinjuku, Shinjuku City', status: 'want_to',
    age_restriction: 'adult_only', added_by: 'Dad'
  },
  {
    id: 'f9', trip_id: 'trip-1', name: 'Golden Gai Bar Hopping',
    city: 'Tokyo', neighborhood: 'Shinjuku',
    cuisine: 'Bar / Cocktails', meal_type: 'bar',
    price_range: '¥¥', notes: 'Tiny themed bars, 6 alleys of them. Cover charge ~¥500-1000/bar. Adults only.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Kabukicho, Shinjuku City', status: 'want_to',
    age_restriction: 'adult_only', added_by: 'Me'
  },
  {
    id: 'f10', trip_id: 'trip-1', name: 'Nishiki Market Snacking',
    city: 'Kyoto', neighborhood: 'Downtown',
    cuisine: 'Market / Street Food', meal_type: 'snack',
    price_range: '¥', notes: 'Street food crawl through the narrow market: pickled veg, grilled tofu, Japanese omelette.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Nishiki Market, Nakagyo Ward, Kyoto', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Mom'
  },
  {
    id: 'f11', trip_id: 'trip-1', name: 'Matcha Experience Cafe — Kyoto',
    city: 'Kyoto', neighborhood: 'Gion',
    cuisine: 'Cafe / Tea', meal_type: 'snack',
    price_range: '¥¥', notes: 'Authentic matcha whisked tableside with wagashi. Several options around Gion and Arashiyama.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Gion area, Higashiyama Ward, Kyoto', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Mom'
  },
  {
    id: 'f12', trip_id: 'trip-1', name: 'Kushikatsu at Kushikatsu Daruma',
    city: 'Osaka', neighborhood: 'Shinsekai',
    cuisine: 'Kushikatsu', meal_type: 'dinner',
    price_range: '¥¥', notes: 'Deep-fried skewers of everything. RULE: No double-dipping in the shared sauce.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Shinsekai, Naniwa Ward, Osaka', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Me'
  },
  {
    id: 'f13', trip_id: 'trip-1', name: 'Sapporo Ramen Yokocho',
    city: 'Tokyo', neighborhood: 'Shinjuku',
    cuisine: 'Ramen', meal_type: 'dinner',
    price_range: '¥¥', notes: 'Collection of ramen shops. Try Sapporo-style miso ramen with butter corn.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Nishi-Shinjuku, Shinjuku City', status: 'want_to' as const,
    age_restriction: 'family_friendly', added_by: 'Me'
  },
  {
    id: 'f14', trip_id: 'trip-1', name: 'Hiroshima Okonomiyaki',
    city: 'Hiroshima', neighborhood: 'Central',
    cuisine: 'Okonomiyaki', meal_type: 'lunch',
    price_range: '¥¥', notes: 'Hiroshima-style is layered (not mixed), with soba noodles inside. Very different from Osaka style.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Okonomimura Building, Naka Ward, Hiroshima', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Me'
  },
  {
    id: 'f15', trip_id: 'trip-1', name: 'Wagyu Beef Skewer at Kuromon Market',
    city: 'Osaka', neighborhood: 'Namba',
    cuisine: 'Wagyu / Skewer', meal_type: 'snack',
    price_range: '¥¥¥', notes: 'A5 wagyu skewer at the market stalls. Small but life-changing. Budget ~¥1,500-2,500.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Kuromon Ichiba Market, Chuo Ward, Osaka', status: 'want_to',
    age_restriction: 'family_friendly', added_by: 'Dad'
  },
  {
    id: 'f16', trip_id: 'trip-1', name: 'Apollo Plus Whisky Bar',
    city: 'Tokyo', neighborhood: 'Ginza',
    cuisine: 'Whisky Bar', meal_type: 'bar',
    price_range: '¥¥¥¥', notes: 'Exceptional Japanese whisky selection. Yamazaki, Hibiki, Nikka. Adults only special treat.',
    reservation_needed: true, reservation_status: 'not_started',
    address: 'Ginza, Chuo City, Tokyo', status: 'want_to',
    age_restriction: 'adult_only', added_by: 'Dad'
  },
  {
    id: 'f17', trip_id: 'trip-1', name: 'Harajuku Crepes',
    city: 'Tokyo', neighborhood: 'Harajuku',
    cuisine: 'Crepes / Dessert', meal_type: 'snack',
    price_range: '¥', notes: 'Rainbow/strawberry/matcha crepes folded into cones. The quintessential Harajuku experience.',
    reservation_needed: false, reservation_status: 'not_needed',
    address: 'Takeshita Street, Harajuku, Tokyo', status: 'must_do' as const,
    age_restriction: 'family_friendly', added_by: 'Sister'
  },
]
