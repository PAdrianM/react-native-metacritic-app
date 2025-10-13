import { Slot, Stack } from "expo-router";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";
import { InfoIcon } from "../components/Icons";
import { Logo } from "../components/Logo";

export default function Layout() {
  return (
    <View style={styles.container}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "black" },
          headerTintColor: "yellow",
          headerTitle: "",
          headerLeft: () => <Logo />,
          headerRight: () => (
            <Link asChild href="/about">
              <Pressable>
                <InfoIcon />
              </Pressable>
            </Link>
          ),
        }}
      />
      {/* Se puede usar Slot o Stack 
        depende de la necesidad de como se maneje la navegacion */}
      {/* <Slot /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
