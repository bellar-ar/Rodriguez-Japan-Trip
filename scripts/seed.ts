/**
 * Seed script for Trip Bento Supabase database.
 *
 * Usage:
 *   1. Make sure you have a .env.local file with Supabase credentials
 *   2. Run: npx ts-node scripts/seed.ts
 *   OR use tsx: npx tsx scripts/seed.ts
 */

import { createClient } from '@supabase/supabase-js'
import {
  TRIP, MEMBERS, CITY_STAYS, HOTELS,
  PLACES, DAY_PLANS, BOOKINGS, TRANSPORT_LEGS, NOTES, FOOD_PLACES
} from '../data/seed'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials. Create .env.local from .env.local.example')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function seed() {
  console.log('🌱 Seeding Trip Bento database...\n')

  // Trip
  console.log('📋 Inserting trip...')
  const { error: tripError } = await supabase.from('trips').upsert([TRIP])
  if (tripError) console.error('Trip error:', tripError)
  else console.log('  ✓ Trip inserted')

  // Members
  console.log('👥 Inserting members...')
  const { error: membersError } = await supabase.from('trip_members').upsert(MEMBERS)
  if (membersError) console.error('Members error:', membersError)
  else console.log(`  ✓ ${MEMBERS.length} members inserted`)

  // City Stays
  console.log('🏙️ Inserting city stays...')
  const { error: staysError } = await supabase.from('city_stays').upsert(CITY_STAYS)
  if (staysError) console.error('City stays error:', staysError)
  else console.log(`  ✓ ${CITY_STAYS.length} city stays inserted`)

  // Hotels
  console.log('🏨 Inserting hotels...')
  const { error: hotelsError } = await supabase.from('hotels').upsert(HOTELS)
  if (hotelsError) console.error('Hotels error:', hotelsError)
  else console.log(`  ✓ ${HOTELS.length} hotels inserted`)

  // Places
  console.log('📍 Inserting places...')
  const { error: placesError } = await supabase.from('places').upsert(PLACES)
  if (placesError) console.error('Places error:', placesError)
  else console.log(`  ✓ ${PLACES.length} places inserted`)

  // Day Plans
  console.log('📅 Inserting day plans...')
  const { error: dayPlansError } = await supabase.from('day_plans').upsert(DAY_PLANS)
  if (dayPlansError) console.error('Day plans error:', dayPlansError)
  else console.log(`  ✓ ${DAY_PLANS.length} day plans inserted`)

  // Bookings
  console.log('✅ Inserting bookings...')
  const { error: bookingsError } = await supabase.from('bookings').upsert(BOOKINGS)
  if (bookingsError) console.error('Bookings error:', bookingsError)
  else console.log(`  ✓ ${BOOKINGS.length} bookings inserted`)

  // Transport Legs
  console.log('🚄 Inserting transport legs...')
  const { error: transportError } = await supabase.from('transport_legs').upsert(TRANSPORT_LEGS)
  if (transportError) console.error('Transport error:', transportError)
  else console.log(`  ✓ ${TRANSPORT_LEGS.length} transport legs inserted`)

  // Notes
  console.log('📝 Inserting notes...')
  const { error: notesError } = await supabase.from('notes').upsert(NOTES)
  if (notesError) console.error('Notes error:', notesError)
  else console.log(`  ✓ ${NOTES.length} notes inserted`)

  // Food Places
  console.log('🍜 Inserting food places...')
  const { error: foodError } = await supabase.from('food_places').upsert(FOOD_PLACES)
  if (foodError) console.error('Food error:', foodError)
  else console.log(`  ✓ ${FOOD_PLACES.length} food places inserted`)

  console.log('\n✅ Seed complete!')
}

seed().catch(console.error)
