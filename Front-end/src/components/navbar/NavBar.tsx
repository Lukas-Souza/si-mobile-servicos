import { Pressable, Text, View } from "react-native";
import { styles } from "./NavBar.styles";

export type HomeExternoTab = "home" | "deliveries" | "profile";

type HomeExternoNavBarProps = {
  activeTab: HomeExternoTab;
  onTabChange: (tab: HomeExternoTab) => void;
};

const tabs: { id: HomeExternoTab; label: string }[] = [
  { id: "home", label: "Início" },
  { id: "deliveries", label: "Entregas" },
  { id: "profile", label: "Perfil" },
];

export function HomeExternoNavBar({
  activeTab,
  onTabChange,
}: HomeExternoNavBarProps) {
  return (
    <View style={styles.navBar}>
      {tabs.map((tab) => {
        const selected = activeTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onTabChange(tab.id)}
            style={({ pressed }) => [
              styles.navBarItem,
              selected && styles.navBarItemActive,
              pressed && styles.navBarItemPressed,
            ]}
          >
            <View
              style={[
                styles.navBarIndicator,
                selected && styles.navBarIndicatorActive,
              ]}
            />
            <Text
              style={[styles.navBarLabel, selected && styles.navBarLabelActive]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
