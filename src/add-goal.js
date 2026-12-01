// Imports Firestore database access and authentication state handling.
import { db } from "./firebaseConfig.js";
import { onAuthReady } from "./authentication.js";

// Imports Firestore collection functions and the server timestamp helper.
import {
    collection,
    addDoc,
    serverTimestamp
} from "firebase/firestore";

// Stores the currently signed-in user while the goal form is on the page.
let currentUser = null;

// Redirects signed-out users and saves the authenticated user for later.
onAuthReady(function (user) {

    if (!user) {
        location.href = "login.html";
        return;
    }

    currentUser = user;

});

// Reads and validates the goal form, then saves a new goal document.
async function saveGoal(event) {

    // Prevents the form submission from refreshing the page.
    event.preventDefault();

    // Wait for Firebase authentication before allowing the save.
    if (!currentUser) {
        alert("Please wait for login verification.");
        return;
    }

    // Builds the goal data to store in Firestore.
    const newGoal = {
        title: document.getElementById("goal-title").value.trim(),
        description: document.getElementById("goal-description").value.trim(),
        completed: false,
        createdAt: serverTimestamp()
    };

    // Checks that both required goal fields contain text.
    if (!newGoal.title || !newGoal.description) {
        alert("Please fill in both fields.");
        return;
    }

    try {

        // Adds the goal as a document under the signed-in user's goals collection.
        await addDoc(
            collection(db, "users", currentUser.uid, "goals"),
            newGoal
        );

        // Opens the goals page after the document is saved.
        location.href = "goal.html";

    } catch (error) {

        // Reports technical errors in the console and a simple message to the user.
        console.error("Error saving goal:", error);
        alert("Could not save your goal.");

    }

}

// Connects the save function to the goal form's submit event.
document.getElementById("goal-form")
    .addEventListener("submit", saveGoal);