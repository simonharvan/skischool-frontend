/**
 * Prices of a lesson by number of persons and duration in hours. 1 and 2 persons must match the public
 * price list (skischool-web, src/data/pricing.js); it has no price for 3 persons.
 */
export const priceList: Record<string, Record<string, number>> = {
  person_1: {
    hours_1: 35,
    hours_1_5: 50,
    hours_2: 65,
    hours_3: 90,
    hours_4: 120,
    hours_5: 150,
    hours_6: 180,
    hours_7: 200,
  },
  person_2: {
    hours_1: 50,
    hours_1_5: 60,
    hours_2: 75,
    hours_3: 100,
    hours_4: 130,
    hours_5: 155,
    hours_6: 180,
    hours_7: 200,
  },
  person_3: {
    hours_1: 55,
    hours_1_5: 68,
    hours_2: 81,
    hours_3: 106,
    hours_4: 133,
    hours_5: 160,
    hours_6: 181,
    hours_7: 207,
  },
}

/** Hourly rate for durations that are not in the price list. */
export const pricePerHour: Record<string, number> = { person_1: 35, person_2: 35, person_3: 30 }

/** What an instructor earns per taught hour (€). */
export const instructorPayoutPerHour = 10

/** The price list has no column for 4+ persons yet; the 3 persons column is used until decided. */
const PRICE_COLUMN_MAX_PERSONS = 3

export const durationToPrice = (hours: number, persons: number): number => {
  const column = Math.min(Math.max(Math.round(persons) || 1, 1), PRICE_COLUMN_MAX_PERSONS)
  const row = priceList[`person_${column}`]
  const exact = row[`hours_${hours}`.replace('.', '_')]
  if (exact) return exact
  return Math.round(hours * pricePerHour[`person_${column}`] * 100) / 100
}
