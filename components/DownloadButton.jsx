import { useState } from "react";

// Simulated user data (replace with real user state in production)
const userData = {
  plan: "Free", // Free / Bronze / Silver / Gold
  downloadsToday: 0, // Number of videos downloaded today
};

export default function DownloadButton({ videoUrl }) {
  const [message, setMessage] = useState("");

  const handleDownload = () => {
    // Free users can download only 1 video per day
    if (userData.plan === "Free" && userData.downloadsToday >= 1) {
      setMessage("Upgrade to Premium to download more videos!");
      openRazorpay();
      return;
    }

    // Proceed with download
    const link = document.createElement("a");
    link.href = videoUrl;
    link.download = "video.mp4";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    userData.downloadsToday += 1;
    setMessage("Download started!");
  };

  const openRazorpay = () => {
    const options = {
      key: "YOUR_RAZORPAY_KEY", // Replace with your Razorpay test key
      amount: 100, // Amount in paise (₹1 = 100 paise)
      currency: "INR",
      name: "ElevanceSkills",
      description: "Premium Plan Upgrade",
      handler: function (response) {
        userData.plan = "Gold"; // Upgrade user to Gold (example)
        userData.downloadsToday = 0;
        setMessage("Payment successful! You can now download unlimited videos.");
      },
      prefill: {
        name: "Test User",
        email: "test@example.com",
      },
      theme: {
        color: "#6C5CE7",
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div>
      <button onClick={handleDownload}>Download Video</button>
      <p>{message}</p>
    </div>
  );
}