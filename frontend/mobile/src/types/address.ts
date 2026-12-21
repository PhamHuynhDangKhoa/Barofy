export interface AddressResponse {
  id: string;
  label: string;
  fullName: string;
  phoneNumber: string;
  streetAddress: string;
  ward: string;
  state: string;
  city: string;
  zipCode?: string;
  isDefault: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AddressRequest {
  label: string;
  fullName: string;
  phoneNumber: string;
  streetAddress: string;
  ward: string;
  state: string;
  city: string;
  zipCode?: string;
  isDefault?: boolean;
}

export const EMPTY_ADDRESS_FORM: AddressRequest = {
  label: "",
  fullName: "",
  phoneNumber: "",
  streetAddress: "",
  ward: "",
  state: "",
  city: "",
  zipCode: "",
  isDefault: false,
};
