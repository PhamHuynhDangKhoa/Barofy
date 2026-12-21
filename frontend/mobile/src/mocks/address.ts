import { AddressResponse } from "@/types/address";

export const MOCK_ADDRESSES: AddressResponse[] = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Alex Nguyen",
    phoneNumber: "0901234567",
    streetAddress: "123 Nguyen Hue Street",
    ward: "Ben Nghe Ward",
    state: "District 1",
    city: "Ho Chi Minh City",
    zipCode: "700000",
    isDefault: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "addr-2",
    label: "Office",
    fullName: "Alex Nguyen",
    phoneNumber: "0987654321",
    streetAddress: "Landmark 81, 720A Dien Bien Phu",
    ward: "Ward 22",
    state: "Binh Thanh District",
    city: "Ho Chi Minh City",
    zipCode: "700000",
    isDefault: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
