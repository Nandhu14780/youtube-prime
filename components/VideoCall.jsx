import React from "react";

export default function VideoCall() {
  const startCall = () => alert("📹 Starting video call... (simulation)");
  const shareScreen = () => alert("🖥️ Sharing screen... (simulation)");
  const recordCall = () => alert("🎥 Recording call... (simulation)");

  return (
    <div style={{marginTop:"30px"}}>
      <h3>📞 Video Call</h3>
      <button onClick={startCall}>Start Call</button>
      <button onClick={shareScreen}>Share YouTube Screen</button>
      <button onClick={recordCall}>Record Call</button>
    </div>
  );
}