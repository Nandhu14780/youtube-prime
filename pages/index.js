import React, { useState, useEffect } from "react";
import PlanUpgrade from "../components/PlanUpgrade";
import VideoPlayer from "../components/VideoPlayer";
import VideoCall from "../components/VideoCall";
import { useTheme } from "../utilizer/themeContent";
import { getUser, loginUser, logoutUser } from "../utilizer/detectUser";

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  const [comments, setComments] = useState([]);
  const [input, setInput] = useState("");
  const [user, setUser] = useState(null);
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [plan, setPlan] = useState("Free");

  // 🌍 Detect city + state + dynamic theme
  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        setCity(data.city || "Unknown");
        setStateName(data.region || "Unknown");
        const now = new Date();
        const hours = now.getHours() + 5.5; // IST offset
        const southStates = ["Tamil Nadu","Kerala","Karnataka","Andhra Pradesh","Telangana"];
        if (hours >= 10 && hours <= 12 && southStates.includes(data.region)) {
          document.body.style.background = "#fff";
        } else {
          document.body.style.background = "#222";
        }
      })
      .catch(() => {
        setCity("Unknown");
        setStateName("Unknown");
        document.body.style.background = "#222";
      });
  }, []);

  // Load user + plan
  useEffect(() => {
    const existingUser = getUser();
    if (existingUser) setUser(existingUser);
    const savedPlan = localStorage.getItem("plan");
    if (savedPlan) setPlan(savedPlan);
  }, []);

  const isValidComment = (text) => /^[a-zA-Z0-9\s]+$/.test(text);

  const addComment = () => {
    if (!input.trim()) return;
    if (!isValidComment(input)) {
      alert("❌ Special characters not allowed!");
      return;
    }
    setComments([...comments, { text: input, likes: 0, dislikes: 0, city }]);
    setInput("");
  };

  const likeComment = (i) => {
    const updated = [...comments];
    updated[i].likes += 1;
    setComments(updated);
  };

  const dislikeComment = (i) => {
    const updated = [...comments];
    updated[i].dislikes += 1;
    if (updated[i].dislikes >= 2) updated.splice(i, 1);
    setComments(updated);
  };

  const translateComment = async (text) => {
    try {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${text}&langpair=auto|en`);
      const data = await res.json();
      alert("🌐 Translated: " + data.responseData.translatedText);
    } catch {
      alert("Translation failed");
    }
  };

  const handleLogin = () => {
    const name = prompt("Enter your name:");
    if (!name) return;
    loginUser(name);
    const southStates = ["Tamil Nadu","Kerala","Karnataka","Andhra Pradesh","Telangana"];
    if (southStates.includes(stateName)) alert("OTP sent to your email (simulated)");
    else alert("OTP sent to your mobile (simulated)");
    setUser({ name });
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };

  const getWatchLimit = () => {
    if (plan === "Bronze") return "7 minutes";
    if (plan === "Silver") return "10 minutes";
    if (plan === "Gold") return "Unlimited";
    return "5 minutes";
  };

  return (
    <div style={{ minHeight: "100vh", padding: "20px", color: theme === "dark" ? "#fff" : "#000" }}>
      <h1>Welcome to My Video Platform</h1>
      <button onClick={toggleTheme}>Toggle Theme (Current: {theme})</button>
      <br /><br />

      {user ? (
        <div>
          <h3>👤 {user.name}</h3>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}

      <br /><br />
      <h3>Current Plan: {plan}</h3>
      <p>Watch Time Limit: {getWatchLimit()}</p>

      <PlanUpgrade />
      <VideoPlayer />
      <VideoCall />

      <h3>Comments</h3>
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Write a comment..." />
      <button onClick={addComment}>Post</button>
      <ul>
        {comments.map((c,i) => (
          <li key={i} style={{ marginTop: "10px" }}>
            <b>{c.text}</b> 🌍 ({c.city}) <br />
            👍 {c.likes} <button onClick={()=>likeComment(i)}>Like</button>
            👎 {c.dislikes} <button onClick={()=>dislikeComment(i)}>Dislike</button>
            <button onClick={()=>translateComment(c.text)}>🌐 Translate</button>
          </li>
        ))}
      </ul>
    </div>
  );
}