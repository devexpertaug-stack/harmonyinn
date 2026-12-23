import { img } from "./hotel";

type Img = keyof typeof img;
// Body blocks: "h" a heading, "p" a paragraph, "map" a link to the place on Google Maps.
// imagePosition: which part of the photo to keep when a wide screen crops it (CSS object-position).
export type Post = { slug: string; image: Img; imagePosition?: string; category: string; title: string; excerpt: string; body: ["h" | "p" | "map", string][] };

export const posts: Post[] = [
 {
  "slug": "places-to-visit-in-meerut",
  "image": "facade",
  "imagePosition": "center 28%",
  "category": "Explore",
  "title": "Places to Visit in & Around Meerut",
  "excerpt": "Ancient Jain temples, a church that saw 1857 begin, a basilica built by a begum and much-loved shrines. Six places worth the drive from Hotel Harmony Inn.",
  "body": [
   [
    "p",
    "Meerut is often a stop on the way to somewhere else, but the city and the country around it hold some of the most storied places of worship in western Uttar Pradesh. Here are six that our guests ask about most, from a short drive across the Cantonment to an easy day trip. Ask at the front desk and we'll help you plan the route and arrange a car."
   ],
   [
    "h",
    "1. Hastinapur: Digambar Jain Mandir & Jambudweep"
   ],
   [
    "p",
    "About 40 km from the hotel, Hastinapur is remembered as the capital of the Kauravas in the Mahabharata and is one of the most sacred places in the Jain faith. Its Digambar Jain temples are calm, white and beautifully kept, and the Jambudweep complex is unlike anything else nearby: a vast model of the Jain picture of the universe, with the tall Sumeru Parvat tower at its centre, set among lakes and gardens. Give it at least half a day."
   ],
   [
    "map",
    "https://share.google/ApsYUsOPcfx6pW2om"
   ],
   [
    "h",
    "2. Kali Paltan Mandir, Meerut Cantt"
   ],
   [
    "p",
    "The Augharnath temple, known to everyone as Kali Paltan Mandir, is a Shiva temple in the heart of the Cantonment. It takes its name from the 'Kali Paltan', the Indian regiments stationed nearby, and it is closely linked with the uprising of 1857, which began in Meerut. Today it is one of the city's best-loved temples, busiest on Mondays and through the month of Sawan."
   ],
   [
    "map",
    "https://share.google/YUx3AetFJeb8tyuyD"
   ],
   [
    "h",
    "3. Sheeshe Wala Gurudwara, Meerut Cantt"
   ],
   [
    "p",
    "A peaceful Sikh gurudwara in the Cantonment, known across the city as Sheeshe Wala Gurudwara. Everyone is welcome: cover your head, leave your shoes at the entrance and stay for the langar, the free community meal served to all who visit. Early mornings and evenings, during the kirtan, are especially lovely."
   ],
   [
    "map",
    "https://www.google.com/search?sca_esv=0b04c3decb545b47&hl=en-GB&gl=in&output=search&kgmid=%2Fg%2F11bw3d01dn&q=Sheeshe%20wala%20Gurudwara&shndl=30&source=sh%2Fx%2Floc%2Fact%2Fm1%2F4&kgs=6d31a7a9fb90662a"
   ],
   [
    "h",
    "4. St. John's Church, Meerut Cantt"
   ],
   [
    "p",
    "Completed in the early 1820s, St. John's is one of the oldest churches in north India. Its tall white spire, old pews and quiet churchyard are a window into the Cantonment's colonial past, and the church has its own place in the story of 1857. It is especially beautiful at Christmas, when the services and carols draw people from all over the city."
   ],
   [
    "map",
    "https://share.google/RIowJNwLnfY5aJdMg"
   ],
   [
    "h",
    "5. Basilica of Our Lady of Graces, Sardhana"
   ],
   [
    "p",
    "Around 25 km away in Sardhana, this grand church was built by Begum Samru, the remarkable ruler of the Sardhana principality, and completed in 1822. With its tall columns, twin domes and marble altar, it is one of the most striking churches in the country and was raised to the rank of a minor basilica in 1961. Pilgrims gather here in large numbers for its annual feast in November."
   ],
   [
    "map",
    "https://share.google/RicSh2rc4g7dWaNj7"
   ],
   [
    "h",
    "6. Mansa Devi Mandir, Meerut"
   ],
   [
    "p",
    "A much-loved temple of Goddess Mansa Devi, where devotees come to pray for their wishes to be fulfilled. It is at its liveliest during Navratri, when the temple is decorated and the evening aarti fills the air. Go early in the day if you'd like a quieter darshan."
   ],
   [
    "map",
    "https://share.google/kzGNviflrex3JaCtw"
   ],
   [
    "h",
    "Make Hotel Harmony Inn your base"
   ],
   [
    "p",
    "On Main Garh Road, Hotel Harmony Inn puts the Cantonment's temples, church and gurudwara a short drive away, with Hastinapur and Sardhana an easy day out. Come back to a comfortable room, dinner at Melting Pot and a drink at Barrel. Our team is always happy to suggest the best time to visit and to arrange a car for the day."
   ]
  ]
 },
 {
  "slug": "staycation-in-meerut",
  "image": "lobby",
  "category": "Stays",
  "title": "Finding the Perfect Time for a Memorable Staycation in Meerut",
  "excerpt": "India’s Uttar Pradesh state is home to the thriving city of Meerut, which is renowned for its historical significance, rich culture, and delectable cuisine. A staycation in Meerut…",
  "body": [
   [
    "p",
    "India’s Uttar Pradesh state is home to the thriving city of Meerut, which is renowned for its historical significance, rich culture, and delectable cuisine. A staycation in Meerut might be the ideal option if you want to unwind without going too far from home. Hotel Harmony Inn stands out as a top lodging choice for an unforgettable staycation thanks to its rich history, alluring attractions, and gracious hospitality. This blog post will discuss the ideal time to book your Meerut staycation as well as why Hotel Harmony Inn is the best place to stay while there."
   ],
   [
    "h",
    "Embracing Pleasant Weather"
   ],
   [
    "p",
    "The weather in Meerut is the most important aspect to take into account when making travel plans. The best time to travel is in the winter, from October to February when the weather is mild and comfortable. Days are not too hot or too cold, allowing you to comfortably explore the city’s attractions. A relaxing stay is guaranteed during the cooler months thanks to Hotel Harmony Inn’s warm and welcoming accommodations."
   ],
   [
    "h",
    "Enjoying Festivities"
   ],
   [
    "p",
    "A staycation in Meerut is also a great idea during holidays and celebrations. During celebrations like Diwali, Holi, and Eid, the city comes to life with vivid colours and a joyful atmosphere. You can immerse yourself in the local culture, see customary rituals, and savour delicious sweets by organising your staycation around these events. Making the most of your stay during these happy occasions is possible thanks to the helpful insights Hotel Harmony Inn can give you about the neighbourhood celebrations."
   ],
   [
    "h",
    "Exploring Historical Sites"
   ],
   [
    "p",
    "Meerut is a city with a long history and a number of interesting historical sites and landmarks. There is something for everyone, from the recognisable St. John’s Church to the magnificent Jama Masjid and the fascinating Hastinapur Wildlife Sanctuary. If you choose to take a staycation in the spring (March to April) or autumn (September to October), you can explore these historical sites in comfortable weather. The knowledgeable staff at Hotel Harmony Inn can direct you to these fascinating locations, giving you a full cultural experience."
   ],
   [
    "h",
    "Indulging in Local Cuisine"
   ],
   [
    "p",
    "The mouthwatering street food and delicious regional cuisine of Meerut are legendary. If you schedule your staycation around a food festival or during a cooler season, you can enjoy the flavours without having to worry about the weather being too hot. A variety of culinary options, including genuine regional specialities, are available at Hotel Harmony Inn, making for a delightful dining experience. No matter what your taste buds are in the mood for—spicy chaat, fragrant biryani, or cool kulfi—Meerut cuisine will satisfy them."
   ],
   [
    "h",
    "Experiencing Leisure and Relaxation"
   ],
   [
    "p",
    "A staycation is all about rejuvenation and relaxation, and Hotel Harmony Inn provides the perfect ambience for unwinding. With its serene environment, comfortable amenities, and impeccable service, the hotel offers a tranquil retreat from the hustle and bustle of daily life. Whether you choose to indulge in a spa session, take a dip in the pool, or simply unwind in the well-appointed rooms, Hotel Harmony Inn ensures you return home feeling refreshed and recharged."
   ],
   [
    "p",
    "When it comes to planning a staycation in Meerut, timing is key. Whether you prefer pleasant weather, festive vibes, historical exploration, delightful cuisine, or a combination of these experiences, choosing the right time ensures a memorable stay. Hotel Harmony Inn adds an extra layer of comfort and luxury to your staycation, with its impeccable service, convenient location, and excellent amenities. So, pack your bags, plan your staycation, and get ready to create lasting memories in Meerut at Hotel Harmony Inn!"
   ]
  ]
 },
 {
  "slug": "best-restaurants-in-meerut",
  "image": "dining",
  "category": "Dining",
  "title": "Exploring Culinary Delights: Best Restaurants in Meerut",
  "excerpt": "Meerut, a city in Uttar Pradesh, India, is known for its rich history and vibrant culture. It is also a food lover’s paradise, offering a wide array of culinary delights. Whether…",
  "body": [
   [
    "p",
    "Meerut, a city in Uttar Pradesh, India, is known for its rich history and vibrant culture. It is also a food lover’s paradise, offering a wide array of culinary delights. Whether you’re a local or a visitor, Meerut has numerous restaurants that cater to every palate and budget. In this blog, we will guide you through some of the best restaurants in Meerut that offer mouthwatering dishes without breaking the bank."
   ],
   [
    "h",
    "The Yellow Chilli"
   ],
   [
    "p",
    "Celebrity chef Sanjeev Kapoor is the owner of the renowned restaurant chain The Yellow Chilli. An affordable fusion of Indian and international cuisines is available at this Meerut restaurant. They have a wide range of flavors on their menu, from mouthwatering kebabs to sumptuous biryanis, leaving you wanting more."
   ],
   [
    "h",
    "Sagar Ratna"
   ],
   [
    "p",
    "Direct your attention to Sagar Ratna if you’re in the mood for South Indian cuisine. Your taste buds will be pampered by the variety of dosas, idlis, and vadas served at this restaurant. It is a well-liked location for a quick and filling meal because of the simple yet cozy atmosphere and the affordable prices."
   ],
   [
    "h",
    "Melting Pot at Hotel Harmony Inn"
   ],
   [
    "p",
    "Melting Pot, a delightful restaurant serving a blend of Indian and continental cuisines, is situated inside Hotel Harmony Inn. This cozy restaurant is renowned for its welcoming ambiance and diverse menu. Melting Pot offers impeccable Indian cuisine and a satisfying dining experience without burning a hole in your wallet, such as Dal Makhani, Panner Butter Masala, Lababdar Paneer, Butter Chicken, flavorful curries, and delectable desserts, etc"
   ],
   [
    "h",
    "Barbeque Nation"
   ],
   [
    "p",
    "Visit Barbeque Nation for an unforgettable dining experience. This eatery, which is well-known for its live grills and unlimited buffet, serves a variety of grilled meats, kebabs, and vegetarian treats. You can grill food at the table thanks to the interactive dining concept, which adds fun to your meal. For foodies in Meerut, Barbeque Nation is a must-visit restaurant because of its reasonable prices and extensive menu."
   ],
   [
    "h",
    "Indiana Restaurant"
   ],
   [
    "p",
    "Indiana Restaurant is the place to go if you’re looking for a multi-cuisine restaurant that serves a wide range of dishes. Their menu offers something for everyone, from traditional Indian dishes to delicious Chinese and continental fare. It’s a great option for a cheap feast because the prices are fair and the portions are large."
   ],
   [
    "p",
    "Meerut, with its diverse culinary scene, offers a plethora of dining options that won’t burn a hole in your pocket. From celebrity chef restaurants to local joints, the city caters to various tastes and budgets. So, the next time you’re in Meerut and looking for a satisfying meal without breaking the bank, head to one of these budget-friendly restaurants, including Melting Pot at Hotel Harmony Inn. Get ready to indulge in delicious flavors and make lasting memories of your culinary adventures in this vibrant city."
   ]
  ]
 },
 {
  "slug": "royal-wedding-at-hotel-harmony-inn",
  "image": "banquet",
  "category": "Weddings",
  "title": "A Majestic Affair: Planning a Royal Wedding at Hotel Harmony Inn",
  "excerpt": "Planning a royal wedding at Hotel Harmony Inn in Meerut is like stepping into a fairytale. The hotel is absolutely stunning and offers everything you need for a majestic…",
  "body": [
   [
    "p",
    "Planning a royal wedding at Hotel Harmony Inn in Meerut is like stepping into a fairytale. The hotel is absolutely stunning and offers everything you need for a majestic celebration of love. From its elegant ballrooms with sparkling chandeliers to its exquisite interiors, every detail is carefully crafted to create an atmosphere of opulence and grandeur. The Royal Casa Banquet Hall, located on Level 6 of Hotel Harmony Inn, is an exquisite addition to the venue’s offerings. Situated at a height of 45 meters, it provides guests with unsurpassed grandeur, comfort, and elegance. The beautifully landscaped dining area perfectly complements the banquet hall, creating a seamless and awe-inspiring experience."
   ],
   [
    "p",
    "With over a decade of expertise in planning and organizing large-scale events, the Royal Casa Banquet Hall is renowned for its attention to detail and flawless execution. It was conceptualized to match the lavishness and splendor of Indian weddings, as well as to facilitate corporate networking endeavors."
   ],
   [
    "h",
    "The Venue"
   ],
   [
    "p",
    "The dedicated event management team at Hotel Harmony Inn works closely with couples to bring their wedding dreams to life. They pay attention to every little detail, ensuring that the wedding is exactly as the couple envisions it. The team takes pride in providing personalized service, luxurious amenities, and an unforgettable experience for the couple and their guests."
   ],
   [
    "h",
    "Regal Decor"
   ],
   [
    "p",
    "The venue itself offers a variety of beautiful indoor spaces where the wedding can take place. The ballrooms are breathtaking, adorned with crystal chandeliers and exquisite decorations. The hotel’s attention to detail shines through in every aspect of the decor, creating a regal ambiance that will leave everyone in awe."
   ],
   [
    "h",
    "Culinary Delights"
   ],
   [
    "p",
    "When it comes to food, the culinary staff at Hotel Harmony Inn is exceptional. They create a menu fit for royalty, with a wide selection of gourmet dishes and elegant beverages. From mouthwatering appetizers to delectable desserts, every item is prepared with precision and presented with elegance. Guests can expect a culinary experience that will delight their taste buds and leave a lasting impression."
   ],
   [
    "h",
    "Luxurious Accommodations"
   ],
   [
    "p",
    "For the wedding party and guests, Hotel Harmony Inn offers luxurious accommodations. The rooms and suites are beautifully appointed, providing a haven of comfort and indulgence. The personalized service ensures that every guest feels special and well taken care of throughout their stay."
   ],
   [
    "h",
    "Flawless Coordination"
   ],
   [
    "p",
    "Planning a royal wedding can be overwhelming, but the experienced event management staff at Hotel Harmony Inn is there to help. They take care of all the details, from coordinating with vendors to creating a comprehensive timeline. Their expertise guarantees a smooth and stress-free planning process, allowing the couple to fully enjoy their special day."
   ],
   [
    "p",
    "A royal wedding at Hotel Harmony Inn is a truly magical experience. Every element, from the enchanting settings to the exquisite decor, the delightful cuisine to the luxurious accommodations, is designed to create an atmosphere of elegance and romance. Let the staff at Hotel Harmony Inn work their magic as you embark on a journey to create unforgettable memories that will last a lifetime."
   ]
  ]
 },
 {
  "slug": "best-cocktail-bars-in-meerut",
  "image": "bar",
  "category": "Barrel",
  "title": "Best Cocktail Bars in Meerut",
  "excerpt": "Meerut, a city with a rich history and a vibrant culture, is well-known not only for its historical significance but also for its growing nightlife scene. Meerut has a delightful…",
  "body": [
   [
    "p",
    "Meerut, a city with a rich history and a vibrant culture, is well-known not only for its historical significance but also for its growing nightlife scene. Meerut has a delightful array of cocktail bars that cater to all tastes and preferences for those who appreciate a well-crafted cocktail and a lively ambience. In this blog, we’ll look at some of Meerut’s best cocktail bars, where you can relax, socialise, and savour some exceptional concoctions."
   ],
   [
    "p",
    "1. Romeo Lane, Meerut"
   ],
   [
    "p",
    "Romeo Lane is a captivating cocktail bar located in a cosy corner of Meerut that charms visitors with its mix of old-world charm and modern vibes. The beautiful lighting, brick walls, and comfortable seats transport guests back in time. The mixologists at Romeo Lane are true artists, creating one-of-a-kind cocktails that excite the senses. They make special drinks as well as classic favourites with care and creativity. For those who enjoy wine and spirits, the bar also has a large selection. Whether you order a classic Martini or a unique cocktail, your experience at Romeo Lane will undoubtedly be memorable."
   ],
   [
    "p",
    "2\\. Barrel-The Bar, Hotel Harmony Inn"
   ],
   [
    "p",
    "Barrel-The Bar is a Best Cocktail Bars in Meerut fancy spot inside Hotel Harmony Inn, known for its classy and elegant atmosphere. This upscale cocktail bar is famous for its top-notch selection of expensive spirits and excellent service. They have a wide variety of aged whiskies, fine wines, and imported liquors that will impress connoisseurs. The place feels sophisticated and welcoming, making it perfect for business meetings, parties, or simply hanging out with friends. The bartenders are very talented and can create custom cocktails to suit your taste, giving each guest a special experience. Whether you’re celebrating something important or just relaxing after a busy day, Barrel-The Bar is a special place to enjoy the finer things in life."
   ],
   [
    "p",
    "3\\. The Long Island (Pub & Bar)"
   ],
   [
    "p",
    "As one of the liveliest spots in Meerut’s nightlife scene, The Long Island Pub & Bar is where the party never stops. This energetic establishment offers a vibrant and electric atmosphere that appeals to the city’s young and spirited crowd. The bar features both indoor and outdoor seating, with live music performances adding to the excitement. The Long Island’s claim to fame is its extensive selection of cocktails, particularly its namesake concoction – the Long Island Iced Tea. Alongside this classic favourite, the bar serves a wide range of creative cocktails, mocktails, and shooters that cater to diverse tastes. With its pulsating energy, eclectic crowd, and lively ambience, The Long Island Pub & Bar promises an unforgettable night out in Meerut."
   ],
   [
    "p",
    "4\\. The Bourbon"
   ],
   [
    "p",
    "For those seeking a cosy and welcoming ambience, The Bourbon is a hidden gem in Meerut’s cocktail bar scene. Tucked away in a quiet corner, this unassuming yet delightful bar is perfect for intimate gatherings and relaxed conversations. The interiors are tastefully designed, featuring wooden accents and warm lighting that create a soothing and inviting environment."
   ],
   [
    "p",
    "The Bourbon’s cocktail menu boasts a fusion of classic and contemporary flavours, showcasing the bartenders’ expertise in mixology. The bar also offers a selection of craft beers and premium spirits, appealing to a diverse clientele. With its laid-back atmosphere and friendly staff, The Bourbon is an ideal spot to unwind and enjoy some well-crafted drinks in the company of good friends."
   ],
   [
    "p",
    "In conclusion, Meerut’s cocktail bar scene offers something for everyone, from romantic hideaways to vibrant party spots. Whether you’re a cocktail enthusiast or simply seeking a place to socialize, these establishments – Romeo Lane, Barrel-The Bar, The Long Island (Pub & Bar), and The Bourbon – promise a delightful and memorable experience for all. So, the next time you’re in Meerut, be sure to explore these top-notch cocktail bars and raise a toast to the city’s growing nightlife culture."
   ]
  ]
 },
 {
  "slug": "business-dinner-in-meerut",
  "image": "dining2",
  "category": "Dining",
  "title": "The Best Choice for a Business Dinner in Meerut",
  "excerpt": "In the heart of Meerut’s bustling cityscape, a culinary haven awaits those seeking the perfect spot to host a memorable business dinner. Say hello to Hotel Harmony Inn, where…",
  "body": [
   [
    "p",
    "In the heart of Meerut’s bustling cityscape, a culinary haven awaits those seeking the perfect spot to host a memorable business dinner. Say hello to Hotel Harmony Inn, where sophistication intertwines seamlessly with mouthwatering cuisine and impeccable service, creating an experience that’s tailor-made for a successful business gathering."
   ],
   [
    "p",
    "The Allure of Elegance"
   ],
   [
    "p",
    "Stepping into Hotel Harmony Inn, you’re instantly enveloped in an atmosphere that marries classic charm with contemporary allure. The interior design is a symphony of refined aesthetics, setting the stage for engaging conversations and productive networking. Whether you’re forging partnerships, hashing out strategies, or simply nurturing professional ties, the ambiance at Hotel Harmony Inn whispers that you’re in for an evening of fruitful interactions."
   ],
   [
    "p",
    "Culinary Artistry Unleashed"
   ],
   [
    "p",
    "Now, let’s talk about the heart of any remarkable business dinner: the food! At Hotel Harmony Inn, the culinary journey is nothing short of a masterpiece, crafted by seasoned culinary artisans. From mouthwatering Indian classics that hit all the right notes of authenticity, to global favorites that spark curiosity, the menu is a canvas painted with flavors that cater to diverse tastes. The use of locally sourced, fresh ingredients ensures that every bite is a celebration of taste and quality."
   ],
   [
    "p",
    "A Touch of Personal Magic"
   ],
   [
    "p",
    "Hotel Harmony Inn recognizes that a business dinner is more than just a meal – it’s an experience. The discreet and attentive staff are your partners in creating that experience. Every need is met with finesse, ensuring that your guests feel pampered and valued. The events team at the hotel takes personalization to a whole new level, working closely with you to fine-tune every detail, from table settings that exude elegance to a menu that mirrors the essence of the occasion."
   ],
   [
    "p",
    "Intimate Spaces for Discourse"
   ],
   [
    "p",
    "Privacy is often the cornerstone of a successful business dinner. Here’s where Hotel Harmony Inn shines brightly with its range of intimate private dining spaces. These thoughtfully designed havens provide the ideal backdrop for focused discussions, confidential exchanges, and brainstorming sessions. Whether you’re hosting a small team or a larger group, these exclusive settings ensure that your conversations flow seamlessly and your objectives are met."
   ],
   [
    "p",
    "When you’re looking for a place to have a business dinner in Meerut, think about Hotel Harmony Inn. With its nice atmosphere, tasty food, helpful staff, private rooms, and good tech, it’s a top choice. Hotel Harmony makes sure your business dinner goes well, so you can focus on your work and enjoy the evening too."
   ]
  ]
 }
];

export const postImage = (p: Post) => img[p.image];
