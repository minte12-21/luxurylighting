// EDIT THIS FILE: your shop details live here only.
const phones = [
  "+251911948627",
  "+251935021157",
  "+251910404241",
  "+251910210089",
];

export const SITE = {
  name: "Luxury Electrical",
  tagline: "Quality Products, Brighter Future",
  phones,
  phone1: phones[0],
  phone2: phones[1],
  inbox: "Rezured", // personal Telegram (people message this for prices) - without @
  telegram: "luxuryelectrical", // Telegram channel / group - without @
  tiktok: "https://tiktok.com/@luxuryelectrical",
  hours: "Everyday: 8:00 AM - 6:00 PM",
  area: "Merkato",
  address: "Addis Ababa, Ethiopia",
  mapQuery: "Luxury Electrical, Addis Ababa, Ethiopia",
  // Google Maps embed (Share > Embed a map > copy the src="..." link)
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15349.474757746519!2d38.73159537704704!3d9.026853103200333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85002297480b%3A0x16ccdd3415cbedd8!2sMerkato%20sosa%20building!5e1!3m2!1sen!2set!4v1792676449860!5m2!1sen!2set",
};

// +251911948627  ->  0911 948 627
export const formatPhone = (p) => {
  const d = p.replace(/\D/g, "");
  const local = d.startsWith("251") ? "0" + d.slice(3) : d;
  return `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`;
};
