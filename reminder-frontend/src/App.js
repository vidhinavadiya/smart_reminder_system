import React, { useEffect } from "react";
import axios from "axios";
import { messaging, getToken } from "./firebase";

function App() {

  useEffect(() => {
    requestPermission();
  }, []);

  const requestPermission = async () => {
    try {
      const permission = await Notification.requestPermission();

      if (permission === "granted") {
        console.log("Notification permission granted");

        const token = await getToken(messaging, {
          vapidKey: "BEa4ypdXacq_Gc6e6RxycKfsbaaU1IhPVfNzs-xCuIlXe83UspJ0nMurC2wPdo1xjrEQINExcm-cYg04juiqKuM"
        });

        console.log("FCM TOKEN:", token);
        const userToken = localStorage.getItem("token");
        console.log("JWT TOKEN:", userToken);
              if (!userToken) {
        alert("Please login first");
        return;
      }

        // 🔥 Backend ko send karo
        await axios.post(
          "http://localhost:5000/api/users/save-token",
          { fcmToken: token },
          {
            headers: {
                Authorization: `Bearer ${userToken}`
            }
          }
        );

      } else {
        console.log("Permission denied");
      }

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>🔥 Smart Reminder Frontend</h2>
      <p>Check console for FCM Token</p>
    </div>
  );
}

export default App;