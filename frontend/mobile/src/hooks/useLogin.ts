import { useState } from "react";
import { Keyboard } from "react-native";
import { useRouter } from "expo-router";
import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { authService } from "@/services/auth";
import { loginSchema } from "@/validators/auth";
import { getErrorMessage } from "@/constants/error";
import { authActions } from "@/store/useAuthStore";

type LoginErrors = {
  email?: string;
  password?: string;
};

export function useLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginErrors>({});

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
  };

  const { mutate, isPending } = useMutation({
    mutationFn: authService.login,
    onSuccess: async ({ token, user }) => {
      await authActions.setAuth(user, token.accessToken, token.refreshToken);
      Toast.show({
        type: "success",
        text1: "Chào mừng trở lại!",
        text2: `Đã đăng nhập với tài khoản ${user.name}`,
      });
      router.replace("/(tabs)");
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Đăng nhập thất bại",
        text2: getErrorMessage(error),
      });
    },
  });

  const onSubmit = () => {
    Keyboard.dismiss();

    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const fieldErrors: LoginErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof LoginErrors;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    mutate({ email, password });
  };

  return {
    email,
    setEmail: handleEmailChange,
    password,
    setPassword: handlePasswordChange,
    errors,
    isPending,
    onSubmit,
  };
}
