puts "Seeding datasets..."

datasets = [
  {
    name: "Global Places (POIs)",
    description: "Points of interest with categories, addresses, geocodes, and contact info.",
    coverage: "Global",
    categories: "POIs",
    freshness: "Monthly",
    fields_json: {
      id: "string", name: "string", category: "string", address: "string",
      lat: "float", lon: "float", phone: "string", website: "string"
    }
  },
  {
    name: "Business Listings — US",
    description: "Business entities with NAICS categories, hours, and web/social links.",
    coverage: "US",
    categories: "Businesses",
    freshness: "Quarterly",
    fields_json: {
      id: "string", legal_name: "string", naics: "string", hours: "json",
      address: "string", geo: { lat: "float", lon: "float" }
    }
  }
]

datasets.each do |attrs|
  Dataset.find_or_create_by!(name: attrs[:name]) do |d|
    d.assign_attributes(attrs)
  end
end

puts "Seeds complete."
