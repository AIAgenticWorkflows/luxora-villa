export type BlogPost = {
  slug: string;
  title: string;
  titleFr?: string;
  description: string;
  descriptionFr?: string;
  excerpt: string;
  excerptFr?: string;
  category: string;
  categoryFr?: string;
  readingMinutes: number;
  datePublished: string; // ISO
  dateUpdated: string; // ISO
  image: string;
  imageAlt: string;
  imageAltFr?: string;
  body: Array<
    | {
        type: "p";
        text: string;
        textFr?: string;
        /** Optional link to another page of the site, shown at the end of the paragraph. */
        link?: { to: string; label: string; labelFr: string };
      }
    | { type: "h2"; text: string; textFr?: string }
    | { type: "h3"; text: string; textFr?: string }
    | { type: "ul"; items: string[]; itemsFr?: string[] }
    | { type: "quote"; text: string; textFr?: string }
  >;
  /** Optional Q&A shown at the end of the article and published as FAQPage structured data. */
  faq?: Array<{ q: string; a: string; qFr?: string; aFr?: string }>;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "renting-a-villa-in-mauritius-guide",
    title: "Renting a Villa in Mauritius: What's Included, Costs and Tips",
    titleFr: "Louer une villa à l'Île Maurice : ce qui est inclus, prix et conseils",
    description:
      "Renting a villa in Mauritius? What is included, whether housekeeping and a cook come with it, what a two-week stay costs, and how to choose the right area.",
    descriptionFr:
      "Location de villa à l'Île Maurice : ce qui est inclus, ménage et cuisinier, budget pour deux semaines et choix de la région. Le guide local.",
    excerpt:
      "Renting a private villa in Mauritius offers the perfect blend of luxury, space, and home-like comfort. Here is everything you need to know before booking.",
    excerptFr:
      "Louer une villa privée à l'Île Maurice offre le parfait mélange de luxe, d'espace et de confort. Voici tout ce qu'il faut savoir avant de réserver.",
    category: "Travel planning",
    categoryFr: "Planification",
    readingMinutes: 8,
    datePublished: "2026-08-10",
    dateUpdated: "2026-10-14",
    faq: [
      {
        q: "Do Mauritius villa rentals include housekeeping and a cook?",
        a: "Not always. Large staffed villas include daily housekeeping and can offer a private chef at a higher price. Many villas, including Luxora Villa in Grand Baie, are self-catering, with no housekeeping during the stay and no cook, but a fully equipped kitchen and restaurants nearby.",
        qFr: "Les villas à l'Île Maurice incluent-elles le ménage et un cuisinier ?",
        aFr: "Pas toujours. Les grandes villas avec personnel incluent le ménage quotidien et peuvent proposer un chef privé, pour un prix plus élevé. Beaucoup de villas, dont Luxora Villa à Grand Baie, sont en gestion libre : pas de ménage pendant le séjour ni de cuisinier, mais une cuisine entièrement équipée et des restaurants à proximité.",
      },
      {
        q: "What is included when you rent a villa in Mauritius?",
        a: "A self-catering villa usually includes exclusive use of the house, garden and pool, bed linen and towels, a fully equipped kitchen, WiFi, air conditioning and parking. Check whether electricity, the tourist fee and airport transfers are included before you book.",
        qFr: "Qu'est-ce qui est inclus dans une location de villa à l'Île Maurice ?",
        aFr: "Une villa en gestion libre inclut généralement l'usage exclusif de la maison, du jardin et de la piscine, le linge de lit et les serviettes, une cuisine équipée, le WiFi, la climatisation et le parking. Vérifiez avant de réserver si l'électricité, la taxe touristique et le transfert aéroport sont compris.",
      },
      {
        q: "How much does it cost to rent a villa in Mauritius for two weeks?",
        a: "It depends on the season, the length of stay, the size of the villa and whether staff are included. Festive season and school holidays cost the most, and staffed villas cost more than self-catering ones. Send your dates to the owner for an exact quote; Luxora Villa replies on WhatsApp, usually within the hour.",
        qFr: "Combien coûte la location d'une villa à l'Île Maurice pour deux semaines ?",
        aFr: "Cela dépend de la saison, de la durée, de la taille de la villa et de la présence de personnel. Les fêtes et les vacances scolaires sont les périodes les plus chères, et une villa avec personnel coûte plus qu'une villa en gestion libre. Envoyez vos dates au propriétaire pour un devis exact ; Luxora Villa répond sur WhatsApp, généralement dans l'heure.",
      },
    ],
    image: "/lovable-uploads/villa-garden-balcony-hero.webp",
    imageAlt: "Luxora Villa is a luxury private pool villa in Grand Baie, Mauritius",
    imageAltFr: "Luxora Villa est une villa de luxe avec piscine privée à Grand Baie, Île Maurice",
    body: [
      {
        type: "p",
        text: "Mauritius is world-renowned for its pristine white-sand beaches, crystal-clear turquoise lagoons, and lush volcanic landscapes. While luxury resorts have traditionally dominated the island's tourism, renting a private villa in Mauritius has become the preferred choice for discerning travellers, multi-generational families, and groups of friends. A private holiday villa provides unparalleled freedom, complete privacy, cost-effective luxury, and a genuine home-away-from-home feeling.",
        textFr:
          "L'Île Maurice est mondialement connue pour ses plages de sable blanc immaculé, ses lagons turquoise cristallins et ses paysages volcaniques luxuriants. Alors que les complexes hôteliers de luxe ont traditionnellement dominé le tourisme de l'île, louer une villa privée à l'Île Maurice est devenu le choix privilégié des voyageurs exigeants, des familles multigénérationnelles et des groupes d'amis. Une villa de vacances privée offre une liberté inégalée, une intimité totale, un luxe abordable et une véritable sensation de chez-soi.",
      },
      {
        type: "h2",
        text: "Why Rent a Villa in Mauritius Over a Resort?",
        textFr: "Pourquoi louer une villa à l'Île Maurice plutôt qu'un hôtel ?",
      },
      {
        type: "p",
        text: "When you choose a premium private villa Mauritius experience, you gain exclusive access to facilities without sharing. There is no waking up early to reserve sun loungers by the pool, no crowded buffet lines, and no rigid schedules. You can enjoy your morning coffee by your private swimming pool in absolute peace.",
        textFr:
          "Lorsque vous choisissez une expérience de villa de luxe à l'Île Maurice, vous bénéficiez d'un accès exclusif à des installations sans les partager. Pas besoin de vous lever tôt pour réserver des transats au bord de la piscine, pas de files d'attente au buffet et pas d'horaires rigides. Vous pouvez savourer votre café matinal au bord de votre piscine privée en toute tranquillité.",
      },
      {
        type: "ul",
        items: [
          "Exclusive Use: The entire property, private pool, and outdoor areas are exclusively yours.",
          "More Space: Multiple bedrooms, fully-equipped kitchens, and separate living/dining spaces.",
          "Cost Efficiency: For families or small groups, renting a villa is significantly cheaper per person than booking multiple resort rooms.",
          "Authentic Island Living: Stay in residential coastal lanes, buy fresh local produce, and experience Mauritius like a local.",
        ],
        itemsFr: [
          "Usage exclusif : L'ensemble de la propriété, la piscine privée et les espaces extérieurs sont exclusivement à vous.",
          "Plus d'espace : Plusieurs chambres, cuisine entièrement équipée et salons/salles à manger séparés.",
          "Rapport qualité-prix : Pour les familles ou les groupes, louer une villa est nettement moins cher par personne que de réserver plusieurs chambres d'hôtel.",
          "Vie insulaire authentique : Séjournez dans des quartiers résidentiels côtiers, achetez des produits frais locaux et vivez l'Île Maurice comme un habitant.",
        ],
      },
      {
        type: "h2",
        text: "Choosing the Right Location: North, South, East or West?",
        textFr: "Choisir le bon emplacement : Nord, Sud, Est ou Ouest ?",
      },
      {
        type: "p",
        text: "The island's coastlines differ greatly. The East Coast is known for exclusive five-star enclaves but can get very windy during winter. The South is rugged, wild, and ideal for nature lovers. The West Coast, particularly Flic en Flac, is popular for beautiful sunsets and calm waters.",
        textFr:
          "Les côtes de l'île diffèrent grandement. La côte Est est connue pour ses adresses exclusives mais peut être très venteuse en hiver. Le Sud est sauvage, escarpé et idéal pour les amoureux de la nature. La côte Ouest, notamment Flic en Flac, est réputée pour ses magnifiques couchers de soleil et ses eaux calmes.",
      },
      {
        type: "p",
        text: "However, the North of Mauritius (Grand Baie, Pereybere, Trou aux Biches) is widely considered the ultimate destination. It boasts the island's best microclimate (warm and sheltered year-round), the highest concentration of top-rated sandy beaches, excellent supermarkets, diverse restaurants, and vibrant local life.",
        textFr:
          "Cependant, le Nord de l'Île Maurice (Grand Baie, Pereybère, Trou aux Biches) est largement considéré comme la destination idéale. Il bénéficie du meilleur microclimat de l'île (chaud et abrité toute l'année), de la plus forte concentration de plages de sable fin, d'excellents supermarchés, de restaurants variés et d'une vie locale animée.",
      },
      {
        type: "h2",
        text: "Key Amenities to Look For in a Mauritius Villa",
        textFr: "Les équipements indispensables dans une villa à l'Île Maurice",
      },
      {
        type: "p",
        text: "To ensure a seamless stay, ensure your chosen villa Mauritius rental includes these essential amenities:",
        textFr:
          "Pour garantir un séjour parfait, assurez-vous que votre location de villa à l'Île Maurice comprenne ces équipements essentiels :",
      },
      {
        type: "ul",
        items: [
          "A Pristine Private Pool & Jacuzzi: Crucial for cooling off during hot tropical afternoons.",
          "Air Conditioning: Essential in all bedrooms for a comfortable night's rest.",
          "Fully Equipped Kitchen: Enables you to cook fresh local seafood, tropical fruits, and save on dining out.",
          "High-Speed Wi-Fi: Perfect for remote work, streaming, and sharing your holiday moments.",
          "Secure Private Parking: Important if you plan to hire a car to explore the island.",
        ],
        itemsFr: [
          "Une piscine privée et un jacuzzi : Indispensables pour se rafraîchir pendant les après-midi tropicaux.",
          "Climatisation : Essentielle dans toutes les chambres pour un sommeil confortable.",
          "Cuisine entièrement équipée : Permet de cuisiner des fruits de mer locaux, des fruits tropicaux et d'économiser sur les restaurants.",
          "Wi-Fi haut débit : Parfait pour le télétravail, le streaming et le partage de vos photos de vacances.",
          "Parking privé sécurisé : Important si vous prévoyez de louer une voiture pour explorer l'île.",
        ],
      },
      {
        type: "h2",
        text: "What's Included When You Rent a Villa in Mauritius?",
        textFr: "Qu'est-ce qui est inclus dans une location de villa à l'Île Maurice ?",
      },
      {
        type: "p",
        text: "It depends on the villa, so always ask before you book. Most villas on the island fall into two groups. Self-catering villas give you the whole house and you look after yourselves, like a home of your own. Staffed villas come with a housekeeper and sometimes a cook, and the price reflects that.",
        textFr:
          "Cela dépend de la villa, alors posez toujours la question avant de réserver. La plupart des villas de l'île se rangent en deux catégories. Les villas en gestion libre vous laissent toute la maison et vous vous organisez comme chez vous. Les villas avec personnel incluent une femme de ménage et parfois un cuisinier, ce qui se reflète dans le prix.",
      },
      {
        type: "p",
        text: "In a self-catering villa you can usually expect:",
        textFr: "Dans une villa en gestion libre, vous pouvez généralement compter sur :",
      },
      {
        type: "ul",
        items: [
          "Exclusive use of the house, garden and pool for the whole stay.",
          "Bed linen and towels.",
          "A fully equipped kitchen, so you can cook or bring food back from the market.",
          "WiFi, air conditioning and parking.",
        ],
        itemsFr: [
          "L'usage exclusif de la maison, du jardin et de la piscine pendant tout le séjour.",
          "Le linge de lit et les serviettes.",
          "Une cuisine entièrement équipée, pour cuisiner ou rapporter des produits du marché.",
          "Le WiFi, la climatisation et le parking.",
        ],
      },
      {
        type: "p",
        text: "Things worth checking before you pay: whether electricity and air conditioning are included in the rate, whether the tourist fee is added on arrival, and whether airport transfers can be arranged.",
        textFr:
          "Avant de payer, vérifiez si l'électricité et la climatisation sont comprises dans le tarif, si la taxe touristique est ajoutée à l'arrivée et si un transfert aéroport peut être organisé.",
      },
      {
        type: "h2",
        text: "Do Mauritius Villa Rentals Include Housekeeping and a Cook?",
        textFr: "Les villas à l'Île Maurice incluent-elles le ménage et un cuisinier ?",
      },
      {
        type: "p",
        text: "Not always. Large luxury villas, often on the west and east coasts, include daily housekeeping and can offer a private chef, which adds to the price. Many smaller villas are self-catering, with no housekeeping during the stay and no cook. Guests get complete privacy and a lower rate in return.",
        textFr:
          "Pas toujours. Les grandes villas de luxe, souvent sur les côtes ouest et est, incluent le ménage quotidien et peuvent proposer un chef privé, ce qui augmente le prix. Beaucoup de villas plus petites sont en gestion libre, sans ménage pendant le séjour et sans cuisinier. En échange, les voyageurs profitent d'une intimité totale et d'un tarif plus bas.",
      },
      {
        type: "p",
        text: "Luxora Villa is self-catering: there is no housekeeping during your stay and no chef. The kitchen is fully equipped, and Grand Baie has dozens of restaurants and a large supermarket at La Croisette within a short drive, so eating well is easy without staff.",
        textFr:
          "Luxora Villa est en gestion libre : pas de ménage pendant le séjour et pas de chef. La cuisine est entièrement équipée et Grand Baie compte des dizaines de restaurants ainsi qu'un grand supermarché à La Croisette, à quelques minutes en voiture. Bien manger sans personnel est donc très simple.",
      },
      {
        type: "h2",
        text: "How Much Does It Cost to Rent a Villa in Mauritius for Two Weeks?",
        textFr: "Combien coûte la location d'une villa à l'Île Maurice pour deux semaines ?",
      },
      {
        type: "p",
        text: "There is no single price, because villa rates move with the dates and the length of stay. These are the things that change the total the most:",
        textFr:
          "Il n'y a pas de prix unique, car les tarifs varient selon les dates et la durée du séjour. Voici ce qui fait le plus varier le total :",
      },
      {
        type: "ul",
        items: [
          "Season: the December and January festive period and school holidays are the busiest and most expensive weeks.",
          "Length of stay: rates are set per stay, so a two-week booking is priced differently from a weekend.",
          "Staff: a staffed villa with housekeeping and a cook costs more than a self-catering one.",
          "Size and location: more bedrooms and beachfront plots cost more.",
          "Extras: airport transfers, car hire and the tourist fee collected at check-in.",
          "Booking channel: booking direct with the owner avoids platform fees.",
        ],
        itemsFr: [
          "La saison : les fêtes de décembre et janvier et les vacances scolaires sont les semaines les plus demandées et les plus chères.",
          "La durée : le tarif est calculé par séjour, donc deux semaines ne se calculent pas comme un week-end.",
          "Le personnel : une villa avec ménage et cuisinier coûte plus cher qu'une villa en gestion libre.",
          "La taille et l'emplacement : plus de chambres ou un accès direct à la plage font monter le prix.",
          "Les extras : transfert aéroport, location de voiture et taxe touristique perçue à l'arrivée.",
          "Le canal de réservation : réserver en direct avec le propriétaire évite les frais de plateforme.",
        ],
      },
      {
        type: "p",
        text: "For an exact figure, send your dates to the villa owner. At Luxora Villa you can message the host on WhatsApp with your dates and number of guests and get a personal quote, usually within the hour.",
        textFr:
          "Pour un montant exact, envoyez vos dates au propriétaire. Chez Luxora Villa, envoyez vos dates et le nombre de voyageurs à l'hôte sur WhatsApp et recevez un devis personnalisé, généralement dans l'heure.",
      },
      {
        type: "h2",
        text: "Luxora Villa: Your Premium Private Pool Villa in Grand Baie",
        textFr: "Luxora Villa : Votre villa de luxe avec piscine privée à Grand Baie",
      },
      {
        type: "p",
        text: "If you want to experience the absolute best of Mauritius, Luxora Villa in Pereybere, Grand Baie is a brand new, modern 3-bedroom private holiday home designed for ultimate relaxation. Rated 9.2/10 on Booking.com and 5.0/5 on Google, it features a crystal-clear private pool, a soothing jacuzzi, a magnificent rooftop terrace with panoramic sunset views, and state-of-the-art kitchen appliances. Situated in a peaceful lane, it is just a 6-minute drive from the pristine Pereybere Public Beach and about 8 minutes from Grand Baie marina, high-end shopping at La Croisette and the region's finest eateries.",
        textFr:
          "Si vous souhaitez vivre le meilleur de l'Île Maurice, Luxora Villa à Pereybère, Grand Baie, est une villa de vacances moderne et neuve de 3 chambres conçue pour une détente absolue. Notée 9,2/10 sur Booking.com et 5,0/5 sur Google, elle dispose d'une piscine privée cristalline, d'un jacuzzi apaisant, d'un magnifique toit-terrasse avec vue panoramique sur le coucher du soleil et d'une cuisine haut de gamme. Située dans une rue calme, elle se trouve à seulement 6 minutes en voiture de la plage de Pereybère et à environ 8 minutes de la marina de Grand Baie, du centre commercial La Croisette et des meilleurs restaurants.",
      },
    ],
  },
  {
    slug: "grand-baie-or-pereybere",
    title: "Grand Baie or Pereybere: Where to Stay in North Mauritius",
    titleFr: "Grand Baie ou Pereybère : où loger dans le nord de l'Île Maurice",
    description: "Grand Baie or Pereybere? Beaches, restaurants, nightlife, families and getting around compared, to help you choose where to stay in the north of Mauritius.",
    descriptionFr: "Grand Baie ou Pereybère ? Plages, restaurants, vie nocturne, familles et transports comparés pour choisir où loger dans le nord de l'Île Maurice.",
    excerpt: "One is lively, the other has the better beach, and they are minutes apart. Here is how to choose your base in the north.",
    excerptFr: "L'un est animé, l'autre a la plus belle plage pour nager, et quelques minutes les séparent. Voici comment choisir.",
    category: "Travel planning",
    categoryFr: "Planification",
    readingMinutes: 3,
    datePublished: "2026-12-22",
    dateUpdated: "2026-12-22",
    image: "/lovable-uploads/dining-pool-villa.webp",
    imageAlt: "Private pool and palms at Luxora Villa in Pereybere, near Grand Baie",
    imageAltFr: "Piscine privée et palmiers à Luxora Villa, à Pereybère, près de Grand Baie",
    body: [
      { type: "p", text: "Choose Grand Baie if you want restaurants, shops and nightlife on foot. Choose Pereybere if you want a better beach for swimming and quieter evenings. The two are next to each other on the north coast of Mauritius, so whichever you pick, the other is a few minutes away by car.", textFr: "Choisissez Grand Baie pour avoir restaurants, boutiques et vie nocturne à pied. Choisissez Pereybère pour une plage plus agréable pour nager et des soirées plus calmes. Les deux sont voisins sur la côte nord de l'Île Maurice : quel que soit votre choix, l'autre est à quelques minutes en voiture." },
      { type: "h2", text: "Grand Baie: the lively choice", textFr: "Grand Baie : le choix animé" },
      { type: "p", text: "Grand Baie was a fishing village and is now the busiest resort town in the north. It has the widest choice of restaurants, the shops of Sunset Boulevard, La Croisette mall, a large supermarket, and the island's best-known nightlife. Catamaran, diving and fishing trips leave from the bay.", textFr: "Ancien village de pêcheurs, Grand Baie est aujourd'hui la station la plus fréquentée du nord. On y trouve le plus grand choix de restaurants, les boutiques de Sunset Boulevard, le centre commercial La Croisette, un grand supermarché et la vie nocturne la plus connue de l'île. Les sorties en catamaran, la plongée et la pêche partent de la baie." },
      { type: "p", text: "The drawback is the beach in the bay itself: many boats are moored there, so it is better for the view than for a long swim. La Cuvette, a small cove at the edge of town, is the better place to get in the water.", textFr: "Son point faible est la plage de la baie : de nombreux bateaux y sont amarrés, elle vaut donc plus pour la vue que pour nager longtemps. La Cuvette, une petite crique à la sortie de la ville, est préférable pour se baigner." },
      { type: "h2", text: "Pereybere: the beach choice", textFr: "Pereybère : le choix de la plage" },
      { type: "p", text: "Pereybere is the smaller village just north of Grand Baie. Its beach is a cove of white sand with a protected swimming area, popular with Mauritian families. There are restaurants along the coast road and snack stalls by the beach, and evenings are calmer than in Grand Baie. Weekends and public holidays are busy, so go early on those days.", textFr: "Pereybère est le village plus petit situé juste au nord de Grand Baie. Sa plage est une crique de sable blanc avec une zone de baignade protégée, appréciée des familles mauriciennes. Il y a des restaurants le long de la route côtière et des stands près de la plage, et les soirées sont plus calmes qu'à Grand Baie. Les week-ends et jours fériés sont animés : ces jours-là, venez tôt.", link: { to: "/blog/pereybere-beach-guide", label: "Read our Pereybere Beach guide", labelFr: "Lire notre guide de la plage de Pereybère" } },
      { type: "h2", text: "Which one suits you?", textFr: "Lequel vous convient ?" },
      { type: "ul", items: ["First visit, and you want to walk to dinner and shops: Grand Baie.", "Young children who want calm water: Pereybere.", "Friends who want to go out at night: Grand Baie.", "A quiet week with beach mornings: Pereybere.", "Boat trips every other day: either one, as the boats leave from Grand Baie and Pereybere is close by."], itemsFr: ["Premier séjour, avec restaurants et boutiques à pied : Grand Baie.", "Jeunes enfants et eau calme : Pereybère.", "Entre amis, pour sortir le soir : Grand Baie.", "Une semaine au calme avec la plage le matin : Pereybère.", "Des sorties en mer régulières : l'un ou l'autre, car les bateaux partent de Grand Baie et Pereybère est tout proche."] },
      { type: "h2", text: "Do you need a car?", textFr: "Faut-il une voiture ?" },
      { type: "p", text: "In the centre of either place you can manage on foot, with taxis for the rest. If you stay inland, or want to see the rest of the island, a car makes life much easier. Driving is on the left.", textFr: "Au centre de l'un ou de l'autre, on se débrouille à pied, avec des taxis pour le reste. Si vous logez dans les terres ou voulez découvrir le reste de l'île, une voiture simplifie beaucoup la vie. On roule à gauche.", link: { to: "/blog/getting-around-mauritius", label: "How to get around Mauritius", labelFr: "Comment se déplacer à l'Île Maurice" } },
      { type: "h2", text: "Staying between the two", textFr: "Loger entre les deux" },
      { type: "p", text: "Luxora Villa, our own 3-bedroom villa with a private pool, is in a quiet lane in Pereybere, inland from the coast. Pereybere Beach is about 6 minutes away by car and Grand Baie's public beach about 9 minutes. You need a car or taxi for the beach, and in exchange you get your own pool, garden and rooftop, with nobody else on site.", textFr: "Luxora Villa, notre villa de 3 chambres avec piscine privée, se trouve dans une rue calme de Pereybère, en retrait de la côte. La plage de Pereybère est à environ 6 minutes en voiture et la plage publique de Grand Baie à environ 9 minutes. Il faut une voiture ou un taxi pour aller à la plage ; en échange, vous avez votre piscine, votre jardin et votre toit-terrasse, sans personne d'autre sur place.", link: { to: "/pereybere-villa-rental", label: "See our villa in Pereybere", labelFr: "Voir notre villa à Pereybère" } },
    ],
    faq: [
      { q: "Is Pereybere quieter than Grand Baie?", a: "Yes. Pereybere is a smaller village with calmer evenings. Its beach gets busy at weekends and on public holidays.", qFr: "Pereybère est-il plus calme que Grand Baie ?", aFr: "Oui. Pereybère est un village plus petit, avec des soirées plus calmes. Sa plage est animée le week-end et les jours fériés." },
      { q: "Which has the better beach, Grand Baie or Pereybere?", a: "Pereybere is better for swimming, with a protected swimming area. Grand Baie's main beach looks onto a bay full of moored boats; La Cuvette is the town's better swimming spot.", qFr: "Quelle plage choisir, Grand Baie ou Pereybère ?", aFr: "Pereybère est préférable pour nager, avec une zone de baignade protégée. La plage principale de Grand Baie donne sur une baie remplie de bateaux ; La Cuvette y est le meilleur endroit pour se baigner." },
    ],
  },
  {
    slug: "where-to-stay-north-mauritius-group-of-6",
    title: "Where to Stay in North Mauritius for a Group of 6",
    titleFr: "Où loger à 6 dans le nord de l'Île Maurice",
    description: "Six people in the north of Mauritius: Grand Baie, Pereybere, Trou aux Biches or Cap Malheureux? Areas compared, plus the beds and bathrooms to check first.",
    descriptionFr: "À 6 dans le nord de l'Île Maurice : Grand Baie, Pereybère, Trou aux Biches ou Cap Malheureux ? Secteurs comparés, et ce qu'il faut vérifier avant de réserver.",
    excerpt: "Which area suits six people, what to check about beds, bathrooms and cars, and when three hotel rooms make more sense than a house.",
    excerptFr: "Quel secteur choisir à six, ce qu'il faut vérifier pour les lits, les salles de bain et la voiture, et quand trois chambres d'hôtel valent mieux qu'une maison.",
    category: "Travel planning",
    categoryFr: "Planification",
    readingMinutes: 4,
    datePublished: "2026-12-29",
    dateUpdated: "2026-12-29",
    image: "/lovable-uploads/dining-palms.webp",
    imageAlt: "Outdoor dining table for six under the palms at Luxora Villa in Pereybere, North Mauritius",
    imageAltFr: "Table extérieure pour six sous les palmiers à Luxora Villa, à Pereybère, dans le nord de l'Île Maurice",
    body: [
      { type: "p", text: "For six people, a three-bedroom villa in Pereybere or Grand Baie is usually the most practical base in the north of Mauritius. Everyone is under one roof, and restaurants, supermarkets, beaches and boat trips are a short drive away. Choose Trou aux Biches instead if you want to be close to a long beach, and Cap Malheureux if quiet matters more than having things to do nearby.", textFr: "À six, une villa de trois chambres à Pereybère ou à Grand Baie est généralement la base la plus pratique dans le nord de l'Île Maurice. Tout le monde est sous le même toit, et restaurants, supermarchés, plages et sorties en mer sont à quelques minutes en voiture. Préférez Trou aux Biches pour être près d'une longue plage, et Cap Malheureux si le calme compte plus que les activités à proximité." },
      { type: "h2", text: "Which area suits your group?", textFr: "Quel secteur pour votre groupe ?" },
      { type: "ul", items: [
        "Grand Baie: the most restaurants, shops and nightlife, and the departure point for many catamaran trips. Best for friends who want to go out in the evening. It is also the busiest place in the north.",
        "Pereybere: a smaller village just north of Grand Baie, with a cove that is good for swimming. Best for families and mixed ages who want calmer evenings with Grand Baie close by.",
        "Trou aux Biches and Mont Choisy: long white beaches with calm water, on the north-west coast. Best for groups who plan to spend most days on the sand.",
        "Cap Malheureux: a quiet fishing village at the northern tip, known for its red-roofed church and its view of the islands. Best for peace. For swimming, you will usually drive to Bain Boeuf or Pereybere.",
      ], itemsFr: [
        "Grand Baie : le plus grand choix de restaurants, de boutiques et de sorties, et le point de départ de nombreux catamarans. Idéal entre amis pour sortir le soir. C'est aussi l'endroit le plus animé du nord.",
        "Pereybère : un village plus petit, juste au nord de Grand Baie, avec une crique agréable pour nager. Idéal en famille ou entre générations, pour des soirées plus calmes avec Grand Baie tout près.",
        "Trou aux Biches et Mont Choisy : de longues plages blanches à l'eau calme, sur la côte nord-ouest. Idéal si vous comptez passer la plupart des journées sur le sable.",
        "Cap Malheureux : un village de pêcheurs tranquille à la pointe nord, connu pour son église au toit rouge et sa vue sur les îlots. Idéal pour le calme. Pour nager, on prend généralement la voiture jusqu'à Bain Bœuf ou Pereybère.",
      ] },
      { type: "p", text: "Still hesitating between the first two?", textFr: "Vous hésitez entre les deux premiers ?", link: { to: "/blog/grand-baie-or-pereybere", label: "Compare Grand Baie and Pereybere", labelFr: "Comparez Grand Baie et Pereybère" } },
      { type: "h2", text: "One villa or three hotel rooms?", textFr: "Une villa ou trois chambres d'hôtel ?" },
      { type: "p", text: "A villa gives six people a shared living room, a kitchen and a table where everyone can sit down together. You split one price instead of paying for three rooms, and breakfast happens whenever people wake up.", textFr: "Une villa offre à six personnes un salon commun, une cuisine et une table où tout le monde peut s'asseoir ensemble. Vous partagez un seul prix au lieu de payer trois chambres, et chacun prend son petit-déjeuner quand il se lève." },
      { type: "p", text: "Three hotel rooms make more sense if you want daily housekeeping, a kids' club or a beach at the door, if your group keeps very different hours, or if nobody wants to shop or cook.", textFr: "Trois chambres d'hôtel sont préférables si vous voulez le ménage quotidien, un club enfants ou la plage devant la porte, si vos rythmes sont très différents, ou si personne n'a envie de faire les courses et de cuisiner.", link: { to: "/blog/villa-or-hotel-in-mauritius", label: "Villa or hotel: the full comparison", labelFr: "Villa ou hôtel : le comparatif complet" } },
      { type: "h2", text: "What to check before you book for six", textFr: "À vérifier avant de réserver pour six" },
      { type: "ul", items: [
        "Beds, not just the number of guests. \"Sleeps 6\" can include a sofa bed. Ask what is in each bedroom and who would have to share a double bed.",
        "Bathrooms. Two for six people works well, especially with a separate toilet. With one, mornings are slow.",
        "Air conditioning in every bedroom, which matters most from December to February.",
        "The car. A standard hire car seats five, so six people need a seven-seater or two cars. Check how many can park at the villa.",
        "A table that seats six, indoors or out.",
        "The tourist fee. Visitors aged 12 and over pay 3 euros per person per night in tourist accommodation, a charge set by the government since October 2025. Ask whether it is in your quote.",
        "The guest limit. If a seventh person might join, ask first. Many villas can't accept anyone above the limit.",
      ], itemsFr: [
        "Les lits, pas seulement le nombre de personnes. « 6 couchages » peut inclure un canapé-lit. Demandez ce qu'il y a dans chaque chambre et qui devra partager un lit double.",
        "Les salles de bain. Deux pour six personnes conviennent bien, surtout avec des toilettes séparées. Avec une seule, les matinées sont longues.",
        "La climatisation dans chaque chambre, surtout de décembre à février.",
        "La voiture. Une voiture de location classique a cinq places : à six, il faut un sept places ou deux voitures. Vérifiez combien de véhicules peuvent se garer à la villa.",
        "Une table pour six, à l'intérieur ou dehors.",
        "La taxe touristique. Les visiteurs de 12 ans et plus paient 3 euros par personne et par nuit dans les hébergements touristiques, un montant fixé par l'État depuis octobre 2025. Demandez si elle est comprise dans votre devis.",
        "La limite de voyageurs. Si une septième personne peut se joindre à vous, demandez d'abord. Beaucoup de villas ne peuvent pas dépasser leur limite.",
      ] },
      { type: "h2", text: "How our own villa fits six", textFr: "Notre villa, à six" },
      { type: "p", text: "Luxora Villa is our villa in Pereybere, and six is its maximum. It has three air-conditioned bedrooms, two with a king-size bed and one with a queen-size bed, two bathrooms plus a separate toilet, a dining table for six and parking for two cars. You have the private pool, garden and rooftop terrace to yourselves. Pereybere Beach is about 6 minutes away by car and Grand Baie's public beach about 9 minutes.", textFr: "Luxora Villa est notre villa à Pereybère, et six personnes est son maximum. Elle compte trois chambres climatisées, deux avec un lit king-size et une avec un lit queen-size, deux salles de bain et des toilettes séparées, une table pour six et deux places de parking. La piscine privée, le jardin et le toit-terrasse sont pour vous seuls. La plage de Pereybère est à environ 6 minutes en voiture et la plage publique de Grand Baie à environ 9 minutes." },
      { type: "p", text: "It suits three couples, or a family with grandparents. It suits you less if six people each need their own bed, if you want staff or a chef, or if you don't want to use a car or taxis.", textFr: "Elle convient à trois couples ou à une famille avec les grands-parents. Elle convient moins si chacun des six a besoin de son propre lit, si vous voulez du personnel ou un chef, ou si vous ne voulez utiliser ni voiture ni taxi.", link: { to: "/availability", label: "See which dates are free", labelFr: "Voir les dates libres" } },
    ],
    faq: [
      { q: "What is the best area in north Mauritius for a group of 6?", a: "Pereybere or Grand Baie for most groups. Grand Baie has the most restaurants and nightlife, while Pereybere is quieter with a better beach for swimming. Trou aux Biches suits groups who want a long beach close by.", qFr: "Quel est le meilleur secteur du nord de l'Île Maurice pour un groupe de 6 ?", aFr: "Pereybère ou Grand Baie pour la plupart des groupes. Grand Baie a le plus de restaurants et de sorties ; Pereybère est plus calme, avec une plage plus agréable pour nager. Trou aux Biches convient aux groupes qui veulent une longue plage à proximité." },
      { q: "Do 6 people need two cars in Mauritius?", a: "Not necessarily. One seven-seater is enough, but a standard five-seat car is not. Large cars are fewer, so book early, and check the space for luggage on the airport run.", qFr: "Faut-il deux voitures à 6 à l'Île Maurice ?", aFr: "Pas forcément. Un véhicule de sept places suffit, mais pas une voiture classique de cinq places. Les grands véhicules sont moins nombreux : réservez tôt et vérifiez la place pour les bagages lors du trajet vers l'aéroport." },
    ],
  },
  {
    slug: "one-week-north-mauritius-itinerary",
    title: "One Week in North Mauritius: A Relaxed 7-Day Itinerary",
    titleFr: "Une semaine dans le nord de l'Île Maurice : itinéraire de 7 jours",
    description: "A 7-day itinerary for the north of Mauritius from one base near Grand Baie: beaches, an island cruise, Pamplemousses, Port Louis and one big day south.",
    descriptionFr: "Itinéraire de 7 jours dans le nord de l'Île Maurice, sans changer de logement : plages, croisière vers les îlots, Pamplemousses, Port-Louis et une journée au sud.",
    excerpt: "Seven days from one base, with no hotel changes and no more than one long drive. Swap the days around to suit the weather.",
    excerptFr: "Sept jours sans changer de logement, avec un seul long trajet. Changez l'ordre des journées selon la météo.",
    category: "Travel planning",
    categoryFr: "Planification",
    readingMinutes: 4,
    datePublished: "2026-12-29",
    dateUpdated: "2026-12-29",
    image: "/lovable-uploads/villa-garden-balcony.webp",
    imageAlt: "Luxora Villa, its palms and private pool in Pereybere, a base for a week in North Mauritius",
    imageAltFr: "Luxora Villa, ses palmiers et sa piscine privée à Pereybère, une base pour une semaine dans le nord de l'Île Maurice",
    body: [
      { type: "p", text: "A week is enough to see the best of the north of Mauritius without rushing: two or three beach days, one day at sea, one day for gardens and history, a morning in Port Louis and one long day in the south-west. Stay in one place around Grand Baie or Pereybere. The north is compact, and moving hotels costs you half a day each time.", textFr: "Une semaine suffit pour voir le meilleur du nord de l'Île Maurice sans courir : deux ou trois jours de plage, une journée en mer, une journée entre jardin et histoire, une matinée à Port-Louis et une longue journée dans le sud-ouest. Gardez un seul logement autour de Grand Baie ou de Pereybère. Le nord est compact, et chaque changement d'hôtel coûte une demi-journée." },
      { type: "h2", text: "The week at a glance", textFr: "La semaine en bref" },
      { type: "ul", items: [
        "Day 1: arrive, shop for food, swim.",
        "Day 2: Pereybere Beach and Cap Malheureux.",
        "Day 3: catamaran to the northern islands.",
        "Day 4: Pamplemousses garden and the sugar museum.",
        "Day 5: Mont Choisy and Trou aux Biches.",
        "Day 6: Chamarel and Le Morne, the one long drive.",
        "Day 7: Port Louis in the morning, a last swim in the afternoon.",
      ], itemsFr: [
        "Jour 1 : arrivée, courses, baignade.",
        "Jour 2 : plage de Pereybère et Cap Malheureux.",
        "Jour 3 : catamaran vers les îlots du nord.",
        "Jour 4 : jardin de Pamplemousses et musée du sucre.",
        "Jour 5 : Mont Choisy et Trou aux Biches.",
        "Jour 6 : Chamarel et Le Morne, le seul long trajet.",
        "Jour 7 : Port-Louis le matin, dernière baignade l'après-midi.",
      ] },
      { type: "h2", text: "Day 1: Arrive and slow down", textFr: "Jour 1 : arriver et ralentir" },
      { type: "p", text: "The airport is in the south-east, about 75 minutes by car from Grand Baie. Stop at a supermarket on the way in, then keep the rest of the day free. After a night flight, a swim and an early dinner are plenty.", textFr: "L'aéroport est dans le sud-est, à environ 75 minutes en voiture de Grand Baie. Arrêtez-vous au supermarché en arrivant, puis gardez le reste de la journée libre. Après un vol de nuit, une baignade et un dîner tôt suffisent largement.", link: { to: "/blog/getting-around-mauritius", label: "Airport transfers and car hire", labelFr: "Transferts aéroport et location de voiture" } },
      { type: "h2", text: "Day 2: Pereybere Beach and Cap Malheureux", textFr: "Jour 2 : plage de Pereybère et Cap Malheureux" },
      { type: "p", text: "Swim at Pereybere in the morning, before the beach fills up, and have lunch from one of the stalls. Late in the afternoon, follow the coast to the red-roofed church at Cap Malheureux, which looks out to Coin de Mire. The two are only a few minutes apart.", textFr: "Baignez-vous à Pereybère le matin, avant l'affluence, et déjeunez à l'un des stands. En fin d'après-midi, suivez la côte jusqu'à l'église au toit rouge de Cap Malheureux, face au Coin de Mire. Quelques minutes seulement séparent les deux.", link: { to: "/blog/pereybere-beach-guide", label: "Pereybere Beach guide", labelFr: "Guide de la plage de Pereybère" } },
      { type: "h2", text: "Day 3: A day at sea", textFr: "Jour 3 : une journée en mer" },
      { type: "p", text: "Catamarans leave Grand Baie at around 8 or 9 in the morning and return in the afternoon, usually with lunch on board. Most sail past Coin de Mire to Flat Island or Gabriel Island for swimming and snorkelling. Ask before you book whether you will land on an island, whether masks are provided, and what happens if the sea is rough. Book it early in the week, so there is still a spare day if the wind picks up.", textFr: "Les catamarans quittent Grand Baie vers 8 ou 9 heures et reviennent dans l'après-midi, le plus souvent avec déjeuner à bord. La plupart longent le Coin de Mire jusqu'à l'île Plate ou l'îlot Gabriel pour nager et observer les poissons. Avant de réserver, demandez si vous débarquerez sur une île, si les masques sont fournis et ce qui est prévu si la mer est agitée. Placez cette sortie en début de semaine pour garder un jour de rechange si le vent se lève." },
      { type: "h2", text: "Day 4: Pamplemousses", textFr: "Jour 4 : Pamplemousses" },
      { type: "p", text: "Start at the botanical garden, about twenty minutes from Pereybere, while it is still cool. The giant water lilies are the main sight. L'Aventure du Sucre, a museum in an old sugar factory, is close by in Beau Plan and was redesigned in 2026. It opens Monday to Saturday from 10:00 to 16:00 and closes on Sundays and over Christmas and New Year, so check before you go. Allow one to three hours.", textFr: "Commencez par le jardin botanique, à une vingtaine de minutes de Pereybère, tant qu'il fait frais. Les nénuphars géants en sont l'attraction principale. L'Aventure du Sucre, un musée installé dans une ancienne sucrerie, est tout près, à Beau Plan, et a été repensé en 2026. Il ouvre du lundi au samedi de 10 h à 16 h et ferme le dimanche ainsi que pendant les fêtes de fin d'année : vérifiez avant de partir. Prévoyez une à trois heures." },
      { type: "h2", text: "Day 5: Mont Choisy and Trou aux Biches", textFr: "Jour 5 : Mont Choisy et Trou aux Biches" },
      { type: "p", text: "Spend the day on the north-west coast. Mont Choisy is one of the longest beaches in the north, with casuarina trees for shade, and Trou aux Biches next to it has calm, shallow water. Stay for the sunset, since this coast faces west.", textFr: "Passez la journée sur la côte nord-ouest. Mont Choisy est l'une des plus longues plages du nord, avec des filaos pour l'ombre, et Trou aux Biches, juste à côté, a une eau calme et peu profonde. Restez pour le coucher du soleil : cette côte est tournée vers l'ouest.", link: { to: "/blog/best-beaches-north-mauritius", label: "More beaches in the north", labelFr: "Plus de plages dans le nord" } },
      { type: "h2", text: "Day 6: Chamarel and Le Morne", textFr: "Jour 6 : Chamarel et Le Morne" },
      { type: "p", text: "This is the week's one long drive, so leave early. See the Chamarel waterfall and the Seven Coloured Earths, have lunch in the hills, and finish at Le Morne beach below the mountain. If you would rather not drive all day, hire a driver, or skip it and take another beach day.", textFr: "C'est le seul long trajet de la semaine : partez tôt. Voyez la cascade de Chamarel et la Terre des Sept Couleurs, déjeunez sur les hauteurs et terminez à la plage du Morne, au pied de la montagne. Si vous ne voulez pas conduire toute la journée, prenez un chauffeur, ou remplacez cette sortie par une journée de plage.", link: { to: "/blog/day-trips-from-grand-baie", label: "Other day trips from Grand Baie", labelFr: "Autres excursions depuis Grand Baie" } },
      { type: "h2", text: "Day 7: Port Louis, then a last swim", textFr: "Jour 7 : Port-Louis, puis une dernière baignade" },
      { type: "p", text: "The capital is about 35 minutes south of Grand Baie outside rush hour. Go to the Central Market early for fruit, spices and dholl puri, then walk to the Caudan Waterfront. Avoid Sundays, when much of the city closes by midday. Be back in the north for the afternoon.", textFr: "La capitale est à environ 35 minutes au sud de Grand Baie, hors heures de pointe. Allez tôt au Marché central pour les fruits, les épices et les dholl puri, puis marchez jusqu'au Caudan Waterfront. Évitez le dimanche, quand une grande partie de la ville ferme vers midi. Rentrez dans le nord pour l'après-midi." },
      { type: "h2", text: "Changing the plan for the weather", textFr: "Adapter le programme à la météo" },
      { type: "p", text: "The north is one of the warmest and most sheltered parts of the island, but showers are common in summer, especially around February, and July and August are windier. Keep the boat trip for the calmest day, and use the museum or Port Louis for a wet one.", textFr: "Le nord est l'une des régions les plus chaudes et les plus abritées de l'île, mais les averses sont fréquentes en été, surtout vers février, et le vent est plus présent en juillet et août. Gardez la sortie en mer pour le jour le plus calme, et le musée ou Port-Louis pour un jour de pluie.", link: { to: "/blog/when-to-visit-mauritius", label: "Mauritius month by month", labelFr: "L'Île Maurice mois par mois" } },
      { type: "h2", text: "Where to base yourself", textFr: "Où loger" },
      { type: "p", text: "Anywhere between Grand Baie and Cap Malheureux works for this plan. Our own Luxora Villa is in Pereybere: three bedrooms for up to six people, with a private pool for the slow days.", textFr: "Tout logement entre Grand Baie et Cap Malheureux convient à ce programme. Notre Luxora Villa se trouve à Pereybère : trois chambres pour six personnes maximum, avec une piscine privée pour les journées tranquilles.", link: { to: "/pereybere-villa-rental", label: "See the villa", labelFr: "Voir la villa" } },
    ],
    faq: [
      { q: "Is one week enough for the north of Mauritius?", a: "Yes. Seven days allow for several beaches, a catamaran day, Pamplemousses, Port Louis and one long day trip to the south-west, with time to rest. With ten days or more, add the east coast and Ile aux Cerfs.", qFr: "Une semaine suffit-elle pour le nord de l'Île Maurice ?", aFr: "Oui. Sept jours permettent plusieurs plages, une journée en catamaran, Pamplemousses, Port-Louis et une longue excursion dans le sud-ouest, avec du temps pour se reposer. Avec dix jours ou plus, ajoutez la côte est et l'Île aux Cerfs." },
      { q: "Can you do this itinerary without a car?", a: "Yes, with taxis for the short trips and a driver for days 4, 6 and 7. A hire car is more flexible if you are staying outside the centre of Grand Baie or Pereybere.", qFr: "Peut-on suivre cet itinéraire sans voiture ?", aFr: "Oui, avec des taxis pour les petits trajets et un chauffeur pour les jours 4, 6 et 7. Une voiture de location est plus souple si vous logez en dehors du centre de Grand Baie ou de Pereybère." },
    ],
  },
  {
    slug: "north-mauritius-with-kids",
    title: "North Mauritius with Kids: Beaches, Days Out and Where to Stay",
    titleFr: "Le nord de l'Île Maurice en famille : plages, sorties et où loger",
    description: "North Mauritius with children: the calmest beaches, days out near Grand Baie, rainy-day ideas, car seats, and how to choose between a villa and a resort.",
    descriptionFr: "Le nord de l'Île Maurice avec des enfants : plages les plus calmes, sorties près de Grand Baie, idées en cas de pluie, sièges auto, et villa ou hôtel.",
    excerpt: "The calmest beaches, the outings worth the drive, what to do when it rains, and what to check about where you stay.",
    excerptFr: "Les plages les plus calmes, les sorties qui valent le trajet, que faire quand il pleut, et ce qu'il faut vérifier sur votre logement.",
    category: "Travel planning",
    categoryFr: "Planification",
    readingMinutes: 4,
    datePublished: "2026-12-29",
    dateUpdated: "2026-12-29",
    image: "/lovable-uploads/abb57903-7d11-459c-9ffe-7005a3f030b6.webp",
    imageAlt: "Private swimming pool with sun loungers under the palms at Luxora Villa, Pereybere",
    imageAltFr: "Piscine privée et transats sous les palmiers à Luxora Villa, Pereybère",
    body: [
      { type: "p", text: "The north is one of the easiest parts of Mauritius with children. The sea is calm at several beaches, the coast is sheltered from the trade winds, and supermarkets, pharmacies and restaurants are close together around Grand Baie. For small children, start with Trou aux Biches or Pereybere. For days out, the best are the Pamplemousses garden, the sugar museum and the oceanarium in Port Louis.", textFr: "Le nord est l'une des régions les plus faciles de l'Île Maurice avec des enfants. La mer est calme sur plusieurs plages, la côte est abritée des alizés, et supermarchés, pharmacies et restaurants sont regroupés autour de Grand Baie. Avec de jeunes enfants, commencez par Trou aux Biches ou Pereybère. Côté sorties, les meilleures sont le jardin de Pamplemousses, le musée du sucre et l'océanarium de Port-Louis." },
      { type: "h2", text: "The best beaches for children", textFr: "Les meilleures plages avec des enfants" },
      { type: "ul", items: [
        "Trou aux Biches: calm, shallow water, the easiest choice for toddlers.",
        "Pereybere: a small cove, usually calm and shallow near the shore, with food stalls and trees for shade. Stay inside the swimming area, away from the boat channel. It is busy at weekends.",
        "Mont Choisy: a long beach with plenty of room to run and casuarina trees for shade.",
        "La Cuvette, Grand Baie: a small cove at the edge of town, handy for a short swim.",
      ], itemsFr: [
        "Trou aux Biches : eau calme et peu profonde, le choix le plus simple avec des tout-petits.",
        "Pereybère : une petite crique, généralement calme et peu profonde près du bord, avec des stands et des arbres pour l'ombre. Restez dans la zone de baignade, loin du chenal des bateaux. Il y a du monde le week-end.",
        "Mont Choisy : une longue plage avec beaucoup d'espace pour courir et des filaos pour l'ombre.",
        "La Cuvette, Grand Baie : une petite crique à la sortie de la ville, pratique pour une baignade rapide.",
      ] },
      { type: "p", text: "Go early. Mornings are cooler, and parking is easier. Don't count on a lifeguard. Pack beach shoes, since there can be coral and sea urchins outside the sandy areas.", textFr: "Allez-y tôt. Il fait plus frais le matin et il est plus facile de se garer. Ne comptez pas sur la présence d'un maître-nageur. Prenez des chaussures d'eau, car il peut y avoir du corail et des oursins en dehors des zones de sable.", link: { to: "/blog/pereybere-beach-guide", label: "Pereybere Beach guide", labelFr: "Guide de la plage de Pereybère" } },
      { type: "h2", text: "Days out that work with children", textFr: "Les sorties réussies avec des enfants" },
      { type: "ul", items: [
        "Pamplemousses botanical garden: giant water lilies and wide paths, about twenty minutes from Pereybere. Go first thing, before the heat.",
        "L'Aventure du Sucre, Beau Plan: the story of the island in an old sugar factory, with a shorter trail for young children and a free activity booklet for ages 7 to 12. Open Monday to Saturday, 10:00 to 16:00, closed over Christmas and New Year.",
        "Odysseo, Port Louis: an oceanarium by the harbour. Allow about two hours. It is indoors, so keep it for a rainy day.",
        "A boat trip: a full day on a catamaran is long for under-fives. Ask about life jackets in children's sizes, shade on board and shorter trips before you book.",
        "La Vanille Nature Park: giant tortoises and crocodiles, but it is in the far south. Combine it with other stops, or visit on the day you fly, as the airport is on that side of the island.",
      ], itemsFr: [
        "Jardin botanique de Pamplemousses : nénuphars géants et larges allées, à une vingtaine de minutes de Pereybère. Allez-y dès le matin, avant la chaleur.",
        "L'Aventure du Sucre, Beau Plan : l'histoire de l'île dans une ancienne sucrerie, avec un parcours plus court pour les petits et un livret d'activités gratuit pour les 7 à 12 ans. Ouvert du lundi au samedi, de 10 h à 16 h, fermé pendant les fêtes de fin d'année.",
        "Odysseo, Port-Louis : un océanarium près du port. Prévoyez environ deux heures. C'est à l'intérieur, donc parfait un jour de pluie.",
        "Une sortie en bateau : une journée entière en catamaran est longue avant 5 ans. Avant de réserver, renseignez-vous sur les gilets à la taille des enfants, l'ombre à bord et les sorties plus courtes.",
        "La Vanille Nature Park : tortues géantes et crocodiles, mais tout au sud. Associez-le à d'autres étapes, ou visitez-le le jour de votre vol, car l'aéroport est de ce côté de l'île.",
      ] },
      { type: "h2", text: "Car seats and getting around", textFr: "Sièges auto et déplacements" },
      { type: "p", text: "The drive from the airport to Grand Baie takes about 75 minutes, so plan for the car seat before you land. Taxis often don't carry one. Reserve it with your transfer or hire car and ask for confirmation of the size, or bring your own.", textFr: "Le trajet de l'aéroport à Grand Baie dure environ 75 minutes : prévoyez le siège auto avant d'atterrir. Les taxis n'en ont souvent pas. Réservez-le avec votre transfert ou votre voiture de location en faisant confirmer la taille, ou apportez le vôtre.", link: { to: "/blog/getting-around-mauritius", label: "Getting around Mauritius", labelFr: "Se déplacer à l'Île Maurice" } },
      { type: "h2", text: "Sun, heat and mosquitoes", textFr: "Soleil, chaleur et moustiques" },
      { type: "p", text: "The sun is strong all year. Plan outings for the morning and late afternoon, and keep the middle of the day for lunch, a nap or the shade. December to February is the hottest and most humid time, and May to September is milder. Use mosquito repellent suited to your child's age, particularly in summer and in the evening.", textFr: "Le soleil est fort toute l'année. Prévoyez les sorties le matin et en fin d'après-midi, et gardez le milieu de journée pour le déjeuner, la sieste ou l'ombre. De décembre à février, il fait le plus chaud et le plus humide ; de mai à septembre, il fait plus doux. Utilisez un répulsif adapté à l'âge de votre enfant, surtout en été et le soir." },
      { type: "h2", text: "Villa or resort with children?", textFr: "Villa ou hôtel avec des enfants ?" },
      { type: "p", text: "A resort wins if you want a kids' club, a babysitter on site and a beach you can walk to. A villa wins on routine: a kitchen for early dinners, separate bedrooms so naps don't stop everyone's day, and a washing machine. If the villa has a pool, ask whether it has a fence or alarm, and plan for an adult to watch it at all times.", textFr: "L'hôtel l'emporte si vous voulez un club enfants, une garde sur place et une plage accessible à pied. La villa l'emporte pour le rythme : une cuisine pour dîner tôt, des chambres séparées pour que la sieste n'arrête pas la journée de tous, et un lave-linge. Si la villa a une piscine, demandez si elle est équipée d'une barrière ou d'une alarme, et prévoyez toujours un adulte pour surveiller." },
      { type: "p", text: "At Luxora Villa, our house in Pereybere, there is a cot on request, a washing machine, a full kitchen and a private pool. We don't have a high chair. The living room and one bedroom open straight onto the pool, so young children need an adult with them the whole time. It is about 6 minutes by car to Pereybere Beach.", textFr: "À Luxora Villa, notre maison de Pereybère, vous avez un lit bébé sur demande, un lave-linge, une cuisine complète et une piscine privée. Nous n'avons pas de chaise haute. Le salon et une chambre s'ouvrent directement sur la piscine : les jeunes enfants doivent donc toujours être accompagnés d'un adulte. La plage de Pereybère est à environ 6 minutes en voiture.", link: { to: "/amenities", label: "See everything in the villa", labelFr: "Voir tous les équipements de la villa" } },
    ],
    faq: [
      { q: "Which beach in north Mauritius is best for toddlers?", a: "Trou aux Biches, for its calm, shallow water. Pereybere is also usually calm and shallow near the shore.", qFr: "Quelle plage du nord de l'Île Maurice choisir avec des tout-petits ?", aFr: "Trou aux Biches, pour son eau calme et peu profonde. Pereybère est aussi généralement calme et peu profonde près du bord." },
      { q: "What can you do with kids in Grand Baie when it rains?", a: "Visit the Odysseo oceanarium in Port Louis or the L'Aventure du Sucre museum in Beau Plan, which is closed on Sundays. Showers are often short, so the beach may be possible again later in the day.", qFr: "Que faire avec des enfants à Grand Baie quand il pleut ?", aFr: "Visitez l'océanarium Odysseo à Port-Louis ou le musée L'Aventure du Sucre à Beau Plan, fermé le dimanche. Les averses sont souvent courtes : la plage est parfois de nouveau possible plus tard dans la journée." },
    ],
  },
  {
    slug: "villa-or-hotel-in-mauritius",
    title: "Villa or Hotel in Mauritius? An Honest Comparison",
    titleFr: "Villa ou hôtel à l'Île Maurice ? Le comparatif honnête",
    description: "Private villa or resort hotel in Mauritius? Space, privacy, food, service and cost per person compared, with advice on choosing in Grand Baie.",
    descriptionFr: "Villa privée ou hôtel à l'Île Maurice ? Espace, intimité, repas, services et coût par personne comparés, avec un point sur Grand Baie.",
    excerpt: "Both can make a wonderful holiday. Here is how a private villa and a resort hotel really compare, and how to tell which one fits your trip.",
    excerptFr: "Les deux peuvent offrir des vacances magnifiques. Voici comment une villa privée et un hôtel se comparent vraiment, et comment savoir lequel convient à votre séjour.",
    category: "Travel planning",
    categoryFr: "Planification",
    readingMinutes: 6,
    datePublished: "2026-10-15",
    dateUpdated: "2026-12-29",
    image: "/lovable-uploads/villa-pool-exterior.webp",
    imageAlt: "Private pool and garden of a holiday villa in Grand Baie, Mauritius",
    imageAltFr: "Piscine privée et jardin d'une villa de vacances à Grand Baie, Île Maurice",
    body: [
      { type: "p", text: "Mauritius has some of the best resort hotels in the Indian Ocean, and a growing number of private holiday villas. Neither is better in every case. The right choice depends on who you are travelling with, how you like to spend your days and what matters most to you on holiday.", textFr: "L'Île Maurice compte certains des plus beaux hôtels de l'océan Indien, et de plus en plus de villas de vacances privées. Aucune option n'est meilleure dans tous les cas. Le bon choix dépend de vos compagnons de voyage, de la façon dont vous aimez passer vos journées et de ce qui compte le plus pour vous en vacances." },
      { type: "h2", text: "Space and privacy", textFr: "Espace et intimité" },
      { type: "p", text: "This is where a villa stands apart. You have the whole house, garden and pool to yourselves, with separate bedrooms, a living room and outdoor space to spread out. There is no queue for sun loungers and nobody else in the pool. In a hotel you share the pool, the beach and the restaurants with other guests, and a family usually needs two rooms or a suite.", textFr: "C'est là que la villa se distingue. Vous avez toute la maison, le jardin et la piscine pour vous seuls, avec des chambres séparées, un salon et des espaces extérieurs pour vous étaler. Pas de course aux transats et personne d'autre dans la piscine. À l'hôtel, la piscine, la plage et les restaurants sont partagés avec les autres clients, et une famille a souvent besoin de deux chambres ou d'une suite." },
      { type: "h2", text: "Food and daily rhythm", textFr: "Repas et rythme de la journée" },
      { type: "p", text: "Hotels make eating easy: breakfast is ready, and half board or all inclusive means you never have to think about meals. The trade-off is fixed times and the same restaurants every day. A villa gives you a full kitchen, so you can have breakfast when you wake up, cook fresh fish from the market, and still go out to the many restaurants of the area in the evening. Families with young children often find this freedom the biggest advantage.", textFr: "L'hôtel simplifie les repas : le petit-déjeuner est servi, et en demi-pension ou en formule tout compris vous n'avez jamais à y penser. La contrepartie, ce sont des horaires fixes et les mêmes restaurants chaque jour. Une villa vous offre une cuisine complète : petit-déjeuner à votre réveil, poisson frais du marché, et toujours la possibilité de sortir le soir dans les nombreux restaurants de la région. Pour les familles avec de jeunes enfants, cette liberté est souvent le principal avantage." },
      { type: "h2", text: "Service and facilities", textFr: "Services et équipements" },
      { type: "p", text: "A resort offers daily housekeeping, a reception desk around the clock, kids' clubs, a spa, water sports and often a private stretch of beach. A villa offers fewer services, but a good host is a phone call or a WhatsApp message away for local advice, airport transfers or anything that comes up. If having everything on site matters to you, a hotel is hard to beat.", textFr: "Un hôtel propose le ménage quotidien, une réception jour et nuit, un club enfants, un spa, des sports nautiques et souvent une plage réservée. Une villa offre moins de services, mais un bon hôte est joignable par téléphone ou WhatsApp pour des conseils, un transfert aéroport ou tout imprévu. Si avoir tout sur place est important pour vous, l'hôtel reste difficile à battre." },
      { type: "h2", text: "Cost per person", textFr: "Coût par personne" },
      { type: "p", text: "For couples, a hotel and a villa can come out similar. The difference grows with the size of the group: a three-bedroom villa shared by a family or friends often costs less per person than three hotel rooms, and cooking some of your meals lowers the total further. Always compare the full price for your dates, including cleaning, the tourist fee and any extras, rather than the nightly rate alone.", textFr: "Pour un couple, hôtel et villa peuvent revenir au même prix. L'écart se creuse avec la taille du groupe : une villa de trois chambres partagée en famille ou entre amis coûte souvent moins cher par personne que trois chambres d'hôtel, et préparer une partie des repas réduit encore la note. Comparez toujours le prix total pour vos dates, ménage, taxe de séjour et suppléments compris, plutôt que le seul prix par nuit." },
      { type: "h2", text: "Who each option suits", textFr: "À qui convient chaque option" },
      { type: "ul", items: ["A villa suits families, groups of friends, couples travelling together, longer stays and anyone who values privacy and freedom.", "A hotel suits travellers who want everything taken care of, short stays, honeymooners looking for spa and fine dining on site, and those who want to be right on the beach."], itemsFr: ["La villa convient aux familles, aux groupes d'amis, aux couples qui voyagent ensemble, aux longs séjours et à tous ceux qui recherchent intimité et liberté.", "L'hôtel convient à ceux qui veulent tout trouver sur place, aux courts séjours, aux jeunes mariés en quête de spa et de gastronomie, et à ceux qui veulent être directement sur la plage."] },
      { type: "h2", text: "Villa or hotel in Grand Baie?", textFr: "Villa ou hôtel à Grand Baie ?" },
      { type: "p", text: "In Grand Baie, the choice is mostly about whether you want to walk or drive. A hotel in the centre puts the bay, the shops and the restaurants on your doorstep, which suits couples, short stays and anyone without a car. Rooms near the main road can be noisy at night, so ask where yours is.", textFr: "À Grand Baie, la question est surtout de savoir si vous voulez marcher ou conduire. Un hôtel au centre met la baie, les boutiques et les restaurants à votre porte, ce qui convient aux couples, aux courts séjours et à ceux qui n'ont pas de voiture. Les chambres proches de la route principale peuvent être bruyantes le soir : demandez où se trouve la vôtre." },
      { type: "p", text: "Many holiday villas are in the residential streets around the town and in neighbouring Pereybere. You get a pool, a garden and quiet evenings, and you drive or take a taxi for beaches and dinner. For four to six people staying several nights, that is usually the better deal. Our own Luxora Villa is one of these: about 6 minutes by car from Pereybere Beach and 9 from Grand Baie's public beach, with no staff and no restaurant on site.", textFr: "Beaucoup de villas de vacances se trouvent dans les rues résidentielles autour de la ville et à Pereybère, juste à côté. Vous avez une piscine, un jardin et des soirées calmes, et vous prenez la voiture ou un taxi pour la plage et le dîner. À quatre ou six pour plusieurs nuits, c'est généralement plus avantageux. Notre Luxora Villa en fait partie : à environ 6 minutes en voiture de la plage de Pereybère et 9 de la plage publique de Grand Baie, sans personnel ni restaurant sur place.", link: { to: "/blog/where-to-stay-north-mauritius-group-of-6", label: "Travelling as six? Compare the areas", labelFr: "Vous êtes six ? Comparez les secteurs" } },
      { type: "h2", text: "How to book a villa safely", textFr: "Comment réserver une villa en toute sécurité" },
      { type: "p", text: "Look for a villa with verified reviews on a platform such as Booking.com or Google, and check that the photos match. Before paying, ask for the full price in writing, what is included and the cancellation terms. Paying through a known platform, or directly to an owner whose listing and reviews you can verify, protects you. Be wary of offers that are far cheaper than everything else or that ask you to pay a stranger by transfer.", textFr: "Choisissez une villa avec des avis vérifiés sur une plateforme comme Booking.com ou Google, et vérifiez que les photos correspondent. Avant de payer, demandez par écrit le prix total, ce qui est inclus et les conditions d'annulation. Payer via une plateforme connue, ou directement à un propriétaire dont l'annonce et les avis sont vérifiables, vous protège. Méfiez-vous des offres beaucoup moins chères que toutes les autres ou qui vous demandent de payer un inconnu par virement." },
    ],
    faq: [
      { q: "Should I stay in a villa or a hotel in Grand Baie?", a: "Choose a central hotel for a short stay, or if you want to walk to restaurants without a car. Choose a villa if you are four to six people staying several nights and want a private pool, a kitchen and quiet evenings, and you don't mind driving to the beach.", qFr: "Vaut-il mieux une villa ou un hôtel à Grand Baie ?", aFr: "Choisissez un hôtel central pour un court séjour, ou pour aller au restaurant à pied sans voiture. Choisissez une villa si vous êtes quatre à six pour plusieurs nuits, que vous voulez une piscine privée, une cuisine et des soirées calmes, et que prendre la voiture pour la plage ne vous gêne pas." },
      { q: "Is a villa cheaper than a hotel in Mauritius?", a: "For families and groups, usually yes per person, because one villa replaces several hotel rooms and you can cook some meals. For a couple the cost is often similar. Compare the total price for your dates, including fees.", qFr: "Une villa est-elle moins chère qu'un hôtel à l'Île Maurice ?", aFr: "Pour les familles et les groupes, généralement oui par personne, car une villa remplace plusieurs chambres d'hôtel et vous pouvez cuisiner. Pour un couple, le coût est souvent comparable. Comparez le prix total pour vos dates, frais compris." },
      { q: "Is it safe to book a villa online in Mauritius?", a: "Yes, if you book a villa with verified reviews, get the price and conditions in writing, and pay through a known platform or an owner whose listing you can verify.", qFr: "Est-il sûr de réserver une villa en ligne à l'Île Maurice ?", aFr: "Oui, si vous choisissez une villa avec des avis vérifiés, obtenez le prix et les conditions par écrit, et payez via une plateforme connue ou un propriétaire dont l'annonce est vérifiable." },
    ],
  },
  {
    slug: "pereybere-beach-guide",
    title: "Pereybere Beach, Mauritius: A Local's Guide",
    titleFr: "Plage de Pereybère, Île Maurice : le guide local",
    description: "Everything you need for a day at Pereybere Beach in the north of Mauritius: swimming, snorkelling, food, parking, the best time to go and nearby beaches.",
    descriptionFr: "Tout pour une journée à la plage de Pereybère, dans le nord de l'Île Maurice : baignade, snorkeling, où manger, stationnement, meilleur moment et plages voisines.",
    excerpt: "A small public beach with a calm turquoise lagoon, food stalls behind the sand and a real local atmosphere. Here is how to make the most of it.",
    excerptFr: "Une petite plage publique au lagon turquoise et calme, des stands de nourriture juste derrière le sable et une vraie ambiance locale. Voici comment en profiter.",
    category: "Beaches",
    categoryFr: "Plages",
    readingMinutes: 5,
    datePublished: "2026-10-15",
    dateUpdated: "2026-12-22",
    image: "/lovable-uploads/17d507de-ba3a-4058-abe3-c10f9cde1650.webp",
    imageAlt: "Sunset over the lagoon near Pereybere Beach, North Mauritius",
    imageAltFr: "Coucher de soleil sur le lagon près de la plage de Pereybère, nord de l'Île Maurice",
    body: [
      { type: "p", text: "Pereybere is one of the favourite beaches in the north of Mauritius, for visitors and Mauritians alike. It sits between Grand Baie and Cap Malheureux, a few minutes' drive from the centre of Grand Baie. The public beach is a short curve of white sand, around 400 metres long, facing a calm turquoise lagoon protected by the reef.", textFr: "Pereybère est l'une des plages préférées du nord de l'Île Maurice, des visiteurs comme des Mauriciens. Elle se trouve entre Grand Baie et Cap Malheureux, à quelques minutes en voiture du centre de Grand Baie. La plage publique forme une courte anse de sable blanc d'environ 400 mètres, face à un lagon turquoise et calme protégé par le récif." },
      { type: "h2", text: "Swimming", textFr: "Baignade" },
      { type: "p", text: "The water inside the reef is usually calm and shallow close to the shore, which makes Pereybere a good beach for children and relaxed swimmers. Boats use a channel marked by buoys, so stay inside the swimming area. There is no guarantee of a lifeguard on duty, so keep an eye on children and avoid swimming in rough weather.", textFr: "À l'intérieur du récif, l'eau est généralement calme et peu profonde près du bord, ce qui fait de Pereybère une bonne plage pour les enfants et les nageurs tranquilles. Les bateaux empruntent un chenal balisé par des bouées : restez dans la zone de baignade. La présence d'un maître-nageur n'est pas garantie, alors surveillez les enfants et évitez de vous baigner par mauvais temps." },
      { type: "h2", text: "Snorkelling", textFr: "Snorkeling" },
      { type: "p", text: "The rocky points on either side of the beach are the easiest places to snorkel, with reef fish such as surgeonfish, butterflyfish and wrasses. Bring your own mask and snorkel, as rental is not always available, and water shoes for the rocks. Snorkel on calm days, stay away from the boat channel and never touch the coral.", textFr: "Les pointes rocheuses de part et d'autre de la plage sont les endroits les plus faciles pour faire du snorkeling, avec des poissons de récif comme les poissons-chirurgiens, poissons-papillons et labres. Apportez votre masque et votre tuba, la location n'étant pas toujours possible, ainsi que des chaussures d'eau pour les rochers. Choisissez une journée calme, restez à l'écart du chenal des bateaux et ne touchez jamais le corail." },
      { type: "h2", text: "Where to eat", textFr: "Où manger" },
      { type: "p", text: "Food is one of the joys of Pereybere. Food stalls and vans behind the beach sell affordable local snacks, and a row of restaurants and cafés lines the road opposite, from casual grills to seafood. A simple picnic of fresh fruit and local snacks on the sand is hard to beat.", textFr: "La nourriture est l'un des plaisirs de Pereybère. Des stands et camionnettes derrière la plage proposent des snacks locaux à petit prix, et une rangée de restaurants et cafés borde la route en face, des grillades simples aux fruits de mer. Un pique-nique de fruits frais et de spécialités locales sur le sable est difficile à battre." },
      { type: "h2", text: "When to go", textFr: "Quand y aller" },
      { type: "p", text: "Weekday mornings are the quietest. At weekends and on public holidays the beach is lively with Mauritian families and groups of friends, and it fills up by mid-morning, so arrive early if you want shade and an easy parking spot along the road. Late afternoon is lovely too, when the light softens and the day visitors head home.", textFr: "Les matinées en semaine sont les plus calmes. Le week-end et les jours fériés, la plage s'anime avec les familles et groupes d'amis mauriciens et se remplit dès le milieu de matinée : arrivez tôt pour profiter de l'ombre et vous garer facilement le long de la route. La fin d'après-midi est aussi très agréable, quand la lumière s'adoucit et que les visiteurs repartent." },
      { type: "h2", text: "What to bring", textFr: "Quoi apporter" },
      { type: "ul", items: ["Reef-safe sunscreen, a hat and water: the sun is strong all year.", "Mask, snorkel and water shoes.", "Cash for the food stalls.", "A beach mat or towel; shade under the trees goes quickly at weekends."], itemsFr: ["Crème solaire respectueuse des récifs, chapeau et eau : le soleil est fort toute l'année.", "Masque, tuba et chaussures d'eau.", "De l'argent liquide pour les stands de nourriture.", "Une natte ou une serviette ; l'ombre sous les arbres part vite le week-end."] },
      { type: "h2", text: "Nearby beaches and sights", textFr: "Plages et sites à proximité" },
      { type: "p", text: "If Pereybere is busy, Bain Boeuf beach is a short drive north and usually quieter. Further on, Cap Malheureux has its famous red-roofed church and views of Coin de Mire island. Grand Baie, with its shops, restaurants and boat trips to the northern islands, is just to the south.", textFr: "Si Pereybère est bondée, la plage de Bain Boeuf, un peu plus au nord, est généralement plus calme. Plus loin, Cap Malheureux et sa célèbre église au toit rouge offrent une vue sur l'île du Coin de Mire. Grand Baie, avec ses boutiques, ses restaurants et ses excursions en bateau vers les îles du nord, se trouve juste au sud." },
      { type: "h2", text: "Staying near Pereybere Beach", textFr: "Séjourner près de la plage de Pereybère" },
      { type: "p", text: "Luxora Villa is a 3-bedroom villa with a private pool, about a 6-minute drive from Pereybere Beach. It is a quiet base for spending mornings on the beach and afternoons by your own pool, with Grand Baie's restaurants close by.", textFr: "Luxora Villa est une villa de 3 chambres avec piscine privée, à environ 6 minutes en voiture de la plage de Pereybère. Un point de chute au calme pour passer la matinée à la plage et l'après-midi au bord de votre propre piscine, avec les restaurants de Grand Baie tout proches.", link: { to: "/pereybere-villa-rental", label: "See our villa in Pereybere", labelFr: "Voir notre villa à Pereybère" } },
    ],
    faq: [
      { q: "Is Pereybere Beach good for children?", a: "Yes. The lagoon is usually calm and shallow near the shore. Stay inside the swimming area away from the boat channel, and watch children closely as a lifeguard is not guaranteed.", qFr: "La plage de Pereybère convient-elle aux enfants ?", aFr: "Oui. Le lagon est généralement calme et peu profond près du bord. Restez dans la zone de baignade, loin du chenal des bateaux, et surveillez bien les enfants, la présence d'un maître-nageur n'étant pas garantie." },
      { q: "Can you snorkel at Pereybere?", a: "Yes, around the rocky points on either side of the beach, on calm days. Bring your own mask and water shoes, and keep away from the boat channel.", qFr: "Peut-on faire du snorkeling à Pereybère ?", aFr: "Oui, autour des pointes rocheuses de part et d'autre de la plage, par temps calme. Apportez votre masque et des chaussures d'eau, et restez à l'écart du chenal des bateaux." },
    ],
  },
  {
    slug: "things-to-do-in-grand-baie-mauritius",
    title: "25 Best Things to Do in Grand Baie, Mauritius",
    titleFr: "25 meilleures choses à faire à Grand Baie, Île Maurice",
    description:
      "The complete local guide to Grand Baie: beaches, snorkelling, boat trips, restaurants, nightlife and family days out in the north of Mauritius.",
    descriptionFr:
      "Le guide local complet de Grand Baie : plages, snorkeling, excursions en bateau, restaurants, vie nocturne et sorties en famille dans le nord de l'Île Maurice.",
    excerpt:
      "Grand Baie is the beating heart of the north coast. Here is what a Luxora Villa host recommends for a first-time visit and for a return trip.",
    excerptFr:
      "Grand Baie est le cœur battant de la côte nord. Voici ce qu'un hôte de Luxora Villa recommande pour un premier séjour ou un retour.",
    category: "Grand Baie",
    categoryFr: "Grand Baie",
    readingMinutes: 9,
    datePublished: "2026-07-01",
    dateUpdated: "2026-07-24",
    image:
      "https://images.unsplash.com/photo-1712045266359-dccdbffc6075?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Grand Baie beach with palm trees and boats in northern Mauritius",
    imageAltFr: "Plage de Grand Baie avec palmiers et bateaux dans le nord de l'Île Maurice",
    body: [
      {
        type: "p",
        text: "Grand Baie sits on the northwest coast of Mauritius and is the busiest resort town on the island. It gathers turquoise swimming coves, a lively marina, casual beach bars and some of the best boat departures on the island in a two-kilometre stretch. It is also the closest hub to Luxora Villa in Pereybere.",
        textFr:
          "Grand Baie est située sur la côte nord-ouest de l'Île Maurice et est la station balnéaire la plus animée de l'île. Elle regroupe des criques aux eaux turquoise, une marina dynamique, des bars de plage décontractés et les meilleurs départs d'excursions en bateau sur un tracé de deux kilomètres. C'est également le pôle le plus proche de la Luxora Villa à Pereybère.",
      },
      {
        type: "h2",
        text: "Beaches you can walk or drive to in minutes",
        textFr: "Des plages accessibles en quelques minutes",
      },
      {
        type: "p",
        text: "The bay itself is calm and shallow, which is why families come back year after year. La Cuvette is the prettiest public beach in Grand Baie, tucked between two headlands with soft sand and shady casuarina trees. Pereybere Public Beach, six minutes by car from Luxora Villa, has better swimming and snorkelling right off the sand. Mont Choisy, ten minutes south, is the longest beach in the north and perfect for a sunset walk.",
        textFr:
          "La baie elle-même est calme et peu profonde, c'est pourquoi les familles y reviennent année après année. La Cuvette est la plus jolie plage publique de Grand Baie, nichée entre deux falaises de sable fin sous les filaos. La plage publique de Pereybère, à 6 minutes en voiture de Luxora Villa, offre une baignade et un snorkeling d'exception. Mont Choisy, à 10 minutes au sud, est la plus longue plage du nord et se prête magnifiquement à une promenade au coucher du soleil.",
      },
      {
        type: "h2",
        text: "Boat trips and water sports",
        textFr: "Excursions en bateau et sports nautiques",
      },
      {
        type: "ul",
        items: [
          "Speedboat to Coin de Mire, Ilot Gabriel and Flat Island for snorkelling and a barbecue lunch",
          "Catamaran cruise up the north coast with dolphin watching in the morning",
          "Undersea walk or sea kart at Merville, ideal for non-swimmers",
          "Kite surfing lessons at Anse La Raie in the north-east",
          "Deep-sea fishing charters leaving from Grand Baie marina",
        ],
        itemsFr: [
          "Speedboat vers le Coin de Mire, l'Îlot Gabriel et l'Île Plate pour le snorkeling et un déjeuner barbecue",
          "Croisière en catamaran le long de la côte nord avec observation des dauphins le matin",
          "Marche sous-marine ou kart des mers à Merville, idéal pour les non-nageurs",
          "Cours de kitesurf à Anse La Raie dans le nord-est",
          "Sorties de pêche au gros au départ de la marina de Grand Baie",
        ],
      },
      {
        type: "h2",
        text: "Where to eat in Grand Baie",
        textFr: "Où manger à Grand Baie",
      },
      {
        type: "p",
        text: "Grand Baie is a culinary hotspot. Enjoy fresh grilled fish at waterfront dining spots with sunset views, or visit cozy cafes for casual pasta, burgers, and cocktails. For Mauritian street food, head to the food trucks near Sunset Boulevard after 6pm and try dholl puri, mine frit, and gato piment.",
        textFr:
          "Grand Baie est un haut lieu de la gastronomie. Savourez du poisson frais grillé dans des restaurants au bord de l'eau face au coucher du soleil, ou visitez des cafés chaleureux pour des pâtes, burgers et cocktails décontractés. Pour la street food mauricienne, rendez-vous aux food trucks près de Sunset Boulevard après 18h et goûtez aux dholl puris, mines frits et gâteaux piments.",
      },
      {
        type: "h2",
        text: "Nightlife",
        textFr: "Vie nocturne",
      },
      {
        type: "p",
        text: "Grand Baie has the busiest nightlife in Mauritius. You will find lively beach bars, lounge clubs, and early evening spots with live music and cocktails right on the sand.",
        textFr:
          "Grand Baie possède la vie nocturne la plus animée de l'Île Maurice. Vous y trouverez des bars de plage animés, des clubs branchés et des adresses conviviales proposant de la musique live et des cocktails les pieds dans le sable.",
      },
      {
        type: "h2",
        text: "Family friendly options",
        textFr: "Sorties idéales en famille",
      },
      {
        type: "ul",
        items: [
          "La Croisette shopping mall for a rainy afternoon, cinema and food court",
          "Sculpture park and botanical walk at the SSR Botanical Garden in Pamplemousses, twenty minutes away",
          "Otentic Ecotour on the north-east river for kayaking and lunch on a floating platform",
        ],
        itemsFr: [
          "Le centre commercial La Croisette pour un après-midi pluvieux, son cinéma et son espace restauration",
          "Visite guidée et découverte botanique au jardin de Pamplemousses, à seulement vingt minutes",
          "Éco-tourisme à l'Otentic sur la rivière du Nord-Est pour faire du kayak et déjeuner sur une plateforme flottante",
        ],
      },
      {
        type: "p",
        text: "Base yourself in Pereybere at Luxora Villa and you can reach every point above in under twenty minutes by car.",
        textFr:
          "Séjournez à la Luxora Villa à Pereybère et accédez à tous ces points d'intérêt en moins de vingt minutes en voiture.",
      },
    ],
  },
  {
    slug: "best-beaches-north-mauritius",
    title: "The 10 Best Beaches in the North of Mauritius",
    titleFr: "Les 10 plus belles plages du nord de l'Île Maurice",
    description:
      "A local ranking of the best beaches in North Mauritius, from Pereybere and Mont Choisy to Cap Malheureux and the northern islets.",
    descriptionFr:
      "Un classement local des plus belles plages du nord de l'Île Maurice, de Pereybère et Mont Choisy à Cap Malheureux et aux îlots du nord.",
    excerpt:
      "The north coast has the calmest, clearest lagoons on the island. These are the ten beaches worth planning your day around.",
    excerptFr:
      "La côte nord possède les lagons les plus calmes et les plus transparents de l'île. Voici dix plages incontournables pour vos journées ensoleillées.",
    category: "Beaches",
    categoryFr: "Plages",
    readingMinutes: 8,
    datePublished: "2026-06-20",
    dateUpdated: "2026-07-24",
    image:
      "https://images.unsplash.com/photo-1686740297492-7ab8937a2548?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Aerial view of Cap Malheureux red-roofed church on the shore in northern Mauritius",
    imageAltFr:
      "Vue aérienne de l'église au toit rouge de Cap Malheureux sur la côte nord de l'Île Maurice",
    body: [
      {
        type: "p",
        text: "The north of Mauritius is protected by a wide coral reef, so the sea is glassy and the beaches shelve gently. These ten stretches, all within a thirty minute drive of Grand Baie, cover every kind of beach day.",
        textFr:
          "Le nord de l'Île Maurice est protégé par une barrière de corail, offrant une mer d'huile et des plages en pente douce. Ces dix plages, toutes situées à moins de trente minutes en voiture de Grand Baie, sont idéales pour tous les styles de journées balnéaires.",
      },
      {
        type: "h3",
        text: "1. Pereybere Public Beach",
        textFr: "1. Plage publique de Pereybère",
      },
      {
        type: "p",
        text: "Small, sheltered cove six minutes' drive from Luxora Villa. Good snorkelling on the left side, casual restaurants across the road and lifeguards at weekends.",
        textFr:
          "Une petite crique abritée à six minutes en voiture de Luxora Villa. Idéal pour le snorkeling sur le côté gauche, avec des restaurants sympathiques de l'autre côté de la route et des sauveteurs le week-end.",
      },
      {
        type: "h3",
        text: "2. Mont Choisy",
        textFr: "2. Mont Choisy",
      },
      {
        type: "p",
        text: "The longest beach in the north, framed by filao trees. Perfect for a long barefoot walk and picture-postcard sunsets.",
        textFr:
          "La plus longue plage du nord, bordée de majestueux filaos. Idéale pour une longue promenade pieds nus et des couchers de soleil d'une beauté digne d'une carte postale.",
      },
      {
        type: "h3",
        text: "3. La Cuvette, Grand Baie",
        textFr: "3. La Cuvette, Grand Baie",
      },
      {
        type: "p",
        text: "Hidden between two hotels but public. Small, shady and photogenic.",
        textFr:
          "Discrètement nichée entre deux hôtels mais publique. Petite, ombragée et extrêmement photogénique.",
      },
      {
        type: "h3",
        text: "4. Trou aux Biches",
        textFr: "4. Trou aux Biches",
      },
      {
        type: "p",
        text: "Wide crescent bay with the clearest water for swimming and paddle boarding.",
        textFr:
          "Une large baie en croissant dotée d'une eau d'une clarté incroyable, parfaite pour la baignade et le stand-up paddle.",
      },
      {
        type: "h3",
        text: "5. Cap Malheureux",
        textFr: "5. Cap Malheureux",
      },
      {
        type: "p",
        text: "The famous red-roofed chapel and views over Coin de Mire island. More scenic than swimmable.",
        textFr:
          "La célèbre église au toit rouge offrant une vue imprenable sur l'île du Coin de Mire. Davantage réputée pour son panorama que pour la baignade.",
      },
      {
        type: "h3",
        text: "6. Anse La Raie",
        textFr: "6. Anse La Raie",
      },
      {
        type: "p",
        text: "Shallow lagoon on the north-east tip, the kite surf and wing foil hub.",
        textFr:
          "Un lagon peu profond à la pointe nord-est, devenu le spot de prédilection des passionnés de kitesurf et de wing foil.",
      },
      {
        type: "h3",
        text: "7. Bain Boeuf",
        textFr: "7. Bain Bœuf",
      },
      {
        type: "p",
        text: "Quiet, local beach with views of Coin de Mire and a soft sandy bottom.",
        textFr:
          "Une plage calme et authentique avec vue sur le Coin de Mire et un agréable fond sablonneux.",
      },
      {
        type: "h3",
        text: "8. Ilot Gabriel",
        textFr: "8. Îlot Gabriel",
      },
      {
        type: "p",
        text: "Uninhabited islet reached by catamaran from Grand Baie. Bring reef shoes.",
        textFr:
          "Un îlot inhabité accessible en catamaran depuis Grand Baie. Pensez à emporter des chaussures de récif.",
      },
      {
        type: "h3",
        text: "9. Flat Island",
        textFr: "9. Île Plate",
      },
      {
        type: "p",
        text: "Full-day boat trip only. The best snorkelling in the north.",
        textFr:
          "Uniquement accessible lors d'une excursion d'une journée en bateau. Les plus beaux fonds marins du nord de l'île.",
      },
      {
        type: "h3",
        text: "10. Choisy Public Beach south end",
        textFr: "10. Plage publique de Choisy (extrémité sud)",
      },
      {
        type: "p",
        text: "The end most locals go to on Sundays for a family picnic.",
        textFr:
          "L'extrémité privilégiée des Mauriciens le dimanche pour d'agréables pique-niques en famille.",
      },
    ],
  },
  {
    slug: "when-to-visit-mauritius",
    title: "When to Visit Mauritius: A Month-by-Month Guide",
    titleFr: "Quand visiter l'Île Maurice : guide mois par mois",
    description:
      "Weather, sea temperature, cyclone risk, prices and what to expect month by month in Mauritius.",
    descriptionFr:
      "Météo, température de la mer, risque de cyclone, prix et à quoi s'attendre mois par mois à l'Île Maurice.",
    excerpt:
      "Mauritius is a year-round destination, but each month has a personality. Here is what to expect and when to book.",
    excerptFr:
      "L'Île Maurice est une destination agréable toute l'année, mais chaque saison a sa personnalité. Voici à quoi s'attendre.",
    category: "Travel planning",
    categoryFr: "Planification",
    readingMinutes: 7,
    datePublished: "2026-05-15",
    dateUpdated: "2026-07-24",
    image:
      "https://images.unsplash.com/photo-1686740348132-c8883cba00a0?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Aerial view of a pristine beach and turquoise lagoon in Mauritius",
    imageAltFr: "Vue aérienne d'une plage de sable blanc et d'un lagon turquoise à l'Île Maurice",
    body: [
      {
        type: "h2",
        text: "The short answer",
        textFr: "En résumé",
      },
      {
        type: "p",
        text: "The best months to visit Mauritius are May, June, September, October and November. The weather is dry, the sea is warm, prices are calmer than the peak December and January window and the trade winds keep the north coast pleasantly cool.",
        textFr:
          "Les meilleurs mois pour visiter l'Île Maurice sont mai, juin, septembre, octobre et novembre. Le climat est sec, la mer est chaude, les tarifs sont plus doux que lors du pic de décembre-janvier, et les alizés rafraîchissent agréablement la côte nord.",
      },
      {
        type: "h2",
        text: "Season by season",
        textFr: "Saison par saison",
      },
      {
        type: "h3",
        text: "December to March, hot and green",
        textFr: "De décembre à mars : chaud et verdoyant",
      },
      {
        type: "p",
        text: "Peak summer with sea temperatures around 28°C. Occasional afternoon rain and a small cyclone risk from January to mid-March. Book early for Christmas and New Year.",
        textFr:
          "C'est le plein été, avec une eau à environ 28°C. Des averses se produisent parfois l'après-midi, et il existe un faible risque cyclonique de janvier à mi-mars. Pensez à réserver tôt pour les fêtes de fin d'année.",
      },
      {
        type: "h3",
        text: "April to June, the sweet spot",
        textFr: "D'avril à juin : la période idéale",
      },
      {
        type: "p",
        text: "Warm days, low humidity, clear lagoons. The best window for snorkelling and boat trips.",
        textFr:
          "Journées chaudes, faible humidité et lagons cristallins. La meilleure période pour le snorkeling et les excursions en mer.",
      },
      {
        type: "h3",
        text: "July and August, cool and windy",
        textFr: "Juillet et août : frais et venteux",
      },
      {
        type: "p",
        text: "Air temperatures drop to 20 to 24°C, the south and east are windy but the north stays sheltered. Best for hiking, whale watching from the west coast and lower prices.",
        textFr:
          "Les températures oscillent entre 20 et 24°C. Le sud et l'est sont ventés, mais le nord reste très abrité. Idéal pour la randonnée, l'observation des baleines sur la côte ouest et pour profiter de prix plus bas.",
      },
      {
        type: "h3",
        text: "September to November, quietly perfect",
        textFr: "De septembre à novembre : un calme absolu",
      },
      {
        type: "p",
        text: "Long sunny days, warming sea and few crowds. Many locals rate this as the best window to visit Mauritius.",
        textFr:
          "De longues journées ensoleillées, une mer qui se réchauffe et peu de touristes. Beaucoup considèrent cette période comme la meilleure pour séjourner à l'Île Maurice.",
      },
      {
        type: "h2",
        text: "Cyclone risk",
        textFr: "Le risque cyclonique",
      },
      {
        type: "p",
        text: "The official cyclone season runs November to April but a direct hit is rare. Mauritius has strong infrastructure and cyclone alerts are published four days in advance.",
        textFr:
          "La saison officielle s'étend de novembre à avril, mais un impact direct est exceptionnel. L'Île Maurice possède d'excellentes infrastructures et les alertes sont diffusées quatre jours à l'avance.",
      },
    ],
  },
  {
    slug: "day-trips-from-grand-baie",
    title: "10 Best Day Trips from Grand Baie",
    titleFr: "Les 10 meilleures excursions d'une journée depuis Grand Baie",
    description:
      "The best day trips you can do from Grand Baie in Mauritius, from the seven coloured earths and Chamarel to Ile aux Cerfs and Port Louis.",
    descriptionFr:
      "Les meilleures excursions d'une journée au départ de Grand Baie à l'Île Maurice, de la terre des sept couleurs et Chamarel à l'Île aux Cerfs et Port-Louis.",
    excerpt:
      "Base yourself in the north and the whole island is within reach. These are the day trips worth the drive.",
    excerptFr:
      "Installez-vous dans le nord et toute l'île est à votre portée. Voici les excursions incontournables.",
    category: "Day trips",
    categoryFr: "Excursions",
    readingMinutes: 8,
    datePublished: "2026-06-05",
    dateUpdated: "2026-07-24",
    image:
      "https://images.unsplash.com/photo-1513415431848-a433b3de449f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Aerial view of the famous underwater waterfall near Le Morne Brabant, Mauritius",
    imageAltFr: "Vue aérienne de la célèbre cascade sous-marine près du Morne Brabant, Île Maurice",
    body: [
      {
        type: "h3",
        text: "1. Ile aux Cerfs, east coast",
        textFr: "1. L'Île aux Cerfs, côte est",
      },
      {
        type: "p",
        text: "White sand islet with the best beach on the east side. About one hour by car plus a ten-minute speedboat crossing.",
        textFr:
          "Un îlot de sable blanc avec le plus beau lagon de l'est. Comptez une heure de route puis dix minutes de traversée en navette rapide.",
      },
      {
        type: "h3",
        text: "2. Port Louis and the Caudan Waterfront",
        textFr: "2. Port-Louis et le Caudan Waterfront",
      },
      {
        type: "p",
        text: "The capital is thirty-five minutes south. Visit the Central Market, the Blue Penny Museum, and enjoy lunch at a local waterfront cafe.",
        textFr:
          "La capitale se situe à trente-cinq minutes au sud. Visitez le Marché Central, le Blue Penny Museum et déjeunez dans un café local au bord de l'eau.",
      },
      {
        type: "h3",
        text: "3. Chamarel and the Seven Coloured Earths",
        textFr: "3. Chamarel et la Terre des Sept Couleurs",
      },
      {
        type: "p",
        text: "A full day to the southwest. Combine with the Chamarel waterfall, a local rum distillery tour, and lunch at a hilltop restaurant with a breathtaking panoramic view over the coast.",
        textFr:
          "Une journée complète dans le sud-ouest. À associer avec la cascade de Chamarel, la visite d'une distillerie de rhum locale et un déjeuner dans un restaurant sur les hauteurs avec une vue panoramique imprenable sur la côte.",
      },
      {
        type: "h3",
        text: "4. Black River Gorges National Park",
        textFr: "4. Parc national des Gorges de la Rivière Noire",
      },
      {
        type: "p",
        text: "Best half-day hike on the island. Start early at Petrin, take the Macchabee viewpoint trail.",
        textFr:
          "La plus belle randonnée de l'île. Partez tôt de Pétrin et empruntez le sentier menant au belvédère de Macchabée.",
      },
      {
        type: "h3",
        text: "5. La Vanille Nature Park, south",
        textFr: "5. Parc de nature de La Vanille, sud",
      },
      {
        type: "p",
        text: "Giant tortoises, crocodiles, a small maze. Fun for kids on a rainy afternoon.",
        textFr:
          "Tortues géantes, crocodiles et labyrinthe végétal. Idéal pour divertir les enfants.",
      },
      {
        type: "h3",
        text: "6. Ile aux Aigrettes",
        textFr: "6. L'Île aux Aigrettes",
      },
      {
        type: "p",
        text: "Guided nature reserve trip off the south east coast. See wild pink pigeons and giant Aldabra tortoises.",
        textFr:
          "Réserve naturelle au large de la côte sud-est. Observez les pigeons roses sauvages et les impressionnantes tortues d'Aldabra.",
      },
      {
        type: "h3",
        text: "7. Le Morne peninsula",
        textFr: "7. Le Morne Brabant",
      },
      {
        type: "p",
        text: "UNESCO listed mountain and world-famous kite spot. Best sunset in Mauritius.",
        textFr:
          "Montagne classée à l'UNESCO et spot de glisse mondialement réputé. Le plus beau coucher de soleil de l'île.",
      },
      {
        type: "h3",
        text: "8. Grand Bassin, sacred lake",
        textFr: "8. Grand Bassin (Ganga Talao)",
      },
      {
        type: "p",
        text: "Hindu pilgrimage lake in the crater at the centre of the island. Impressive Shiva statue and cool climate.",
        textFr:
          "Lac sacré niché dans un ancien cratère volcanique. Découvrez la statue géante du dieu Shiva et un climat frais caractéristique des hauteurs.",
      },
      {
        type: "h3",
        text: "9. Pamplemousses Botanical Garden",
        textFr: "9. Jardin botanique de Pamplemousses",
      },
      {
        type: "p",
        text: "About twenty minutes by car from Luxora Villa. Home to the giant water lilies and a spice garden.",
        textFr:
          "À environ vingt minutes en voiture de la villa. Admirez les nénuphars géants et découvrez le jardin des épices.",
      },
      {
        type: "h3",
        text: "10. Northern Islands full-day cruise",
        textFr: "10. Croisière d'une journée vers les îles du Nord",
      },
      {
        type: "p",
        text: "Coin de Mire, Ilot Gabriel and Flat Island by catamaran. The classic day out from Grand Baie.",
        textFr:
          "Coin de Mire, Îlot Gabriel et Île Plate en catamaran. La sortie en mer incontournable de tout séjour à Grand Baie.",
      },
    ],
  },
  {
    slug: "mauritius-food-guide",
    title: "The Mauritius Food Guide: 12 Dishes to Try",
    titleFr: "Le guide gastronomique mauricien : 12 spécialités à savourer",
    description:
      "From dholl puri and rougaille to gato piment and Mauritian street food, the essential dishes to taste on your Mauritius holiday.",
    descriptionFr:
      "Des dholl puris et rougail aux gâteaux piments et street food, découvrez les plats incontournables de vos vacances.",
    excerpt:
      "Mauritian food is a mix of Indian, Creole, Chinese and French cooking. Here is what to order and where to find it.",
    excerptFr:
      "La cuisine mauricienne est un métissage de cultures indienne, créole, chinoise et française. Voici nos conseils gourmands.",
    category: "Food",
    categoryFr: "Gastronomie",
    readingMinutes: 6,
    datePublished: "2026-04-10",
    dateUpdated: "2026-07-24",
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "A plate of colourful Mauritian street food",
    imageAltFr: "Une assiette colorée de street food mauricienne",
    body: [
      {
        type: "h2",
        text: "Street food you must try",
        textFr: "La street food incontournable",
      },
      {
        type: "ul",
        items: [
          "Dholl puri, thin flatbread stuffed with yellow split peas, served with bean curry and pickles",
          "Gato piment, small chilli and split pea fritters, best eaten hot from the pan",
          "Mine frit, wok-fried noodles with vegetables and chicken",
          "Boulettes, steamed dumplings served with hot broth and green chilli sauce",
          "Rotis chaud with butter bean curry from a roadside vendor",
        ],
        itemsFr: [
          "Le Dholl Puri : fine galette à base de pois cassés jaunes, garnie de curry de gros pois et de chutneys",
          "Le Gâteau Piment : petits beignets de pois cassés frits relevés de piments, à savourer bien chauds",
          "Le Mine Frit : nouilles sautées au wok agrémentées de légumes, d'œufs et de poulet",
          "Les Boulettes : raviolis cuits à la vapeur et servis dans un bouillon chaud parfumé",
          "Le Roti Chaud : galette de blé garnie d'un savoureux curry de gros pois et d'un rougail",
        ],
      },
      {
        type: "h2",
        text: "Creole home cooking",
        textFr: "Les plats familiaux créoles",
      },
      {
        type: "ul",
        items: [
          "Rougaille, tomato-based Creole stew with fish, sausage or chicken",
          "Vindaye, mustard-marinated fish or octopus, a Sunday classic",
          "Cari poule, Mauritian chicken curry with thyme and curry leaves",
          "Bol renversé, upside-down rice bowl with vegetables and a runny egg on top",
        ],
        itemsFr: [
          "Le Rougaille : plat traditionnel à base de tomates, ail, gingembre et herbes aromatiques avec saucisses ou poisson",
          "Le Vindaye : poisson ou poulpe mariné à la moutarde, au curcuma, à l'ail et aux piments",
          "Le Cari Poule : curry de poulet traditionnel cuisiné au masala frais et feuilles de cari (caripoulé)",
          "Le Bol Renversé : riz surmonté d'une sauce aux légumes, poulet et d'un œuf au plat présenté renversé",
        ],
      },
      {
        type: "h2",
        text: "Sweet treats",
        textFr: "Douceurs sucrées",
      },
      {
        type: "ul",
        items: [
          "Napolitaine, shortbread biscuits sandwiched with jam and pink icing",
          "Alouda, milky sweet drink with basil seeds and rose syrup",
          "Fresh pineapple with chilli and salt from a beach vendor",
        ],
        itemsFr: [
          "Le Napolitain : biscuits sablés fondants fourrés à la confiture et recouverts d'un glaçage rose",
          "L'Alouda : boisson lactée rafraîchissante parfumée à la rose avec graines de basilic",
          "L'ananas frais agrémenté de piment et de sel, préparé sous vos yeux sur la plage",
        ],
      },
    ],
  },
  {
    slug: "getting-around-mauritius",
    title: "Getting Around Mauritius: Car Hire, Uber and Airport Transfers",
    titleFr: "Se déplacer à l'Île Maurice : location de voiture, taxis et transferts",
    description:
      "How to get from the airport to Grand Baie and how to travel around Mauritius: car hire, taxis, buses and the metro.",
    descriptionFr:
      "Comment se rendre de l'aéroport à Grand Baie et voyager à l'Île Maurice : location de voiture, taxis, bus et métro.",
    excerpt:
      "Getting around Mauritius is convenient with car rentals, taxis, and on-demand ride-hailing services. Here is what you need to know to travel around from the airport to the north coast.",
    excerptFr:
      "Se déplacer à l'Île Maurice est très simple grâce aux locations de voiture, aux taxis et aux services de VTC. Voici ce qu'il faut savoir pour voyager sereinement de l'aéroport à la côte nord.",
    category: "Travel planning",
    categoryFr: "Planification",
    readingMinutes: 6,
    datePublished: "2026-03-01",
    dateUpdated: "2026-07-24",
    image:
      "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Coastal road along the north of Mauritius",
    imageAltFr: "Route côtière longeant le nord de l'Île Maurice",
    body: [
      {
        type: "h2",
        text: "From SSR Airport to Grand Baie",
        textFr: "De l'aéroport SSR à Grand Baie",
      },
      {
        type: "p",
        text: "The drive from Sir Seewoosagur Ramgoolam International Airport in the south east to Grand Baie takes about seventy-five minutes by taxi or private transfer. Pre-book a transfer for a fixed price of around MUR 2,500 to 3,500 rather than hailing a cab at arrivals.",
        textFr:
          "Le trajet depuis l'aéroport international Sir Seewoosagur Ramgoolam au sud-est jusqu'à Grand Baie prend environ soixante-quinze minutes en taxi ou transfert privé. Nous vous conseillons vivement de réserver à l'avance pour un tarif fixe de 2 500 à 3 500 MUR.",
      },
      {
        type: "h2",
        text: "Car hire",
        textFr: "La location de voiture",
      },
      {
        type: "p",
        text: "A rental car is the most flexible way to explore Mauritius. Roads are good, driving is on the left as in the UK, and every point of interest is within a two-hour drive. Book in advance in peak season. Small hatchbacks start around EUR 25 a day.",
        textFr:
          "Louer une voiture est le moyen le plus flexible pour visiter l'île. Le réseau routier est excellent. On y conduit à gauche, et tout point d'intérêt est à moins de deux heures de route. En haute saison, réservez bien en amont. Les citadines démarrent à environ 25 EUR par jour.",
      },
      {
        type: "h2",
        text: "Taxis and ride hailing",
        textFr: "Taxis et applications de transport",
      },
      {
        type: "p",
        text: "Ride-hailing apps like Uber are available in Mauritius, alongside local options like Yugo and taxi services. You can easily book a ride on your phone. Otherwise, ask your host at Luxora Villa for a trusted taxi driver; most guests book the same driver for their airport transfers and day trips.",
        textFr:
          "Les applications de VTC comme Uber sont disponibles à l'Île Maurice, aux côtés d'options locales comme Yugo et des services de taxi traditionnels. Vous pouvez facilement réserver une course depuis votre téléphone. Vous pouvez également demander à notre hôte à Luxora Villa de vous recommander un chauffeur de confiance.",
      },
      {
        type: "h2",
        text: "Buses and the metro",
        textFr: "Bus et métro",
      },
      {
        type: "p",
        text: "Public buses are cheap and reach most towns. The Metro Express light rail links Port Louis, Rose Hill and Curepipe, useful for a day in the capital, but does not reach the north coast.",
        textFr:
          "Les bus publics sont très économiques et desservent l'ensemble de l'île. Le tramway Metro Express relie Port-Louis à Curepipe, idéal pour visiter la capitale, mais il ne dessert pas le littoral nord.",
      },
    ],
  },
];

export const blogCategories = Array.from(new Set(blogPosts.map((p) => p.category)));
export const blogCategoriesFr = Array.from(
  new Set(blogPosts.map((p) => p.categoryFr || p.category)),
);
