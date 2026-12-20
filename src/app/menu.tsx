import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { formatPrice, menuCategories, menuItems } from '@/data/menu-items';

const backgroundColor = '#FFF8F0';
const primaryColor = '#B5452B';

export default function MenuScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Our menu</Text>
      <Text style={styles.intro}>Explore the flavors of the Silk Road.</Text>

      {menuCategories.map((category) => (
        <View key={category} style={styles.category}>
          <Text style={styles.categoryTitle}>{category}</Text>
          {menuItems
            .filter((item) => item.category === category)
            .map((item) => (
              <Pressable
                key={item.id}
                style={styles.itemCard}
                accessibilityRole="button"
                accessibilityLabel={`View ${item.name} details`}
                onPress={() =>
                  router.push({ pathname: '/dish/[id]', params: { id: item.id } })
                }>
                <Image
                  source={item.image}
                  style={styles.photo}
                  contentFit="cover"
                  accessibilityLabel={`Placeholder photo for ${item.name}`}
                />
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDescription}>{item.description}</Text>
                  <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>
                </View>
              </Pressable>
            ))}
        </View>
      ))}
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
    paddingTop: 28,
    paddingBottom: 32,
  },
  title: { color: '#38271E', fontSize: 30, fontWeight: '800' },
  intro: { color: '#5D493B', fontSize: 17, marginTop: 6, marginBottom: 12 },
  category: { marginTop: 14 },
  categoryTitle: {
    color: primaryColor,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
  },
  itemCard: {
    minHeight: 112,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E7D7C7',
  },
  photo: { width: 92, height: 92, borderRadius: 12, backgroundColor: '#E7D7C7' },
  itemDetails: { flex: 1, paddingHorizontal: 14, gap: 5 },
  itemName: { color: '#38271E', fontSize: 18, lineHeight: 24, fontWeight: '700' },
  itemDescription: { color: '#5D493B', fontSize: 16, lineHeight: 21 },
  itemPrice: { color: '#704A35', fontSize: 17, fontWeight: '700' },
});
