import { useEffect, useState } from "react";
import {
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";

import { Link, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/styles/theme";
import { useAuth } from "@/src/contexts/auth-context";
import { getErrorMessage } from "@/src/services/api/api-error";
import { DATA_MODE } from "@/src/services/api/config";

type AccessType = "secretary" | "courier" | "external";

const accessOptions: { value: AccessType; label: string }[] = [
  { value: "secretary", label: "Secretário" },
  { value: "courier", label: "Entregador" },
  { value: "external", label: "Usuário Externo" },
];

export default function LoginScreen() {
  const [accessType, setAccessType] = useState<AccessType>("secretary");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { user, login, isSigningIn, isRestoringSession, sessionError } =
    useAuth();
  const isRestoredRoleMismatch =
    !!user &&
    !isRestoringSession &&
    accessType !== "external" &&
    (accessType === "courier") !== (user.role === "COURIER");

  useEffect(() => {
    if (!user || isRestoringSession || accessType === "external") return;

    if (user.role === "COURIER" && accessType === "courier") {
      router.replace("/home-entregador");
    } else if (user.role !== "COURIER" && accessType === "secretary") {
      router.replace("/home-secretario");
    }
  }, [accessType, isRestoringSession, router, user]);

  const handleLogin = async () => {
    setError(null);
    if (!email.trim() || !password) {
      setError("Informe seu e-mail e sua senha.");
      return;
    }

    try {
      await login(
        email.trim(),
        password,
        accessType === "courier" ? ["COURIER"] : ["ADMIN", "ATTENDANT"],
      );
    } catch (loginError) {
      setError(getErrorMessage(loginError));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.eyebrow}>Recife Express</Text>
            <Text style={styles.title}>Acesse sua conta</Text>
            <Text style={styles.description}>
              Escolha seu perfil. Usuários externos não precisam entrar com uma
              conta.
            </Text>

            <View style={styles.field}>
              <Text style={styles.label}>Tipo de acesso</Text>
              <View style={styles.accessOptions}>
                {accessOptions.map((option) => {
                  const selected = accessType === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      onPress={() => {
                        setAccessType(option.value);
                        setError(null);
                      }}
                      style={[
                        styles.accessOption,
                        selected && styles.selectedAccessOption,
                      ]}
                    >
                      <Text
                        style={[
                          styles.accessOptionText,
                          selected && styles.selectedAccessOptionText,
                        ]}
                      >
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {accessType === "external" ? (
              <>
                <Text style={styles.signUpNote}>
                  A área externa pode ser acessada sem cadastro ou senha.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.replace("/home-externo")}
                  style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && styles.buttonPressed,
                  ]}
                >
                  <Text style={styles.primaryButtonText}>
                    Acessar como usuário externo
                  </Text>
                </Pressable>
              </>
            ) : (
              <>
                <View style={styles.field}>
                  <Text style={styles.label}>E-mail</Text>
                  <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="seu@email.com"
                    placeholderTextColor={colors.muted}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                  />
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Senha</Text>
                  <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Digite sua senha"
                    placeholderTextColor={colors.muted}
                    secureTextEntry
                    autoComplete="password"
                  />
                </View>

                <Text style={styles.forgotPassword}>
                  A recuperação de senha deve ser solicitada ao administrador.
                </Text>

                {(error || sessionError || isRestoredRoleMismatch) && (
                  <Text accessibilityRole="alert" style={styles.error}>
                    {error ??
                      sessionError ??
                      "Selecione o perfil correspondente à sua conta para continuar."}
                  </Text>
                )}

                <Pressable
                  accessibilityRole="button"
                  disabled={isSigningIn || isRestoringSession}
                  onPress={() => void handleLogin()}
                  style={({ pressed }) => [
                    styles.primaryButton,
                    pressed && styles.buttonPressed,
                    (isSigningIn || isRestoringSession) &&
                      styles.disabledButton,
                  ]}
                >
                  <Text style={styles.primaryButtonText}>
                    {isSigningIn ? "Entrando..." : "Entrar"}
                  </Text>
                </Pressable>

                <Text style={styles.signUpNote}>
                  Acesso restrito a usuários cadastrados pelo administrador.
                </Text>
              </>
            )}

            <Link href="/register" asChild>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.outlineButton,
                  pressed && styles.outlineButtonPressed,
                ]}
              >
                <Text style={styles.outlineButtonText}>Cadastre-se</Text>
              </Pressable>
            </Link>

            {DATA_MODE === "demo" && accessType !== "external" && (
              <View style={styles.testLinks}>
                <Text style={styles.testLinksTitle}>Atalhos para teste</Text>
                <Link href="/home-entregador" asChild>
                  <Pressable
                    accessibilityRole="button"
                    style={({ pressed }) => [
                      styles.testLink,
                      pressed && styles.outlineButtonPressed,
                    ]}
                  >
                    <Text style={styles.testLinkText}>Home do entregador</Text>
                  </Pressable>
                </Link>
                <Link href="/home-externo" asChild>
                  <Pressable
                    accessibilityRole="button"
                    style={({ pressed }) => [
                      styles.testLink,
                      pressed && styles.outlineButtonPressed,
                    ]}
                  >
                    <Text style={styles.testLinkText}>Home externo</Text>
                  </Pressable>
                </Link>
                <Link href="/home-secretario" asChild>
                  <Pressable
                    accessibilityRole="button"
                    style={({ pressed }) => [
                      styles.testLink,
                      pressed && styles.outlineButtonPressed,
                    ]}
                  >
                    <Text style={styles.testLinkText}>Home do secretário</Text>
                  </Pressable>
                </Link>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    width: "100%",
    backgroundColor: colors.background,
  },
  keyboardAvoidingView: {
    flex: 1,
    width: "100%",
  },
  content: {
    flex: 1,
    width: "100%",
  },
  contentContainer: {
    width: "100%",
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    padding: 10,
    borderRadius: 8,
  },
  eyebrow: {
    marginBottom: 8,
    color: colors.primary,
    fontSize: 14,
    fontWeight: "700",
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "700",
  },
  description: {
    marginTop: 6,
    marginBottom: 24,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  field: {
    marginBottom: 16,
  },
  accessOptions: {
    flexDirection: "row",
    gap: 8,
  },
  accessOption: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  selectedAccessOption: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  accessOptionText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  selectedAccessOptionText: {
    color: colors.primary,
  },
  label: {
    marginBottom: 7,
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  input: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    color: colors.text,
    fontSize: 16,
    backgroundColor: colors.surface,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: -8,
    marginBottom: 16,
    color: colors.primary,
    fontSize: 14,
  },
  primaryButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  buttonPressed: {
    backgroundColor: colors.primaryPressed,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  disabledButton: {
    opacity: 0.6,
  },
  separator: {
    marginVertical: 16,
    color: colors.muted,
    fontSize: 14,
    textAlign: "center",
  },
  outlineButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 6,
    backgroundColor: colors.surface,
  },
  outlineButtonPressed: {
    backgroundColor: "#e7f1ff",
  },
  outlineButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "600",
  },
  error: {
    marginBottom: 12,
    color: colors.danger,
    fontSize: 14,
  },
  signUpNote: {
    marginTop: 16,
    color: colors.muted,
    fontSize: 13,
    textAlign: "center",
  },
  testLinks: {
    marginTop: 24,
    gap: 8,
  },
  testLinksTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  testLink: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  testLinkText: {
    color: colors.primary,
    fontSize: 14,
  },
});
