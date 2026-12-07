React Native – Exam Project
Functional Guide - Template


1.	Project Overview
Application Name: Meallu
Application Category / Topic: Nutrition and Meal Planning
Main Purpose (2–4 sentences): Meallu is a mobile application for meal planning and calorie tracking. Users can record their daily meals, find recipes and save their favorite recipes. The application helps users organize their meals and track their daily calorie goals.

2.	User Access & Permissions
*Guest (Not Authenticated)
Guest users can:
Access the guest home screen.
Browse recipes.
Search recipes and filter them by category.
View recipe details.
Change the application theme.
Register or log in.
Guests cannot add food to the diary, save favorite recipes or access personal statistics.

*Authenticated User
Logged-in users have access to five main tabs:
Home
Calendar
Diary
Recipes
Profile

They can view recipe details, favorite recipes and personal statistics.
Logged-in users can add, edit and delete diary entries, save and remove favorite recipes, change their calorie goals and edit their personal information.
They can also change their profile picture and enable biometric authentication.

3.	Authentication & Session Handling
Authentication Flow
1.When the application starts, it checks if the user has an active session.
2.Firebase Authentication checks the authentication status.
3.After successful login or registration, the user gets access to all personal features.
4.After logout, the user returns to guest mode.

Session Persistence
The user session is saved using Firebase Authentication and AsyncStorage.
When the application starts again, Firebase checks the saved session and automatically logs in the user if the session is still active.

If biometric authentication is enabled, the user must unlock the saved session first.

4.	Navigation Structure
Root Navigation Logic
The application checks the authentication status and displays different content for guest and logged-in users.
Guest users can browse recipes, but they must log in to access personal features.

Main Navigation
The application uses bottom tab navigation with five tabs:
Home
Calendar
Diary
Recipes
Profile

Nested Navigation
The application uses Stack Navigation together with Tab Navigation.
Additional screens include:
Recipe details
Favorite recipes
Statistics
Login
Registration

5.	List → Details Flow
List / Overview Screen
The Recipes screen displays a list of recipes loaded from an external API.
Each recipe shows information such as its name, image, calories and cooking time.
Users can search recipes by name, filter them by category and select a recipe.

Details Screen
When the user presses a recipe card, the application opens the recipe details screen.
The recipe ID is passed through route parameters.
The details screen displays the recipe information, ingredients, instructions, calories and servings.
Logged-in users can add the recipe to their diary or save it as a favorite.

6.	Data Source & Backend
Backend Type
The application uses a backend with Firebase.
Firebase Authentication is used for registration, login and password recovery.
Firebase Firestore stores:
User information
Diary entries
Favorite recipes
Daily calorie goals
Theme preferences
The application also uses the DummyJSON Recipes API to load recipes.
Firebase security rules protect personal user data.

7.	Data Operations (CRUD)
Describe the implemented data operations:
Read (GET)
Recipes are loaded from the DummyJSON API and displayed on the Recipes screen.
Diary entries, favorite recipes and personal settings are loaded from Firebase Firestore.

Create (POST)
Users can add food manually or select a recipe and add it to their daily diary.
Users can also save recipes to their favorite list.
The new data is saved in Firebase Firestore.

Update / Delete (Mutation)
Users can:
Edit diary entries.
Delete diary entries.
Remove favorite recipes.
Change their personal information.
Change their daily calorie goal.
Change their theme preferences.
Changes are saved in Firebase Firestore. The application updates the displayed information after the changes.

8.	Forms & Validation
The application uses custom forms and validation logic.
Validation messages are displayed when the user enters invalid information.

9.	List all forms in the application:
Login form
Registration form
Password recovery form
Personal information form
Daily calorie goal form
Add food form
Add recipe form
Edit diary entry form

Validation Rules
Name:
Required field.

Email:
Required field.
Must have a valid email format.

Registration password:
Required field.
Must contain at least 8 characters.

Confirm password:
Required field.
Must match the password.

Daily calorie goal:
Must be a positive whole number.

10. Native Device Features
Used Native Features
Camera / Image Picker
Biometrics

Usage Description
Camera / Image Picker:
This feature is used on the Profile screen. Users can take a photo with their camera or select an image from their phone gallery.
The selected image is used as a profile picture and is saved locally on the device.

Biometrics:
Users can enable biometric authentication from their profile security settings.
This feature allows users to unlock their saved session using supported device biometrics, such as a fingerprint.

11. Typical User Flow
1.The user opens the application.
2.The user registers or logs in.
3.The user selects a date from the calendar.
4.The user adds food or a recipe to the diary.
5.The user checks the daily calories.
6.The user views weekly or monthly statistics.
7.The user browses recipes and saves favorite recipes.

12. Error & Edge Case Handling
Authentication errors:
The application displays error messages for invalid email addresses, incorrect passwords and registration errors.

Network or data errors:
The application handles errors when loading recipes or saving user data. Error messages are displayed when an operation fails.

Empty or missing data states:
The application displays messages when there are no diary entries or favorite recipes.
Missing nutrition information is handled without adding incorrect nutrition values.
The application also handles camera permission errors and failed biometric authentication.

Android APK link: https://github.com/anitsa11/Meallu/releases/download/v1.0.0/Meallu-v1.0.0.apk