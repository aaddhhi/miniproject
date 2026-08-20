const startBtn = document.getElementById("startBtn");
const speakBtn = document.getElementById("speakBtn");
const output = document.getElementById("output");
const textInput = document.getElementById("textInput");

// Speech Recognition Object

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

const recognition = new SpeechRecognition()

recognition.lang ="en-US",
recognition.continuous=false,
recognition.interimResults=false

// Start Voice Recognition
startBtn.addEventListener("click",()=>{
    recognition.start()
    output.innerHTML="Listening......."
})

//When Speech is Recognized

recognition.onresult =(event)=>{
    const transcript = event.results[0][0].transcript

    output.innerHTML=transcript
}

// Error Handling
recognition.onerror = (event) => {
    output.innerHTML =
        "Error : " + event.error;
};


// Text to Speech
speakBtn.addEventListener("click", () => {

    const text = textInput.value;

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);

});