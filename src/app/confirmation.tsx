import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { formatPrice } from '../data/menu-items';
import { getSavedBooking, type SavedBooking } from '../services/booking-storage';

const primaryColor = '#B5452B';

export default function ConfirmationScreen() {
  const { confirmationNumber } = useLocalSearchParams<{ confirmationNumber: string }>();
  const [booking, setBooking] = useState<SavedBooking | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    void getSavedBooking(confirmationNumber)
      .then((saved) => { if (active && saved) setBooking(saved); })
      .catch(() => { if (active) setLoadError(true); });
    return () => { active = false; };
  }, [confirmationNumber]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Booking confirmed</Text>
      <Text style={styles.confirmationNumber}>{confirmationNumber}</Text>
      {booking ? (
        <View style={styles.card}>
          <Text style={styles.detail}>Date: {new Date(`${booking.date}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</Text>
          <Text style={styles.detail}>Time: {booking.time}</Text>
          <Text style={styles.detail}>Guests: {booking.guests}</Text>
          <Text style={styles.detail}>Table: {booking.tableNumber}</Text>
          <Text style={styles.detail}>Name: {booking.customerName}</Text>
          <Text style={styles.detail}>Phone: {booking.customerPhone}</Text>
          {booking.preOrderItems.length ? (
            <View style={styles.order}>
              <Text style={styles.sectionTitle}>Pre-order</Text>
              {booking.preOrderItems.map((item) => (
                <Text key={item.menuItemId} style={styles.detail}>{item.name} x {item.quantity} - {formatPrice(item.price * item.quantity)}</Text>
              ))}
              <Text style={styles.detail}>Total: {formatPrice(booking.total)}</Text>
              {booking.kitchenStartTime && <Text style={styles.detail}>Kitchen start time: {booking.kitchenStartTime}</Text>}
            </View>
          ) : <Text style={styles.detail}>No pre-order.</Text>}
        </View>
      ) : <Text style={styles.detail}>{loadError ? 'Could not load booking details.' : 'Loading booking details...'}</Text>}
      <Text style={styles.note}>This confirmation is saved on this device. It has not been sent to the restaurant.</Text>
      <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF8F0' },
  content: { width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 32, paddingBottom: 36 },
  title: { color: '#38271E', fontSize: 30, fontWeight: '800' },
  confirmationNumber: { color: primaryColor, fontSize: 30, fontWeight: '800', marginTop: 12 },
  card: { backgroundColor: '#F3E5D5', borderRadius: 14, padding: 16, marginTop: 20, gap: 8 },
  detail: { color: '#38271E', fontSize: 17, lineHeight: 24 },
  order: { marginTop: 8, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#D8C7B7', gap: 6 },
  sectionTitle: { color: '#38271E', fontSize: 19, fontWeight: '700' },
  note: { color: '#5D493B', fontSize: 16, lineHeight: 23, marginTop: 16 },
  button: { minHeight: 60, backgroundColor: primaryColor, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 24, paddingHorizontal: 20 },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.82 },
});
