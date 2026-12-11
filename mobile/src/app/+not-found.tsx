import { Link, Stack } from "expo-router";
import { Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-4">
      <Stack.Screen options={{ title: "Không tìm thấy" }} />
      <Text className="text-xl font-bold text-text-primary">Trang này không tồn tại.</Text>
      <Link href="/" className="mt-4 pt-4">
        <Text className="text-base font-semibold text-primary">Quay về trang chủ</Text>
      </Link>
    </View>
  );
}
