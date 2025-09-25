import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>3° Bimestre</Text>
      <Text style={styles.text}>3° A</Text>
      <Text style={styles.text}>Prova</Text>
      <Text style={styles.text}>Emily Gabrielle</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: "center",
    
  },
  text: {
    fontSize: 32, 
    textAlign: 'left',
    
    
  },
});