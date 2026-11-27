import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./home-externo.styles";

export default function HomeExterno() {

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
       
            <View style={styles.heading}>
              <Text style={styles.title}>Procurar entrega:</Text>
              <Text style={styles.description}>Resumo das suas entregas.</Text>
            </View>
      </ScrollView>

    </SafeAreaView>

);
}
