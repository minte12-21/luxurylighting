// 6 categories (same as the design). Add a product by adding one p(...) line.
export const categories = [
  {
    id: "strips",
    title: "LED Strip Lights",
    sub: "Brighten Your Space",
    image: "/images/products/led-rope-blue.jpg",
  },
  {
    id: "panels",
    title: "LED Panel & Spot Lights",
    sub: "Modern & Energy Saving",
    image: "/images/products/tesla-panel.jpg",
  },
  {
    id: "street",
    title: "Street & Flood Lights",
    sub: "For Safer Tomorrow",
    image: "/images/products/street-light-array.jpg",
  },
  {
    id: "accessories",
    title: "Electrical Accessories",
    sub: "Safe & Reliable",
    image: "/images/cat-switches.jpg",
  },
  {
    id: "cables",
    title: "Cables & Wires",
    sub: "Powering Your World",
    image: "/images/products/hs-power-wire.jpg",
  },
  {
    id: "fans",
    title: "Fans & Ventilation",
    sub: "Comfort in Every Season",
    image: "/images/cat-fans.jpg",
  },
];

const p = (category, name, img) => ({
  category,
  name,
  image: `/images/products/${img}`,
});

export const products = [
  // ---- LED Strip Lights
  p("strips", "LED Strip + Aluminum Profile", "led-strip.jpg"),
  p("strips", "LED Strip Roll", "led-strip-roll.jpg"),
  p("strips", "3-Color Shadow Oval LED Rope", "led-rope-blue.jpg"),
  p("strips", "Aluminum Profile 2cm", "aluminum-profile.jpg"),
  p("strips", "Aluminum Profile 2cm (channel)", "alu-channel-2cm.jpg"),

  // ---- LED Panel & Spot Lights
  p("panels", "Tesla LED Panel Light", "tesla-panel.jpg"),
  p("panels", "Aura 6W Downlight", "aura-6w.jpg"),
  p("panels", "KK Shutter 20W", "kk-shutter-20w.jpg"),
  p("panels", "KK Spot Mini (Black / White)", "kk-spot-mini.jpg"),
  p("panels", "KK Spot Downlight", "kk-spot-downlight.jpg"),
  p("panels", "KK Electric LED Downlight", "kk-downlight.jpg"),
  p("panels", "KK Spot Light Downlight", "spot-light-kk.jpg"),
  p("panels", "Flexible Spot (Black / White)", "flexible-spot.jpg"),
  p("panels", "Spot Crystal RGB", "spot-crystal.jpg"),
  p("panels", "Spot Crystal Clear", "spot-crystal-rgb.jpg"),
  p("panels", "Black Linear Office Light", "office-linear.jpg"),
  p("panels", "JKF Plastics LED 3W", "jkf-plastic-3w.jpg"),
  p("panels", "JKF Metal LED 3W", "jkf-metal-3w.jpg"),
  p("panels", "Filament Glass Lamp 6W", "filament-bulb.jpg"),
  p("panels", "Tisesoi 6W Filament Bulb", "filament-bulb-6w.jpg"),

  // ---- Street & Flood Lights
  p("street", "150W Street Light", "street-150w.jpg"),
  p("street", "Street Light (100W-200W)", "street-light-array.jpg"),
  p("street", "Y-Shaped Modern LED Street Light (3m)", "y-street-light.jpg"),
  p("street", "Heavy Duty Floodlights (30W-400W)", "floodlights-array.jpg"),
  p("street", "KIKOSTAR Floodlight 200W", "flood-200w.jpg"),

  // ---- Electrical Accessories
  p("accessories", "Micro Breaker 25A (DZ47-63)", "breaker-25a.jpg"),
  p("accessories", "Volt Grey Single Socket", "volt-socket.jpg"),
  p("accessories", "STAR Silver Switch", "star-silver-switch.jpg"),
  p("accessories", "STAR Silver Double Switch", "star-double-switch.jpg"),
  p("accessories", "Hawud Plastic Distribution Box", "hawud-board.jpg"),

  // ---- Cables & Wires
  p("cables", "HS Power Wire (1.5mm - 4mm)", "hs-power-wire.jpg"),
  p("cables", "Cat6 High Speed Network Cable", "cat6-cable.jpg"),
  p("cables", "Cat6 Network Cable Roll", "cat6-rolls.jpg"),
  p("cables", "Cat6 UTP Cable 305m", "cat6-utp-305m.jpg"),
  p("cables", "Telephone Cable 250m", "telephone-cable.jpg"),

  // ---- Fans & Ventilation: add products here when you have photos
  // p("fans", "Ceiling Fan", "ceiling-fan.jpg"),
];
