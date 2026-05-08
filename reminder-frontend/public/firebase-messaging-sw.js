importScripts("https://www.gstatic.com/firebasejs/10.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.0.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAKOq2FR9jfZOVFgRrZE4Pvzf-ugPhD6CU",
  authDomain: "smart-reminder-system-755e6.firebaseapp.com",
  projectId: "smart-reminder-system-755e6",
  messagingSenderId: "236939619067",
  appId: "1:236939619067:web:064e2f941e9d95cdd41e5e"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  console.log("Received background message ", payload);

  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body
  });
});