import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View,Button, ImageBackground, BackHandler } from 'react-native';
import firebase from '../Config';
const auth = firebase.auth();
export default function Auth(props) {
  var email="ayagannar@itbs.tn", password="111111";
  return (
    <ImageBackground 
      source={require("../assets/fond.webp")}
      style={styles.container}
    >
      <View 
        style={{
          width:"95%",
          height:300,
          borderWidth:1,
          borderRadius:10,
          backgroundColor:"#0005",
          alignItems:"center",
          justifyContent:"center",
        }}
        >
         <Text style={{
                 fontSize:34,
                 fontWeight:"bold",
                 backgroundColor:"#f002",
                 color:"white",
               }}
             >
                 BienVenue </Text>
               <TextInput onChangeText={(Text)=>{email= Text;}}
               style={styles.inputstyle}
               inputMode="email" placeholder="email@site"></TextInput>
               <TextInput onChangeText={(Text)=>{password= Text;}}
               secureTextEntry={true}
               style={styles.inputstyle}
                placeholder="** password**"></TextInput>
        <Button 
        onPress={()=>{
          auth.signInWithEmailAndPassword(email,password)
          .then(() => { 
            const UID = auth.currentUser.uid;
            setUID(UID);
            props.navigation.navigate("Home");
            
          })
          .catch((err)=>{ alert(err)})
        }}
        

        title="connect" color='gray'
        ></Button>
        <Button onPress={()=>{
          BackHandler.exitApp();
        }}
        title="Exit" 
        color='red'
        ></Button>
        <Text onPress={()=>{props.navigation.navigate("NewAccount")}}> creat new account</Text>
       
      </View>
      <StatusBar style="auto" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  inputstyle:{
    backgroundColor:"fff",
    width:"90%",
    textAlign:"center",
    margin:5,
    borderRadius:8,
    color:"white",
    fontWeight:"bold",
    fontSize:16,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: 'center',
    justifyContent: 'center',
  },
});
