import {
  FlatList,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";
import { File } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";

import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";

import firebase, { supabase } from "../Config/index";
const database = firebase.database();
const ref_All_Discussions = database.ref("Liste_discussions");

export default function Chat(props) {
  const currentID = props.route.params.currentID;
  const secondID = props.route.params.secondID;

  const idDisc =
    currentID < secondID ? currentID + secondID : secondID + currentID;
  const ref_One_Disc = ref_All_Discussions.child(idDisc);
  const ref_Messagerie = ref_One_Disc.child("messages");

  const [message, setMessage] = useState();
  const [messageList, setmessageList] = useState([]);
  const [otheristyping, setotheristyping] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState("");
  const [backgroundImageUrl, setBackgroundImageUrl] = useState("");

  const ref_second_typing = ref_One_Disc.child(secondID + "typing");

  useEffect(() => {
    ref_second_typing.on("value", (snapshot) => {
      setotheristyping(snapshot.val() === true);
    });

    return () => {
      ref_second_typing.off();
      ref_One_Disc.child(currentID + "typing").set(false);
    };
  }, []);

  //lecture des données

  useEffect(() => {
    ref_Messagerie.on("value", (snapshot) => {
      let d = [];
      snapshot.forEach((one_msg) => {
        d.push(one_msg.val());
      });
      setmessageList(d);
    });

    return () => {
      ref_Messagerie.off();
    };
  }, []);
  useEffect(() => {
    const ref_backgroundImage = ref_One_Disc.child("backgroundImage");
    if (ref_backgroundImage)
      ref_backgroundImage.on("value", (snapshot) => {
        setBackgroundImageUrl(snapshot.val());
      });

    return () => {
      ref_backgroundImage.off();
    };
  }, []);

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      alert("Permission required");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: false,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const localUrl = result.assets[0].uri;
      return localUrl;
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
    <Pressable
      onLongPress={async () => {
        const localUrl = await pickImage();
        const linkImage = await uploadimageToSupabase(localUrl);
        if (linkImage) {
          const ref_BackgroundImage = ref_One_Disc.child("backgroundImage");
          ref_BackgroundImage.set(linkImage).then(() => {
            setBackgroundImageUrl(linkImage);
          });
        }
      }}
      style={{ flex: 1 }}
    >
      <ImageBackground
        source={
          backgroundImageUrl == ""
            ? require("../assets/fond.webp")
            : { uri: backgroundImageUrl }
        }
        style={styles.container}
      >
        {/* Header */}

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={require("../assets/profil.webp")}
              style={styles.avatar}
            />

            <View>
              <Text style={styles.nom}>Nom du contact</Text>

              {otheristyping ? (
                <Text style={styles.status}>En train décrire</Text>
              ) : (
                <Text style={styles.status}>En ligne</Text>
              )}
            </View>
          </View>

          <View style={styles.headerActions}>
            <Ionicons name="call-outline" size={22} color="#C49A35" />

            <Ionicons name="ellipsis-vertical" size={22} color="#555" />
          </View>
        </View>

        {/* Liste des messages */}

        <FlatList
          data={messageList}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messagesContent}
          style={{ backgroundColor: "#0000" }}
          renderItem={({ item }) => {
            const mine = item.sender === currentID;
            return (
              <View
                style={
                  mine
                    ? {
                        backgroundColor: "white",
                        margin: 5,
                      }
                    : {
                        backgroundColor: "#cfd35e",
                        margin: 5,
                      }
                }
              >
                <Image
                  source={require("../assets/profil.webp")}
                  style={{
                    width: 25,
                    height: 25,
                    borderRadius: 16,
                    borderWidth: 25,
                  }}
                ></Image>
                <Text>{item.value}</Text>
                <Text>{item.time}</Text>

                {mine && (
                  <TouchableOpacity
                    onPress={() => {
                      ref_Messagerie.child(item.id).remove();
                    }}
                  >
                    <MaterialCommunityIcons
                      name="delete-circle"
                      size={24}
                      color={"red"}
                    ></MaterialCommunityIcons>
                  </TouchableOpacity>
                )}
              </View>
            );
          }}
        />
        {/* Zone de saisie */}

        <View style={styles.inputArea}>
          <View style={styles.inputBox}>
            <Ionicons name="happy-outline" size={23} color="#C49A35" />

            <TextInput
              onChangeText={(txt) => {
                setMessage(txt);
                const ref_me_typing = ref_One_Disc.child(currentID + "typing");
                ref_me_typing.set(txt.length > 0);
              }}
              onBlur={() => {
                const ref_me_typing = ref_One_Disc.child(currentID + "typing");
                ref_me_typing.set(false);
              }}
              value={message || ""}
              placeholder="Votre message...."
              placeholderTextColor="#999"
              style={styles.input}
            />
          </View>

          <TouchableHighlight
            onPress={() => {
              if (!message || !message.trim()) {
                return;
              }

              const key = ref_Messagerie.push().key;
              const ref_oneMessage = ref_Messagerie.child(key);
              ref_oneMessage.set({
                id: key,
                type: "text",
                value: message.trim(),
                sender: currentID,
                receiver: secondID,
                time: new Date().toLocaleString(),
              });
              setMessage("");
              ref_One_Disc.child(currentID + "typing").set(false);
            }}
            style={styles.sendButton}
          >
            <Ionicons name="send" size={21} color="#FFFFFF" />
          </TouchableHighlight>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#F5F6FA",
  },

  header: {
    backgroundColor: "#FFFFFF",

    paddingHorizontal: 15,

    paddingVertical: 12,

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    elevation: 4,

    borderBottomWidth: 1,

    borderBottomColor: "#EEEEEE",
  },

  headerLeft: {
    flexDirection: "row",

    alignItems: "center",
  },

  avatar: {
    width: 48,

    height: 48,

    borderRadius: 16,

    borderWidth: 2,

    borderColor: "#C49A35",

    marginRight: 12,
  },

  nom: {
    fontSize: 17,

    fontWeight: "bold",

    color: "#222",
  },

  status: {
    fontSize: 12,

    color: "#44B878",

    marginTop: 3,
  },

  headerActions: {
    flexDirection: "row",

    alignItems: "center",

    gap: 15,
  },

  messagesContent: {
    padding: 15,

    paddingBottom: 20,
  },

  inputArea: {
    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 12,

    paddingVertical: 10,

    backgroundColor: "#F5F6FA",

    gap: 10,
  },

  inputBox: {
    flex: 1,

    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#FFFFFF",

    borderRadius: 25,

    paddingHorizontal: 14,

    height: 52,

    gap: 12,

    elevation: 2,
  },

  input: {
    flex: 1,

    fontSize: 15,

    color: "#333",
  },

  sendButton: {
    width: 50,

    height: 50,

    borderRadius: 18,

    backgroundColor: "#C49A35",

    justifyContent: "center",

    alignItems: "center",

    elevation: 3,
  },
});
