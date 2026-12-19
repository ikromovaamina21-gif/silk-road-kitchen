import { StyleSheet, Text, View } from 'react-native';

type SimpleScreenProps = {
  title: string;
  message: string;
};

export function SimpleScreen({ title, message }: SimpleScreenProps) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#38271E',
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
  },
  message: {
    color: '#5D493B',
    fontSize: 17,
    lineHeight: 24,
    textAlign: 'center',
    marginTop: 12,
  },
});
