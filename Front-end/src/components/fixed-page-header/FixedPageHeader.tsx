import { Pressable, Text, View } from "react-native";
import { styles } from "./styles";

type FixedPageHeaderProps = {
  title: string;
  description?: string;
  onBack?: () => void;
};

export default function FixedPageHeader({
  title,
  description,
  onBack,
}: FixedPageHeaderProps) {
  return (
    <View style={styles.container}>
      {onBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          onPress={onBack}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>Voltar</Text>
        </Pressable>
      )}
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      {description ? (
        <Text style={styles.description}>{description}</Text>
      ) : null}
    </View>
  );
}

