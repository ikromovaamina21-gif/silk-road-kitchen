import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const backgroundColor = '#FFF8F0';
const primaryColor = '#B5452B';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.eyebrow}>WELCOME TO</Text>
      <Text style={styles.title}>Silk Road Kitchen</Text>
      <Text style={styles.intro}>A warm table and the flavors of the Silk Road.</Text>

      <Image
        source={require('../../assets/images/restaurant-placeholder.png')}
        style={styles.photo}
        contentFit="cover"
        accessibilityLabel="Illustration of a cozy restaurant dining room"
      />

      <View style={styles.hoursCard}>
        <Text style={styles.hoursLabel}>RESTAURANT HOURS</Text>
        <Text style={styles.hours}>{'Open daily 11:00\u201323:00'}</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/book')}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>Book a table</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/menu')}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
          <Text style={styles.secondaryButtonText}>View menu</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor },
  content: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: 32,
  },
  eyebrow: {
    color: primaryColor,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
  },
  title: {
    color: '#38271E',
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 8,
  },
  intro: {
    color: '#5D493B',
    fontSize: 17,
    lineHeight: 24,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 22,
  },
  photo: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    backgroundColor: '#DDB98A',
  },
  hoursCard: {
    backgroundColor: '#F3E5D5',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  hoursLabel: {
    color: '#704A35',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  hours: {
    color: '#38271E',
    fontSize: 19,
    fontWeight: '700',
    marginTop: 6,
  },
  actions: { alignSelf: 'stretch', gap: 12, marginTop: 22 },
  primaryButton: {
    width: '100%',
    minHeight: 60,
    backgroundColor: primaryColor,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  secondaryButton: {
    width: '100%',
    minHeight: 60,
    backgroundColor,
    borderWidth: 2,
    borderColor: primaryColor,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  secondaryButtonText: { color: primaryColor, fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.82 },
});
