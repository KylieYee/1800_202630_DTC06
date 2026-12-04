//functions: display reminders, checkbox reminders, delete reminders
//bootstrap imports
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";

//firestore imports
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { db } from "./firebaseConfig.js";
import { doc } from "firebase/firestore";
import {
  collection,
  getDoc,
  getDocs,
  deleteDoc
} from "firebase/firestore";
import { setDoc, arrayUnion, arrayRemove } from "firebase/firestore";

//user + user favorited reminders
let currentUser = null;
let checked = [];

// Displays reminders
const displayReminders = async (user) => {
  try {
    // Gets reminders from Firestore
    const remindersRef = collection(db, "Reminders", user.uid, "UserReminders");
    const remindersSnap = await getDocs(remindersRef);

    // gets html elements (for upcoming and completed)
    const container = document.getElementById("reminders-go-here");
    const completedContainer = document.getElementById("completed-reminders");

    //gets template for upcoming and complete
    const template = document.getElementById("reminderCardTemplate");
    const completedTemplate = document.getElementById(
      "completedReminderCardTemplate",
    );

    // Clears previous reminders
    container.innerHTML = "";

    // Goes through each reminder
    remindersSnap.forEach((doc) => {
      //gets current reminder info
      const reminder = doc.data();
      const reminderId = doc.id;

      //if reminder is in complete end current for each loop
      if (checked.includes(reminderId)) {
        return; 
      } //end of if

      let newcard = template.content.cloneNode(true); //copies template

      //sets template values
      newcard.querySelector(".card-title").textContent = reminder.title;
      newcard.querySelector(".card-date").textContent = reminder.date;
      newcard.querySelector(".card-time").textContent = reminder.time;
      newcard.querySelector(".card-frequency").textContent = reminder.frequency;
      newcard.querySelector(".card-details").textContent = reminder.details;

      newcard.querySelector(".read-more").href =
        `createReminder.html?docID=${encodeURIComponent(doc.id)}`;
      newcard.querySelector(".delete-reminder").dataset.id = doc.id;

      setupCheckbox(newcard, doc.id); //adds checkbox

      container.appendChild(newcard); //adds to html
    }); //end of forEach

    //for the checkmarked reminders
    checked.forEach((checkedId) => {
      const doc = remindersSnap.docs.find((doc) => doc.id === checkedId); //checks if reminder is checkmarked

      if (!doc) return; //if true, end

      const reminder = doc.data(); //sets reminder to doc

      let newcard = completedTemplate.content.cloneNode(true); //copies template

      //sets template values
      newcard.querySelector(".card-title").textContent = reminder.title;
      newcard.querySelector(".card-date").textContent = reminder.date;
      newcard.querySelector(".card-time").textContent = reminder.time;
      newcard.querySelector(".card-frequency").textContent = reminder.frequency;
      newcard.querySelector(".card-details").textContent = reminder.details;

      newcard.querySelector(".read-more").href =
        `createReminder.html?docID=${encodeURIComponent(doc.id)}`;
      newcard.querySelector(".delete-reminder").dataset.id = doc.id;

      setupCheckbox(newcard, doc.id); //adds checkbox

      completedContainer.appendChild(newcard); //adds to html
    });
  } catch (error) { //if error occurs
    console.error("Error loading reminders:", error); //lets dev know error occur
  } //end of catch
}; //end of displayReminders()

// Checks if user is logged in
const auth = getAuth();

//checks changes to user login state
onAuthStateChanged(auth, async (user) => {
  //if user logged in
  if (user) {
    currentUser = user; //set currentUser to true
    const userDoc = await getDoc(doc(db, "Reminders", currentUser.uid)); // Get their user doc
    checked = userDoc.data()?.checked || []; // usets checked to current checkmarked reminders
    displayReminders(user); //displays user's reminders (from firestore)
  } else {
    document.getElementById("reminders-go-here").textContent = 
      "Please log in to view your reminders."; //sets reminders section to msg asking user to log in
  } //end of else
}); //end of onAuthStateChanged()

//adds checkbox to each reminder
function setupCheckbox(card, reminderId) {
  const checkbox = card.querySelector(".check-btn"); //finds first element with check-btn in card

  //if no checkbox end function
  if (!checkbox) {
    return; //ends function
  } //end of if

  // Checks whether reminder is already in completed (in checked array)
  if (checked.includes(reminderId)) {
    checkbox.classList.replace("bi-square", "bi-check-square"); //sets empty checkbox to checked checkbox
  } //end of if

  // Connects checkbox to toggle function
  checkbox.addEventListener("click", function () {
    toggleCheckbox(checkbox, reminderId); //toggles checkbox if clicked (switches between checked and unchecked)
  }); //end of checkbox
} //end of onAuthStateChanged()

//toggles reminder checkmark in firestore
async function toggleCheckbox(checkbox, reminderId) {
  //get html elements
  const container = document.getElementById("reminders-go-here");
  const completedContainer = document.getElementById("completed-reminders");
  const userRef = doc(db, "Reminders", currentUser.uid); //gets firestore data

  const reminderCard = checkbox.closest(".col-12"); //finds class with col-12

  //if checkbox class has checkmark
  if (checkbox.classList.contains("bi-check-square")) {
    // Remove reminder from completed reminders
    await setDoc(
      userRef,
      { checked: arrayRemove(reminderId) },
      { merge: true },
    );

    checkbox.classList.replace("bi-check-square", "bi-square"); //sets checkmark to uncheck box
    checked.splice(checked.indexOf(reminderId), 1); //finds index of reminder and deletes it

    container.appendChild(reminderCard); //adds reminder to upcoming
  } else {
    // Add to completed reminders
    await setDoc(userRef, { checked: arrayUnion(reminderId) }, { merge: true });

    checkbox.classList.replace("bi-square", "bi-check-square"); //sets unchecked box to checkmark
    checked.push(reminderId); //adds to array reminderId
    completedContainer.appendChild(reminderCard); //adds reminder to completed
  } //end of else
} //end of togglecheckbox()

//deletes reminder from firestore and removes from checked (if in it)
const deleteReminder = async () => {
  //for each reminder in upcoming and completed
  ["reminders-go-here", "completed-reminders"].forEach((id) => {
    const container = document.getElementById(id); //get id of reminder

    //if reminder doesn't exist, end function
    if (!container) return;

    //if delete button is clicked
    container.addEventListener("click", async (e) => {
      const deleteId = e.target.closest(".delete-reminder"); //finds the clicked delete button

      //if reminder id doesn't exist, end function
      if (!deleteId) {
        return;
      } //end of if
      e.preventDefault(); //arbitrary that prevents browser from refreshing on click
      try {
        //checks if user is logged in
        const auth = getAuth(); //access firebase
        const user = auth.currentUser; //check if user is logged in

        const currentReminderId = deleteId.dataset.id; //gets reminder id
        
        const userRef = doc(db, "Reminders", currentUser.uid); //gets the reminder section of user
        const currentReminder = doc(
          db,
          "Reminders",
          user.uid,
          "UserReminders",
          currentReminderId,
        ); //gets the current reminder

        await deleteDoc(currentReminder); //deletes the reminder from firestore

        await setDoc(
          userRef,
          { checked: arrayRemove(currentReminderId) },
          { merge: true },
        ); //waits until firestore removed the reminder
        checked.splice(checked.indexOf(currentReminderId), 1); //removes reminder from checked array

        deleteId.closest(".col-12").remove(); //deletes the html reminder
      } catch (error) {
        showError(authErrorMessage(error)); //shows error
        console.error(error);
      } //end of catch
    }); //end of container
  }); //end of for each
}; //end of deleteReminder

deleteReminder(); //calls deleteReminder()
