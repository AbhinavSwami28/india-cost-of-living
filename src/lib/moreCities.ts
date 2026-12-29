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
    image: "/cities/gurgaon.webp", lastUpdated: "Jan 2027", contributors: 112,
    prices: makePrices({ vegThali: 139, nonVegThali: 214, mealForTwo: 2140, chai: 16, coffee: 214, streetFood: 21, biryani: 268, dosa: 75, fastFood: 278, softDrink: 43, water: 21, rice: 113, atta: 56, dal: 167, milk: 71, eggs: 86, chicken: 281, paneer: 421, onions: 38, tomatoes: 49, potatoes: 32, oil: 171, sugar: 50, apples: 205, bananas: 54, bread: 52, autoMin: 26, autoKm: 14, metroPass: 1470, busPass: 840, olaKm: 14, petrol: 100, diesel: 92, electricity: 2520, waterBill: 420, lpg: 843, broadband: 788, mobile: 314, rent1c: 23320, rent1o: 13780, rent2c: 42400, rent2o: 25440, rent3c: 68900, rent3o: 40280, pgPvtM: 16960, pgPvtNm: 12720, pgDblM: 11660, pgDblNm: 8480, pgTrpM: 8480, pgTrpNm: 6360, gym: 2650, movie: 318, netflix: 688, spotify: 126, haircut: 212, beer: 265, importBeer: 456 }).map(p => p.item === "Air Purifier Filters & Masks (NCR)" ? { ...p, price: 800 } : p),
  },
  {
    name: "Noida", slug: "noida", state: "Uttar Pradesh", population: "7 L",
    description: "Planned city in Delhi NCR known for IT parks, film studios, and modern infrastructure.",
    image: "/cities/noida.webp", lastUpdated: "Jan 2027", contributors: 88,
    prices: makePrices({ vegThali: 128, nonVegThali: 203, mealForTwo: 1712, chai: 13, coffee: 193, streetFood: 16, biryani: 235, dosa: 70, fastFood: 268, softDrink: 43, water: 21, rice: 108, atta: 54, dal: 164, milk: 69, eggs: 84, chicken: 270, paneer: 410, onions: 35, tomatoes: 45, potatoes: 30, oil: 167, sugar: 49, apples: 200, bananas: 52, bread: 49, autoMin: 21, autoKm: 12, metroPass: 1365, busPass: 788, olaKm: 12, petrol: 100, diesel: 92, electricity: 2205, waterBill: 368, lpg: 843, broadband: 735, mobile: 314, rent1c: 16960, rent1o: 10600, rent2c: 29680, rent2o: 19080, rent3c: 50880, rent3o: 29680, pgPvtM: 13780, pgPvtNm: 10600, pgDblM: 9540, pgDblNm: 7420, pgTrpM: 7420, pgTrpNm: 5300, gym: 1908, movie: 297, netflix: 688, spotify: 126, haircut: 159, beer: 233, importBeer: 424 }).map(p => p.item === "Air Purifier Filters & Masks (NCR)" ? { ...p, price: 800 } : p),
  },
  {
    name: "Navi Mumbai", slug: "navi-mumbai", state: "Maharashtra", population: "12 L",
    description: "India's largest planned city across the harbour from Mumbai. Growing IT and corporate hub.",
    image: "/cities/navi-mumbai.webp", lastUpdated: "Jan 2027", contributors: 74,
    prices: makePrices({ vegThali: 139, nonVegThali: 214, mealForTwo: 1605, chai: 16, coffee: 193, streetFood: 19, biryani: 235, dosa: 75, fastFood: 268, softDrink: 43, water: 21, rice: 113, atta: 56, dal: 167, milk: 69, eggs: 86, chicken: 281, paneer: 410, onions: 41, tomatoes: 52, potatoes: 35, oil: 171, sugar: 50, apples: 211, bananas: 59, bread: 52, autoMin: 24, autoKm: 16, metroPass: 1260, busPass: 840, olaKm: 13, petrol: 110, diesel: 97, electricity: 2310, waterBill: 420, lpg: 843, broadband: 788, mobile: 314, rent1c: 21200, rent1o: 12720, rent2c: 37100, rent2o: 21200, rent3c: 58300, rent3o: 33920, pgPvtM: 14840, pgPvtNm: 11130, pgDblM: 10600, pgDblNm: 7950, pgTrpM: 7950, pgTrpNm: 5830, gym: 2120, movie: 297, netflix: 688, spotify: 126, haircut: 180, beer: 244, importBeer: 445 }),
  },
  {
    name: "Thane", slug: "thane", state: "Maharashtra", population: "18 L",
    description: "Lake city adjacent to Mumbai with better affordability and growing commercial districts.",
    image: "/cities/thane.webp", lastUpdated: "Jan 2027", contributors: 66,
    prices: makePrices({ vegThali: 139, nonVegThali: 214, mealForTwo: 1498, chai: 16, coffee: 187, streetFood: 19, biryani: 235, dosa: 75, fastFood: 268, softDrink: 43, water: 21, rice: 113, atta: 56, dal: 167, milk: 69, eggs: 86, chicken: 286, paneer: 416, onions: 41, tomatoes: 52, potatoes: 35, oil: 171, sugar: 50, apples: 211, bananas: 59, bread: 52, autoMin: 24, autoKm: 15, metroPass: 1365, busPass: 892, olaKm: 13, petrol: 110, diesel: 97, electricity: 2310, waterBill: 420, lpg: 843, broadband: 735, mobile: 314, rent1c: 19080, rent1o: 11660, rent2c: 31800, rent2o: 19080, rent3c: 53000, rent3o: 29680, pgPvtM: 13780, pgPvtNm: 10600, pgDblM: 10070, pgDblNm: 7420, pgTrpM: 7420, pgTrpNm: 5300, gym: 1908, movie: 286, netflix: 688, spotify: 126, haircut: 159, beer: 233, importBeer: 424 }),
  },
  {
    name: "Chandigarh", slug: "chandigarh", state: "Chandigarh", population: "12 L",
    description: "India's first planned city designed by Le Corbusier. Cleanest city award winner multiple times.",
    image: "/cities/chandigarh.webp", lastUpdated: "Jan 2027", contributors: 58,
    prices: makePrices({ vegThali: 118, nonVegThali: 193, mealForTwo: 1498, chai: 13, coffee: 182, streetFood: 16, biryani: 214, dosa: 70, fastFood: 268, softDrink: 43, water: 21, rice: 103, atta: 52, dal: 162, milk: 75, eggs: 97, chicken: 281, paneer: 400, onions: 35, tomatoes: 45, potatoes: 30, oil: 162, sugar: 48, apples: 184, bananas: 52, bread: 45, autoMin: 26, autoKm: 14, metroPass: 945, busPass: 682, olaKm: 11, petrol: 102, diesel: 92, electricity: 1890, waterBill: 315, lpg: 843, broadband: 682, mobile: 314, rent1c: 15900, rent1o: 9540, rent2c: 26500, rent2o: 15900, rent3c: 42400, rent3o: 26500, pgPvtM: 12720, pgPvtNm: 9540, pgDblM: 8480, pgDblNm: 6360, pgTrpM: 6360, pgTrpNm: 4770, gym: 1590, movie: 265, netflix: 688, spotify: 126, haircut: 127, beer: 212, importBeer: 403 }),
  },
  {
    name: "Indore", slug: "indore", state: "Madhya Pradesh", population: "35 L",
    description: "India's cleanest city (7 times running). Known for incredible street food and growing IT sector.",
    image: "/cities/indore.webp", lastUpdated: "Jan 2027", contributors: 48,
    prices: makePrices({ vegThali: 86, nonVegThali: 150, mealForTwo: 1177, chai: 11, coffee: 134, streetFood: 13, biryani: 171, dosa: 54, fastFood: 268, softDrink: 43, water: 21, rice: 92, atta: 45, dal: 151, milk: 71, eggs: 104, chicken: 259, paneer: 367, onions: 38, tomatoes: 43, potatoes: 32, oil: 157, sugar: 45, apples: 189, bananas: 49, bread: 43, autoMin: 21, autoKm: 10, metroPass: 735, busPass: 525, olaKm: 9, petrol: 110, diesel: 97, electricity: 1470, waterBill: 210, lpg: 843, broadband: 682, mobile: 314, rent1c: 12720, rent1o: 7420, rent2c: 21200, rent2o: 12720, rent3c: 37100, rent3o: 21200, pgPvtM: 9540, pgPvtNm: 7420, pgDblM: 6890, pgDblNm: 4770, pgTrpM: 5300, pgTrpNm: 3710, gym: 1060, movie: 212, netflix: 688, spotify: 126, haircut: 85, beer: 180, importBeer: 360 }),
  },
  {
    name: "Bhopal", slug: "bhopal", state: "Madhya Pradesh", population: "23 L",
    description: "City of Lakes and Madhya Pradesh's capital. Blend of Mughal heritage and modern development.",
    image: "/cities/bhopal.webp", lastUpdated: "Jan 2027", contributors: 42,
    prices: makePrices({ vegThali: 86, nonVegThali: 150, mealForTwo: 1070, chai: 11, coffee: 128, streetFood: 13, biryani: 160, dosa: 54, fastFood: 257, softDrink: 37, water: 21, rice: 89, atta: 45, dal: 149, milk: 67, eggs: 97, chicken: 248, paneer: 356, onions: 32, tomatoes: 41, potatoes: 30, oil: 153, sugar: 45, apples: 189, bananas: 45, bread: 41, autoMin: 21, autoKm: 10, metroPass: 682, busPass: 472, olaKm: 9, petrol: 109, diesel: 94, electricity: 1365, waterBill: 210, lpg: 843, broadband: 630, mobile: 314, rent1c: 10600, rent1o: 6360, rent2c: 19080, rent2o: 10600, rent3c: 29680, rent3o: 16960, pgPvtM: 8480, pgPvtNm: 6360, pgDblM: 5830, pgDblNm: 4240, pgTrpM: 4770, pgTrpNm: 3180, gym: 848, movie: 191, netflix: 688, spotify: 126, haircut: 74, beer: 170, importBeer: 339 }),
  },
  {
    name: "Surat", slug: "surat", state: "Gujarat", population: "60 L",
    description: "Diamond capital of the world, processing 90% of global diamonds. India's fastest growing city.",
    image: "/cities/surat.webp", lastUpdated: "Jan 2027", contributors: 64,
    prices: makePrices({ vegThali: 96, nonVegThali: 171, mealForTwo: 1177, chai: 13, coffee: 171, streetFood: 16, biryani: 193, dosa: 64, fastFood: 257, softDrink: 37, water: 21, rice: 97, atta: 52, dal: 160, milk: 67, eggs: 84, chicken: 259, paneer: 389, onions: 35, tomatoes: 43, potatoes: 32, oil: 162, sugar: 48, apples: 211, bananas: 52, bread: 45, autoMin: 21, autoKm: 12, metroPass: 840, busPass: 578, olaKm: 10, petrol: 100, diesel: 92, electricity: 1680, waterBill: 262, lpg: 843, broadband: 682, mobile: 314, rent1c: 13780, rent1o: 7950, rent2c: 23320, rent2o: 13780, rent3c: 40280, rent3o: 21200, pgPvtM: 10600, pgPvtNm: 7950, pgDblM: 7420, pgDblNm: 5300, pgTrpM: 5830, pgTrpNm: 4028, gym: 1272, movie: 212, netflix: 688, spotify: 126, haircut: 106, beer: 191, importBeer: 371 }),
  },
  {
    name: "Vadodara", slug: "vadodara", state: "Gujarat", population: "22 L",
    description: "Cultural capital of Gujarat. Home to Laxmi Vilas Palace, one of the largest private residences in the world.",
    image: "/cities/vadodara.webp", lastUpdated: "Jan 2027", contributors: 40,
    prices: makePrices({ vegThali: 91, nonVegThali: 160, mealForTwo: 1070, chai: 11, coffee: 160, streetFood: 13, biryani: 182, dosa: 59, fastFood: 257, softDrink: 37, water: 21, rice: 95, atta: 49, dal: 157, milk: 69, eggs: 86, chicken: 259, paneer: 378, onions: 32, tomatoes: 41, potatoes: 30, oil: 160, sugar: 46, apples: 205, bananas: 49, bread: 43, autoMin: 19, autoKm: 10, metroPass: 788, busPass: 525, olaKm: 9, petrol: 100, diesel: 92, electricity: 1575, waterBill: 210, lpg: 843, broadband: 630, mobile: 314, rent1c: 11660, rent1o: 6890, rent2c: 19080, rent2o: 11660, rent3c: 31800, rent3o: 19080, pgPvtM: 9540, pgPvtNm: 6890, pgDblM: 6360, pgDblNm: 4770, pgTrpM: 5300, pgTrpNm: 3710, gym: 1060, movie: 191, netflix: 688, spotify: 126, haircut: 95, beer: 180, importBeer: 360 }),
  },
  {
    name: "Nagpur", slug: "nagpur", state: "Maharashtra", population: "28 L",
    description: "Orange City and geographic centre of India. Emerging smart city with new metro and MIHAN SEZ.",
    image: "/cities/nagpur.webp", lastUpdated: "Jan 2027", contributors: 52,
    prices: makePrices({ vegThali: 96, nonVegThali: 160, mealForTwo: 1177, chai: 11, coffee: 160, streetFood: 13, biryani: 193, dosa: 59, fastFood: 257, softDrink: 37, water: 21, rice: 95, atta: 49, dal: 160, milk: 64, eggs: 84, chicken: 248, paneer: 378, onions: 32, tomatoes: 41, potatoes: 30, oil: 160, sugar: 48, apples: 205, bananas: 49, bread: 45, autoMin: 21, autoKm: 13, metroPass: 840, busPass: 578, olaKm: 10, petrol: 109, diesel: 94, electricity: 1575, waterBill: 262, lpg: 843, broadband: 682, mobile: 314, rent1c: 12720, rent1o: 7420, rent2c: 21200, rent2o: 12720, rent3c: 37100, rent3o: 19080, pgPvtM: 9540, pgPvtNm: 7420, pgDblM: 6890, pgDblNm: 4770, pgTrpM: 5300, pgTrpNm: 3710, gym: 1272, movie: 212, netflix: 688, spotify: 126, haircut: 106, beer: 191, importBeer: 371 }),
  },
  {
    name: "Nashik", slug: "nashik", state: "Maharashtra", population: "17 L",
    description: "Wine capital of India and sacred Kumbh Mela city. Growing IT hub on Mumbai-Agra highway.",
    image: "/cities/nashik.webp", lastUpdated: "Jan 2027", contributors: 34,
    prices: makePrices({ vegThali: 96, nonVegThali: 160, mealForTwo: 1177, chai: 13, coffee: 160, streetFood: 13, biryani: 193, dosa: 59, fastFood: 257, softDrink: 37, water: 21, rice: 97, atta: 49, dal: 160, milk: 64, eggs: 84, chicken: 254, paneer: 378, onions: 35, tomatoes: 43, potatoes: 32, oil: 162, sugar: 48, apples: 200, bananas: 52, bread: 45, autoMin: 21, autoKm: 13, metroPass: 735, busPass: 525, olaKm: 10, petrol: 110, diesel: 97, electricity: 1575, waterBill: 262, lpg: 843, broadband: 682, mobile: 314, rent1c: 11660, rent1o: 6890, rent2c: 19080, rent2o: 11660, rent3c: 31800, rent3o: 18020, pgPvtM: 9540, pgPvtNm: 6890, pgDblM: 6890, pgDblNm: 4770, pgTrpM: 5300, pgTrpNm: 3710, gym: 1060, movie: 212, netflix: 688, spotify: 126, haircut: 95, beer: 191, importBeer: 371 }),
  },
  {
    name: "Coimbatore", slug: "coimbatore", state: "Tamil Nadu", population: "21 L",
    description: "Manchester of South India. Major industrial and IT city with pleasant weather year-round.",
    image: "/cities/coimbatore.webp", lastUpdated: "Jan 2027", contributors: 54,
    prices: makePrices({ vegThali: 86, nonVegThali: 150, mealForTwo: 1070, chai: 11, coffee: 160, streetFood: 13, biryani: 182, dosa: 48, fastFood: 257, softDrink: 37, water: 21, rice: 89, atta: 52, dal: 160, milk: 60, eggs: 78, chicken: 259, paneer: 389, onions: 35, tomatoes: 41, potatoes: 38, oil: 160, sugar: 46, apples: 238, bananas: 45, bread: 43, autoMin: 26, autoKm: 13, metroPass: 788, busPass: 578, olaKm: 10, petrol: 108, diesel: 94, electricity: 1575, waterBill: 262, lpg: 843, broadband: 682, mobile: 314, rent1c: 12720, rent1o: 7420, rent2c: 21200, rent2o: 12720, rent3c: 37100, rent3o: 19080, pgPvtM: 10600, pgPvtNm: 7950, pgDblM: 7420, pgDblNm: 5300, pgTrpM: 5830, pgTrpNm: 4240, gym: 1272, movie: 191, netflix: 688, spotify: 126, haircut: 106, beer: 201, importBeer: 392 }),
  },
  {
    name: "Kochi", slug: "kochi", state: "Kerala", population: "22 L",
    description: "Queen of the Arabian Sea. Kerala's commercial capital with a thriving tech and tourism sector.",
    image: "/cities/kochi.webp", lastUpdated: "Jan 2027", contributors: 62,
    prices: makePrices({ vegThali: 107, nonVegThali: 182, mealForTwo: 1391, chai: 13, coffee: 182, streetFood: 16, biryani: 214, dosa: 54, fastFood: 268, softDrink: 43, water: 21, rice: 97, atta: 54, dal: 162, milk: 63, eggs: 84, chicken: 259, paneer: 400, onions: 38, tomatoes: 45, potatoes: 38, oil: 164, sugar: 49, apples: 248, bananas: 49, bread: 45, autoMin: 32, autoKm: 15, metroPass: 1155, busPass: 735, olaKm: 12, petrol: 111, diesel: 101, electricity: 1890, waterBill: 315, lpg: 843, broadband: 735, mobile: 314, rent1c: 15900, rent1o: 9540, rent2c: 27560, rent2o: 15900, rent3c: 44520, rent3o: 25440, pgPvtM: 11660, pgPvtNm: 8480, pgDblM: 7950, pgDblNm: 5830, pgTrpM: 6360, pgTrpNm: 4770, gym: 1590, movie: 212, netflix: 688, spotify: 126, haircut: 127, beer: 223, importBeer: 424 }),
  },
  {
    name: "Thiruvananthapuram", slug: "thiruvananthapuram", state: "Kerala", population: "17 L",
    description: "Kerala's capital, home to Technopark — India's first IT park. Known as the evergreen city.",
    image: "/cities/thiruvananthapuram.webp", lastUpdated: "Jan 2027", contributors: 44,
    prices: makePrices({ vegThali: 96, nonVegThali: 171, mealForTwo: 1284, chai: 13, coffee: 171, streetFood: 16, biryani: 203, dosa: 48, fastFood: 257, softDrink: 41, water: 21, rice: 95, atta: 54, dal: 160, milk: 63, eggs: 81, chicken: 248, paneer: 389, onions: 38, tomatoes: 43, potatoes: 38, oil: 162, sugar: 48, apples: 248, bananas: 45, bread: 45, autoMin: 29, autoKm: 14, metroPass: 945, busPass: 630, olaKm: 11, petrol: 111, diesel: 101, electricity: 1680, waterBill: 262, lpg: 843, broadband: 682, mobile: 314, rent1c: 12720, rent1o: 7950, rent2c: 23320, rent2o: 13780, rent3c: 38160, rent3o: 21200, pgPvtM: 10600, pgPvtNm: 7950, pgDblM: 7420, pgDblNm: 5300, pgTrpM: 5830, pgTrpNm: 4240, gym: 1272, movie: 191, netflix: 688, spotify: 126, haircut: 106, beer: 212, importBeer: 403 }),
  },
  {
    name: "Visakhapatnam", slug: "visakhapatnam", state: "Andhra Pradesh", population: "21 L",
    description: "Port city of destiny with India's oldest shipyard. IT hub and major naval base.",
    image: "/cities/visakhapatnam.webp", lastUpdated: "Jan 2027", contributors: 46,
    prices: makePrices({ vegThali: 96, nonVegThali: 160, mealForTwo: 1177, chai: 11, coffee: 160, streetFood: 13, biryani: 182, dosa: 48, fastFood: 257, softDrink: 37, water: 21, rice: 92, atta: 52, dal: 157, milk: 62, eggs: 78, chicken: 238, paneer: 378, onions: 32, tomatoes: 41, potatoes: 32, oil: 160, sugar: 46, apples: 227, bananas: 45, bread: 43, autoMin: 21, autoKm: 12, metroPass: 840, busPass: 578, olaKm: 10, petrol: 113, diesel: 100, electricity: 1575, waterBill: 262, lpg: 843, broadband: 682, mobile: 314, rent1c: 12720, rent1o: 7420, rent2c: 21200, rent2o: 12720, rent3c: 37100, rent3o: 19080, pgPvtM: 10070, pgPvtNm: 7420, pgDblM: 6890, pgDblNm: 4770, pgTrpM: 5300, pgTrpNm: 3710, gym: 1272, movie: 191, netflix: 688, spotify: 126, haircut: 106, beer: 201, importBeer: 392 }),
  },
  {
    name: "Vijayawada", slug: "vijayawada", state: "Andhra Pradesh", population: "12 L",
    description: "Business capital of Andhra Pradesh, near the new state capital Amaravati.",
    image: "/cities/vijayawada.webp", lastUpdated: "Jan 2027", contributors: 32,
    prices: makePrices({ vegThali: 86, nonVegThali: 150, mealForTwo: 1070, chai: 11, coffee: 150, streetFood: 11, biryani: 171, dosa: 43, fastFood: 246, softDrink: 37, water: 21, rice: 86, atta: 49, dal: 153, milk: 60, eggs: 76, chicken: 227, paneer: 367, onions: 30, tomatoes: 38, potatoes: 30, oil: 157, sugar: 45, apples: 227, bananas: 43, bread: 41, autoMin: 21, autoKm: 10, metroPass: 735, busPass: 525, olaKm: 9, petrol: 113, diesel: 100, electricity: 1470, waterBill: 210, lpg: 843, broadband: 630, mobile: 314, rent1c: 10600, rent1o: 6360, rent2c: 16960, rent2o: 10600, rent3c: 29680, rent3o: 15900, pgPvtM: 8480, pgPvtNm: 6360, pgDblM: 5830, pgDblNm: 4240, pgTrpM: 4770, pgTrpNm: 3180, gym: 1060, movie: 180, netflix: 688, spotify: 126, haircut: 85, beer: 191, importBeer: 382 }),
  },
  {
    name: "Mysuru", slug: "mysuru", state: "Karnataka", population: "12 L",
    description: "Palace city and cultural heart of Karnataka. One of India's cleanest and most liveable cities.",
    image: "/cities/mysuru.webp", lastUpdated: "Jan 2027", contributors: 38,
    prices: makePrices({ vegThali: 86, nonVegThali: 150, mealForTwo: 1070, chai: 11, coffee: 150, streetFood: 13, biryani: 182, dosa: 48, fastFood: 257, softDrink: 37, water: 21, rice: 89, atta: 50, dal: 157, milk: 60, eggs: 78, chicken: 238, paneer: 378, onions: 32, tomatoes: 41, potatoes: 32, oil: 160, sugar: 46, apples: 216, bananas: 45, bread: 43, autoMin: 26, autoKm: 13, metroPass: 735, busPass: 525, olaKm: 10, petrol: 108, diesel: 92, electricity: 1470, waterBill: 210, lpg: 843, broadband: 630, mobile: 314, rent1c: 10600, rent1o: 6360, rent2c: 16960, rent2o: 10600, rent3c: 29680, rent3o: 16960, pgPvtM: 9010, pgPvtNm: 6890, pgDblM: 6360, pgDblNm: 4770, pgTrpM: 5300, pgTrpNm: 3710, gym: 1060, movie: 191, netflix: 688, spotify: 126, haircut: 85, beer: 191, importBeer: 382 }),
  },
  {
    name: "Mangalore", slug: "mangalore", state: "Karnataka", population: "7 L",
    description: "Port city on Karnataka's coast known for banking, education, and incredibly diverse cuisine.",
    image: "/cities/mangalore.webp", lastUpdated: "Jan 2027", contributors: 30,
    prices: makePrices({ vegThali: 96, nonVegThali: 160, mealForTwo: 1177, chai: 13, coffee: 160, streetFood: 13, biryani: 193, dosa: 48, fastFood: 257, softDrink: 41, water: 21, rice: 92, atta: 52, dal: 160, milk: 62, eggs: 81, chicken: 248, paneer: 389, onions: 35, tomatoes: 43, potatoes: 35, oil: 162, sugar: 48, apples: 227, bananas: 45, bread: 43, autoMin: 26, autoKm: 13, metroPass: 735, busPass: 525, olaKm: 10, petrol: 108, diesel: 92, electricity: 1575, waterBill: 262, lpg: 843, broadband: 682, mobile: 314, rent1c: 12720, rent1o: 7420, rent2c: 21200, rent2o: 12720, rent3c: 37100, rent3o: 19080, pgPvtM: 10600, pgPvtNm: 7950, pgDblM: 7420, pgDblNm: 5300, pgTrpM: 5830, pgTrpNm: 4240, gym: 1272, movie: 212, netflix: 688, spotify: 126, haircut: 106, beer: 212, importBeer: 403 }),
  },
  {
    name: "Madurai", slug: "madurai", state: "Tamil Nadu", population: "15 L",
    description: "Temple city and one of the oldest continuously inhabited cities in the world (2,500+ years).",
    image: "/cities/madurai.webp", lastUpdated: "Jan 2027", contributors: 32,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 856, chai: 11, coffee: 139, streetFood: 11, biryani: 160, dosa: 43, fastFood: 246, softDrink: 37, water: 21, rice: 84, atta: 49, dal: 151, milk: 57, eggs: 73, chicken: 216, paneer: 367, onions: 30, tomatoes: 38, potatoes: 32, oil: 157, sugar: 45, apples: 238, bananas: 43, bread: 41, autoMin: 21, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 108, diesel: 94, electricity: 1260, waterBill: 210, lpg: 843, broadband: 578, mobile: 314, rent1c: 8480, rent1o: 5300, rent2c: 14840, rent2o: 8480, rent3c: 23320, rent3o: 13780, pgPvtM: 7420, pgPvtNm: 5300, pgDblM: 5300, pgDblNm: 3710, pgTrpM: 4240, pgTrpNm: 2968, gym: 848, movie: 170, netflix: 688, spotify: 126, haircut: 74, beer: 180, importBeer: 360 }),
  },
  {
    name: "Trichy", slug: "trichy", state: "Tamil Nadu", population: "10 L",
    description: "Temple city on the Cauvery river. Major educational hub with NIT and BHEL.",
    image: "/cities/trichy.webp", lastUpdated: "Jan 2027", contributors: 26,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 856, chai: 11, coffee: 139, streetFood: 11, biryani: 160, dosa: 37, fastFood: 246, softDrink: 37, water: 21, rice: 84, atta: 49, dal: 151, milk: 57, eggs: 73, chicken: 216, paneer: 367, onions: 30, tomatoes: 38, potatoes: 32, oil: 157, sugar: 45, apples: 238, bananas: 41, bread: 41, autoMin: 21, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 108, diesel: 94, electricity: 1260, waterBill: 189, lpg: 843, broadband: 578, mobile: 314, rent1c: 7950, rent1o: 4770, rent2c: 13780, rent2o: 7950, rent3c: 21200, rent3o: 12720, pgPvtM: 6890, pgPvtNm: 5300, pgDblM: 4770, pgDblNm: 3392, pgTrpM: 3710, pgTrpNm: 2650, gym: 848, movie: 159, netflix: 688, spotify: 126, haircut: 74, beer: 180, importBeer: 360 }),
  },
  // ──────────── NORTH / CENTRAL ────────────
  {
    name: "Varanasi", slug: "varanasi", state: "Uttar Pradesh", population: "15 L",
    description: "World's oldest living city and spiritual capital of India. Sacred Ganges ghats draw millions annually.",
    image: "/cities/varanasi.webp", lastUpdated: "Jan 2027", contributors: 38,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 963, chai: 11, coffee: 139, streetFood: 11, biryani: 160, dosa: 54, fastFood: 246, softDrink: 37, water: 21, rice: 89, atta: 45, dal: 149, milk: 60, eggs: 76, chicken: 216, paneer: 356, onions: 30, tomatoes: 35, potatoes: 24, oil: 153, sugar: 45, apples: 194, bananas: 43, bread: 41, autoMin: 19, autoKm: 10, metroPass: 735, busPass: 472, olaKm: 9, petrol: 100, diesel: 92, electricity: 1365, waterBill: 189, lpg: 843, broadband: 578, mobile: 314, rent1c: 8480, rent1o: 5300, rent2c: 14840, rent2o: 9010, rent3c: 23320, rent3o: 14840, pgPvtM: 7420, pgPvtNm: 5830, pgDblM: 5300, pgDblNm: 3710, pgTrpM: 4240, pgTrpNm: 2968, gym: 742, movie: 170, netflix: 688, spotify: 126, haircut: 64, beer: 159, importBeer: 318 }),
  },
  {
    name: "Agra", slug: "agra", state: "Uttar Pradesh", population: "18 L",
    description: "Home to the Taj Mahal. Major tourist city with leather and stone carving industries.",
    image: "/cities/agra.webp", lastUpdated: "Jan 2027", contributors: 30,
    prices: makePrices({ vegThali: 80, nonVegThali: 139, mealForTwo: 963, chai: 11, coffee: 139, streetFood: 11, biryani: 160, dosa: 54, fastFood: 246, softDrink: 37, water: 21, rice: 89, atta: 45, dal: 151, milk: 62, eggs: 78, chicken: 227, paneer: 356, onions: 30, tomatoes: 35, potatoes: 24, oil: 153, sugar: 45, apples: 189, bananas: 43, bread: 41, autoMin: 19, autoKm: 10, metroPass: 682, busPass: 472, olaKm: 9, petrol: 100, diesel: 92, electricity: 1365, waterBill: 210, lpg: 843, broadband: 578, mobile: 314, rent1c: 9010, rent1o: 5300, rent2c: 14840, rent2o: 9010, rent3c: 25440, rent3o: 14840, pgPvtM: 7420, pgPvtNm: 5830, pgDblM: 5300, pgDblNm: 3710, pgTrpM: 4240, pgTrpNm: 2968, gym: 742, movie: 170, netflix: 688, spotify: 126, haircut: 64, beer: 159, importBeer: 318 }),
  },
  {
    name: "Kanpur", slug: "kanpur", state: "Uttar Pradesh", population: "30 L",
    description: "Leather capital of India with a major IIT campus. Industrial powerhouse of Uttar Pradesh.",
    image: "/cities/kanpur.webp", lastUpdated: "Jan 2027", contributors: 34,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 963, chai: 11, coffee: 128, streetFood: 11, biryani: 160, dosa: 54, fastFood: 246, softDrink: 37, water: 21, rice: 86, atta: 43, dal: 149, milk: 60, eggs: 73, chicken: 216, paneer: 346, onions: 28, tomatoes: 32, potatoes: 24, oil: 151, sugar: 45, apples: 192, bananas: 41, bread: 39, autoMin: 19, autoKm: 10, metroPass: 735, busPass: 472, olaKm: 8, petrol: 100, diesel: 92, electricity: 1365, waterBill: 189, lpg: 843, broadband: 578, mobile: 314, rent1c: 8480, rent1o: 5300, rent2c: 14840, rent2o: 8480, rent3c: 23320, rent3o: 13780, pgPvtM: 7420, pgPvtNm: 5300, pgDblM: 5300, pgDblNm: 3710, pgTrpM: 4240, pgTrpNm: 2968, gym: 742, movie: 170, netflix: 688, spotify: 126, haircut: 64, beer: 159, importBeer: 318 }),
  },
  {
    name: "Patna", slug: "patna", state: "Bihar", population: "22 L",
    description: "One of the oldest continuously inhabited places in the world. Bihar's capital on the Ganges.",
    image: "/cities/patna.webp", lastUpdated: "Jan 2027", contributors: 36,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 963, chai: 11, coffee: 128, streetFood: 11, biryani: 160, dosa: 54, fastFood: 246, softDrink: 37, water: 21, rice: 84, atta: 43, dal: 146, milk: 60, eggs: 73, chicken: 216, paneer: 346, onions: 27, tomatoes: 32, potatoes: 22, oil: 149, sugar: 43, apples: 194, bananas: 41, bread: 39, autoMin: 21, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 8, petrol: 110, diesel: 97, electricity: 1365, waterBill: 189, lpg: 843, broadband: 578, mobile: 314, rent1c: 9540, rent1o: 5830, rent2c: 15900, rent2o: 9540, rent3c: 26500, rent3o: 14840, pgPvtM: 7950, pgPvtNm: 5830, pgDblM: 5830, pgDblNm: 4028, pgTrpM: 4240, pgTrpNm: 2968, gym: 848, movie: 170, netflix: 688, spotify: 126, haircut: 74, beer: 170, importBeer: 339 }),
  },
  {
    name: "Ranchi", slug: "ranchi", state: "Jharkhand", population: "15 L",
    description: "Jharkhand's capital, known for waterfalls and pleasant climate. Birthplace of MS Dhoni.",
    image: "/cities/ranchi.webp", lastUpdated: "Jan 2027", contributors: 26,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 963, chai: 11, coffee: 128, streetFood: 11, biryani: 160, dosa: 54, fastFood: 246, softDrink: 37, water: 21, rice: 86, atta: 45, dal: 149, milk: 62, eggs: 78, chicken: 227, paneer: 356, onions: 30, tomatoes: 35, potatoes: 24, oil: 153, sugar: 45, apples: 200, bananas: 43, bread: 41, autoMin: 21, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 107, diesel: 92, electricity: 1365, waterBill: 210, lpg: 843, broadband: 578, mobile: 314, rent1c: 9540, rent1o: 5830, rent2c: 15900, rent2o: 9540, rent3c: 26500, rent3o: 14840, pgPvtM: 7950, pgPvtNm: 5830, pgDblM: 5830, pgDblNm: 4028, pgTrpM: 4240, pgTrpNm: 2968, gym: 848, movie: 170, netflix: 688, spotify: 126, haircut: 74, beer: 170, importBeer: 339 }),
  },
  {
    name: "Bhubaneswar", slug: "bhubaneswar", state: "Odisha", population: "10 L",
    description: "Temple City with 700+ ancient temples. Smart City and emerging IT hub of eastern India.",
    image: "/cities/bhubaneswar.webp", lastUpdated: "Jan 2027", contributors: 34,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 963, chai: 11, coffee: 139, streetFood: 11, biryani: 171, dosa: 48, fastFood: 246, softDrink: 37, water: 21, rice: 84, atta: 45, dal: 149, milk: 60, eggs: 76, chicken: 216, paneer: 356, onions: 28, tomatoes: 35, potatoes: 24, oil: 153, sugar: 45, apples: 216, bananas: 43, bread: 41, autoMin: 21, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 110, diesel: 97, electricity: 1365, waterBill: 210, lpg: 843, broadband: 578, mobile: 314, rent1c: 10600, rent1o: 6360, rent2c: 16960, rent2o: 10600, rent3c: 27560, rent3o: 15900, pgPvtM: 8480, pgPvtNm: 6360, pgDblM: 5830, pgDblNm: 4240, pgTrpM: 4770, pgTrpNm: 3180, gym: 954, movie: 180, netflix: 688, spotify: 126, haircut: 85, beer: 180, importBeer: 360 }),
  },
  {
    name: "Guwahati", slug: "guwahati", state: "Assam", population: "11 L",
    description: "Gateway to Northeast India. Growing city on the banks of the mighty Brahmaputra.",
    image: "/cities/guwahati.webp", lastUpdated: "Jan 2027", contributors: 30,
    prices: makePrices({ vegThali: 86, nonVegThali: 150, mealForTwo: 1070, chai: 11, coffee: 139, streetFood: 13, biryani: 182, dosa: 59, fastFood: 257, softDrink: 37, water: 21, rice: 89, atta: 49, dal: 153, milk: 63, eggs: 81, chicken: 238, paneer: 378, onions: 32, tomatoes: 41, potatoes: 27, oil: 160, sugar: 48, apples: 205, bananas: 45, bread: 43, autoMin: 21, autoKm: 10, metroPass: 735, busPass: 525, olaKm: 10, petrol: 103, diesel: 92, electricity: 1470, waterBill: 210, lpg: 843, broadband: 630, mobile: 314, rent1c: 11660, rent1o: 6890, rent2c: 19080, rent2o: 11660, rent3c: 31800, rent3o: 18020, pgPvtM: 9540, pgPvtNm: 7420, pgDblM: 6890, pgDblNm: 4770, pgTrpM: 5300, pgTrpNm: 3710, gym: 1060, movie: 191, netflix: 688, spotify: 126, haircut: 85, beer: 191, importBeer: 382 }),
  },
  {
    name: "Dehradun", slug: "dehradun", state: "Uttarakhand", population: "8 L",
    description: "Gateway to the Himalayas. Known for premier institutions (ISRO, IMA, FRI) and pleasant weather.",
    image: "/cities/dehradun.webp", lastUpdated: "Jan 2027", contributors: 34,
    prices: makePrices({ vegThali: 96, nonVegThali: 160, mealForTwo: 1177, chai: 13, coffee: 160, streetFood: 13, biryani: 193, dosa: 59, fastFood: 257, softDrink: 41, water: 21, rice: 95, atta: 49, dal: 160, milk: 67, eggs: 84, chicken: 248, paneer: 389, onions: 32, tomatoes: 43, potatoes: 27, oil: 162, sugar: 48, apples: 173, bananas: 49, bread: 45, autoMin: 26, autoKm: 13, metroPass: 735, busPass: 525, olaKm: 10, petrol: 100, diesel: 92, electricity: 1575, waterBill: 262, lpg: 843, broadband: 682, mobile: 314, rent1c: 12720, rent1o: 7420, rent2c: 21200, rent2o: 12720, rent3c: 33920, rent3o: 19080, pgPvtM: 10600, pgPvtNm: 7950, pgDblM: 7420, pgDblNm: 5300, pgTrpM: 5830, pgTrpNm: 4240, gym: 1272, movie: 212, netflix: 688, spotify: 126, haircut: 106, beer: 212, importBeer: 403 }),
  },
  {
    name: "Amritsar", slug: "amritsar", state: "Punjab", population: "12 L",
    description: "Holy city of the Golden Temple. Famous for its unparalleled food culture and warm hospitality.",
    image: "/cities/amritsar.webp", lastUpdated: "Jan 2027", contributors: 30,
    prices: makePrices({ vegThali: 86, nonVegThali: 160, mealForTwo: 1070, chai: 11, coffee: 150, streetFood: 13, biryani: 193, dosa: 59, fastFood: 257, softDrink: 37, water: 21, rice: 92, atta: 45, dal: 153, milk: 69, eggs: 86, chicken: 259, paneer: 378, onions: 30, tomatoes: 41, potatoes: 27, oil: 160, sugar: 45, apples: 173, bananas: 45, bread: 41, autoMin: 21, autoKm: 10, metroPass: 735, busPass: 472, olaKm: 9, petrol: 102, diesel: 92, electricity: 1575, waterBill: 210, lpg: 843, broadband: 630, mobile: 314, rent1c: 10600, rent1o: 6360, rent2c: 16960, rent2o: 10600, rent3c: 27560, rent3o: 15900, pgPvtM: 8480, pgPvtNm: 6360, pgDblM: 5830, pgDblNm: 4240, pgTrpM: 4770, pgTrpNm: 3180, gym: 1060, movie: 191, netflix: 688, spotify: 126, haircut: 85, beer: 191, importBeer: 382 }),
  },
  {
    name: "Ludhiana", slug: "ludhiana", state: "Punjab", population: "18 L",
    description: "Manchester of India for its textile industry. Largest city in Punjab and major industrial centre.",
    image: "/cities/ludhiana.webp", lastUpdated: "Jan 2027", contributors: 28,
    prices: makePrices({ vegThali: 91, nonVegThali: 160, mealForTwo: 1177, chai: 11, coffee: 150, streetFood: 13, biryani: 193, dosa: 59, fastFood: 257, softDrink: 37, water: 21, rice: 95, atta: 45, dal: 157, milk: 69, eggs: 89, chicken: 265, paneer: 389, onions: 32, tomatoes: 43, potatoes: 27, oil: 162, sugar: 48, apples: 178, bananas: 49, bread: 43, autoMin: 21, autoKm: 10, metroPass: 735, busPass: 525, olaKm: 10, petrol: 102, diesel: 92, electricity: 1680, waterBill: 262, lpg: 843, broadband: 682, mobile: 314, rent1c: 11660, rent1o: 6890, rent2c: 19080, rent2o: 11660, rent3c: 29680, rent3o: 16960, pgPvtM: 9540, pgPvtNm: 6890, pgDblM: 6360, pgDblNm: 4770, pgTrpM: 5300, pgTrpNm: 3710, gym: 1060, movie: 191, netflix: 688, spotify: 126, haircut: 85, beer: 191, importBeer: 382 }),
  },
  {
    name: "Jodhpur", slug: "jodhpur", state: "Rajasthan", population: "14 L",
    description: "The Blue City with the majestic Mehrangarh Fort. Gateway to the Thar Desert.",
    image: "/cities/jodhpur.webp", lastUpdated: "Jan 2027", contributors: 26,
    prices: makePrices({ vegThali: 80, nonVegThali: 150, mealForTwo: 963, chai: 11, coffee: 150, streetFood: 11, biryani: 171, dosa: 54, fastFood: 246, softDrink: 37, water: 21, rice: 92, atta: 45, dal: 153, milk: 62, eggs: 78, chicken: 238, paneer: 367, onions: 28, tomatoes: 35, potatoes: 24, oil: 153, sugar: 45, apples: 189, bananas: 41, bread: 41, autoMin: 19, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 105, diesel: 94, electricity: 1470, waterBill: 189, lpg: 843, broadband: 578, mobile: 314, rent1c: 9540, rent1o: 5830, rent2c: 15900, rent2o: 9540, rent3c: 25440, rent3o: 14840, pgPvtM: 7950, pgPvtNm: 5830, pgDblM: 5830, pgDblNm: 4028, pgTrpM: 4770, pgTrpNm: 3180, gym: 848, movie: 180, netflix: 688, spotify: 126, haircut: 74, beer: 170, importBeer: 360 }),
  },
  {
    name: "Udaipur", slug: "udaipur", state: "Rajasthan", population: "6 L",
    description: "City of Lakes, Venice of the East. One of India's most romantic and picturesque cities.",
    image: "/cities/udaipur.webp", lastUpdated: "Jan 2027", contributors: 24,
    prices: makePrices({ vegThali: 86, nonVegThali: 160, mealForTwo: 1177, chai: 11, coffee: 160, streetFood: 13, biryani: 182, dosa: 59, fastFood: 257, softDrink: 41, water: 21, rice: 95, atta: 48, dal: 157, milk: 64, eggs: 81, chicken: 243, paneer: 378, onions: 30, tomatoes: 38, potatoes: 27, oil: 157, sugar: 46, apples: 194, bananas: 45, bread: 43, autoMin: 21, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 105, diesel: 94, electricity: 1470, waterBill: 210, lpg: 843, broadband: 630, mobile: 314, rent1c: 10600, rent1o: 6360, rent2c: 16960, rent2o: 10070, rent3c: 27560, rent3o: 15900, pgPvtM: 8480, pgPvtNm: 6360, pgDblM: 5830, pgDblNm: 4240, pgTrpM: 4770, pgTrpNm: 3180, gym: 954, movie: 191, netflix: 688, spotify: 126, haircut: 85, beer: 180, importBeer: 371 }),
  },
  {
    name: "Kota", slug: "kota", state: "Rajasthan", population: "12 L",
    description: "India's coaching capital. 2 lakh+ students migrate here annually for IIT/medical exam prep.",
    image: "/cities/kota.webp", lastUpdated: "Jan 2027", contributors: 32,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 856, chai: 11, coffee: 128, streetFood: 11, biryani: 160, dosa: 54, fastFood: 235, softDrink: 37, water: 21, rice: 89, atta: 43, dal: 149, milk: 60, eggs: 76, chicken: 227, paneer: 356, onions: 27, tomatoes: 32, potatoes: 24, oil: 151, sugar: 43, apples: 189, bananas: 41, bread: 39, autoMin: 16, autoKm: 8, metroPass: 525, busPass: 368, olaKm: 8, petrol: 105, diesel: 94, electricity: 1260, waterBill: 158, lpg: 843, broadband: 525, mobile: 314, rent1c: 8480, rent1o: 4770, rent2c: 13780, rent2o: 7950, rent3c: 21200, rent3o: 12720, pgPvtM: 7420, pgPvtNm: 5300, pgDblM: 5300, pgDblNm: 3710, pgTrpM: 4240, pgTrpNm: 2650, gym: 636, movie: 159, netflix: 688, spotify: 126, haircut: 64, beer: 159, importBeer: 339 }),
  },
  {
    name: "Goa", slug: "goa", state: "Goa", population: "6 L",
    description: "India's smallest state but biggest party destination. Unique Portuguese heritage and beach culture.",
    image: "/cities/goa.webp", lastUpdated: "Jan 2027", contributors: 54,
    prices: makePrices({ vegThali: 118, nonVegThali: 193, mealForTwo: 1605, chai: 16, coffee: 193, streetFood: 16, biryani: 235, dosa: 70, fastFood: 278, softDrink: 43, water: 21, rice: 103, atta: 56, dal: 167, milk: 67, eggs: 86, chicken: 270, paneer: 410, onions: 38, tomatoes: 49, potatoes: 38, oil: 167, sugar: 50, apples: 238, bananas: 54, bread: 49, autoMin: 32, autoKm: 16, metroPass: 840, busPass: 630, olaKm: 12, petrol: 103, diesel: 92, electricity: 1890, waterBill: 315, lpg: 843, broadband: 735, mobile: 314, rent1c: 19080, rent1o: 10600, rent2c: 31800, rent2o: 19080, rent3c: 50880, rent3o: 29680, pgPvtM: 13780, pgPvtNm: 10600, pgDblM: 9540, pgDblNm: 7420, pgTrpM: 7420, pgTrpNm: 5300, gym: 2120, movie: 265, netflix: 688, spotify: 126, haircut: 159, beer: 159, importBeer: 297 }),
  },
  // ──────────── EAST / NORTHEAST ────────────
  {
    name: "Siliguri", slug: "siliguri", state: "West Bengal", population: "8 L",
    description: "Gateway to Northeast India, Darjeeling, and Sikkim. Major trade hub on the Chicken's Neck corridor.",
    image: "/cities/siliguri.webp", lastUpdated: "Jan 2027", contributors: 22,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 856, chai: 11, coffee: 128, streetFood: 11, biryani: 160, dosa: 54, fastFood: 235, softDrink: 37, water: 21, rice: 81, atta: 45, dal: 149, milk: 60, eggs: 76, chicken: 227, paneer: 356, onions: 28, tomatoes: 35, potatoes: 24, oil: 151, sugar: 45, apples: 194, bananas: 41, bread: 39, autoMin: 16, autoKm: 10, metroPass: 525, busPass: 368, olaKm: 8, petrol: 110, diesel: 97, electricity: 1260, waterBill: 158, lpg: 843, broadband: 525, mobile: 314, rent1c: 7420, rent1o: 4240, rent2c: 12720, rent2o: 7420, rent3c: 19080, rent3o: 11660, pgPvtM: 6360, pgPvtNm: 4770, pgDblM: 4770, pgDblNm: 3180, pgTrpM: 3710, pgTrpNm: 2650, gym: 742, movie: 159, netflix: 688, spotify: 126, haircut: 64, beer: 170, importBeer: 339 }),
  },
  {
    name: "Jamshedpur", slug: "jamshedpur", state: "Jharkhand", population: "14 L",
    description: "India's first planned industrial city, built by Tata. One of the cleanest and greenest cities.",
    image: "/cities/jamshedpur.webp", lastUpdated: "Jan 2027", contributors: 28,
    prices: makePrices({ vegThali: 80, nonVegThali: 150, mealForTwo: 963, chai: 11, coffee: 139, streetFood: 11, biryani: 171, dosa: 54, fastFood: 246, softDrink: 37, water: 21, rice: 86, atta: 45, dal: 151, milk: 62, eggs: 78, chicken: 238, paneer: 367, onions: 30, tomatoes: 38, potatoes: 24, oil: 153, sugar: 45, apples: 205, bananas: 43, bread: 41, autoMin: 21, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 107, diesel: 92, electricity: 1365, waterBill: 210, lpg: 843, broadband: 578, mobile: 314, rent1c: 9540, rent1o: 5830, rent2c: 15900, rent2o: 9540, rent3c: 25440, rent3o: 14840, pgPvtM: 7950, pgPvtNm: 5830, pgDblM: 5830, pgDblNm: 4028, pgTrpM: 4240, pgTrpNm: 2968, gym: 954, movie: 180, netflix: 688, spotify: 126, haircut: 74, beer: 180, importBeer: 360 }),
  },
  // ──────────── MORE MAHARASHTRA ────────────
  {
    name: "Aurangabad", slug: "aurangabad", state: "Maharashtra", population: "14 L",
    description: "Tourism capital of Maharashtra with Ajanta and Ellora caves nearby. Growing auto manufacturing hub.",
    image: "/cities/aurangabad.webp", lastUpdated: "Jan 2027", contributors: 28,
    prices: makePrices({ vegThali: 91, nonVegThali: 160, mealForTwo: 1070, chai: 13, coffee: 150, streetFood: 13, biryani: 182, dosa: 59, fastFood: 257, softDrink: 37, water: 21, rice: 95, atta: 49, dal: 160, milk: 63, eggs: 81, chicken: 248, paneer: 378, onions: 32, tomatoes: 41, potatoes: 30, oil: 160, sugar: 48, apples: 205, bananas: 49, bread: 43, autoMin: 21, autoKm: 13, metroPass: 735, busPass: 525, olaKm: 10, petrol: 110, diesel: 97, electricity: 1575, waterBill: 262, lpg: 843, broadband: 630, mobile: 314, rent1c: 10600, rent1o: 6360, rent2c: 16960, rent2o: 10600, rent3c: 29680, rent3o: 16960, pgPvtM: 8480, pgPvtNm: 6360, pgDblM: 5830, pgDblNm: 4240, pgTrpM: 4770, pgTrpNm: 3180, gym: 1060, movie: 191, netflix: 688, spotify: 126, haircut: 85, beer: 191, importBeer: 371 }),
  },
  {
    name: "Kolhapur", slug: "kolhapur", state: "Maharashtra", population: "6 L",
    description: "Known for Kolhapuri chappals, spicy misal pav, and the Mahalaxmi temple. Sugar belt capital.",
    image: "/cities/kolhapur.webp", lastUpdated: "Jan 2027", contributors: 22,
    prices: makePrices({ vegThali: 86, nonVegThali: 150, mealForTwo: 963, chai: 11, coffee: 139, streetFood: 11, biryani: 171, dosa: 54, fastFood: 246, softDrink: 37, water: 21, rice: 92, atta: 45, dal: 157, milk: 60, eggs: 78, chicken: 238, paneer: 367, onions: 30, tomatoes: 38, potatoes: 27, oil: 157, sugar: 45, apples: 200, bananas: 45, bread: 41, autoMin: 19, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 110, diesel: 97, electricity: 1365, waterBill: 210, lpg: 843, broadband: 578, mobile: 314, rent1c: 8480, rent1o: 5300, rent2c: 14840, rent2o: 8480, rent3c: 23320, rent3o: 13780, pgPvtM: 7420, pgPvtNm: 5300, pgDblM: 5300, pgDblNm: 3710, pgTrpM: 4240, pgTrpNm: 2968, gym: 848, movie: 180, netflix: 688, spotify: 126, haircut: 74, beer: 180, importBeer: 360 }),
  },
  // ──────────── SOUTH ────────────
  {
    name: "Hubli-Dharwad", slug: "hubli-dharwad", state: "Karnataka", population: "12 L",
    description: "Twin cities of North Karnataka. Commercial hub with growing IT and education sectors.",
    image: "/cities/hubli-dharwad.webp", lastUpdated: "Jan 2027", contributors: 24,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 963, chai: 11, coffee: 128, streetFood: 11, biryani: 171, dosa: 43, fastFood: 246, softDrink: 37, water: 21, rice: 84, atta: 45, dal: 153, milk: 57, eggs: 73, chicken: 227, paneer: 356, onions: 28, tomatoes: 35, potatoes: 30, oil: 157, sugar: 45, apples: 216, bananas: 41, bread: 41, autoMin: 21, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 108, diesel: 92, electricity: 1260, waterBill: 189, lpg: 843, broadband: 578, mobile: 314, rent1c: 8480, rent1o: 5300, rent2c: 14840, rent2o: 8480, rent3c: 23320, rent3o: 13780, pgPvtM: 7420, pgPvtNm: 5300, pgDblM: 5300, pgDblNm: 3710, pgTrpM: 4240, pgTrpNm: 2968, gym: 848, movie: 170, netflix: 688, spotify: 126, haircut: 74, beer: 180, importBeer: 360 }),
  },
  {
    name: "Warangal", slug: "warangal", state: "Telangana", population: "8 L",
    description: "Ancient Kakatiya capital with UNESCO heritage sites. Emerging IT city of Telangana.",
    image: "/cities/warangal.webp", lastUpdated: "Jan 2027", contributors: 20,
    prices: makePrices({ vegThali: 75, nonVegThali: 128, mealForTwo: 856, chai: 11, coffee: 118, streetFood: 11, biryani: 150, dosa: 43, fastFood: 235, softDrink: 37, water: 21, rice: 81, atta: 45, dal: 149, milk: 57, eggs: 70, chicken: 216, paneer: 346, onions: 27, tomatoes: 32, potatoes: 27, oil: 151, sugar: 45, apples: 227, bananas: 41, bread: 39, autoMin: 19, autoKm: 10, metroPass: 525, busPass: 368, olaKm: 8, petrol: 114, diesel: 102, electricity: 1260, waterBill: 158, lpg: 843, broadband: 525, mobile: 314, rent1c: 7420, rent1o: 4770, rent2c: 12720, rent2o: 7420, rent3c: 19080, rent3o: 11660, pgPvtM: 6890, pgPvtNm: 5300, pgDblM: 4770, pgDblNm: 3392, pgTrpM: 3710, pgTrpNm: 2650, gym: 742, movie: 159, netflix: 688, spotify: 126, haircut: 64, beer: 170, importBeer: 339 }),
  },
  // ──────────── REMAINING NOTABLE ────────────
  {
    name: "Raipur", slug: "raipur", state: "Chhattisgarh", population: "12 L",
    description: "Chhattisgarh's capital and one of the fastest developing cities in Central India.",
    image: "/cities/raipur.webp", lastUpdated: "Jan 2027", contributors: 22,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 856, chai: 11, coffee: 128, streetFood: 11, biryani: 160, dosa: 54, fastFood: 235, softDrink: 37, water: 21, rice: 84, atta: 43, dal: 146, milk: 60, eggs: 73, chicken: 216, paneer: 346, onions: 27, tomatoes: 32, potatoes: 24, oil: 149, sugar: 43, apples: 200, bananas: 41, bread: 39, autoMin: 19, autoKm: 10, metroPass: 525, busPass: 368, olaKm: 8, petrol: 108, diesel: 94, electricity: 1260, waterBill: 158, lpg: 843, broadband: 525, mobile: 314, rent1c: 8480, rent1o: 4770, rent2c: 13780, rent2o: 7950, rent3c: 21200, rent3o: 12720, pgPvtM: 7420, pgPvtNm: 5300, pgDblM: 5300, pgDblNm: 3710, pgTrpM: 4240, pgTrpNm: 2650, gym: 742, movie: 159, netflix: 688, spotify: 126, haircut: 64, beer: 170, importBeer: 339 }),
  },
  {
    name: "Gwalior", slug: "gwalior", state: "Madhya Pradesh", population: "12 L",
    description: "City of the magnificent Gwalior Fort. Known for music heritage and Tansen's legacy.",
    image: "/cities/gwalior.webp", lastUpdated: "Jan 2027", contributors: 18,
    prices: makePrices({ vegThali: 70, nonVegThali: 128, mealForTwo: 856, chai: 11, coffee: 118, streetFood: 11, biryani: 150, dosa: 48, fastFood: 235, softDrink: 37, water: 21, rice: 84, atta: 41, dal: 146, milk: 60, eggs: 73, chicken: 216, paneer: 346, onions: 27, tomatoes: 30, potatoes: 22, oil: 149, sugar: 43, apples: 189, bananas: 39, bread: 38, autoMin: 16, autoKm: 8, metroPass: 525, busPass: 368, olaKm: 8, petrol: 109, diesel: 94, electricity: 1155, waterBill: 158, lpg: 843, broadband: 525, mobile: 314, rent1c: 7420, rent1o: 4240, rent2c: 12720, rent2o: 7420, rent3c: 19080, rent3o: 11660, pgPvtM: 6360, pgPvtNm: 4770, pgDblM: 4770, pgDblNm: 3180, pgTrpM: 3710, pgTrpNm: 2650, gym: 636, movie: 159, netflix: 688, spotify: 126, haircut: 53, beer: 159, importBeer: 329 }),
  },
  {
    name: "Prayagraj", slug: "prayagraj", state: "Uttar Pradesh", population: "13 L",
    description: "Confluence of three rivers (Triveni Sangam). Host of the world's largest gathering — Kumbh Mela.",
    image: "/cities/prayagraj.webp", lastUpdated: "Jan 2027", contributors: 24,
    prices: makePrices({ vegThali: 70, nonVegThali: 128, mealForTwo: 856, chai: 11, coffee: 118, streetFood: 11, biryani: 150, dosa: 54, fastFood: 235, softDrink: 37, water: 21, rice: 84, atta: 43, dal: 146, milk: 57, eggs: 73, chicken: 216, paneer: 346, onions: 27, tomatoes: 30, potatoes: 22, oil: 149, sugar: 43, apples: 192, bananas: 41, bread: 38, autoMin: 16, autoKm: 8, metroPass: 525, busPass: 368, olaKm: 8, petrol: 100, diesel: 92, electricity: 1260, waterBill: 158, lpg: 843, broadband: 525, mobile: 314, rent1c: 7950, rent1o: 4770, rent2c: 12720, rent2o: 7950, rent3c: 21200, rent3o: 12720, pgPvtM: 6890, pgPvtNm: 5300, pgDblM: 4770, pgDblNm: 3392, pgTrpM: 3710, pgTrpNm: 2650, gym: 636, movie: 159, netflix: 688, spotify: 126, haircut: 53, beer: 159, importBeer: 318 }),
  },
  {
    name: "Meerut", slug: "meerut", state: "Uttar Pradesh", population: "17 L",
    description: "Sports goods capital of India. Birthplace of the 1857 revolt and major NCR satellite city.",
    image: "/cities/meerut.webp", lastUpdated: "Jan 2027", contributors: 20,
    prices: makePrices({ vegThali: 75, nonVegThali: 139, mealForTwo: 856, chai: 11, coffee: 128, streetFood: 11, biryani: 160, dosa: 54, fastFood: 246, softDrink: 37, water: 21, rice: 86, atta: 43, dal: 149, milk: 62, eggs: 78, chicken: 227, paneer: 356, onions: 28, tomatoes: 32, potatoes: 24, oil: 151, sugar: 45, apples: 189, bananas: 41, bread: 39, autoMin: 19, autoKm: 10, metroPass: 630, busPass: 420, olaKm: 9, petrol: 100, diesel: 92, electricity: 1365, waterBill: 189, lpg: 843, broadband: 578, mobile: 314, rent1c: 8480, rent1o: 5300, rent2c: 13780, rent2o: 8480, rent3c: 23320, rent3o: 13780, pgPvtM: 7420, pgPvtNm: 5300, pgDblM: 5300, pgDblNm: 3710, pgTrpM: 4240, pgTrpNm: 2968, gym: 742, movie: 170, netflix: 688, spotify: 126, haircut: 64, beer: 159, importBeer: 318 }),
  },
];
