// Import the functions you need from the SDKs you need
import app from "firebase/compat/app";

import "firebase/compat/auth";
import "firebase/compat/database";
const firebaseConfig = {
  apiKey: "AIzaSyA429q1lAiUpuYU-qneZMBzWGN7zzxs-sE",
  authDomain: "whatsapp-b9361.firebaseapp.com",
  databaseURL: "https://whatsapp-b9361-default-rtdb.firebaseio.com",
  projectId: "whatsapp-b9361",
  storageBucket: "whatsapp-b9361.firebasestorage.app",
  messagingSenderId: "1069697543568",
  appId: "1:1069697543568:web:df69cc32cade5c100c1715"
};

// Initialize Firebase
const firebase = app.initializeApp(firebaseConfig);
export default firebase;

import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://xabqffqnzqzflfwmjgxr.supabase.co";
const supabaseKey = "sb_publishable_xOfLsIFOEX2RSKkFaqX6-w_fEXLvUV8";
 const supabase = createClient(supabaseUrl, supabaseKey);
export { supabase };