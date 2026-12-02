// Imports Firestore database access and authentication state handling.
import { db } from "./firebaseConfig.js";
import { onAuthReady } from "./authentication.js";
// Imports Firestore functions for creating, loading, and timestamping events.
import {
    addDoc,
    collection,
    getDocs,
    serverTimestamp
} from "firebase/firestore";

// Stores the signed-in user until events are loaded or submitted.
let currentUser = null;

// Redirects signed-out users and loads events for the authenticated account.
onAuthReady(async function (user) {
    if (!user) {
        location.href = "login.html";
        return;
    }

    currentUser = user;
    await loadEvents(user);
});

// Finds the event form and elements used to display or submit event data.
const eventForm = document.getElementById("event-form");
const eventMessage = document.getElementById("event-message");
const submitButton = eventForm.querySelector('button[type="submit"]');
const eventsList = document.getElementById("events-list");

// Fetches this user's events and displays them as date-sorted cards.
async function loadEvents(user) {
    // Gives immediate feedback while the Firestore query is running.
    eventsList.textContent = "Loading your events...";

    try {
        // Targets the events collection stored under the signed-in user.
        const eventsCollection = collection(db, "users", user.uid, "events");
        const snapshot = await getDocs(eventsCollection);

        if (snapshot.empty) {
            // Displays an empty-state message when no events exist.
            eventsList.textContent = "You haven't added any events yet.";
            return;
        }

        // Converts Firestore documents to plain objects and sorts by date.
        const events = snapshot.docs
            .map((eventDoc) => eventDoc.data())
            .sort((first, second) => first.date.localeCompare(second.date));

        // Removes the loading message before adding event cards.
        eventsList.replaceChildren();

        events.forEach((savedEvent) => {
            // Creates a responsive grid column for the event card.
            const column = document.createElement("div");
            column.className = "col-md-6 col-lg-4";

            const card = document.createElement("div");
            card.className = "card h-100";

            // Creates the card content area.
            const cardBody = document.createElement("div");
            cardBody.className = "card-body";

            const title = document.createElement("h3");
            title.className = "card-title h5";
            title.textContent = savedEvent.title;

            // Creates a date element and converts the stored date to a readable format.
            const date = document.createElement("time");
            date.className = "card-text";
            date.dateTime = savedEvent.date;
            date.textContent = new Intl.DateTimeFormat(undefined, {
                dateStyle: "long"
            }).format(new Date(`${savedEvent.date}T00:00:00`));

            // Builds and adds the completed card to the events list.
            cardBody.append(title, date);
            card.appendChild(cardBody);
            column.appendChild(card);
            eventsList.appendChild(column);
        });
    } catch (error) {
        // Reports loading failures in the console and to the page.
        console.error("Error loading events:", error);
        eventsList.textContent = "Could not load your events.";
    }
}

// Saves submitted event data and refreshes the visible event cards.
eventForm.addEventListener("submit", async function (event) {
    // Prevents a page refresh when the form is submitted.
    event.preventDefault();

    // Stops saving until Firebase authentication has provided a user.
    if (!currentUser) {
        eventMessage.textContent = "Please wait for login verification.";
        return;
    }

    // Reads and trims the event title and selected date.
    const title = document.getElementById("event-title").value.trim();
    const date = document.getElementById("event-date").value;

    // Requires both an event title and a date.
    if (!title || !date) {
        eventMessage.textContent = "Enter an event name and choose a date.";
        return;
    }

    // Prevents duplicate submissions while the event is being saved.
    submitButton.disabled = true;
    eventMessage.textContent = "";

    try {
        // Adds the event document under the signed-in user's events collection.
        await addDoc(collection(db, "users", currentUser.uid, "events"), {
            title,
            date,
            createdAt: serverTimestamp()
        });

        // Clears the form, confirms success, and reloads all event cards.
        eventForm.reset();
        eventMessage.textContent = "Event added.";
        await loadEvents(currentUser);
    } catch (error) {
        // Reports saving failures in the console and on the page.
        console.error("Error saving event:", error);
        eventMessage.textContent = "Could not save your event.";
    } finally {
        // Re-enables the submit button after success or failure.
        submitButton.disabled = false;
    }
});
