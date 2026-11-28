import { useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, Text, TextInput, View } from "react-native";
import { useAuth } from "@/src/contexts/auth-context";
import { ApiError, getErrorMessage } from "@/src/services/api/api-error";
import { colors } from "@/src/styles/theme";

export default function AccountProfile() {
  const router = useRouter();
  const { user, logout, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    setError(null);
    setMessage(null);
    if (
      name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setError("Informe um nome e um e-mail válidos.");
      return;
    }
    if (password && password.length < 8) {
      setError("A senha deve ter pelo menos 8 caracteres.");
      return;
    }
    if (password && password !== confirmation) {
      setError("As senhas não conferem.");
      return;
    }

    const changes: { name?: string; email?: string; password?: string } = {};
    if (name.trim() !== user?.name) changes.name = name.trim();
    if (email.trim() !== user?.email) changes.email = email.trim();
    if (password) changes.password = password;
    if (Object.keys(changes).length === 0) {
      setMessage("Nenhuma alteração para salvar.");
      return;
    }

    setBusy(true);
    try {
      await updateProfile(changes);
      if (changes.password) {
        setMessage("Senha alterada. Entre novamente com a nova senha.");
        router.replace("/login");
      } else {
        setMessage("Perfil atualizado.");
      }
      setPassword("");
      setConfirmation("");
    } catch (saveError) {
      setError(getErrorMessage(saveError));
      if (saveError instanceof ApiError && saveError.status === 401) {
        router.replace("/login");
      }
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    setBusy(true);
    setError(null);
    try {
      await logout();
      router.replace("/login");
    } catch (logoutError) {
      setError(getErrorMessage(logoutError));
      if (logoutError instanceof ApiError && logoutError.status === 401) {
        router.replace("/login");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Minha conta</Text>
      <Text style={styles.subtitle}>
        {user?.role === "COURIER" ? "Entregador" : "Atendente"} · {user?.email}
      </Text>
      {user?.role === "COURIER" && (
        <View style={styles.uuidContainer}>
          <Text style={styles.label}>UUID do entregador</Text>
          <Text
            accessibilityLabel="UUID da conta do entregador"
            selectable
            style={styles.uuidValue}
          >
            {user.id}
          </Text>
          <Text style={styles.uuidHint}>
            Toque e segure o código para copiá-lo e compartilhar com a
            secretaria.
          </Text>
        </View>
      )}

      <Text style={styles.label}>Nome</Text>
      <TextInput
        accessibilityLabel="Nome da conta"
        autoCapitalize="words"
        editable={!busy}
        onChangeText={setName}
        value={name}
        style={styles.input}
      />
      <Text style={styles.label}>E-mail</Text>
      <TextInput
        accessibilityLabel="E-mail da conta"
        autoCapitalize="none"
        autoComplete="email"
        editable={!busy}
        keyboardType="email-address"
        onChangeText={setEmail}
        value={email}
        style={styles.input}
      />
      <Text style={styles.label}>Nova senha (opcional)</Text>
      <TextInput
        accessibilityLabel="Nova senha"
        autoComplete="new-password"
        editable={!busy}
        onChangeText={setPassword}
        placeholder="Mínimo de 8 caracteres"
        secureTextEntry
        value={password}
        style={styles.input}
      />
      {password.length > 0 && (
        <>
          <Text style={styles.label}>Confirmar nova senha</Text>
          <TextInput
            accessibilityLabel="Confirmar nova senha"
            autoComplete="new-password"
            editable={!busy}
            onChangeText={setConfirmation}
            secureTextEntry
            value={confirmation}
            style={styles.input}
          />
        </>
      )}

      {error && (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      )}
      {message && <Text style={styles.success}>{message}</Text>}

      <Pressable
        accessibilityRole="button"
        disabled={busy}
        onPress={() => void save()}
        style={[styles.button, busy && styles.disabled]}
      >
        <Text style={styles.buttonText}>
          {busy ? "Salvando..." : "Salvar perfil"}
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        disabled={busy}
        onPress={() => void signOut()}
        style={[styles.button, styles.secondaryButton, busy && styles.disabled]}
      >
        <Text style={[styles.buttonText, styles.secondaryText]}>
          {busy ? "Aguarde..." : "Sair da conta"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = {
  card: {
    gap: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  title: { color: colors.text, fontSize: 20, fontWeight: "700" as const },
  subtitle: { marginBottom: 8, color: colors.muted, fontSize: 14 },
  label: { color: colors.text, fontSize: 14, fontWeight: "600" as const },
  uuidContainer: {
    gap: 6,
    marginBottom: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.background,
  },
  uuidValue: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "700" as const,
  },
  uuidHint: { color: colors.muted, fontSize: 12 },
  input: {
    minHeight: 46,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 7,
    color: colors.text,
    backgroundColor: colors.background,
  },
  error: { color: colors.danger, fontSize: 14 },
  success: { color: colors.success, fontSize: 14 },
  button: {
    minHeight: 46,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    marginTop: 6,
    borderRadius: 7,
    backgroundColor: colors.primary,
  },
  buttonText: { color: colors.white, fontWeight: "700" as const },
  secondaryButton: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  secondaryText: { color: colors.primary },
  disabled: { opacity: 0.6 },
};
