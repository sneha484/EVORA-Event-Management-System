import ganesh from "../images/festival/ganesh.jpg";
import diwali from "../images/festival/diwali.jpg";
import holi from "../images/festival/holi.jpg";
import navratri from "../images/festival/navratri.jpg";
import durga from "../images/festival/durga.jpg";
import eid from "../images/festival/eid.jpg";
import christmas from "../images/festival/christmas.jpg";
import onam from "../images/festival/onam.jpg";
import pongal from "../images/festival/pongal.jpg";
import sankranti from "../images/festival/sankranti.jpg";
import baisakhi from "../images/festival/baisakhi.jpg";
import gudipadwa from "../images/festival/gudipadwa.jpg";
const festivalDetailsData = [

{
id:1,
title:"Ganesh Chaturthi",
image: ganesh,
price:"₹50,000",
rating:"4.9",
venue:"Pune",
guests:"500 Guests",
duration:"2 Days",

description:"Traditional Ganesh Chaturthi celebration with beautiful decoration, lighting, music, catering and complete event management.",

services:[
"Ganpati Decoration",
"Lighting",
"DJ & Music",
"Catering",
"Photography",
"Security",
"Cleaning"
],

notIncluded:[
"Accommodation",
"Travel Charges"
],

vendors:[
"Royal Events",
"Ganesh Decor",
"Elite Catering"
]

},

{
id:2,
title:"Diwali Celebration",
image: diwali,
price:"₹70,000",
rating:"4.8",
venue:"Mumbai",
guests:"700 Guests",
duration:"1 Day",

description:"Luxury Diwali celebration with lights, fireworks, premium decoration and dinner.",

services:[
"Luxury Decoration",
"Lighting",
"Fireworks",
"Dinner",
"Photography",
"Live Music"
],

notIncluded:[
"Accommodation"
],

vendors:[
"Spark Decor",
"Luxury Events",
"Royal Catering"
]

},

{
id:3,
title:"Holi Celebration",
image:holi,
price:"₹60,000",
rating:"4.8",
venue:"Indore",
guests:"600 Guests",
duration:"1 Day",

description:"Grand Holi celebration with rain dance, organic colors, DJ and unlimited food.",

services:[
"Rain Dance",
"Organic Colors",
"DJ",
"Food Court",
"Photography",
"Security"
],

notIncluded:[
"Travel Charges"
],

vendors:[
"Color Fest",
"DJ India",
"Happy Catering"
]

},

{
id:4,
title:"Navratri & Garba",
image:navratri,
price:"₹1,20,000",
rating:"5.0",
venue:"Ahmedabad",
guests:"1000 Guests",
duration:"9 Days",

description:"Traditional Navratri celebration with Garba, Dandiya Night, decoration and live performances.",

services:[
"Garba Stage",
"Dandiya Setup",
"Traditional Decoration",
"DJ",
"Photography",
"Food Stalls",
"Security"
],

notIncluded:[
"Accommodation",
"Travel Charges"
],

vendors:[
"Garba Events",
"Royal Decor",
"Food Fiesta"
]

},

{
id:5,
title:"Durga Puja",
image:durga,
price:"₹90,000",
rating:"5.0",
venue:"Kolkata",
guests:"800 Guests",
duration:"5 Days",

description:"Beautiful Durga Puja celebration with pandal decoration, cultural programs and catering.",

services:[
"Pandal Decoration",
"Cultural Program",
"Catering",
"Photography",
"Lighting",
"Security"
],

notIncluded:[
"Accommodation"
],

vendors:[
"Durga Events",
"Elite Decor",
"Royal Catering"
]

},

{
id:6,
title:"Eid Celebration",
image:eid,
price:"₹80,000",
rating:"4.9",
venue:"Hyderabad",
guests:"700 Guests",
duration:"1 Day",

description:"Elegant Eid celebration with premium decoration, dinner and family gathering management.",

services:[
"Premium Decoration",
"Buffet Dinner",
"Photography",
"Lighting",
"Sound System"
],

notIncluded:[
"Travel Charges"
],

vendors:[
"Eid Events",
"Luxury Decor",
"Hyderabad Caterers"
]

},
{
id:7,
title:"Christmas Celebration",
image: christmas,
price:"₹95,000",
rating:"4.9",
venue:"Goa",
guests:"800 Guests",
duration:"1 Day",

description:"Celebrate Christmas with stunning decoration, Santa show, live music, buffet dinner and festive lighting.",

services:[
"Christmas Decoration",
"Santa Entry",
"Live Music",
"Buffet Dinner",
"Photography",
"Lighting"
],

notIncluded:[
"Accommodation",
"Travel Charges"
],

vendors:[
"Christmas Events",
"Goa Decor",
"Elite Catering"
]

},

{
id:8,
title:"Onam Festival",
image: onam,
price:"₹85,000",
rating:"4.8",
venue:"Kerala",
guests:"700 Guests",
duration:"1 Day",

description:"Traditional Onam celebration with Pookalam, Sadya feast and cultural performances.",

services:[
"Pookalam Decoration",
"Sadya Buffet",
"Cultural Dance",
"Photography",
"Lighting"
],

notIncluded:[
"Accommodation"
],

vendors:[
"Kerala Events",
"Onam Decor",
"Royal Catering"
]

},

{
id:9,
title:"Pongal Festival",
image: pongal,
price:"₹80,000",
rating:"4.8",
venue:"Chennai",
guests:"600 Guests",
duration:"1 Day",

description:"Traditional Pongal celebration with cultural activities, decoration and authentic food.",

services:[
"Traditional Decoration",
"Pongal Ceremony",
"Food",
"Photography",
"Music"
],

notIncluded:[
"Travel Charges"
],

vendors:[
"South Events",
"Traditional Decor",
"Food Hub"
]

},

{
id:10,
title:"Makar Sankranti",
image: sankranti,
price:"₹70,000",
rating:"4.7",
venue:"Ahmedabad",
guests:"500 Guests",
duration:"1 Day",

description:"Enjoy kite festival celebrations with music, food stalls and family entertainment.",

services:[
"Kite Festival",
"DJ",
"Food Stalls",
"Photography",
"Decoration"
],

notIncluded:[
"Accommodation"
],

vendors:[
"Kite Events",
"Royal Decor",
"Fun Catering"
]

},

{
id:11,
title:"Baisakhi Celebration",
image: baisakhi,
price:"₹90,000",
rating:"4.9",
venue:"Amritsar",
guests:"700 Guests",
duration:"1 Day",

description:"Celebrate Baisakhi with Bhangra performances, Punjabi food and traditional decorations.",

services:[
"Bhangra Show",
"Punjabi Buffet",
"Decoration",
"Photography",
"Live Music"
],

notIncluded:[
"Travel Charges"
],

vendors:[
"Punjab Events",
"Baisakhi Decor",
"Punjabi Caterers"
]

},

{
id:12,
title:"Gudi Padwa",
image: gudipadwa,
price:"₹75,000",
rating:"4.8",
venue:"Pune",
guests:"500 Guests",
duration:"1 Day",

description:"Traditional Gudi Padwa celebration with Marathi decoration, cultural events and delicious food.",

services:[
"Gudi Decoration",
"Cultural Program",
"Marathi Food",
"Photography",
"Lighting"
],

notIncluded:[
"Accommodation"
],

vendors:[
"Marathi Events",
"Royal Decor",
"Pune Caterers"
]

},


];

export default festivalDetailsData;