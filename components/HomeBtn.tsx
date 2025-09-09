import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type ButtonProps = {
  title: string;
  onPress: () => void;
  backgroundColor?: string;
  textColor?: string;
};

export default function HomeBtn({
  title,
  onPress,
  backgroundColor = "#1E90FF",
  textColor = "#fff",
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,                // each button takes equal space
    marginVertical: 5,      // space between buttons
    backgroundColor: "#1E90FF",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    padding:20,
    width: 150,
    height: 200,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
    alignContent: "center",
  },
  
});
