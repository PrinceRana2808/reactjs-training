function updateClock() {
    const now = new Date();

    // Get hours, minutes, seconds
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Determine AM or PM
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // Convert to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; 

    // Add leading zeros
    const hoursStr = String(hours).padStart(2, '0');
    const minutesStr = String(minutes).padStart(2, '0');
    const secondsStr = String(seconds).padStart(2, '0');

    // Display time
    const timeString = `${hoursStr}:${minutesStr}:${secondsStr} ${ampm}`;
    document.getElementById('time').textContent = timeString;

    // Display date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options);
    document.getElementById('date').textContent = dateString;

    // Display greeting based on time
    const currentHour = now.getHours();
    let greeting;
    if (currentHour >= 5 && currentHour < 12) {
        greeting = 'Good Morning!';
    } else if (currentHour >= 12 && currentHour < 17) {
        greeting = 'Good Afternoon!';
    } else if (currentHour >= 17 && currentHour < 21) {
        greeting = 'Good Evening!';
    } else {
        greeting = 'Good Night!';
    }
    document.getElementById('greeting').textContent = greeting;
}
updateClock();
setInterval(updateClock, 1000);
