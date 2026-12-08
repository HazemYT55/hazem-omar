document.addEventListener("DOMContentLoaded", () => {
    // Typing Effect for the greeting
    const greetingElement = document.getElementById("typing-greeting");
    const text = "بونجورز يا أساطير! 😎🔥";
    let index = 0;

    function typeText() {
        if (index < text.length) {
            greetingElement.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeText, 100);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeText, 500);

    // Console Easter Egg
    console.log("%cمرحباً بك في عالم HZM.X 💜", "color: #a855f7; font-size: 20px; font-weight: bold; font-family: sans-serif;");
});
