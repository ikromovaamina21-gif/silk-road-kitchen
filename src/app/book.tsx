import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, Pressable, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { formatPrice } from '../data/menu-items';
import { takePreOrderDraft, type PreOrderDraft } from '../services/pre-order-draft';
import { BookingService } from '../services/booking-service';
import { Table } from '../models/table';
import { getSavedBookings, saveBooking, type SavedBooking } from '../services/booking-storage';
import { Kitchen } from '../services/kitchen';
import { Booking } from '../models/booking';

const backgroundColor = '#FFF8F0';
const primaryColor = '#B5452B';
const today = new Date();
const dates = Array.from({ length: 31 }, (_, index) => {
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + index);
  return {
    value: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
    label: date.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' }),
  };
});
const times = Array.from({ length: 22 }, (_, index) => {
  const minutes = 11 * 60 + index * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
});

function FieldError({ children }: { children: string }) {
  return <Text style={styles.error}>{children}</Text>;
}

export default function BookTableScreen() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [guestCount, setGuestCount] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [nameTouched, setNameTouched] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [attemptedContinue, setAttemptedContinue] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [preOrderDraft, setPreOrderDraft] = useState<PreOrderDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [availabilityReady, setAvailabilityReady] = useState(false);

  useFocusEffect(useCallback(() => {
    let active = true;
    void BookingService.loadSavedBookings()
      .catch(() => undefined)
      .finally(() => { if (active) setAvailabilityReady(true); });
    const draft = takePreOrderDraft();
    if (draft) {
      setPreOrderDraft(draft);
      setSelectedDate(draft.date);
      setSelectedTime(draft.time);
      setGuestCount(draft.guests);
      setName(draft.name);
      setPhone(draft.phone);
      setSelectedTable(new Table(`table-${draft.table}`, draft.table, draft.seats));
      setAvailabilityChecked(true);
      setAccepted(true);
    }
    return () => { active = false; };
  }, []));

  const validName = name.trim().length > 0;
  const validPhone = /^\+998\d{9}$/.test(phone.replace(/\s/g, ''));
  const formIsValid = Boolean(selectedDate && selectedTime && validName && validPhone);
  const checkAvailability = (time: string) => {
    if (!selectedDate) return;
    const table = BookingService.findFreeTable(selectedDate, time, guestCount) ?? null;
    setAvailabilityChecked(true);
    setSelectedTable(table);
    setAccepted(Boolean(table));
    if (table) {
      setPreOrderDraft(null);
      router.push({ pathname: '/pre-order', params: {
        date: selectedDate,
        time,
        guests: String(guestCount),
        table: String(table.number),
        seats: String(table.seats),
        name: name.trim(),
        phone: phone.trim(),
      } });
    }
  };
  const suggestedTimes = selectedDate && selectedTime
    ? times
        .filter((time) => time !== selectedTime && BookingService.findFreeTable(selectedDate, time, guestCount))
        .sort((first, second) => Math.abs(times.indexOf(first) - times.indexOf(selectedTime)) - Math.abs(times.indexOf(second) - times.indexOf(selectedTime)))
        .slice(0, 3)
    : [];

  const confirmBooking = async () => {
    if (!selectedDate || !selectedTime || !selectedTable || !name.trim() || !phone.trim() || saving) return;
    setSaving(true);
    setSaveError(false);
    try {
      await BookingService.loadSavedBookings();
      if (!selectedTable.isFree(selectedDate, selectedTime)) {
        setAccepted(false);
        setAvailabilityChecked(true);
        setSelectedTable(null);
        return;
      }
      const existing = await getSavedBookings();
      let confirmationNumber = '';
      do {
        confirmationNumber = `SRK-${1000 + Math.floor(Math.random() * 9000)}`;
      } while (existing.some((booking) => booking.confirmationNumber === confirmationNumber));
      const includedOrder = preOrderDraft?.included ? preOrderDraft : null;
      const confirmedBooking = new Booking(
        `booking-${Date.now()}`,
        selectedDate,
        selectedTime,
        selectedTable.id,
        'confirmed',
        {
          numberOfGuests: guestCount,
          confirmationNumber,
          customerName: name.trim(),
          customerPhone: phone.trim(),
          preOrderId: includedOrder ? `pre-order-${Date.now()}` : undefined,
        },
      );
      confirmedBooking.confirm();
      const booking: SavedBooking = {
        id: confirmedBooking.id,
        confirmationNumber: confirmedBooking.details.confirmationNumber!,
        status: confirmedBooking.status as 'confirmed',
        date: confirmedBooking.date,
        time: confirmedBooking.time,
        guests: confirmedBooking.details.numberOfGuests!,
        tableNumber: selectedTable.number,
        customerName: confirmedBooking.details.customerName!,
        customerPhone: confirmedBooking.details.customerPhone!,
        preOrderItems: includedOrder?.items ?? [],
        total: includedOrder?.total ?? 0,
        kitchenStartTime: includedOrder?.kitchenStartTime ?? null,
        createdAt: new Date().toISOString(),
      };
      await saveBooking(booking);
      if (includedOrder) Kitchen.notify({ items: includedOrder.items });
      router.replace({ pathname: '/confirmation', params: { confirmationNumber } });
    } catch {
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Book a table</Text>
      <Text style={styles.intro}>Choose a date and time, then tell us about your visit.</Text>

      <Text style={styles.label}>Date</Text>
      <View style={styles.dateList}>
        {dates.map((date) => {
          const selected = date.value === selectedDate;
          return (
            <Pressable
              key={date.value}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => { setSelectedDate(date.value); setAccepted(false); setAvailabilityChecked(false); }}
              style={[styles.dateButton, selected && styles.selectedButton]}>
              <Text style={[styles.choiceText, selected && styles.selectedText]}>{date.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {attemptedContinue && !selectedDate && <FieldError>Choose a date.</FieldError>}

      <Text style={styles.label}>Time</Text>
      <View style={styles.timeList}>
        {times.map((time) => {
          const selected = time === selectedTime;
          return (
            <Pressable
              key={time}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => { setSelectedTime(time); setAccepted(false); setAvailabilityChecked(false); }}
              style={[styles.timeButton, selected && styles.selectedButton]}>
              <Text style={[styles.choiceText, selected && styles.selectedText]}>{time}</Text>
            </Pressable>
          );
        })}
      </View>
      {attemptedContinue && !selectedTime && <FieldError>Choose a time.</FieldError>}

      <Text style={styles.label}>Number of guests</Text>
      <View style={styles.stepper}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Remove one guest"
          accessibilityState={{ disabled: guestCount <= 1 }}
          disabled={guestCount <= 1}
          onPress={() => { setGuestCount((count) => Math.max(1, count - 1)); setAccepted(false); setAvailabilityChecked(false); }}
          style={[styles.stepButton, guestCount <= 1 && styles.disabledStep]}>
          <Text style={styles.stepText}>−</Text>
        </Pressable>
        <Text style={styles.guestCount}>{guestCount}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add one guest"
          accessibilityState={{ disabled: guestCount >= 10 }}
          disabled={guestCount >= 10}
          onPress={() => { setGuestCount((count) => Math.min(10, count + 1)); setAccepted(false); setAvailabilityChecked(false); }}
          style={[styles.stepButton, guestCount >= 10 && styles.disabledStep]}>
          <Text style={styles.stepText}>+</Text>
        </Pressable>
      </View>

      <Text style={styles.label}>Guest name</Text>
      <TextInput
        accessibilityLabel="Guest name"
        value={name}
        onChangeText={(value) => { setName(value); setAccepted(false); setAvailabilityChecked(false); }}
        onBlur={() => setNameTouched(true)}
        placeholder="Your full name"
        placeholderTextColor="#806B5C"
        autoCapitalize="words"
        style={styles.input}
      />
      {(nameTouched || attemptedContinue) && !validName && <FieldError>Enter the guest name.</FieldError>}

      <Text style={styles.label}>Phone number</Text>
      <TextInput
        accessibilityLabel="Phone number"
        value={phone}
        onChangeText={(value) => { setPhone(value); setAccepted(false); setAvailabilityChecked(false); }}
        onBlur={() => setPhoneTouched(true)}
        placeholder="+998 90 123 4567"
        placeholderTextColor="#806B5C"
        keyboardType="phone-pad"
        style={styles.input}
      />
      {(phoneTouched || attemptedContinue) && !validPhone && <FieldError>Enter a phone number in +998 XX XXX XX XX format.</FieldError>}

      <Pressable
        accessibilityRole="button"
        disabled={!availabilityReady}
        onPress={() => { setAttemptedContinue(true); if (formIsValid && selectedTime) checkAvailability(selectedTime); }}
        style={({ pressed }) => [styles.continueButton, !availabilityReady && styles.disabledButton, pressed && styles.pressed]}>
        <Text style={styles.continueText}>{availabilityReady ? 'Continue' : 'Loading availability…'}</Text>
      </Pressable>
      {availabilityChecked && !selectedTable && (
        <View accessibilityRole="summary" style={styles.confirmation}>
          <Text style={styles.unavailableTitle}>No table available</Text>
          <Text style={styles.confirmationText}>Sorry, no table for {guestCount} guests at {selectedTime}.</Text>
          {suggestedTimes.length > 0 && <Text style={styles.confirmationText}>Try one of these nearby times:</Text>}
          {suggestedTimes.map((time) => (
            <Pressable
              key={time}
              accessibilityRole="button"
              onPress={() => { setSelectedTime(time); checkAvailability(time); }}
              style={({ pressed }) => [styles.resultButton, pressed && styles.pressed]}>
              <Text style={styles.resultButtonText}>{time}</Text>
            </Pressable>
          ))}
          <Pressable
            accessibilityRole="button"
            onPress={() => { setAvailabilityChecked(false); setSelectedTable(null); }}
            style={({ pressed }) => [styles.resultButton, styles.secondaryResultButton, pressed && styles.pressed]}>
            <Text style={styles.secondaryResultText}>Choose another time</Text>
          </Pressable>
        </View>
      )}
      {accepted && selectedTable && (
        <View accessibilityRole="summary" style={styles.confirmation}>
          <Text style={styles.confirmationTitle}>A table is available</Text>
          <Text style={styles.confirmationText}>Date: {dates.find((date) => date.value === selectedDate)?.label}</Text>
          <Text style={styles.confirmationText}>Time: {selectedTime}</Text>
          <Text style={styles.confirmationText}>Guests: {guestCount}</Text>
          <Text style={styles.confirmationText}>Table: {selectedTable.number} ({selectedTable.seats} seats)</Text>
          <Text style={styles.confirmationText}>Name: {name.trim()}</Text>
          <Text style={styles.confirmationText}>Phone: {phone}</Text>
          {preOrderDraft && (
            <View style={styles.preOrderSummary}>
              <Text style={styles.confirmationTitle}>{preOrderDraft.included ? 'Pre-order added' : 'Continuing without a pre-order'}</Text>
              {preOrderDraft.included ? (
                <>
                  {preOrderDraft.items.map((item) => <Text key={item.name} style={styles.confirmationText}>{item.name} × {item.quantity}</Text>)}
                  <Text style={styles.confirmationText}>Total: {formatPrice(preOrderDraft.total)}</Text>
                  {preOrderDraft.kitchenStartTime && <Text style={styles.confirmationText}>The kitchen will start cooking at {preOrderDraft.kitchenStartTime}</Text>}
                </>
              ) : <Text style={styles.confirmationText}>No pre-order</Text>}
            </View>
          )}
          <Text style={styles.deviceNote}>Your confirmation is saved on this device. It is not sent to the restaurant.</Text>
          {saveError && <Text accessibilityRole="alert" style={styles.error}>Could not save your booking. Please try again.</Text>}
          <Pressable
            accessibilityRole="button"
            disabled={saving || !availabilityReady}
            onPress={confirmBooking}
            style={({ pressed }) => [styles.resultButton, (saving || !availabilityReady) && styles.disabledButton, pressed && styles.pressed]}>
            <Text style={styles.resultButtonText}>{saving ? 'Saving…' : saveError ? 'Try again' : 'Confirm booking'}</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor },
  content: { width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 28, paddingBottom: 36 },
  title: { color: '#38271E', fontSize: 30, fontWeight: '800' },
  intro: { color: '#5D493B', fontSize: 17, lineHeight: 24, marginTop: 6, marginBottom: 18 },
  label: { color: '#38271E', fontSize: 18, fontWeight: '700', marginTop: 16, marginBottom: 8 },
  dateList: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingVertical: 2 },
  dateButton: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 12, backgroundColor: '#F3E5D5', borderWidth: 1, borderColor: '#E7D7C7' },
  timeList: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  timeButton: { minWidth: 74, minHeight: 48, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 10, borderRadius: 12, backgroundColor: '#F3E5D5', borderWidth: 1, borderColor: '#E7D7C7' },
  choiceText: { color: '#38271E', fontSize: 16, fontWeight: '600' },
  selectedButton: { backgroundColor: primaryColor, borderColor: primaryColor },
  selectedText: { color: '#FFFFFF' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 22, alignSelf: 'flex-start' },
  stepButton: { width: 56, height: 56, borderRadius: 14, backgroundColor: primaryColor, justifyContent: 'center', alignItems: 'center' },
  disabledStep: { backgroundColor: '#CDBEB2' },
  stepText: { color: '#FFFFFF', fontSize: 30, fontWeight: '600', lineHeight: 34 },
  guestCount: { minWidth: 24, color: '#38271E', textAlign: 'center', fontSize: 24, fontWeight: '700' },
  input: { minHeight: 56, borderWidth: 1, borderColor: '#9B806D', borderRadius: 12, backgroundColor: '#FFFFFF', color: '#38271E', paddingHorizontal: 14, fontSize: 17 },
  error: { color: '#9E2F20', fontSize: 14, lineHeight: 20, marginTop: 4 },
  continueButton: { minHeight: 60, backgroundColor: primaryColor, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 24, paddingHorizontal: 20 },
  continueText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.82 },
  confirmation: { backgroundColor: '#F3E5D5', borderRadius: 14, padding: 16, marginTop: 16, gap: 5 },
  confirmationTitle: { color: '#24613C', fontSize: 18, fontWeight: '700', marginBottom: 4 },
  unavailableTitle: { color: '#9E2F20', fontSize: 18, fontWeight: '700', marginBottom: 4 },
  confirmationText: { color: '#38271E', fontSize: 16, lineHeight: 22 },
  preOrderSummary: { marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#D8C7B7', gap: 5 },
  resultButton: { minHeight: 56, backgroundColor: primaryColor, borderRadius: 12, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16, marginTop: 8 },
  resultButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  secondaryResultButton: { backgroundColor: '#F3E5D5', borderWidth: 2, borderColor: primaryColor, marginTop: 14 },
  secondaryResultText: { color: primaryColor, fontSize: 18, fontWeight: '700' },
  deviceNote: { color: '#5D493B', fontSize: 15, lineHeight: 21, marginTop: 12 },
  disabledButton: { opacity: 0.65 },
});
