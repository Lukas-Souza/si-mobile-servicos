import { useState } from "react";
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

import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { sendRequestFromBack } from "./login";
import { colors } from "@/src/styles/theme";

export default function LoginScreen() {
  const [password, setPassWord] = useState("");
  const [email, setEmail] = useState("");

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
              Entre com seus dados para continuar.
            </Text>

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
                onChangeText={setPassWord}
                placeholder="Digite sua senha"
                placeholderTextColor={colors.muted}
                secureTextEntry
                autoComplete="password"
              />
            </View>

            <Text style={styles.forgotPassword}>Esqueceu a senha?</Text>

            <Pressable
              accessibilityRole="button"
              onPress={() => {
                try {
                  sendRequestFromBack(password, email);
                } catch (error) {
                  console.log(error);
                }
              }}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.primaryButtonText}>Entrar</Text>
            </Pressable>

            <Text style={styles.separator}>ou</Text>

            <Pressable
              accessibilityRole="button"
              onPress={() => {
                try {
                  sendRequestFromBack(password, email);
                } catch (error) {
                  console.log(error);
                }
              }}
              style={({ pressed }) => [
                styles.outlineButton,
                pressed && styles.outlineButtonPressed,
              ]}
            >
              <Text style={styles.outlineButtonText}>Cadastre-se</Text>
            </Pressable>

            <View >
              <Text >Atalhos para teste</Text>
              <Link href="/home-entregador" asChild>
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [

                    pressed && styles.outlineButtonPressed,
                  ]}
                >
                  <Text >
                    Home do entregador
                  </Text>
                </Pressable>
              </Link>
              <Link href="/home-externo" asChild>
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [

                    pressed && styles.outlineButtonPressed,
                  ]}
                >
                  <Text >Home externo</Text>
                </Pressable>
              </Link>
              <Link href="/home-secretario" asChild>
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    pressed && styles.outlineButtonPressed,
                  ]}
                >
                  <Text >
                    Home do secretário
                  </Text>
                </Pressable>
              </Link>
            </View>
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
});
