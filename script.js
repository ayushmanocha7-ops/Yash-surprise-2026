const screen = document.getElementById("screen");

const memories = [
  {
    title: "Ajay ke muh pe apni gaaliyan 😋",
    text: "Yaad hai kaise apan Ajay ke muh pe hi gaali de dete the? Apni random bakchodi ke kuch moments kabhi nahi bhoolne wale."
  },
  {
    title: "Vo video wali baat 🎥",
    text: "Kese tune meri vo video si banane mein help kri thi. Chhoti si baat thi, but memory ban gayi."
  },
  {
    title: "Shubhangi ka chapter 😭",
    text: "Kese apan ne milke Shubhangi ki bjayi thi. Vese Shubhangi kesi hai? 😋😋"
  },
  {
    title: "Random bakchodiyan ☠️",
    text: "Apan ne jitni bhi random bakchodiyan maari, ek dusre ki bjayi aur maze kiye — ye sab yaad rehne wala hai."
  }
];

let prankStep = 0;
let completedPrank = false;

function render(html) {
  screen.innerHTML = html;
  screen.scrollIntoView({ behavior: "smooth", block: "start" });
}

function intro() {
  render(`
    <div class="panel center">
      <div class="eyebrow">Ek chhota sa announcement 😇</div>
      <h1>YASH bhai, aapke liye ek surprise hai...</h1>
      <p class="lead">But abhi na dikhane wala 😇😇</p>
      <div class="actions">
        <button class="primary" onclick="prankNext()">Dikha abhi</button>
      </div>
      ${completedPrank ? `
        <div class="hint">
          <span>Saale ye button na dikha tha 😝😝</span>
          <span class="hint-arrow">↘</span>
        </div>
      ` : ""}
    </div>
    <button class="hidden-start"
      aria-label="Open the actual surprise"
      title=""
      onclick="actualCover()"></button>
  `);
}

const prankLines = [
  { text: "Nhi bola na??", button: "Dikha" },
  { text: "Na maane tu??", button: "Dikhaaa" },
  { text: "Tu thoda sa behn ka hai kya??", button: "Dikhaaaaa" },
  { text: "Accha chl theek hai", button: "Dikha" }
];

function prankNext() {
  if (prankStep >= prankLines.length) {
    prankStep = 0;
    completedPrank = true;
    intro();
    return;
  }

  const item = prankLines[prankStep];
  prankStep++;

  render(`
    <div class="panel center">
      <div class="eyebrow">Surprise loading... maybe ☠️</div>
      <h1>${item.text}</h1>
      <div class="actions">
        <button class="primary" onclick="prankNext()">${item.button}</button>
      </div>
    </div>
  `);
}

function actualCover() {
  render(`
    <div class="panel center">
      <div class="eyebrow">A little surprise for you</div>
      <h1>The special 2026 year end surprize for my jigri
        <span class="accent">YASH MITHAA</span> 😇😇
      </h1>
      <p class="lead">Kuch memories, thodi bakchodi aur bohot saari dosti. ❤️</p>
      <div class="actions">
        <button class="primary" onclick="wishPage()">Chal shuru kar ❤️</button>
      </div>
    </div>
  `);
}

function wishPage() {
  render(`
    <div class="panel center">
      <div class="eyebrow">A little wish 💗</div>
      <h1>Ek chhoti si wish tere liye</h1>
      <p class="lead">I hope ki tera ye saal accha gya hoga and aage bhi ese hi chlta rhe. ❤️</p>
      <div class="actions">
        <button class="primary" onclick="memoriesPage()">Aage chal 😇</button>
      </div>
    </div>
  `);
}

function memoriesPage() {
  render(`
    <div class="panel center">
      <div class="eyebrow">The good times</div>
      <h1>Our Memories ❤️</h1>
      <p>Ab dekh, kitni saari yaadein jama kar rakhi hain apan ne.</p>
      <div class="section-grid">
        <button class="section-card" onclick="photoGallery()">
          <span class="emoji">📸</span>
          <strong>Kuch photos</strong>
          <small>Tap to open gallery</small>
        </button>
        <button class="section-card" onclick="memoryStories()">
          <span class="emoji">😇😇</span>
          <strong>Kuchh andruni baaten</strong>
          <small>Andruni se kuch aur na samjh liyo bc ☠️☠️</small>
        </button>
      </div>
      <div class="actions">
        <button class="secondary" onclick="specialLetter()">Next page →</button>
      </div>
    </div>
  `);
}

// FOUR PHOTOS + ONE VIDEO
function photoGallery() {
  const photoFiles = [
    "images/photo1.jpeg",
    "images/photo2.jpeg",
    "images/photo3.jpeg",
    "images/photo4.jpg"
  ];

  const photos = photoFiles.map((src, i) => `
    <img
      src="${src}"
      alt="Yash memory photo ${i + 1}"
      loading="lazy"
      onerror="this.style.display='none'"
    >
  `).join("");

  render(`
    <div class="panel">
      <button class="secondary back" onclick="memoriesPage()">
        ← Back to memories
      </button>
      <div class="center">
        <div class="eyebrow">Little moments, big memories</div>
        <h1>Kuch photos 📸</h1>
      </div>
      <div class="gallery">
        ${photos}
      </div>
      <div class="center video-heading">
        <h2>And ek video bhi 😭🎥</h2>
        <p>Ye bhi dekh liyo bkl 😋</p>
      </div>
      <div class="video-container">
        <video controls playsinline preload="metadata">
          <source src="images/video1.mp4" type="video/mp4">
          Your browser does not support this video.
        </video>
      </div>
    </div>
  `);
}

function memoryStories() {
  const cards = memories.map((m) => `
    <button class="memory-card"
      onclick="this.classList.toggle('open')"
      aria-expanded="false">
      <strong>${m.title}</strong>
      <span class="hidden-copy">${m.text}</span>
      <span class="tap-label">Tap to reveal 😇</span>
    </button>
  `).join("");

  render(`
    <div class="panel">
      <button class="secondary back" onclick="memoriesPage()">
        ← Back to memories
      </button>
      <div class="center">
        <div class="eyebrow">Andruni se kuch aur na samjh liyo bc ☠️☠️</div>
        <h1>Kuchh andruni baaten 😇😇</h1>
        <p>Ek-ek card khol aur purani bakchodi yaad kar.</p>
      </div>
      <div class="memory-list">${cards}</div>
    </div>
  `);
}

function specialLetter() {
  render(`
    <div class="panel">
      <div class="center">
        <div class="eyebrow">From my side, genuinely</div>
        <h1>A special letter for a special person 💗💗</h1>
      </div>
      <div class="letter">Apun ki life me entry maarne ke liye mere charnon me aapka koti koti pranaam 🙏🏻🙏🏻

Mzak se hatke, sabse pehle terko thanx a lot yaar 😭😭, merko wrong prove karne me. Merko lgta tha ki mera koi nhi ban ne wala dost yahn pe, saare apne kaam me lge rahenge, but 11th me sabse pehle entry maar ke tune to apun ki life jhingalala kar di re 🫠🫠

Tere sathh ek ek min jo maine spend kra, I’ll never ever forget that. Apan ne jitni bhi bakchodiyan maari, ek dusre ki bjayi, kuchh bhi nhi bhulne wala.

Kese Ajay ke muh pe apan gaali dete thhe 😋😋, kese tune meri vo video si bnane me help kri thi, kese apan ne milke Shubhangi ki bjayi thi — nothing will be forgotten 😇😇

Vese Shubhangi kesi hai 😋😋

Iis school ke baaki sab ko chahe bhul jaun but terko na bhulne wala mithheee 😝😝

And specially, thanx yaar merko bchane ke liye. Meri life me jab kuchh bhi sahi na chl rha tha, jab puraane dost chhodke chlege, ghar wale daily ladte thhe aur padhai ka pressure bhi tha, main bohot difficult phase se guzar raha tha. Puraane doston ke jaane ke baad bohot trust issues aa gaye the, kisi ko kuchh bhi nhi btata tha mai.

But thanx yaar, teri bakchodiyan, teri harkatten dekh ke, tere sathh bakchodiyan maar ke, I slowly started feeling better 😭😭🙏🏻🙏🏻. Mera school daily aane ka reason hi ye hi tha ki ye bkl mst time pass kra denge 😋😋.

Sahi me yaar bohot mze maare tere sathh 😭

But ab ye soch soch ke drr lgta hai ki 12th ko bhi sirf 2 mahine reh gye, fir ye log bhi chle jayenge 😔😔

I hope ki 12th baad bhi ese hi baaten chlti rahen 😭😭

Group ka naam bilkul sahi rakha tha ‘16 se chudgye’ but 16 ne hi itne acche log bhi milvaye 😇😇</div>
      <div class="actions">
        <button class="primary" onclick="advicePage()">Next page →</button>
      </div>
    </div>
  `);
}

function advicePage() {
  render(`
    <div class="panel">
      <div class="center">
        <div class="eyebrow">Thodi serious baat, bkl</div>
        <h1>Apun ki taraf se kuchh personal advice 😇😇</h1>
      </div>
      <div class="advice-paper">
        <p>Dekh teri personality bohot acchi hai and I know ye jitna bhi haram ka kaam tu karta, that's not your immaturity, it's just ki tu apni life happily jeeta hai.</p>
        <p>Duniya bolegi, 4 log kya kahenge? Abey maa chudaye 4 log, apna kaam bnta to bhaad me jaaye janta.</p>
        <p>Apan ki life settle rehni chahiye bas.</p>
        <p>Bas kabhi bhi apne ye happy rehne wale, immature harkatten wala behaviour na jaane diyo. Life is too short to think about what others will say.</p>
        <p>Khud ko khushi mil rhi hai to that's best thing. Khushi vo s4 wali nhi btw 😇😇</p>
        <span class="promise">
          Apan ko promise mngta hai, apne aap ko nhi badlne wala tu bkl 🫵🫵
          <br><br>
          Agar badl gya to teri gand maar lunga 😇😇
        </span>
      </div>
      <div class="actions">
        <button class="primary" onclick="endingPage()">Last page →</button>
      </div>
    </div>
  `);
}

function endingPage() {
  render(`
    <div class="panel center">
      <div class="eyebrow">One last thing 💗</div>
      <h1>Aur bas mithheee... 💗</h1>
      <p class="lead">Pata nahi aage life mein kya hone wala hai, apan kahan honge aur kitni baat hogi...</p>
      <p>But ek baat pakki hai, 11th aur 12th ki ye memories hamesha special rahengi. Tune jo moments diye hain na, unke liye genuinely thank you.</p>
      <p>Aage bhi aise hi milte rehna, bakchodi karte rehna aur apni life ko full enjoy karna.</p>
      <p>Aur haan, famous ho jaaye toh apne purane doston ko bhool mat jaiyo bkl. 😭😋</p>
      <div class="final-line">Not a goodbye, just a new chapter. ❤️</div>
      <h2>Milte rahenge YASH MITHAA 😇😇</h2>
      <p class="dm-reminder">
        Saale purra reply mngta hai merko iska 🔪🔪
        <br>
        Abhi jaake likh kesa lga ye insta pe dm me merko 😝😝
      </p>
      <div class="actions">
        <button class="primary" onclick="actualCover()">Try Again ↻</button>
      </div>
    </div>
  `);
}

intro();
