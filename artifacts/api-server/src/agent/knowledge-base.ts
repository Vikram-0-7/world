/**
 * Knowledge Base — rich per-country knowledge chunks for RAG retrieval.
 * Each chunk has a topic label, the country code it belongs to, and text content.
 * The retriever scores chunks against the user query by keyword overlap.
 */

export interface KnowledgeChunk {
  id: string;
  countryCode: string;
  topic: string;
  tags: string[];
  content: string;
}

const chunks: KnowledgeChunk[] = [
  // ─── JAPAN ──────────────────────────────────────────────────────────────
  {
    id: "jp-culture",
    countryCode: "JP",
    topic: "culture",
    tags: ["culture", "respect", "harmony", "society", "wa", "group"],
    content:
      "Japanese society is built around the concept of 'wa' (harmony). Conformity, group cohesion, and not standing out are highly valued. Public behavior is quiet and reserved — speaking loudly on trains or phones is considered rude. The concept of 'honne' (true feelings) vs 'tatemae' (public face) is central to social interactions. Bowing is the standard greeting, with depth indicating respect level.",
  },
  {
    id: "jp-food",
    countryCode: "JP",
    topic: "food",
    tags: ["food", "sushi", "ramen", "tempura", "sake", "izakaya", "bento", "matcha", "wagyu"],
    content:
      "Japanese cuisine centers on umami and freshness. Sushi and sashimi require the freshest ingredients and years of training to master. Ramen has regional variations — Sapporo's miso ramen, Tokyo's shoyu, Fukuoka's tonkotsu. Izakayas are informal pubs where salarymen decompress with yakitori and beer. Convenience store food (konbini) — onigiri, egg salad sandwiches — is genuinely excellent. Wagyu beef is intensely marbled and prized globally.",
  },
  {
    id: "jp-work",
    countryCode: "JP",
    topic: "work",
    tags: ["work", "salary", "company", "karoshi", "overtime", "business", "career"],
    content:
      "Japanese work culture is famously demanding. 'Karoshi' (death from overwork) is a documented social problem. Company loyalty is highly valued — lifetime employment at major companies was traditional, though changing. After-work drinking (nomikai) with colleagues is quasi-mandatory. Business card exchange (meishi koukan) is a ritual with specific etiquette. Women face significant workplace challenges despite recent reforms.",
  },
  {
    id: "jp-festivals",
    countryCode: "JP",
    topic: "festivals",
    tags: ["festival", "hanami", "obon", "matsuri", "new year", "sakura", "fireworks", "tanabata"],
    content:
      "Hanami (cherry blossom viewing) is a beloved spring ritual where families and friends gather under sakura trees for picnics. Obon in August honors ancestors' spirits with Bon Odori dances. New Year (Shogatsu) is the most important holiday — families visit temples for hatsumode. Summer matsuri festivals feature portable shrines (mikoshi), taiko drums, and yukata-clad crowds. Tanabata celebrates the celestial meeting of Orihime and Hikoboshi.",
  },
  {
    id: "jp-daily",
    countryCode: "JP",
    topic: "daily life",
    tags: ["daily", "train", "commute", "apartment", "shopping", "convenience", "vending", "tokyo"],
    content:
      "Tokyo is one of the world's most efficient cities — trains run within seconds of schedule. Vending machines dispense everything from hot ramen to beer. Apartments are tiny but immaculately organized. Shopping districts like Shibuya and Shinjuku are overwhelmingly vast. Most people live in small but well-organized spaces; cleanliness is paramount. Many Japanese take off shoes when entering homes and many establishments.",
  },

  // ─── UNITED STATES ──────────────────────────────────────────────────────
  {
    id: "us-culture",
    countryCode: "US",
    topic: "culture",
    tags: ["culture", "freedom", "individualism", "diversity", "american dream", "optimism", "patriotism"],
    content:
      "American culture is defined by individualism, optimism, and the idea that hard work can achieve anything ('American Dream'). The country is intensely diverse with regional identities that differ dramatically — the Deep South, New England, California, and Texas feel like different countries. Small talk with strangers is normal and expected. Tipping is a core social obligation, not optional. Sports — NFL, NBA, MLB — are central to community identity.",
  },
  {
    id: "us-food",
    countryCode: "US",
    topic: "food",
    tags: ["food", "bbq", "burger", "pizza", "thanksgiving", "fast food", "brunch", "biscuits", "soul food"],
    content:
      "American food culture is enormous in scope. Regional BBQ styles are fiercely debated — Texas brisket vs. Carolina pulled pork. NYC pizza slices, Chicago deep dish, New Haven apizza are all distinct. Thanksgiving dinner is a national ritual with turkey, stuffing, cranberry sauce, pumpkin pie. Brunch culture dominates weekend mornings in cities. Southern food (fried chicken, biscuits, collard greens, gumbo) is deeply rooted. Portion sizes are large.",
  },
  {
    id: "us-politics",
    countryCode: "US",
    topic: "politics",
    tags: ["politics", "democrat", "republican", "constitution", "rights", "gun", "election", "congress"],
    content:
      "American politics are deeply polarized between two major parties. The Constitution and Bill of Rights are treated with near-sacred reverence. Gun rights are intensely contested — rural and urban perspectives differ sharply. Healthcare, immigration, and climate are persistent fault lines. Local identity (city vs. suburb vs. rural) strongly predicts political views. Presidential elections attract massive global attention.",
  },
  {
    id: "us-work",
    countryCode: "US",
    topic: "work",
    tags: ["work", "startup", "silicon valley", "hustle", "vacation", "corporate", "networking"],
    content:
      "American work culture values ambition and hustle. 'What do you do?' is often the first question at social events. Americans take significantly less vacation than most developed countries. Silicon Valley startup culture glorifies working long hours and disruption. Networking is an explicit skill — LinkedIn culture, business cards, elevator pitches. Healthcare being employer-tied creates unique job loyalty dynamics.",
  },

  // ─── INDIA ──────────────────────────────────────────────────────────────
  {
    id: "in-culture",
    countryCode: "IN",
    topic: "culture",
    tags: ["culture", "family", "respect", "elders", "caste", "religion", "diversity", "jugaad"],
    content:
      "India is the world's most diverse country with 1.4 billion people, 22 official languages, hundreds of dialects, and every major world religion represented. Family is the central unit of society — joint family living is common, arranged marriages still prevalent. Respect for elders is fundamental. 'Jugaad' — the art of creative improvisation — defines the Indian problem-solving spirit. Religious tolerance coexists with communal tensions.",
  },
  {
    id: "in-food",
    countryCode: "IN",
    topic: "food",
    tags: ["food", "curry", "biryani", "dosa", "chai", "spices", "street food", "thali", "paneer", "dal"],
    content:
      "Indian cuisine is one of the world's most complex and varied. Each state has entirely different food traditions — Punjabi butter chicken, Hyderabadi biryani, Kerala fish curry, Tamil Nadu dosa, Rajasthani dal baati. Spices are used medicinally as much as for flavor. Chai is more than a drink — it's a social ritual brewed with milk, ginger, cardamom. Street food like pani puri, vada pav, and chaat is iconic. Most Hindu households avoid beef.",
  },
  {
    id: "in-festivals",
    countryCode: "IN",
    topic: "festivals",
    tags: ["festival", "diwali", "holi", "eid", "christmas", "navratri", "durga puja", "onam", "pongal"],
    content:
      "India celebrates festivals from every religion with equal enthusiasm. Diwali (Festival of Lights) involves fireworks, diyas, mithai sweets, and family gatherings. Holi is the joyful festival of colors where strangers drench each other in colored powder and water. Navratri features nine nights of garba and dandiya dance. Eid ul-Fitr is celebrated with feasting and charity. Durga Puja transforms Kolkata into an outdoor art festival.",
  },
  {
    id: "in-tech",
    countryCode: "IN",
    topic: "technology",
    tags: ["tech", "it", "bangalore", "startup", "software", "engineer", "iit", "isro", "innovation"],
    content:
      "India is a global tech powerhouse — Bangalore (Bengaluru) is nicknamed the 'Silicon Valley of India.' Indian engineers lead major global tech companies. IITs are among the world's most competitive universities. ISRO successfully reached Mars on its first attempt for a fraction of NASA's cost. India's UPI payment system processes billions of transactions and is being adopted globally. The startup ecosystem is booming with hundreds of unicorns.",
  },

  // ─── BRAZIL ─────────────────────────────────────────────────────────────
  {
    id: "br-culture",
    countryCode: "BR",
    topic: "culture",
    tags: ["culture", "warmth", "saudade", "community", "family", "joy", "spontaneity"],
    content:
      "Brazilians are known globally for warmth, joy, and spontaneity. Physical affection — hugs, cheek kisses — is standard greeting. Time is flexible; arriving exactly on time to a party means you're early. 'Saudade' — a longing, nostalgic ache for something loved — has no direct English equivalent. Brazilians are fiercely proud of their country's beauty, people, and culture despite challenges.",
  },
  {
    id: "br-football",
    countryCode: "BR",
    topic: "football",
    tags: ["football", "soccer", "futebol", "world cup", "pele", "neymar", "flamengo", "seleção"],
    content:
      "Football (futebol) is Brazil's religion. The 'Seleção' (national team) has won five World Cups — more than any other nation. Pelé is considered the greatest player of all time by many Brazilians. Flamengo vs. Fluminense (Fla-Flu) is Rio's historic derby. Street futebol (pelada) is played everywhere — beaches, alleys, favelas. The 1970 Brazil team is considered the greatest sports team ever assembled.",
  },
  {
    id: "br-food",
    countryCode: "BR",
    topic: "food",
    tags: ["food", "churrasco", "feijoada", "pao de queijo", "acai", "caipirinha", "rice beans", "brigadeiro"],
    content:
      "Churrasco (Brazilian BBQ) is a national institution — meat on skewers slow-cooked over charcoal. Feijoada, a black bean and pork stew, is the unofficial national dish traditionally eaten on Wednesdays and Saturdays. Pão de queijo (cheese bread) is irresistible. Açaí from the Amazon is eaten as a thick bowl with granola and fruit. Brigadeiro (chocolate truffles) is at every birthday party. Caipirinha with cachaça is the cocktail of choice.",
  },
  {
    id: "br-carnival",
    countryCode: "BR",
    topic: "festivals",
    tags: ["carnival", "samba", "rio", "festival", "dance", "music", "parade"],
    content:
      "Rio Carnival is the world's largest party — five days before Lent with samba school parades at the Sambadrome, street parties (blocos), and millions of revelers. Each samba school spends an entire year preparing their costumes and parade. Salvador's Carnival is considered by many to be even more authentic — massive axé music trucks (trios elétricos) with crowds dancing in the streets for days.",
  },

  // ─── FRANCE ─────────────────────────────────────────────────────────────
  {
    id: "fr-culture",
    countryCode: "FR",
    topic: "culture",
    tags: ["culture", "philosophy", "art", "fashion", "pride", "laïcité", "café", "joie de vivre"],
    content:
      "France has one of the world's strongest cultural identities. Laïcité (strict secularism) is a constitutional principle. Café culture is sacred — sitting at a terrace for hours with an espresso is not lazy, it's civilized. Intellectual debate and philosophical argument are entertainment. Fashion is taken seriously as cultural expression, not vanity. The French state actively protects the French language from English encroachment.",
  },
  {
    id: "fr-food",
    countryCode: "FR",
    topic: "food",
    tags: ["food", "wine", "cheese", "baguette", "croissant", "foie gras", "cuisine", "michelin", "bistro"],
    content:
      "French cuisine is a UNESCO Intangible Cultural Heritage. France has more Michelin stars than any other country. Wine is served at most meals — the regional pairing traditions are encyclopedic. Cheese culture: France produces over 1,200 varieties. The baguette has protected status. Meals are multi-course social events, not fuel. Bistros serve unpretentious classics — steak frites, croque-monsieur, onion soup. Foie gras is controversial outside France but deeply traditional.",
  },
  {
    id: "fr-history",
    countryCode: "FR",
    topic: "history",
    tags: ["history", "revolution", "napoleon", "enlightenment", "liberty", "republic", "empire"],
    content:
      "France shaped the modern world through the French Revolution (1789), which gave us 'liberté, égalité, fraternité' and toppled monarchies across Europe. Napoleon Bonaparte unified French law through the Napoleonic Code, still the basis for legal systems worldwide. The Enlightenment — Voltaire, Rousseau, Descartes — was born in France. France was a colonial empire; this complex legacy shapes current immigration debates.",
  },

  // ─── GERMANY ────────────────────────────────────────────────────────────
  {
    id: "de-culture",
    countryCode: "DE",
    topic: "culture",
    tags: ["culture", "efficiency", "punctuality", "rules", "order", "directness", "engineering"],
    content:
      "Germans value punctuality, precision, and following rules. Being late is disrespectful. Direct communication is prized — saying exactly what you mean, not beating around the bush. Ordnung (order) is a cultural value. Environmental consciousness is extremely strong — recycling systems are meticulous, renewable energy investment is massive. Sundays are genuinely quiet — shops are closed, most people rest.",
  },
  {
    id: "de-beer",
    countryCode: "DE",
    topic: "beer",
    tags: ["beer", "oktoberfest", "brewery", "bier", "weissbier", "pils", "munich", "bavaria"],
    content:
      "Germany has over 1,300 breweries and a beer purity law (Reinheitsgebot) dating to 1516. Oktoberfest in Munich attracts 7 million visitors annually for Masskrüge (1-liter steins), lederhosen, and oompah bands. Regional beer variations: Bavarian Hefeweizen, Cologne's Kölsch (served in tiny 0.2L glasses), Berlin's Berliner Weisse. Beer gardens are beloved summer institutions.",
  },
  {
    id: "de-industry",
    countryCode: "DE",
    topic: "industry",
    tags: ["engineering", "car", "mercedes", "bmw", "volkswagen", "industry", "manufacturing", "mittelstand"],
    content:
      "Germany is Europe's largest economy, built on engineering excellence. Mercedes-Benz, BMW, Volkswagen, Audi, Porsche are national prides. The Mittelstand — tens of thousands of family-owned mid-size specialist companies — is the backbone of the economy. Germany is the world's third-largest exporter. 'Made in Germany' is a globally recognized quality mark. The dual apprenticeship system (Berufsausbildung) is widely admired worldwide.",
  },

  // ─── CHINA ──────────────────────────────────────────────────────────────
  {
    id: "cn-culture",
    countryCode: "CN",
    topic: "culture",
    tags: ["culture", "confucius", "face", "mianzi", "harmony", "collective", "respect", "hierarchy"],
    content:
      "Chinese culture is shaped by 5,000 years of continuous civilization. Confucian values — hierarchy, filial piety, respect for elders, collective good — remain central. 'Mianzi' (face/reputation) is crucial in social and business interactions; losing face or causing someone to lose face is serious. The concept of 'guanxi' (relationships/networks) determines how business gets done. Long-term thinking is valued over short-term gains.",
  },
  {
    id: "cn-food",
    countryCode: "CN",
    topic: "food",
    tags: ["food", "dim sum", "peking duck", "hot pot", "noodles", "dumplings", "baijiu", "tea"],
    content:
      "Chinese cuisine is eight major regional traditions: Sichuan (numbing spice), Cantonese (dim sum, fresh seafood), Beijing (Peking duck), Shanghainese (red-braised pork), Hunanese (spicy-sour), and more. Hot pot is a social eating ritual — communal broth with dipping ingredients. Dumplings (jiaozi) are made together as a family during New Year. Baijiu is the world's most consumed spirit. Tea ceremony culture is ancient and elaborate.",
  },
  {
    id: "cn-new-year",
    countryCode: "CN",
    topic: "festivals",
    tags: ["festival", "new year", "spring festival", "red envelope", "lantern", "dragon", "fireworks"],
    content:
      "Chinese New Year (Spring Festival) is the world's largest annual human migration — hundreds of millions travel home. Red envelopes (hongbao) contain money given to children and younger relatives. Dragon and lion dances ward off evil spirits. Fireworks were invented in China and New Year celebrations are the loudest. Lantern Festival marks the end of celebrations. Each year is named for an animal in the 12-year zodiac cycle.",
  },

  // ─── MEXICO ─────────────────────────────────────────────────────────────
  {
    id: "mx-culture",
    countryCode: "MX",
    topic: "culture",
    tags: ["culture", "family", "fiesta", "tradition", "aztec", "maya", "mestizo", "community"],
    content:
      "Mexican culture blends indigenous (Aztec, Maya) traditions with Spanish colonial heritage. Family (familia) is the cornerstone of society — extended family networks are tight. 'Fiesta' culture means Mexicans celebrate everything enthusiastically. Machismo and its counter-movement feminismo are powerful social forces. Respect for elders ('ya viene el señor/la señora') is fundamental. The Virgin of Guadalupe is both religious and national symbol.",
  },
  {
    id: "mx-food",
    countryCode: "MX",
    topic: "food",
    tags: ["food", "taco", "tamale", "mole", "guacamole", "enchilada", "chili", "mezcal", "tequila"],
    content:
      "Mexican cuisine is a UNESCO Intangible Cultural Heritage. Tacos al pastor (marinated pork, pineapple) are the undisputed king of street food. Mole negro is a sauce of 30+ ingredients including chocolate and chili — making it takes days. Tamales are labor-intensive family affairs made for Christmas. Guacamole made tableside in a molcajete is different from the store version. Mezcal has smokier complexity than tequila; both are agave spirits with deep tradition.",
  },
  {
    id: "mx-dia-muertos",
    countryCode: "MX",
    topic: "day of the dead",
    tags: ["day of dead", "dia de muertos", "ancestor", "ofrenda", "marigold", "skull", "cemetery"],
    content:
      "Día de los Muertos (Nov 1-2) is not morbid — it's a joyful reunion with deceased loved ones. Families build ofrendas (altars) with photos, food, and belongings of the departed. Marigold petals create a path for spirits to follow home. Painted skull (calavera) imagery is everywhere. In Oaxaca and Michoacán, families spend the night in cemeteries, eating, drinking, and celebrating with their ancestors.",
  },

  // ─── AUSTRALIA ──────────────────────────────────────────────────────────
  {
    id: "au-culture",
    countryCode: "AU",
    topic: "culture",
    tags: ["culture", "tall poppy", "mateship", "outback", "beach", "egalitarian", "sport", "bbq"],
    content:
      "Australians value egalitarianism fiercely — 'tall poppy syndrome' means boasting or putting yourself above others is socially penalized. 'Mateship' (solidarity between friends and strangers) is a foundational value. Dry, self-deprecating humor is universal. Outdoor lifestyle: beach culture, cricket, AFL, BBQ (barbie) are central. 'She'll be right' attitude — a pragmatic optimism that things will work out.",
  },
  {
    id: "au-wildlife",
    countryCode: "AU",
    topic: "wildlife",
    tags: ["wildlife", "kangaroo", "koala", "crocodile", "spider", "snake", "outback", "reef"],
    content:
      "Australia has the world's most unique wildlife — 80% of its species are found nowhere else. Kangaroos outnumber humans 2-to-1. Koalas sleep 20+ hours a day on eucalyptus. The country also has most of the world's most venomous snakes and spiders. The Great Barrier Reef is the largest living structure on Earth. Crocodiles inhabit northern waterways — swimming in certain areas is genuinely dangerous.",
  },
  {
    id: "au-indigenous",
    countryCode: "AU",
    topic: "indigenous",
    tags: ["aboriginal", "indigenous", "dreamtime", "reconciliation", "culture", "land"],
    content:
      "Aboriginal Australians have the world's oldest continuous culture — 65,000+ years of connection to this land. The Dreamtime is not mythology but a living spiritual framework connecting people to land, animals, and ancestors. NAIDOC Week celebrates this culture. Australia Day (January 26) is contested — it marks the British arrival which devastated indigenous communities. 'Welcome to Country' ceremonies acknowledge the traditional custodians of land.",
  },

  // ─── SOUTH KOREA ────────────────────────────────────────────────────────
  {
    id: "kr-culture",
    countryCode: "KR",
    topic: "culture",
    tags: ["culture", "confucian", "hierarchy", "age", "respect", "ppali ppali", "nunchi"],
    content:
      "Korean society is strongly Confucian — age determines hierarchy, and different speech levels (formal, informal) exist for different relationships. 'Ppali ppali' (hurry hurry) culture means Koreans move fast and expect speed in everything — fastest internet, same-day delivery, quick responses. 'Nunchi' is the skill of reading a room and knowing what others need without being told. The concept of 'jeong' (deep emotional bond) defines long relationships.",
  },
  {
    id: "kr-kpop",
    countryCode: "KR",
    topic: "hallyu",
    tags: ["kpop", "bts", "blackpink", "drama", "kdrama", "hallyu", "wave", "entertainment"],
    content:
      "The Korean Wave (Hallyu) has transformed global culture. BTS became the world's most popular music group. K-dramas on Netflix are watched in every country. K-beauty (skincare) is a global industry. The Parasite Oscar win showed Korean cinema on the world stage. This cultural export is deliberate — Korea invested heavily in its creative industries since the 1990s Asian financial crisis.",
  },
  {
    id: "kr-food",
    countryCode: "KR",
    topic: "food",
    tags: ["food", "kimchi", "bibimbap", "korean bbq", "tteokbokki", "banchan", "soju", "ramyeon"],
    content:
      "Kimchi — fermented cabbage with chili, garlic, ginger — is eaten at virtually every meal and has over 200 varieties. Korean BBQ (KBBQ) is a communal cooking experience — marinated meat grilled at the table, wrapped in lettuce with sauces. Banchan (side dishes) come automatically and are refilled free. Tteokbokki (spicy rice cakes) is the ultimate street food. Soju (rice spirit, low alcohol) outsells any other spirit globally by volume.",
  },

  // ─── ITALY ──────────────────────────────────────────────────────────────
  {
    id: "it-culture",
    countryCode: "IT",
    topic: "culture",
    tags: ["culture", "family", "passion", "bella figura", "art", "fashion", "milan", "dolce vita"],
    content:
      "Italians live by 'bella figura' — making a good impression, appearing well-dressed, acting with dignity. Family is everything — Sunday lunch at the grandmother's house is sacred. Passion is expressed loudly and physically — hand gestures are a language. Regional identity is fierce: Milanese, Neapolitan, Sicilian, and Venetian identities are distinct cultures within Italy. 'La Dolce Vita' (the sweet life) — enjoying beauty, food, love, and leisure — is a genuine philosophy.",
  },
  {
    id: "it-food",
    countryCode: "IT",
    topic: "food",
    tags: ["food", "pasta", "pizza", "risotto", "espresso", "gelato", "wine", "prosciutto", "truffle"],
    content:
      "Italian food has strict regional rules — putting cream in carbonara, pineapple on pizza, or serving cappuccino after noon will horrify Italians. Each region has signature dishes: Neapolitan pizza, Bolognese ragu (with tagliatelle, not spaghetti), Venetian risotto, Sicilian arancini. Espresso is drunk standing at the bar. Gelato has less fat and air than ice cream — denser and more intensely flavored. Wine pairing is local: Chianti with Florentine steak, Barolo in Piedmont.",
  },

  // ─── RUSSIA ─────────────────────────────────────────────────────────────
  {
    id: "ru-culture",
    countryCode: "RU",
    topic: "culture",
    tags: ["culture", "literature", "soul", "resilience", "stoic", "hospitality", "chess", "winter"],
    content:
      "Russian culture is defined by literary and artistic greatness — Tolstoy, Dostoyevsky, Pushkin, Chekhov, Tchaikovsky, Shostakovich. The Russian soul ('dusha') concept suggests emotional depth, suffering, and spiritual complexity. Stoicism in the face of hardship is a cultural virtue — surviving brutal winters builds character. Guest hospitality is extreme — refusing food or drink is an insult. Chess is genuinely popular. Russians do not smile at strangers; it appears insincere.",
  },
  {
    id: "ru-food",
    countryCode: "RU",
    topic: "food",
    tags: ["food", "borscht", "pelmeni", "blini", "vodka", "kvass", "salo", "herring"],
    content:
      "Borscht (beet soup with sour cream) is the iconic dish — every family has a different recipe. Pelmeni (small dumplings with meat) are the ultimate comfort food, made in large batches and frozen. Blini (thin pancakes) served with sour cream, caviar, or jam. Vodka is drunk neat, in shots, with food. 'Zakuski' are the appetizer spread — herring, pickles, salads — meant to accompany drinking. Pickled and preserved foods are essential given the harsh winters.",
  },

  // ─── TURKEY ─────────────────────────────────────────────────────────────
  {
    id: "tr-culture",
    countryCode: "TR",
    topic: "culture",
    tags: ["culture", "hospitality", "tea", "ottoman", "east west", "bridge", "family", "coffee"],
    content:
      "Turkey sits literally between East and West — Istanbul straddles Europe and Asia. Turkish hospitality is legendary; refusing tea (çay) is almost impossible and rude. Turkish tea is drunk in tulip-shaped glasses, continuously refilled. Coffee culture is ancient — Turkish coffee is thick, unfiltered, grounds read for fortune telling. Family ties are extremely strong; extended family advice is expected in major decisions.",
  },
  {
    id: "tr-food",
    countryCode: "TR",
    topic: "food",
    tags: ["food", "kebab", "baklava", "meze", "bread", "tea", "börek", "lahmacun", "pide"],
    content:
      "Turkish bread (ekmek) comes fresh with every meal — never eaten day-old. Meze culture means sharing 10-20 small dishes before the main. Adana kebab, iskender kebab, şiş taouk each have distinct regional identities. Börek (layered pastry with cheese or meat) is eaten at breakfast or as a snack. Baklava from Gaziantep is protected by geographic indication — real baklava is layers of handmade phyllo with pistachios and clarified butter.",
  },

  // ─── EGYPT ──────────────────────────────────────────────────────────────
  {
    id: "eg-culture",
    countryCode: "EG",
    topic: "culture",
    tags: ["culture", "pharaoh", "history", "pyramid", "nile", "pride", "family", "religion"],
    content:
      "Egyptians carry a deep pride in 7,000 years of civilization — 'we were building pyramids when others were in caves' is a common expression. Family is paramount; multiple generations often live together or very close. Islam shapes daily life — prayer times, Ramadan fasting, religious greetings ('Inshallah', 'Alhamdulillah'). The Nile is not just geography; it's the source of all Egyptian civilization and identity.",
  },
  {
    id: "eg-food",
    countryCode: "EG",
    topic: "food",
    tags: ["food", "koshari", "ful medames", "falafel", "shawarma", "mahshi", "molokhia", "ta'amiya"],
    content:
      "Koshari — a Cairo street food of rice, lentils, pasta, fried onions, and tomato-vinegar sauce — is the national dish and Egypt's ultimate comfort food. Ful medames (stewed fava beans) is eaten for breakfast across all social classes. Egyptian falafel ('ta'amiya') uses fava beans instead of chickpeas, giving it a greener color. Molokhia is a green leaf soup, a delicacy traced back to pharaonic times. Aish baladi (flatbread) accompanies every meal.",
  },

  // ─── NIGERIA ────────────────────────────────────────────────────────────
  {
    id: "ng-culture",
    countryCode: "NG",
    topic: "culture",
    tags: ["culture", "hustle", "family", "respect", "entrepreneurship", "nollywood", "afrobeats"],
    content:
      "Nigerians are known for their hustle, ambition, and entrepreneurial spirit — 'suffering and smiling' is a cultural phrase describing resilience in adversity. Family and community networks are crucial support systems. Nollywood is the world's second most prolific film industry after Bollywood. Afrobeats has conquered global charts — Burna Boy, Wizkid, Davido are international stars. The '419' scam stereotype is deeply resented by Nigerians who see their country misrepresented.",
  },

  // ─── SOUTH AFRICA ───────────────────────────────────────────────────────
  {
    id: "za-culture",
    countryCode: "ZA",
    topic: "culture",
    tags: ["culture", "ubuntu", "rainbow nation", "apartheid", "nelson mandela", "diversity", "resilience"],
    content:
      "South Africa's 'Rainbow Nation' concept (coined by Archbishop Desmond Tutu) describes multicultural democracy after apartheid. Ubuntu philosophy — 'I am because we are' — defines community interdependence. Nelson Mandela remains the moral touchstone for reconciliation over revenge. The legacy of apartheid still shapes inequality, land ownership, and spatial geography. Braai culture (outdoor BBQ) transcends racial and cultural lines as a national bonding activity.",
  },

  // ─── NEW ZEALAND ────────────────────────────────────────────────────────
  {
    id: "nz-culture",
    countryCode: "NZ",
    topic: "culture",
    tags: ["culture", "maori", "haka", "rugby", "kiwi", "outdoors", "hobbit", "middle earth"],
    content:
      "New Zealand has a genuine bicultural identity between Maori and Pakeha (European). Te Reo Maori is an official language and increasingly mainstreamed — news, signage, and official documents include it. The Haka is performed at major events, funerals, and welcomes — it's a living expression of Maori spiritual presence, not a tourist attraction. Rugby All Blacks are the most successful sports team in history by win percentage. The Lord of the Rings filming transformed New Zealand into 'Middle-Earth' for global tourism.",
  },

  // ─── PORTUGAL ───────────────────────────────────────────────────────────
  {
    id: "pt-culture",
    countryCode: "PT",
    topic: "culture",
    tags: ["culture", "saudade", "fado", "seafaring", "discovery", "bacalhau", "nostalgia"],
    content:
      "Saudade — an untranslatable longing for something beautiful that's absent — defines Portuguese emotional identity. Fado (fate) music expresses this: typically performed in dimly lit casas de fado, it laments love, loss, and the sea. Portugal was the first great maritime empire — Vasco da Gama, Magellan's crew, the Treaty of Tordesillas that divided the world — this Age of Discovery pride never faded. Despite economic challenges, quality of life, food, and safety make Portugal one of Europe's most desirable places to live.",
  },

  // ─── SINGAPORE ──────────────────────────────────────────────────────────
  {
    id: "sg-culture",
    countryCode: "SG",
    topic: "culture",
    tags: ["culture", "kiasu", "efficiency", "hawker", "multicultural", "english", "singlish"],
    content:
      "Singapore's defining cultural characteristic is 'kiasu' — fear of missing out, driving competitive and efficient behavior. Singlish (Singaporean English) blends English, Malay, Hokkien, and Tamil — 'lah', 'lor', 'can' — into a unique lingua franca. The city-state runs with exceptional efficiency; corruption is almost nonexistent. Four official languages (English, Mandarin, Malay, Tamil) reflect genuine multiculturalism. Death penalty for drug trafficking is strictly enforced.",
  },
  {
    id: "sg-hawker",
    countryCode: "SG",
    topic: "food",
    tags: ["food", "hawker", "hainanese chicken rice", "laksa", "char kway teow", "satay", "chili crab"],
    content:
      "Singapore's hawker centre culture is UNESCO-listed. Hainanese chicken rice — poached chicken on rice cooked in chicken broth — is the unofficial national dish. Laksa is a spicy coconut curry noodle soup blending Malay and Chinese flavors. A plate at hawker centres costs $3-5 SGD. The Singapore government protects hawker culture by training new hawkers. Chili crab and black pepper crab are premium seafood splurges. Kaya toast with soft-boiled eggs and kopi (local coffee) is the quintessential breakfast.",
  },

  // ─── SWEDEN ─────────────────────────────────────────────────────────────
  {
    id: "se-culture",
    countryCode: "SE",
    topic: "culture",
    tags: ["culture", "lagom", "fika", "equality", "nature", "friluftsliv", "silent", "reserved"],
    content:
      "Swedish culture is defined by 'lagom' — 'not too much, not too little,' the Goldilocks principle applied to life. Fika is not just coffee break — it's a daily ritual of coffee, cinnamon buns, and social connection that's written into employment contracts. Swedes are reserved with strangers but deeply loyal friends. Friluftsliv (outdoor life) means nature is not a weekend hobby but a fundamental right and need. Sweden leads the world in work-life balance, parental leave, and gender equality.",
  },

  // ─── NETHERLANDS ────────────────────────────────────────────────────────
  {
    id: "nl-culture",
    countryCode: "NL",
    topic: "culture",
    tags: ["culture", "direct", "cycling", "tolerance", "liberal", "pragmatic", "dutch"],
    content:
      "The Dutch are famous for directness — saying exactly what they think, considered rude by some cultures, but simply efficient by Dutch standards. Cycling is not a lifestyle choice but the default mode of transport — Amsterdam has more bikes than people. Dutch pragmatism produced the first stock exchange, the first corporation (VOC), and the 'polder model' of consensus decision-making. Tolerance is a core value: Amsterdam legalized cannabis and sex work not out of permissiveness but pragmatic harm reduction.",
  },

  // ─── GREECE ─────────────────────────────────────────────────────────────
  {
    id: "gr-culture",
    countryCode: "GR",
    topic: "culture",
    tags: ["culture", "philosophy", "democracy", "mythology", "mediterranean", "filoxenia", "opa", "kefi"],
    content:
      "Greeks invented democracy, philosophy, the Olympic Games, and much of Western civilization's foundation. 'Filoxenia' (love of the stranger) means hospitality to guests is almost a religious obligation. 'Kefi' — a joyful spirit, the urge to dance and celebrate — emerges spontaneously at gatherings. Greeks are loud, affectionate, and argue enthusiastically. The Orthodox Church calendar structures social life. 'Opa!' is an expression of joy, not just something said when plates break.",
  },

  // ─── THAILAND ───────────────────────────────────────────────────────────
  {
    id: "th-culture",
    countryCode: "TH",
    topic: "culture",
    tags: ["culture", "smile", "mai pen rai", "buddha", "wai", "monarchy", "sanuk"],
    content:
      "Thailand is 'Land of Smiles' — Thais smile as social lubricant, not necessarily reflecting happiness. 'Mai pen rai' (never mind, it's okay) is a philosophical acceptance of imperfection. The wai (hands pressed together, slight bow) is the greeting, with depth indicating respect. Buddhism permeates daily life — monks are deeply respected, temples are everywhere, young men often serve as monks for a period. Criticizing the monarchy is a serious crime (lèse-majesté). 'Sanuk' — things should be fun — is a guiding value.",
  },
  {
    id: "th-food",
    countryCode: "TH",
    topic: "food",
    tags: ["food", "pad thai", "green curry", "tom yum", "mango sticky rice", "street food", "som tam"],
    content:
      "Thai cuisine balances five flavors: spicy, sour, sweet, salty, umami. Pad Thai (stir-fried rice noodles) became famous globally, but Thais consider it somewhat basic. Tom Yum (spicy-sour prawn soup) has a complex, layered flavor from lemongrass, galangal, kaffir lime. Green curry uses fresh herbs, coconut milk, and fish sauce. Mango sticky rice with coconut cream is the iconic dessert. Bangkok's street food is among the world's best and most accessible.",
  },

  // ─── INDONESIA ──────────────────────────────────────────────────────────
  {
    id: "id-culture",
    countryCode: "ID",
    topic: "culture",
    tags: ["culture", "pancasila", "diversity", "bali", "java", "batik", "gotong royong", "islands"],
    content:
      "Indonesia is the world's largest archipelago nation — 17,000+ islands, 700+ languages, 300+ ethnic groups united by Bahasa Indonesia and the state philosophy Pancasila. 'Gotong royong' (mutual cooperation) defines community life. Java is the cultural and economic center; Bali is the spiritual and tourist magnet. Batik (wax-resist fabric dyeing) is UNESCO-listed and worn at formal occasions. Religious diversity (Muslim majority, but also Christian, Hindu, Buddhist, Confucian regions) coexists.",
  },

  // ─── PHILIPPINES ────────────────────────────────────────────────────────
  {
    id: "ph-culture",
    countryCode: "PH",
    topic: "culture",
    tags: ["culture", "bayanihan", "family", "resilience", "fiesta", "hospitality", "hiya"],
    content:
      "Bayanihan — communal unity and cooperation, originally the practice of neighbors carrying a family's home to a new location together — defines Filipino community spirit. Family is the ultimate priority — OFWs (Overseas Filipino Workers) send remittances home, often sacrificing their own comfort. 'Hiya' (social shame) acts as a behavioral regulator. Fiestas for patron saints transform entire barangays (neighborhoods). Filipinos are generally ranked among the world's most resilient people — surviving typhoons, poverty, and corruption with a smile.",
  },

  // ─── VIETNAM ────────────────────────────────────────────────────────────
  {
    id: "vn-culture",
    countryCode: "VN",
    topic: "culture",
    tags: ["culture", "resilience", "family", "respect", "hardwork", "coffee", "motorbike", "ancestor"],
    content:
      "Vietnam's resilience is extraordinary — the country survived Chinese domination for 1,000 years, French colonialism, American war, and Khmer Rouge border conflict, yet maintains a strong cultural identity. Ancestor veneration shapes family life — altars with incense and offerings are in every home. Coffee culture is intense — Vietnamese egg coffee (cà phê trứng) and cà phê sữa đá are unique to the country. The noise of Hanoi's motorbike traffic is jarring; crossing the street requires walking steadily through the flow.",
  },

  // ─── KENYA ──────────────────────────────────────────────────────────────
  {
    id: "ke-culture",
    countryCode: "KE",
    topic: "culture",
    tags: ["culture", "safari", "tribe", "maasai", "entrepreneurship", "mobile money", "mpesa", "running"],
    content:
      "Kenya is Africa's innovation hub — M-Pesa (mobile money) was invented here and revolutionized financial inclusion globally. Nairobi's 'Silicon Savannah' startup scene is Africa's most vibrant. Kenya dominates long-distance running — Eliud Kipchoge ran the first sub-2-hour marathon. The Maasai remain one of the world's most recognizable cultures, maintaining pastoral traditions alongside modern Nairobi. Wildlife (lions, elephants, rhinos in the Maasai Mara) is both national pride and economic engine through safari tourism.",
  },

  // ─── MOROCCO ────────────────────────────────────────────────────────────
  {
    id: "ma-culture",
    countryCode: "MA",
    topic: "culture",
    tags: ["culture", "berber", "arabic", "hospitality", "medina", "souk", "tea", "poetry"],
    content:
      "Morocco is a crossroads of Berber, Arab, French, and sub-Saharan cultures. Hospitality is paramount — refusing mint tea (atay) is an insult; it's poured from a height to create froth and served three times. Medinas (old city quarters) are living medieval cities where artisans still practice 1,000-year-old crafts in the same souks. Bargaining in markets is expected and social — starting low, making tea, and finding a fair price is a dance, not a fight. Storytelling and oral poetry traditions run deep.",
  },
];

export function getChunksForCountry(countryCode: string): KnowledgeChunk[] {
  return chunks.filter((c) => c.countryCode === countryCode.toUpperCase());
}

export function getAllChunks(): KnowledgeChunk[] {
  return chunks;
}
