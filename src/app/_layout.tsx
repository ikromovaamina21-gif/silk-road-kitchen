import { Tabs } from 'expo-router';
import { StyleSheet, View, type ColorValue } from 'react-native';

const backgroundColor = '#FFF8F0';
const primaryColor = '#B5452B';

type TabIconName = 'home' | 'menu' | 'bookings';

function TabIcon({ name, color }: { name: TabIconName; color: ColorValue | null }) {
  const iconColor = color ?? primaryColor;

  if (name === 'home') {
    return (
      <View style={styles.homeIcon}>
        <View style={[styles.roofLeft, { backgroundColor: iconColor }]} />
        <View style={[styles.roofRight, { backgroundColor: iconColor }]} />
        <View style={[styles.house, { borderColor: iconColor }]}>
          <View style={[styles.door, { backgroundColor: iconColor }]} />
        </View>
      </View>
    );
  }

  if (name === 'menu') {
    return (
      <View style={styles.bookIcon}>
        <View style={[styles.bookPage, { borderColor: iconColor }]}>
          <View style={[styles.bookLine, { backgroundColor: iconColor }]} />
          <View style={[styles.bookLine, { backgroundColor: iconColor }]} />
        </View>
        <View style={[styles.bookPage, { borderColor: iconColor }]}>
          <View style={[styles.bookLine, { backgroundColor: iconColor }]} />
          <View style={[styles.bookLine, { backgroundColor: iconColor }]} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.calendar, { borderColor: iconColor }]}>
      <View style={[styles.calendarTop, { backgroundColor: iconColor }]} />
      <View style={styles.calendarDays}>
        {[0, 1, 2, 3, 4, 5].map((day) => (
          <View key={day} style={[styles.calendarDay, { backgroundColor: iconColor }]} />
        ))}
      </View>
    </View>
  );
}

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor },
        tabBarActiveTintColor: primaryColor,
        tabBarInactiveTintColor: '#704A35',
        tabBarStyle: {
          backgroundColor,
          borderTopColor: '#E7D7C7',
          height: 64,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: ({ color }) => <TabIcon name="home" color={color} /> }}
      />
      <Tabs.Screen
        name="menu"
        options={{ title: 'Menu', tabBarIcon: ({ color }) => <TabIcon name="menu" color={color} /> }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'My Bookings',
          tabBarIcon: ({ color }) => <TabIcon name="bookings" color={color} />,
        }}
      />
      <Tabs.Screen name="book" options={{ href: null }} />
      <Tabs.Screen name="pre-order" options={{ href: null }} />
      <Tabs.Screen name="confirmation" options={{ href: null }} />
      <Tabs.Screen name="booking-details" options={{ href: null }} />
      <Tabs.Screen name="dish/[id]" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  homeIcon: { width: 28, height: 25, alignItems: 'center', justifyContent: 'flex-end' },
  roofLeft: {
    position: 'absolute',
    width: 16,
    height: 3,
    top: 6,
    left: 1,
    transform: [{ rotate: '-45deg' }],
  },
  roofRight: {
    position: 'absolute',
    width: 16,
    height: 3,
    top: 6,
    right: 1,
    transform: [{ rotate: '45deg' }],
  },
  house: {
    width: 17,
    height: 14,
    borderWidth: 2,
    borderBottomWidth: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  door: { width: 5, height: 8 },
  bookIcon: { width: 28, height: 23, flexDirection: 'row', gap: 2 },
  bookPage: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 3,
    paddingHorizontal: 2,
    paddingTop: 5,
    gap: 4,
  },
  bookLine: { height: 2, width: '100%' },
  calendar: { width: 24, height: 23, borderWidth: 2, borderRadius: 4, overflow: 'hidden' },
  calendarTop: { height: 5, width: '100%' },
  calendarDays: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    alignContent: 'space-evenly',
    paddingHorizontal: 2,
  },
  calendarDay: { width: 4, height: 4, borderRadius: 1 },
});
