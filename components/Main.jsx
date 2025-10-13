import { useEffect, useState } from "react";
import { FlatList, View, ActivityIndicator, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getLatestGames } from "../lib/metacritic-api";
import { AnimatedGameCard } from "./GameCard";
import { Screen } from "./Screen";

export function Main() {
  const [games, setGames] = useState([]);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    getLatestGames().then((games) => {
      setGames(games);
    });
  }, []);

  // const logo = require('./assets/icon.png');
  const imgUri = {
    uri: "https://i.pinimg.com/736x/f1/b7/48/f1b748441b88a4cf4a25800c1f9a1c5b.jpg",
  };

  return (
    <Screen>
    <View
    // style={{ paddingTop: insets.top, paddingBottom: insets.bottom, flex: 1 }}
    >
      {/* <Link href="/about" style={{ marginBottom: 10 }}>
        About
      </Link> */}

      {games.length === 0 ? (
        <ActivityIndicator />
      ) : (
        // Manera correcta de consumir listas en React Native
        <FlatList
          data={games}
          keyExtractor={(game) => game.slug}
          renderItem={({ item, index }) => (
            <AnimatedGameCard game={item} index={index} />
          )}
        />
      )}
    </View>
    </Screen>
  );
}
