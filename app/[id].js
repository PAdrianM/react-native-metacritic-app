import { Link, Stack } from "expo-router";
import { ActivityIndicator, Text, View, ScrollView, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "../components/Screen";
import { useEffect, useState } from "react";
import { getGameDetails } from "../lib/metacritic-api";

export default function Detail() {
  const { id } = useLocalSearchParams();
  const [gameInfo, setGameInfo] = useState(null);

  useEffect(() => {
    if (id) {
      getGameDetails(id).then(setGameInfo);
    }
  }, [id]);

  return (
    <Screen>
      {/*
      Stack.Screen sirve para configurar las opciones de la pantalla actual
      dentro de una pila de navegacion (Stack Navigator).
      vease _layout.js para mas detalles.
        En este caso, se configura el título del encabezado para que muestre el ID del juego.
      */}
      <Stack.Screen
        options={{
          headerTitle: `Game: ${id}`,
          headerStyle: { backgroundColor: "#ffee00" },
          headerTintColor: "#000",
          headerLeft: () => {},
          headerRight: () => {},
        }}
      />
      <View>
        {!gameInfo ? (
          <ActivityIndicator size="large" color="#0000ff" />
        ) : (
          <ScrollView>
            <View style={{ alignItems: "center", marginBottom: 20 }}>
              <Text style={{ fontSize: 24, fontWeight: "bold" }}>
                {gameInfo.title}
              </Text>

              <Image
                source={{ uri: gameInfo.img }}
                style={{ width: 200, height: 300, marginTop: 20 }}
                resizeMode="contain"
              />
              <Text
                style={{
                  marginTop: 10,
                  textAlign: "center",
                  paddingHorizontal: 20,
                }}
              >
                {gameInfo.description}
              </Text>
              <Text
                style={{
                  marginTop: 10,
                  textAlign: "center",
                  paddingHorizontal: 20,
                }}
              >
                {gameInfo.reviews[0].quote} - {gameInfo.reviews[0].author},{" "}
                {gameInfo.reviews[0].publicationName}
              </Text>
            </View>
            <Text>Game ID: {id}</Text>
            <Text>Detail Page</Text>
            <Link href="/">Go back to home</Link>
          </ScrollView>
        )}
      </View>
    </Screen>
  );
}
