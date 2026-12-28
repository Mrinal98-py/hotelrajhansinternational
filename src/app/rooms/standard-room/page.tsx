import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PublicLayout from "@/components/PublicLayout";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getCanonicalUrl, HOTEL_INFO, generateRoomSchema, generateFaqSchema } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import {
  Bed,
  Users,
  CheckCircle2,
  CalendarCheck,
  Phone,
  ShieldCheck,
  Tv,
  Wifi,
  Wind,
  Briefcase,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Standard Rooms in Bhagalpur | Hotel Rajhans International",
  description:
    "Book Standard Rooms at Hotel Rajhans International, Bhagalpur. Clean, comfortable budget accommodation with air conditioning, LED TV, free Wi-Fi, and 24/7 room service at MG Road.",
  alternates: {
    canonical: getCanonicalUrl("/rooms/standard-room"),
  },
  openGraph: {
    title: "Standard Rooms in Bhagalpur | Hotel Rajhans International",
    description:
      "Comfortable air-conditioned standard accommodation with high-speed Wi-Fi, television, and round-the-clock room service in Bhagalpur, Bihar.",
    url: getCanonicalUrl("/rooms/standard-room"),
    type: "website",
    images: [
      {
        url: `${HOTEL_INFO.url}/images/standard/Standard001.jpg`,
        width: 1200,
        height: 800,
        alt: "Standard Room Interior Hotel Rajhans International Bhagalpur",
      },
    ],
  },
};

const ROOM_GALLERY = [
  { src: "/images/standard/Standard001.jpg", alt: "Standard Room Queen Bed and Linens Bhagalpur" },
  { src: "/images/standard/Standard002.jpg", alt: "Standard Room Ambient Lighting and Seating" },
  { src: "/images/standard/Standard003.jpg", alt: "Standard Room Room Interior Full Perspective" },
  { src: "/images/standard/Standard004.jpg", alt: "Standard Room Desk and In-Room Amenities" },
];

const ROOM_FAQS = [
  {
    question: "What is the tariff for a Standard Room at Hotel Rajhans International?",
    answer:
      "The Standard Room is priced at ₹2,699 per night for single occupancy and ₹3,299 per night for double occupancy (12% GST extra). Direct bookings include complimentary high-speed Wi-Fi.",
  },
  {
    question: "Which room numbers are in the Standard Room category?",
    answer:
      "Our Standard Room inventory comprises 6 dedicated physical rooms: Room 101 (Floor 1), Rooms 201, 211, 212, 214 (Floor 2), and Room 301 (Floor 3).",
  },
  {
    question: "What amenities are included in the Standard Room?",
    answer:
      "Every Standard Room features a comfortable bed, study table, climate control air conditioning, LED TV with satellite channels, wardrobe, complimentary Wi-Fi, and an attached washroom with 24/7 hot and cold water.",
  },
  {
    question: "What are the check-in and check-out timings for the Standard Room?",
    answer:
      "Standard check-in time is 12:00 PM and check-out time is 11:00 AM. Early check-in or late check-out is subject to room availability upon request at the front desk.",
  },
  {
    question: "Is room service available in the Standard Room?",
    answer:
      "Yes, 24-hour room service is available. Guests can order freshly prepared dishes from Takshshila Restaurant directly to their room.",
  },
];

export default async function StandardRoomPage() {
  let dbRoom: any = null;
  try {
    dbRoom = await prisma.room.findFirst({
      where: { type: "STANDARD" },
      include: { amenities: true },
    });
  } catch (err) {
    console.error("DB Room Fetch Error:", err);
  }

  const singlePrice = dbRoom?.basePriceSingle ?? 2699;
  const doublePrice = dbRoom?.basePriceDouble ?? 3299;
  const amenitiesList =
    dbRoom?.amenities?.map((a: any) => a.amenityName) || [
      "Comfort Bed",
      "Study Table",
      "Air Conditioning",
      "LED TV",
      "Free Wi-Fi",
      "Wardrobe",
      "Attached Bathroom",
    ];

  const roomSchema = generateRoomSchema({
    name: "Standard Room",
    description:
      "Comfortable and budget-friendly accommodation with air conditioning, LED TV, free Wi-Fi, and 24/7 room service at Hotel Rajhans International, Bhagalpur.",
    url: "/rooms/standard-room",
    image: "/images/standard/Standard001.jpg",
    priceSingle: singlePrice,
    priceDouble: doublePrice,
    occupancy: 2,
    bedType: "Comfort Bed",
    amenities: amenitiesList,
  });

  const faqSchema = generateFaqSchema(ROOM_FAQS);

  return (
    <PublicLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roomSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-transparent via-brown-900 to-transparent text-cream py-10 px-6 border-b border-gold-400/20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-3">
            <Breadcrumbs
              items={[
                { name: "Rooms & Suites", url: "/rooms" },
                { name: "Standard Room", url: "/rooms/standard-room" },
              ]}
              currentUrl="/rooms/standard-room"
            />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] font-mono text-cream-soft/90 font-bold block mb-1">
                Essential Comfort & Best Value
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Standard Rooms in Bhagalpur
              </h1>
              <p className="text-xs sm:text-sm text-cream-soft/90 mt-2 max-w-xl">
                Peaceful, clean, and air-conditioned accommodation with prompt service at Kachari Chowk, MG Road.
              </p>
            </div>

            <div className="bg-cream/10 border border-gold-400/30 rounded-2xl p-4 backdrop-blur-md flex items-center gap-6">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-gold-600 block">
                  Tariff (Excl. GST)
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-white">
                    ₹{singlePrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-cream-soft">/ Single</span>
                </div>
                <div className="text-[11px] text-cream-soft/90">
                  ₹{doublePrice.toLocaleString("en-IN")} / Double Occupancy
                </div>
              </div>

              <Link
                href="/booking?room=standard"
                className="px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-brown-950 font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-1.5 shadow-sm"
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                <span>Book Room</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Grid */}
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-sm">
            <Image
              src={ROOM_GALLERY[0].src}
              alt={ROOM_GALLERY[0].alt}
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4">
            {ROOM_GALLERY.slice(1, 3).map((img, idx) => (
              <div key={idx} className="relative h-38 sm:h-46 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Details & Specifications */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Description */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brown-950 mb-3">
                Smart Accommodation with Quality Amenities
              </h2>
              <p className="text-sm text-brown-800/90 leading-relaxed mb-4">
                The Standard Room category at Hotel Rajhans International offers an economical,
                reliable choice for solo travelers, business transit guests, and couples seeking comfortable
                lodging in central Bhagalpur.
              </p>
              <p className="text-sm text-brown-800/90 leading-relaxed">
                Covering 6 key physical units across our 3 floors (Rooms 101, 201, 211, 212, 214, and 301),
                every Standard Room comes equipped with silent air conditioning, comfortable bedding, study table,
                LED satellite TV, and attached modern washrooms. Enjoy complimentary high-speed Wi-Fi and 24-hour room
                service from Takshshila Restaurant.
              </p>
            </div>

            {/* Key Amenities */}
            <div className="bg-cream-soft rounded-2xl border border-brown-900/10 p-6 sm:p-8">
              <h3 className="font-serif text-lg font-bold text-brown-950 mb-4">
                Standard Room Amenities & Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-brown-900">
                {amenitiesList.map((item: string, i: number) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0" />
                  <span className="font-medium">Complimentary High-Speed Wi-Fi</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0" />
                  <span className="font-medium">24/7 Room Service & Dining</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0" />
                  <span className="font-medium">Secure Monitored On-site Parking</span>
                </div>
              </div>
            </div>

            {/* Room Specifications Table */}
            <div>
              <h3 className="font-serif text-lg font-bold text-brown-950 mb-3">
                Room Specifications
              </h3>
              <div className="bg-white rounded-xl border border-brown-900/10 overflow-hidden text-xs sm:text-sm">
                <div className="grid grid-cols-2 p-3.5 border-b border-brown-900/10">
                  <span className="font-semibold text-brown-700">Bed Configuration</span>
                  <span className="text-brown-950">Comfort Queen Bed</span>
                </div>
                <div className="grid grid-cols-2 p-3.5 border-b border-brown-900/10 bg-cream/30">
                  <span className="font-semibold text-brown-700">Maximum Occupancy</span>
                  <span className="text-brown-950">2 Adults (+ 1 Child under 6)</span>
                </div>
                <div className="grid grid-cols-2 p-3.5 border-b border-brown-900/10">
                  <span className="font-semibold text-brown-700">Room Numbers</span>
                  <span className="text-brown-950 font-mono">101, 201, 211, 212, 214, 301</span>
                </div>
                <div className="grid grid-cols-2 p-3.5 border-b border-brown-900/10 bg-cream/30">
                  <span className="font-semibold text-brown-700">Bathroom</span>
                  <span className="text-brown-950">Attached Private Bathroom with Shower</span>
                </div>
                <div className="grid grid-cols-2 p-3.5 border-b border-brown-900/10">
                  <span className="font-semibold text-brown-700">Air Conditioning</span>
                  <span className="text-brown-950">Individual Remote Climate Control</span>
                </div>
                <div className="grid grid-cols-2 p-3.5 border-b border-brown-900/10 bg-cream/30">
                  <span className="font-semibold text-brown-700">Workstation</span>
                  <span className="text-brown-950">Study Table & Chair</span>
                </div>
                <div className="grid grid-cols-2 p-3.5">
                  <span className="font-semibold text-brown-700">Check-in / Check-out</span>
                  <span className="text-brown-950">12:00 PM Check-in / 11:00 AM Check-out</span>
                </div>
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div className="pt-4">
              <h3 className="font-serif text-xl font-bold text-brown-950 mb-4">
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                {ROOM_FAQS.map((faq, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-5 rounded-xl bg-cream-soft border border-brown-900/10 space-y-1.5"
                  >
                    <h4 className="font-semibold text-sm text-brown-950">{faq.question}</h4>
                    <p className="text-xs sm:text-sm text-brown-800/90 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar CTA & Related Rooms */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Quick Reservation Card */}
            <div className="bg-cream-soft border border-gold-400/30 rounded-2xl p-6 shadow-sm sticky top-24">
              <span className="text-[10px] uppercase font-mono tracking-widest text-brown-700 font-bold block mb-1">
                Direct Hotel Booking
              </span>
              <h3 className="font-serif text-xl font-bold text-brown-950 mb-2">
                Reserve Standard Room
              </h3>
              <p className="text-xs text-brown-700 mb-4">
                Best price guarantee with zero booking convenience charges. Instant confirmation.
              </p>

              <div className="p-4 bg-white rounded-xl border border-brown-900/10 mb-5 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-brown-600">Single Occupancy:</span>
                  <span className="font-bold text-brown-950">₹{singlePrice.toLocaleString("en-IN")} / night</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brown-600">Double Occupancy:</span>
                  <span className="font-bold text-brown-950">₹{doublePrice.toLocaleString("en-IN")} / night</span>
                </div>
                <div className="flex justify-between text-[11px] text-brown-500 pt-1 border-t border-brown-900/5">
                  <span>Taxes:</span>
                  <span>12% GST applicable</span>
                </div>
              </div>

              <Link
                href="/booking?room=standard"
                className="w-full py-3 rounded-xl bg-brown-900 hover:bg-brown-800 text-cream font-bold text-xs uppercase tracking-wider text-center block shadow-sm transition-colors mb-3"
              >
                Proceed to Booking
              </Link>

              <a
                href={`tel:${HOTEL_INFO.telephone}`}
                className="w-full py-2.5 rounded-xl border border-brown-900/30 hover:bg-brown-900/5 text-brown-900 font-semibold text-xs text-center block transition-colors"
              >
                Call Front Desk: {HOTEL_INFO.telephone}
              </a>

              {/* Related Rooms */}
              <div className="mt-8 pt-6 border-t border-brown-900/10">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brown-900 mb-3">
                  Other Room Categories
                </h4>
                <div className="space-y-3">
                  <Link
                    href="/rooms/ac-executive"
                    className="p-3 rounded-xl bg-white border border-brown-900/10 hover:border-gold-400 block transition-colors"
                  >
                    <div className="font-semibold text-xs text-brown-950">AC Executive Room</div>
                    <div className="text-[11px] text-brown-600">Executive desk & corporate comfort</div>
                  </Link>
                  <Link
                    href="/rooms/ac-deluxe"
                    className="p-3 rounded-xl bg-white border border-brown-900/10 hover:border-gold-400 block transition-colors"
                  >
                    <div className="font-semibold text-xs text-brown-950">AC Deluxe Room</div>
                    <div className="text-[11px] text-brown-600">Pocket-spring bed & extra space</div>
                  </Link>
                  <Link
                    href="/rooms/royal-suite"
                    className="p-3 rounded-xl bg-white border border-brown-900/10 hover:border-gold-400 block transition-colors"
                  >
                    <div className="font-semibold text-xs text-brown-950">Royal Suite</div>
                    <div className="text-[11px] text-brown-600">Living room, 2 washrooms & fridge</div>
                  </Link>
                </div>
                <Link
                  href="/rooms"
                  className="mt-4 pt-3 border-t border-brown-900/10 text-xs font-semibold text-brown-800 hover:text-brown-950 inline-flex items-center gap-1.5 hover:underline"
                >
                  <ArrowRight className="h-3 w-3 text-gold-600" />
                  <span>View All Rooms Overview</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PublicLayout>
  );
}
