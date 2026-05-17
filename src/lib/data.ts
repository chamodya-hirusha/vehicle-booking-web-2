export const vehicleList = [
  { 
    id: 1, 
    name: "Mercedes-Benz V-Class", 
    type: "Luxury Van", 
    price: 150, 
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop", 
    seats: 7, 
    transmission: "Auto", 
    fuel: "Diesel",
    description: "The ultimate luxury van for family travel or executive transport. Features premium leather seating, climate control, and advanced safety systems.",
    features: ["Premium Leather Interior", "Multi-zone Climate Control", "Surround Sound System", "Advanced GPS", "Child Seat Support", "Free Wi-Fi"],
    specs: {
      engine: "2.2L Turbo Diesel",
      power: "190 HP",
      luggage: "4 Large Bags",
      ac: "Dual Zone Climate"
    }
  },
  { 
    id: 2, 
    name: "Toyota Land Cruiser", 
    type: "Premium SUV", 
    price: 120, 
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=2070&auto=format&fit=crop", 
    seats: 5, 
    transmission: "Auto", 
    fuel: "Hybrid",
    description: "A legendary SUV that combines off-road capability with luxury comfort. Perfect for exploring the hill country or coastal roads of Sri Lanka.",
    features: ["Sunroof", "4x4 Capability", "Heated Seats", "Rear View Camera", "Eco Mode", "Bluetooth Connectivity"],
    specs: {
      engine: "2.8L Turbo Diesel",
      power: "204 HP",
      luggage: "3 Large Bags",
      ac: "Multi Zone AC"
    }
  },
  { 
    id: 3, 
    name: "Toyota KDH Super GL", 
    type: "Luxury Van", 
    price: 90, 
    image: "https://images.unsplash.com/photo-1532939163844-547f958e91b4?q=80&w=2070&auto=format&fit=crop", 
    seats: 10, 
    transmission: "Manual", 
    fuel: "Diesel",
    description: "The most popular choice for medium-sized groups. Comfortable seating for up to 10 passengers with ample space for luggage.",
    features: ["Dual AC", "Reclining Seats", "Music System", "Tinted Windows", "Reading Lights"],
    specs: {
      engine: "3.0L Diesel",
      power: "144 HP",
      luggage: "6 Medium Bags",
      ac: "Front & Rear AC"
    }
  },
  { 
    id: 4, 
    name: "Mitsubishi Montero Sport", 
    type: "SUV", 
    price: 100, 
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop", 
    seats: 7, 
    transmission: "Auto", 
    fuel: "Diesel",
    description: "A versatile 7-seater SUV that offers a smooth ride on all terrains. Great for families looking for safety and space.",
    features: ["Cruise Control", "Apple CarPlay", "7 Airbags", "Power Tailgate", "Leather Seats"],
    specs: {
      engine: "2.4L MIVEC Diesel",
      power: "181 HP",
      luggage: "3 Medium Bags",
      ac: "Dual Zone Climate"
    }
  },
  { 
    id: 5, 
    name: "Toyota Axio Premium", 
    type: "Sedan", 
    price: 60, 
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop", 
    seats: 5, 
    transmission: "Auto", 
    fuel: "Hybrid",
    description: "Efficient and comfortable sedan for city travel or long-distance highway cruising. Excellent fuel economy and modern features.",
    features: ["Hybrid Efficiency", "Keyless Entry", "Soft Touch Interior", "Reverse Camera"],
    specs: {
      engine: "1.5L Hybrid",
      power: "110 HP",
      luggage: "2 Medium Bags",
      ac: "Digital AC"
    }
  },
  { 
    id: 6, 
    name: "Land Rover Defender", 
    type: "Luxury 4x4", 
    price: 180, 
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=2070&auto=format&fit=crop", 
    seats: 5, 
    transmission: "Auto", 
    fuel: "Diesel",
    description: "The pinnacle of off-road luxury. Command the Sri Lankan wilderness in absolute style and comfort with this modern icon.",
    features: ["All-Terrain Response", "Panoramic Roof", "360 Camera", "Meridian Sound", "Air Suspension"],
    specs: {
      engine: "3.0L i6 Diesel",
      power: "300 HP",
      luggage: "4 Large Bags",
      ac: "4-Zone Climate"
    }
  },
];

export const packageList = [
  { 
    id: 1, 
    title: "Cultural Triangle Explorer", 
    price: 650, 
    duration: "5 Days", 
    image: "https://tse3.mm.bing.net/th/id/OIP.cmMOHJZcqosdIfFhOlu7OQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", 
    rating: 4.9, 
    category: "Cultural",
    description: "Journey through the heart of Sri Lanka's ancient civilization. Explore UNESCO World Heritage sites, climb fortress rocks, and witness centuries-old traditions.",
    itinerary: [
      { day: 1, title: "Arrival & Transfer to Anuradhapura", activity: "Welcome at airport and transfer to the ancient city. Sunset walk at Jaya Sri Maha Bodhi." },
      { day: 2, title: "Sacred City Exploration", activity: "Visit Ruwanwelisaya, Thuparamaya, and the Twin Ponds. Evening transfer to Sigiriya." },
      { day: 3, title: "Sigiriya Lion Rock & Village Tour", activity: "Morning climb of the Sigiriya Rock Fortress. Traditional village lunch and bullock cart ride." },
      { day: 4, title: "Polonnaruwa Ancient City", activity: "Cycling tour through the ruins of the medieval capital. Afternoon Minneriya Safari." },
      { day: 5, title: "Dambulla & Departure", activity: "Explore the golden cave temple and transfer back to airport or Colombo." }
    ],
    inclusions: ["Luxury AC Vehicle", "Professional Multi-lingual Guide", "All Entrance Fees", "Traditional Village Lunch", "Bottled Water"]
  },
  { 
    id: 2, 
    title: "Southern Whale & Beach Tour", 
    price: 890, 
    duration: "7 Days", 
    image: "https://th.bing.com/th/id/R.25411835ee496a546b9f1bd99605683d?rik=UmppMlljB3s%2boA&riu=http%3a%2f%2fwww.honeymoonbug.com%2fblog%2fwp-content%2fuploads%2f2018%2f05%2fBentota-sri-lanka.jpg&ehk=quRv7%2f%2bMe0Qdi3YKZYWzjb7Da6%2bGPj94JDiREzDiO2A%3d&risl=&pid=ImgRaw&r=0", 
    rating: 5.0, 
    category: "Beach",
    description: "The ultimate tropical escape. From whale watching in Mirissa to the historic streets of Galle Fort, enjoy the best of Sri Lanka's coastline.",
    itinerary: [
      { day: 1, title: "Arrival & Bentota Transfer", activity: "Arrival and transfer to the coastal town of Bentota. Beachside relaxation." },
      { day: 2, title: "Water Sports & River Safari", activity: "Madu River boat safari. Turtle hatchery visit. Optional water sports." },
      { day: 3, title: "Galle Fort Exploration", activity: "Walking tour of the Dutch Fort. Evening sunset at the lighthouse." },
      { day: 4, title: "Mirissa Arrival", activity: "Transfer to Mirissa. Evening beach bonfire and seafood dinner." },
      { day: 5, title: "Whale Watching Adventure", activity: "Early morning boat trip to see Blue Whales. Afternoon snorkeling." },
      { day: 6, title: "Unawatuna Beach Day", activity: "Full day at the iconic Jungle Beach and Unawatuna bay." },
      { day: 7, title: "Colombo City & Departure", activity: "Brief city tour of Colombo for shopping. Airport transfer." }
    ],
    inclusions: ["Premium Beach Resorts", "Private Whale Watching Boat", "Galle Fort Guide", "Daily Seafood Dinners", "Luxury SUV Transfer"]
  },
  { 
    id: 3, 
    title: "Wild Safari Adventure", 
    price: 420, 
    duration: "5 Days", 
    image: "https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=2070&auto=format&fit=crop", 
    rating: 4.7, 
    category: "Wildlife",
    description: "Get up close with the wild. From the leopards of Yala to the elephants of Udawalawe, this short safari burst is pure adrenaline.",
    itinerary: [
      { day: 1, title: "Arrival & Yala Transfer", activity: "Transfer to Yala National Park. Afternoon game drive." },
      { day: 2, title: "Full Day Leopard Safari", activity: "Morning and evening safaris focusing on leopard sightings." },
      { day: 3, title: "Udawalawe Elephant Transit", activity: "Visit the elephant transit home. Afternoon drive in Udawalawe." },
      { day: 4, title: "Bundala Bird Watching", activity: "Early morning bird watching safari at Bundala National Park." },
      { day: 5, title: "Departure", activity: "Morning relaxation and transfer to the airport." }
    ],
    inclusions: ["Safari Jeep 4x4", "Luxury Tented Camp", "Park Entrance Fees", "All Meals", "Tracker/Guide"]
  },
  { 
    id: 4, 
    title: "Tea Highlands Luxury Retreat", 
    price: 1200, 
    duration: "7 Days", 
    image: "https://cdn.getyourguide.com/img/tour/017b537553734d5c20e17b65c17a646849583bca63c48bc70f3618c34b36d133.jpg/148.jpg", 
    rating: 5.0, 
    category: "Luxury",
    description: "Relax in the misty highlands. Stay in colonial-era tea bungalows and experience the finest Ceylonese hospitality.",
    itinerary: [
      { day: 1, title: "Kandy Arrival", activity: "Transfer to Kandy. Evening at the Temple of the Tooth." },
      { day: 2, title: "Peradeniya Gardens", activity: "Explore the royal botanical gardens. Evening cultural dance." },
      { day: 3, title: "Scenic Train to Nuwara Eliya", activity: "Iconic blue train journey through tea estates." },
      { day: 4, title: "Tea Estate Tour", activity: "Private tour of a heritage tea factory and tasting." },
      { day: 5, title: "Horton Plains Hike", activity: "Sunrise walk to World's End. Afternoon high tea." },
      { day: 6, title: "Ella Highlights", activity: "Visit Nine Arch Bridge and Little Adam's Peak." },
      { day: 7, title: "Return to Colombo", activity: "Luxury transfer back to Colombo for departure." }
    ],
    inclusions: ["5-Star Heritage Hotels", "First Class Train Tickets", "Private Butler Service", "Gourmet Meals", "Premium Vehicle"]
  },
  { 
    id: 5, 
    title: "Kandy Esala Perahera Special", 
    price: 550, 
    duration: "5 Days", 
    image: "https://th.bing.com/th/id/R.dfc66d953b4f217b15c433c16ddd541e?rik=6iZH2JoBHWSOiw&riu=http%3a%2f%2ftravellingpearllanka.com%2fblog%2fwp-content%2fuploads%2f2014%2f05%2fkandy-esala-perahera.jpg&ehk=oCDPVie2zvwiqleJEJYCpVpKBYHKp4lneU5cgHnYz48%3d&risl=&pid=ImgRaw&r=0", 
    rating: 4.8, 
    category: "Festival",
    description: "Witness Asia's most spectacular religious procession. Fire dancers, whip-crackers, and grandly decorated elephants.",
    itinerary: [
      { day: 1, title: "Kandy Arrival", activity: "Transfer to Kandy during festival season. Evening city tour." },
      { day: 2, title: "The Grand Procession", activity: "Reserved seating for the night perahera (parade)." },
      { day: 3, title: "Cultural Insights", activity: "Visit traditional craftsmen and local markets." },
      { day: 4, title: "Botanical Gardens", activity: "A peaceful morning walk in Peradeniya Royal Gardens." },
      { day: 5, title: "Departure", activity: "Final breakfast and transfer to airport." }
    ],
    inclusions: ["VIP Parade Seating", "Central Kandy Hotel", "Traditional Guide", "Breakfast & Dinner", "AC Transport"]
  },
  { 
    id: 6, 
    title: "Adventure Hike & Surf", 
    price: 780, 
    duration: "10 Days", 
    image: "https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=60,width=1210,dpr=1/tour_img/53d38f33b77b6578c4cd92aef31b68cc1fe2c188556bf77f424202e4ac28c5a3.jpg", 
    rating: 4.9, 
    category: "Adventure",
    description: "For the restless soul. Hike the highest peaks and surf the longest waves in this action-packed island loop.",
    itinerary: [
      { day: 1, title: "Arrival & Kitulgala", activity: "White water rafting and canyoning." },
      { day: 2, title: "Adam's Peak Climb", activity: "Midnight hike for a sunrise view at the summit." },
      { day: 3, title: "Ella Adventure", activity: "Zip-lining and mountain biking." },
      { day: 4, title: "Knuckles Range", activity: "Two-day trekking expedition starts." },
      { day: 5, title: "Knuckles Summit", activity: "Peak camping and return hike." },
      { day: 6, title: "Arugam Bay Transfer", activity: "Transfer to the surf capital." },
      { day: 7, title: "Surf Camp Day 1", activity: "Lessons and surfing at Main Point." },
      { day: 8, title: "Surf Camp Day 2", activity: "Evening safari at Kumana between surf sessions." },
      { day: 9, title: "Hikkaduwa Surf", activity: "Transfer to West Coast for a final surf." },
      { day: 10, title: "Departure", activity: "Transfer to airport." }
    ],
    inclusions: ["Adventure Gear Rental", "Surf Lessons", "Professional Hiking Guide", "Mixed Accommodations", "Rugged 4x4 Transport"]
  }
];
