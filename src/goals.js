// Imports Firestore database access and authentication state handling.
import { db } from "./firebaseConfig.js";
import { onAuthReady } from "./authentication.js";

// Imports Firestore functions for querying, deleting, and updating goals.
import {
    collection,
    doc,
    deleteDoc,
    getDocs,
    updateDoc
} from "firebase/firestore";

// Redirects signed-out users and loads the current user's goals.
onAuthReady(async function (user) {

    if (!user) {
        location.href = "login.html";
        return;
    }

    // Queries only the goals stored under this authenticated user.
    await loadGoals(user);

});

// Retrieves all goals and creates one interactive card for each goal.
async function loadGoals(user) {

    // Finds the lists used for incomplete and completed goals.
    const goalsList = document.getElementById("goals-list");
    const completedGoalsList = document.getElementById("completed-goals-list");

    try {

        // Targets the signed-in user's goals collection in Firestore.
        const goalsCollection = collection(
            db,
            "users",
            user.uid,
            "goals"
        );

        const snapshot = await getDocs(goalsCollection);

        // Clears old cards before rebuilding the goal lists.
        goalsList.replaceChildren();
        completedGoalsList.replaceChildren();

        // Creates a card for every Firestore goal document.
        snapshot.forEach(function (goalDoc) {

            // Reads the goal fields from its Firestore document.
            const goal = goalDoc.data();

            // Creates a responsive Bootstrap grid column.
            const column = document.createElement("div");
            column.className = "col-md-6 col-lg-4 goal-card";

            // Creates the Bootstrap card that contains each goal.
            const card = document.createElement("div");
            card.className = "card h-100";

            const cardBody = document.createElement("div");
            cardBody.className = "card-body";

            // Creates a row that holds the title and action buttons.
            const titleRow = document.createElement("div");
            titleRow.className = "d-flex justify-content-between align-items-start";

            const titleActions = document.createElement("div");
            titleActions.className = "d-flex align-items-start gap-2";

            // Displays the saved goal title.
            const title = document.createElement("h5");
            title.className = "card-title";
            title.textContent = goal.title;

            // Creates the button that deletes this goal.
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "btn btn-sm btn-outline-danger";
            deleteButton.textContent = "Delete";
            deleteButton.setAttribute("aria-label", `Delete ${goal.title}`);

            // Confirms deletion, then removes the goal document and card.
            deleteButton.addEventListener("click", async function () {
                if (!confirm(`Are you sure you want to delete "${goal.title}"?`)) {
                    return;
                }

                deleteButton.disabled = true;

                try {
                    // Deletes this goal using its unique Firestore document ID.
                    await deleteDoc(
                        doc(db, "users", user.uid, "goals", goalDoc.id)
                    );
                    // Removes the card immediately after a successful deletion.
                    column.remove();
                    setEmptyStateIfNeeded(goalsList, "You haven't created any goals yet.");
                    setEmptyStateIfNeeded(completedGoalsList, "No completed goals yet.");
                } catch (error) {
                    // Reports deletion failures and re-enables the delete button.
                    console.error("Error deleting goal:", error);
                    alert("Could not delete your goal.");
                    deleteButton.disabled = false;
                }
            });

            // Creates the completion checkbox label.
            const completedLabel = document.createElement("label");
            completedLabel.className = "form-check";

            const completedCheckbox = document.createElement("input");
            completedCheckbox.type = "checkbox";
            completedCheckbox.className = "form-check-input";

            // Sets the checkbox from the saved completion field.
            completedCheckbox.checked = goal.completed === true;
            completedCheckbox.setAttribute("aria-label", `Mark ${goal.title} as complete`);
            
            // Saves checkbox changes and moves the card between goal lists.
            completedCheckbox.addEventListener("change", async function () {
                const isCompleted = completedCheckbox.checked;
                completedCheckbox.disabled = true;

                try {
                    // Updates only the completion field in this goal document.
                    await updateDoc(
                        doc(db, "users", user.uid, "goals", goalDoc.id),
                        { completed: isCompleted }
                    );

                    // Moves the card to the matching completed or active list.
                    const sourceList = isCompleted ? goalsList : completedGoalsList;
                    const destinationList = isCompleted ? completedGoalsList : goalsList;
                    destinationList.querySelector(".goal-empty-state")?.remove();
                    destinationList.appendChild(column);
                    setEmptyStateIfNeeded(
                        sourceList,
                        isCompleted ? "You haven't created any goals yet." : "No completed goals yet."
                    );
                } catch (error) {
                    // Reverts the checkbox and alerts the user if saving fails.
                    console.error("Error updating goal completion:", error);
                    completedCheckbox.checked = !isCompleted;
                    alert("Could not update your goal.");
                } finally {
                    // Allows the checkbox to be used again after the update.
                    completedCheckbox.disabled = false;
                }
            });

            completedLabel.appendChild(completedCheckbox);
            titleRow.appendChild(title);
            titleActions.appendChild(completedLabel);
            titleActions.appendChild(deleteButton);
            titleRow.appendChild(titleActions);

            // Displays the saved goal description below the title row.
            const description = document.createElement("p");
            description.className = "card-text";
            description.textContent = goal.description;

            // Builds the card hierarchy and adds it to the card body.
            cardBody.appendChild(titleRow);
            cardBody.appendChild(description);

            card.appendChild(cardBody);
            column.appendChild(card);

            // Places active goals in the active list and completed goals in the completed list.
            (goal.completed === true ? completedGoalsList : goalsList).appendChild(column);

        });

        // Adds an empty-state message if either list has no cards.
        setEmptyStateIfNeeded(goalsList, "You haven't created any goals yet.");
        setEmptyStateIfNeeded(completedGoalsList, "No completed goals yet.");

    } catch (error) {

        // Reports goal-loading failures in the console and on the page.
        console.error("Error loading goals:", error);
        goalsList.textContent = "Could not load your goals.";
        completedGoalsList.textContent = "Could not load your goals.";

    }

    // Creates a message only when a goals list is empty.
    function setEmptyStateIfNeeded(list, message) {
        if (list.querySelector(".goal-card")) {
            return;
        }

        const emptyMessage = document.createElement("p");
        emptyMessage.className = "col-12 goal-empty-state";
        emptyMessage.textContent = message;
        list.replaceChildren(emptyMessage);
    }

}