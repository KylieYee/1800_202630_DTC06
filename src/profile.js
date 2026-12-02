// Imports the Firebase function used to update the user's login display name.
import { updateProfile } from "firebase/auth";
// Imports Firestore functions used to read and save the profile document.
import { doc, getDoc, setDoc } from "firebase/firestore";
// Runs code only after Firebase authentication has been initialized.
import { onAuthReady } from "./authentication.js";
// Provides the initialized Firestore database instance.
import { db } from "./firebaseConfig.js";

// Finds the profile form and each element that displays or edits profile data.
const profileForm = document.getElementById("profile-form");
const welcomeName = document.getElementById("profile-welcome-name");
const nameInput = document.getElementById("profile-name");
const ageInput = document.getElementById("profile-age");
const heightInput = document.getElementById("profile-height");
const weightInput = document.getElementById("profile-weight");
const editButton = document.getElementById("profile-edit");
const saveButton = document.getElementById("profile-save");
const message = document.getElementById("profile-message");
// Stores all editable profile inputs so they can be changed together.
const profileInputs = [nameInput, ageInput, heightInput, weightInput];

// Keeps the currently signed-in Firebase user available throughout this file.
let currentUser = null;

// Waits for Firebase authentication to determine the signed-in user's state.
onAuthReady(async function (user) {
    // Sends unauthenticated users to the login page.
    if (!user) {
        location.href = "login.html";
        return;
    }

    currentUser = user;
    // Shows the user's login name, email, or a fallback while the profile loads.
    welcomeName.textContent = user.displayName || user.email || "there";

    try {
        // Looks for a Firestore document at users/<authenticated-user-id>.
        const profileSnapshot = await getDoc(doc(db, "users", user.uid));
        const profile = profileSnapshot.exists() ? profileSnapshot.data() : {};
        // Uses the saved profile name, or falls back to the Firebase login name.
        const name = typeof profile.name === "string" && profile.name.trim()
            ? profile.name
            : user.displayName || "";

        nameInput.value = name;
        ageInput.value = profile.age ?? "";
        heightInput.value = profile.height ?? "";
        weightInput.value = profile.weight ?? "";
        welcomeName.textContent = name || user.email || "there";
        // Allows editing only after the profile has loaded successfully.
        editButton.disabled = false;
    } catch (error) {
        // Logs the technical error and displays a friendly message to the user.
        console.error("Error loading profile:", error);
        showMessage("Could not load your profile. Please try again.", "text-danger");
    }
});

// Enables profile editing when the Edit button is clicked.
editButton.addEventListener("click", function () {
    profileInputs.forEach(function (input) {
        // Removes read-only protection from every profile input.
        input.readOnly = false;
    });
    editButton.disabled = true;
    saveButton.disabled = false;
    message.textContent = "";
    // Moves focus to the name field so the user can begin editing.
    nameInput.focus();
});

// Runs when the profile form is submitted with the Save button.
profileForm.addEventListener("submit", async function (event) {
    // Prevents the browser from refreshing the page during form submission.
    event.preventDefault();

    if (!currentUser || !profileForm.reportValidity()) {
        // Stops saving if there is no user or if an HTML input is invalid.
        return;
    }

    const name = nameInput.value.trim();
    // Requires a full name instead of allowing an empty or whitespace-only value.
    if (!name) {
        showMessage("Please enter your full name.", "text-danger");
        nameInput.focus();
        return;
    }

    // Creates the profile object to store in Firestore.
    const profile = {
        name,
        // Converts blank numeric fields to null and entered values to numbers.
        age: ageInput.value === "" ? null : Number(ageInput.value),
        height: heightInput.value === "" ? null : Number(heightInput.value),
        weight: weightInput.value === "" ? null : Number(weightInput.value)
    };

    editButton.disabled = true;
    saveButton.disabled = true;
    // Gives the user feedback before the save request finishes.
    showMessage("Saving your profile...", "text-muted");

    try {
        // Saves or merges the profile document without replacing unrelated fields.
        await setDoc(doc(db, "users", currentUser.uid), profile, { merge: true });
    } catch (error) {
        // Reports save failure and restores the editing buttons.
        console.error("Error saving profile:", error);
        showMessage("Could not save your profile. Please try again.", "text-danger");
        editButton.disabled = false;
        saveButton.disabled = false;
        return;
    }

    try {
        // Updates the Firebase authentication display name after Firestore succeeds.
        await updateProfile(currentUser, { displayName: name });
        welcomeName.textContent = name;
        setEditing(false);
        showMessage("Profile saved.", "text-success");
    } catch (error) {
        // Firestore details may still have saved even if the login name update fails.
        console.error("Error updating login profile name:", error);
        welcomeName.textContent = name;
        setEditing(false);
        showMessage(
            "Profile details were saved, but the login profile name could not be updated.",
            "text-warning"
        );
    }
});

// Centralizes read-only and button states for editing mode.
function setEditing(isEditing) {
    profileInputs.forEach(function (input) {
        // Inputs are read-only unless editing mode is active.
        input.readOnly = !isEditing;
    });
    // Edit is available in read-only mode; Save is available in editing mode.
    editButton.disabled = isEditing;
    saveButton.disabled = !isEditing;
}

// Updates the status message text and its Bootstrap text color class.
function showMessage(text, className) {
    message.textContent = text;
    message.className = `mt-3 mb-0 ${className}`;
}
