import { useEffect, useState } from "react";

export default function ThemeSwitcher({ userCity, onAuth }) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const updateTheme = () => {
      const now = new Date();
      const hours = now.getHours();

      // South India states
      const southStates = ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Telangana"];
      const isSouth = southStates.includes(userCity);

      // Light theme 10:00 AM – 12:00 PM in South India
      if (isSouth && hours >= 10 && hours < 12) setTheme("light");
      else setTheme("dark");

      document.body.style.backgroundColor = theme === "light" ? "#ffffff" : "#1e1e1e";
      document.body.style.color = theme === "light" ? "#000000" : "#ffffff";
    };

    updateTheme();
  }, [theme, userCity]);

  const handleLogin = async () => {
    // Simulate OTP verification based on region
    const southStates = ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Telangana"];
    const isSouth = southStates.includes(userCity);

    let otpMethod = isSouth ? "email" : "mobile";
    const otp = Math.floor(100000 + Math.random() * 900000);

    alert(`OTP sent via ${otpMethod}: ${otp}`);
    // Call callback to validate OTP externally
    onAuth?.(otp);
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <p>Current Theme: {theme}</p>
      <button onClick={handleLogin}>Send OTP for Login</button>
    </div>
  );
}