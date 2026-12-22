/* All trip content lives here. Edit this file to change the site. */
window.TRIP = {
  people: ["Andy", "Elaine", "Roisin", "Gregor"],
  departure: "2027-10-01T00:00:00",
  embark: "2027-10-06T12:00:00",

  confirmed: [
    ["Cruise & cabins", "Celebrity Millennium, 6–21 Oct 2027. Two Deck 2 interior cabins: quiet, minimal rocking."],
    ["All-inclusive package", "Classic drinks, dining and basic Wi-Fi confirmed."],
    ["Wed 6 Oct", "Gregor has booked a ship orientation tour."],
    ["Mon 11 Oct", "Elaine & Gregor birthday surprise."],
    ["Sat 16 Oct", "Hoi An cooking class (9am–5:30pm)."],
    ["Mon 18 Oct", "Saigon on Your Own transfer (9am–6pm)."]
  ],
  toBook: [
    ["Jan / Feb 2027", "Lock in flights, Tokyo hotel area, Singapore nights, Disney park choice and the Evening Chic vibe. Plus something for Andy's birthday."],
    ["Spring / Summer 2027", "Finalise the open Tokyo days and port plans (Mt Fuji, Kyoto/Osaka, Taipei, Hong Kong, Singapore)."],
    ["~Jun 2027", "Disney tickets (about 4 months ahead; check the official site, as the window has changed before)."],
    ["~Jul 2027", "teamLab Planets tickets (open about 2–3 months ahead)."]
  ],

  /* ---------- Itinerary (6–21 Oct fixed; pre/post built in app.js from the date toggles) ---------- */
  days: [
    { d: "2027-10-06", dow: "Wed", type: "port", title: "Tokyo: teamLab Planets, then board", time: "Lunchtime embarkation", status: "booked", guide: "tokyo",
      text: "Walk to teamLab Planets in the morning, collect bags from the Ariake hotel, take the 8-minute cab to the ship. Ship orientation tour booked." },
    { d: "2027-10-07", dow: "Thu", type: "port", title: "Shimizu (Mt Fuji)", time: "7am – 5pm", status: "open", guide: "shimizu",
      text: "Mt Fuji views, Miho Pine Grove and a shrine with a ropeway." },
    { d: "2027-10-08", dow: "Fri", type: "port", title: "Osaka / Kyoto: day 1", time: "From 12pm", status: "open", guide: "osaka",
      text: "Afternoon and evening: Dōtonbori street food, Shinsekai, Osaka Castle." },
    { d: "2027-10-09", dow: "Sat", type: "port", title: "Osaka / Kyoto: day 2", time: "Until 6pm", status: "open", guide: "osaka",
      text: "Nara deer, Fushimi Inari, Gion or the Shinkansen. Pick one big thing." },
    { d: "2027-10-10", dow: "Sun", type: "sea", title: "Sea day", time: "", status: "info", text: "Recover, wander the ship, book any onboard extras." },
    { d: "2027-10-11", dow: "Mon", type: "sea", title: "Sea day: birthday surprise", time: "", status: "booked", text: "Elaine & Gregor birthday surprise." },
    { d: "2027-10-12", dow: "Tue", type: "port", title: "Keelung (Taipei)", time: "8am – 9pm", status: "open", guide: "keelung",
      text: "Taipei 101, Jiufen and a long day of food. Night market on the doorstep." },
    { d: "2027-10-13", dow: "Wed", type: "sea", title: "Andy's 40th birthday at sea", time: "550 miles to Hong Kong", status: "open", guide: "onboard",
      text: "Special dinner, group drinks, something to do. Sailing day 8, 25–27°C." },
    { d: "2027-10-14", dow: "Thu", type: "port", title: "Hong Kong", time: "6:30am – 8pm", status: "open", guide: "hongkong",
      text: "Peak Tram, Star Ferry, dim sum, egg tarts." },
    { d: "2027-10-15", dow: "Fri", type: "sea", title: "Sea day", time: "", status: "info", text: "Likely sea day (check the Celebrity app)." },
    { d: "2027-10-16", dow: "Sat", type: "port", title: "Chân Mây (Hoi An)", time: "8am – 8pm", status: "booked", guide: "hoian",
      text: "Hoi An cooking class, 9am–5:30pm." },
    { d: "2027-10-17", dow: "Sun", type: "sea", title: "Sea day", time: "", status: "info", text: "Likely sea day." },
    { d: "2027-10-18", dow: "Mon", type: "port", title: "Phước An (Ho Chi Minh City)", time: "7am – 7pm", status: "booked", guide: "saigon",
      text: "Saigon on Your Own transfer, 9am–6pm. Free time in the city." },
    { d: "2027-10-19", dow: "Tue", type: "sea", title: "Sea day", time: "", status: "info", text: "Likely sea day." },
    { d: "2027-10-20", dow: "Wed", type: "sea", title: "Sea day: last night aboard", time: "", status: "info", text: "Pack, final Evening Chic night, last cocktails." },
    { d: "2027-10-21", dow: "Thu", type: "port", title: "Singapore: disembark 6am", time: "Disembark 6am", status: "open", guide: "singapore",
      text: "Drop bags at the hotel, then Gardens by the Bay, Chinatown and hawker food." }
  ],

  /* ---------- Port guides ---------- */
  guides: {
    tokyo: {
      name: "Tokyo (pre-cruise)", when: "Sat 2 – Wed 6 Oct", hours: "3–4 nights, then board Wed lunchtime",
      fixed: ["Tue 5 Oct: one full Disney day (DisneySea or Disneyland, still to pick)", "Wed 6 Oct: teamLab Planets, then the ship"],
      deck: ["Sensō-ji Temple and Tsukiji Outer Market", "Meiji Jingu, Shibuya Crossing and Shinjuku Golden Gai", "Itoya flagship and Loft stationery", "Akihabara, Tokyo Skytree, onsen"],
      wish: ["Elaine: stationery and kitchen shops (see Kappabashi below)"],
      extras: [
        "Kappabashi Kitchen Town (Asakusa): hundreds of knife, pan and plastic-food shops. Pair it with Sensō-ji.",
        "Toyosu Market and the Toyosu Senkyaku Banrai food complex, right by Ariake and teamLab Planets.",
        "Yūrakuchō yakitori alley under the railway tracks, near Ginza. A cheap, loud first-night dinner.",
        "Shibuya Sky at sunset (book ahead), then Golden Gai or Nonbei Yokocho for drinks.",
        "Odaiba: the life-size Gundam statue and the bay views, a short ride from Ariake.",
        "Shimokitazawa for vintage shops and cafés if you want a quieter, less touristy afternoon.",
        "Onsen: check each venue's rules (tattoos and swimwear policies vary a lot)."
      ],
      eat: ["Sushi at Toyosu", "Ramen under Tokyo Station (Ramen Street)", "Tonkatsu", "Konbini egg sandwiches", "Okonomiyaki"],
      tips: [
        "Get a Suica or Pasmo card on your phone (iPhone Wallet) before you fly.",
        "teamLab Planets: you walk through knee-deep water, so wear shorts or roll your trousers. Book as soon as tickets open.",
        "Airport Limousine Bus runs door to door to most big hotels, with no train changes with cases.",
        "Fill out Visit Japan Web before you land."
      ],
      jthought: "If yous wanna do touristy stuff one day, I'll go do the other Disney park. I feel like I've already done the big Tokyo highlights."
    },
    shimizu: {
      name: "Shimizu", when: "Thu 7 Oct", hours: "7am – 5pm", fixed: [],
      deck: ["Mt Fuji", "Miho no Matsubara pine grove"], wish: [],
      extras: [
        "Nihondaira Ropeway up to Kunōzan Tōshō-gū shrine, with views across the bay to Fuji.",
        "Miho no Matsubara: a 30-minute walk under pines, with Fuji across the bay if the sky is clear.",
        "Shimizu is tea country. Look for a tea-tasting stop or a green-tea sweet in town.",
        "Fresh sushi and tuna bowls around Shimizu port (the fishing harbour is the main thing here).",
        "Ship excursions to Fuji's 5th station are long. Weigh up a half day at Miho against a full day on a bus."
      ],
      eat: ["Maguro (tuna) bowl", "Shirasu (whitebait)", "Green tea everything", "Sakura-ebi (pink shrimp)"],
      tips: ["Fuji is weather-dependent. October mornings are usually clearest, so go early.", "All aboard is well before 5pm. Check the exact time on the Celebrity app."]
    },
    osaka: {
      name: "Osaka / Kyoto", when: "Fri 8 (from 12pm) – Sat 9 Oct (until 6pm)", hours: "About a day and a half", fixed: [],
      deck: ["Dōtonbori street food, Fushimi Inari and Gion"],
      wish: ["Gregor: Nara Park for the deer", "Roisin: chopstick workshop", "Elaine: a ride on the Shinkansen"],
      extras: [
        "Nara Park is about 45 minutes by train from Namba. The deer will bow for crackers. Add Tōdai-ji's Great Buddha.",
        "Shinkansen: Shin-Osaka to Kyoto takes about 15 minutes on the Nozomi, so Elaine gets her ride and still has the day.",
        "Chopsticks: Kyoto has long-established specialist chopstick shops, and some offer engraving or a make-your-own session. Search a few and book ahead.",
        "Fushimi Inari: go early, or go at dusk. The torii gates are quieter and the light is lovely.",
        "Fri afternoon in Osaka: Kuromon Market, Dōtonbori at night, Shinsekai for kushikatsu. Don't double-dip the sauce.",
        "Sat suggestion: split. Nara plus Fushimi Inari (deer, gates), or Kyoto Gion and Kiyomizu-dera. Don't try all three."
      ],
      eat: ["Takoyaki", "Okonomiyaki", "Kushikatsu", "Kyoto tofu and matcha", "Kobe or wagyu skewers"],
      tips: ["Which port the ship uses decides your transfer plan. Check the Celebrity app for the terminal.", "Sat all-aboard is early evening, so be back in Osaka by about 4:30pm."]
    },
    keelung: {
      name: "Keelung (Taipei)", when: "Tue 12 Oct", hours: "8am – 9pm", fixed: [],
      deck: ["Jiufen", "Taipei 101", "Dim sum, beef noodle soup, egg tarts (food ideas)"], wish: [],
      extras: [
        "Jiufen old street is about 40 minutes by bus or taxi. Go in the morning, before the crowds and the tour groups.",
        "Taipei 101: trains and taxis from Keelung take about 45 minutes to an hour. Din Tai Fung's branch in the base is great for dumplings.",
        "Keelung's Miaokou Night Market is right by the port. Perfect for the last stretch before 9pm.",
        "Elephant Mountain is a short hike with the classic skyline view of Taipei 101.",
        "Yehliu Geopark's rock formations are a good alternative if you'd rather have scenery than a city."
      ],
      eat: ["Beef noodle soup", "Xiaolongbao", "Bubble tea (it was invented here)", "Pineapple cake", "Night-market fried chicken"],
      tips: ["Taiwan is easy to get around. The EasyCard works on trains, buses and convenience stores.", "Pick two things, not five. The ship stays until 9pm, so there's room for dinner."]
    },
    hongkong: {
      name: "Hong Kong", when: "Thu 14 Oct", hours: "6:30am – 8pm", fixed: [],
      deck: ["Peak Tram", "Star Ferry", "Dim sum, egg tarts"], wish: [],
      extras: [
        "Peak Tram: go early (the queue builds fast) or buy tickets in advance. Walk the Lugard Road loop for the best views.",
        "Star Ferry across Victoria Harbour is about £0.50 and one of the best bargains in the world.",
        "Man Mo Temple and the Central–Mid-Levels escalator for old Hong Kong.",
        "Temple Street Night Market and Mong Kok if you want neon and street food.",
        "Dim sum at an old-school tea house for lunch. Egg tarts from a bakery in Central (Tai Cheong is the famous one).",
        "The Symphony of Lights starts at 8pm, exactly when you sail. Watch the skyline from the deck as you leave instead."
      ],
      eat: ["Dim sum", "Egg tarts", "Roast goose or char siu", "Wonton noodles", "Milk tea"],
      tips: ["Check which terminal the ship uses (Kai Tak or Ocean Terminal). It decides how you get into town.", "Get an Octopus card or use contactless payments on the MTR.", "Mainland China rules apply to some things, so check visas and what you carry."]
    },
    hoian: {
      name: "Chân Mây (Da Nang / Hoi An)", when: "Sat 16 Oct", hours: "8am – 8pm", fixed: ["Hoi An cooking class, 9am–5:30pm (booked)"],
      deck: ["Phở, bánh mì, cà phê"], wish: [],
      extras: [
        "Hoi An is about 1.5–2 hours from Chân Mây. Check the class's pickup arrangements, as it's a long day.",
        "If the class ends in time, walk the ancient town and the Japanese Covered Bridge. The lanterns light up at dusk.",
        "Local dishes to try: cao lầu noodles, white rose dumplings, bánh mì (Hoi An has famous ones).",
        "The Hải Vân Pass is the coast road between Chân Mây and Da Nang. It's a good view if the weather's clear."
      ],
      eat: ["Cao lầu", "White rose dumplings", "Bánh mì", "Fresh spring rolls"],
      tips: ["Warm and humid. Bring a hat and water.", "Don't miss the all-aboard time. It's a long drive back."]
    },
    saigon: {
      name: "Phước An (Ho Chi Minh City)", when: "Mon 18 Oct", hours: "7am – 7pm", fixed: ["Saigon on Your Own transfer, 9am–6pm (booked)"],
      deck: ["Ben Thanh Market, the Post Office, War Remnants Museum", "Bánh mì, egg coffee, rooftop bars"], wish: [],
      extras: [
        "Notre-Dame Cathedral and the Central Post Office are right next to each other. Both are easy to walk to.",
        "Reunification Palace for 1970s history. Book the time for after the War Remnants Museum if you want both.",
        "Bánh mì Huỳnh Hoa is the famous sandwich shop. Expect a queue and a lot of filling.",
        "The Cafe Apartments at 42 Nguyễn Huệ are a building of small cafés and shops, good for egg coffee.",
        "Watch your phone and bag in the market and on the street. Motorbike snatching is a real thing."
      ],
      eat: ["Phở", "Bánh mì", "Cà phê trứng (egg coffee)", "Cà phê sữa đá (iced milk coffee)", "Fresh sugarcane juice"],
      tips: ["Warm and humid (~31°C). Great value, so don't be afraid to taxi (use Grab).", "The port is a long way out. Leave time to get back before the 7pm departure."]
    },
    singapore: {
      name: "Singapore", when: "Thu 21 Oct onwards", hours: "Disembark 6am", fixed: [],
      deck: ["Cloud Forest, the Supertree light show", "Raffles Singapore Sling, Chinatown, Maxwell", "Changi Jewel waterfall before the flight home"],
      wish: ["Elaine & Gregor: Gardens by the Bay at some point"],
      extras: [
        "Disembark and drop bags at the hotel (many will hold them from 6am). Then go straight for the Flower Dome and Cloud Forest, before it gets hot.",
        "The Supertree Grove light show (Garden Rhapsody) is free and runs in the evening, so use it for your last night.",
        "Hawker food: Maxwell Food Centre for chicken rice, Lau Pa Sat for satay in the evening, Chinatown Complex for everything else.",
        "Raffles Long Bar for a Singapore Sling. Expensive, touristy and absolutely worth doing once.",
        "Jewel at Changi: the Rain Vortex waterfall has a light show in the evening. Leave time before check-in.",
        "Quieter option: Haji Lane, Little India's Tekka Centre and the Singapore Botanic Gardens (free, and a UNESCO site)."
      ],
      eat: ["Chicken rice", "Chilli crab", "Laksa", "Kaya toast", "Satay"],
      tips: [
        "Complete the SG Arrival Card online before you land. It's free, and you can do it up to 3 days before.",
        "No chewing gum, and no vapes. Singapore is very strict.",
        "Tax: add about 20% (10% service and 9% GST) to hotel and restaurant prices.",
        "Stay central (10 min to the port, 20 to Changi) instead of an airport hotel."
      ]
    },
    onboard: {
      name: "Onboard & Andy's 40th", when: "Sea days", hours: "", fixed: ["Wed 13 Oct: Andy's 40th (sea day, 550 miles to Hong Kong)"],
      deck: ["Evening Chic: about 3 nights on the 15-night trip", "Celebration ideas: special dinner, group drinks, an activity"], wish: [],
      extras: [
        "Tell the ship (or the dining team) well ahead that it's a milestone birthday. Cakes and decorations can often be arranged.",
        "Book a specialty restaurant for the 13th early, since they fill up on sea days.",
        "Do something that isn't just eating: a trivia team, an afternoon at the spa (Spa day is on the decide list), or a ship-wide event.",
        "Maybe a surprise toast on deck at sunset."
      ],
      eat: [], tips: ["Gregor can tell you everything about life onboard. They will talk about it for about three hours."]
    }
  },

  /* ---------- Flights ---------- */
  outbound: [
    { id: "ek", name: "Emirates", via: "Dubai (DXB)", to: "HND or NRT", legs: "~7h + ~9h", stop: "~2–3h stop",
      pros: ["Splits the trip into two manageable halves", "Best in-flight screens and film library", "Flexible HND/NRT arrival times"],
      cons: ["Some flight pairs have long overnight Dubai layovers", "Goes through more politically volatile airspace"] },
    { id: "ba", name: "BA / JAL", via: "London (LHR)", to: "Haneda (HND)", legs: "~1.5h + ~12h", stop: "~2–3h stop",
      pros: ["Quick hop to London", "JAL has standout legroom, food and service", "Lands at close-in Haneda (~40 min bus)"],
      cons: ["One very long ~12h stretch", "Terminal 5 to Terminal 3 transfer at Heathrow if mixing BA and JAL"] },
    { id: "klm", name: "KLM / Lufthansa", via: "Amsterdam or Frankfurt", to: "NRT (KLM) / HND (LH)", legs: "~1.5h + ~12h", stop: "Varies",
      pros: ["Smooth single-terminal hubs (especially Amsterdam)", "Often competitive open-jaw fares"],
      cons: ["KLM lands at Narita (~75 min bus)", "Frankfurt layovers can run 3–5 hours"] }
  ],
  returning: [
    { id: "ek", name: "Emirates", via: "Dubai", legs: "~7.5h + ~7.5h",
      pros: ["Splits the trip evenly in half", "Top entertainment"], cons: ["Check the Dubai connection. Some run 4–8h."] },
    { id: "sq", name: "Singapore Airlines + BA", via: "London (LHR)", legs: "~13.5h + ~1.5h",
      pros: ["Best cabin service, legroom and food out of Changi"], cons: ["Very long first leg before a quick hop to Glasgow"] },
    { id: "klm", name: "KLM", via: "Amsterdam", legs: "~13h + ~1.5h",
      pros: ["Fast, painless Amsterdam transfer straight into GLA"], cons: ["Long overnight stretch from Singapore"] }
  ],

  tokyoHotels: [
    { name: "Ariake / Tokyo Bay", tag: "Top pick", est: "£950 – £1,350", rooms: "~22–26 m²", e: "e.g. Sotetsu Grand Fresa Ariake, Villa Fontaine",
      pros: ["Limousine Bus stops at the door", "Walk to teamLab Planets on Wednesday, grab bags, 8-minute cab to the ship", "Larger twin rooms"],
      cons: ["Quiet waterfront area", "~30 min by train to Shibuya/Shinjuku, ~45 to Asakusa"] },
    { name: "Ginza / Shimbashi", tag: "Over budget", est: "£1,350 – £1,850", rooms: "~18–22 m²", e: "e.g. Karaksa, Mitsui Garden, Dai-ichi",
      pros: ["Walk to Itoya, Loft and Tsukiji", "Direct subways everywhere", "Lively dinner and bar options"],
      cons: ["Smaller rooms for 4 large cases", "Backtrack for bags before a 20-min cab to the port"] },
    { name: "Tokyo Station / Hatchobori", tag: "Rail hub", est: "£1,100 – £2,000", rooms: "Compact", e: "e.g. Super Hotel Yaesu, S-peria Inn",
      pros: ["Direct 15-min JR train to Disney", "Unbeatable city-wide rail hub", "Hatchobori is close to £1,200"],
      cons: ["True Tokyo Station hotels hit £1,600–£2,000+", "Compact rooms", "20–25 min taxi to the cruise terminal"] }
  ],
  sgTiers: [
    { name: "Tier 1", total: 200, label: "~£200 total", text: "Thu 21 Oct only, before a late Fri-night flight (~£100/room). Lavender/Kallang (Hotel Boss, V Hotel). Leaves £200 for Changi Jewel and dining." },
    { name: "Tier 2", total: 300, label: "~£300 total", text: "The central comfort sweet spot: 1 plush night (~£150/room) or 2 solid nights (~£75–85/room) in Bugis/Chinatown (Hotel Mi Bencoolen, ibis). Walk to Raffles and hawkers." },
    { name: "Tier 3", total: 400, label: "~£400 upper cap", text: "A 4★ treat or 2 nights central: 2 nights in Bugis/Chinatown (~£100/room/night) or 1 luxury 4★ night in City Hall/Clarke Quay (Carlton, Paradox)." }
  ],

  /* ---------- Decisions ---------- */
  decisions: [
    { id: "outroute", title: "Outbound route", q: "Split the flight, or one big leg?", options: [
      ["ek", "Emirates via Dubai (two equal flights)"], ["ba", "BA / JAL via London (one ~12h leg)"], ["klm", "KLM / Lufthansa via Amsterdam / Frankfurt"]] },
    { id: "outdate", title: "Outbound date", q: "Fly Fri 1 Oct (4 nights in Tokyo) or Sat 2 Oct (3 nights)?", options: [
      ["fri", "Fri 1 Oct (land Sat, 4 nights)"], ["sat", "Sat 2 Oct (land Sun, 3 nights)"]] },
    { id: "tokyobase", title: "Tokyo base", q: "Where do we stay?", options: [
      ["ariake", "Ariake (budget, zero-stress cruise morning)"], ["stretch", "Stretch for Ginza / Hatchobori"]] },
    { id: "rooms", title: "Room type", q: "Twin rooms, or a double for the couples? (Andy & Elaine's call)", options: [
      ["twin", "Twin rooms (more floor space)"], ["double", "A double (cheaper or fancier)"]] },
    { id: "retdate", title: "Flight home", q: "Fly home Fri night (1 hotel night) or Sat (2)?", options: [
      ["fri", "Fri 22 Oct night (1 hotel night)"], ["sat", "Sat 23 Oct (2 hotel nights)"]] },
    { id: "sgtier", title: "Singapore hotel tier", q: "How much to spend in Singapore?", options: [
      ["t1", "Tier 1: ~£200"], ["t2", "Tier 2: ~£300"], ["t3", "Tier 3: ~£400"]] },
    { id: "disney", title: "Disney park", q: "Which park on Tuesday?", options: [
      ["sea", "DisneySea (unique, immersive)"], ["land", "Disneyland (castle, classic rides)"], ["both", "Split up: one each"]] },
    { id: "chic", title: "Evening Chic vibe", q: "How dressed up?", options: [
      ["smart", "Smart-casual"], ["relaxed", "Keep it relaxed"], ["full", "Properly dressed up"]] },
    { id: "spa", title: "Spa day", q: "Do we want a spa day on board?", options: [["yes", "Yes"], ["no", "No"], ["maybe", "Maybe, show me the prices"]] },
    { id: "costs", title: "Shared costs", q: "How do we handle dinners and shared bills?", options: [
      ["app", "A splitting app (KittySplit, Splid)"], ["one", "One person pays, divvy up later"]] }
  ],

  /* ---------- Checklist ---------- */
  checklist: [
    ["Book", [
      ["flights", "Book flights (outbound and return)"], ["tokyohotel", "Book Tokyo hotel"], ["sghotel", "Book Singapore hotel"],
      ["disney", "Disney tickets (~4 months ahead)"], ["teamlab", "teamLab Planets tickets (~2–3 months ahead)"], ["onboard", "Check what needs booking aboard"]]],
    ["Documents", [
      ["passport", "Passport valid past April 2028 (6-month rule)"], ["visas", "Check visa status for every country"], ["insurance", "Cruise-specific travel insurance"]]],
    ["Money & phone", [
      ["card", "Travel card that doesn't charge fees"], ["esim", "eSIM or roaming plan"], ["apps", "Install the useful apps for each country"]]],
    ["Health & packing", [
      ["meds", "Check your medication is legal in Japan (and elsewhere)"], ["vax", "Check vaccinations"], ["banned", "Check banned items (no Vicks in Japan, no gum in Singapore, battery packs in hand luggage)"],
      ["sharedpack", "Share things to lighten cases (first aid, medicines, spot cleaners)"], ["packing", "Use the packing list in the spreadsheet"]]],
    ["Group", [
      ["spa", "Decide whether we want a spa day"], ["summer", "Pick a date for the summer mop-up session"], ["cheque", "Agree how we split costs"]]]
  ]
};
