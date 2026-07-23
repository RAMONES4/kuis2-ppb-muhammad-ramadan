import { View, Text, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";

export default function Transaction() {
  const [data, setData] = useState<any[]>([]);

  const load = async () => {
    const history = await AsyncStorage.getItem("history");

    if (history) {
      setData(JSON.parse(history));
    }
  };

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💳 Transaksi</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.date}</Text>

            <Text style={styles.total}>
              Rp {item.total.toLocaleString("id-ID")}
            </Text>

            <Text>Status : Lunas ✅</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:15,
    backgroundColor:"#fff"
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    marginBottom:20
  },

  card:{
    backgroundColor:"#F4F4F4",
    padding:15,
    borderRadius:12,
    marginBottom:15
  },

  total:{
    color:"#ff7a00",
    fontWeight:"bold",
    marginVertical:5
  }
});