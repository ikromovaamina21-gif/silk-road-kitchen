import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { formatPrice, menuItems } from '@/data/menu-items';

const backgroundColor = '#FFF8F0';
const primaryColor = '#B5452B';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dish = menuItems.find((item) => item.id === id);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      {dish ? (
        <>
          <Image
            source={dish.image}
            style={styles.photo}
            contentFit="cover"
            accessibilityLabel={`Photo of ${dish.name}`}
          />
          <View style={styles.details}>
            <Text style={styles.category}>{dish.category}</Text>
            <Text style={styles.name}>{dish.name}</Text>
            <Text style={styles.description}>{dish.description}</Text>
            <Text style={styles.price}>{formatPrice(dish.price)}</Text>
            <Text style={styles.preparationTime}>
              Ready in {dish.preparationTimeMinutes} min
            </Text>
          </View>
        </>
      ) : (
        <View style={styles.details}>
          <Text style={styles.name}>Dish not found</Text>
          <Text style={styles.description}>This dish is not available in the menu.</Text>
        </View>
      )}

      <Pressable
        style={styles.backButton}
        accessibilityRole="button"
        onPress={() => router.dismissTo('/menu')}>
        <Text style={styles.backButtonText}>Back to menu</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor },
  content: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 28,
  },
  photo: {
    width: '100%',
    height: 280,
    borderRadius: 18,
    backgroundColor: '#E7D7C7',
  },
  details: { paddingTop: 20, gap: 12 },
  category: { color: primaryColor, fontSize: 17, fontWeight: '700' },
  name: { color: '#38271E', fontSize: 30, lineHeight: 36, fontWeight: '800' },
  description: { color: '#5D493B', fontSize: 17, lineHeight: 25 },
  price: { color: '#704A35', fontSize: 20, fontWeight: '700' },
  preparationTime: { color: '#5D493B', fontSize: 17 },
  backButton: {
    minHeight: 56,
    marginTop: 24,
    paddingHorizontal: 20,
    borderRadius: 14,
    backgroundColor: primaryColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
});
