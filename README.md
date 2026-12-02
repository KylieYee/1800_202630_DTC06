# Elmo Hikes

## Overview

Our application helps people build and maintain healthy habits, especially assisting with time management. It has a goal tracker, can create reminders, has a timer (stopwatch/countdown) and can create events

Developed for the COMP 1800 course, this project applies User-Centred Design practices and agile project management, and demonstrates integration with Firebase backend services for storing user favorites.

---

## Features

- Explore different options for time management
- Create goals
- Track upcoming events
- Create, edit, delete, and mark complete reminders
- Built in stopwatch/countdown
- Responsive design for desktop and mobile

---

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Backend**: Firebase for hosting
- **Database**: Firestore

---

## Usage

To run the application locally:

1.  **Clone** the repository.
2.  **Install dependencies** by running `npm install` in the project root directory.
3.  **Start the development server** by running the command: `npm run dev`.
4.  Open your browser and visit the local address shown in your terminal (usually `http://localhost:5173` or similar).

Once the application is running:

- Goal track, set reminders, set events, or utilize the stopwatch/countdown

---

## Project Structure

```
1800_202630_DTC06/
├── src/
│   ├── main.js
│   ├── add-event.js
│   ├── add-goal.js
│   ├── authentication.js
│   ├── createReminder.js
│   ├── eachReminder.js
│   ├── firebaseConfig.js
│   ├── goals.js
│   ├── loginSignup.js
│   ├── profile.js
│   ├── reminder.js
│   ├── tracker.js
├── styles/
│   └── style.css
├── public/
├── images/
├── main.js
│   ├── blank-profile-picture-973460_1280.png
│   ├── events.jpg
│   ├── images-2.png
│   ├── images-3.png
│   ├── images-4.png
│   ├── images-5.png
│   ├── images.png
├── index.html
├── add-goal.html
├── createReminder.html
├── goal.html
├── login.html
├── main.html
├── newEvent.html
├── profile.html
├── reminder.html
├── tracker.html
├── package.json
├── package-lock.json
├── README.md
```

---

## Contributors



- **Samson Joseph** - BCIT CST student with a passion for finance and flying planes. I am mostly into combat flight simulators like DCS.
- **Nikki** - BCIT CST Student with a passion for dogs and reading. Fun fact: I buy my dogs treats and toys daily.
- **Kylie** - BCIT CST Student who likes reading and video games and has two doggies (Roxy & Pibble).

---

## Acknowledgments

- Images are for demonstrative purposes only
- Code snippets were adapted from resources such as [Stack Overflow](https://stackoverflow.com/) and [MDN Web Docs](https://developer.mozilla.org/).
- Icons sourced from [FontAwesome](https://fontawesome.com/) and images from [Unsplash](https://unsplash.com/).

---

## Limitations and Future Work

### Limitations

- Limited time management date details (e.g., inputting date/time do nothing but display).
- Time management features can be improved further

### Future Work

- Implement push reminders, reminder organized by date + repeating push reminder
- Make events a visual calendar displaying events
- Create a dark mode for better usability in low-light conditions

---

## License

This project is licensed under the MIT License. See the LICENSE file for details.
