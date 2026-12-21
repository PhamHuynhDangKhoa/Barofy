import { useState } from "react";
import { AddressRequest, AddressResponse, EMPTY_ADDRESS_FORM } from "@/types/address";
import { addressSchema } from "@/validators/address";
import { useCreateAddress, useUpdateAddress } from "@/hooks/useAddresses";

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

  const { createAddress, isCreating } = useCreateAddress();
  const { updateAddress, isUpdating } = useUpdateAddress();
  const isSaving = isCreating || isUpdating;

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
    if (!validate() || isSaving) return;

    const payload: AddressRequest = {
      label: form.label.trim(),
      fullName: form.fullName.trim(),
      phoneNumber: form.phoneNumber.trim(),
      streetAddress: form.streetAddress.trim(),
      ward: form.ward.trim(),
      state: form.state.trim(),
      city: form.city.trim(),
      zipCode: form.zipCode?.trim() || undefined,
      isDefault: form.isDefault,
    };

    if (initialData?.id) {
      updateAddress({ id: initialData.id, data: payload }, { onSuccess: onClose });
    } else {
      createAddress(payload, { onSuccess: onClose });
    }
  };

  return {
    form,
    errors,
    isSaving,
    updateField,
    handleSave,
    resetForm,
  };
}
