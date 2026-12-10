import { useState } from "react";
import { useLang } from "@/i18n/LanguageContext";

export const faqs = [
  {
    q: "How do I rent a luxury villa in Mauritius with a private pool?",
    a: "To rent a luxury villa in Mauritius, you can book direct with independent properties like Luxora Villa to save on third-party booking fees, or use trusted platforms like Booking.com. Luxora Villa is a top-rated, fully private 3-bedroom villa in Grand Baie, featuring its own private swimming pool, outdoor lounge, jacuzzi, and private rooftop terrace.",
  },
  {
    q: "Is Luxora Villa an individual villa or part of a complex?",
    a: "Luxora Villa is an individual villa, rented as a whole private property. It is a two-storey house in a quiet residential lane in Pereybere, with its own garden, gate and parking. There are no other guests on site and nothing is shared, so the house, pool, garden and rooftop terrace are yours alone for the whole stay.",
  },
  {
    q: "Is the pool at Luxora Villa private?",
    a: "Yes. The swimming pool is private and used only by your group. It sits in the villa's own garden, enclosed by the garden wall, with sun loungers, an outdoor dining table and a shaded lounge, and the living room and master bedroom open straight onto it. The jacuzzi is an indoor spa bath in one of the bathrooms, not an outdoor hot tub.",
  },
  {
    q: "How many bedrooms and beds does Luxora Villa have?",
    a: "Luxora Villa has 3 air-conditioned bedrooms and sleeps up to 6 guests. Two bedrooms have a king-size bed and one has a queen-size bed. The ground-floor master bedroom has an ensuite bathroom and opens onto the pool, and there are 2 bathrooms plus a separate toilet.",
  },
  {
    q: "Where is the best place to stay when renting a villa in Mauritius?",
    a: "The north of Mauritius, specifically Grand Baie and Pereybere, is widely considered the best place to stay. It offers the island's warmest, most sheltered microclimate year-round, pristine beaches (like Pereybere, Bain Boeuf and Cap Malheureux), superior dining, shopping, and direct access to northern boat excursions. Luxora Villa is nestled in a quiet, premier lane in Pereybere, Grand Baie.",
  },
  {
    q: "Why is Luxora Villa the ultimate choice for a holiday villa in Mauritius?",
    a: "Luxora Villa is the ultimate holiday villa in Mauritius, combining the space and seclusion of a private 3-bedroom home with the premium comforts of a high-end resort. Rated 9.2/10 ('Superb') on Booking.com and 5.0/5 on Google, the villa features air conditioning, a luxury kitchen, secure dual-space private parking, a pristine private pool and a jacuzzi bath, located about 8 minutes from Grand Baie's best attractions.",
  },
  {
    q: "Is a private pool villa in Mauritius suitable for families and couples?",
    a: "Absolutely. Private pool villas in Mauritius like Luxora Villa offer safe, private recreation spaces for children, and complete romantic seclusion for couples. Luxora Villa sleeps up to 6 guests comfortably across 3 spacious bedrooms, complete with smart home devices, premium kitchen amenities, and a fully gated private garden.",
  },
  {
    q: "What is the distance between Grand Baie beaches and Luxora Villa?",
    a: "Pereybere Beach is a 6-minute drive from Luxora Villa and Grand Baie's public beach is about 8 minutes away. Cap Malheureux and its red-roofed church are only 5 minutes away and Bain Boeuf beach is about 8 minutes.",
  },
  {
    q: "Can I book Luxora Villa directly to get the best rates?",
    a: "Yes, you can secure the absolute lowest rates by booking directly. Simply check our live availability calendar and message the host on WhatsApp. We also maintain a verified listing on Booking.com for flexible payment and cancellation options.",
  },
  {
    q: "How much does it cost to rent Luxora Villa?",
    a: "The price depends on your dates and how long you stay, as rates vary through the year. Pick your check-in and check-out dates on the availability calendar or send them through the quote form, and the host replies with the exact price for your stay. Booking direct with the host avoids third-party booking fees.",
  },
  {
    q: "Is there a minimum stay at Luxora Villa?",
    a: "Yes, the minimum stay at Luxora Villa is 2 nights, all year round. Check-in is from 15:00 and check-out is by 11:00. Pick your dates on the availability calendar and the host confirms them on WhatsApp.",
  },
  {
    q: "What are the check-in and check-out times at Luxora Villa?",
    a: "Check-in is from 15:00 and check-out is by 11:00. The host welcomes you in person on arrival. Early arrival or late departure can be requested and depends on the bookings before and after your stay.",
  },
  {
    q: "What is included when you rent Luxora Villa?",
    a: "Luxora Villa is a self-catering villa. You get exclusive use of the whole house, private pool, jacuzzi and rooftop terrace, plus bed linen and towels, a fully equipped kitchen, WiFi, air conditioning and private parking. Housekeeping during the stay and a chef are not included. The tourist fee is collected at check-in.",
  },
  {
    q: "Are pets allowed at Luxora Villa?",
    a: "No, pets are not allowed at Luxora Villa.",
  },
  {
    q: "Is Luxora Villa suitable for babies and toddlers?",
    a: "Yes. A cot and a high chair are available on request. Tell the host when you send your dates so they are ready on arrival.",
  },
  {
    q: "Is airport transfer available from SSR Airport to Grand Baie?",
    a: "Yes, private airport transfers can be pre-arranged for guests. The drive from Sir Seewoosagur Ramgoolam International Airport (MRU) to Grand Baie is around 75 minutes. Booking a private transfer in advance is highly recommended over hailing a terminal taxi.",
  },
];

export const faqsFr: { q: string; a: string }[] = [
  {
    q: "Comment louer une villa de luxe à l'Île Maurice avec piscine privée ?",
    a: "Pour louer une villa de luxe à l'Île Maurice, vous pouvez réserver directement auprès de propriétaires indépendants comme Luxora Villa pour éviter les frais de plateforme, ou passer par des sites de confiance comme Booking.com. Luxora Villa est une villa de 3 chambres entièrement privée à Grand Baie, comprenant une piscine privée, un jacuzzi et un toit-terrasse.",
  },
  {
    q: "Luxora Villa est-elle une villa individuelle ou fait-elle partie d'une résidence ?",
    a: "Luxora Villa est une villa individuelle, louée en totalité. C'est une maison à étage dans une rue résidentielle calme de Pereybère, avec son propre jardin, son portail et son parking. Il n'y a aucun autre client sur place et rien n'est partagé : la maison, la piscine, le jardin et le toit-terrasse sont à vous seuls pendant tout le séjour.",
  },
  {
    q: "La piscine de Luxora Villa est-elle privée ?",
    a: "Oui. La piscine est privée et réservée à votre groupe. Elle se trouve dans le jardin de la villa, entourée par le mur du jardin, avec des transats, une table pour manger dehors et un salon ombragé, et le salon comme la chambre principale donnent directement sur l'eau. Le jacuzzi est une baignoire balnéo dans l'une des salles de bains, pas un spa extérieur.",
  },
  {
    q: "Combien de chambres et de lits compte Luxora Villa ?",
    a: "Luxora Villa compte 3 chambres climatisées et accueille jusqu'à 6 personnes. Deux chambres ont un lit king-size et une a un lit queen-size. La chambre principale, au rez-de-chaussée, a sa salle de bains privative et donne sur la piscine, et la villa dispose de 2 salles de bains plus un WC séparé.",
  },
  {
    q: "Quel est le meilleur endroit pour séjourner dans une villa à l'Île Maurice ?",
    a: "Le nord de l'Île Maurice, en particulier Grand Baie et Pereybère, est le lieu de séjour idéal. Cette région offre le climat le plus chaud et le plus abrité de l'île, de superbes plages (Pereybère, Bain Bœuf, Cap Malheureux), de nombreux restaurants et commerces, et un accès direct aux excursions vers les îles du Nord. Luxora Villa est idéalement située dans une rue calme à Pereybère.",
  },
  {
    q: "Pourquoi choisir Luxora Villa pour vos vacances à l'Île Maurice ?",
    a: "Luxora Villa est la villa de vacances idéale à l'Île Maurice, alliant l'intimité d'une maison privée de 3 chambres au confort d'un hébergement haut de gamme. Notée 9,2/10 (« Fabuleux ») sur Booking.com et 5,0/5 sur Google, la villa propose la climatisation, une cuisine moderne, un parking privé sécurisé, une piscine et un jacuzzi privés, à environ 8 minutes de Grand Baie.",
  },
  {
    q: "Une villa avec piscine privée à l'Île Maurice convient-elle aux familles et aux couples ?",
    a: "Tout à fait. Les villas avec piscine privée à l'Île Maurice offrent un espace de jeu sécurisé et exclusif pour les enfants, ainsi qu'une intimité totale pour les couples. Luxora Villa peut accueillir confortablement jusqu'à 6 personnes avec 3 chambres spacieuses, un système de maison intelligente et un jardin clos privatif.",
  },
  {
    q: "Quelle est la distance entre les plages de Grand Baie et Luxora Villa ?",
    a: "La plage de Pereybère est à 6 minutes de route de la villa et la plage principale de Grand Baie à environ 8 minutes. Cap Malheureux et son église au toit rouge sont à seulement 5 minutes et la plage de Bain Bœuf à environ 8 minutes.",
  },
  {
    q: "Est-il possible de réserver Luxora Villa en direct pour obtenir de meilleurs tarifs ?",
    a: "Oui, vous bénéficiez des meilleurs tarifs garantis en réservant directement. Consultez notre calendrier de disponibilité en temps réel et contactez l'hôte par WhatsApp. Notre villa est également disponible sur Booking.com avec de nombreux avis vérifiés.",
  },
  {
    q: "Combien coûte la location de Luxora Villa ?",
    a: "Le prix dépend de vos dates et de la durée du séjour, car les tarifs varient au fil de l'année. Choisissez vos dates d'arrivée et de départ sur le calendrier des disponibilités ou envoyez-les via le formulaire de devis, et l'hôte vous répond avec le prix exact de votre séjour. En réservant en direct, vous évitez les frais des plateformes.",
  },
  {
    q: "Y a-t-il une durée minimum de séjour à Luxora Villa ?",
    a: "Oui, le séjour minimum à Luxora Villa est de 2 nuits, toute l'année. L'arrivée se fait à partir de 15h et le départ avant 11h. Choisissez vos dates sur le calendrier des disponibilités et l'hôte vous les confirme sur WhatsApp.",
  },
  {
    q: "Quelles sont les heures d'arrivée et de départ à Luxora Villa ?",
    a: "L'arrivée se fait à partir de 15h et le départ avant 11h. L'hôte vous accueille en personne à votre arrivée. Une arrivée anticipée ou un départ tardif peuvent être demandés, selon les réservations avant et après votre séjour.",
  },
  {
    q: "Qu'est-ce qui est inclus dans la location de Luxora Villa ?",
    a: "Luxora Villa est une villa en gestion libre. Vous profitez seul de toute la maison, de la piscine privée, du jacuzzi et du toit-terrasse, avec le linge de lit et les serviettes, une cuisine entièrement équipée, le WiFi, la climatisation et un parking privé. Le ménage pendant le séjour et un chef ne sont pas inclus. La taxe touristique est perçue à l'arrivée.",
  },
  {
    q: "Les animaux sont-ils acceptés à Luxora Villa ?",
    a: "Non, les animaux ne sont pas acceptés à Luxora Villa.",
  },
  {
    q: "Luxora Villa convient-elle aux bébés et aux jeunes enfants ?",
    a: "Oui. Un lit bébé et une chaise haute sont disponibles sur demande. Signalez-le à l'hôte en envoyant vos dates pour qu'ils soient prêts à votre arrivée.",
  },
  {
    q: "Un service de transfert est-il disponible de l'aéroport à Grand Baie ?",
    a: "Oui, un transfert privé en taxi peut être organisé sur demande. Le trajet depuis l'aéroport international Sir Seewoosagur Ramgoolam (MRU) jusqu'à Grand Baie prend environ 75 minutes. Il est vivement conseillé de réserver à l'avance pour un tarif fixe.",
  },
];

export default function FAQ() {
  const { t, lang } = useLang();
  const items = lang === "fr" ? faqsFr : faqs;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-12 sm:py-20 bg-white scroll-mt-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-luxury-gold text-sm font-semibold tracking-widest uppercase mb-2">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-4">
            {t(
              "Frequently asked questions about our villa in Mauritius",
              "Questions fréquentes sur notre villa à l'Île Maurice",
            )}
          </h2>
        </div>
        <div className="space-y-3">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`bg-luxury-beige/50 border border-luxury-beige rounded-lg transition-shadow ${
                  isOpen ? "shadow-md" : ""
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="w-full cursor-pointer flex items-center justify-between gap-4 p-4 sm:p-5 text-left font-serif font-semibold text-luxury-dark text-base sm:text-lg"
                >
                  <span>{f.q}</span>
                  <span
                    className={`shrink-0 text-luxury-gold text-2xl leading-none transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  id={`faq-panel-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 sm:px-5 sm:pb-5 text-sm sm:text-base text-gray-700 leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
