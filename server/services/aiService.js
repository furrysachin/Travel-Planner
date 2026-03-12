import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

const SYSTEM_PROMPT = `You are a travel planning assistant. Return ONLY valid JSON, no markdown or extra text.
Given user preferences, create a travel itinerary with this exact structure:
{
  "destination": "string (same as input)",
  "country": "string (country name if known)",
  "days": number,
  "price": number,
  "image": "string url",
  "description": "short string",
  "attractions": ["string", "string"],
  "category": "string (e.g. Adventure, Sight Seeing, Luxury, Honeymoon, Nature, Solo Trip)",
  "budget": "string (low/medium/high)",
  "travelStyle": "string",
  "travelers": number,
  "dailyPlan": [
    { "day": 1, "title": "string", "activities": ["string", "string"], "description": "optional string" }
  ],
  "suggestedAttractions": ["string", "string"],
  "estimatedBudget": "string description or { total: string, breakdown: string }",
  "restaurants": ["string name or description", "string"]
}`

function buildUserPrompt({ destination, days, budget, travelStyle, travelers }) {
  return `Create a detailed day-by-day travel itinerary for ${destination} for ${days} days with a ${budget} budget and ${travelStyle} preferences for ${travelers} traveler(s). Return only the JSON object.`
}

function getFallbackItinerary(input) {
  const { destination, days, budget, travelStyle, travelers } = input
  const dailyPlan = Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    title: `Day ${i + 1} in ${destination}`,
    activities: [
      `Morning: Explore local highlights`,
      `Afternoon: Visit key attractions`,
      `Evening: Dinner and local experience`,
    ],
    description: `A balanced day combining sightseeing and local culture.`,
  }))
  return {
    destination,
    country: '',
    days,
    price: 0,
    image: '',
    description: `A curated ${days}-day plan in ${destination}.`,
    attractions: [
      'Top landmark',
      'Historic district',
      'Scenic viewpoint',
      'Local market',
    ],
    category: travelStyle ? String(travelStyle) : '',
    budget: budget || 'medium',
    travelStyle: travelStyle || 'cultural',
    travelers: travelers || 1,
    dailyPlan,
    suggestedAttractions: [
      'Main city landmarks',
      'Local museums and culture',
      'Markets and shopping',
      'Parks and nature spots',
    ],
    estimatedBudget: `${budget} budget: approximate daily cost per person. Total depends on activities.`,
    restaurants: [
      'Local cuisine restaurant',
      'Street food and markets',
      'Fine dining option',
      'Café and casual spots',
    ],
  }
}

function parseJsonResponse(text) {
  const trimmed = text.trim()
  const start = trimmed.indexOf('{')
  const end = trimmed.lastIndexOf('}') + 1
  if (start === -1 || end <= start) return null
  return JSON.parse(trimmed.slice(start, end))
}

export async function generateItineraryWithAI(input) {
  if (!process.env.OPENAI_API_KEY) {
    return getFallbackItinerary(input)
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: buildUserPrompt(input) },
      ],
      temperature: 0.7,
    })
    const content = completion.choices[0]?.message?.content
    if (!content) throw new Error('Empty AI response')
    const parsed = parseJsonResponse(content)
    if (!parsed) throw new Error('Invalid JSON from AI')
    return {
      destination: parsed.destination ?? input.destination,
      country: parsed.country ?? '',
      days: parsed.days ?? input.days,
      price: typeof parsed.price === 'number' ? parsed.price : 0,
      image: parsed.image ?? '',
      description: parsed.description ?? '',
      attractions: Array.isArray(parsed.attractions) ? parsed.attractions : [],
      category: parsed.category ?? '',
      budget: parsed.budget ?? input.budget,
      travelStyle: parsed.travelStyle ?? input.travelStyle,
      travelers: parsed.travelers ?? input.travelers,
      dailyPlan: Array.isArray(parsed.dailyPlan) ? parsed.dailyPlan : [],
      suggestedAttractions: Array.isArray(parsed.suggestedAttractions) ? parsed.suggestedAttractions : [],
      estimatedBudget: parsed.estimatedBudget ?? '',
      restaurants: Array.isArray(parsed.restaurants) ? parsed.restaurants : [],
    }
  } catch (err) {
    console.warn('AI generation failed, using fallback:', err.message)
    return getFallbackItinerary(input)
  }
}
