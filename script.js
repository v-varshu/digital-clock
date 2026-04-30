// Get elements
const timeEl = document.getElementById("time");
const dateEl = document.getElementById("date");
const greetingEl = document.getElementById("greeting");
const formatBtn = document.getElementById("formatToggle");
const themeBtn = document.getElementById("themeToggle");
const countrySelect = document.getElementById("countrySelect");
const countryName = document.getElementById("countryName");

let is24Hour = true;

// Update Time Function
function updateTime() {
    let now = new Date();
    let selectedZone = countrySelect.value;

    // Time format (based on toggle)
    let timeOptions = {
        timeZone: selectedZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: !is24Hour
    };

    let timeString = new Intl.DateTimeFormat('en-US', timeOptions).format(now);
    timeEl.innerText = timeString;

    // Date
    let dateOptions = {
        timeZone: selectedZone,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    let dateString = new Intl.DateTimeFormat('en-US', dateOptions).format(now);
    dateEl.innerText = dateString;

    // Greeting (based on selected country time)
    let hour = new Intl.DateTimeFormat('en-US', {
        timeZone: selectedZone,
        hour: 'numeric',
        hour12: false
    }).format(now);

    hour = parseInt(hour);

    if (hour < 12) {
        greetingEl.innerText = "Good Morning";
    } else if (hour < 18) {
        greetingEl.innerText = "Good Afternoon";
    } else {
        greetingEl.innerText = "Good Evening";
    }

    // Update country name
    countryName.innerText =
        countrySelect.options[countrySelect.selectedIndex].text;
}

// Run every second
setInterval(updateTime, 1000);

// Run immediately
updateTime();

// Format toggle
formatBtn.addEventListener("click", () => {
    is24Hour = !is24Hour;
    updateTime();
});

// Theme toggle
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Country change
countrySelect.addEventListener("change", updateTime);