import { useEffect, useRef } from "react";
import { StyleSheet, View, Text, Image, Animated } from "react-native";
import PropTypes from "prop-types";
import { Score } from "./Score";

export function GameCard({ game }) {
  return (
    <View style={styles.card}>
      <View style={styles.leftSection}>
        <Image source={{ uri: game.image }} style={styles.image} />
      </View>
      
      <View style={styles.rightSection}>
        <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
          {game.title}
        </Text>
        <Score score={game.score} maxScore={100} />
        <Text style={styles.description} numberOfLines={3} ellipsizeMode="tail">
          {game.description}
        </Text>
      </View>
    </View>
  );
}

GameCard.propTypes = {
  game: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    score: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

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

AnimatedGameCard.propTypes = {
  game: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    score: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    margin: 10,
    padding: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    marginBottom: 20,
  },
  leftSection: {
    justifyContent: "center",
    marginRight: 10,
    flexShrink: 0,  // Evita que la imagen se comprima
  },
  rightSection: {
    justifyContent: "center",
    flexShrink: 1,  // Permite que se ajuste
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
        flexWrap: "wrap",  // Permite que el texto se envuelva

  },
  description: {
    fontSize: 18,
    marginTop: 10,
    textAlign: "center",
        flexWrap: "wrap",  // Permite que el texto se envuelva

  },
});
