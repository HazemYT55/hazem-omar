document.addEventListener("DOMContentLoaded", () => {
    // Typing Effect for the greeting
    const greetingElement = document.getElementById("typing-greeting");
    const text = "أهلاً بيكم في عالم عمر! 🚀🔥";
    let index = 0;

    // Clear any existing text (in case of reload)
    greetingElement.innerHTML = "";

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
    console.log("%cمرحباً بك في عالم OmarX 🌊", "color: #0ea5e9; font-size: 20px; font-weight: bold; font-family: sans-serif;");
});
