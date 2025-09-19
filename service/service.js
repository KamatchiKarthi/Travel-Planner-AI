const { GoogleGenerativeAI } = require('@google/generative-ai');
const Trip = require('../models/Tripscheme');

const genAI = new GoogleGenerativeAI(process.env.AI_KEY);

async function generateAI({ destination, startDate, endDate, budget }) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const generetivefunction = {
    name: 'createItinerary',
    description: 'Generate a structured travel itinerary',
    parameters: {
      type: 'object',
      properties: {
        summary: { type: 'string' },
        itinerary: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              day: { type: 'integer' },
              activites: { type: 'array', items: { type: 'string' } },
            },
            required: ['day', 'activites'],
          },
        },
        hotels: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              note: { type: 'string' },
            },
          },
        },
        flights: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              airline: { type: 'string' },
              note: { type: 'string' },
            },
          },
        },
        tips: {
          type: 'array',
          items: { type: 'string' },
        },
        budget: { type: 'number' },
      },
      required: ['summary', 'itinerary', 'budget'],
    },
  };

  const response = await model.generateContent({
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Plan a trip to ${destination} from ${startDate} to ${endDate} under ${budget} dollars ,Include a daily itinerary with realistic activities, times, and locations.
               ### Rules:
1. **Strictly respect the total budget** — do not suggest hotels or activities that exceed the given budget.
2. Divide the budget realistically across hotels, flights, food, and activities:
   - 50% of budget → Hotels
   - 30% of budget → Flights
   - 20% of budget → Food + Activities
3. Hotel selection:
   - If total hotel budget is low (e.g., ₹5000 or less), only suggest budget stays like OYO Rooms, Zostel, FabHotels, Ginger Hotels, etc.
   - If hotel budget is mid-range (₹5000–₹15000), suggest mid-range hotels like Lemon Tree, Radisson Blu, Holiday Inn.
   - If hotel budget is high (above ₹15000), suggest luxury hotels like ITC Grand Chola, Taj Coromandel, Hyatt Regency.
4. Include **real hotel names and descriptions** based on the given city.
5. Provide realistic flight details using actual Indian airlines like IndiGo, Air India, SpiceJet, or Vistara.
6. Suggest daily activities that are **free or low-cost** if the budget is small, and premium experiences if the budget is higher.
7. **Final Output must be JSON only** with this exact structure.`,
          },
        ],
      },
    ],
    tools: [
      {
        functionDeclarations: [generetivefunction],
      },
    ],
  });

  // console.log('=== RAW GEMINI RESPONSE ===');
  // console.log(JSON.stringify(response));
  // console.log('=== END RAW GEMINI RESPONSE ===');

  const functionCall = response?.response?.candidates?.[0].content?.parts?.find(
    p => p.functionCall
  )?.functionCall;

  if (!functionCall) {
    throw new Error('No function call found in Gemini response');
  }

  console.log('Function Name:', functionCall.name);
  console.log('Arguments:', functionCall.args);

  const args = functionCall.args || {};

  return {
    success: true,
    summary: args.summary || '',
    itinerary: args.itinerary || [],
    hotels: args.hotels || [],
    flights: args.flights || [],
    tips: args.tips || [],
  };
}

module.exports = generateAI;
