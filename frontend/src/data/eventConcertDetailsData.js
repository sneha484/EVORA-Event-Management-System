import live from "../images/concert/live.jpg";
import dj from "../images/concert/dj.jpg";
import rock from "../images/concert/rock.jpg";
import classical from "../images/concert/classical.jpg";
import comedy from "../images/concert/comedy.jpg";
import celebrity from "../images/concert/celebrity.jpg";

const eventConcertDetailsData = [

{
id:1,
title:"Live Music Concert",
image:live,
price:"₹999",
rating:"4.9",
venue:"Mumbai",
date:"25 December 2026",
time:"7:00 PM",
description:"Enjoy an unforgettable live music concert with India's top singers.",

services:[
"VIP Entry",
"Parking",
"Food Court",
"Live Performance",
"Security",
"Free Drinking Water"
],

ticketTypes:[
"Silver",
"Gold",
"VIP"
]

},

{
id:2,
title:"DJ Night",
image:dj,
price:"₹799",
rating:"4.8",
venue:"Pune",
date:"18 November 2026",
time:"8:00 PM",
description:"Dance all night with India's best DJs.",

services:[
"DJ",
"Laser Show",
"Parking",
"Food Stalls",
"Security"
],

ticketTypes:[
"Silver",
"Gold",
"VIP"
]

},

{
id:3,
title:"Rock Concert",
image:rock,
price:"₹1499",
rating:"5.0",
venue:"Bangalore",
date:"12 October 2026",
time:"6:30 PM",
description:"High-energy rock concert with international bands.",

services:[
"Rock Band",
"Parking",
"Food",
"VIP Lounge"
],

ticketTypes:[
"Silver",
"Gold",
"VIP"
]

},

{
id:4,
title:"Classical Concert",
image:classical,
price:"₹699",
rating:"4.7",
venue:"Delhi",
date:"5 September 2026",
time:"6:00 PM",
description:"Experience India's finest classical music.",

services:[
"Reserved Seating",
"Parking",
"Refreshments"
],

ticketTypes:[
"Silver",
"Gold"
]

},

{
id:5,
title:"Comedy Show",
image:comedy,
price:"₹499",
rating:"4.9",
venue:"Hyderabad",
date:"22 August 2026",
time:"7:30 PM",
description:"Laugh with India's top stand-up comedians.",

services:[
"Reserved Seats",
"Parking",
"Food Court"
],

ticketTypes:[
"Silver",
"Gold",
"VIP"
]

},

{
id:6,
title:"Celebrity Show",
image:celebrity,
price:"₹1999",
rating:"5.0",
venue:"Goa",
date:"31 December 2026",
time:"9:00 PM",
description:"Meet your favourite celebrities live on stage.",

services:[
"Meet & Greet",
"VIP Lounge",
"Parking",
"Dinner"
],

ticketTypes:[
"Gold",
"VIP"
]

}

];

export default eventConcertDetailsData;