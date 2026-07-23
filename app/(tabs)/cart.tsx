import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { useCart } from "../../context/CartContext";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    total,
    checkout,
  } = useCart();

  const handleCheckout = async () => {
    if (cart.length === 0) {
      Alert.alert("Keranjang kosong", "Silakan pilih makanan terlebih dahulu.");
      return;
    }

    await checkout();

    Alert.alert(
      "Berhasil",
      "Pesanan berhasil dibuat dan masuk ke History."
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Keranjang</Text>

      <FlatList
        data={cart}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.title}</Text>

            <Text>Qty : {item.qty}</Text>

            <Text style={styles.price}>
              Rp {(item.price * item.qty).toLocaleString("id-ID")}
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => removeFromCart(item.id)}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Hapus
              </Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 30 }}>
            Keranjang masih kosong.
          </Text>
        }
      />

      <Text style={styles.total}>
        Total : Rp {total.toLocaleString("id-ID")}
      </Text>

      <TouchableOpacity
        style={styles.checkout}
        onPress={handleCheckout}
      >
        <Text style={styles.checkoutText}>
          Checkout
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  name: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 5,
  },

  price: {
    color: "#ff7a00",
    fontWeight: "bold",
    marginVertical: 5,
  },

  button: {
    backgroundColor: "#ff4444",
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  total: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 20,
  },

  checkout: {
    backgroundColor: "#ff7a00",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});