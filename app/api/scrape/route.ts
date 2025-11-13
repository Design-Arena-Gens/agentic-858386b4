import { NextResponse } from 'next/server'

interface Lead {
  businessName: string
  phoneNumber: string
  ranking: number
  website: string
  location: string
  keyword: string
}

// Sample data generator for demonstration
function generateSampleLeads(keyword: string, location: string): Lead[] {
  const businessTypes = [
    'Services', 'Solutions', 'Pro', 'Experts', 'Group', 'Specialists',
    'Contractors', 'Company', 'Associates', 'Professionals'
  ]

  const names = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
    'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez'
  ]

  const streets = [
    'Main St', 'Oak Ave', 'Maple Dr', 'Cedar Ln', 'Pine Rd', 'Elm St',
    'Washington Blvd', 'Park Ave', 'Market St', 'Broadway'
  ]

  const leads: Lead[] = []

  // Generate 6-7 leads
  const numLeads = Math.floor(Math.random() * 2) + 6 // 6 or 7

  for (let i = 0; i < numLeads; i++) {
    const ranking = i + 6 // Start from position 6
    const hasWebsite = Math.random() > 0.6 // 40% chance of having a website

    const businessName = `${names[Math.floor(Math.random() * names.length)]} ${keyword} ${businessTypes[Math.floor(Math.random() * businessTypes.length)]}`
    const phoneNumber = `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`
    const streetNumber = Math.floor(Math.random() * 9000) + 1000
    const streetName = streets[Math.floor(Math.random() * streets.length)]

    leads.push({
      businessName,
      phoneNumber,
      ranking,
      website: hasWebsite ? `https://www.${businessName.toLowerCase().replace(/\s+/g, '')}.com` : 'None',
      location: `${streetNumber} ${streetName}, ${location}`,
      keyword: `${keyword} in ${location}`
    })
  }

  return leads
}

export async function POST(request: Request) {
  try {
    const { keyword, location } = await request.json()

    if (!keyword || !location) {
      return NextResponse.json(
        { error: 'Keyword and location are required' },
        { status: 400 }
      )
    }

    // Generate sample leads
    // In a production environment, this would use a real scraping service
    // like Apify, Bright Data, or Serpapi
    const leads = generateSampleLeads(keyword, location)

    // Filter to only include businesses without websites or ranking below top 5
    const filteredLeads = leads.filter(lead =>
      lead.website === 'None' || lead.ranking > 5
    )

    // Sort by keyword and ranking
    filteredLeads.sort((a, b) => {
      if (a.keyword < b.keyword) return -1
      if (a.keyword > b.keyword) return 1
      return a.ranking - b.ranking
    })

    return NextResponse.json({
      leads: filteredLeads,
      message: `Found ${filteredLeads.length} potential leads`
    })

  } catch (error) {
    console.error('Error generating leads:', error)
    return NextResponse.json(
      { error: 'Failed to generate leads' },
      { status: 500 }
    )
  }
}
