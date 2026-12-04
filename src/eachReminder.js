// displayReminders (when editing)

import { getAuth, onAuthStateChanged } from "firebase/auth";
import { db } from "./firebaseConfig.js";
import { doc, getDoc, } from "firebase/firestore";

// Declare variable: the hike ID from the URL (eachHike.html?docID=abc123)
const params = new URL(window.location.href).searchParams;
const reminderId = params.get("docID");

// Fetch the reminder and display it
async function displayReminder(user) {
  try {
    const reminderRef = doc(
      db,
      "Reminders",
      user.uid,
      "UserReminders",
      reminderId,
    ); //gets the reminder

    const reminderSnap = await getDoc(reminderRef); //gets doc of reminder

    //if reminder doesn't exist, end function
    if (!reminderSnap.exists()) {
      document.getElementById("reminderTitle").textContent =
        "Reminder not found."; //set reminder title as reminder not found
      return;
    } //end of if

    const reminder = reminderSnap.data(); //returns all document fields from firestore

    //gets reminder data and sets it to html
    document.getElementById("reminderTitle").textContent = reminder.title;
    document.getElementById("reminderDate").textContent = reminder.date;
    document.getElementById("reminderTime").textContent = reminder.time;
    document.getElementById("reminderFrequency").textContent =
      reminder.frequency;
    document.getElementById("reminderDetails").textContent = reminder.details;
  } catch (error) {
    console.error("Error loading reminder:", error);
    document.getElementById("reminderTitle").textContent =
      "Error loading reminder.";
  } //end of catch
} //end of displayReminder()

const auth = getAuth(); //gets auth object from firestore
//when login status changes
onAuthStateChanged(auth, (user) => {
  //if user exist
  if (user) {
    displayReminder(user); //displays reminder
  } else {
    document.getElementById("reminderTitle").textContent =
      "Please log in to view this reminder.";
  } //end of else
}); //end of onAuthStateChanged()
