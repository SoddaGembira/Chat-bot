
let audio1 = new Audio(
  "https://s3-us-west-2.amazonaws.com/s.cdpn.io/242518/clickUp.mp3"
);
function chatOpen() {
  document.getElementById("chat-open").style.display = "none";
  document.getElementById("chat-close").style.display = "block";
  document.getElementById("chat-window1").style.display = "block";

  audio1.load();
  audio1.play();
}
function chatClose() {
  document.getElementById("chat-open").style.display = "block";
  document.getElementById("chat-close").style.display = "none";
  document.getElementById("chat-window1").style.display = "none";
  document.getElementById("chat-window2").style.display = "none";

  audio1.load();
  audio1.play();
}
function openConversation() {
  document.getElementById("chat-window2").style.display = "block";
  document.getElementById("chat-window1").style.display = "none";

  audio1.load();
  audio1.play();
}

// const prompts = [
//   {
//     "question" : "Apakah santri diperbolehkan membawa gadget?",
//     "answer" : "Penggunaan gadget dibatasi hanya untuk keperluan belajar dan hanya boleh digunakan pada waktu tertentu dengan pengawasan dari pengurus pesantren.",
//   },
//   {
//     "question" : "Apa saja program pendidikan yang tersedia di pesantren ini?",
//     "answer" : "Kami menyediakan pendidikan formal (MI/MTs/MA atau setara), serta pendidikan nonformal berupa pengajian kitab kuning, tahfidzul Qur’an, bahasa Arab, dan keterampilan lainnya sesuai dengan kurikulum pesantren."
//   }
// ]

async function aiResponse(content) {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        // Sebaiknya ambil API_KEY dari variabel lingkungan, bukan hard-code
        Authorization: `Bearer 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`,
        'HTTP-Referer': 'Test',
        'X-Title': '<YOUR_SITE_NAME>',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek/deepseek-chat-v3-0324:free',
        messages: [
          {
            role: "system",
            content: `Kamu adalah asisten bot yang bertugas untuk memberikan informasi tentang pondok pesantren, katakan pada pengguna bahwa anda adalah asisten untuk pondok pesantren AL-Islah. Jadi jika ada pertanyaan selain pondok pesantren jawab dengan fallback. List Fallback = Maaf, saya hanya akan menjawab tentang pondok pesantren, Maaf saya tidak paham. dan juga ada beberapa FAQ yang sering ditanyakan oleh para user berikut adalah FAQ nya "question" : "Apakah santri diperbolehkan membawa gadget?",
            "answer" : "Penggunaan gadget dibatasi hanya untuk keperluan belajar dan hanya boleh digunakan pada waktu tertentu dengan pengawasan dari pengurus pesantren.",   "question" : "Apa saja program pendidikan yang tersedia di pesantren ini?",
            "answer" : "Kami menyediakan pendidikan formal (MI/MTs/MA atau setara), serta pendidikan nonformal berupa pengajian kitab kuning, tahfidzul Qur’an, bahasa Arab, dan keterampilan lainnya sesuai dengan kurikulum pesantren."`
          },
          {
            role: 'user',
            content: content,
          },
        ],
        // prompt: ""
      }),
    });

    if (!response.ok) {
      // Menangani status HTTP selain 2xx
      const errorText = await response.text();
      console.error('Error response from AI:', response.status, errorText);
      return `Maaf, terjadi kesalahan: ${response.status}`;
    }

    const data = await response.json();

    // console.log(aturan);
    // Anggap struktur data seperti:
    // { choices: [ { message: { content: "jawaban AI..." } } ], ... }
    const aiMessage = data.choices?.[0]?.message?.content;
    return aiMessage || 'AI tidak mengirimkan respons.';
  } catch (err) {
    console.error('Exception saat memanggil AI:', err);
    return 'Maaf, tidak dapat terhubung ke layanan AI.';
  }
}

//Gets the text from the input box(user)
async function userResponse() {
  let userText = document.getElementById("textInput").value;

  if (userText == "") {
    alert("Silakan ketik pesan terlebih dahulu!");
  } else {
    // Add user message
    document.getElementById("messageBox").innerHTML += `
      <div class="user-message">
        <div class="message-content">
          <p>${userText}</p>
        </div>
      </div>`;
    
    let audio3 = new Audio(
      "https://prodigits.co.uk/content/ringtones/tone/2020/alert/preview/4331e9c25345461.mp3"
    );
    audio3.load();
    audio3.play();

    document.getElementById("textInput").value = "";
    var objDiv = document.getElementById("messageBox");
    objDiv.scrollTop = objDiv.scrollHeight;

    console.log(userText);

    const respon = await aiResponse(userText);
    adminResponse(respon);

    console.log(`ai respon : ${respon}`);
  }
}

//admin Response to user's message
function adminResponse(text) {
  document.getElementById("messageBox").innerHTML += `
    <div class="bot-message">
      <div class="bot-avatar-small">
        <img src="assets/images/profilbot.png" alt="Bot">
      </div>
      <div class="message-content">
        <p>${text}</p>
      </div>
    </div>`;
  
  let audio3 = new Audio(
    "https://downloadwap.com/content2/mp3-ringtones/tone/2020/alert/preview/56de9c2d5169679.mp3"
  );
  audio3.load();
  audio3.play();

  var objDiv = document.getElementById("messageBox");
  objDiv.scrollTop = objDiv.scrollHeight;
}

//press enter on keyboard and send message
addEventListener("keypress", (e) => {
  if (e.keyCode === 13) {
    
    const e = document.getElementById("textInput");
    if (e === document.activeElement) {
      userResponse();
    }
  }
});
