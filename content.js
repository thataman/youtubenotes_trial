function injectButton() {
    const existingBtn = document.getElementById("yt-frame-capture-btn");
    if (existingBtn) return;
  
    const btn = document.createElement("button");
    btn.id = "yt-frame-capture-btn";
    btn.innerText = "📸 Capture Frame";
    btn.style.position = "fixed";
    btn.style.top = "100px";
    btn.style.right = "20px";
    btn.style.zIndex = 9999;
    btn.style.padding = "10px";
    btn.style.background = "#ff0000";
    btn.style.color = "#fff";
    btn.style.border = "none";
    btn.style.borderRadius = "5px";
    btn.style.cursor = "pointer";
  
    btn.onclick = () => {
      const video = document.querySelector("video");
      if (video) {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");
  

        localStorage.setItem("yt-captured-frame", dataUrl);
        alert("Frame captured");
      } else {
        alert("No video element found");
      }
    };
  
    document.body.appendChild(btn);
  }
  
  window.addEventListener("load", () => {
    setTimeout(injectButton, 2000); 
  });
  