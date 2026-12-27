const proxyUrl = "https://proxy-key-1-hlrw.onrender.com";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText =  document.getElementById("status");
const answer = document.getElementById("answer");

async function askTruck(){
    const response = await fetch(proxyUrl, {
        method: "POST",
        headers: {"Content-Type"; "application/json"},
        body: JSON.stringify({message: questionBox.value }),

    });
    const data = await Response.json();
        console.log(data);
    answer.textContent = data.reply;


}

askButton.addEventListener("click", askTruck);
