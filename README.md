CabOnline Digital Sign App

A simple React Native application designed for internal company use on Android tablets. The app functions as a digital sign, allowing a user to input text on one screen and display it in a large, high-contrast format on a second screen, mimicking the look of a digital taxi display board.

The project was built using the Expo managed workflow for ease of development and deployment.

✨ Key Features

Two-Screen Workflow:

An initial Entry Screen for text input, localized in Swedish.

A Display Screen that shows the formatted text on a simulated digital board.

Responsive Design: The layout automatically adjusts for both portrait and landscape orientations, ensuring it looks good on various screen sizes and rotations.

Custom Branding: Features the official CabOnline logo and a UI styled to match the company's aesthetic.

User-Friendly Input:

All text is automatically converted to uppercase.

The input view adjusts to avoid being covered by the on-screen keyboard.

Persistent State: The last entered text is remembered when navigating back to the entry screen.

🛠️ Tech Stack

React Native: The core framework for building the native application.

Expo: Used for the managed workflow, simplifying development, building, and updates.

React Navigation: Handles the navigation between the entry screen and the board display screen.

🚀 Setup and Running the Project

To run this project in a development environment, follow these steps:

Prerequisites

Node.js (LTS version) installed.

An Android device/emulator with the Expo Go app installed.

Installation

Clone the repository:

git clone <your-repository-url>


Navigate into the project directory:

cd FinalBoardApp


Install the dependencies:

npm install


Running the App

Start the development server:

npm start


Open the app on your device:

Scan the QR code displayed in the terminal using the Expo Go app on your Android device or emulator.

📦 Deployment

The final .apk file for deployment on company devices (e.g., via Samsung Knox) can be generated using Expo Application Services (EAS).

Install the EAS CLI:

npm install -g eas-cli


Log in and configure the project:

eas login
eas build:configure


Build the APK:

eas build --platform android --profile preview


This will produce a downloadable .apk file ready for distribution.

📄 License

This project is for internal use only.
