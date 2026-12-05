import wedding from "../images/wedding.jpg";
import birthday from "../images/birthday.jpg";
import corporate from "../images/corporate.jpg";
import concert from "../images/concert.jpg";
import festival from "../images/festival.jpg";
import baby from "../images/baby.jpg";
import special from "../images/special.jpg";

const eventsData = [
  {
    id: 1,
    title: "Wedding",
    image: wedding,
    route: "/wedding",
    description: "Traditional & Luxury Wedding Packages",
  },

  {
    id: 2,
    title: "Birthday",
    image: birthday,
    route: "/birthday",
    description: "Birthday Celebration Packages",
  },

  {
    id: 3,
    title: "Corporate",
    image: corporate,
    route: "/corporate",
    description: "Corporate Meetings & Conferences",
  },

  {
    id: 4,
    title: "Festival",
    image: festival,
    route: "/festival",
    description: "Festival Celebration Packages",
  },

  {
    id: 5,
    title: "Concert",
    image: concert,
    route: "/concert",
    description: "Live Concert Booking",
  },

  {
    id: 6,
    title: "Baby Events",
    image: baby,
    route: "/baby-events",
    description: "Baby Shower & Naming Ceremony",
  },

  {
    id: 7,
    title: "Special Events",
    image: special,
    route: "/special-events",
    description: "Engagement • Anniversary • Reception",
  },
];

export default eventsData;