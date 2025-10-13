import { Link } from "expo-router";
import { Pressable, ScrollView } from "react-native";
import { Text, View } from "react-native";
import { BackIcon } from "../components/Icons";
import { Screen } from "../components/Screen";

export default function About() {
  return (
    <Screen>
      <ScrollView>
        <Link asChild href="/">
          <Pressable>
            {({ pressed }) => (
              <BackIcon color={pressed ? "#dfee0cff" : "#000"} />
            )}
          </Pressable>
        </Link>
        <View style={{ marginTop: 20 }}>
          <Text>
            This app is a simple React Native application that fetches and
            displays the latest video game reviews from Metacritic. It is built
            using Expo and utilizes the Expo Router for navigation.
          </Text>
          <Text style={{ marginTop: 10 }}>
            The app demonstrates the use of functional components, hooks, and
            animations in React Native. It also showcases how to interact with a
            third-party API to retrieve and display data.
          </Text>
        </View>
        <View style={{ marginTop: 20 }}>
          <Text>
            This app is a simple React Native application that fetches and
            displays the latest video game reviews from Metacritic. It is built
            using Expo and utilizes the Expo Router for navigation.
          </Text>
          <Text style={{ marginTop: 10 }}>
            The app demonstrates the use of functional components, hooks, and
            animations in React Native. It also showcases how to interact with a
            third-party API to retrieve and display data.
          </Text>
        </View>
        <View style={{ marginTop: 20 }}>
          <Text>
            This app is a simple React Native application that fetches and
            displays the latest video game reviews from Metacritic. It is built
            using Expo and utilizes the Expo Router for navigation.
          </Text>
          <Text style={{ marginTop: 10 }}>
            The app demonstrates the use of functional components, hooks, and
            animations in React Native. It also showcases how to interact with a
            third-party API to retrieve and display data.
          </Text>
        </View>
        <View style={{ marginTop: 20 }}>
          <Text>
            This app is a simple React Native application that fetches and
            displays the latest video game reviews from Metacritic. It is built
            using Expo and utilizes the Expo Router for navigation.
          </Text>
          <Text style={{ marginTop: 10 }}>
            The app demonstrates the use of functional components, hooks, and
            animations in React Native. It also showcases how to interact with a
            third-party API to retrieve and display data.
          </Text>
        </View>
        <View style={{ marginTop: 20 }}>
          <Text>
            This app is a simple React Native application that fetches and
            displays the latest video game reviews from Metacritic. It is built
            using Expo and utilizes the Expo Router for navigation.
          </Text>
          <Text style={{ marginTop: 10 }}>
            The app demonstrates the use of functional components, hooks, and
            animations in React Native. It also showcases how to interact with a
            third-party API to retrieve and display data.
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}

// const styles = StyleSheet.create({
//   container: {},
//   titleText: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#333",
//     textAlign: "center",
//     marginVertical: 40,
//   },
// });
