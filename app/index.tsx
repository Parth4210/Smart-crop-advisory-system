import React from 'react';
import {StyleSheet, Button, View, Text, Alert, TouchableOpacity} from 'react-native';
import HomeBtn from "../components/HomeBtn";

const App = () => {
  return (
    <View style={styles.container}>
      <HomeBtn
        title="Crop recommendor"
        onPress={() => Alert.alert("Saved!")}
      />
      <HomeBtn
        title="Weather based alerts"
        onPress={() => Alert.alert("Saved!")}
      />
      <HomeBtn
        title="Market Price tracking"
        onPress={() => Alert.alert("Saved!")}
      />
      <HomeBtn
        title="Feedback"
        onPress={() => Alert.alert("Saved!")}
      />
    
    </View>
  );
};

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 2,
    paddingHorizontal: 5,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 5,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
  container: {
    flex: 1,                // full screen
    justifyContent: "space-evenly", // space buttons evenly
    alignItems: "stretch",  // make buttons full width
    padding: 20,            // padding around screen
    backgroundColor: "#f2f2f2",
  },
});

export default App;