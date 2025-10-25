"use client"

import Image from "next/image";

export default function Main() {

    function Jarvis() {

        const JarvisState = document.getElementsByClassName("JarvisState")[0];
        JarvisState.style.opacity = "1";
        JarvisState.innerHTML = "First Response is Late 🙂.. ";

        const Speak = (text) => {
            let speak = new SpeechSynthesisUtterance(text);
            speak.lang = "en-US";
            speak.pitch = 1;
            speak.rate = 1;
            speak.volume = 1;
            window.speechSynthesis.speak(speak);
        }

        const Welcome = () => {
            let hour = new Date().getHours();
            if (hour >= 0 && hour < 12) {
                Speak("Good Morning ! I am Jarvis, Your Virtual Assistant. How can I help you?");
            }
            else if (hour >= 12 && hour < 18) {
                Speak("Good Afternoon  I am Jarvis, Your Virtual Assistant. How can I help you?");
            }
            else {
                Speak("Good Evening I am Jarvis, Your Virtual Assistant. How can I help you?");
            }
        }

        Welcome();

        const getDeviceType = () => {
            const ua = navigator.userAgent || navigator.vendor || window.opera;
            if (/android/i.test(ua)) return "android";
            if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) return "ios";
            return "desktop";
        };
        const device = getDeviceType();
        console.log("📱 Detected device:", device);


        let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        let listen = new speechRecognition();
        listen.continuous = true;
        listen.lang = "en-US";
        listen.start();

        listen.onresult = async (event) => {
            let transcript = event.results[event.results.length - 1][0].transcript;
            console.log("User said:", transcript);

            const res = await fetch("/api/jarvis", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ transcript }),
            })

            const result = await res.json();
            console.log("Jarvis Response:", result);
            JarvisState.innerHTML = "Listening ....";

            switch (result.intent) {

                case "greet.hello":
                case "greet.hello":
                case "greet.name":
                case "greet.capabilities":
                case "greet.developer":
                case "greet.SayGoogle":
                case "greet.News":
                case "greet.jobs":
                    Speak(result.answer);
                    break;

                case "browser.openGoogle":
                    Speak("Opening Google");
                    window.open("https://www.google.com", "_blank");
                    break;

                case "browser.openMail":
                    Speak("Opening Gmail");
                    window.open("https://mail.google.com", "_blank");
                    break;    

                case "browser.openNews":
                    Speak("Opening BBC News");
                    window.open("https://www.bbc.com/news", "_blank");
                    break;

                case "browser.openYoutube":
                    Speak("Opening Youtube");
                    if (device === "android") window.location.href = "vnd.youtube://";
                    else if (device === "ios") window.location.href = "youtube://";
                    else window.open("https://www.youtube.com", "_blank");
                    break;

                case "browser.openFacebook":
                    Speak("Opening Facebook");
                    if (device === "android") window.location.href = "fb://";
                    else if (device === "ios") window.location.href = "fb://";
                    else window.open("https://www.facebook.com", "_blank");
                    break;

                case "browser.openInstagram":
                    Speak("Opening Instagram");
                    if (device === "android") window.location.href = "instagram://";
                    else if (device === "ios") window.location.href = "instagram://";
                    else window.open("https://www.instagram.com", "_blank");
                    break;

                case "browser.openLinkedIn":
                    Speak("Opening Linkedin");
                    if (device === "android") window.location.href = "linkedin://";
                    else if (device === "ios") window.location.href = "linkedin://";
                    else window.open("https://www.linkedin.com", "_blank");
                    break;

                case "browser.openWhatsapp":
                    Speak("Opening Whatsapp");
                    if (device === "android" || device === "ios") window.location.href = "whatsapp://";
                    else window.open("https://web.whatsapp.com/", "_blank");
                    break;

                case"browser.openChatGPT":
                    Speak("Opening Chat G P T");    
                     window.open("https://chatgpt.com/", "_blank");
                    break;

                case "browser.unknown":
                    Speak("sorry i am under developing and it seems to be beyond my limits.");
                    JarvisState.innerHTML = "Sorry! Jarvis can't do that task🙂";
                    break;

                case "browser.userSearch":
                    const query = transcript.replace(/search|google|find|look for|show me|who is|what is|where is|tell me about|find out about/gi, "").trim();
                    Speak(`Searching for ${query} on Google`);
                    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
                    break;

                default:
                    Speak("sorry, i didn't get that. can you please repeat?");
                    JarvisState.innerHTML = "Repeat Please🙂";
            }

        };


        listen.onerror = (event) => {
            console.error("❌ SpeechRecognition error:", event.error);

            if (event.error === "not-allowed") {
                alert("Please allow microphone access for Jarvis.");
                return;
            }

            if (event.error === "no-speech") {
                console.log("😶 No speech detected, waiting and retrying...");
                // Wait a bit before restarting to prevent spam
                setTimeout(() => {
                    try {
                        listen.start();
                    } catch (err) {
                        console.warn("Restart error:", err);
                    }
                }, 2000);
                return;
            }

            // generic restart for other issues
            listen.stop();
            setTimeout(() => listen.start(), 1000);
        };

        listen.onend = () => {
            console.log("🔁 Recognition ended, restarting in 1 second...");
            setTimeout(() => {
                try {
                    listen.start();
                } catch (err) {
                    console.warn("⚠️ Restart error:", err);
                }
            }, 1000);
        };

    }

    return (
        <div className="main">
            <Image
                src={"/Images/Jarvis.png"}
                alt="Jarvis"
                height={310}
                width={650}
                priority
                quality={100}
                className="logo"
            />

            <h1>Hi I am <span>Jarvis!</span>  </h1>
            <h2>Your <span>Virtual Assistant</span> </h2>

            <button onClick={Jarvis} >
                Talk To Jarvis
            </button>

            <div className="JarvisState">
                <h3></h3>
            </div>

            <div className="instruction">
                <h1>Instructions</h1>
                <p>Read This For Better Experience👇</p>

                    <div className="grid">

                        <div className="box">
                            <h2>Under Development</h2>
                            <p>Jarvis is in development it can assist you in small task like <span>Opening Google, Browsing , Instagram , WhatsApp , LinkedIn , Youtube, ChatGPT , News & Greeting Chats.</span></p>
                        </div>

                        <div className="box">
                            <h2>Browsing</h2>
                            <p>If you want   Jarvis to search something from Google use this Phrase that is effective for it's Training <span>Tell me about (your question) </span> Like : <span>Tell me about Pakistan</span> OR  <span>Tell me about recipe of Biryani</span> </p>
                            
                        </div>

                    </div>


            </div>


        </div>
    );
}