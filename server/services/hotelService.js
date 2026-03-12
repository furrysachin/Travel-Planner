function hashCode(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = Math.imul(31, h) + s.charCodeAt(i) | 0
  return Math.abs(h)
}

export function getHotelSuggestions(destination) {
  const seed = hashCode(destination.toLowerCase())
  const base = 80 + (seed % 120)
  const names = [
    'Skyline Suites',
    'Harborview Hotel',
    'Old Town Residency',
    'Central Park Inn',
    'Aurora Boutique Stay',
  ]
  return names.map((n, i) => ({
    name: `${destination} ${n}`,
    rating: Number((4.1 + ((seed + i) % 8) / 10).toFixed(1)),
    pricePerNight: base + i * 18,
    currency: 'USD',
    bookingLink: `https://www.google.com/search?q=${encodeURIComponent(`${destination} ${n} hotel`)}`,
  }))
}

