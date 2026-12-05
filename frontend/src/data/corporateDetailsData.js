import conference from "../images/corporate/conference.jpg";
import seminar from "../images/corporate/seminar.jpg";
import officeparty from "../images/corporate/officeparty.jpg";

const corporateDetailsData = [

{
id:1,
title:"Silver Corporate Package",
image:conference,
price:"₹1,20,000",
rating:"4.8",
venue:"Mumbai",
guests:"100 Guests",
duration:"4 Hours",

description:
"Perfect for conferences, seminars and small corporate meetings.",

services:[
"Stage Setup",
"Projector & Screen",
"Sound System",
"Tea & Snacks",
"Photography",
"Registration Desk",
"Basic Decoration"
],

notIncluded:[
"Accommodation",
"Travel Charges",
"Extra Guests"
],

vendors:[
"Corporate Events India",
"Elite Caterers",
"Vision AV"
]

},

{
id:2,
title:"Gold Corporate Package",
image:seminar,
price:"₹2,00,000",
rating:"4.9",
venue:"Pune",
guests:"300 Guests",
duration:"6 Hours",

description:
"Professional seminar package with premium setup and catering.",

services:[
"Premium Stage",
"LED Screen",
"Lunch Buffet",
"Photography",
"Sound & Lights",
"Registration Desk",
"Welcome Kit"
],

notIncluded:[
"Accommodation",
"Travel Charges"
],

vendors:[
"Event Pro",
"Corporate Caterers",
"Pixel Studio"
]

},

{
id:3,
title:"Premium Corporate Package",
image:officeparty,
price:"₹3,50,000",
rating:"5.0",
venue:"Bangalore",
guests:"500 Guests",
duration:"Full Day",

description:
"Luxury corporate event with complete management and premium services.",

services:[
"Luxury Decoration",
"LED Wall",
"Unlimited Buffet",
"Professional Photography",
"Live Band",
"Corporate Branding",
"Event Host"
],

notIncluded:[
"Flight Tickets",
"Hotel Stay"
],

vendors:[
"Luxury Events",
"Royal Catering",
"Elite Productions"
]

}

];

export default corporateDetailsData;