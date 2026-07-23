import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";

import FoodCard from "../../components/FoodCard";
import { useCart } from "../../context/CartContext";
import { menu } from "../../data/menu";

export default function Home() {
  const [foods] = useState(menu);
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🍔 KantinKu</Text>

      <Text style={styles.subtitle}>
        Selamat Datang 👋
      </Text>

      <FlatList
        data={foods}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <FoodCard
            item={item}
            onAdd={() => addToCart(item)}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 15,
  },

  logo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ff7a00",
    marginTop: 10,
  },

  subtitle: {
    fontSize: 18,
    color: "#666",
    marginBottom: 20,
  },
});