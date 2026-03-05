# The Profile Project

A full-stack web application that replicates a modern profile page similar to gidy.ai. It features a responsive profile display with editing capabilities, built using React for the frontend and Flask for the backend, with SQLite as the database.

## Features

- **Profile Display**: Shows profile picture, name, bio, skills, social links, location, and website.
- **Edit Profile**: Allows updating profile information via a form.
- **Dark Mode Toggle**: Innovative feature that switches between light and dark themes for better user experience.
- **Responsive Design**: Mobile-friendly layout.
- **REST API**: Uses JSON for communication between frontend and backend.

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Python Flask
- **Database**: SQLite
- **Communication**: REST API with JSON

## Installation

1. Clone or download the project.
2. Navigate to the project root directory.

### Backend Setup

1. Install Python dependencies:
   ```
   pip install -r requirements.txt
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```
2. Install Node.js dependencies:
   ```
   npm install
   ```

## How to Run

1. Start the backend server:
   ```
   python backend/app.py
   ```
   The server will run on `http://localhost:5000`.

2. Open `frontend/index.html` in a web browser.

   Note: Due to browser security policies, opening the HTML file directly (file://) may not allow API calls to localhost. If you encounter CORS issues, serve the frontend using a local server:
   ```
   cd frontend
   python -m http.server 3000
   ```
   Then open `http://localhost:3000` in your browser.

## API Endpoints

- `GET /profile`: Retrieves the profile data.
- `PUT /profile`: Updates the profile data.

## Innovative Feature: Dark Mode Toggle

The application includes a dark mode toggle button in the header. This feature enhances user experience by allowing users to switch between light and dark themes based on their preference or environment. It uses CSS custom properties (variables) to dynamically change colors, providing a seamless transition without reloading the page. This innovation improves accessibility and reduces eye strain in low-light conditions.

## Project Structure

```
project-folder/
  backend/
    app.py
    database.db
  frontend/
    index.html
    style.css
    script.js
  requirements.txt
  README.md
```