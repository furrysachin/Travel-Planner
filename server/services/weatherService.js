async function geocode(name) {
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`
    const res = await fetch(url)
    if (!res.ok) return null
    const data = await res.json()
    const r = data?.results?.[0]
    if (!r) return null
    return { name: r.name, country: r.country, latitude: r.latitude, longitude: r.longitude }
  } catch {
    // Network/DNS error – treat as no weather available
    return null
  }
}

export async function getWeatherSummary(destination) {
  try {
    const loc = await geocode(destination)
    if (!loc) return null

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`
    const res = await fetch(url)
    if (!res.ok) return { location: loc, current: null }
    const data = await res.json()
    const current = data?.current
    return {
      location: loc,
      current: current ? {
        temperatureC: current.temperature_2m,
        windKph: current.wind_speed_10m,
        weatherCode: current.weather_code,
        time: current.time,
      } : null,
    }
  } catch {
    // If weather fetch fails, just return null so search still works
    return null
  }
}

