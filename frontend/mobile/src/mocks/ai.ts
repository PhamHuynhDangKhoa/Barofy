import { Ionicons } from "@expo/vector-icons";
import { RagChatResponse, RagOrderCardResponse, RagProductCardResponse } from "@/types/ai";

export interface AiQuickPrompt {
  id: string;
  label: string;
  prompt: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export const AI_QUICK_PROMPTS: AiQuickPrompt[] = [
  {
    id: "policy",
    label: "Bảo hành & đổi trả",
    prompt: "Chính sách bảo hành và đổi trả của Barofy như thế nào?",
    icon: "shield-checkmark-outline",
  },
  {
    id: "product",
    label: "Tai nghe chống ồn",
    prompt: "Gợi ý cho mình vài mẫu tai nghe chống ồn tốt tầm 2-5 triệu",
    icon: "headset-outline",
  },
  {
    id: "order",
    label: "Đơn hàng của tôi",
    prompt: "Kiểm tra giúp mình tình trạng các đơn hàng gần đây",
    icon: "receipt-outline",
  },
  {
    id: "shipping",
    label: "Phí vận chuyển",
    prompt: "Phí vận chuyển và điều kiện freeship như thế nào?",
    icon: "car-outline",
  },
];

const MOCK_AI_PRODUCTS: RagProductCardResponse[] = [
  {
    id: "mock-prod-1",
    name: "Sony WH-1000XM5 Wireless ANC",
    price: 6490000,
    stock: 14,
    status: "IN_STOCK",
    imageUrl:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    reviewsCount: 128,
    categoryName: "Âm thanh",
  },
  {
    id: "mock-prod-2",
    name: "Apple AirPods Pro 2 (USB-C)",
    price: 5390000,
    stock: 4,
    status: "LOW_STOCK",
    imageUrl:
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    reviewsCount: 215,
    categoryName: "Âm thanh",
  },
  {
    id: "mock-prod-3",
    name: "Keychron K2 Pro QMK/VIA",
    price: 2490000,
    stock: 0,
    status: "OUT_OF_STOCK",
    imageUrl:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    reviewsCount: 84,
    categoryName: "Bàn phím",
  },
];

const MOCK_AI_ORDERS: RagOrderCardResponse[] = [
  {
    id: "mock-order-1",
    orderNumber: "BRF-20261210-0842",
    status: "SHIPPED",
    paymentStatus: "PAID",
    totalAmount: 6490000,
    totalItems: 1,
    firstItemName: "Sony WH-1000XM5 Wireless ANC",
    firstItemImage:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=600&q=80",
    createdAt: "2026-12-10T08:30:00.000Z",
  },
  {
    id: "mock-order-2",
    orderNumber: "BRF-20261202-0519",
    status: "DELIVERED",
    paymentStatus: "PAID",
    totalAmount: 1850000,
    totalItems: 2,
    firstItemName: "Anker 737 PowerCore 24K",
    firstItemImage:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80",
    createdAt: "2026-12-02T14:15:00.000Z",
  },
];

export function getMockAiResponse(rawMessage: string): RagChatResponse {
  const query = rawMessage.trim().toLowerCase();

  // Case 1: Order tracking
  if (
    query.includes("đơn hàng") ||
    query.includes("đơn") ||
    query.includes("giao tới đâu") ||
    query.includes("order")
  ) {
    return {
      reply:
        "Mình đã kiểm tra lịch sử mua hàng gần nhất của bạn:\n\n- **#BRF-20261210-0842**: Đang vận chuyển, đã thanh toán.\n- **#BRF-20261202-0519**: Đã giao hàng thành công.\n\nBạn có thể chạm trực tiếp vào thẻ đơn hàng bên dưới để xem tiến trình chi tiết nhé!",
      suggestedProducts: [],
      suggestedOrders: MOCK_AI_ORDERS,
    };
  }

  // Case 2: Shipping policy
  if (
    query.includes("ship") ||
    query.includes("vận chuyển") ||
    query.includes("giao hàng") ||
    query.includes("phí")
  ) {
    return {
      reply:
        "Chính sách vận chuyển hiện tại của **Barofy**:\n\n- **Xử lý đơn hàng:** Bàn giao đơn vị vận chuyển trong vòng **24 giờ**.\n- **Giảm 50% phí ship** cho đơn hàng đạt mốc ưu đãi.\n- **Miễn phí vận chuyển 100%** cho đơn hàng đạt ngưỡng Freeship (hiển thị trực tiếp tại Giỏ hàng).",
      suggestedProducts: [],
      suggestedOrders: [],
    };
  }

  // Case 3: Warranty & Return policy
  if (
    query.includes("bảo hành") ||
    query.includes("đổi trả") ||
    query.includes("chính sách") ||
    query.includes("hoàn tiền")
  ) {
    return {
      reply:
        "Barofy áp dụng chính sách hậu mãi minh bạch cho toàn bộ thiết bị chính hãng:\n\n- **Đổi trả trong 7 ngày:** Miễn phí đổi mới nếu sản phẩm có lỗi từ nhà sản xuất.\n- **Bảo hành chính hãng:** Từ **12–24 tháng** tùy nhóm thiết bị theo hóa đơn điện tử VAT.\n- Cần tra cứu số Serial cụ thể? Bạn có thể liên hệ **support@barofy.vn** nhé.",
      suggestedProducts: [],
      suggestedOrders: [],
    };
  }

  // Case 4: Product search & recommendation
  if (
    query.includes("tai nghe") ||
    query.includes("bàn phím") ||
    query.includes("sản phẩm") ||
    query.includes("gợi ý") ||
    query.includes("mua") ||
    query.includes("giá")
  ) {
    return {
      reply:
        "Dưới đây là một số mẫu thiết bị nổi bật đang có tại Barofy phù hợp với nhu cầu của bạn:\n\n- **Sony WH-1000XM5:** Chống ồn chủ động hàng đầu, đeo êm cả ngày.\n- **AirPods Pro 2 (USB-C):** Gọn nhẹ, tương thích mượt hệ sinh thái Apple (sắp hết hàng).\n- **Keychron K2 Pro:** Hiện đang tạm hết hàng, bạn có thể lưu vào mục Yêu thích nhé.",
      suggestedProducts: MOCK_AI_PRODUCTS,
      suggestedOrders: [],
    };
  }

  // Default helpful response
  return {
    reply:
      "Chào bạn! Mình là **Barofy AI**. Mình có thể hỗ trợ bạn:\n\n- **Tư vấn & tìm kiếm sản phẩm** theo nhu cầu và ngân sách.\n- **Tra cứu đơn hàng** gần nhất của bạn.\n- **Giải đáp chính sách** bảo hành, đổi trả và vận chuyển.\n\nBạn đang quan tâm đến sản phẩm hay thông tin nào?",
    suggestedProducts: [],
    suggestedOrders: [],
  };
}
