import silverImg from "../images/packages/silver.jpg";
import goldImg from "../images/packages/gold.jpg";
import premiumImg from "../images/packages/premium.jpg";
import birthdayDetailsData from "../data/birthdayDetailsData";

const courtMarriageDetailsData = [  {
    id: 1,
    title: "Silver Package",
    image: silverImg,
    price: "₹1,50,000",
    guests: "300 Guests",
    rating: "4.8",
    duration: "1 Day",
    venue: "Pune, Maharashtra",

    services: [
      "Floral Decoration",
      "Veg Catering",
      "Photography",
      "DJ",
      "Stage Decoration",
      "Bride & Groom Entry",
    ],

    notIncluded: [
      "Hotel Stay",
      "Personal Shopping",
      "Travel Expenses",
      "Extra Guests",
    ],

    vendors: [
      "Dream Decor",
      "Royal Caterers",
      "Pixel Photography",
      "DJ Beats",
    ],

    description:
      "Perfect package for elegant Marathi weddings with beautiful decoration, delicious catering and memorable photography.",
  },

  {
    id: 2,
    title: "Gold Package",
    image: goldImg,
    price: "₹2,50,000",
    guests: "500 Guests",
    rating: "4.9",
    duration: "2 Days",
    venue: "Mumbai, Maharashtra",

    services: [
      "Luxury Decoration",
      "Veg + Non Veg Catering",
      "Candid Photography",
      "Videography",
      "Live DJ",
      "Professional Makeup Artist",
      "Premium Stage Setup",
    ],

    notIncluded: [
      "Hotel Stay",
      "Travel Expenses",
      "Personal Shopping",
      "Extra Guests",
    ],

    vendors: [
      "Dream Decor",
      "Royal Caterers",
      "Pixel Photography",
      "DJ Beats",
    ],

    description:
      "A grand wedding package designed for luxurious celebrations with premium decoration, catering, entertainment and unforgettable memories.",
  },

  {
    id: 3,
    title: "Premium Package",
    image: premiumImg,
    price: "₹4,00,000",
    guests: "1000 Guests",
    rating: "5.0",
    duration: "3 Days",
    venue: "Goa Destination Wedding",

    services: [
      "Royal Decoration",
      "Unlimited Catering",
      "Cinematic Photography",
      "Cinematic Videography",
      "Luxury Stage",
      "Celebrity Host",
      "Live Band",
      "Bride & Groom Entry",
      "Fireworks Show",
    ],

    notIncluded: [
      "Flight Tickets",
      "Personal Shopping",
      "Luxury Hotel Upgrade",
      "Extra Guests",
    ],

    vendors: [
      "Dream Decor",
      "Royal Caterers",
      "Pixel Photography",
      "DJ Beats",
    ],

    description:
      "Our most luxurious wedding experience with royal decoration, destination planning, cinematic photography and world-class event management.",
  },
];

export default courtMarriageDetailsData;