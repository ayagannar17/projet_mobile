import * as ImagePicker from 'expo-image-picker';
import React, { useState, useEffect, useContext } from 'react'
import {File} from "expo-file-system";
import { Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

import firebase, {supabase } from '../../Config';
import { GlobalContext } from '../../Context';
const database = firebase.database();

export default function Setting(props) {
  const { UID} = useContext(GlobalContext);

  const ref_accounts = database.ref("Accounts");
  const ref_my_account = ref_accounts.child(UID);

  const [Nom, setNom] = useState("anonyme")
  const [Pseudo, setPseudo] = useState("")
  const [Numero, setNumero] = useState("")
  const [UrlImage, setUrlImage] = useState("")


  useEffect(() => {
    ref_my_account.on("value", (snapshot) => { const data = snapshot.val();
      setNom(data.Nom);
      setPseudo(data.Pseudo);
      setNumero(data.Numero);
      data.UrlImage ? setUrlImage(data.UrlImage) : setUrlImage("");});
     
    
    return () => {
      ref_my_account.off();
    };
}, []);



 
  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      alert('Permission required');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: false,
      aspect: [4, 3],
      quality: 1,
    });


    if (!result.canceled) {
      const localUrl = result.assets[0].uri;
      const uploadedUrl = await uploadimageToSupabase(localUrl);
      if (uploadedUrl) {
        setUrlImage(uploadedUrl);
        ref_my_account.update({ 
          UrlImage: uploadedUrl })
      } else {
        alert('Failed to upload erreur uploading ');

      }
    }
  };
  const uploadimageToSupabase = async (localURL) => {

    try {

      /* const match = localURL.match(/\.([a-zA-Z0-9]+)$/);

      const extension = match ? .${match[1].toLowerCase()} : "";

*/

      const arrayBuffer = await new File(localURL).arrayBuffer();

      const fileName = Date.now() + ".jpg";



      await supabase.storage

        .from("imagesprofils")

        .upload(fileName, arrayBuffer, {

          contentType: "image/jpeg",

          upsert: true,

        });



      const { data } = supabase.storage

        .from("imagesprofils")

        .getPublicUrl(fileName);

      return data.publicUrl;

    } catch (e) {

      console.log("UPLOAD FAILURE:", e.message);

      return null;

    }

  };
  return (
    <View style={styles.container}>

      <Text style={{ fontSize: 32, width: "100%", textAlign: "center" }}>
        Setting
      </Text>
      <TouchableOpacity 
        onPress={() => {
          pickImage();

        }}
      >
      <Image
        source={UrlImage=="" 
          ? require("../../assets/profil.webp") 
          : { uri: UrlImage }}
        style={{ width: 200, height: 200 }}
      />
      </TouchableOpacity>
      <TextInput
        placeholder="Nom"
        onChangeText={(text) => setNom(text)}
        style={styles.textinputStyle}
        value={Nom}
      />

      <TextInput
        placeholder="Pseudo"
        onChangeText={(text) => setPseudo(text)}
        style={styles.textinputStyle}
        value={Pseudo}
      />

      <TextInput
        placeholder="Numero"
        onChangeText={(text) => setNumero(text)}
        style={styles.textinputStyle}
        value={Numero}
      />

      {/* Button Save */}
      <Pressable
        onPress={() => {
          const ref_MyAccount = ref_accounts.child(UID);

          ref_MyAccount.set({
            UID,
            Nom,
            Pseudo,
            Numero,
            UrlImage,
          })
            .then(() => { alert('done') })
            .catch((err) => { alert(err) });
        }}
        style={styles.buttonSave}
      >
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>

      {/* Button Deconnecter */}
      <Pressable
        onPress={() => {
          firebase.auth().signOut()
            .then(() => {
              alert("Déconnecté");
            })
            .catch((err) => alert(err));
        }}
        style={styles.buttonDisconnect}
      >
        <Text style={styles.buttonText}>Déconnecter</Text>
      </Pressable>

      {/* Button Supprimer */}
      <Pressable
        onPress={() => {
          ref_accounts.child(UID).remove()
            .then(() => {
              alert("Compte supprimé");
            })
            .catch((err) => alert(err));
        }}
        style={styles.buttonDelete}
      >
        <Text style={styles.buttonText}>Supprimer</Text>
      </Pressable>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
    justifyContent: "center",
    alignItems: "center",
  },

  textinputStyle: {
    width: "75%",
    borderRadius: 10,
    color: "white",
    textAlign: "center",
    borderWidth: 1,
    backgroundColor: "#0003",
    margin: 5,
    fontSize: 18,
    fontWeight: "bold"
  },

  buttonSave: {
    marginTop: 20,
    backgroundColor: "rgb(31, 237, 20)",
    width: 250,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    elevation: 10
  },

  buttonDisconnect: {
    marginTop: 15,
    backgroundColor: "blue",
    width: 250,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    elevation: 10
  },

  buttonDelete: {
    marginTop: 15,
    backgroundColor: "black",
    width: 250,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    elevation: 10
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold"
  }
})
