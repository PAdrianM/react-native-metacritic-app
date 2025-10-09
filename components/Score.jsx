import { View, Text } from "react-native";
import { StyleSheet } from "react-native";
import PropTypes from "prop-types";

export function Score({ score, maxScore }) {

    const getColorScore = () => {
        const percentage = (score / maxScore) * 100;
        if (percentage < 40) return "red";
        if (percentage < 65) return "yellow";
        return "green";
     }

     const className = getColorScore();
    
    return (
        <View style={[styles.container, { backgroundColor: className }]}>
        <Text style={styles.score}>{score}</Text>
        </View>
);
}

Score.propTypes = {
    score: PropTypes.number.isRequired,
    maxScore: PropTypes.number.isRequired,
};

const styles = StyleSheet.create({
    container: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        padding: 8,
        alignSelf: "center",
        marginTop: 10,
    },
    score: {
    fontSize: 14,
    marginTop: 0,
    fontWeight: "bold",
    textAlign: "center",
  },
});