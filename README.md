# Health Tracker

## Overview

<<<<<<< HEAD
Our project is a web application designed to help users build and maintain healthy habits while staying organized in their daily lives. The application provides tools that allow users to set daily goals, track their progress, manage reminders, and organize upcoming events.
=======
Our application helps people build and maintain healthy habits, especially assisting with time management. It has a goal tracker, can create reminders, has a timer (stopwatch/countdown) and can create events
>>>>>>> develop

Three features that support the theme (older and wiser) are
-  Daily Goals page: Allows users to set personal goals and track their progress, encouraging consistency and responsibility.
-  Reminders page: Helps users remember important activities such as studying, walking, and staying hydrated, promoting better daily habits.
-  Events page: Allows users to organize upcoming events and activities, helping them improve their time management and planning skills.
Together these features encourage users to make better decisions and build habits that can benefit them as they grow older

---

## Features

- Explore different options for time management
- Create, edit and delete goals
- Save upcoming events from events page
- Create, edit, delete, and mark complete reminders from reminder page
- Built in stopwatch/countdown from tracking page
- Responsive design for desktop and mobile
- Profile page that displays information + can be edited
- Navigation bar lets users navigate around the web application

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

1.  login in or sign up with your name and email
2.  create and delete goals.
3.  click on check box to move goal to completed section.
4.  create events.
5.  set reminders.
6.  edit and save changes in your profile.
7.  set a countdown or use the stop watch in the tracker page.
---

## Project Structure

```
1800_202630_DTC06/
├── src/
│   ├── add-event.js
│   ├── add-goal.js
│   ├── authentication.js
│   ├── createReminder.js
│   ├── firbaseConfig.js
│   ├── goals.js
│   ├── loginSignup.js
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
├── reminder.html
├── tracker.html
```

---

## Contributors



- **Samson Joseph** - BCIT CST student with a passion for finance and flying planes. I am mostly into combat flight simulators like DCS.
- **Nikki** - BCIT CST Student with a passion for dogs and reading. Fun fact: I buy my dogs treats and toys daily.
- **Kylie** - BCIT CST Student who likes reading and video games and has two doggies (Roxy & Pibble).

---

## Acknowledgments

- Images are for demonstrative purposes only
- Profile image from[https://www.google.com/imgres?q=profile%20photo%20png&imgurl=https%3A%2F%2Fpng.pngitem.com%2Fpimgs%2Fs%2F30-307416_profile-icon-png-image-free-download-searchpng-employee.png&imgrefurl=https%3A%2F%2Fwww.pngitem.com%2Fmiddle%2FhhmRJo_profile-icon-png-image-free-download-searchpng-employee%2F&docid=k05WWWYK4vNA7M&tbnid=GT7_clBqDJm7vM&vet=12ahUKEwia3o6GqbqYAxU5EDQIHZ7_FW4QnPAOegUI_QEQAA..i&w=238&h=280&hcb=2&ved=2ahUKEwia3o6GqbqYAxU5EDQIHZ7_FW4QnPAOegUI_QEQAA]
- Events image from [https://share.google/ZRXVxQxvC5mWfQour]
- Tracker  image from [https://share.google/tysUBlgQwusj0n4TJ]
- Reminder  image from [https://share.google/JhpHrYpva1i1eTOYW]
- Home  image from [https://share.google/zDVNmmw8yk7dMugtO]
- Code snippets were adapted from resources such as [Stack Overflow](https://stackoverflow.com/) and [MDN Web Docs](https://developer.mozilla.org/).
- Icons sourced from [FontAwesome](https://fontawesome.com/) and images from [Unsplash](https://unsplash.com/).

---

## Limitations and Future Work

### Limitations

- Limited time management date details (e.g., inputting date/time do nothing but display).
- unable to delete or edit events created.
- No push notification for reminders and events.
- Time management features can be improved further

### Future Work

- Implement push reminders, reminder organized by date + repeating push reminder
- Make events a visual calendar displaying events
- Implement Sleep overview feature.
- implement health score.

---
