import { View } from "react-native";

// eslint-disable-next-line react/prop-types
export function Screen({ children }) {
  return (
    <View
      // eslint-disable-next-line react-native/no-inline-styles
      style={{
        flex: 1,
        backgroundColor: "#fff",
        paddingTop: 4,
        margin: 2,
      }}
    >
      {children}
    </View>
  );
}
