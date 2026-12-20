import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { formatPrice } from '../data/menu-items';
import { Booking } from '../models/booking';
import { getSavedBooking, updateBookingStatus, type SavedBooking } from '../services/booking-storage';

const primaryColor = '#B5452B';

function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

export default function BookingDetailsScreen() {
  const { confirmationNumber } = useLocalSearchParams<{ confirmationNumber: string }>();
  const [booking, setBooking] = useState<SavedBooking | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [showCancellationPrompt, setShowCancellationPrompt] = useState(false);

  useEffect(() => {
    let active = true;
    void getSavedBooking(confirmationNumber)
      .then((saved) => { if (active && saved) setBooking(saved); })
      .catch(() => { if (active) setLoadError(true); });
    return () => { active = false; };
  }, [confirmationNumber]);

  function askToCancel() {
    setSaveError(false);
    setShowCancellationPrompt(true);
  }

  async function cancelBooking() {
    if (!booking) return;
    const model = new Booking(booking.id, booking.date, booking.time, `table-${booking.tableNumber}`, booking.status);
    model.cancel();
    try {
      const updated = await updateBookingStatus(booking.confirmationNumber, 'cancelled');
      if (updated) {
        setBooking(updated);
        setSaveError(false);
        setShowCancellationPrompt(false);
      }
    } catch {
      setSaveError(true);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Booking details</Text>
      {booking ? (
        <View style={styles.card}>
          <Text style={styles.confirmation}>Confirmation: {booking.confirmationNumber}</Text>
          <Text style={styles.detail}>Status: {booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}</Text>
          <Text style={styles.detail}>Date: {formatDate(booking.date)}</Text>
          <Text style={styles.detail}>Time: {booking.time}</Text>
          <Text style={styles.detail}>Guests: {booking.guests}</Text>
          <Text style={styles.detail}>Table: {booking.tableNumber}</Text>
          <Text style={styles.detail}>Name: {booking.customerName}</Text>
          <Text style={styles.detail}>Phone: {booking.customerPhone}</Text>
          {booking.preOrderItems.length ? (
            <View style={styles.order}>
              <Text style={styles.sectionTitle}>Pre-order</Text>
              {booking.preOrderItems.map((item) => (
                <Text key={item.menuItemId} style={styles.detail}>
                  {item.name} x {item.quantity} - {formatPrice(item.price * item.quantity)}
                </Text>
              ))}
              <Text style={styles.detail}>Total: {formatPrice(booking.total)}</Text>
              {booking.kitchenStartTime && <Text style={styles.detail}>Kitchen start time: {booking.kitchenStartTime}</Text>}
            </View>
          ) : <Text style={styles.detail}>No pre-order</Text>}
        </View>
      ) : (
        <Text accessibilityRole={loadError ? 'alert' : undefined} style={styles.detail}>
          {loadError ? 'Could not load booking details.' : 'Loading booking details...'}
        </Text>
      )}
      {saveError && <Text accessibilityRole="alert" style={styles.error}>Could not save cancellation. Please try again.</Text>}
      {booking?.status !== 'cancelled' && booking && (
        showCancellationPrompt ? (
          <View style={styles.prompt}>
            <Text style={styles.promptTitle}>Cancel this booking?</Text>
            <Pressable accessibilityRole="button" onPress={() => { void cancelBooking(); }} style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}>
              <Text style={styles.buttonText}>Yes, cancel</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => setShowCancellationPrompt(false)} style={({ pressed }) => [styles.keepButton, pressed && styles.pressed]}>
              <Text style={styles.keepButtonText}>No, keep it</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable accessibilityRole="button" onPress={askToCancel} style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}>
            <Text style={styles.buttonText}>Cancel booking</Text>
          </Pressable>
        )
      )}
      <Pressable accessibilityRole="button" onPress={() => router.replace('/bookings')} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>Back to My Bookings</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF8F0' },
  content: { width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 32, paddingBottom: 36 },
  title: { color: '#38271E', fontSize: 30, fontWeight: '800' },
  card: { backgroundColor: '#F3E5D5', borderRadius: 14, padding: 16, marginTop: 20, gap: 8 },
  confirmation: { color: '#38271E', fontSize: 19, lineHeight: 26, fontWeight: '800' },
  detail: { color: '#38271E', fontSize: 17, lineHeight: 24 },
  order: { marginTop: 8, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#D8C7B7', gap: 6 },
  sectionTitle: { color: '#38271E', fontSize: 19, fontWeight: '700' },
  error: { color: '#8D1F13', fontSize: 16, lineHeight: 23, marginTop: 12 },
  prompt: { backgroundColor: '#F3E5D5', borderRadius: 14, padding: 16, marginTop: 20, gap: 10 },
  promptTitle: { color: '#38271E', fontSize: 20, lineHeight: 28, fontWeight: '800' },
  button: { minHeight: 60, backgroundColor: primaryColor, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 20, paddingHorizontal: 20 },
  cancelButton: { minHeight: 60, backgroundColor: '#7E251B', borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 20, paddingHorizontal: 20 },
  keepButton: { minHeight: 60, backgroundColor: '#FFFFFF', borderColor: primaryColor, borderWidth: 2, borderRadius: 14, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  keepButtonText: { color: '#38271E', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.82 },
});
