import React from 'react';
import {StyleSheet, Button, View, Text, Alert, TouchableOpacity} from 'react-native';
import HomeBtn from "../components/HomeBtn";

type Screen = 'login' | 'registration' | 'forget-pass' | 'dashboard' | 'weather-alerts' | 'market-price' | 'crop-recommendor' | 'photo-based-detection' ;


const App = () => {
  return (

    <View style={styles.container}>
      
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