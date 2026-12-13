/* Nexora application shell — extracted from index.html v3. Classic script; keep execution order. */

/* ===== About Dev room: mobile-first modal lifecycle ===== */
(function(){"use strict";
var loaded=false,restoreFocus=null,room=document.getElementById("nxAboutDevRoom"),frame=document.getElementById("nxAboutDevFrame"),loader=document.getElementById("nxAboutDevLoader"),openButton=document.getElementById("nxAboutDevOpen"),backButton=document.getElementById("nxAboutDevBack");
function setLoader(visible){if(loader)loader.classList.toggle("is-hidden",!visible)}
function syncBodyLock(){var aboutOpen=room&&room.classList.contains("is-open"),report=document.getElementById("nxReportFeedbackRoom"),reportOpen=report&&report.classList.contains("is-open");document.body.classList.toggle("nx-about-dev-open",Boolean(aboutOpen||reportOpen))}
function setTriggerState(open){if(openButton)openButton.setAttribute("aria-expanded",String(Boolean(open)));var menu=document.getElementById("nxTopMenuAbout");if(menu)menu.setAttribute("aria-expanded",String(Boolean(open)))}
function handleFrameLoad(){setLoader(false)}function handleFrameError(){setLoader(false)}
function ensureLoaded(){if(loaded||!frame)return;loaded=true;setLoader(true);frame.addEventListener("load",handleFrameLoad);frame.addEventListener("error",handleFrameError);frame.src="about.html?v=about-ui3"}
function focusBackButton(){if(!backButton)return;window.requestAnimationFrame(function(){try{backButton.focus({preventScroll:true})}catch(_error){backButton.focus()}})}
function openAboutDev(trigger){if(!room)return;restoreFocus=trigger&&typeof trigger.focus==="function"?trigger:document.activeElement;if(typeof window.closeNexoraReportRoom==="function"){try{window.closeNexoraReportRoom()}catch(_error){}}ensureLoaded();room.classList.add("is-open");room.setAttribute("aria-hidden","false");setTriggerState(true);syncBodyLock();focusBackButton()}
function closeAboutDev(){if(!room||!room.classList.contains("is-open"))return;room.classList.remove("is-open");room.setAttribute("aria-hidden","true");setTriggerState(false);syncBodyLock();var fallbackFocus=document.getElementById("nxTopMenuButton"),target=restoreFocus&&restoreFocus.isConnected&&restoreFocus.getClientRects().length?restoreFocus:fallbackFocus;restoreFocus=null;if(target&&typeof target.focus==="function")window.requestAnimationFrame(function(){try{target.focus({preventScroll:true})}catch(_error){target.focus()}})}
if(openButton){openButton.setAttribute("aria-controls","nxAboutDevRoom");openButton.setAttribute("aria-expanded","false");openButton.addEventListener("click",function(){openAboutDev(openButton)})}if(backButton)backButton.addEventListener("click",closeAboutDev);
document.addEventListener("keydown",function(event){if(event.key==="Escape"&&room&&room.classList.contains("is-open")){event.preventDefault();closeAboutDev()}});
window.syncNexoraOverlayLock=syncBodyLock;window.openNexoraAboutDev=openAboutDev;window.closeNexoraAboutDev=closeAboutDev})();


/* ===== original script 17: nxTopHamburgerMenuScript ===== */
(function(){
  "use strict";

  const menu =
    document.getElementById(
      "nxTopMenu"
    );

  const button =
    document.getElementById(
      "nxTopMenuButton"
    );

  const panel =
    document.getElementById(
      "nxTopMenuPanel"
    );

  const about =
    document.getElementById(
      "nxTopMenuAbout"
    );

  const vvip =
    document.getElementById(
      "nxTopMenuVvip"
    );

  const feedback =
    document.getElementById(
      "nxTopMenuFeedback"
    );

  if(
    !menu ||
    !button ||
    !panel
  ){
    return;
  }

  function setOpen(open){
    const active =
      Boolean(open);

    menu.classList.toggle(
      "is-open",
      active
    );

    button.setAttribute(
      "aria-expanded",
      String(active)
    );

    button.setAttribute(
      "aria-label",
      active
        ? "Tutup menu Nexora"
        : "Buka menu Nexora"
    );
  }

  function closeMenu(){
    setOpen(false);
  }

  button.addEventListener(
    "click",
    event => {
      event.stopPropagation();

      setOpen(
        !menu.classList.contains(
          "is-open"
        )
      );
    }
  );

  panel.addEventListener(
    "click",
    event => {
      event.stopPropagation();
    }
  );

  document.addEventListener(
    "click",
    event => {
      if(
        menu.classList.contains(
          "is-open"
        ) &&
        !menu.contains(event.target)
      ){
        closeMenu();
      }
    }
  );

  document.addEventListener(
    "keydown",
    event => {
      if(
        event.key === "Escape" &&
        menu.classList.contains(
          "is-open"
        )
      ){
        closeMenu();
        button.focus();
      }
    }
  );

  window.addEventListener(
    "scroll",
    () => {
      if(
        menu.classList.contains(
          "is-open"
        )
      ){
        closeMenu();
      }
    },
    {
      passive:true
    }
  );

  if(about){
    about.addEventListener(
      "click",
      () => {
        closeMenu();

        if(
          typeof window
            .openNexoraAboutDev ===
          "function"
        ){
          window
            .openNexoraAboutDev(about);
          return;
        }

        const oldButton =
          document.getElementById(
            "nxAboutDevOpen"
          );

        if(oldButton){
          oldButton.click();
        }
      }
    );
  }

  if(vvip){
    vvip.addEventListener(
      "click",
      () => {
        closeMenu();
        if(
          window.NexoraVvipPublic &&
          typeof window.NexoraVvipPublic.open === "function"
        ){
          window.NexoraVvipPublic.open(vvip);
          return;
        }
        window.addEventListener(
          "nexora:vvip-public-ready",
          () => window.NexoraVvipPublic?.open(vvip),
          { once:true }
        );
      }
    );
  }

  if(feedback){
    feedback.addEventListener(
      "click",
      () => {
        closeMenu();

        if(
          typeof window
            .openNexoraReportRoom ===
          "function"
        ){
          window
            .openNexoraReportRoom();
          return;
        }

        if(
          window.NexoraTools &&
          typeof window.NexoraTools.open ===
          "function"
        ){
          window.NexoraTools.open(
            "saranide"
          );
        }
      }
    );
  }

  window.openNexoraTopMenu =
    () => setOpen(true);

  window.closeNexoraTopMenu =
    closeMenu;
})();

/* ===== original script 18: nxReportFeedbackRoomScript ===== */
(function(){
  "use strict";

  // Feedback kini dikirim melalui endpoint server; tidak ada token rahasia di browser.

  const room =
    document.getElementById(
      "nxReportFeedbackRoom"
    );

  const frame =
    document.getElementById(
      "nxReportFeedbackFrame"
    );

  const loader =
    document.getElementById(
      "nxReportFeedbackLoader"
    );

  const back =
    document.getElementById(
      "nxReportFeedbackBack"
    );

  let loaded = false;

  function ensureLoaded(){
    if(
      loaded ||
      !frame
    ){
      return;
    }

    loaded = true;

    if(loader){
      loader.classList.remove(
        "is-hidden"
      );
    }

    frame.addEventListener(
      "load",
      function(){
        if(loader){
          loader.classList.add(
            "is-hidden"
          );
        }
      },
      {once:true}
    );

    frame.src = "feedback.html?v=room-nav2";
  }

  function closeUniversalRoomBelow(){
    if(
      typeof window.closeNexoraToolRoom ===
      "function"
    ){
      const universal =
        document.getElementById(
          "nxUniversalRoom"
        );

      if(
        universal &&
        universal.classList.contains(
          "is-open"
        )
      ){
        try{
          window.closeNexoraToolRoom();
        }catch(error){}
      }
    }
  }

  function openReportRoom(){
    if(!room) return;

    if(typeof window.closeNexoraAboutDev === "function"){
      try{ window.closeNexoraAboutDev(); }catch(error){}
    }

    closeUniversalRoomBelow();
    ensureLoaded();

    room.classList.add(
      "is-open"
    );

    room.setAttribute(
      "aria-hidden",
      "false"
    );

    if(typeof window.syncNexoraOverlayLock === "function"){
      window.syncNexoraOverlayLock();
    }else{
      document.body.classList.add("nx-about-dev-open");
    }
  }

  function closeReportRoom(){
    if(!room) return;

    room.classList.remove(
      "is-open"
    );

    room.setAttribute(
      "aria-hidden",
      "true"
    );

    if(typeof window.syncNexoraOverlayLock === "function"){
      window.syncNexoraOverlayLock();
    }else{
      document.body.classList.remove("nx-about-dev-open");
    }
  }

  if(back){
    back.addEventListener(
      "click",
      closeReportRoom
    );
  }

  document.addEventListener(
    "keydown",
    function(event){
      if(
        event.key === "Escape" &&
        room &&
        room.classList.contains(
          "is-open"
        )
      ){
        event.preventDefault();
        closeReportRoom();
      }
    }
  );

  window.openNexoraReportRoom =
    openReportRoom;

  window.closeNexoraReportRoom =
    closeReportRoom;

  /*
    Compatibility renderer:
    any old Saran & Ide card now opens this full room.
  */
  window.renderSaranIde =
    function(){
      openReportRoom();
    };
})();

/* ===== Nexora reserved tool compatibility ===== */
(function(){
  "use strict";
  window.isNexoraLockedTool=function(){return false;};
})();

/* ===== original script 26: nxUniversalToolRoomsScript ===== */
(function(){
  'use strict';

  var room = null;
  var roomBody = null;
  var currentToolId = '';
  var restoreScrollY = 0;
  var restoreBodyOverflow = '';
  var closeTimer = 0;
  var historyLock = false;

  var roomTools = {
    
    
    
    worldclassics:{renderer:'renderWorldClassics', category:'tools', icon:'fa-solid fa-book-open', title:'World Classics Reader', desc:'Sastra klasik China, Jepang, dan Korea dengan teks asli, terjemahan Indonesia, bookmark, dan riwayat.', accent:'#c4b5fd', accent2:'#d4b483', rgb:'196,181,253', badge:'Nexora Library'},
    comicreader:{renderer:'renderComicReader', category:'tools', icon:'fa-solid fa-book-open-reader', title:'Baca Komik', desc:'Manga, manhwa, dan manhua lengkap dengan pencarian, filter, riwayat, chapter, bahasa, serta reader vertikal.', accent:'#c084fc', accent2:'#ec4899', rgb:'192,132,252', badge:'Nexora Comic Core'},
    presetfinder:{renderer:'renderAmPresetFinder', category:'tools', icon:'fa-solid fa-link', title:'Cari Preset AM', desc:'Cari link preset Alight Motion atau XML dari deskripsi, profil kreator, komentar, dan balasan relevan pada video TikTok.', accent:'#8b5cf6', accent2:'#22d3ee', rgb:'139,92,246', badge:'TikTok → Preset AM'},
    multiai:{renderer:'renderMultiAi', category:'tools', icon:'fa-solid fa-diagram-project', title:'Nexora Multi-AI', desc:'Kirim satu prompt ke banyak AI dan gunakan Image AI, Audio AI, serta AI Tools dalam satu hub aman.', accent:'#9f7aea', accent2:'#22d3ee', rgb:'159,122,234', badge:'27 KuroNeko AI'},
    aiimage:{renderer:'renderPuterImage', category:'tools', icon:'fa-solid fa-image', title:'Nexora AI Image', desc:'Buat gambar AI dengan akun dan allowance Puter milik pengguna. Nexora tidak menyimpan prompt, password, atau gambar hasil.', accent:'#a78bfa', accent2:'#22d3ee', rgb:'167,139,250', badge:'Puter User-Pays AI'},
    aivideo:{renderer:'renderPuterVideo', category:'tools', icon:'fa-solid fa-clapperboard', title:'Nexora AI Video Generator', desc:'Buat video dari prompt atau gambar referensi memakai akun dan allowance Puter milik pengguna.', accent:'#a855f7', accent2:'#22d3ee', rgb:'168,85,247', badge:'Puter AI Video'},
    genmail:{renderer:'renderGenMail', category:'tools', icon:'fa-solid fa-envelope-open-text', title:'GenMail', desc:'Buat alamat email sementara, periksa inbox, dan baca pesan melalui proxy aman Nexora.', accent:'#a78bfa', accent2:'#22d3ee', rgb:'167,139,250', badge:'Advanced Temp Mail'},
    danbooru:{renderer:'renderDanbooruSearch', category:'tools', icon:'fa-solid fa-images', title:'Danbooru Search', desc:'Cari ilustrasi anime berdasarkan tag melalui proxy aman Nexora dengan gallery ringan dan mode Safe sebagai pilihan awal.', accent:'#c084fc', accent2:'#22d3ee', rgb:'192,132,252', badge:'Anime Art Search'},
    animetoreal:{renderer:'renderAnimeToReal', category:'tools', icon:'fa-solid fa-wand-magic-sparkles', title:'Anime to Real', desc:'Ubah URL ilustrasi anime menjadi gambar realistis melalui proxy AI aman Nexora.', accent:'#a78bfa', accent2:'#22d3ee', rgb:'167,139,250', badge:'AI Image Transform'},
    aisong:{renderer:'renderAiSong', category:'tools', icon:'fa-solid fa-music', title:'Nexora AI Song Generator', desc:'Ubah ide, cerita, mood, vokal, dan genre menjadi lagu melalui gateway AI aman Nexora.', accent:'#a855f7', accent2:'#7c3aed', rgb:'168,85,247', badge:'Nexora Music AI'},
    elevenlabs:{renderer:'renderElevenLabsStudio', category:'tools', icon:'fa-solid fa-wave-square', title:'Nexora ElevenLabs Studio', desc:'Text to Speech, Voice Changer, Speech to Text, dan Sound FX melalui proxy audio AI aman Nexora.', accent:'#9b6cff', accent2:'#73e7ee', rgb:'155,108,255', badge:'Nexora Audio AI'},
    promptgenerate:{renderer:'renderPromptGenerator', category:'tools', icon:'fa-solid fa-wand-magic-sparkles', title:'Nexora Prompt Studio', desc:'Blueprint dan prompt produksi profesional untuk image, edit, reference, dan video AI.', accent:'#67e8f9', accent2:'#7c3aed', rgb:'103,232,249', badge:'Prompt Architect V3'},
    fakeovo:{renderer:'renderFakeOvo', category:'tools', icon:'fa-solid fa-wallet', title:'Fake OVO', desc:'Atur nominal dan hasilkan tampilan saldo OVO.', accent:'#a78bfa', accent2:'#6d28d9', rgb:'167,139,250', badge:'Nexora Canvas Studio'},
    quotegenerator:{renderer:'renderQuoteGenerator', category:'tools', icon:'fa-solid fa-quote-left', title:'Quote Generator', desc:'Susun teks dan penulis lalu render gambar quote monokrom.', accent:'#cbd5e1', accent2:'#7c3aed', rgb:'203,213,225', badge:'Nexora Quote Studio'},
    carifakta:{renderer:'renderCariFakta', category:'tools', icon:'fa-solid fa-magnifying-glass-chart', title:'CariFakta', desc:'Periksa klaim, konteks, dan tingkat keyakinan menggunakan AI.', accent:'#4ade80', accent2:'#7c3aed', rgb:'74,222,128', badge:'Nexora Fact Intelligence'},
    fftools:{renderer:'renderFfTools', category:'tools', icon:'fa-solid fa-fire', title:'FF Tools Nexora', desc:'Search pemain, Combat Stats BR/CS, Ban Check, Winrate lokal, dan Account Intelligence Free Fire multi-provider.', accent:'#67e8f9', accent2:'#7c3aed', rgb:'103,232,249', badge:'Nexora FF Overdrive'},
    mltools:{renderer:'renderMlTools', category:'tools', icon:'fa-solid fa-gamepad', title:'ML Tools Nexora', desc:'Script Skin MLBB, kalkulator Winrate, dan Stalk akun dengan mesin serta hasil asli ML Tools.', accent:'#67e8f9', accent2:'#7c3aed', rgb:'103,232,249', badge:'Nexora ML Gaming Lab'},
    webencryption:{renderer:'renderWebEncryption', category:'external', icon:'fa-solid fa-shield-halved', title:'Web Enkripsi V2', desc:'Enkripsi dan dekripsi HTML lokal dengan AES-256-GCM. Source tidak dieksekusi di Nexora.', accent:'#8b5cf6', accent2:'#22d3ee', rgb:'139,92,246', badge:'Local Web Crypto'},
    virusscan:  {renderer:'renderVirusScan', category:'tools', icon:'fa-solid fa-shield-virus', title:'Nexora Virus Scan', desc:'Analisis lokal untuk URL, file, hash, domain, dan IP dalam ruang keamanan All Tools Nexora.', accent:'#c084fc', accent2:'#7c3aed', rgb:'192,132,252', badge:'Nexora Security Core'},
    cryptomarket:{renderer:'renderCryptoMarket', category:'tools', icon:'fa-solid fa-chart-line', title:'Crypto Market Scanner', desc:'Analisis multi-timeframe 15m, 1 jam, mikro, makro, indikator teknikal, dan referensi risiko dari candle tertutup.', accent:'#22d3ee', accent2:'#34d399', rgb:'34,211,238', badge:'MTF Market Intelligence'},
    webintel:{renderer:'renderWebIntelligence', category:'tools', icon:'fa-solid fa-satellite-dish', title:'Nexora Web Intelligence', desc:'Ubah URL menjadi audit SEO, security, performa, aksesibilitas, stack, tracker, dan rekomendasi teknis berbasis bukti.', accent:'#22d3ee', accent2:'#8b5cf6', rgb:'34,211,238', badge:'Nexora Intelligence Engine'},
    ipintel:{renderer:'renderIpIntelligence', category:'tools', icon:'fa-solid fa-network-wired', title:'IP & ASN Intelligence', desc:'Lookup IPv4/IPv6 untuk ASN, organisasi jaringan, domain, negara, benua, dan status bogon melalui IPinfo Lite.', accent:'#27d3ff', accent2:'#8b5cf6', rgb:'39,211,255', badge:'IPinfo Lite Network Intel'},
    bmkg:{renderer:'renderBmkgIndonesia', category:'tools', icon:'fa-solid fa-cloud-sun-rain', title:'BMKG Indonesia', desc:'Pantau gempa terkini, prakiraan cuaca 3 hari, dan peringatan dini cuaca dari jalur Open Data resmi BMKG.', accent:'#27a9e0', accent2:'#67b84b', rgb:'39,169,224', badge:'BMKG Open Data'},
    spaceexplorer:{renderer:'renderSpaceExplorer', category:'tools', icon:'fa-solid fa-user-astronaut', title:'Space Explorer', desc:'Jelajahi APOD, arsip misi Mars, asteroid dekat Bumi, dan cuaca antariksa melalui pusat data resmi NASA.', accent:'#67e8f9', accent2:'#fb7185', rgb:'103,232,249', badge:'NASA Deep Space Link'},
    ocrintel:{renderer:'renderOcrIntelligence', category:'tools', icon:'fa-solid fa-file-lines', title:'Nexora OCR Intelligence', desc:'Ubah foto, screenshot, dan PDF menjadi teks yang dapat dicari, disalin, dianalisis, dan diunduh kembali.', accent:'#38bdf8', accent2:'#a78bfa', rgb:'56,189,248', badge:'Document Vision Engine'},
    documentai:{renderer:'renderDocumentAi', category:'tools', icon:'fa-solid fa-file-waveform', title:'Nexora Document AI', desc:'Analisis PDF, scan, gambar, dan dokumen teks dengan ringkasan, ekstraksi tabel, ekspor, serta tanya-jawab Nexora AI.', accent:'#b782ff', accent2:'#69e8f2', rgb:'183,130,255', badge:'VVIP Document Intelligence'},
    nexoraautocut:{renderer:'renderNexoraAutoCut', category:'tools', icon:'fa-solid fa-scissors', title:'NEXORA Auto Cut', desc:'Shared Remove BG V4 resilient ke alpha-mask layers lalu ekspor XML Alight dalam satu Group.', accent:'#67e8f9', accent2:'#a78bfa', rgb:'103,232,249', badge:'Remove BG V4 · Alight'},
    socialdownloader:{renderer:'renderSocialDownloader', category:'tools', icon:'fa-solid fa-cloud-arrow-down', title:'Social Downloader', desc:'TikTok & Instagram HD dengan direct media URL tanpa relay binary melalui Nexora.', accent:'#9a7cff', accent2:'#ff4d7d', rgb:'154,124,255', badge:'TikTok + Instagram'},
    svganimation:{renderer:'renderSvgAnimationAlight', category:'tools', icon:'fa-solid fa-film', title:'SVG Animasi → Alight XML', desc:'Tempel kode SVG animasi, preview gerakan dan ekspor keyframe editable ke Alight Motion.', accent:'#7cf7a5', accent2:'#a78bfa', rgb:'124,247,165', badge:'ANIMATION V4'},
    svgalight:{renderer:'renderSvgAlight', category:'tools', icon:'fa-solid fa-wand-magic-sparkles', title:'SVG → Alight XML', desc:'Konversi SVG menjadi XML Alight Motion melalui engine asli SVG2XML v3 dengan Maximum Fidelity, Smart Color Groups, dan Small Patch Cleanup.', accent:'#67e8f9', accent2:'#f0abfc', rgb:'103,232,249', badge:'Engine v3'},
    alightpremium:{renderer:'renderAlightPremium', category:'tools', icon:'fa-solid fa-bolt', title:'Alight Motion Premium 1 Tahun', desc:'Request magic link dan proses aktivasi Premium melalui gateway Nexora dengan credential provider hanya di server.', accent:'#8b5cf6', accent2:'#22d3ee', rgb:'139,92,246', badge:'Reseller Activation'},
    imagevectorizer:{renderer:'renderImageVectorizer', category:'tools', icon:'fa-solid fa-bezier-curve', title:'AUTO TRACE', desc:'Trace PNG, JPG, atau WEBP menjadi SVG melalui Vector Ink, sanitasi aman, dan Ungroup path.', accent:'#5eead4', accent2:'#a3e635', rgb:'94,234,212', badge:'Vector Ink'},
    smartcutout:{renderer:'renderNexoraSmartCutout', category:'tools', icon:'fa-solid fa-object-ungroup', title:'Nexora Smart Cutout', desc:'Tap objek, refine mask dengan titik Select atau Remove, lalu ekspor PNG transparan. Semua piksel tetap diproses lokal di browser.', accent:'#a855f7', accent2:'#7c3aed', rgb:'168,85,247', badge:'MagicTouch · Local AI'},
    placeholderstudio:{renderer:'renderNexoraPlaceholderStudio', category:'tools', icon:'fa-regular fa-image', title:'Nexora Placeholder Studio', desc:'Buat placeholder Classic dari ukuran, warna, dan teks atau gunakan prompt untuk placeholder bergaya. Tidak memerlukan API key.', accent:'#a855f7', accent2:'#22d3ee', rgb:'168,85,247', badge:'Classic · Prompt · No API Key'},
    text2d:{renderer:'renderNexoraText2D',category:'tools',icon:'fa-solid fa-font',title:'2D Text Animate / Text FX',desc:'Generator XML teks 2D dengan preset, keyframe, cubic Bézier, Style FX, color mapping, dan timing lokal.',accent:'#a78bfa',accent2:'#22d3ee',rgb:'167,139,250',badge:'Nexora XML Engine'},
    text3d:{renderer:'renderNexoraText3D',category:'tools',icon:'fa-solid fa-cube',title:'3D Text Animate',desc:'Tujuh preset XML teks 3D, extrude, offset, popup, flip, dan long shadow yang berjalan sepenuhnya lokal.',accent:'#f97316',accent2:'#a855f7',rgb:'249,115,22',badge:'7 Native Presets'},
    textfxanimation:{renderer:'renderNexoraTextFxAnimation',category:'tools',icon:'fa-solid fa-wand-magic-sparkles',title:'Text FX Animation',desc:'Lima template efek teks native dengan mode karakter/kata dan penggantian color role.',accent:'#ec4899',accent2:'#22d3ee',rgb:'236,72,153',badge:'5 Native FX'},
    textvector:{renderer:'renderNexoraTextVector',category:'tools',icon:'fa-solid fa-draw-polygon',title:'Text to Vector',desc:'Konversi teks menjadi path vector Alight Motion memakai OpenType dan font lokal di Web Worker.',accent:'#34d399',accent2:'#38bdf8',rgb:'52,211,153',badge:'Local OpenType Worker'},
    trimpath:{renderer:'renderNexoraTrimpath',category:'tools',icon:'fa-solid fa-route',title:'Trimpath Generator',desc:'Generator trimpath berbasis data huruf, metrics, mask, style, timing, dan color mapping asli.',accent:'#38bdf8',accent2:'#8b5cf6',rgb:'56,189,248',badge:'Native Letter Engine'},
    logoanimate:{renderer:'renderNexoraLogoAnimate',category:'tools',icon:'fa-solid fa-shapes',title:'Logo Animate',desc:'Template XML animasi logo 8,33 detik dengan hierarki efek dan text block lokal.',accent:'#f59e0b',accent2:'#ec4899',rgb:'245,158,11',badge:'Local XML Template'},

    avatarstudio:{renderer:'renderAvatarStudio',category:'maker',icon:'fa-solid fa-user-astronaut',title:'Nexora Avatar Studio',desc:'',accent:'#8b5cf6',accent2:'#22d3ee',rgb:'139,92,246',badge:'Avatar Studio'},
    sertifikat: {renderer:'renderSertifikatTololSource', category:'maker', icon:'fa-solid fa-certificate', title:'Sertifikat Custom', desc:'Buat sertifikat custom melalui provider original; error ditampilkan saat layanan tidak tersedia.', accent:'#facc15', accent2:'#a855f7', rgb:'250,204,21', badge:'Original Provider'},

    ektp:       {renderer:'renderEktp',        category:'maker', icon:'fa-solid fa-id-card', title:'E-KTP Generator', desc:'Lengkapi formulir demo dan hasilkan kartu dalam ruang editor identitas terpisah.', accent:'#60a5fa', accent2:'#2563eb', rgb:'96,165,250', badge:'Identity Studio'},

    fakelobby:  {renderer:'renderFakeLobby',   category:'maker', icon:'fa-solid fa-gamepad', title:'Fake Lobby', desc:'Buat tampilan lobby game simulasi dengan kontrol dan preview dalam satu halaman.', accent:'#fb7185', accent2:'#7c3aed', rgb:'251,113,133', badge:'Gaming Room'},
    winquotes:  {renderer:'renderWinquotes2',   category:'maker', icon:'fa-brands fa-windows', title:'Windows Quotes', desc:'Tulis quote dan hasilkan meme bergaya Windows dalam 2 pilihan style.', accent:'#38bdf8', accent2:'#2563eb', rgb:'56,189,248', badge:'Quote Creator'},
    nokiamsg:   {renderer:'renderNokiaMsg',   category:'maker', icon:'fa-solid fa-mobile-retro', title:'Nokia Message', desc:'Susun pesan SMS jadul dan hasilkan gambar dalam ruang generator retro.', accent:'#a3e635', accent2:'#65a30d', rgb:'163,230,52', badge:'Retro Message'},

    pwgen:      {renderer:'renderPwgen',       category:'tools', icon:'fa-solid fa-key', title:'Password Generator', desc:'Buat password kuat dengan kontrol keamanan dalam halaman utilitas khusus.', accent:'#fbbf24', accent2:'#ea580c', rgb:'251,191,36', badge:'Security Tool'},
    morse:      {renderer:'renderMorse',       category:'tools', icon:'fa-solid fa-tower-broadcast', title:'Morse Code', desc:'Konversi teks dan kode Morse, termasuk audio, dalam ruang komunikasi tersendiri.', accent:'#c084fc', accent2:'#7c3aed', rgb:'192,132,252', badge:'Signal Utility'},
    removebg:   {renderer:'renderRemovebg',    category:'tools', icon:'fa-solid fa-eraser', title:'Remove Background', desc:'Unggah gambar dan hapus latar belakang dengan preview besar dalam ruang AI khusus.', accent:'#34d399', accent2:'#059669', rgb:'52,211,153', badge:'AI Image Tool'},
    enhancer:   {renderer:'renderHd4Enhancer', category:'tools', icon:'fa-solid fa-wand-magic-sparkles', title:'Nexora Image HD Enhancer V4', desc:'Tingkatkan detail dan kualitas gambar dari link atau galeri melalui gateway server-side aman Nexora.', accent:'#a855f7', accent2:'#22d3ee', rgb:'168,85,247', badge:'Nexora HD V4'},
    ttquote:    {renderer:'renderTiktokQuote', category:'vault', icon:'fa-brands fa-tiktok', title:'Quote TikTok Nexora', desc:'Buat fake chat TikTok dari username, pesan, dan foto profil lalu hasilkan sebagai Fake TikTok Chat.', accent:'#67e8f9', accent2:'#ec4899', rgb:'103,232,249', badge:'Nexora Quote Chat'},
    qrgen:      {renderer:'renderQrGenerator', category:'vault', icon:'fa-solid fa-qrcode', title:'QR Generator', desc:'Buat QR untuk tautan, teks, Wi-Fi dan kontak secara lokal. Simpan PNG atau SVG.', accent:'#a3e635', accent2:'#16a34a', rgb:'163,230,53', badge:'QR Utility'}
  };

  function getRenderer(name){
    var fn = window[name];
    return typeof fn === 'function' ? fn : null;
  }

  function buildRoom(){
    if(room) return;
    room = document.createElement('section');
    room.id = 'nxUniversalRoom';
    room.setAttribute('aria-hidden','true');
    room.innerHTML = ''+
      '<div class="nx-room-shell">'+
        '<header class="nx-room-topbar">'+
          '<button class="nx-room-back" id="nxUniversalRoomBack" type="button" aria-label="Kembali ke All Tools Nexora"><i class="fas fa-chevron-left"></i><span>All Tools Nexora</span></button>'+
          '<div class="nx-room-top-title"><i id="nxUniversalRoomTopIcon" class="fas fa-cube"></i><span id="nxUniversalRoomTopTitle">Tool Room</span></div>'+
          '<div class="nx-room-status">Room Active</div>'+
        '</header>'+
        '<div class="nx-room-scroll" id="nxUniversalRoomScroll">'+
          '<main class="nx-room-wrap">'+
            '<section class="nx-room-hero">'+
              '<div><div class="nx-room-kicker"><i class="fas fa-layer-group"></i><span id="nxUniversalRoomBadge">Nexora Tool Room</span></div><h1 id="nxUniversalRoomTitle">Tool</h1><p id="nxUniversalRoomDesc"></p></div>'+
              '<div class="nx-room-hero-icon"><i id="nxUniversalRoomHeroIcon" class="fas fa-cube"></i></div>'+
            '</section>'+
            '<section class="nx-room-panel"><div class="nx-room-tool-body" id="nxUniversalRoomBody"></div></section>'+
          '</main>'+
        '</div>'+
      '</div>';
    document.body.appendChild(room);
    roomBody = document.getElementById('nxUniversalRoomBody');
    document.getElementById('nxUniversalRoomBack').addEventListener('click',function(){ closeRoom(true); });
  }

  function closeLegacyViewer(){
    var viewer = document.getElementById('toolViewer');
    if(viewer) viewer.classList.remove('active');
    var legacyBody = document.getElementById('toolViewerBody');
    if(legacyBody) legacyBody.innerHTML = '';
  }

  function applyMeta(meta){
    room.dataset.category = meta.category || 'tools';
    room.dataset.tool = currentToolId;
    room.style.setProperty('--nx-room-accent',meta.accent || '#a855f7');
    room.style.setProperty('--nx-room-accent-2',meta.accent2 || '#7c3aed');
    room.style.setProperty('--nx-room-rgb',meta.rgb || '168,85,247');
    document.getElementById('nxUniversalRoomTopIcon').className = meta.icon;
    document.getElementById('nxUniversalRoomHeroIcon').className = meta.icon;
    document.getElementById('nxUniversalRoomTopTitle').textContent = meta.title;
    document.getElementById('nxUniversalRoomTitle').textContent = meta.title;
    document.getElementById('nxUniversalRoomDesc').textContent = meta.desc;
    document.getElementById('nxUniversalRoomBadge').textContent = meta.badge || 'Nexora Tool Room';
  }

  function cleanupRoomBody(){
    if(!roomBody || typeof roomBody.__nxCleanup!=='function') return;
    try{ roomBody.__nxCleanup(); }catch(error){ try{ console.warn('[Nexora Room cleanup]',error); }catch(_error){} }
    try{ delete roomBody.__nxCleanup; }catch(_error){ roomBody.__nxCleanup=null; }
  }

  function openRoom(toolId){
    if(!window.NexoraAccount?.guard?.(toolId))return false;
    var meta = roomTools[toolId];
    if(!meta) return false;
    var identity = window.NexoraConfig.getTool(toolId);
    if(identity) meta = Object.assign({},meta,{title:identity.name});
    var renderer = getRenderer(meta.renderer);
    if(!renderer) return false;

    clearTimeout(closeTimer);
    buildRoom();
    /* Re-activate a room that was previously closed with inline display:none. */
    room.style.removeProperty('display');
    room.classList.remove('is-visible');
    currentToolId = toolId;
    restoreScrollY = window.scrollY || window.pageYOffset || 0;
    if(!room.classList.contains('is-open')) restoreBodyOverflow = document.body.style.overflow || '';
    closeLegacyViewer();
    applyMeta(meta);
    cleanupRoomBody();
    roomBody.innerHTML = '';

    try{
      var rendered = renderer(roomBody);
      if(rendered === false){
        roomBody.innerHTML = '';
        currentToolId = '';
        return true;
      }
      var mountApi = getRenderer('mountToolApiStatus');
      if(mountApi && toolId!=='comicreader') mountApi(roomBody,toolId);
    }catch(err){
      roomBody.innerHTML = '<div class="dl-error"><i class="fas fa-triangle-exclamation"></i><br><br>Fitur gagal dimuat.<br><span style="font-size:11px;opacity:.72">'+String(err && err.message ? err.message : err)+'</span></div>';
      try{ console.error('[Nexora Room]',toolId,err); }catch(e){}
    }

    room.classList.add('is-open');
    room.setAttribute('aria-hidden','false');
    try{ window.dispatchEvent(new CustomEvent('nexora:tool-room-open',{detail:{toolId:toolId}})); }catch(_error){}
    document.body.classList.add('nx-universal-room-open');
    document.body.style.overflow = 'hidden';
    var scroller = document.getElementById('nxUniversalRoomScroll');
    if(scroller) scroller.scrollTop = 0;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ room.classList.add('is-visible'); }); });

    if(!history.state || history.state.nxUniversalTool !== toolId){
      historyLock = true;
      try{
        var roomUrl=location.href.split('#')[0]+'#tool-'+encodeURIComponent(toolId);
        if(location.hash==='#tool-'+encodeURIComponent(toolId)) history.replaceState({nxUniversalTool:toolId},'',roomUrl);
        else history.pushState({nxUniversalTool:toolId},'',roomUrl);
      }catch(e){}
      setTimeout(function(){ historyLock=false; },0);
    }
    return true;
  }

  function finishClose(){
    if(!room) return;
    room.classList.remove('is-open');
    room.style.display = 'none';
    room.setAttribute('aria-hidden','true');
    cleanupRoomBody();
    roomBody.innerHTML = '';
    currentToolId = '';
    document.body.classList.remove('nx-universal-room-open');
    document.body.style.overflow = restoreBodyOverflow;
    try{ window.scrollTo(0,restoreScrollY); }catch(e){}
  }

  function closeRoom(useHistory){
    if(!room || !room.classList.contains('is-open')) return;
    if(useHistory && history.state && history.state.nxUniversalTool){
      try{ history.back(); return; }catch(e){}
    }
    try{ window.dispatchEvent(new CustomEvent('nexora:tool-room-close',{detail:{toolId:currentToolId}})); }catch(_error){}
    room.classList.remove('is-visible');
    clearTimeout(closeTimer);
    closeTimer = setTimeout(finishClose,280);
  }

  window.openNexoraToolRoom = openRoom;
  window.closeNexoraToolRoom = function(){ closeRoom(true); };

  var detachRoomDispatcher=null;
  function attachRoomDispatcher(){
    if(detachRoomDispatcher || !window.NexoraTools || typeof window.NexoraTools.use!=='function') return Boolean(detachRoomDispatcher);
    detachRoomDispatcher=window.NexoraTools.use(function(toolId,context,next){
      if(!roomTools[toolId]) return next();
      return openRoom(toolId) ? true : next();
    },50);
    return true;
  }
  attachRoomDispatcher();
  window.addEventListener('nexora:tool-dispatcher-ready',attachRoomDispatcher);

  window.addEventListener('popstate',function(){
    if(historyLock) return;
    var match=String(location.hash||'').match(/^#tool-([^/?#]+)$/);
    var routeTool='';
    try{routeTool=match?decodeURIComponent(match[1]):'';}catch(_error){routeTool='';}
    if(room && room.classList.contains('is-open') && routeTool===currentToolId) return;
    if(room && room.classList.contains('is-open')) closeRoom(false);
  });

  document.addEventListener('keydown',function(e){
    if(e.key === 'Escape' && room && room.classList.contains('is-open')){
      e.preventDefault();
      closeRoom(true);
    }
  });

})();

/* ===== original script 27: nxUnifiedWideBackButtonsScript ===== */
(function(){
  'use strict';
  function normalizeBackLabels(){
    var labels={
      aivaBack:'All Tools Nexora',
      pixTopBack:'All Tools Nexora',
      getcodeTopBack:'All Tools Nexora',
      deployTopBack:'All Tools Nexora',
      nxWebEncryptionBack:'All Tools Nexora'
    };
    Object.keys(labels).forEach(function(id){
      var el=document.getElementById(id);
      if(!el || el.dataset.nxWideBackReady==='1') return;
      el.dataset.nxWideBackReady='1';
      if(id==='aivaBack'){
        el.innerHTML='<span class="arr" aria-hidden="true"></span><span>All Tools Nexora</span>';
      }
      el.setAttribute('aria-label','Kembali ke All Tools Nexora');
      el.title='Kembali ke All Tools Nexora';
    });
  }
  var observer=new MutationObserver(normalizeBackLabels);
  function init(){
    normalizeBackLabels();
    observer.observe(document.documentElement,{childList:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();

