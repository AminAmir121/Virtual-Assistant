import { NlpManager } from 'node-nlp';

export async function POST(req) {

    const { transcript } = await req.json();
    console.log("🤖 Received Transcript:", transcript);
    const manager = new NlpManager({ languages: ['en'], forceNER: true });


    manager.addDocument("en", "hello", "greet.hello");
    manager.addDocument("en", "hi", "greet.hello");
    manager.addDocument("en", "how are you", "greet.status");
    manager.addDocument("en", " what is your name", "greet.name");
    manager.addDocument("en", " who are you ", "greet.name")
    manager.addDocument("en", "what can you do", "greet.capabilities");
    manager.addDocument("en", "how can you help me", "greet.capabilities");
    manager.addDocument("en", "what are your abilities", "greet.capabilities");
    manager.addDocument("en", "who developed you", "greet.developer");
    manager.addDocument("en", "who created you", "greet.developer");
    manager.addDocument("en", "ok help me in searching", "greet.SayGoogle");
    manager.addDocument("en", "can you help me in searching", "greet.SayGoogle");
    manager.addDocument("en", "i want to watch news", "greet.News");
    manager.addDocument("en", "what are current happening in the world", "greet.News");
    manager.addDocument("en", "can you help me getting news", "greet.News");
    manager.addDocument("en", "can you help me getting news", "greet.News");
    manager.addDocument("en", "can you open a news channel", "greet.News");
    manager.addDocument("en", "can you open a news website", "greet.News");
    manager.addDocument("en", "i want to see a news channel", "greet.News");
    manager.addDocument("en", "i want to see a news website", "greet.News");

    manager.addDocument("en", "open mail", "browser.openMail");
    manager.addDocument("en", "open my mail box", "browser.openMail");
    manager.addDocument("en", " i want to check my mail box", "browser.openMail");
    manager.addDocument("en", "open my gmail", "browser.openMail");
    manager.addDocument("en", "open gmail", "browser.openMail");
    manager.addDocument("en", "launch gmail", "browser.openMail");
    manager.addDocument("en", "open  my gmail box", "browser.openMail");
    manager.addDocument("en", "launch  my gmail box", "browser.openMail");
    



    manager.addDocument("en", "search *", "browser.userSearch");
manager.addDocument("en", "can you search *", "browser.userSearch");
manager.addDocument("en", "please search *", "browser.userSearch");
manager.addDocument("en", "google *", "browser.userSearch");
manager.addDocument("en", "find *", "browser.userSearch");
manager.addDocument("en", "look for *", "browser.userSearch");
manager.addDocument("en", "show me *", "browser.userSearch");
manager.addDocument("en", "who is *", "browser.userSearch");
manager.addDocument("en", "what is *", "browser.userSearch");
manager.addDocument("en", "where is *", "browser.userSearch");
manager.addDocument("en", "tell me about *", "browser.userSearch");
manager.addDocument("en", "give me information about *", "browser.userSearch");
manager.addDocument("en", "i want to know about *", "browser.userSearch");
manager.addDocument("en", "get info about *", "browser.userSearch");
manager.addDocument("en", "i want to search *", "browser.userSearch");
manager.addDocument("en", "could you search *", "browser.userSearch");
manager.addDocument("en", "search on google about *", "browser.userSearch");
manager.addDocument("en", "open google and search *", "browser.userSearch");
manager.addDocument("en", "find out about *", "browser.userSearch");
manager.addDocument("en", "look up *", "browser.userSearch");
manager.addDocument("en", "who discovered *", "browser.userSearch");
manager.addDocument("en", "who invented *", "browser.userSearch");
manager.addDocument("en", "what happened to *", "browser.userSearch");
manager.addDocument("en", "how to *", "browser.userSearch");
manager.addDocument("en", "can you find *", "browser.userSearch");
manager.addDocument("en", "search for *", "browser.userSearch");
manager.addDocument("en", "show search results for *", "browser.userSearch");
manager.addDocument("en", "find the meaning of *", "browser.userSearch");
manager.addDocument("en", "i want to learn about *", "browser.userSearch");
manager.addDocument("en", "tell me who * is", "browser.userSearch");
manager.addDocument("en", "tell me what * means", "browser.userSearch");
manager.addDocument("en", "can you tell me about *", "browser.userSearch");
manager.addDocument("en", "give me details about *", "browser.userSearch");
manager.addDocument("en", "give me information on *", "browser.userSearch");
manager.addDocument("en", "who invented *", "browser.userSearch");
manager.addDocument("en", "who discovered *", "browser.userSearch");






    manager.addDocument("en", "open google", "browser.openGoogle");
    manager.addDocument("en", "i want to see google", "browser.openGoogle");
    manager.addDocument("en", "open chrome", "browser.openGoogle");

    
    manager.addDocument("en", "yes please open bbc", "browser.openNews");
    manager.addDocument("en", "open a news channel", "browser.openNews");
    manager.addDocument("en", "please open a news channel", "browser.openNews");
    manager.addDocument("en", "i want to see a news channel please browse it for me", "browser.openNews");
    manager.addDocument("en", "i want to see a news channel please search it for me", "browser.openNews");
    manager.addDocument("en", "open bbc news", "browser.openNews");
    manager.addDocument("en", "show me bbc news", "browser.openNews");
    manager.addDocument("en", "open youtube", "browser.openYoutube");
    manager.addDocument("en", "please open youtube", "browser.openYoutube");
    manager.addDocument("en", "can you open youtube", "browser.openYoutube");
    manager.addDocument("en", "i want to see youtube", "browser.openYoutube");
    manager.addDocument("en", "i want to watch youtube", "browser.openYoutube");
    manager.addDocument("en", "open youtube for me", "browser.openYoutube");
    manager.addDocument("en", "open my youtube", "browser.openYoutube");
    manager.addDocument("en", "open the youtube app", "browser.openYoutube");
    manager.addDocument("en", "go to youtube", "browser.openYoutube");
    manager.addDocument("en", "launch youtube", "browser.openYoutube");

    manager.addDocument("en", "i want to see some videos", "browser.openYoutube");
    manager.addDocument("en", "i want to watch something", "browser.openYoutube");
    manager.addDocument("en", "i am getting bored", "browser.openYoutube");
    manager.addDocument("en", "i am bored open youtube", "browser.openYoutube");
    manager.addDocument("en", "i am bored want to watch videos", "browser.openYoutube");
    manager.addDocument("en", "i want to watch funny videos", "browser.openYoutube");
    manager.addDocument("en", "show me funny videos", "browser.openYoutube");
    manager.addDocument("en", "open youtube and play something", "browser.openYoutube");
    manager.addDocument("en", "open youtube and show me some videos", "browser.openYoutube");
    manager.addDocument("en", "can you open youtube for me", "browser.openYoutube");
    manager.addDocument("en", "open youtube i want to watch music videos", "browser.openYoutube");

    manager.addDocument("en", "open facebook", "browser.openFacebook");
    manager.addDocument("en", "please open facebook", "browser.openFacebook");
    manager.addDocument("en", "can you open facebook", "browser.openFacebook");
    manager.addDocument("en", "i want to see facebook", "browser.openFacebook");
    manager.addDocument("en", "go to facebook", "browser.openFacebook");
    manager.addDocument("en", "launch facebook", "browser.openFacebook");
    manager.addDocument("en", "open my facebook account", "browser.openFacebook");
    manager.addDocument("en", "open facebook profile", "browser.openFacebook");
    manager.addDocument("en", "i want to check my facebook", "browser.openFacebook");
    manager.addDocument("en", "i want to see my facebook feed", "browser.openFacebook");
    manager.addDocument("en", "open facebook to see posts", "browser.openFacebook");
    manager.addDocument("en", "open facebook to see updates", "browser.openFacebook");
    manager.addDocument("en", "open facebook app", "browser.openFacebook");
    manager.addDocument("en", "show me facebook", "browser.openFacebook");
    manager.addDocument("en", "open facebook i am bored", "browser.openFacebook");
    manager.addDocument("en", "open facebook and show me posts", "browser.openFacebook");
    manager.addDocument("en", "can you please open facebook for me", "browser.openFacebook");
    manager.addDocument("en", "open facebook i want to chat with friends", "browser.openFacebook");
    manager.addDocument("en", "open facebook now", "browser.openFacebook");


    manager.addDocument("en", "open instagram", "browser.openInstagram");
    manager.addDocument("en", "please open instagram", "browser.openInstagram");
    manager.addDocument("en", "can you open instagram", "browser.openInstagram");
    manager.addDocument("en", "go to instagram", "browser.openInstagram");
    manager.addDocument("en", "launch instagram", "browser.openInstagram");
    manager.addDocument("en", "open my instagram", "browser.openInstagram");
    manager.addDocument("en", "i want to see instagram", "browser.openInstagram");
    manager.addDocument("en", "open instagram feed", "browser.openInstagram");
    manager.addDocument("en", "open instagram app", "browser.openInstagram");
    manager.addDocument("en", "show me instagram", "browser.openInstagram");
    manager.addDocument("en", "open instagram profile", "browser.openInstagram");
    manager.addDocument("en", "i want to see some photos", "browser.openInstagram");
    manager.addDocument("en", "i want to scroll instagram", "browser.openInstagram");
    manager.addDocument("en", "open instagram i am bored", "browser.openInstagram");
    manager.addDocument("en", "open instagram and show me reels", "browser.openInstagram");
    manager.addDocument("en", "open instagram i want to see reels", "browser.openInstagram");
    manager.addDocument("en", "open instagram now", "browser.openInstagram");
    manager.addDocument("en", "can you open instagram for me", "browser.openInstagram");

    manager.addDocument("en", "open linkedin", "greet.jobs");
    manager.addDocument("en", "please open linkedin", "greet.jobs");
    manager.addDocument("en", "can you open linkedin", "greet.jobs");
    manager.addDocument("en", "go to linkedin", "greet.jobs");
    manager.addDocument("en", "launch linkedin", "greet.jobs");
    manager.addDocument("en", "open my linkedin account", "greet.jobs");
    manager.addDocument("en", "open linkedin profile", "greet.jobs");
    manager.addDocument("en", "show me linkedin", "greet.jobs");
    manager.addDocument("en", "open linkedin i want to see job updates", "greet.jobs");
    manager.addDocument("en", "open linkedin i want to check new jobs", "greet.jobs");
    manager.addDocument("en", "i want to search for jobs", "greet.jobs");
    manager.addDocument("en", "i am searching for a job", "greet.jobs");
    manager.addDocument("en", "can you help me find a job", "greet.jobs");
    manager.addDocument("en", "i am looking for a job", "greet.jobs");
    manager.addDocument("en", "i want to explore job opportunities", "greet.jobs");
    manager.addDocument("en", "open linkedin to find jobs", "greet.jobs");
    manager.addDocument("en", "open linkedin to see job updates", "greet.jobs");
    manager.addDocument("en", "i want to apply for jobs", "greet.jobs");
    manager.addDocument("en", "help me find jobs online", "greet.jobs");
    manager.addDocument("en", "search for jobs on linkedin", "greet.jobs");
    manager.addDocument("en", "open linkedin i need to apply for jobs", "greet.jobs");
    manager.addDocument("en", "i want to browse career options", "greet.jobs");
    manager.addDocument("en", "i want to see professional network", "greet.jobs");
    manager.addDocument("en", "open linkedin for career opportunities", "greet.jobs");
    manager.addDocument("en", "open linkedin now", "greet.jobs");
    manager.addDocument("en", "show me linkedin jobs", "greet.jobs");


    manager.addDocument("en", "open linkedin", "browser.openLinkedin");
    manager.addDocument("en", "please open linkedin", "browser.openLinkedin");
    manager.addDocument("en", "can you open linkedin", "browser.openLinkedin");
    manager.addDocument("en", "go to linkedin", "browser.openLinkedin");
    manager.addDocument("en", "launch linkedin", "browser.openLinkedin");
    manager.addDocument("en", "show me linkedin", "browser.openLinkedin");
    manager.addDocument("en", "take me to linkedin", "browser.openLinkedin");
    manager.addDocument("en", "open linkedin website", "browser.openLinkedin");
    manager.addDocument("en", "i want to open linkedin", "browser.openLinkedin");
    manager.addDocument("en", "open my linkedin account", "browser.openLinkedin");
    manager.addDocument("en", "open my linkedin profile", "browser.openLinkedin");
    manager.addDocument("en", "open linkedin i want to check updates", "browser.openLinkedin");
    manager.addDocument("en", "open linkedin to find jobs", "browser.openLinkedin");
    manager.addDocument("en", "open linkedin to see my network", "browser.openLinkedin");
    manager.addDocument("en", "open linkedin for career updates", "browser.openLinkedin");
    manager.addDocument("en", "i want to see linkedin", "browser.openLinkedin");
    manager.addDocument("en", "go to linkedin page", "browser.openLinkedin");
    manager.addDocument("en", "open linkedin right now", "browser.openLinkedin");
    manager.addDocument("en", "open up linkedin", "browser.openLinkedin");
    manager.addDocument("en", "open linkedin profile page", "browser.openLinkedin");
    manager.addDocument("en", "take me to my linkedin", "browser.openLinkedin");
    manager.addDocument("en", "show linkedin site", "browser.openLinkedin");
    manager.addDocument("en", "can you launch linkedin", "browser.openLinkedin");
    manager.addDocument("en", "please go to linkedin", "browser.openLinkedin");
    manager.addDocument("en", "open linkedin browser", "browser.openLinkedin");


    manager.addDocument("en", "open whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "please open whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "can you open whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "go to whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "launch whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "open my whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "open whatsapp web", "browser.openWhatsapp");
    manager.addDocument("en", "open whatsapp on browser", "browser.openWhatsapp");
    manager.addDocument("en", "open whatsapp chat", "browser.openWhatsapp");
    manager.addDocument("en", "take me to whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "show me whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "i want to open whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "please go to whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "go on whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "open my whatsapp messages", "browser.openWhatsapp");
    manager.addDocument("en", "open whatsapp and check messages", "browser.openWhatsapp");
    manager.addDocument("en", "can you open my whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "open whatsapp account", "browser.openWhatsapp");
    manager.addDocument("en", "open whatsapp immediately", "browser.openWhatsapp");
    manager.addDocument("en", "open whatsapp now", "browser.openWhatsapp");
    manager.addDocument("en", "whatsapp khol do", "browser.openWhatsapp");
    manager.addDocument("en", "open whatsapp web version", "browser.openWhatsapp");
    manager.addDocument("en", "please open whatsapp for me", "browser.openWhatsapp");
    manager.addDocument("en", "i want to check my whatsapp", "browser.openWhatsapp");
    manager.addDocument("en", "open whatsapp website", "browser.openWhatsapp");

    manager.addDocument("en", "open chatgpt", "browser.openChatGPT");
    manager.addDocument("en", "please  open chatgpt", "browser.openChatGPT");
    manager.addDocument("en", "i want to use  chatgpt", "browser.openChatGPT");
    manager.addDocument("en", "can you open chatgpt", "browser.openChatGPT");
    manager.addDocument("en", "i want you to open chatgpt", "browser.openChatGPT");
    manager.addDocument("en", "goto chatgpt", "browser.openChatGPT");
    manager.addDocument("en", "launch chatgpt", "browser.openChatGPT");
    manager.addDocument("en", "i want to have a chat chatgpt please open it", "browser.openChatGPT");



    manager.addAnswer("en", "greet.hello", "hello! how can I help you?")
    manager.addAnswer("en", "greet.status", "I am fine, thanks! how can I help you?");
    manager.addAnswer("en", "greet.name", "I am jarvis, your virtual assistant. how can I help you?");
    manager.addAnswer("en", "greet.capabilities", "I can help you in many ways like browsing opening apps and and in chatting but now i am in training phase so my abilities are limited. just tell me what to do! ");
    manager.addAnswer("en", "greet.developer", "I was developed in Nextjs  by Mohammed Amin a frontend developer");
    manager.addAnswer("en", "greet.SayGoogle", "Sure, I can help you with searching. What would you like to search for? want me to open google for you?");
    manager.addAnswer("en", "greet.News", "Sure, I can help you with the latest news. I can open BBC news for you , It is the top news website Just tell me ");
    manager.addAnswer(
        "en",
        "greet.jobs",
        "Linkedin is best for finding jobs. Want me to open it? Your order, sir."
    );

    await manager.train();
    await manager.save();

    const result = await manager.process("en", transcript);
    console.log("🤖 NLP Result:", result);
    return Response.json(result);
}