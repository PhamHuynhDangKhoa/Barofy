export interface HeroBannerItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  badge: string;
  imageUrl: string;
}

export const MOCK_HERO_BANNERS: HeroBannerItem[] = [
  {
    id: "banner-1",
    tag: "SEASON 2026 // DROP 04",
    title: "CYBER STREETWEAR",
    subtitle: "Heavyweight drop-shoulder & boxy cuts",
    badge: "NEW RELEASE",
    imageUrl:
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "banner-2",
    tag: "LIMITED CAPSULE",
    title: "ACID WASH DROPS",
    subtitle: "Vintage distressed streetwear aesthetic",
    badge: "ONLY 50 PCS",
    imageUrl:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "banner-3",
    tag: "TECH UTILITY SERIES",
    title: "TACTICAL NYLON",
    subtitle: "Water-repellent ripstop & modular pockets",
    badge: "EXCLUSIVE",
    imageUrl:
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=80",
  },
];
