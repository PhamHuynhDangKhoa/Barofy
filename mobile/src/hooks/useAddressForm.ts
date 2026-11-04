import { useState } from "react";
import Toast from "react-native-toast-message";
import { AddressRequest, AddressResponse, EMPTY_ADDRESS_FORM } from "@/types/address";
import { addressSchema } from "@/validators/address";

interface UseAddressFormProps {
  initialData?: AddressResponse | null;
  onClose: () => void;
}

export type AddressFormErrors = Partial<Record<keyof AddressRequest, string>>;

const getInitialForm = (data?: AddressResponse | null): AddressRequest =>
  data ? { ...EMPTY_ADDRESS_FORM, ...data, zipCode: data.zipCode || "" } : EMPTY_ADDRESS_FORM;

export function useAddressForm({ initialData, onClose }: UseAddressFormProps) {
  const [form, setForm] = useState<AddressRequest>(() => getInitialForm(initialData));
  const [errors, setErrors] = useState<AddressFormErrors>({});

  const resetForm = () => {
    setForm(getInitialForm(initialData));
    setErrors({});
  };

  const updateField = (key: keyof AddressRequest, value: string | boolean | undefined) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSelectPreset = (preset: string) => {
    updateField("label", preset === "Other" ? "" : preset);
  };

  const validate = (): boolean => {
    const result = addressSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as string;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSave = () => {
    if (!validate()) return;

    Toast.show({
      type: "success",
      text1: initialData ? "Address Updated" : "Address Added",
      text2: initialData
        ? "Shipping address has been updated"
        : "New shipping address added successfully",
    });
    onClose();
  };

  const activePreset =
    form.label === "Home" ? "Home" : form.label === "Office" ? "Office" : "Other";

  return {
    form,
    errors,
    activePreset,
    updateField,
    handleSelectPreset,
    handleSave,
    resetForm,
  };
}
