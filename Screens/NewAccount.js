import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View,Button, ImageBackground, BackHandler } from 'react-native';
import firebase from '../Config';
const auth = firebase.auth();

export default function NewAccount(props) {
const auth = firebase.auth();
export default function (props) {
  const {setUID} = React.useContext(GlobalContext);
  var email, password ,confirmPassword;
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
          creat new account </Text>
        <TextInput onChangeText={(Text)=>{email= Text;}}
        style={styles.inputstyle}
        inputMode="email" placeholder="email@site"></TextInput>
        <TextInput onChangeText={(Text)=>{password= Text;}}
        secureTextEntry={true}
        style={styles.inputstyle}
         placeholder="** password**"></TextInput>
         <TextInput onChangeText={(Text)=>{confirmPassword= Text;}}
        secureTextEntry={true}
        style={styles.inputstyle}
         placeholder="** confirm password**"></TextInput>
        <Button 
        onPress={()=>{
          auth.createUserWithEmailAndPassword(email,password)
          .then(() => { 
            const UID = auth.currentUser.uid;
            setUID(UID);
            props.navigation.replace("Setting");
            
          })
          .catch((err)=>{ alert(err)})
        }}
          title="Register" color='gray'></Button>
        <Button onPress={()=>{props.navigation.goBack();}}title="Exit" color='red'></Button>
       
       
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
