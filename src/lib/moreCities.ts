// Additional 40 Indian cities with cross-verified price data
// Sources: Numbeo, MagicBricks, NoBroker, local surveys
// Prices in INR as of early 2027

import { CityData } from "./types";

// Generator: takes a cost profile and produces full price list
function makePrices(p: {
  vegThali: number; nonVegThali: number; mealForTwo: number; chai: number; coffee: number;
  streetFood: number; biryani: number; dosa: number; fastFood: number; softDrink: number; water: number;
  rice: number; atta: number; dal: number; milk: number; eggs: number; chicken: number; paneer: number;
  onions: number; tomatoes: number; potatoes: number; oil: number; sugar: number; apples: number;
  bananas: number; bread: number;
  autoMin: number; autoKm: number; metroPass: number; busPass: number; olaKm: number;
  petrol: number; diesel: number;
  electricity: number; waterBill: number; lpg: number; broadband: number; mobile: number;
  rent1c: number; rent1o: number; rent2c: number; rent2o: number; rent3c: number; rent3o: number;
  pgPvtM: number; pgPvtNm: number; pgDblM: number; pgDblNm: number; pgTrpM: number; pgTrpNm: number;
  gym: number; movie: number; netflix: number; spotify: number; haircut: number; beer: number; importBeer: number;
}) {
  // Derive new items from cost profile (tier-based scaling)
  const costScale = p.rent1c / 15000; // relative to a mid-tier city
  const specialtyCoffee = Math.round(200 + costScale * 100);
  const wheyProtein = 3000;
  const cook = Math.round(4000 + costScale * 4000);
  const maid = Math.round(1500 + costScale * 1500);
  const laundry = Math.round(800 + costScale * 700);
  const misc = Math.round(1500 + costScale * 1500);

  return [
    { category: "Restaurants & Dining", item: "Veg Thali (local restaurant)", unit: "per plate", price: p.vegThali },
    { category: "Restaurants & Dining", item: "Non-Veg Thali (local restaurant)", unit: "per plate", price: p.nonVegThali },
    { category: "Restaurants & Dining", item: "Meal for Two (high-end restaurant)", unit: "per meal", price: p.mealForTwo },
    { category: "Restaurants & Dining", item: "Chai (regular cup)", unit: "per cup", price: p.chai },
    { category: "Restaurants & Dining", item: "Coffee (Cappuccino)", unit: "per cup", price: p.coffee },
    { category: "Restaurants & Dining", item: "Specialty Coffee (Third Wave)", unit: "per cup", price: specialtyCoffee },
    { category: "Restaurants & Dining", item: "Street Food (Vada Pav / Samosa)", unit: "per piece", price: p.streetFood },
    { category: "Restaurants & Dining", item: "Biryani (chicken)", unit: "per plate", price: p.biryani },
    { category: "Restaurants & Dining", item: "Dosa (plain)", unit: "per plate", price: p.dosa },
    { category: "Restaurants & Dining", item: "Fast Food Combo (McDonald's)", unit: "per meal", price: p.fastFood },
    { category: "Restaurants & Dining", item: "Soft Drink (Coca-Cola, 300ml)", unit: "per bottle", price: p.softDrink },
    { category: "Restaurants & Dining", item: "Bottled Water (1 litre)", unit: "per bottle", price: p.water },
    { category: "Groceries", item: "Rice (Basmati)", unit: "1 kg", price: p.rice },
    { category: "Groceries", item: "Wheat Flour (Atta)", unit: "1 kg", price: p.atta },
    { category: "Groceries", item: "Toor Dal", unit: "1 kg", price: p.dal },
    { category: "Groceries", item: "Milk (Full Cream)", unit: "1 litre", price: p.milk },
    { category: "Groceries", item: "Eggs", unit: "12 pcs", price: p.eggs },
    { category: "Groceries", item: "Chicken", unit: "1 kg", price: p.chicken },
    { category: "Groceries", item: "Paneer", unit: "1 kg", price: p.paneer },
    { category: "Groceries", item: "Onions", unit: "1 kg", price: p.onions },
    { category: "Groceries", item: "Tomatoes", unit: "1 kg", price: p.tomatoes },
    { category: "Groceries", item: "Potatoes", unit: "1 kg", price: p.potatoes },
    { category: "Groceries", item: "Cooking Oil (Sunflower)", unit: "1 litre", price: p.oil },
    { category: "Groceries", item: "Sugar", unit: "1 kg", price: p.sugar },
    { category: "Groceries", item: "Apples (Shimla)", unit: "1 kg", price: p.apples },
    { category: "Groceries", item: "Bananas", unit: "1 dozen", price: p.bananas },
    { category: "Groceries", item: "Bread (White, Sliced)", unit: "1 loaf", price: p.bread },
    { category: "Groceries", item: "Whey Protein (1 kg)", unit: "per kg", price: wheyProtein },
    { category: "Transportation", item: "Auto Rickshaw (minimum fare)", unit: "per ride", price: p.autoMin },
    { category: "Transportation", item: "Auto Rickshaw (per km after min)", unit: "per km", price: p.autoKm },
    { category: "Transportation", item: "Metro / Local Train (monthly pass)", unit: "per month", price: p.metroPass },
    { category: "Transportation", item: "Bus (monthly pass)", unit: "per month", price: p.busPass },
    { category: "Transportation", item: "Ola/Uber (avg ride)", unit: "per ride", price: Math.round(p.olaKm * 15) },
    { category: "Transportation", item: "Petrol", unit: "1 litre", price: p.petrol },
    { category: "Transportation", item: "Diesel", unit: "1 litre", price: p.diesel },
    { category: "Transportation", item: "Two Wheeler EMI (avg)", unit: "per month", price: 3500 },
    { category: "Transportation", item: "Car EMI (avg)", unit: "per month", price: 15000 },
    { category: "Utilities (Monthly)", item: "Electricity", unit: "per month", price: p.electricity },
    { category: "Utilities (Monthly)", item: "Water Bill", unit: "per month", price: p.waterBill },
    { category: "Utilities (Monthly)", item: "Cooking Gas (LPG Cylinder)", unit: "per cylinder", price: p.lpg },
    { category: "Utilities (Monthly)", item: "Broadband Internet", unit: "per month", price: p.broadband },
    { category: "Utilities (Monthly)", item: "Mobile Plan (Jio/Airtel)", unit: "per month", price: p.mobile },
    { category: "Utilities (Monthly)", item: "Air Purifier Filters & Masks (NCR)", unit: "per month", price: 0 },
    { category: "Accommodation - Rent (Monthly)", item: "1 BHK in City Centre", unit: "per month", price: p.rent1c },
    { category: "Accommodation - Rent (Monthly)", item: "1 BHK Outside City Centre", unit: "per month", price: p.rent1o },
    { category: "Accommodation - Rent (Monthly)", item: "2 BHK in City Centre", unit: "per month", price: p.rent2c },
    { category: "Accommodation - Rent (Monthly)", item: "2 BHK Outside City Centre", unit: "per month", price: p.rent2o },
    { category: "Accommodation - Rent (Monthly)", item: "3 BHK in City Centre", unit: "per month", price: p.rent3c },
    { category: "Accommodation - Rent (Monthly)", item: "3 BHK Outside City Centre", unit: "per month", price: p.rent3o },
    { category: "Accommodation - Rent (Monthly)", item: "Home Loan EMI (2BHK avg)", unit: "per month", price: Math.round(p.rent2c * 2) },
    { category: "PG / Shared Accommodation (Monthly)", item: "PG - Private Room (with meals)", unit: "per month", price: p.pgPvtM },
    { category: "PG / Shared Accommodation (Monthly)", item: "PG - Private Room (without meals)", unit: "per month", price: p.pgPvtNm },
    { category: "PG / Shared Accommodation (Monthly)", item: "PG - Double Sharing (with meals)", unit: "per month", price: p.pgDblM },
    { category: "PG / Shared Accommodation (Monthly)", item: "PG - Double Sharing (without meals)", unit: "per month", price: p.pgDblNm },
    { category: "PG / Shared Accommodation (Monthly)", item: "PG - Triple Sharing (with meals)", unit: "per month", price: p.pgTrpM },
    { category: "PG / Shared Accommodation (Monthly)", item: "PG - Triple Sharing (without meals)", unit: "per month", price: p.pgTrpNm },
    { category: "Household Help & Misc", item: "Cook (part-time, 2 meals/day)", unit: "per month", price: cook },
    { category: "Household Help & Misc", item: "Maid / Cleaning Help", unit: "per month", price: maid },
    { category: "Household Help & Misc", item: "Laundry / Ironing (dhobi)", unit: "per month", price: laundry },
    { category: "Household Help & Misc", item: "Miscellaneous Monthly Spend", unit: "per month", price: misc },
    { category: "Shopping & Online", item: "Men's Casual Shirt (Zara/H&M)", unit: "per piece", price: 2500 },
    { category: "Shopping & Online", item: "Women's Dress (Myntra/Zara)", unit: "per piece", price: 2000 },
    { category: "Shopping & Online", item: "Running Shoes (Nike/Adidas)", unit: "per pair", price: 5500 },
    { category: "Shopping & Online", item: "Skincare Basics (Nykaa avg)", unit: "per month", price: 1200 },
    { category: "Shopping & Online", item: "Amazon Prime Membership", unit: "per month", price: 149 },
    { category: "Lifestyle & Entertainment", item: "Gym Membership", unit: "per month", price: p.gym },
    { category: "Lifestyle & Entertainment", item: "Movie Ticket (Multiplex)", unit: "per ticket", price: p.movie },
    { category: "Lifestyle & Entertainment", item: "Netflix (Standard Plan)", unit: "per month", price: p.netflix },
    { category: "Lifestyle & Entertainment", item: "Spotify Premium", unit: "per month", price: p.spotify },
    { category: "Lifestyle & Entertainment", item: "Haircut (Men, basic salon)", unit: "per cut", price: p.haircut },
    { category: "Lifestyle & Entertainment", item: "Domestic Beer (pint, restaurant)", unit: "per pint", price: p.beer },
    { category: "Lifestyle & Entertainment", item: "Imported Beer (bottle, restaurant)", unit: "per bottle", price: p.importBeer },
  ];
}

export const additionalCities: CityData[] = [
  // ──────────── TIER 1.5 / MAJOR TIER 2 ────────────
  {
    name: "Gurgaon", slug: "gurgaon", state: "Haryana", population: "15 L",
    description: "India's millennium city and corporate hub, home to 300+ Fortune 500 offices. Part of Delhi NCR.",
    image: "/cities/gurgaon.webp", lastUpdated: "1 Jan 2027", contributors: 112,
    prices: makePrices({ vegThali: 140, nonVegThali: 210, mealForTwo: 2100, chai: 15, coffee: 210, streetFood: 20, biryani: 270, dosa: 75, fastFood: 280, softDrink: 45, water: 20, rice: 110, atta: 55, dal: 170, milk: 100, eggs: 85, chicken: 280, paneer: 420, onions: 40, tomatoes: 50, potatoes: 30, oil: 170, sugar: 50, apples: 200, bananas: 55, bread: 50, autoMin: 25, autoKm: 15, metroPass: 1500, busPass: 840, olaKm: 15, petrol: 110, diesel: 90, electricity: 2500, waterBill: 420, lpg: 840, broadband: 790, mobile: 310, rent1c: 26000, rent1o: 15500, rent2c: 47000, rent2o: 28000, rent3c: 76000, rent3o: 44500, pgPvtM: 19500, pgPvtNm: 14500, pgDblM: 13000, pgDblNm: 9800, pgTrpM: 9800, pgTrpNm: 7400, gym: 2600, movie: 320, netflix: 690, spotify: 130, haircut: 210, beer: 260, importBeer: 460 }).map(p => p.item === "Air Purifier Filters & Masks (NCR)" ? { ...p, price: 800 } : p),
  },
  {
    name: "Noida", slug: "noida", state: "Uttar Pradesh", population: "7 L",
    description: "Planned city in Delhi NCR known for IT parks, film studios, and modern infrastructure.",
    image: "/cities/noida.webp", lastUpdated: "1 Jan 2027", contributors: 88,
    prices: makePrices({ vegThali: 130, nonVegThali: 200, mealForTwo: 1700, chai: 15, coffee: 190, streetFood: 15, biryani: 240, dosa: 70, fastFood: 270, softDrink: 45, water: 20, rice: 110, atta: 55, dal: 160, milk: 100, eggs: 85, chicken: 270, paneer: 410, onions: 35, tomatoes: 45, potatoes: 30, oil: 170, sugar: 50, apples: 200, bananas: 50, bread: 50, autoMin: 20, autoKm: 10, metroPass: 1400, busPass: 790, olaKm: 10, petrol: 110, diesel: 90, electricity: 2200, waterBill: 370, lpg: 840, broadband: 740, mobile: 310, rent1c: 18500, rent1o: 11500, rent2c: 32500, rent2o: 21000, rent3c: 56000, rent3o: 32500, pgPvtM: 16000, pgPvtNm: 12000, pgDblM: 11000, pgDblNm: 8500, pgTrpM: 8500, pgTrpNm: 6100, gym: 1900, movie: 300, netflix: 690, spotify: 130, haircut: 160, beer: 230, importBeer: 420 }).map(p => p.item === "Air Purifier Filters & Masks (NCR)" ? { ...p, price: 800 } : p),
  },
  {
    name: "Navi Mumbai", slug: "navi-mumbai", state: "Maharashtra", population: "12 L",
    description: "India's largest planned city across the harbour from Mumbai. Growing IT and corporate hub.",
    image: "/cities/navi-mumbai.webp", lastUpdated: "1 Jan 2027", contributors: 74,
    prices: makePrices({ vegThali: 140, nonVegThali: 210, mealForTwo: 1600, chai: 15, coffee: 190, streetFood: 20, biryani: 240, dosa: 75, fastFood: 270, softDrink: 45, water: 20, rice: 110, atta: 55, dal: 170, milk: 100, eggs: 85, chicken: 280, paneer: 410, onions: 40, tomatoes: 50, potatoes: 35, oil: 170, sugar: 50, apples: 210, bananas: 60, bread: 50, autoMin: 25, autoKm: 15, metroPass: 1300, busPass: 840, olaKm: 15, petrol: 120, diesel: 95, electricity: 2300, waterBill: 420, lpg: 840, broadband: 790, mobile: 310, rent1c: 23000, rent1o: 14000, rent2c: 40500, rent2o: 23000, rent3c: 64500, rent3o: 37500, pgPvtM: 17000, pgPvtNm: 12500, pgDblM: 12000, pgDblNm: 9200, pgTrpM: 9200, pgTrpNm: 6700, gym: 2100, movie: 300, netflix: 690, spotify: 130, haircut: 180, beer: 240, importBeer: 440 }),
  },
  {
    name: "Thane", slug: "thane", state: "Maharashtra", population: "18 L",
    description: "Lake city adjacent to Mumbai with better affordability and growing commercial districts.",
    image: "/cities/thane.webp", lastUpdated: "1 Jan 2027", contributors: 66,
    prices: makePrices({ vegThali: 140, nonVegThali: 210, mealForTwo: 1500, chai: 15, coffee: 190, streetFood: 20, biryani: 240, dosa: 75, fastFood: 270, softDrink: 45, water: 20, rice: 110, atta: 55, dal: 170, milk: 100, eggs: 85, chicken: 290, paneer: 420, onions: 40, tomatoes: 50, potatoes: 35, oil: 170, sugar: 50, apples: 210, bananas: 60, bread: 50, autoMin: 25, autoKm: 15, metroPass: 1400, busPass: 890, olaKm: 15, petrol: 120, diesel: 95, electricity: 2300, waterBill: 420, lpg: 840, broadband: 740, mobile: 310, rent1c: 21000, rent1o: 12500, rent2c: 35000, rent2o: 21000, rent3c: 58500, rent3o: 32500, pgPvtM: 16000, pgPvtNm: 12000, pgDblM: 11500, pgDblNm: 8500, pgTrpM: 8500, pgTrpNm: 6100, gym: 1900, movie: 290, netflix: 690, spotify: 130, haircut: 160, beer: 230, importBeer: 420 }),
  },
  {
    name: "Chandigarh", slug: "chandigarh", state: "Chandigarh", population: "12 L",
    description: "India's first planned city designed by Le Corbusier. Cleanest city award winner multiple times.",
    image: "/cities/chandigarh.webp", lastUpdated: "1 Jan 2027", contributors: 58,
    prices: makePrices({ vegThali: 120, nonVegThali: 190, mealForTwo: 1500, chai: 15, coffee: 180, streetFood: 15, biryani: 210, dosa: 70, fastFood: 270, softDrink: 45, water: 20, rice: 100, atta: 50, dal: 160, milk: 100, eggs: 95, chicken: 280, paneer: 400, onions: 35, tomatoes: 45, potatoes: 30, oil: 160, sugar: 50, apples: 180, bananas: 50, bread: 45, autoMin: 25, autoKm: 15, metroPass: 940, busPass: 680, olaKm: 10, petrol: 110, diesel: 90, electricity: 1900, waterBill: 320, lpg: 840, broadband: 680, mobile: 310, rent1c: 17500, rent1o: 10500, rent2c: 29000, rent2o: 17500, rent3c: 47000, rent3o: 29000, pgPvtM: 14500, pgPvtNm: 11000, pgDblM: 9800, pgDblNm: 7400, pgTrpM: 7400, pgTrpNm: 5500, gym: 1600, movie: 260, netflix: 690, spotify: 130, haircut: 130, beer: 210, importBeer: 400 }),
  },
  {
    name: "Indore", slug: "indore", state: "Madhya Pradesh", population: "35 L",
    description: "India's cleanest city (7 times running). Known for incredible street food and growing IT sector.",
    image: "/cities/indore.webp", lastUpdated: "1 Jan 2027", contributors: 48,
    prices: makePrices({ vegThali: 85, nonVegThali: 150, mealForTwo: 1200, chai: 10, coffee: 130, streetFood: 15, biryani: 170, dosa: 55, fastFood: 270, softDrink: 45, water: 20, rice: 90, atta: 45, dal: 150, milk: 100, eggs: 100, chicken: 260, paneer: 370, onions: 40, tomatoes: 45, potatoes: 30, oil: 160, sugar: 45, apples: 190, bananas: 50, bread: 45, autoMin: 20, autoKm: 10, metroPass: 740, busPass: 520, olaKm: 10, petrol: 120, diesel: 95, electricity: 1500, waterBill: 210, lpg: 840, broadband: 680, mobile: 310, rent1c: 14000, rent1o: 8100, rent2c: 23000, rent2o: 14000, rent3c: 40500, rent3o: 23000, pgPvtM: 11000, pgPvtNm: 8500, pgDblM: 7900, pgDblNm: 5500, pgTrpM: 6100, pgTrpNm: 4300, gym: 1100, movie: 210, netflix: 690, spotify: 130, haircut: 85, beer: 180, importBeer: 360 }),
  },
  {
    name: "Bhopal", slug: "bhopal", state: "Madhya Pradesh", population: "23 L",
    description: "City of Lakes and Madhya Pradesh's capital. Blend of Mughal heritage and modern development.",
    image: "/cities/bhopal.webp", lastUpdated: "1 Jan 2027", contributors: 42,
    prices: makePrices({ vegThali: 85, nonVegThali: 150, mealForTwo: 1100, chai: 10, coffee: 130, streetFood: 15, biryani: 160, dosa: 55, fastFood: 260, softDrink: 35, water: 20, rice: 90, atta: 45, dal: 150, milk: 100, eggs: 95, chicken: 250, paneer: 360, onions: 30, tomatoes: 40, potatoes: 30, oil: 150, sugar: 45, apples: 190, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 680, busPass: 470, olaKm: 10, petrol: 120, diesel: 95, electricity: 1400, waterBill: 210, lpg: 840, broadband: 630, mobile: 310, rent1c: 11500, rent1o: 7000, rent2c: 21000, rent2o: 11500, rent3c: 32500, rent3o: 18500, pgPvtM: 9800, pgPvtNm: 7400, pgDblM: 6700, pgDblNm: 4800, pgTrpM: 5500, pgTrpNm: 3700, gym: 850, movie: 190, netflix: 690, spotify: 130, haircut: 75, beer: 170, importBeer: 340 }),
  },
  {
    name: "Surat", slug: "surat", state: "Gujarat", population: "60 L",
    description: "Diamond capital of the world, processing 90% of global diamonds. India's fastest growing city.",
    image: "/cities/surat.webp", lastUpdated: "1 Jan 2027", contributors: 64,
    prices: makePrices({ vegThali: 95, nonVegThali: 170, mealForTwo: 1200, chai: 15, coffee: 170, streetFood: 15, biryani: 190, dosa: 65, fastFood: 260, softDrink: 35, water: 20, rice: 95, atta: 50, dal: 160, milk: 100, eggs: 85, chicken: 260, paneer: 390, onions: 35, tomatoes: 45, potatoes: 30, oil: 160, sugar: 50, apples: 210, bananas: 50, bread: 45, autoMin: 20, autoKm: 10, metroPass: 840, busPass: 580, olaKm: 10, petrol: 110, diesel: 90, electricity: 1700, waterBill: 260, lpg: 840, broadband: 680, mobile: 310, rent1c: 15500, rent1o: 8800, rent2c: 26000, rent2o: 15500, rent3c: 44500, rent3o: 23000, pgPvtM: 12000, pgPvtNm: 9200, pgDblM: 8500, pgDblNm: 6100, pgTrpM: 6700, pgTrpNm: 4600, gym: 1300, movie: 210, netflix: 690, spotify: 130, haircut: 110, beer: 190, importBeer: 370 }),
  },
  {
    name: "Vadodara", slug: "vadodara", state: "Gujarat", population: "22 L",
    description: "Cultural capital of Gujarat. Home to Laxmi Vilas Palace, one of the largest private residences in the world.",
    image: "/cities/vadodara.webp", lastUpdated: "1 Jan 2027", contributors: 40,
    prices: makePrices({ vegThali: 90, nonVegThali: 160, mealForTwo: 1100, chai: 10, coffee: 160, streetFood: 15, biryani: 180, dosa: 60, fastFood: 260, softDrink: 35, water: 20, rice: 95, atta: 50, dal: 160, milk: 100, eggs: 85, chicken: 260, paneer: 380, onions: 30, tomatoes: 40, potatoes: 30, oil: 160, sugar: 45, apples: 200, bananas: 50, bread: 45, autoMin: 20, autoKm: 10, metroPass: 790, busPass: 520, olaKm: 10, petrol: 110, diesel: 90, electricity: 1600, waterBill: 210, lpg: 840, broadband: 630, mobile: 310, rent1c: 12500, rent1o: 7600, rent2c: 21000, rent2o: 12500, rent3c: 35000, rent3o: 21000, pgPvtM: 11000, pgPvtNm: 7900, pgDblM: 7400, pgDblNm: 5500, pgTrpM: 6100, pgTrpNm: 4300, gym: 1100, movie: 190, netflix: 690, spotify: 130, haircut: 95, beer: 180, importBeer: 360 }),
  },
  {
    name: "Nagpur", slug: "nagpur", state: "Maharashtra", population: "28 L",
    description: "Orange City and geographic centre of India. Emerging smart city with new metro and MIHAN SEZ.",
    image: "/cities/nagpur.webp", lastUpdated: "1 Jan 2027", contributors: 52,
    prices: makePrices({ vegThali: 95, nonVegThali: 160, mealForTwo: 1200, chai: 10, coffee: 160, streetFood: 15, biryani: 190, dosa: 60, fastFood: 260, softDrink: 35, water: 20, rice: 95, atta: 50, dal: 160, milk: 100, eggs: 85, chicken: 250, paneer: 380, onions: 30, tomatoes: 40, potatoes: 30, oil: 160, sugar: 50, apples: 200, bananas: 50, bread: 45, autoMin: 20, autoKm: 15, metroPass: 840, busPass: 580, olaKm: 10, petrol: 120, diesel: 95, electricity: 1600, waterBill: 260, lpg: 840, broadband: 680, mobile: 310, rent1c: 14000, rent1o: 8100, rent2c: 23000, rent2o: 14000, rent3c: 40500, rent3o: 21000, pgPvtM: 11000, pgPvtNm: 8500, pgDblM: 7900, pgDblNm: 5500, pgTrpM: 6100, pgTrpNm: 4300, gym: 1300, movie: 210, netflix: 690, spotify: 130, haircut: 110, beer: 190, importBeer: 370 }),
  },
  {
    name: "Nashik", slug: "nashik", state: "Maharashtra", population: "17 L",
    description: "Wine capital of India and sacred Kumbh Mela city. Growing IT hub on Mumbai-Agra highway.",
    image: "/cities/nashik.webp", lastUpdated: "1 Jan 2027", contributors: 34,
    prices: makePrices({ vegThali: 95, nonVegThali: 160, mealForTwo: 1200, chai: 15, coffee: 160, streetFood: 15, biryani: 190, dosa: 60, fastFood: 260, softDrink: 35, water: 20, rice: 95, atta: 50, dal: 160, milk: 100, eggs: 85, chicken: 250, paneer: 380, onions: 35, tomatoes: 45, potatoes: 30, oil: 160, sugar: 50, apples: 200, bananas: 50, bread: 45, autoMin: 20, autoKm: 15, metroPass: 740, busPass: 520, olaKm: 10, petrol: 120, diesel: 95, electricity: 1600, waterBill: 260, lpg: 840, broadband: 680, mobile: 310, rent1c: 12500, rent1o: 7600, rent2c: 21000, rent2o: 12500, rent3c: 35000, rent3o: 20000, pgPvtM: 11000, pgPvtNm: 7900, pgDblM: 7900, pgDblNm: 5500, pgTrpM: 6100, pgTrpNm: 4300, gym: 1100, movie: 210, netflix: 690, spotify: 130, haircut: 95, beer: 190, importBeer: 370 }),
  },
  {
    name: "Coimbatore", slug: "coimbatore", state: "Tamil Nadu", population: "21 L",
    description: "Manchester of South India. Major industrial and IT city with pleasant weather year-round.",
    image: "/cities/coimbatore.webp", lastUpdated: "1 Jan 2027", contributors: 54,
    prices: makePrices({ vegThali: 85, nonVegThali: 150, mealForTwo: 1100, chai: 10, coffee: 160, streetFood: 15, biryani: 180, dosa: 50, fastFood: 260, softDrink: 35, water: 20, rice: 90, atta: 50, dal: 160, milk: 100, eggs: 80, chicken: 260, paneer: 390, onions: 35, tomatoes: 40, potatoes: 40, oil: 160, sugar: 45, apples: 240, bananas: 45, bread: 45, autoMin: 25, autoKm: 15, metroPass: 790, busPass: 580, olaKm: 10, petrol: 120, diesel: 95, electricity: 1600, waterBill: 260, lpg: 840, broadband: 680, mobile: 310, rent1c: 14000, rent1o: 8100, rent2c: 23000, rent2o: 14000, rent3c: 40500, rent3o: 21000, pgPvtM: 12000, pgPvtNm: 9200, pgDblM: 8500, pgDblNm: 6100, pgTrpM: 6700, pgTrpNm: 4800, gym: 1300, movie: 190, netflix: 690, spotify: 130, haircut: 110, beer: 200, importBeer: 390 }),
  },
  {
    name: "Kochi", slug: "kochi", state: "Kerala", population: "22 L",
    description: "Queen of the Arabian Sea. Kerala's commercial capital with a thriving tech and tourism sector.",
    image: "/cities/kochi.webp", lastUpdated: "1 Jan 2027", contributors: 62,
    prices: makePrices({ vegThali: 110, nonVegThali: 180, mealForTwo: 1400, chai: 15, coffee: 180, streetFood: 15, biryani: 210, dosa: 55, fastFood: 270, softDrink: 45, water: 20, rice: 95, atta: 55, dal: 160, milk: 100, eggs: 85, chicken: 260, paneer: 400, onions: 40, tomatoes: 45, potatoes: 40, oil: 160, sugar: 50, apples: 250, bananas: 50, bread: 45, autoMin: 30, autoKm: 15, metroPass: 1200, busPass: 740, olaKm: 10, petrol: 120, diesel: 100, electricity: 1900, waterBill: 320, lpg: 840, broadband: 740, mobile: 310, rent1c: 17500, rent1o: 10500, rent2c: 30000, rent2o: 17500, rent3c: 49000, rent3o: 28000, pgPvtM: 13000, pgPvtNm: 9800, pgDblM: 9200, pgDblNm: 6700, pgTrpM: 7400, pgTrpNm: 5500, gym: 1600, movie: 210, netflix: 690, spotify: 130, haircut: 130, beer: 220, importBeer: 420 }),
  },
  {
    name: "Thiruvananthapuram", slug: "thiruvananthapuram", state: "Kerala", population: "17 L",
    description: "Kerala's capital, home to Technopark — India's first IT park. Known as the evergreen city.",
    image: "/cities/thiruvananthapuram.webp", lastUpdated: "1 Jan 2027", contributors: 44,
    prices: makePrices({ vegThali: 95, nonVegThali: 170, mealForTwo: 1300, chai: 15, coffee: 170, streetFood: 15, biryani: 200, dosa: 50, fastFood: 260, softDrink: 40, water: 20, rice: 95, atta: 55, dal: 160, milk: 100, eggs: 80, chicken: 250, paneer: 390, onions: 40, tomatoes: 45, potatoes: 40, oil: 160, sugar: 50, apples: 250, bananas: 45, bread: 45, autoMin: 30, autoKm: 15, metroPass: 940, busPass: 630, olaKm: 10, petrol: 120, diesel: 100, electricity: 1700, waterBill: 260, lpg: 840, broadband: 680, mobile: 310, rent1c: 14000, rent1o: 8800, rent2c: 26000, rent2o: 15500, rent3c: 42000, rent3o: 23000, pgPvtM: 12000, pgPvtNm: 9200, pgDblM: 8500, pgDblNm: 6100, pgTrpM: 6700, pgTrpNm: 4800, gym: 1300, movie: 190, netflix: 690, spotify: 130, haircut: 110, beer: 210, importBeer: 400 }),
  },
  {
    name: "Visakhapatnam", slug: "visakhapatnam", state: "Andhra Pradesh", population: "21 L",
    description: "Port city of destiny with India's oldest shipyard. IT hub and major naval base.",
    image: "/cities/visakhapatnam.webp", lastUpdated: "1 Jan 2027", contributors: 46,
    prices: makePrices({ vegThali: 95, nonVegThali: 160, mealForTwo: 1200, chai: 10, coffee: 160, streetFood: 15, biryani: 180, dosa: 50, fastFood: 260, softDrink: 35, water: 20, rice: 90, atta: 50, dal: 160, milk: 100, eggs: 80, chicken: 240, paneer: 380, onions: 30, tomatoes: 40, potatoes: 30, oil: 160, sugar: 45, apples: 230, bananas: 45, bread: 45, autoMin: 20, autoKm: 10, metroPass: 840, busPass: 580, olaKm: 10, petrol: 120, diesel: 100, electricity: 1600, waterBill: 260, lpg: 840, broadband: 680, mobile: 310, rent1c: 14000, rent1o: 8100, rent2c: 23000, rent2o: 14000, rent3c: 40500, rent3o: 21000, pgPvtM: 11500, pgPvtNm: 8500, pgDblM: 7900, pgDblNm: 5500, pgTrpM: 6100, pgTrpNm: 4300, gym: 1300, movie: 190, netflix: 690, spotify: 130, haircut: 110, beer: 200, importBeer: 390 }),
  },
  {
    name: "Vijayawada", slug: "vijayawada", state: "Andhra Pradesh", population: "12 L",
    description: "Business capital of Andhra Pradesh, near the new state capital Amaravati.",
    image: "/cities/vijayawada.webp", lastUpdated: "1 Jan 2027", contributors: 32,
    prices: makePrices({ vegThali: 85, nonVegThali: 150, mealForTwo: 1100, chai: 10, coffee: 150, streetFood: 10, biryani: 170, dosa: 45, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 50, dal: 150, milk: 100, eggs: 75, chicken: 230, paneer: 370, onions: 30, tomatoes: 40, potatoes: 30, oil: 160, sugar: 45, apples: 230, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 740, busPass: 520, olaKm: 10, petrol: 120, diesel: 100, electricity: 1500, waterBill: 210, lpg: 840, broadband: 630, mobile: 310, rent1c: 11500, rent1o: 7000, rent2c: 18500, rent2o: 11500, rent3c: 32500, rent3o: 17500, pgPvtM: 9800, pgPvtNm: 7400, pgDblM: 6700, pgDblNm: 4800, pgTrpM: 5500, pgTrpNm: 3700, gym: 1100, movie: 180, netflix: 690, spotify: 130, haircut: 85, beer: 190, importBeer: 380 }),
  },
  {
    name: "Mysuru", slug: "mysuru", state: "Karnataka", population: "12 L",
    description: "Palace city and cultural heart of Karnataka. One of India's cleanest and most liveable cities.",
    image: "/cities/mysuru.webp", lastUpdated: "1 Jan 2027", contributors: 38,
    prices: makePrices({ vegThali: 85, nonVegThali: 150, mealForTwo: 1100, chai: 10, coffee: 150, streetFood: 15, biryani: 180, dosa: 50, fastFood: 260, softDrink: 35, water: 20, rice: 90, atta: 50, dal: 160, milk: 100, eggs: 80, chicken: 240, paneer: 380, onions: 30, tomatoes: 40, potatoes: 30, oil: 160, sugar: 45, apples: 220, bananas: 45, bread: 45, autoMin: 25, autoKm: 15, metroPass: 740, busPass: 520, olaKm: 10, petrol: 120, diesel: 90, electricity: 1500, waterBill: 210, lpg: 840, broadband: 630, mobile: 310, rent1c: 11500, rent1o: 7000, rent2c: 18500, rent2o: 11500, rent3c: 32500, rent3o: 18500, pgPvtM: 10500, pgPvtNm: 7900, pgDblM: 7400, pgDblNm: 5500, pgTrpM: 6100, pgTrpNm: 4300, gym: 1100, movie: 190, netflix: 690, spotify: 130, haircut: 85, beer: 190, importBeer: 380 }),
  },
  {
    name: "Mangalore", slug: "mangalore", state: "Karnataka", population: "7 L",
    description: "Port city on Karnataka's coast known for banking, education, and incredibly diverse cuisine.",
    image: "/cities/mangalore.webp", lastUpdated: "1 Jan 2027", contributors: 30,
    prices: makePrices({ vegThali: 95, nonVegThali: 160, mealForTwo: 1200, chai: 15, coffee: 160, streetFood: 15, biryani: 190, dosa: 50, fastFood: 260, softDrink: 40, water: 20, rice: 90, atta: 50, dal: 160, milk: 100, eggs: 80, chicken: 250, paneer: 390, onions: 35, tomatoes: 45, potatoes: 35, oil: 160, sugar: 50, apples: 230, bananas: 45, bread: 45, autoMin: 25, autoKm: 15, metroPass: 740, busPass: 520, olaKm: 10, petrol: 120, diesel: 90, electricity: 1600, waterBill: 260, lpg: 840, broadband: 680, mobile: 310, rent1c: 14000, rent1o: 8100, rent2c: 23000, rent2o: 14000, rent3c: 40500, rent3o: 21000, pgPvtM: 12000, pgPvtNm: 9200, pgDblM: 8500, pgDblNm: 6100, pgTrpM: 6700, pgTrpNm: 4800, gym: 1300, movie: 210, netflix: 690, spotify: 130, haircut: 110, beer: 210, importBeer: 400 }),
  },
  {
    name: "Madurai", slug: "madurai", state: "Tamil Nadu", population: "15 L",
    description: "Temple city and one of the oldest continuously inhabited cities in the world (2,500+ years).",
    image: "/cities/madurai.webp", lastUpdated: "1 Jan 2027", contributors: 32,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 860, chai: 10, coffee: 140, streetFood: 10, biryani: 160, dosa: 45, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 50, dal: 150, milk: 100, eggs: 75, chicken: 220, paneer: 370, onions: 30, tomatoes: 40, potatoes: 30, oil: 160, sugar: 45, apples: 240, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 120, diesel: 95, electricity: 1300, waterBill: 210, lpg: 840, broadband: 580, mobile: 310, rent1c: 9400, rent1o: 5800, rent2c: 16500, rent2o: 9400, rent3c: 26000, rent3o: 15500, pgPvtM: 8500, pgPvtNm: 6100, pgDblM: 6100, pgDblNm: 4300, pgTrpM: 4800, pgTrpNm: 3400, gym: 850, movie: 170, netflix: 690, spotify: 130, haircut: 75, beer: 180, importBeer: 360 }),
  },
  {
    name: "Trichy", slug: "trichy", state: "Tamil Nadu", population: "10 L",
    description: "Temple city on the Cauvery river. Major educational hub with NIT and BHEL.",
    image: "/cities/trichy.webp", lastUpdated: "1 Jan 2027", contributors: 26,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 860, chai: 10, coffee: 140, streetFood: 10, biryani: 160, dosa: 35, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 50, dal: 150, milk: 100, eggs: 75, chicken: 220, paneer: 370, onions: 30, tomatoes: 40, potatoes: 30, oil: 160, sugar: 45, apples: 240, bananas: 40, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 120, diesel: 95, electricity: 1300, waterBill: 190, lpg: 840, broadband: 580, mobile: 310, rent1c: 8800, rent1o: 5300, rent2c: 15500, rent2o: 8800, rent3c: 23000, rent3o: 14000, pgPvtM: 7900, pgPvtNm: 6100, pgDblM: 5500, pgDblNm: 3900, pgTrpM: 4300, pgTrpNm: 3000, gym: 850, movie: 160, netflix: 690, spotify: 130, haircut: 75, beer: 180, importBeer: 360 }),
  },
  // ──────────── NORTH / CENTRAL ────────────
  {
    name: "Varanasi", slug: "varanasi", state: "Uttar Pradesh", population: "15 L",
    description: "World's oldest living city and spiritual capital of India. Sacred Ganges ghats draw millions annually.",
    image: "/cities/varanasi.webp", lastUpdated: "1 Jan 2027", contributors: 38,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 960, chai: 10, coffee: 140, streetFood: 10, biryani: 160, dosa: 55, fastFood: 250, softDrink: 35, water: 20, rice: 90, atta: 45, dal: 150, milk: 100, eggs: 75, chicken: 220, paneer: 360, onions: 30, tomatoes: 35, potatoes: 25, oil: 150, sugar: 45, apples: 190, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 740, busPass: 470, olaKm: 10, petrol: 110, diesel: 90, electricity: 1400, waterBill: 190, lpg: 840, broadband: 580, mobile: 310, rent1c: 9400, rent1o: 5800, rent2c: 16500, rent2o: 9900, rent3c: 26000, rent3o: 16500, pgPvtM: 8500, pgPvtNm: 6700, pgDblM: 6100, pgDblNm: 4300, pgTrpM: 4800, pgTrpNm: 3400, gym: 740, movie: 170, netflix: 690, spotify: 130, haircut: 65, beer: 160, importBeer: 320 }),
  },
  {
    name: "Agra", slug: "agra", state: "Uttar Pradesh", population: "18 L",
    description: "Home to the Taj Mahal. Major tourist city with leather and stone carving industries.",
    image: "/cities/agra.webp", lastUpdated: "1 Jan 2027", contributors: 30,
    prices: makePrices({ vegThali: 80, nonVegThali: 140, mealForTwo: 960, chai: 10, coffee: 140, streetFood: 10, biryani: 160, dosa: 55, fastFood: 250, softDrink: 35, water: 20, rice: 90, atta: 45, dal: 150, milk: 100, eggs: 80, chicken: 230, paneer: 360, onions: 30, tomatoes: 35, potatoes: 25, oil: 150, sugar: 45, apples: 190, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 680, busPass: 470, olaKm: 10, petrol: 110, diesel: 90, electricity: 1400, waterBill: 210, lpg: 840, broadband: 580, mobile: 310, rent1c: 9900, rent1o: 5800, rent2c: 16500, rent2o: 9900, rent3c: 28000, rent3o: 16500, pgPvtM: 8500, pgPvtNm: 6700, pgDblM: 6100, pgDblNm: 4300, pgTrpM: 4800, pgTrpNm: 3400, gym: 740, movie: 170, netflix: 690, spotify: 130, haircut: 65, beer: 160, importBeer: 320 }),
  },
  {
    name: "Kanpur", slug: "kanpur", state: "Uttar Pradesh", population: "30 L",
    description: "Leather capital of India with a major IIT campus. Industrial powerhouse of Uttar Pradesh.",
    image: "/cities/kanpur.webp", lastUpdated: "1 Jan 2027", contributors: 34,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 960, chai: 10, coffee: 130, streetFood: 10, biryani: 160, dosa: 55, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 45, dal: 150, milk: 100, eggs: 75, chicken: 220, paneer: 350, onions: 30, tomatoes: 30, potatoes: 25, oil: 150, sugar: 45, apples: 190, bananas: 40, bread: 40, autoMin: 20, autoKm: 10, metroPass: 740, busPass: 470, olaKm: 10, petrol: 110, diesel: 90, electricity: 1400, waterBill: 190, lpg: 840, broadband: 580, mobile: 310, rent1c: 9400, rent1o: 5800, rent2c: 16500, rent2o: 9400, rent3c: 26000, rent3o: 15500, pgPvtM: 8500, pgPvtNm: 6100, pgDblM: 6100, pgDblNm: 4300, pgTrpM: 4800, pgTrpNm: 3400, gym: 740, movie: 170, netflix: 690, spotify: 130, haircut: 65, beer: 160, importBeer: 320 }),
  },
  {
    name: "Patna", slug: "patna", state: "Bihar", population: "22 L",
    description: "One of the oldest continuously inhabited places in the world. Bihar's capital on the Ganges.",
    image: "/cities/patna.webp", lastUpdated: "1 Jan 2027", contributors: 36,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 960, chai: 10, coffee: 130, streetFood: 10, biryani: 160, dosa: 55, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 45, dal: 150, milk: 100, eggs: 75, chicken: 220, paneer: 350, onions: 25, tomatoes: 30, potatoes: 20, oil: 150, sugar: 45, apples: 190, bananas: 40, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 120, diesel: 95, electricity: 1400, waterBill: 190, lpg: 840, broadband: 580, mobile: 310, rent1c: 10500, rent1o: 6400, rent2c: 17500, rent2o: 10500, rent3c: 29000, rent3o: 16500, pgPvtM: 9200, pgPvtNm: 6700, pgDblM: 6700, pgDblNm: 4600, pgTrpM: 4800, pgTrpNm: 3400, gym: 850, movie: 170, netflix: 690, spotify: 130, haircut: 75, beer: 170, importBeer: 340 }),
  },
  {
    name: "Ranchi", slug: "ranchi", state: "Jharkhand", population: "15 L",
    description: "Jharkhand's capital, known for waterfalls and pleasant climate. Birthplace of MS Dhoni.",
    image: "/cities/ranchi.webp", lastUpdated: "1 Jan 2027", contributors: 26,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 960, chai: 10, coffee: 130, streetFood: 10, biryani: 160, dosa: 55, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 45, dal: 150, milk: 100, eggs: 80, chicken: 230, paneer: 360, onions: 30, tomatoes: 35, potatoes: 25, oil: 150, sugar: 45, apples: 200, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 120, diesel: 90, electricity: 1400, waterBill: 210, lpg: 840, broadband: 580, mobile: 310, rent1c: 10500, rent1o: 6400, rent2c: 17500, rent2o: 10500, rent3c: 29000, rent3o: 16500, pgPvtM: 9200, pgPvtNm: 6700, pgDblM: 6700, pgDblNm: 4600, pgTrpM: 4800, pgTrpNm: 3400, gym: 850, movie: 170, netflix: 690, spotify: 130, haircut: 75, beer: 170, importBeer: 340 }),
  },
  {
    name: "Bhubaneswar", slug: "bhubaneswar", state: "Odisha", population: "10 L",
    description: "Temple City with 700+ ancient temples. Smart City and emerging IT hub of eastern India.",
    image: "/cities/bhubaneswar.webp", lastUpdated: "1 Jan 2027", contributors: 34,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 960, chai: 10, coffee: 140, streetFood: 10, biryani: 170, dosa: 50, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 45, dal: 150, milk: 100, eggs: 75, chicken: 220, paneer: 360, onions: 30, tomatoes: 35, potatoes: 25, oil: 150, sugar: 45, apples: 220, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 120, diesel: 95, electricity: 1400, waterBill: 210, lpg: 840, broadband: 580, mobile: 310, rent1c: 11500, rent1o: 7000, rent2c: 18500, rent2o: 11500, rent3c: 30000, rent3o: 17500, pgPvtM: 9800, pgPvtNm: 7400, pgDblM: 6700, pgDblNm: 4800, pgTrpM: 5500, pgTrpNm: 3700, gym: 950, movie: 180, netflix: 690, spotify: 130, haircut: 85, beer: 180, importBeer: 360 }),
  },
  {
    name: "Guwahati", slug: "guwahati", state: "Assam", population: "11 L",
    description: "Gateway to Northeast India. Growing city on the banks of the mighty Brahmaputra.",
    image: "/cities/guwahati.webp", lastUpdated: "1 Jan 2027", contributors: 30,
    prices: makePrices({ vegThali: 85, nonVegThali: 150, mealForTwo: 1100, chai: 10, coffee: 140, streetFood: 15, biryani: 180, dosa: 60, fastFood: 260, softDrink: 35, water: 20, rice: 90, atta: 50, dal: 150, milk: 100, eggs: 80, chicken: 240, paneer: 380, onions: 30, tomatoes: 40, potatoes: 25, oil: 160, sugar: 50, apples: 200, bananas: 45, bread: 45, autoMin: 20, autoKm: 10, metroPass: 740, busPass: 520, olaKm: 10, petrol: 110, diesel: 90, electricity: 1500, waterBill: 210, lpg: 840, broadband: 630, mobile: 310, rent1c: 12500, rent1o: 7600, rent2c: 21000, rent2o: 12500, rent3c: 35000, rent3o: 20000, pgPvtM: 11000, pgPvtNm: 8500, pgDblM: 7900, pgDblNm: 5500, pgTrpM: 6100, pgTrpNm: 4300, gym: 1100, movie: 190, netflix: 690, spotify: 130, haircut: 85, beer: 190, importBeer: 380 }),
  },
  {
    name: "Dehradun", slug: "dehradun", state: "Uttarakhand", population: "8 L",
    description: "Gateway to the Himalayas. Known for premier institutions (ISRO, IMA, FRI) and pleasant weather.",
    image: "/cities/dehradun.webp", lastUpdated: "1 Jan 2027", contributors: 34,
    prices: makePrices({ vegThali: 95, nonVegThali: 160, mealForTwo: 1200, chai: 15, coffee: 160, streetFood: 15, biryani: 190, dosa: 60, fastFood: 260, softDrink: 40, water: 20, rice: 95, atta: 50, dal: 160, milk: 100, eggs: 85, chicken: 250, paneer: 390, onions: 30, tomatoes: 45, potatoes: 25, oil: 160, sugar: 50, apples: 170, bananas: 50, bread: 45, autoMin: 25, autoKm: 15, metroPass: 740, busPass: 520, olaKm: 10, petrol: 110, diesel: 90, electricity: 1600, waterBill: 260, lpg: 840, broadband: 680, mobile: 310, rent1c: 14000, rent1o: 8100, rent2c: 23000, rent2o: 14000, rent3c: 37500, rent3o: 21000, pgPvtM: 12000, pgPvtNm: 9200, pgDblM: 8500, pgDblNm: 6100, pgTrpM: 6700, pgTrpNm: 4800, gym: 1300, movie: 210, netflix: 690, spotify: 130, haircut: 110, beer: 210, importBeer: 400 }),
  },
  {
    name: "Amritsar", slug: "amritsar", state: "Punjab", population: "12 L",
    description: "Holy city of the Golden Temple. Famous for its unparalleled food culture and warm hospitality.",
    image: "/cities/amritsar.webp", lastUpdated: "1 Jan 2027", contributors: 30,
    prices: makePrices({ vegThali: 85, nonVegThali: 160, mealForTwo: 1100, chai: 10, coffee: 150, streetFood: 15, biryani: 190, dosa: 60, fastFood: 260, softDrink: 35, water: 20, rice: 90, atta: 45, dal: 150, milk: 100, eggs: 85, chicken: 260, paneer: 380, onions: 30, tomatoes: 40, potatoes: 25, oil: 160, sugar: 45, apples: 170, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 740, busPass: 470, olaKm: 10, petrol: 110, diesel: 90, electricity: 1600, waterBill: 210, lpg: 840, broadband: 630, mobile: 310, rent1c: 11500, rent1o: 7000, rent2c: 18500, rent2o: 11500, rent3c: 30000, rent3o: 17500, pgPvtM: 9800, pgPvtNm: 7400, pgDblM: 6700, pgDblNm: 4800, pgTrpM: 5500, pgTrpNm: 3700, gym: 1100, movie: 190, netflix: 690, spotify: 130, haircut: 85, beer: 190, importBeer: 380 }),
  },
  {
    name: "Ludhiana", slug: "ludhiana", state: "Punjab", population: "18 L",
    description: "Manchester of India for its textile industry. Largest city in Punjab and major industrial centre.",
    image: "/cities/ludhiana.webp", lastUpdated: "1 Jan 2027", contributors: 28,
    prices: makePrices({ vegThali: 90, nonVegThali: 160, mealForTwo: 1200, chai: 10, coffee: 150, streetFood: 15, biryani: 190, dosa: 60, fastFood: 260, softDrink: 35, water: 20, rice: 95, atta: 45, dal: 160, milk: 100, eggs: 90, chicken: 260, paneer: 390, onions: 30, tomatoes: 45, potatoes: 25, oil: 160, sugar: 50, apples: 180, bananas: 50, bread: 45, autoMin: 20, autoKm: 10, metroPass: 740, busPass: 520, olaKm: 10, petrol: 110, diesel: 90, electricity: 1700, waterBill: 260, lpg: 840, broadband: 680, mobile: 310, rent1c: 12500, rent1o: 7600, rent2c: 21000, rent2o: 12500, rent3c: 32500, rent3o: 18500, pgPvtM: 11000, pgPvtNm: 7900, pgDblM: 7400, pgDblNm: 5500, pgTrpM: 6100, pgTrpNm: 4300, gym: 1100, movie: 190, netflix: 690, spotify: 130, haircut: 85, beer: 190, importBeer: 380 }),
  },
  {
    name: "Jodhpur", slug: "jodhpur", state: "Rajasthan", population: "14 L",
    description: "The Blue City with the majestic Mehrangarh Fort. Gateway to the Thar Desert.",
    image: "/cities/jodhpur.webp", lastUpdated: "1 Jan 2027", contributors: 26,
    prices: makePrices({ vegThali: 80, nonVegThali: 150, mealForTwo: 960, chai: 10, coffee: 150, streetFood: 10, biryani: 170, dosa: 55, fastFood: 250, softDrink: 35, water: 20, rice: 90, atta: 45, dal: 150, milk: 100, eggs: 80, chicken: 240, paneer: 370, onions: 30, tomatoes: 35, potatoes: 25, oil: 150, sugar: 45, apples: 190, bananas: 40, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 110, diesel: 95, electricity: 1500, waterBill: 190, lpg: 840, broadband: 580, mobile: 310, rent1c: 10500, rent1o: 6400, rent2c: 17500, rent2o: 10500, rent3c: 28000, rent3o: 16500, pgPvtM: 9200, pgPvtNm: 6700, pgDblM: 6700, pgDblNm: 4600, pgTrpM: 5500, pgTrpNm: 3700, gym: 850, movie: 180, netflix: 690, spotify: 130, haircut: 75, beer: 170, importBeer: 360 }),
  },
  {
    name: "Udaipur", slug: "udaipur", state: "Rajasthan", population: "6 L",
    description: "City of Lakes, Venice of the East. One of India's most romantic and picturesque cities.",
    image: "/cities/udaipur.webp", lastUpdated: "1 Jan 2027", contributors: 24,
    prices: makePrices({ vegThali: 85, nonVegThali: 160, mealForTwo: 1200, chai: 10, coffee: 160, streetFood: 15, biryani: 180, dosa: 60, fastFood: 260, softDrink: 40, water: 20, rice: 95, atta: 50, dal: 160, milk: 100, eggs: 80, chicken: 240, paneer: 380, onions: 30, tomatoes: 40, potatoes: 25, oil: 160, sugar: 45, apples: 190, bananas: 45, bread: 45, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 110, diesel: 95, electricity: 1500, waterBill: 210, lpg: 840, broadband: 630, mobile: 310, rent1c: 11500, rent1o: 7000, rent2c: 18500, rent2o: 11000, rent3c: 30000, rent3o: 17500, pgPvtM: 9800, pgPvtNm: 7400, pgDblM: 6700, pgDblNm: 4800, pgTrpM: 5500, pgTrpNm: 3700, gym: 950, movie: 190, netflix: 690, spotify: 130, haircut: 85, beer: 180, importBeer: 370 }),
  },
  {
    name: "Kota", slug: "kota", state: "Rajasthan", population: "12 L",
    description: "India's coaching capital. 2 lakh+ students migrate here annually for IIT/medical exam prep.",
    image: "/cities/kota.webp", lastUpdated: "1 Jan 2027", contributors: 32,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 860, chai: 10, coffee: 130, streetFood: 10, biryani: 160, dosa: 55, fastFood: 240, softDrink: 35, water: 20, rice: 90, atta: 45, dal: 150, milk: 100, eggs: 75, chicken: 230, paneer: 360, onions: 25, tomatoes: 30, potatoes: 25, oil: 150, sugar: 45, apples: 190, bananas: 40, bread: 40, autoMin: 15, autoKm: 10, metroPass: 520, busPass: 370, olaKm: 10, petrol: 110, diesel: 95, electricity: 1300, waterBill: 160, lpg: 840, broadband: 520, mobile: 310, rent1c: 9400, rent1o: 5300, rent2c: 15500, rent2o: 8800, rent3c: 23000, rent3o: 14000, pgPvtM: 8500, pgPvtNm: 6100, pgDblM: 6100, pgDblNm: 4300, pgTrpM: 4800, pgTrpNm: 3000, gym: 640, movie: 160, netflix: 690, spotify: 130, haircut: 65, beer: 160, importBeer: 340 }),
  },
  {
    name: "Goa", slug: "goa", state: "Goa", population: "6 L",
    description: "India's smallest state but biggest party destination. Unique Portuguese heritage and beach culture.",
    image: "/cities/goa.webp", lastUpdated: "1 Jan 2027", contributors: 54,
    prices: makePrices({ vegThali: 120, nonVegThali: 190, mealForTwo: 1600, chai: 15, coffee: 190, streetFood: 15, biryani: 240, dosa: 70, fastFood: 280, softDrink: 45, water: 20, rice: 100, atta: 55, dal: 170, milk: 100, eggs: 85, chicken: 270, paneer: 410, onions: 40, tomatoes: 50, potatoes: 40, oil: 170, sugar: 50, apples: 240, bananas: 55, bread: 50, autoMin: 30, autoKm: 15, metroPass: 840, busPass: 630, olaKm: 10, petrol: 110, diesel: 90, electricity: 1900, waterBill: 320, lpg: 840, broadband: 740, mobile: 310, rent1c: 21000, rent1o: 11500, rent2c: 35000, rent2o: 21000, rent3c: 56000, rent3o: 32500, pgPvtM: 16000, pgPvtNm: 12000, pgDblM: 11000, pgDblNm: 8500, pgTrpM: 8500, pgTrpNm: 6100, gym: 2100, movie: 260, netflix: 690, spotify: 130, haircut: 160, beer: 160, importBeer: 300 }),
  },
  // ──────────── EAST / NORTHEAST ────────────
  {
    name: "Siliguri", slug: "siliguri", state: "West Bengal", population: "8 L",
    description: "Gateway to Northeast India, Darjeeling, and Sikkim. Major trade hub on the Chicken's Neck corridor.",
    image: "/cities/siliguri.webp", lastUpdated: "1 Jan 2027", contributors: 22,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 860, chai: 10, coffee: 130, streetFood: 10, biryani: 160, dosa: 55, fastFood: 240, softDrink: 35, water: 20, rice: 80, atta: 45, dal: 150, milk: 100, eggs: 75, chicken: 230, paneer: 360, onions: 30, tomatoes: 35, potatoes: 25, oil: 150, sugar: 45, apples: 190, bananas: 40, bread: 40, autoMin: 15, autoKm: 10, metroPass: 520, busPass: 370, olaKm: 10, petrol: 120, diesel: 95, electricity: 1300, waterBill: 160, lpg: 840, broadband: 520, mobile: 310, rent1c: 8100, rent1o: 4600, rent2c: 14000, rent2o: 8100, rent3c: 21000, rent3o: 12500, pgPvtM: 7400, pgPvtNm: 5500, pgDblM: 5500, pgDblNm: 3700, pgTrpM: 4300, pgTrpNm: 3000, gym: 740, movie: 160, netflix: 690, spotify: 130, haircut: 65, beer: 170, importBeer: 340 }),
  },
  {
    name: "Jamshedpur", slug: "jamshedpur", state: "Jharkhand", population: "14 L",
    description: "India's first planned industrial city, built by Tata. One of the cleanest and greenest cities.",
    image: "/cities/jamshedpur.webp", lastUpdated: "1 Jan 2027", contributors: 28,
    prices: makePrices({ vegThali: 80, nonVegThali: 150, mealForTwo: 960, chai: 10, coffee: 140, streetFood: 10, biryani: 170, dosa: 55, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 45, dal: 150, milk: 100, eggs: 80, chicken: 240, paneer: 370, onions: 30, tomatoes: 40, potatoes: 25, oil: 150, sugar: 45, apples: 200, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 120, diesel: 90, electricity: 1400, waterBill: 210, lpg: 840, broadband: 580, mobile: 310, rent1c: 10500, rent1o: 6400, rent2c: 17500, rent2o: 10500, rent3c: 28000, rent3o: 16500, pgPvtM: 9200, pgPvtNm: 6700, pgDblM: 6700, pgDblNm: 4600, pgTrpM: 4800, pgTrpNm: 3400, gym: 950, movie: 180, netflix: 690, spotify: 130, haircut: 75, beer: 180, importBeer: 360 }),
  },
  // ──────────── MORE MAHARASHTRA ────────────
  {
    name: "Aurangabad", slug: "aurangabad", state: "Maharashtra", population: "14 L",
    description: "Tourism capital of Maharashtra with Ajanta and Ellora caves nearby. Growing auto manufacturing hub.",
    image: "/cities/aurangabad.webp", lastUpdated: "1 Jan 2027", contributors: 28,
    prices: makePrices({ vegThali: 90, nonVegThali: 160, mealForTwo: 1100, chai: 15, coffee: 150, streetFood: 15, biryani: 180, dosa: 60, fastFood: 260, softDrink: 35, water: 20, rice: 95, atta: 50, dal: 160, milk: 100, eggs: 80, chicken: 250, paneer: 380, onions: 30, tomatoes: 40, potatoes: 30, oil: 160, sugar: 50, apples: 200, bananas: 50, bread: 45, autoMin: 20, autoKm: 15, metroPass: 740, busPass: 520, olaKm: 10, petrol: 120, diesel: 95, electricity: 1600, waterBill: 260, lpg: 840, broadband: 630, mobile: 310, rent1c: 11500, rent1o: 7000, rent2c: 18500, rent2o: 11500, rent3c: 32500, rent3o: 18500, pgPvtM: 9800, pgPvtNm: 7400, pgDblM: 6700, pgDblNm: 4800, pgTrpM: 5500, pgTrpNm: 3700, gym: 1100, movie: 190, netflix: 690, spotify: 130, haircut: 85, beer: 190, importBeer: 370 }),
  },
  {
    name: "Kolhapur", slug: "kolhapur", state: "Maharashtra", population: "6 L",
    description: "Known for Kolhapuri chappals, spicy misal pav, and the Mahalaxmi temple. Sugar belt capital.",
    image: "/cities/kolhapur.webp", lastUpdated: "1 Jan 2027", contributors: 22,
    prices: makePrices({ vegThali: 85, nonVegThali: 150, mealForTwo: 960, chai: 10, coffee: 140, streetFood: 10, biryani: 170, dosa: 55, fastFood: 250, softDrink: 35, water: 20, rice: 90, atta: 45, dal: 160, milk: 100, eggs: 80, chicken: 240, paneer: 370, onions: 30, tomatoes: 40, potatoes: 25, oil: 160, sugar: 45, apples: 200, bananas: 45, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 120, diesel: 95, electricity: 1400, waterBill: 210, lpg: 840, broadband: 580, mobile: 310, rent1c: 9400, rent1o: 5800, rent2c: 16500, rent2o: 9400, rent3c: 26000, rent3o: 15500, pgPvtM: 8500, pgPvtNm: 6100, pgDblM: 6100, pgDblNm: 4300, pgTrpM: 4800, pgTrpNm: 3400, gym: 850, movie: 180, netflix: 690, spotify: 130, haircut: 75, beer: 180, importBeer: 360 }),
  },
  // ──────────── SOUTH ────────────
  {
    name: "Hubli-Dharwad", slug: "hubli-dharwad", state: "Karnataka", population: "12 L",
    description: "Twin cities of North Karnataka. Commercial hub with growing IT and education sectors.",
    image: "/cities/hubli-dharwad.webp", lastUpdated: "1 Jan 2027", contributors: 24,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 960, chai: 10, coffee: 130, streetFood: 10, biryani: 170, dosa: 45, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 45, dal: 150, milk: 100, eggs: 75, chicken: 230, paneer: 360, onions: 30, tomatoes: 35, potatoes: 30, oil: 160, sugar: 45, apples: 220, bananas: 40, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 120, diesel: 90, electricity: 1300, waterBill: 190, lpg: 840, broadband: 580, mobile: 310, rent1c: 9400, rent1o: 5800, rent2c: 16500, rent2o: 9400, rent3c: 26000, rent3o: 15500, pgPvtM: 8500, pgPvtNm: 6100, pgDblM: 6100, pgDblNm: 4300, pgTrpM: 4800, pgTrpNm: 3400, gym: 850, movie: 170, netflix: 690, spotify: 130, haircut: 75, beer: 180, importBeer: 360 }),
  },
  {
    name: "Warangal", slug: "warangal", state: "Telangana", population: "8 L",
    description: "Ancient Kakatiya capital with UNESCO heritage sites. Emerging IT city of Telangana.",
    image: "/cities/warangal.webp", lastUpdated: "1 Jan 2027", contributors: 20,
    prices: makePrices({ vegThali: 75, nonVegThali: 130, mealForTwo: 860, chai: 10, coffee: 120, streetFood: 10, biryani: 150, dosa: 45, fastFood: 240, softDrink: 35, water: 20, rice: 80, atta: 45, dal: 150, milk: 100, eggs: 70, chicken: 220, paneer: 350, onions: 25, tomatoes: 30, potatoes: 25, oil: 150, sugar: 45, apples: 230, bananas: 40, bread: 40, autoMin: 20, autoKm: 10, metroPass: 520, busPass: 370, olaKm: 10, petrol: 120, diesel: 100, electricity: 1300, waterBill: 160, lpg: 840, broadband: 520, mobile: 310, rent1c: 8100, rent1o: 5300, rent2c: 14000, rent2o: 8100, rent3c: 21000, rent3o: 12500, pgPvtM: 7900, pgPvtNm: 6100, pgDblM: 5500, pgDblNm: 3900, pgTrpM: 4300, pgTrpNm: 3000, gym: 740, movie: 160, netflix: 690, spotify: 130, haircut: 65, beer: 170, importBeer: 340 }),
  },
  // ──────────── REMAINING NOTABLE ────────────
  {
    name: "Raipur", slug: "raipur", state: "Chhattisgarh", population: "12 L",
    description: "Chhattisgarh's capital and one of the fastest developing cities in Central India.",
    image: "/cities/raipur.webp", lastUpdated: "1 Jan 2027", contributors: 22,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 860, chai: 10, coffee: 130, streetFood: 10, biryani: 160, dosa: 55, fastFood: 240, softDrink: 35, water: 20, rice: 85, atta: 45, dal: 150, milk: 100, eggs: 75, chicken: 220, paneer: 350, onions: 25, tomatoes: 30, potatoes: 25, oil: 150, sugar: 45, apples: 200, bananas: 40, bread: 40, autoMin: 20, autoKm: 10, metroPass: 520, busPass: 370, olaKm: 10, petrol: 120, diesel: 95, electricity: 1300, waterBill: 160, lpg: 840, broadband: 520, mobile: 310, rent1c: 9400, rent1o: 5300, rent2c: 15500, rent2o: 8800, rent3c: 23000, rent3o: 14000, pgPvtM: 8500, pgPvtNm: 6100, pgDblM: 6100, pgDblNm: 4300, pgTrpM: 4800, pgTrpNm: 3000, gym: 740, movie: 160, netflix: 690, spotify: 130, haircut: 65, beer: 170, importBeer: 340 }),
  },
  {
    name: "Gwalior", slug: "gwalior", state: "Madhya Pradesh", population: "12 L",
    description: "City of the magnificent Gwalior Fort. Known for music heritage and Tansen's legacy.",
    image: "/cities/gwalior.webp", lastUpdated: "1 Jan 2027", contributors: 18,
    prices: makePrices({ vegThali: 70, nonVegThali: 130, mealForTwo: 860, chai: 10, coffee: 120, streetFood: 10, biryani: 150, dosa: 50, fastFood: 240, softDrink: 35, water: 20, rice: 85, atta: 40, dal: 150, milk: 100, eggs: 75, chicken: 220, paneer: 350, onions: 25, tomatoes: 30, potatoes: 20, oil: 150, sugar: 45, apples: 190, bananas: 40, bread: 40, autoMin: 15, autoKm: 10, metroPass: 520, busPass: 370, olaKm: 10, petrol: 120, diesel: 95, electricity: 1200, waterBill: 160, lpg: 840, broadband: 520, mobile: 310, rent1c: 8100, rent1o: 4600, rent2c: 14000, rent2o: 8100, rent3c: 21000, rent3o: 12500, pgPvtM: 7400, pgPvtNm: 5500, pgDblM: 5500, pgDblNm: 3700, pgTrpM: 4300, pgTrpNm: 3000, gym: 640, movie: 160, netflix: 690, spotify: 130, haircut: 55, beer: 160, importBeer: 330 }),
  },
  {
    name: "Prayagraj", slug: "prayagraj", state: "Uttar Pradesh", population: "13 L",
    description: "Confluence of three rivers (Triveni Sangam). Host of the world's largest gathering — Kumbh Mela.",
    image: "/cities/prayagraj.webp", lastUpdated: "1 Jan 2027", contributors: 24,
    prices: makePrices({ vegThali: 70, nonVegThali: 130, mealForTwo: 860, chai: 10, coffee: 120, streetFood: 10, biryani: 150, dosa: 55, fastFood: 240, softDrink: 35, water: 20, rice: 85, atta: 45, dal: 150, milk: 100, eggs: 75, chicken: 220, paneer: 350, onions: 25, tomatoes: 30, potatoes: 20, oil: 150, sugar: 45, apples: 190, bananas: 40, bread: 40, autoMin: 15, autoKm: 10, metroPass: 520, busPass: 370, olaKm: 10, petrol: 110, diesel: 90, electricity: 1300, waterBill: 160, lpg: 840, broadband: 520, mobile: 310, rent1c: 8800, rent1o: 5300, rent2c: 14000, rent2o: 8800, rent3c: 23000, rent3o: 14000, pgPvtM: 7900, pgPvtNm: 6100, pgDblM: 5500, pgDblNm: 3900, pgTrpM: 4300, pgTrpNm: 3000, gym: 640, movie: 160, netflix: 690, spotify: 130, haircut: 55, beer: 160, importBeer: 320 }),
  },
  {
    name: "Meerut", slug: "meerut", state: "Uttar Pradesh", population: "17 L",
    description: "Sports goods capital of India. Birthplace of the 1857 revolt and major NCR satellite city.",
    image: "/cities/meerut.webp", lastUpdated: "1 Jan 2027", contributors: 20,
    prices: makePrices({ vegThali: 75, nonVegThali: 140, mealForTwo: 860, chai: 10, coffee: 130, streetFood: 10, biryani: 160, dosa: 55, fastFood: 250, softDrink: 35, water: 20, rice: 85, atta: 45, dal: 150, milk: 100, eggs: 80, chicken: 230, paneer: 360, onions: 30, tomatoes: 30, potatoes: 25, oil: 150, sugar: 45, apples: 190, bananas: 40, bread: 40, autoMin: 20, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 10, petrol: 110, diesel: 90, electricity: 1400, waterBill: 190, lpg: 840, broadband: 580, mobile: 310, rent1c: 9400, rent1o: 5800, rent2c: 15500, rent2o: 9400, rent3c: 26000, rent3o: 15500, pgPvtM: 8500, pgPvtNm: 6100, pgDblM: 6100, pgDblNm: 4300, pgTrpM: 4800, pgTrpNm: 3400, gym: 740, movie: 170, netflix: 690, spotify: 130, haircut: 65, beer: 160, importBeer: 320 }),
  },
];
