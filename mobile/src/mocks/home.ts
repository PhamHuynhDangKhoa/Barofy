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
    tag: "BỘ SƯU TẬP 2026",
    title: "THIẾT BỊ CÔNG NGHỆ",
    subtitle: "Thiết bị chính hãng & phụ kiện thông minh",
    badge: "MỚI RA MẮT",
    imageUrl:
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "banner-2",
    tag: "ƯU ĐÃI GIỚI HẠN",
    title: "ÂM THANH KHÔNG DÂY",
    subtitle: "Tai nghe chống ồn & loa di động chọn lọc",
    badge: "SỐ LƯỢNG CÓ HẠN",
    imageUrl:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "banner-3",
    tag: "PHỤ KIỆN TIỆN ÍCH",
    title: "SETUP TỐI GIẢN",
    subtitle: "Sạc nhanh GaN, bàn phím cơ & phụ kiện văn phòng",
    badge: "CHỌN LỌC",
    imageUrl:
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=80",
  },
];
