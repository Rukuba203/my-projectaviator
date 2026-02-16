let predictionCount = 0;
let isPremium = false;
let isLogin = true;

// Auto login if user exists
window.onload = function() {
    let currentUser = localStorage.getItem("aviatorUser");
    if (currentUser) {
        showApp(currentUser);
    }
};

function toggleForm() {
    isLogin = !isLogin;

    document.getElementById("formTitle").innerText = isLogin ? "Login" : "Register";
    document.getElementById("authButton").innerText = isLogin ? "Login" : "Register";
    document.querySelector(".switch-text").innerHTML = isLogin
        ? `Don't have an account? <span onclick="toggleForm()">Register</span>`
        : `Already have an account? <span onclick="toggleForm()">Login</span>`;
}

function togglePassword() {
    const passwordInput = document.getElementById("password");
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
}

function handleAuth() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const userError = document.getElementById("userError");
    const passError = document.getElementById("passError");

    userError.innerText = "";
    passError.innerText = "";

    if (!username) {
        userError.innerText = "Username is required";
        return;
    }

    if (password.length < 6) {
        passError.innerText = "Password must be at least 6 characters";
        return;
    }

    const button = document.getElementById("authButton");
    button.innerText = "Please wait...";
    button.disabled = true;

    setTimeout(() => {

        if (isLogin) {
            const savedUser = localStorage.getItem("aviatorUser");

            if (username === savedUser) {
                showApp(username);
            } else {
                userError.innerText = "User not found";
            }
        } else {
            localStorage.setItem("aviatorUser", username);
            showApp(username);
        }

        button.innerText = isLogin ? "Login" : "Register";
        button.disabled = false;

    }, 1000);
}

function showApp(user) {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
    document.getElementById("userDisplay").innerText = user;
}

function logout() {
    localStorage.removeItem("aviatorUser");
    location.reload();
}



let selectedSite = null;

function selectSite(element, site) {
    selectedSite = site;
    document.getElementById("selectedSite").innerText = site;

    document.querySelectorAll(".site").forEach(s => s.classList.remove("active"));
    element.classList.add("active");
}

function generatePrediction() {

    // Check site selected
    if (!selectedSite) {
        alert("Please select a betting site first!");
        return;
    }

    // Check free user limit
    if (!isPremium && predictionCount >= 3) {
        alert("Free limit reached! Upgrade to Premium.");
        return;
    }

    const loader = document.getElementById("loader");
    const predictionBox = document.getElementById("prediction");
    const confidenceText = document.getElementById("confidenceValue");
    const patternAnalysis = document.getElementById("patternAnalysis");

    // Show loader and pattern analysis
    loader.style.display = "block";
    patternAnalysis.style.display = "flex";
    predictionBox.innerText = "...";
    confidenceText.innerText = "--";
    confidenceText.className = "";

    setTimeout(() => {

        // Generate simulated multiplier and confidence
        let multiplier = (Math.random() * 15 + 1).toFixed(2);
        let confidence = Math.floor(Math.random() * 100);

        // Hide loader & animation
        loader.style.display = "none";
        patternAnalysis.style.display = "none";

        // Show results
        predictionBox.innerText = multiplier + "x";
        confidenceText.innerText = confidence + "%";

        if (confidence > 70) {
            confidenceText.classList.add("green");
        } else if (confidence > 40) {
            confidenceText.classList.add("yellow");
        } else {
            confidenceText.classList.add("red");
        }

        // Save to history
        addToHistory(selectedSite, multiplier);

        // Count prediction for free users
        predictionCount++;

    }, 2000); // 2-second simulated AI scan
}


function addToHistory(site, value) {
    const history = document.getElementById("history");
    const li = document.createElement("li");
    li.innerText = site + " → " + value + "x";
    history.prepend(li);
}
function upgradeToPremium() {

    const popup = document.createElement("div");
    popup.className = "premium-popup";

    popup.innerHTML = `
        <div class="popup-box">
            <h2>Upgrade to Premium</h2>
            <p>Unlimited Predictions</p>
            <p>Price: $10 (Simulation)</p>
            <button onclick="confirmPayment()">Pay Now</button>
            <button onclick="closePopup()">Cancel</button>
        </div>
    `;

    document.body.appendChild(popup);
}

function confirmPayment() {
    localStorage.setItem("aviatorPremium", "true");
    alert("Payment Successful! Premium Activated.");
    location.reload();
}

function closePopup() {
    document.querySelector(".premium-popup").remove();
}
// Generate random username
function randomUser() {
    const names = ["Alex", "John", "Mike", "Sarah", "David", "Chris", "Lucky", "ProX", "King", "Queen"];
    return names[Math.floor(Math.random() * names.length)] + Math.floor(Math.random() * 1000);
}

// Generate live bet
function generateLiveBet() {

    const liveContainer = document.getElementById("liveBets");

    const betAmount = (Math.random() * 100 + 1).toFixed(2);
    const cashout = (Math.random() * 10 + 1).toFixed(2);

    const betDiv = document.createElement("div");
    betDiv.classList.add("bet-item");

    betDiv.innerHTML = `
        <span>${randomUser()}</span>
        <span class="bet-amount">$${betAmount}</span>
        <span class="cashout">${cashout}x</span>
    `;

    liveContainer.prepend(betDiv);

    // Limit feed to 20 items
    if (liveContainer.children.length > 20) {
        liveContainer.removeChild(liveContainer.lastChild);
    }
}

// Start live simulation
setInterval(generateLiveBet, 1500);
// Fake chat users
function randomChatUser() {
    const names = ["ProX", "LuckyMan", "QueenBet", "CrashKing", "HighRoller", "SkyMaster", "JetX"];
    return names[Math.floor(Math.random() * names.length)];
}

// Fake chat messages
function randomChatMessage() {
    const messages = [
        "Let's goooo 🚀",
        "Big win incoming!",
        "Cash out early guys",
        "Risky round 👀",
        "100x today!",
        "I lost that one 😭",
        "Next round is big"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
}

function addChatMessage(user, message, type = "normal") {

    const chatBox = document.getElementById("chatBox");

    const msgDiv = document.createElement("div");
    msgDiv.classList.add("chat-message");

    if (type === "win") msgDiv.classList.add("chat-win");
    if (type === "loss") msgDiv.classList.add("chat-loss");

    msgDiv.innerHTML = `<span class="chat-user">${user}:</span> ${message}`;

    chatBox.appendChild(msgDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

    // Limit chat to 30 messages
    if (chatBox.children.length > 30) {
        chatBox.removeChild(chatBox.firstChild);
    }
}

// Auto generate fake chat every 2 seconds
setInterval(() => {

    const randomType = Math.random();

    if (randomType > 0.7) {
        addChatMessage(randomChatUser(), "Cashed out at " + (Math.random() * 10 + 1).toFixed(2) + "x 🔥", "win");
    } else if (randomType < 0.3) {
        addChatMessage(randomChatUser(), "Crashed too early 😭", "loss");
    } else {
        addChatMessage(randomChatUser(), randomChatMessage());
    }

}, 2000);

// User send message
function sendMessage() {

    const input = document.getElementById("chatInput");
    const message = input.value.trim();

    if (!message) return;

    const currentUser = localStorage.getItem("aviatorUser") || "You";

    addChatMessage(currentUser, message);

    input.value = "";
}
