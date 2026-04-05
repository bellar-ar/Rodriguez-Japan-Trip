// Trip
export type Trip = {
  id: string
  name: string
  start_date: string
  end_date: string
  description: string
  created_at: string
}

// TripMember
export type TripMember = {
  id: string
  trip_id: string
  name: string
  role: string
  age_group: 'adult' | 'young_adult' | 'teen'
}

// CityStay
export type CityStay = {
  id: string
  trip_id: string
  city: string
  start_date: string
  end_date: string
  recommended_neighborhoods: string[]
  selected_neighborhood: string | null
  hotel_id: string | null
  booking_status: 'not_started' | 'researching' | 'booked' | 'confirmed'
  notes: string
}

// Hotel
export type Hotel = {
  id: string
  city_stay_id: string
  name: string
  neighborhood: string
  price_per_night: number
  total_price: number
  booking_url: string
  booking_status: 'not_started' | 'researching' | 'booked' | 'confirmed'
  confirmation_number: string
  notes: string
  station_distance_minutes: number
  // extended detail fields (optional for backwards compat)
  star_rating?: number
  price_level?: 'budget' | 'mid' | 'upscale' | 'luxury'
  vibe?: string
  amenities?: string[]
  best_for?: string
  pros?: string[]
  cons?: string[]
  custom?: boolean   // true = user-added via form
}

// Place
export type Place = {
  id: string
  trip_id: string
  name: string
  city: string
  neighborhood: string
  category: PlaceCategory
  subcategory: string
  address: string
  notes: string
  priority: 'must_do' | 'high' | 'medium' | 'low'
  reservation_needed: boolean
  booked: boolean
  planned_date: string | null
  status: 'must_do' | 'want_to' | 'maybe' | 'skip' | 'booked' | 'done'
  added_by: string
  age_restriction: 'none' | 'adult_only' | 'family_friendly'
}

export type PlaceCategory =
  | 'food' | 'cafe' | 'shopping' | 'sightseeing' | 'anime'
  | 'temple_shrine' | 'nightlife' | 'museum' | 'theme_park'
  | 'day_trip' | 'practical'

// PlaceVote
export type PlaceVote = {
  id: string
  place_id: string
  member_id: string
  vote: 'must_do' | 'want_to' | 'neutral' | 'skip'
}

// DayPlan
export type DayPlan = {
  id: string
  trip_id: string
  date: string
  day_number: number
  title: string
  city: string
  morning: string
  afternoon: string
  evening: string
  late_night: string
  notes: string
  backup_plan: string
  transport_notes: string
}

// Booking
export type Booking = {
  id: string
  trip_id: string
  title: string
  category: BookingCategory
  due_date: string | null
  booking_window_note: string
  official_url: string
  status: 'not_started' | 'in_progress' | 'booked' | 'confirmed' | 'paid'
  confirmation_number: string
  payment_status: 'unpaid' | 'partial' | 'paid'
  notes: string
  urgency: 'urgent' | 'soon' | 'normal'
}

export type BookingCategory =
  | 'attraction' | 'hotel' | 'transport' | 'restaurant' | 'experience' | 'misc'

// TransportLeg
export type TransportLeg = {
  id: string
  trip_id: string
  date: string
  from_city: string
  to_city: string
  mode: 'shinkansen' | 'train' | 'bus' | 'flight' | 'subway' | 'taxi'
  station_from: string
  station_to: string
  duration: string
  pass_coverage: boolean
  reserved_seat: boolean
  notes: string
}

// Note
export type Note = {
  id: string
  trip_id: string
  section: NoteSection
  title: string
  content: string
  created_by: string
}

export type NoteSection =
  | 'flights' | 'packing' | 'airport' | 'shopping' | 'money'
  | 'etiquette' | 'emergency' | 'souvenirs' | 'misc' | 'checklist'

// Food Place
export type FoodPlace = {
  id: string
  trip_id: string
  name: string
  city: string
  neighborhood: string
  cuisine: string
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'bar'
  price_range: '¥' | '¥¥' | '¥¥¥' | '¥¥¥¥'
  notes: string
  reservation_needed: boolean
  reservation_status: 'not_needed' | 'not_started' | 'booked' | 'confirmed'
  address: string
  status: 'must_do' | 'want_to' | 'booked' | 'done' | 'skip'
  age_restriction: 'none' | 'adult_only' | 'family_friendly'
  added_by: string
}
