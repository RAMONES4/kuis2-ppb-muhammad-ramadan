import { View, Text, Image, StyleSheet } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://i.pravatar.cc/300",
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>Mahasiswa PPB</Text>

      <Text style={styles.email}>
        user@kantinku.com
      </Text>

      <View style={styles.card}>
        <Text style={styles.title}>Tentang Aplikasi</Text>

        <Text style={styles.desc}>
          KantinKu adalah aplikasi pemesanan makanan kantin berbasis
          React Native Expo yang menggunakan FakeStoreAPI untuk
          autentikasi pengguna.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:"center",
    backgroundColor:"#fff",
    padding:25
  },

  avatar:{
    width:120,
    height:120,
    borderRadius:60,
    marginTop:40
  },

  name:{
    fontSize:28,
    fontWeight:"bold",
    marginTop:20
  },

  email:{
    color:"gray",
    marginBottom:30
  },

  card:{
    width:"100%",
    backgroundColor:"#F5F5F5",
    padding:20,
    borderRadius:15
  },

  title:{
    fontSize:20,
    fontWeight:"bold",
    marginBottom:10
  },

  desc:{
    lineHeight:24
  }
});