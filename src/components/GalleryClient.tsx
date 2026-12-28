"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Images,
} from "lucide-react";

export interface GalleryPhoto {
  src: string;
  category: "all" | "executive" | "deluxe" | "royal" | "dormitory" | "restaurant" | "hotel" | "facilities" | "parlour";
  categoryLabel: string;
  alt: string;
  title: string;
  aspect?: "wide" | "tall" | "square";
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  // AC Executive (3 unique photos)
  {
    src: "/images/executive/Room-001.jpg",
    category: "executive",
    categoryLabel: "AC Executive",
    alt: "AC Executive room window view with seating chairs, table and work desk",
    title: "Executive Room Seating & Window View",
    aspect: "wide",
  },
  {
    src: "/images/executive/Room-005.jpg",
    category: "executive",
    categoryLabel: "AC Executive",
    alt: "AC Executive twin beds with padded headboards and decorative wallpaper",
    title: "AC Executive Twin Beds",
    aspect: "wide",
  },
  {
    src: "/images/executive/Room-006.jpg",
    category: "executive",
    categoryLabel: "AC Executive",
    alt: "AC Executive room layout showing split air conditioner and dressing mirror",
    title: "Executive Twin Bed Layout & Split AC",
    aspect: "wide",
  },

  // AC Deluxe (2 unique photos)
  {
    src: "/images/deluxe/Delux001.jpg",
    category: "deluxe",
    categoryLabel: "AC Deluxe",
    alt: "AC Deluxe room plush king bed with tufted headboard and natural window light",
    title: "AC Deluxe King Bed",
    aspect: "wide",
  },
  {
    src: "/images/deluxe/Delux003.jpg",
    category: "deluxe",
    categoryLabel: "AC Deluxe",
    alt: "AC Deluxe room interior view with split AC, side table and wooden flooring",
    title: "Deluxe Room Interior & Split AC",
    aspect: "wide",
  },

  // Royal Suite (6 distinct rooms and perspectives)
  {
    src: "/images/suite/SR001.jpg",
    category: "royal",
    categoryLabel: "Royal Suite",
    alt: "Royal Suite master bedroom king-sized bed with towel art and wooden door",
    title: "Royal Suite Master Bedroom",
    aspect: "wide",
  },
  {
    src: "/images/suite/SR005.jpg",
    category: "royal",
    categoryLabel: "Royal Suite",
    alt: "Royal Suite private living lounge with comfortable armchairs and wall artwork",
    title: "Private Living Lounge",
    aspect: "wide",
  },
  {
    src: "/images/suite/SR008.jpg",
    category: "royal",
    categoryLabel: "Royal Suite",
    alt: "Royal Suite dedicated study desk, workstation chair and luggage rack",
    title: "Suite Workstation & Study Desk",
    aspect: "wide",
  },
  {
    src: "/images/suite/SR009.jpg",
    category: "royal",
    categoryLabel: "Royal Suite",
    alt: "Royal Suite handcrafted wooden wardrobe closet and full-length dressing mirror",
    title: "Wooden Wardrobe & Dressing Area",
    aspect: "wide",
  },
  {
    src: "/images/suite/SR004.jpg",
    category: "royal",
    categoryLabel: "Royal Suite",
    alt: "Royal Suite en-suite bathroom with granite vanity counter, mirror and geyser",
    title: "Master Bathroom with Geyser",
    aspect: "tall",
  },
  {
    src: "/images/suite/SR011.jpg",
    category: "royal",
    categoryLabel: "Royal Suite",
    alt: "Royal Suite master bed side angle featuring large picture window",
    title: "Master Bed & Window View",
    aspect: "wide",
  },

  // AC Dormitory (3 unique photos)
  {
    src: "/images/dormitory/DM005.jpg",
    category: "dormitory",
    categoryLabel: "AC Dormitory",
    alt: "AC Dormitory individual partitioned beds with linen, pillows and charging points",
    title: "Individual Partitioned Dormitory Beds",
    aspect: "wide",
  },
  {
    src: "/images/dormitory/DM006.jpg",
    category: "dormitory",
    categoryLabel: "AC Dormitory",
    alt: "Spacious AC Dormitory hall with numbered cubicles and under-bed storage",
    title: "AC Dormitory Hall with Lockers",
    aspect: "wide",
  },
  {
    src: "/images/dormitory/DM0010.jpg",
    category: "dormitory",
    categoryLabel: "AC Dormitory",
    alt: "Rajhans Tower dormitory entrance with 24/7 heavy-duty power backup generator",
    title: "Rajhans Tower & Power Facility",
    aspect: "wide",
  },

  // Takshshila Restaurant (4 distinct dining perspectives)
  {
    src: "/images/restaurant/R001.jpg",
    category: "restaurant",
    categoryLabel: "Takshshila Restaurant",
    alt: "Takshshila Restaurant main dining hall with leather seating and ambient lighting",
    title: "Takshshila Main Dining Hall",
    aspect: "wide",
  },
  {
    src: "/images/restaurant/R002.jpg",
    category: "restaurant",
    categoryLabel: "Takshshila Restaurant",
    alt: "Takshshila Restaurant private dining booth with foliage accent wall",
    title: "Private Family Dining Booth",
    aspect: "wide",
  },
  {
    src: "/images/restaurant/R005.jpg",
    category: "restaurant",
    categoryLabel: "Takshshila Restaurant",
    alt: "Takshshila Restaurant celebration table setup with balloon decor",
    title: "Celebration & Party Dining Setup",
    aspect: "wide",
  },
  {
    src: "/images/restaurant/R006.jpg",
    category: "restaurant",
    categoryLabel: "Takshshila Restaurant",
    alt: "Reserved long banquet dining table with formal dinner settings",
    title: "Reserved Banquet Dining Table",
    aspect: "wide",
  },

  // Reception & Lobby (3 distinct perspectives)
  {
    src: "/images/reception/Reception007.jpg",
    category: "hotel",
    categoryLabel: "Reception & Lobby",
    alt: "Hotel Rajhans International 24/7 front desk with uniformed reception staff",
    title: "24/7 Front Desk Reception Staff",
    aspect: "wide",
  },
  {
    src: "/images/reception/Reception006.jpg",
    category: "hotel",
    categoryLabel: "Reception & Lobby",
    alt: "Guest arrival waiting lounge with sofa seating, garden window and newspaper stand",
    title: "Guest Arrival Waiting Lounge",
    aspect: "wide",
  },
  {
    src: "/images/reception/Reception005.jpg",
    category: "hotel",
    categoryLabel: "Reception & Lobby",
    alt: "Spacious main hotel lobby hall with visitor seating and reception counter",
    title: "Main Lobby & Visitor Hall",
    aspect: "wide",
  },

  // Facilities & Sweets (2 unique photos)
  {
    src: "/images/ice-cream/ICP001.jpg",
    category: "facilities",
    categoryLabel: "Facilities",
    alt: "Ice and Spice parlour service counter with Amul ice cream freezer and drinks",
    title: "Ice Cream & Beverage Counter",
    aspect: "wide",
  },
  {
    src: "/images/ice-cream/ICP004.jpg",
    category: "facilities",
    categoryLabel: "Facilities",
    alt: "Ice Cream Parlour indoor dining area with wooden tables and decorative lighting",
    title: "Parlour Seating & Dining Area",
    aspect: "wide",
  },

  // Beauty Parlour (3 unique photos)
  {
    src: "/images/parlour/BP002.jpg",
    category: "parlour",
    categoryLabel: "Beauty Parlour",
    alt: "Rajhans Ladies Beauty Parlour reception desk with attendant and service menu",
    title: "Beauty Parlour Reception Desk",
    aspect: "tall",
  },
  {
    src: "/images/parlour/BP011.jpg",
    category: "parlour",
    categoryLabel: "Beauty Parlour",
    alt: "Fully equipped salon floor with styling chairs, hair spa equipment and mirrors",
    title: "Salon Styling Stations & Hair Spa",
    aspect: "wide",
  },
  {
    src: "/images/parlour/BP009.jpg",
    category: "parlour",
    categoryLabel: "Beauty Parlour",
    alt: "Beauty parlour client waiting lounge with comfortable leather sofa",
    title: "Parlour Client Waiting Lounge",
    aspect: "tall",
  },
];

const FILTER_TABS = [
  { id: "all", label: "All Photos" },
  { id: "executive", label: "AC Executive" },
  { id: "deluxe", label: "AC Deluxe" },
  { id: "royal", label: "Royal Suite" },
  { id: "dormitory", label: "AC Dormitory" },
  { id: "restaurant", label: "Takshshila Restaurant" },
  { id: "hotel", label: "Reception & Lobby" },
  { id: "facilities", label: "Facilities" },
  { id: "parlour", label: "Beauty Parlour" },
];

export default function GalleryClient() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const filteredPhotos =
    activeFilter === "all"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeFilter);

  const activeTabLabel =
    FILTER_TABS.find((t) => t.id === activeFilter)?.label || "All Photos";

  const handleFilterChange = (tabId: string) => {
    setActiveFilter(tabId);
    setSelectedPhotoIndex(null);
  };

  const handleOpenLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const handleCloseLightbox = useCallback(() => {
    setSelectedPhotoIndex(null);
  }, []);

  const handleNextPhoto = useCallback(() => {
    setSelectedPhotoIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const handlePrevPhoto = useCallback(() => {
    setSelectedPhotoIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  // Keyboard navigation & scroll lock when lightbox is open
  useEffect(() => {
    if (selectedPhotoIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseLightbox();
      else if (e.key === "ArrowRight") handleNextPhoto();
      else if (e.key === "ArrowLeft") handlePrevPhoto();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedPhotoIndex, handleCloseLightbox, handleNextPhoto, handlePrevPhoto]);

  const currentPhoto =
    selectedPhotoIndex !== null ? filteredPhotos[selectedPhotoIndex] : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      {/* Category Filter Bar */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            const count =
              tab.id === "all"
                ? GALLERY_PHOTOS.length
                : GALLERY_PHOTOS.filter((p) => p.category === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                aria-pressed={isActive}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 border ${
                  isActive
                    ? "bg-brown-950 text-cream-soft border-brown-950 shadow-sm"
                    : "bg-cream-soft/90 border-brown-900/15 text-brown-800 hover:bg-gold-700/40 hover:border-brown-700/35 hover:text-brown-950"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full leading-none ${
                    isActive
                      ? "bg-gold-600/25 text-gold-600"
                      : "bg-brown-900/10 text-brown-700"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs text-brown-700 border-b border-brown-900/10 pb-3 px-1">
          <div className="inline-flex items-center gap-2 font-medium">
            <Images className="h-3.5 w-3.5 text-brown-600" />
            <span>
              Showing <strong className="text-brown-950">{filteredPhotos.length}</strong> of{" "}
              {GALLERY_PHOTOS.length} photos
              {activeFilter !== "all" && (
                <>
                  {" "}
                  in <strong className="text-brown-950">{activeTabLabel}</strong>
                </>
              )}
            </span>
          </div>
          {activeFilter !== "all" && (
            <button
              type="button"
              onClick={() => handleFilterChange("all")}
              className="text-xs font-semibold text-brown-800 hover:text-brown-950 underline underline-offset-4 cursor-pointer"
            >
              Show all
            </button>
          )}
        </div>
      </div>

      {/* Responsive Gallery Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredPhotos.map((photo, idx) => (
            <motion.button
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              key={photo.src}
              onClick={() => handleOpenLightbox(idx)}
              aria-label={`View photo: ${photo.title}`}
              className="group relative text-left bg-brown-950 rounded-2xl overflow-hidden border border-brown-900/15 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer aspect-[4/3] focus:outline-none focus-visible:ring-2 focus-visible:ring-brown-900 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />

              {/* Multi-stop Scrim & High-Contrast Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-brown-950/92 via-brown-950/40 via-45% to-transparent flex flex-col justify-end p-4 sm:p-5">
                <span className="self-start text-[10px] font-mono uppercase tracking-[0.14em] font-semibold text-gold-600 bg-brown-950/75 backdrop-blur-xs border border-gold-600/30 px-2 py-0.5 rounded-md mb-1.5 drop-shadow-xs">
                  {photo.categoryLabel}
                </span>
                <h3 className="font-serif text-[15px] leading-snug font-semibold text-cream-soft group-hover:text-gold-600 transition-colors drop-shadow-sm">
                  {photo.title}
                </h3>
              </div>

              <div className="absolute top-3 right-3 p-2 rounded-xl bg-brown-950/75 backdrop-blur-xs border border-gold-600/30 text-gold-600 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all duration-200 shadow-sm">
                <Maximize2 className="h-3.5 w-3.5" />
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentPhoto && selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleCloseLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={currentPhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brown-950/92 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleCloseLightbox();
              }}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-cream-soft/15 hover:bg-cream-soft/25 border border-cream-soft/20 text-cream-soft transition-colors cursor-pointer z-50"
              aria-label="Close photo viewer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevPhoto();
              }}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-brown-950/80 hover:bg-gold-700 border border-gold-600/35 text-cream-soft hover:text-brown-950 transition-colors cursor-pointer z-50 shadow-lg"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNextPhoto();
              }}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-brown-950/80 hover:bg-gold-700 border border-gold-600/35 text-cream-soft hover:text-brown-950 transition-colors cursor-pointer z-50 shadow-lg"
              aria-label="Next photo"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            <motion.div
              key={currentPhoto.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center justify-center gap-4"
            >
              <div className="relative w-full h-[65vh] sm:h-[72vh] rounded-2xl overflow-hidden bg-brown-950/60 border border-gold-600/20 shadow-2xl">
                <Image
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              <div className="text-center max-w-2xl px-4 space-y-1.5">
                <div className="inline-flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] font-semibold text-gold-600 bg-gold-600/15 border border-gold-600/30 px-2.5 py-0.5 rounded-full">
                    {currentPhoto.categoryLabel}
                  </span>
                  <span className="text-[11px] font-mono text-cream-soft/75">
                    {selectedPhotoIndex + 1} / {filteredPhotos.length}
                  </span>
                </div>
                <p className="font-serif text-lg sm:text-xl font-semibold text-cream-soft">
                  {currentPhoto.title}
                </p>
                <p className="text-xs text-cream-soft/75">{currentPhoto.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
