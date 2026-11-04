import React from "react";
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Switch,
  TouchableWithoutFeedback,
  Keyboard,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AddressResponse } from "@/types/address";
import { useAddressForm } from "@/hooks/useAddressForm";

interface AddressFormModalProps {
  visible: boolean;
  initialData?: AddressResponse | null;
  onClose: () => void;
}

const PRESET_LABELS: { label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { label: "Home", icon: "home-outline" },
  { label: "Office", icon: "briefcase-outline" },
  { label: "Other", icon: "location-outline" },
];

const getActivePreset = (label: string): string => {
  if (label === "Home" || label === "Office") {
    return label;
  }
  return "Other";
};

export function AddressFormModal({ visible, initialData, onClose }: AddressFormModalProps) {
  const { form, errors, isSaving, updateField, handleSave, resetForm } = useAddressForm({
    initialData,
    onClose,
  });

  const activePreset = getActivePreset(form.label);

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
      onShow={resetForm}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1 justify-end bg-black/70">
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            className="max-h-[85%] rounded-t-[28px] border-t border-white/15 bg-surface shadow-2xl"
          >
            {/* Sheet Handle */}
            <View className="items-center pt-2.5">
              <View className="h-1 w-10 rounded-full bg-zinc-600" />
            </View>

            {/* Header */}
            <View className="flex-row items-center justify-between border-b border-white/5 px-4 pb-3 pt-2">
              <View className="flex-row items-center gap-2">
                <Ionicons name="location" size={17} color="#1DB954" />
                <Text className="text-base font-black tracking-tight text-white">
                  {initialData ? "Edit Address" : "New Address"}
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={onClose}
                className="h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5"
                accessibilityLabel="Close"
              >
                <Ionicons name="close" size={15} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            {/* Form Body ScrollView */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 16 }}
            >
              {/* Address Type & Input Box */}
              <View className="mb-3">
                <Text className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Address Type
                </Text>

                {/* Preset Chips */}
                <View className="flex-row items-center gap-2">
                  {PRESET_LABELS.map((item) => {
                    const isSelected = activePreset === item.label;
                    return (
                      <TouchableOpacity
                        key={item.label}
                        activeOpacity={0.7}
                        onPress={() =>
                          updateField("label", item.label === "Other" ? "" : item.label)
                        }
                        className={`flex-row items-center gap-1.5 rounded-full border px-3 py-1.5 ${
                          isSelected
                            ? "border-primary bg-primary/20"
                            : "border-white/10 bg-black/30"
                        }`}
                      >
                        <Ionicons
                          name={item.icon}
                          size={12}
                          color={isSelected ? "#1DB954" : "#A1A1AA"}
                        />
                        <Text
                          className={`text-xs font-bold ${
                            isSelected ? "text-primary" : "text-zinc-400"
                          }`}
                        >
                          {item.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* Always-visible Label Input */}
                <View className="mt-2">
                  <View
                    className={`flex-row items-center rounded-xl border bg-black/30 px-3 py-2 ${
                      errors.label ? "border-red-500" : "border-white/10"
                    }`}
                  >
                    <Ionicons
                      name="pricetag-outline"
                      size={14}
                      color="#71717A"
                      style={{ marginRight: 6 }}
                    />
                    <TextInput
                      placeholder="Address label (e.g. Home, Office, Gym) *"
                      placeholderTextColor="#71717A"
                      maxLength={50}
                      className="flex-1 text-[13px] text-white"
                      value={form.label}
                      onChangeText={(val) => updateField("label", val)}
                    />
                  </View>
                  {errors.label && (
                    <Text className="mt-1 px-1 text-[10px] text-red-400">{errors.label}</Text>
                  )}
                </View>
              </View>

              {/* Section 1: Contact Details (1 Row, 2 Columns) */}
              <View className="mb-3">
                <Text className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Contact Information
                </Text>
                <View className="flex-row gap-2">
                  {/* Receiver Name */}
                  <View className="flex-1">
                    <View
                      className={`flex-row items-center rounded-xl border bg-black/30 px-3 py-2 ${
                        errors.fullName ? "border-red-500" : "border-white/10"
                      }`}
                    >
                      <Ionicons
                        name="person-outline"
                        size={14}
                        color="#71717A"
                        style={{ marginRight: 6 }}
                      />
                      <TextInput
                        placeholder="Receiver name *"
                        placeholderTextColor="#71717A"
                        maxLength={100}
                        className="flex-1 text-[13px] text-white"
                        value={form.fullName}
                        onChangeText={(val) => updateField("fullName", val)}
                      />
                    </View>
                    {errors.fullName && (
                      <Text className="mt-1 px-1 text-[10px] text-red-400">{errors.fullName}</Text>
                    )}
                  </View>

                  {/* Phone Number */}
                  <View className="flex-1">
                    <View
                      className={`flex-row items-center rounded-xl border bg-black/30 px-3 py-2 ${
                        errors.phoneNumber ? "border-red-500" : "border-white/10"
                      }`}
                    >
                      <Ionicons
                        name="call-outline"
                        size={14}
                        color="#71717A"
                        style={{ marginRight: 6 }}
                      />
                      <TextInput
                        placeholder="Phone number *"
                        placeholderTextColor="#71717A"
                        keyboardType="phone-pad"
                        maxLength={16}
                        className="flex-1 text-[13px] text-white"
                        value={form.phoneNumber}
                        onChangeText={(val) => updateField("phoneNumber", val)}
                      />
                    </View>
                    {errors.phoneNumber && (
                      <Text className="mt-1 px-1 text-[10px] text-red-400">
                        {errors.phoneNumber}
                      </Text>
                    )}
                  </View>
                </View>
              </View>

              {/* Section 2: Delivery Location */}
              <View className="mb-3">
                <Text className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Delivery Address
                </Text>

                {/* City & District (Row 1: 2 Columns) */}
                <View className="mb-2 flex-row gap-2">
                  <View className="flex-1">
                    <View
                      className={`flex-row items-center rounded-xl border bg-black/30 px-3 py-2 ${
                        errors.city ? "border-red-500" : "border-white/10"
                      }`}
                    >
                      <Ionicons
                        name="business-outline"
                        size={14}
                        color="#71717A"
                        style={{ marginRight: 6 }}
                      />
                      <TextInput
                        placeholder="City *"
                        placeholderTextColor="#71717A"
                        maxLength={100}
                        className="flex-1 text-[13px] text-white"
                        value={form.city}
                        onChangeText={(val) => updateField("city", val)}
                      />
                    </View>
                    {errors.city && (
                      <Text className="mt-1 px-1 text-[10px] text-red-400">{errors.city}</Text>
                    )}
                  </View>

                  <View className="flex-1">
                    <View
                      className={`flex-row items-center rounded-xl border bg-black/30 px-3 py-2 ${
                        errors.state ? "border-red-500" : "border-white/10"
                      }`}
                    >
                      <Ionicons
                        name="map-outline"
                        size={14}
                        color="#71717A"
                        style={{ marginRight: 6 }}
                      />
                      <TextInput
                        placeholder="District *"
                        placeholderTextColor="#71717A"
                        maxLength={100}
                        className="flex-1 text-[13px] text-white"
                        value={form.state}
                        onChangeText={(val) => updateField("state", val)}
                      />
                    </View>
                    {errors.state && (
                      <Text className="mt-1 px-1 text-[10px] text-red-400">{errors.state}</Text>
                    )}
                  </View>
                </View>

                {/* Ward & Zip Code (Row 2: 2 Columns) */}
                <View className="mb-2 flex-row gap-2">
                  <View className="flex-1">
                    <View
                      className={`flex-row items-center rounded-xl border bg-black/30 px-3 py-2 ${
                        errors.ward ? "border-red-500" : "border-white/10"
                      }`}
                    >
                      <Ionicons
                        name="navigate-outline"
                        size={14}
                        color="#71717A"
                        style={{ marginRight: 6 }}
                      />
                      <TextInput
                        placeholder="Ward / Commune *"
                        placeholderTextColor="#71717A"
                        maxLength={100}
                        className="flex-1 text-[13px] text-white"
                        value={form.ward}
                        onChangeText={(val) => updateField("ward", val)}
                      />
                    </View>
                    {errors.ward && (
                      <Text className="mt-1 px-1 text-[10px] text-red-400">{errors.ward}</Text>
                    )}
                  </View>

                  <View className="flex-1">
                    <View className="flex-row items-center rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                      <Ionicons
                        name="mail-outline"
                        size={14}
                        color="#71717A"
                        style={{ marginRight: 6 }}
                      />
                      <TextInput
                        placeholder="Zip Code (Optional)"
                        placeholderTextColor="#71717A"
                        keyboardType="numeric"
                        maxLength={20}
                        className="flex-1 text-[13px] text-white"
                        value={form.zipCode}
                        onChangeText={(val) => updateField("zipCode", val)}
                      />
                    </View>
                  </View>
                </View>

                {/* Street Address (Row 3: Full Width) */}
                <View>
                  <View
                    className={`flex-row items-center rounded-xl border bg-black/30 px-3 py-2 ${
                      errors.streetAddress ? "border-red-500" : "border-white/10"
                    }`}
                  >
                    <Ionicons
                      name="home-outline"
                      size={14}
                      color="#71717A"
                      style={{ marginRight: 6 }}
                    />
                    <TextInput
                      placeholder="Street name, house / apartment number *"
                      placeholderTextColor="#71717A"
                      maxLength={255}
                      className="flex-1 text-[13px] text-white"
                      value={form.streetAddress}
                      onChangeText={(val) => updateField("streetAddress", val)}
                    />
                  </View>
                  {errors.streetAddress && (
                    <Text className="mt-1 px-1 text-[10px] text-red-400">
                      {errors.streetAddress}
                    </Text>
                  )}
                </View>
              </View>
            </ScrollView>

            {/* Bottom Combined Actions (1 Single Row: Default Toggle Left + Save Button Right) */}
            <View className="flex-row items-center justify-between border-t border-white/10 bg-surface px-4 py-3">
              {/* Default Address Mini Toggle */}
              <View className="flex-row items-center gap-1.5">
                <Switch
                  value={form.isDefault}
                  onValueChange={(val) => updateField("isDefault", val)}
                  trackColor={{ false: "#3F3F46", true: "#1DB954" }}
                  thumbColor="#FFFFFF"
                  style={{ transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }] }}
                />
                <Text className="text-sm font-bold text-white">Default Address</Text>
              </View>

              {/* Save Address CTA Button */}
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleSave}
                disabled={isSaving}
                className="h-10 flex-row items-center justify-center gap-1.5 rounded-full bg-primary px-5 shadow-md"
              >
                {isSaving ? (
                  <ActivityIndicator size="small" color="#000000" />
                ) : (
                  <>
                    <Ionicons name="checkmark" size={16} color="#000000" />
                    <Text className="text-sm font-black tracking-wide text-black">
                      Save Address
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
