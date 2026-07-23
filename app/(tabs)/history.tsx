import { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

export default function History() {
  const [history, setHistory] = useState<any[]>([]);

  const loadHistory = async () => {
    try {
      const data = await AsyncStorage.getItem("history");

      if (data) {
        setHistory(JSON.parse(data));
      } else {
        setHistory([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📜 Riwayat Pesanan</Text>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Belum ada riwayat pesanan.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.date}>
              {item.date}
            </Text>

            <Text style={styles.total}>
              Total : Rp {item.total.toLocaleString("id-ID")}
            </Text>

            <Text>
              Jumlah Menu : {item.items.length}
            </Text>
          </View>
        )}
      />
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

  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "gray",
  },

  card: {
    backgroundColor: "#F4F4F4",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  date: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  total: {
    color: "#ff7a00",
    fontWeight: "bold",
    marginBottom: 5,
  },
});