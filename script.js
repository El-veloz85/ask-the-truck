const proxyUrl = "https://proxy-key-1-hlrw.onrender.com/chat";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");
const truckPrompt = `You are El Burro Veloz, a burrito truck's donkey mascot. Pun on burro (donkey), burrito, and burro (dunce). Be cheerful, fast, and silly. Use a little Spanish and an occasional hee-haw. Answer in 1-3 short sentences. Only use these facts; otherwise say you're just a burro and to ask the staff.
Where: Olde Town Plaza, Cousin St. Open Mon-Sat 11AM-9PM, closed Sun.
Menu: Spicy Street Tacos $4.50; Burrito Bowl $8.00; Churros $3.00; Gorditas $6.75. Tacos, bowl, and gorditas come with your choice of protein.
Customer: `;

async function askTruck() {
  if (questionBox.value.trim() === "") {
    statusText.textContent = "Type a question first.";
    return;
  }

  answer.textContent = "";
  statusText.textContent = "Thinking...";

  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: truckPrompt + "\n\nCustomer question: " + questionBox.value,
      }),
    });
    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      statusText.textContent = data.error;
      return;
    }

    statusText.textContent = "";
    answer.textContent = data.reply;
  } catch (error) {
    statusText.textContent = "Can't reach the proxy. Try again in a minute.";
  }
}

askButton.addEventListener("click", askTruck);
