Name: Judene Brown 
Student ID: 101503637

COMP3123 lab test 2- weather app
Goal: Build a Weather App in React
Create a simple, user-friendly React app that shows the current weather for any city. Fetch real-time data from the OpenWeatherMap API (or another free public API if you prefer—see notes below) and display key details such as temperature, conditions, and a weather icon.
Learning outcomes
•
Practice API integration with React.
•
Use props, state, hooks, and lifecycle patterns.
•
Apply basic UI/UX principles and theming.
•
(Optional) Extend the app with extra features such as forecasts or enhanced styling.
Project setup
1. Project name
o Create a React app named <studentId>_comp3123_labtest2 Example: 123456789_comp3123_labtest2
2. GitHub
o Initialize a Git repo and frequently push the project to GitHub using the same name.
3. Host app on Vercel, railway or render platform
API integration
•
Primary option: OpenWeatherMap (free key required). Sign up to obtain an API key and use the current-weather endpoint:
http://api.openweathermap.org/data/2.5/weather?q=Toronto&appid={{APIkey}}
Replace {{APIkey}} with your actual key.
•
Alternative option: You may use another free public API (e.g., food, movies, citybikes, etc.). If you choose an alternative, clearly state which API you used in your README and submission.
•
Use fetch or axios or Tanstack Query for API calls.
![alt text](image.png)