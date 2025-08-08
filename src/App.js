import { useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBsj8gDvbbwG_Q4VHicTfA9nGLKH4sgJpQ",
  authDomain: "bookflow-8e318.firebaseapp.com",
  projectId: "bookflow-8e318",
  storageBucket: "bookflow-8e318.firebasestorage.app",
  messagingSenderId: "513924353434",
  appId: "1:513924353434:web:aa072ce80983f6911ffe23",
  measurementId: "G-VQ9NW8M3WJ",
};

// Initialize Firebase (only once)
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Your actual React component
function App() {
  useEffect(() => {
    console.log("Firebase Initialized");
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>📚 Bookflow is alive!</h1>
      <p>Firebase has been set up. You can now start building your app here.</p>
    </div>
  );
}

export default App;
