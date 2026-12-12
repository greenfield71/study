import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.city}>Toshkent</Text>
      <Text style={styles.icon}>⛅</Text>
      <Text style={styles.temp}>4°</Text>
      <Text style={styles.text}>Qisman bulutli</Text>
      <Text style={styles.text}>Namlik: 65%</Text>
      <Text style={styles.text}>Shamol: 3 m/s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  city: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
  },
  icon: {
    fontSize: 100,
  },
  temp: {
    fontSize: 80,
    color: 'white',
  },
  text: {
    fontSize: 20,
    color: 'white',
  },
});