import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { router } from "expo-router";
import axios from "axios";

export default function Login() {
  const [username, setUsername] = useState("mor_2314");
  const [password, setPassword] =useState("83r5^_");
  const [loading,setLoading]=useState(false);

  const login = async()=>{

    try{

      setLoading(true);

      const res=await axios.post(
        "https://fakestoreapi.com/auth/login",
        {
          username,
          password
        }
      );

      console.log(res.data);

      Alert.alert("Berhasil Login");

      router.replace("/(tabs)");

    }catch(err){

      Alert.alert("Login gagal");

    }finally{

      setLoading(false);

    }

  }

  return(

<View style={styles.container}>

<Text style={styles.logo}>🍔 KantinKu</Text>

<Text style={styles.subtitle}>
Pesan makanan lebih mudah
</Text>

<TextInput
placeholder="Username"
value={username}
onChangeText={setUsername}
style={styles.input}
/>

<TextInput
placeholder="Password"
secureTextEntry
value={password}
onChangeText={setPassword}
style={styles.input}
/>

<TouchableOpacity
style={styles.button}
onPress={login}
>

<Text style={styles.buttonText}>

{loading?"Loading...":"LOGIN"}

</Text>

</TouchableOpacity>

</View>

  )

}

const styles=StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
padding:25,
backgroundColor:"#FFF8F1"
},

logo:{
fontSize:38,
fontWeight:"bold",
textAlign:"center",
color:"#ff7a00"
},

subtitle:{
textAlign:"center",
marginBottom:35,
marginTop:10,
color:"#666"
},

input:{
backgroundColor:"white",
padding:15,
borderRadius:12,
marginBottom:15
},

button:{
backgroundColor:"#ff7a00",
padding:15,
borderRadius:12
},

buttonText:{
textAlign:"center",
fontSize:18,
fontWeight:"bold",
color:"white"
}

});