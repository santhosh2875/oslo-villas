/* Calle Oslo: Satori Villa and Zen Villa. Every word, number and picture on the page.
 * The facts come from the public floor plans, brochures and finishes sheets on oslo4.com and oslo3.com.
 * A private demo made for Ponus Management. */
window.OSLO = {
  title: "Calle Oslo",
  place: "Nueva Andalucía · Marbella",
  agent: "Ponus Management",
  email: "sales@ponusmgmt.com",
  phone: "+34 722 53 53 54",
  intro: "Two new villas, side by side",

  hero: {
    eyebrow: "Calle Oslo · Las Brisas · Nueva Andalucía",
    line: ["Two villas.", "One quiet street."],
    text: "Satori and Zen stand next to each other, steps from the Real Club de Golf Las Brisas and a short drive from Puerto Banús and the Golden Mile.",
    cta: "Choose your villa",
  },

  pick: { eyebrow: "01 · Choose", title: "Which one is yours?", text: "Pick a villa. Everything below, the plans, the rooms and the numbers, follows your choice.", status: "Available", price: "Price on request", open: "See the plans" },

  // areas in m². Rooms: [name, m², x, y, picture] where x and y are the label's place on the plan drawing (0 to 1).
  villas: [
    {
      key: "satori", name: "Satori", number: "Calle Oslo 4", site: "oslo4.com", hero: "satori-02", card: "satori-03",
      tag: "The larger of the two, with a bar, an office and a wellness floor.",
      beds: 5, baths: "6 + 2", facing: "North-east", plot: 1014.36, living: 534.64, terrace: 296.29, built: 650.17, total: 830.93,
      text: [
        "The interior design and the made-to-measure furniture are by GC Studio. On a plot of 1,014 m², Satori has 650 m² built, of which 535 m² is living space inside.",
        "The open plan runs under double-height ceilings that fill the house with daylight, and out to an outdoor kitchen and an infinity pool.",
        "Below, a gym, a spa with sauna and hammam, a bar and games room, a garage for two cars and a lift.",
      ],
      levels: [
        { key: "ground", name: "Ground floor", rooms: [
          ["Living area", 37.69, 0.599, 0.329, "satori-15"], ["Kitchen", 27.0, 0.490, 0.368, "satori-20"], ["Entrance hallway", 22.75, 0.418, 0.373, "satori-14"],
          ["Bedroom", 24.86, 0.460, 0.459, "satori-21"], ["Bathroom", 12.43, 0.457, 0.567, "satori-23"], ["Bedroom", 13.82, 0.372, 0.477, "satori-22"],
          ["Bathroom", 3.87, 0.338, 0.473], ["Bedroom", 13.26, 0.372, 0.576, "satori-22"], ["Bathroom", 3.58, 0.338, 0.573], ["Stairs", 10.0, 0.483, 0.254], ["Lift", 3.58, 0.386, 0.414],
        ] },
        { key: "basement", name: "Basement", rooms: [
          ["Living area", 65.03, 0.448, 0.513, "satori-18"], ["Dining area", 39.9, 0.450, 0.393, "satori-19"], ["Bar", 12.29, 0.558, 0.270, "satori-25"], ["Gym", 23.79, 0.356, 0.299, "satori-26"],
          ["Sauna", 5.86, 0.305, 0.330], ["Massage room", 7.8, 0.301, 0.258], ["Bedroom", 15.76, 0.362, 0.522, "satori-22"], ["Dressing", 3.59, 0.329, 0.467], ["Bathroom", 6.68, 0.327, 0.495],
          ["Bedroom", 13.99, 0.363, 0.647, "satori-21"], ["Dressing", 3.72, 0.330, 0.595], ["Bathroom", 6.64, 0.327, 0.621], ["Bathroom", 7.66, 0.421, 0.263], ["Office", 11.36, 0.696, 0.461],
          ["Laundry room", 9.1, 0.655, 0.494], ["Restroom", 3.13, 0.432, 0.325], ["Mechanical room", 17.58, 0.757, 0.425], ["Stairs", 10.0, 0.476, 0.245], ["Lift", 3.59, 0.379, 0.402],
        ] },
      ],
      rooms: [
        { name: "Outside", pics: ["satori-02", "satori-03", "satori-08", "satori-11", "satori-12", "satori-09", "satori-10"] },
        { name: "Living", pics: ["satori-15", "satori-16", "satori-18", "satori-17"] },
        { name: "Dining and kitchen", pics: ["satori-14", "satori-13", "satori-19", "satori-20"] },
        { name: "Bedrooms", pics: ["satori-21", "satori-22"] },
        { name: "Bathroom", pics: ["satori-23"] },
        { name: "Wellness and play", pics: ["satori-26", "satori-25", "satori-24"] },
      ],
      files: [["Floor plans", "https://www.oslo4.com/wp-content/uploads/2025/08/PLANOS-SATORI-.pdf"], ["Brochure", "https://www.oslo4.com/wp-content/uploads/2025/02/Brochure-Satori-.pdf"], ["Finishes", "https://www.oslo4.com/wp-content/uploads/2025/04/MEMORIA-DE-CALIDADES-SATORI-UPDATED.pdf"]],
    },
    {
      key: "zen", name: "Zen", number: "Calle Oslo 3", site: "oslo3.com", hero: "zen-03", card: "zen-02",
      tag: "Calmer and more compact, with a home cinema and a glass walkway.",
      beds: 5, baths: "5 + 2", facing: "North-east", plot: 1014.96, living: 451.06, terrace: 318.16, built: 544.87, total: 769.22,
      text: [
        "The interior design and the made-to-measure furniture are by GC Studio. On a plot of 1,015 m², Zen has 545 m² built, of which 451 m² is living space inside.",
        "Floor-to-ceiling windows bathe the open living areas in light. The kitchen opens to the living and dining rooms, made for family and friends.",
        "Below, a gym, a spa with sauna and hammam, a fitted bar, a home cinema and a lift.",
      ],
      levels: [
        { key: "ground", name: "Ground floor", rooms: [
          ["Dining and living area", 41.78, 0.569, 0.427, "zen-14"], ["Kitchen", 22.82, 0.439, 0.434, "zen-18"], ["Master bedroom", 17.48, 0.640, 0.646, "zen-19"], ["Bathroom and dressing", 21.54, 0.587, 0.632, "zen-21"],
          ["Bedroom", 13.13, 0.458, 0.632, "zen-20"], ["Bathroom", 3.85, 0.423, 0.603], ["Bedroom", 12.72, 0.464, 0.725, "zen-20"], ["Bathroom", 3.58, 0.428, 0.704],
          ["Entrance", 5.8, 0.551, 0.539, "zen-13"], ["Hallway", 16.44, 0.501, 0.542], ["Restroom", 2.51, 0.534, 0.618], ["Stairs", 5.88, 0.521, 0.682], ["Lift", 2.02, 0.532, 0.574],
        ] },
        { key: "basement", name: "Basement", rooms: [
          ["Dining and living area", 58.7, 0.578, 0.388, "zen-22"], ["Kitchen and bar", 14.0, 0.516, 0.486, "zen-16"], ["Home cinema", 22.48, 0.714, 0.261], ["Gym", 13.04, 0.454, 0.495],
          ["Sauna", 5.86, 0.411, 0.473], ["Massage room", 4.37, 0.457, 0.390], ["Bedroom", 13.08, 0.461, 0.630, "zen-20"], ["Bathroom", 5.88, 0.417, 0.604], ["Bedroom", 12.58, 0.466, 0.726, "zen-19"],
          ["Bathroom", 5.88, 0.424, 0.698], ["Hallway", 19.08, 0.502, 0.570], ["Laundry room", 10.94, 0.646, 0.276], ["Mechanical room", 4.37, 0.412, 0.415], ["Restroom", 3.06, 0.549, 0.660],
          ["Stairs", 7.48, 0.521, 0.683], ["Lift", 2.02, 0.532, 0.574],
        ] },
      ],
      rooms: [
        { name: "Outside", pics: ["zen-02", "zen-03", "zen-09", "zen-08", "zen-11", "zen-12", "zen-10"] },
        { name: "Living", pics: ["zen-14", "zen-15", "zen-13"] },
        { name: "Kitchen and bar", pics: ["zen-18", "zen-16"] },
        { name: "Bedrooms", pics: ["zen-19", "zen-20"] },
        { name: "Bathroom", pics: ["zen-21"] },
        { name: "Lounge", pics: ["zen-22"] },
      ],
      files: [["Floor plans", "https://www.oslo3.com/wp-content/uploads/2025/08/PLANOS-ZEN.pdf"], ["Brochure", "https://www.oslo3.com/wp-content/uploads/2025/02/BROCHURE-ZEN.pdf"], ["Finishes", "https://www.oslo3.com/wp-content/uploads/2025/04/MEMORIA-DE-CALIDADES-ZEN-UPDATED.pdf"]],
    },
  ],

  plans: { eyebrow: "02 · Plans", title: "Walk the plan", text: "Pick a level, then a room. The plan moves to it and shows its size.", whole: "Whole plan", illus: "3D illustration of the plan. Furniture is indicative; the drawing is the reference.", total: "Rooms on this level", note: "Plans are subject to change as the build goes on. Furniture is shown for decoration only." },
  gallery: { eyebrow: "03 · Rooms", title: "Step inside", text: "Renders by the design team. Use the arrows or tap a small picture." },

  compare: {
    eyebrow: "04 · Numbers", title: "Side by side",
    rows: [["Plot", "plot", "m²"], ["Living area inside", "living", "m²"], ["Terraces", "terrace", "m²"], ["Built area", "built", "m²"], ["Total built with terraces", "total", "m²"]],
    facts: [["Bedrooms", "beds"], ["Bathrooms", "baths"], ["Faces", "facing"]],
  },

  finishes: {
    eyebrow: "05 · Finishes", title: "What it is made of", text: "The same specification in both villas.",
    items: [
      ["Floors", "Ivory porcelain, 90 × 90 cm, inside and out. Non-slip in bathrooms and on terraces. Granite paving on the driveway."],
      ["Walls and façade", "Ivory porcelain panels and aluminium panels with a metallic finish outside. Oak-finish panelling on the pergolas."],
      ["Bathrooms", "Villeroy & Boch wall-hung toilets, Porcelanosa Krion washbasins, backlit mirrors, tempered glass showers, Grohe and Icónico taps."],
      ["Windows and doors", "Reynaers Hi-Finity aluminium frames, laminated glass railings, and a full-height pivoting front door."],
      ["Woodwork", "Lacquered floor-to-ceiling doors, slatted doors with glass backing, and fitted wardrobes."],
      ["Climate", "Fan-coil air conditioning hidden in the ceilings with Airzone control. Underfloor heating throughout."],
      ["Lighting and switches", "Deltalight fittings, Jung LS 990 switches, home automation, LED lighting in the pool."],
      ["Garden", "Smart irrigation, ambient LED lighting and water features. Native planting."],
      ["Extras", "Gym and spa with sauna and hammam. Underground garage. Lift."],
    ],
    brands: ["GC Studio", "ER Arquitectos", "Villeroy & Boch", "Porcelanosa", "Grohe", "Reynaers", "Jung", "Deltalight", "Airzone"],
  },

  location: {
    eyebrow: "06 · Place", title: "Welcome to Nueva Andalucía",
    text: "Laid-back living within reach of international schools, sports clubs, restaurants, boutiques, wellness centres and world-class golf. All a short drive from Puerto Banús and the Golden Mile.",
    near: ["Real Club de Golf Las Brisas", "Puerto Banús", "Puente Romano", "The Golden Mile", "Marbella city centre"],
    pics: ["satori-05", "satori-07", "satori-06", "satori-04"],
  },

  enquire: {
    eyebrow: "07 · Enquire", title: "Arrange a viewing",
    text: "Leave your details and the sales team will call you back.",
    fields: { first: "First name", last: "Last name", email: "Email", phone: "Telephone", villa: "Villa you are interested in", who: "What best describes you?" },
    who: ["I am an agent", "Buying to live in", "Buying as an investment"],
    button: "Send enquiry",
    ok: "Thank you. (Demo: nothing was sent.)",
    bad: "Please give a first name and a full email address.",
    files: "Download for",
  },

  footer: "A private demo made for Ponus Management from the public material on oslo4.com and oslo3.com. Not for publication.",
};
