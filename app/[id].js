import { Link } from "expo-router";
import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Detail() {
  const { id } = useLocalSearchParams();
  return (
    <View>
      <View>
        <Text>Game ID: {id}</Text>
        <Text>Detail Page</Text>
        <Link href="/">Go back to home</Link>
      </View>
    </View>
  );
}
