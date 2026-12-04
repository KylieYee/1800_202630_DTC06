//functions: loadReminder (submit)

import { getAuth, onAuthStateChanged } from "firebase/auth";
import { collection, addDoc, serverTimestamp, doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";

const params = new URLSearchParams(window.location.search); //gets query param after ?
const reminderId = params.get("docID"); //gets the id from params

//loads reminder into editor
const loadReminder = async (user) => {
  if (!reminderId) return; //if reminderId does not exist, end function

  const reminderRef = doc(
    db,
    "Reminders",
    user.uid,
    "UserReminders",
    reminderId,
  ); //pointer to reminder

  const reminderSnap = await getDoc(reminderRef); //gets the current reminder

  //if reminder exist
  if (reminderSnap.exists()) {
    const reminder = reminderSnap.data(); //get data from reminderSnap

    //input data from reminder to html
    document.getElementById("reminder-title").value = reminder.title;
    document.getElementById("date-select").value = reminder.date;
    document.getElementById("time-select").value = reminder.time;
    document.getElementById("reminder-frequency").value = reminder.frequency;
    document.getElementById("reminder-details").value = reminder.details;

    document.getElementById("submit-button").innerHTML = "Save Changes";
  } //end of if
}; //end of loadReminder

//submit form to firestore
const submitForm = async () => {
  //on submit save data
  document
    .getElementById("reminderForm")
    .addEventListener("submit", async (e) => {
      e.preventDefault(); //abitrary, prevents refresh

      //gets user
      const auth = getAuth(); //connects to authentication system
      const user = auth.currentUser; //gets login status

      //gets values
      const title = document.getElementById("reminder-title").value;
      const selectedDate = document.getElementById("date-select").value;
      const selectedTime = document.getElementById("time-select").value;
      const selectedFrequency =
        document.getElementById("reminder-frequency").value;
      const details = document.getElementById("reminder-details").value;
    
      try { //adds to firestore
        const reminderData = {
          userId: user.uid,
          date: selectedDate,
          time: selectedTime,
          frequency: selectedFrequency,
          title: title,
          details: details,
        };

        //if reminder exist
        if (reminderId) {
          // Updates existing reminder
          const reminderRef = doc(
            db,
            "Reminders",
            user.uid,
            "UserReminders",
            reminderId,
          );

          await updateDoc(reminderRef, reminderData); //updates reminder
        } else {
          // Creates new reminder
          await addDoc(collection(db, "Reminders", user.uid, "UserReminders"), {
            ...reminderData, ///... gets all data from reminderData
            createdAt: serverTimestamp(),
          }); //end of addDoc
        } //end of else

        document.getElementById("reminderForm").reset(); //clears the form
        location.href = "reminder.html"; //sets user to reminder.html
      } catch (error) { //catch errors
        showError(authErrorMessage(error));
        console.error(error);
      } //end of catch
    }); //end of eventListner
}; //end of submitForm

submitForm(); //calls submitForm

//on login status change
onAuthStateChanged(getAuth(), (user) => {
  //if user exist, load reminders
  if (user) {
    loadReminder(user);
  } //end of if
}); //end of onAuthStatechanged()