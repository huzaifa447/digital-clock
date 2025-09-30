let hours12 = false;

    function updateClock() {
      const now = new Date();

      let h = now.getHours();
      let minutes = String(now.getMinutes()).padStart(2, '0');
      let sec = String(now.getSeconds()).padStart(2, '0');
      let ampm = "";

      if (hours12) {
        ampm = h >= 12 ? " PM" : " AM";
        h = h % 12;
        if (h === 0) h = 12;
      }

      let displayH = String(h).padStart(2, '0');
      let time = `${displayH}:${minutes}:${sec}${ampm}`;

      document.getElementById("time").textContent = time;
    }

    updateClock();
    setInterval(updateClock, 1000);

    document.getElementById("hours12").onclick = function() {
      hours12 = !hours12;
      this.textContent = hours12 ? "Switch to 24-Hour" : "Switch to 12-Hour";
      updateClock();
    };