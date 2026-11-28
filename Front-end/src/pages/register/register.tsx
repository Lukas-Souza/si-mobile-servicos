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
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/src/styles/theme";
import { getErrorMessage } from "@/src/services/api/api-error";
import { DATA_MODE } from "@/src/services/api/config";
import {
  registrationService,
  type RegistrationRole,
} from "@/src/services/api/registration-service";
import { styles } from "./register.styles";

type RegistrationType = "secretary" | "courier";

const registrationOptions: { value: RegistrationType; label: string }[] = [
  { value: "secretary", label: "Secretário" },
  { value: "courier", label: "Entregador" },
];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function RegisterScreen() {
  const [registrationType, setRegistrationType] =
    useState<RegistrationType>("secretary");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);

  const validate = () => {
    if (name.trim().length < 2 || !email.trim()) {
      return "Informe seu nome completo e e-mail.";
    }
    if (!isValidEmail(email.trim())) {
      return "Informe um e-mail válido.";
    }
    if (!password || !passwordConfirmation) {
      return "Preencha a senha e a confirmação.";
    }
    if (password.length < 8) {
      return "A senha deve ter pelo menos 8 caracteres.";
    }
    if (password !== passwordConfirmation) {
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
    };

    setIsSubmitting(true);
    try {
      await registrationService.register({
        name: name.trim(),
        email: email.trim(),
        role: roleByType[registrationType],
        password,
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
              Cadastre uma conta de atendente ou entregador.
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
              <Text style={styles.label}>Senha</Text>
              <TextInput
                accessibilityLabel="Senha"
                autoComplete="new-password"
                editable={!isRegistered && !isSubmitting}
                onChangeText={setPassword}
                placeholder="Mínimo de 8 caracteres"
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
                Cadastro realizado com sucesso. Agora você pode entrar com seu
                e-mail e senha.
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

            <Link href="/login" asChild>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed && styles.pressedButton,
                ]}
              >
                <Text style={styles.secondaryButtonText}>
                  {isRegistered ? "Voltar para o login" : "Cancelar"}
                </Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
