
import React, { useContext, useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import firebase from '../../Config';
import { GlobalContext } from '../../Context';
const database = firebase.database();

const data = [
  { Nom: "Test", Pseudo: "TEstPS", Numero: "1234455" },
  { Nom: "User", Pseudo: "userps", Numero: "789654" }
];

export default function List(props) {
  const { UID} = useContext(GlobalContext);
  const [data, setData] = useState([])

  const ref_accounts = database.ref("Accounts");
  useEffect(() => {
    ref_accounts.on("value",(snapshot) => {
    var d = [];
    snapshot.forEach(one_account => {
      d.push(one_account.val());
    
    });c
    setData(d);
  });
  
    return () => {
      ref_accounts.off();
    }
  }, [])
  

  const renderContact = ({ item }) => {
    return (
      <View style={styles.contactCard}>

        {/* Photo */}
        <Image
        source={
          item.UrlImage
            ? {uri: item.UrlImage}
            : require('../../assets/profil.webp')
        }
          style={styles.avatar}
        />

        {/* Informations */}
        <View style={styles.info}>
          <Text style={styles.nom}>{item.Nom}</Text>
          <Text style={styles.pseudo}>@{item.Pseudo}</Text>
          <Text style={styles.numero}>{item.Numero}</Text>
        </View>

        {/* Actions */}
        <View style={styles.actions}>

          

          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="chatbox-outline" size={20} color="#16A085" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="call-outline" size={20} color="#27AE60" />
          </TouchableOpacity>

          <TouchableOpacity
          onPress={()=>{
            props.navigation.navigate("Chat",{
              currentID: UID,
              secondID:item.UID
            })
          }}
           style={styles.iconButton}>
            <Ionicons name="chatbubble-outline" size={20} color="#f3213d" />
          </TouchableOpacity>

        </View>

      </View>
    );
    
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>My Contacts</Text>
      <Text style={styles.subtitle}>Manage your contacts easily</Text>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={22} color="#888" />

        <TextInput
          placeholder="Search contacts..."
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
      </View>

      {/* Liste */}
      <FlatList
        data={data}
        renderItem={renderContact}
        keyExtractor={(item) => item.Numero}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F6FA',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#263445',
    marginTop: 20,
  },

  subtitle: {
    fontSize: 14,
    color: '#8995A5',
    marginTop: 5,
    marginBottom: 20,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
    height: 50,
    elevation: 2,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#333',
  },

  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    marginBottom: 12,
    borderRadius: 15,
    elevation: 3,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  nom: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263445',
  },

  pseudo: {
    fontSize: 13,
    color: '#8995A5',
    marginTop: 3,
  },

  numero: {
    fontSize: 13,
    color: '#555',
    marginTop: 3,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconButton: {
    padding: 5,
    marginLeft: 3,
  },

});
