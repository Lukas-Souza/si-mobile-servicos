import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Link, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/styles/theme";
import { getErrorMessage } from "@/src/services/api/api-error";
import { DATA_MODE } from "@/src/services/api/config";
import {
  registrationService,
  type RegistrationRole,
} from "@/src/services/api/registration-service";
import { styles } from "./register.styles";

type RegistrationType = "secretary" | "courier" | "external";

const registrationOptions: { value: RegistrationType; label: string }[] = [
  { value: "secretary", label: "Secretário" },
  { value: "courier", label: "Entregador" },
  { value: "external", label: "Usuário Externo" },
];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function RegisterScreen() {
  const router = useRouter();
  const [registrationType, setRegistrationType] =
    useState<RegistrationType>("secretary");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [carrierName, setCarrierName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);

  const isExternal = registrationType === "external";

  const validate = () => {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      return "Preencha nome, e-mail e telefone.";
    }
    if (!isValidEmail(email.trim())) {
      return "Informe um e-mail válido.";
    }
    if (isExternal && !carrierName.trim()) {
      return "Informe o nome da transportadora.";
    }
    if (!isExternal && (!password || !passwordConfirmation)) {
      return "Preencha a senha e a confirmação.";
    }
    if (!isExternal && password !== passwordConfirmation) {
      return "As senhas não conferem.";
    }
    return null;
  };

  const handleSubmit = async () => {
    setError(null);
    if (DATA_MODE !== "api") {
      setError(
        'O cadastro exige a API. Configure EXPO_PUBLIC_DATA_MODE="api" e EXPO_PUBLIC_API_URL.',
      );
      return;
    }

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    const roleByType: Record<RegistrationType, RegistrationRole> = {
      secretary: "ATTENDANT",
      courier: "COURIER",
      external: "EXTERNAL",
    };

    setIsSubmitting(true);
    try {
      await registrationService.register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role: roleByType[registrationType],
        ...(isExternal ? { carrierName: carrierName.trim() } : { password }),
      });
      setIsRegistered(true);
    } catch (registrationError) {
      setError(getErrorMessage(registrationError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.form}>
            <Text style={styles.eyebrow}>Recife Express</Text>
            <Text style={styles.title}>Criar cadastro</Text>
            <Text style={styles.description}>
              Preencha seus dados para solicitar o cadastro.
            </Text>

            <View style={styles.field}>
              <Text style={styles.label}>Tipo de cadastro</Text>
              <View style={styles.accessOptions}>
                {registrationOptions.map((option) => {
                  const selected = registrationType === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      disabled={isRegistered || isSubmitting}
                      onPress={() => {
                        setRegistrationType(option.value);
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

            <View style={styles.field}>
              <Text style={styles.label}>Nome completo</Text>
              <TextInput
                accessibilityLabel="Nome completo"
                autoCapitalize="words"
                editable={!isRegistered && !isSubmitting}
                onChangeText={setName}
                placeholder="Seu nome"
                placeholderTextColor={colors.muted}
                value={name}
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>E-mail</Text>
              <TextInput
                accessibilityLabel="E-mail"
                autoCapitalize="none"
                autoComplete="email"
                editable={!isRegistered && !isSubmitting}
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="seu@email.com"
                placeholderTextColor={colors.muted}
                value={email}
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Telefone</Text>
              <TextInput
                accessibilityLabel="Telefone"
                autoComplete="tel"
                editable={!isRegistered && !isSubmitting}
                keyboardType="phone-pad"
                onChangeText={setPhone}
                placeholder="(00) 00000-0000"
                placeholderTextColor={colors.muted}
                value={phone}
                style={styles.input}
              />
            </View>

            {isExternal ? (
              <View style={styles.field}>
                <Text style={styles.label}>Transportadora</Text>
                <TextInput
                  accessibilityLabel="Nome da transportadora"
                  autoCapitalize="words"
                  editable={!isRegistered && !isSubmitting}
                  onChangeText={setCarrierName}
                  placeholder="Nome da transportadora"
                  placeholderTextColor={colors.muted}
                  value={carrierName}
                  style={styles.input}
                />
              </View>
            ) : (
              <>
                <View style={styles.field}>
                  <Text style={styles.label}>Senha</Text>
                  <TextInput
                    accessibilityLabel="Senha"
                    autoComplete="new-password"
                    editable={!isRegistered && !isSubmitting}
                    onChangeText={setPassword}
                    placeholder="Digite sua senha"
                    placeholderTextColor={colors.muted}
                    secureTextEntry
                    value={password}
                    style={styles.input}
                  />
                </View>
                <View style={styles.field}>
                  <Text style={styles.label}>Confirmar senha</Text>
                  <TextInput
                    accessibilityLabel="Confirmar senha"
                    autoComplete="new-password"
                    editable={!isRegistered && !isSubmitting}
                    onChangeText={setPasswordConfirmation}
                    placeholder="Digite a senha novamente"
                    placeholderTextColor={colors.muted}
                    secureTextEntry
                    value={passwordConfirmation}
                    style={styles.input}
                  />
                </View>
              </>
            )}

            {error && (
              <Text
                accessibilityRole="alert"
                style={[styles.feedback, styles.error]}
              >
                {error}
              </Text>
            )}
            {isRegistered && (
              <Text style={[styles.feedback, styles.success]}>
                Cadastro enviado com sucesso.
                {isExternal
                  ? " Você pode continuar sem fazer login."
                  : " Agora você pode entrar com seu e-mail e senha."}
              </Text>
            )}

            {!isRegistered && (
              <Pressable
                accessibilityRole="button"
                disabled={isSubmitting}
                onPress={() => void handleSubmit()}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.pressedButton,
                  isSubmitting && styles.disabledButton,
                ]}
              >
                <Text style={styles.primaryButtonText}>
                  {isSubmitting ? "Enviando..." : "Enviar cadastro"}
                </Text>
              </Pressable>
            )}

            {isRegistered && isExternal ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => router.replace("/home-externo")}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.pressedButton,
                ]}
              >
                <Text style={styles.primaryButtonText}>
                  Acessar área externa
                </Text>
              </Pressable>
            ) : (
              <Link href="/login" asChild>
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.pressedButton,
                  ]}
                >
                  <Text style={styles.secondaryButtonText}>
                    {isRegistered ? "Voltar para entrar" : "Voltar"}
                  </Text>
                </Pressable>
              </Link>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
