import { useEffect, useRef } from "react";
import { StyleSheet, View, Text, Image, Animated } from "react-native";

export function GameCard({ game }) {
  return (
    <View key={game.slug} style={styles.card}>
      <Image source={{ uri: game.image }} style={styles.image} />
      <Text style={styles.title}>{game.title}</Text>
      <Text style={styles.score}>{game.score}</Text>
      <Text style={styles.description}>{game.description}</Text>
    </View>
  );
}

export function AnimatedGameCard({ game, index }) {
   
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
        delay: index * 100,
      }).start();
    }, [opacity, index]);

    return (
      <Animated.View style={{opacity}}>
        <GameCard game={game} />
      </Animated.View>
    );
}

const styles = StyleSheet.create({
  card: {
    margin: 10,
    padding: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    marginBottom: 20,
  },
  image: {
    width: 107,
    height: 147,
    borderRadius: 10,
    alignSelf: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center",
  },
  description: {
    fontSize: 18,
    marginTop: 10,
    textAlign: "center",
  },
  score: {
    fontSize: 22,
    marginTop: 10,
    fontWeight: "bold",
    textAlign: "center",
    color: "green",
  },
});
