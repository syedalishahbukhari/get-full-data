const firebaseConfig = {
    apiKey: "AIzaSyAnejzVLMT4eX1F_r1N7YLCoX2Fr-ZJZJU",
    authDomain: "home-1-2449c.firebaseapp.com",
    projectId: "home-1-2449c",
    storageBucket: "home-1-2449c.firebasestorage.app",
    messagingSenderId: "98055946223",
    appId: "1:98055946223:web:f545338e87fe36f6e9401a"
  };

  // Initialize Firebase
    firebase.initializeApp(firebaseConfig);

    let db = firebase.firestore()