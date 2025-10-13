/* eslint-disable react-native/no-inline-styles */
import { useEffect, useState } from "react";
import { Link } from "expo-router";
import { FlatList, View, ActivityIndicator, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getLatestGames } from "../lib/metacritic-api";
import { AnimatedGameCard } from "./GameCard";
import { Logo } from "../components/Logo";
import { InfoIcon } from "./Icons";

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
    <View
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom, flex: 1 }}
    >
      <View
        style={{
          marginTop: 12,
          marginBottom: 10,
          alignItems: "center",
          backgroundColor: "black",
          borderRadius: 10,
          padding: 10,
        }}
      >
        <Logo />
        <Link asChild href="/about">
          <Pressable style={{ position: "absolute", right: 10, top: 15 }}>
            {({ pressed }) => (
              <InfoIcon color={pressed ? "#dfee0cff" : "white"} />
            )}
            <InfoIcon />
          </Pressable>
        </Link>
      </View>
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
  );
}
