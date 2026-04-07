import React, { useState, useEffect } from "react";

export default function VideoPlayer() {
  const videoUrl = "https://www.w3schools.com/html/mov_bbb.mp4";
  const [downloads,setDownloads] = useState([]);
  const [downloadCount,setDownloadCount] = useState(0);
  const [plan,setPlan] = useState("Free");

  useEffect(() => {
    setDownloads(JSON.parse(localStorage.getItem("downloads"))||[]);
    setDownloadCount(Number(localStorage.getItem("downloadCount")||0));
    setPlan(localStorage.getItem("plan")||"Free");
  },[]);

  const handleDownload = () => {
    if(plan==="Free" && downloadCount>=1){ alert("❌ Free users can download only 1 video per day!"); return;}
    const link=document.createElement("a"); link.href=videoUrl; link.download="video.mp4";
    document.body.appendChild(link); link.click(); document.body.removeChild(link);

    const newDownloads = [...downloads, videoUrl];
    setDownloads(newDownloads); localStorage.setItem("downloads", JSON.stringify(newDownloads));
    const newCount = downloadCount + 1; setDownloadCount(newCount); localStorage.setItem("downloadCount", newCount);

    alert("✅ Download started!");
  };

  return (
    <div style={{marginTop:"30px"}}>
      <h3>🎥 Video Player</h3>
      <video width="400" controls><source src={videoUrl} type="video/mp4"/></video>
      <br/>
      <button onClick={handleDownload}>⬇ Download</button>
      <h4>📁 Downloads</h4>
      <ul>{downloads.map((d,i)=><li key={i}>Video {i+1}</li>)}</ul>
    </div>
  );
}