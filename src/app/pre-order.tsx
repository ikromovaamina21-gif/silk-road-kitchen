import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { formatPrice, menuCategories, menuItems } from '../data/menu-items';
import { OrderItem } from '../models/order-item';
import { PreOrder } from '../models/pre-order';
import { savePreOrderDraft } from '../services/pre-order-draft';

const backgroundColor = '#FFF8F0';
const primaryColor = '#B5452B';
const twoHoursMs = 2 * 60 * 60 * 1000;

export default function PreOrderScreen() {
  const params = useLocalSearchParams<{ date: string; time: string; guests: string; name: string; phone: string; table: string; seats: string }>();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const arrival = new Date(`${params.date}T${params.time}:00`);
  const eligible = arrival.getTime() - Date.now() >= twoHoursMs;
  const orderItems = useMemo(
    () => menuItems.filter((item) => (quantities[item.id] ?? 0) > 0)
      .map((item) => new OrderItem(item.id, item, quantities[item.id])),
    [quantities],
  );
  const preOrder = useMemo(
    () => new PreOrder('draft-pre-order', 'draft-booking', orderItems, params.date, params.time),
    [orderItems, params.date, params.time],
  );
  const changeQuantity = (id: string, amount: number) => {
    setQuantities((current) => ({ ...current, [id]: Math.max(0, (current[id] ?? 0) + amount) }));
  };
  const continueWithoutOrder = () => {
    savePreOrderDraft({
      included: false, total: 0, itemCount: 0, items: [],
      date: params.date, time: params.time, guests: Number(params.guests),
      name: params.name, phone: params.phone, table: Number(params.table), seats: Number(params.seats),
    });
    router.replace('/book');
  };
  const continueWithOrder = () => {
    savePreOrderDraft({
      included: true, total: preOrder.total(), itemCount: orderItems.length,
      items: orderItems.map((item) => ({ menuItemId: item.menuItem.id, name: item.menuItem.name, quantity: item.quantity, price: item.menuItem.price })),
      kitchenStartTime: preOrder.kitchenStartTime(),
      date: params.date, time: params.time, guests: Number(params.guests),
      name: params.name, phone: params.phone, table: Number(params.table), seats: Number(params.seats),
    });
    router.replace('/book');
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Pre-order</Text>
      <Text style={styles.intro}>Choose dishes for your visit at {params.time}. You can skip this step.</Text>
      {!eligible && <View accessibilityRole="summary" style={styles.notice}>
        <Text style={styles.noticeText}>Pre-ordering is available at least two hours before your visit. You can still skip this step.</Text>
      </View>}
      {menuCategories.map((category) => <View key={category}>
        <Text style={styles.category}>{category}</Text>
        {menuItems.filter((item) => item.category === category).map((item) => {
          const quantity = quantities[item.id] ?? 0;
          return <View key={item.id} style={styles.item}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>
            </View>
            <View style={styles.controls}>
              <Pressable accessibilityRole="button" accessibilityLabel={`Remove one ${item.name}`} accessibilityState={{ disabled: !eligible || quantity === 0 }} disabled={!eligible || quantity === 0} onPress={() => changeQuantity(item.id, -1)} style={[styles.stepButton, (!eligible || quantity === 0) && styles.disabled]}>
                <Text style={styles.stepText}>−</Text>
              </Pressable>
              <Text accessibilityLabel={`${quantity} ${item.name}`} style={styles.quantity}>{quantity}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={`Add one ${item.name}`} accessibilityState={{ disabled: !eligible }} disabled={!eligible} onPress={() => changeQuantity(item.id, 1)} style={[styles.stepButton, !eligible && styles.disabled]}>
                <Text style={styles.stepText}>+</Text>
              </Pressable>
            </View>
          </View>;
        })}
      </View>)}
      <View style={styles.summary}>
        <Text style={styles.total}>Total: {formatPrice(preOrder.total())}</Text>
        {orderItems.length > 0 && eligible && <Text style={styles.cooking}>The kitchen will start cooking at {preOrder.kitchenStartTime()}</Text>}
      </View>
      <Pressable accessibilityRole="button" onPress={continueWithoutOrder} style={styles.secondaryButton}>
        <Text style={styles.secondaryText}>Skip</Text>
      </Pressable>
      <Pressable accessibilityRole="button" disabled={!eligible || orderItems.length === 0} onPress={continueWithOrder} style={[styles.primaryButton, (!eligible || orderItems.length === 0) && styles.disabledButton]}>
        <Text style={styles.primaryText}>Continue</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor },
  content: { width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 28, paddingBottom: 36 },
  title: { color: '#38271E', fontSize: 30, fontWeight: '800' },
  intro: { color: '#5D493B', fontSize: 17, lineHeight: 24, marginTop: 6, marginBottom: 10 },
  notice: { marginTop: 8, padding: 14, borderRadius: 12, backgroundColor: '#F3E5D5' },
  noticeText: { color: '#38271E', fontSize: 16, lineHeight: 22 },
  category: { color: '#38271E', fontSize: 21, fontWeight: '700', marginTop: 22, marginBottom: 8 },
  item: { minHeight: 76, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#E7D7C7', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  itemInfo: { flex: 1 },
  itemName: { color: '#38271E', fontSize: 16, fontWeight: '600' },
  itemPrice: { color: '#5D493B', fontSize: 15, marginTop: 3 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepButton: { width: 56, height: 56, borderRadius: 12, backgroundColor: primaryColor, justifyContent: 'center', alignItems: 'center' },
  disabled: { backgroundColor: '#CDBEB2' },
  stepText: { color: '#FFFFFF', fontSize: 28, fontWeight: '600' },
  quantity: { minWidth: 22, color: '#38271E', textAlign: 'center', fontSize: 18, fontWeight: '700' },
  summary: { marginTop: 18, padding: 16, backgroundColor: '#F3E5D5', borderRadius: 14, gap: 6 },
  total: { color: '#38271E', fontSize: 20, fontWeight: '800' },
  cooking: { color: '#38271E', fontSize: 16, lineHeight: 22 },
  primaryButton: { minHeight: 60, marginTop: 10, borderRadius: 14, backgroundColor: primaryColor, alignItems: 'center', justifyContent: 'center' },
  secondaryButton: { minHeight: 60, marginTop: 20, borderRadius: 14, borderWidth: 2, borderColor: primaryColor, alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  secondaryText: { color: primaryColor, fontSize: 18, fontWeight: '700' },
  disabledButton: { backgroundColor: '#CDBEB2' },
});
