import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  item: any;
  onAdd: () => void;
}

export default function FoodCard({ item, onAdd }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{item.icon}</Text>

      <Text style={styles.title}>{item.title}</Text>

      <Text style={styles.price}>
        Rp {item.price.toLocaleString("id-ID")}
      </Text>

      <TouchableOpacity style={styles.button} onPress={onAdd}>
        <Text style={styles.buttonText}>+ Tambah</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    alignItems: "center",
  },

  emoji: {
    fontSize: 50,
    marginBottom: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  price: {
    fontSize: 16,
    color: "#ff7a00",
    fontWeight: "bold",
    marginVertical: 10,
  },

  button: {
    backgroundColor: "#ff7a00",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});