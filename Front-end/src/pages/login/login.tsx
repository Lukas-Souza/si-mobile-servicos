import { useState } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { sendRequestFromBack } from "./login";
export default () => {
  const [password, setPassWord] = useState("");
  const [email, setEmail] = useState("");
  return (
    <SafeAreaView>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        id="generalContender"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View id="contender">
          <View>
            <Text>Login:</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          <View>
            <TextInput
              value={password}
              onChangeText={setPassWord}
              placeholder="Senha"
              secureTextEntry
            />
          </View>
          <Text>Esqueceu a senha?</Text>
          <Pressable
            onPress={() => {
              try {
                sendRequestFromBack(password, email);
              } catch (error) {
                console.log(error);
              }
            }}
          >
            Entrar
          </Pressable>

          <Text>ou</Text>
          <Pressable
            onPress={() => {
              try {
                sendRequestFromBack(password, email);
              } catch (error) {
                console.log(error);
              }
            }}
          >
            Cadastra-se
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
