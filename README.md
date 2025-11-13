# React Notes App – Assignment


This project is the **React.js version** of the assignment that requires:


## Features Implemented


### 1. **Local User Registration**
- Name, Email, Password stored in localStorage
- No backend required


### 2. **PIN Code API Integration**
Uses the free India Postal Pincode API:
```
https://api.postalpincode.in/pincode/<PIN>
```
User can:
- Enter a PIN
- Fetch all addresses
- Choose one
- Save it locally


### 3. **Notes Module**
User can:
- Create a note
- Edit a note
- Delete a note
- Share with team members
- Control permissions (Read / Read+Edit)
- Everything stored in localStorage


### 4. **Hardcoded Team Members**
```
Rohan
Priya
Alex
```
Each can be given either `read` or `edit` access.

---

## Folder Structure
```
src/
  api/pincode.js
  components/
    Register.jsx
    AddressForm.jsx
    NoteForm.jsx
    NotesList.jsx
  pages/
    Home.jsx
    Dashboard.jsx
  utils/storage.js
  App.jsx
  main.jsx
  index.css
  public/
    manifest.json
```

---

## Running the Project

### **1. Install dependencies**
```
npm install
```

### **2. Start development server**
```
npm run dev
```

### **3. Open the App**
Usually at:
```
http://localhost:5173
```
---

## 🛠 Technologies Used
- React 18
- Vite
- LocalStorage
- Fetch API

## 📌 Notes
- This app is **local-only**, no backend.
- PIN Code API is the only network call.
- To reset the app:
Open browser console → Application → Local Storage → Clear.
