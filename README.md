

# Rock Paper Scissors Game

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A responsive and accessible implementation of the classic Rock Paper Scissors game built with HTML, CSS and JavaScript.

## Overview

This project is an interactive browser-based version of the famous Rock Paper Scissors game. The player competes against the computer, and the first participant to reach three points wins the game.

Beyond implementing the game mechanics, this project focuses on semantic HTML, accessibility best practices, responsive design, and clean JavaScript architecture.


---

## Live Demo

🔗 Live Site: [Click here](https://codepen.io/editor/idriss-enone/pen/019ef479-e3a8-71a6-bd03-efcabe354bb2)


---

## Features

### Gameplay

* Play against a computer opponent
* Random computer choices
* Automatic score tracking
* Winner detection
* Game reset functionality

### User Interface

* Responsive layout
* Mobile-first design
* Dynamic game updates
* Visual feedback for player and computer choices

### Accessibility

* Semantic HTML5 structure
* Screen-reader friendly content
* ARIA live regions for game announcements
* Accessible headings hierarchy
* Keyboard-accessible controls

---

## Screenshots

### Desktop View

![Desktop Screenshot](./screenshots/desktop.png)

### Mobile View

![Mobile Screenshot](./screenshots/mobile.png)

### Game Result

![Game Result](./screenshots/result.png)

---

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)

### Development Tools

* Git
* GitHub
* VS Code

---

## Accessibility Improvements

This project was developed with accessibility in mind.

Implemented improvements include:

* Semantic landmarks (`main`, `section`, `details`)
* Proper heading hierarchy
* Alternative text for game images
* ARIA live regions for announcing results
* Screen-reader-only content using the `.sr-only` utility class
* Keyboard-friendly interactive elements

---

## JavaScript Concepts Practiced

### DOM Manipulation

* Selecting DOM elements
* Updating text dynamically
* Updating images dynamically

### Event Handling

* Button click events
* Reset game events

### State Management

The application maintains and updates:

* Player score
* Computer score
* Current game state

### Conditional Logic

Implementation of the game rules:

* Rock beats Scissors
* Scissors beats Paper
* Paper beats Rock

### Randomization

The computer choice is generated using:

```javascript
Math.floor(Math.random() * options.length)
```

### Clean Code Principles

* Meaningful variable names
* Single-responsibility functions
* Separation of concerns
* Reduced code duplication

---

## Project Structure

```text
rock-paper-scissors-game/
│
├── assets/
│   ├── Rock.png
│   ├── Paper.png
│   └── Scissors.png
│
├── screenshots/
│   ├── desktop.png
│   ├── mobile.png
│   └── result.png
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/rock-paper-scissors-game.git
```

Navigate into the project:

```bash
cd rock-paper-scissors-game
```

Open the project:

```bash
open index.html
```

Or simply launch it using VS Code Live Server.

---

## Challenges Encountered

During development, several challenges were addressed:

* Structuring semantic HTML correctly
* Improving accessibility for screen readers
* Managing game state efficiently
* Dynamically updating player and computer choices
* Maintaining clean and readable JavaScript code

---

## What I Learned

This project helped reinforce my understanding of:

* Semantic HTML
* Web accessibility fundamentals
* Responsive CSS design
* DOM manipulation
* JavaScript event handling
* State management
* Clean Code principles
* Git workflow and commit organization

It also highlighted the importance of building applications that are both functional and accessible to all users.

---

## Future Improvements

* Add animations for choices
* Add sound effects
* Implement difficulty levels
* Store game statistics using Local Storage
* Add dark/light theme support

---

## 👨‍💻 Author

**Idriss ENONE**



