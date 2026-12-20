import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { formatPrice } from '../data/menu-items';
import { getSavedBookings, type SavedBooking } from '../services/booking-storage';

const backgroundColor = '#FFF8F0';
const primaryColor = '#B5452B';

function bookingDateTime(booking: SavedBooking): number {
  return new Date(`${booking.date}T${booking.time}:00`).getTime();
}

function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function sortBookings(bookings: SavedBooking[]): SavedBooking[] {
  const now = Date.now();
  return [...bookings].sort((first, second) => {
    const firstTime = bookingDateTime(first);
    const secondTime = bookingDateTime(second);
    const firstUpcoming = firstTime >= now;
    const secondUpcoming = secondTime >= now;

    if (firstUpcoming !== secondUpcoming) return firstUpcoming ? -1 : 1;
    return firstUpcoming ? firstTime - secondTime : secondTime - firstTime;
  });
}

export default function BookingsScreen() {
  const [bookings, setBookings] = useState<SavedBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useFocusEffect(useCallback(() => {
    let active = true;
    setLoading(true);
    setLoadError(false);

    void getSavedBookings()
      .then((savedBookings) => {
        if (active) setBookings(sortBookings(savedBookings));
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []));

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>My Bookings</Text>
      {loading ? (
        <Text style={styles.message}>Loading your bookings...</Text>
      ) : loadError ? (
        <Text accessibilityRole="alert" style={styles.message}>Could not load your bookings. Please try again.</Text>
      ) : bookings.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.message}>You have no bookings yet</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/book')}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
            <Text style={styles.buttonText}>Book a table</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.list}>
          {bookings.map((booking) => (
            <View key={booking.id} style={styles.card}>
              <Text style={styles.confirmation}>Confirmation: {booking.confirmationNumber}</Text>
              <Text style={styles.detail}>Status: {booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}</Text>
              <Text style={styles.detail}>Date: {formatDate(booking.date)}</Text>
              <Text style={styles.detail}>Time: {booking.time}</Text>
              <Text style={styles.detail}>Guests: {booking.guests}</Text>
              <Text style={styles.detail}>
                {booking.preOrderItems.length > 0
                  ? `Pre-order: ${formatPrice(booking.total)}`
                  : 'No pre-order'}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push({ pathname: '/booking-details', params: { confirmationNumber: booking.confirmationNumber } })}
                style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
                <Text style={styles.buttonText}>See details</Text>
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor },
  content: { width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 32, paddingBottom: 36 },
  title: { color: '#38271E', fontSize: 30, fontWeight: '800' },
  message: { color: '#38271E', fontSize: 19, lineHeight: 27, marginTop: 22 },
  emptyState: { alignItems: 'stretch' },
  list: { gap: 14, marginTop: 20 },
  card: { backgroundColor: '#F3E5D5', borderRadius: 14, padding: 16, gap: 7 },
  confirmation: { color: '#38271E', fontSize: 19, lineHeight: 26, fontWeight: '800', marginBottom: 3 },
  detail: { color: '#38271E', fontSize: 17, lineHeight: 24 },
  button: { minHeight: 60, backgroundColor: primaryColor, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 20, paddingHorizontal: 20 },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.82 },
});
