/* =====================================================================
   CONFIGURACIÓN PERSONALIZABLE
   Solo tienes que editar estos datos: fecha, fotos/videos y canciones.
   ===================================================================== */

// 1. Fecha de inicio de la relación (Año, Mes-1, Día, Hora, Min, Seg)
//    1 de junio de 2026 => mes 5 (porque enero es 0)
const START_DATE = new Date(2026, 5, 1, 0, 0, 0);

// 2. Álbum (puedes agregar tantos elementos como quieras)
//    type: "image" o "video"
//    Ejemplo:
//    {
//      type: "image",
//      src: "assets/fotos/foto-01.jpg",
//      comment: "Nuestra primera tarde juntos."
//    }
const ALBUM_ITEMS = [
  { type: "image", src: "assets/fotos/foto1.heic" },
  { type: "image", src: "assets/fotos/foto2.heic" },
  { type: "image", src: "assets/fotos/foto3.heic" },
  { type: "image", src: "assets/fotos/foto4.heic" },
  { type: "image", src: "assets/fotos/foto5.heic" },
  { type: "image", src: "assets/fotos/foto6.heic" },
  { type: "image", src: "assets/fotos/foto7.heic" },
  { type: "image", src: "assets/fotos/foto8.heic" },
  { type: "image", src: "assets/fotos/foto9.heic" },
  { type: "image", src: "assets/fotos/foto10.heic" },
  { type: "image", src: "assets/fotos/foto11.heic" },
  { type: "image", src: "assets/fotos/foto12.heic" },
  { type: "image", src: "assets/fotos/foto13.heic" },
  { type: "image", src: "assets/fotos/foto14.heic" },
  { type: "image", src: "assets/fotos/foto15.heic" },
  { type: "image", src: "assets/fotos/foto16.heic" },
  { type: "image", src: "assets/fotos/foto17.heic" },
  { type: "image", src: "assets/fotos/foto18.heic" },
  { type: "image", src: "assets/fotos/foto19.heic" },
  { type: "image", src: "assets/fotos/foto20.heic" },
  { type: "image", src: "assets/fotos/foto21.heic" },
  { type: "image", src: "assets/fotos/foto22.heic" },
  { type: "image", src: "assets/fotos/foto23.heic" },
  { type: "image", src: "assets/fotos/foto24.heic" },
  { type: "image", src: "assets/fotos/foto25.heic" },
  { type: "image", src: "assets/fotos/foto26.heic" },
  { type: "image", src: "assets/fotos/foto27.heic" },
  { type: "image", src: "assets/fotos/foto28.heic" },
  { type: "image", src: "assets/fotos/foto29.heic" },
  { type: "image", src: "assets/fotos/foto30.heic" },
  { type: "image", src: "assets/fotos/foto31.heic" },
  { type: "image", src: "assets/fotos/foto32.heic" },
  { type: "image", src: "assets/fotos/foto33.heic" },
  { type: "image", src: "assets/fotos/foto34.heic" },
  { type: "image", src: "assets/fotos/foto35.heic" },
  { type: "image", src: "assets/fotos/foto36.heic" },
  { type: "image", src: "assets/fotos/foto37.heic" },
  { type: "image", src: "assets/fotos/foto38.heic" },
  { type: "image", src: "assets/fotos/foto39.heic" },
  { type: "image", src: "assets/fotos/foto40.heic" },
  { type: "image", src: "assets/fotos/foto41.heic" },
  { type: "image", src: "assets/fotos/foto42.heic" },
  { type: "image", src: "assets/fotos/foto43.heic" },
  { type: "image", src: "assets/fotos/foto44.heic" },
  { type: "image", src: "assets/fotos/foto45.heic" },
  { type: "image", src: "assets/fotos/foto46.heic" },
  { type: "image", src: "assets/fotos/foto47.heic" },
  { type: "image", src: "assets/fotos/foto48.heic" },
  { type: "image", src: "assets/fotos/foto49.heic" },
  { type: "image", src: "assets/fotos/foto50.heic" },
  { type: "image", src: "assets/fotos/foto51.heic" },
  { type: "image", src: "assets/fotos/foto52.heic" },
  { type: "image", src: "assets/fotos/foto53.heic" },
  { type: "image", src: "assets/fotos/foto54.heic" },
  { type: "image", src: "assets/fotos/foto55.heic" },
  { type: "image", src: "assets/fotos/foto56.heic" },
  { type: "image", src: "assets/fotos/foto57.heic" },
  { type: "image", src: "assets/fotos/foto58.heic" },
  { type: "image", src: "assets/fotos/foto59.heic" },
  { type: "image", src: "assets/fotos/foto60.heic" },
  { type: "image", src: "assets/fotos/foto61.heic" },
  { type: "image", src: "assets/fotos/foto62.heic" },
  { type: "image", src: "assets/fotos/foto63.heic" },
  { type: "image", src: "assets/fotos/foto64.heic" },
  { type: "image", src: "assets/fotos/foto65.heic" },
  { type: "image", src: "assets/fotos/foto66.heic" },
  { type: "image", src: "assets/fotos/foto67.heic" },
  { type: "image", src: "assets/fotos/foto68.heic" },
  { type: "image", src: "assets/fotos/foto69.heic" },
  { type: "image", src: "assets/fotos/foto70.heic" },
  { type: "image", src: "assets/fotos/foto71.heic" },
  { type: "image", src: "assets/fotos/foto72.heic" },
  { type: "image", src: "assets/fotos/foto73.heic" },
  { type: "image", src: "assets/fotos/foto74.heic" },
  { type: "image", src: "assets/fotos/foto75.heic" },
  { type: "image", src: "assets/fotos/foto76.heic" },
  { type: "image", src: "assets/fotos/foto77.heic" },
  { type: "image", src: "assets/fotos/foto78.heic" },
  { type: "image", src: "assets/fotos/foto79.heic" },
  { type: "image", src: "assets/fotos/foto80.heic" },
  { type: "image", src: "assets/fotos/foto81.heic" },
  { type: "image", src: "assets/fotos/foto82.heic" },
  { type: "image", src: "assets/fotos/foto83.heic" },
  { type: "image", src: "assets/fotos/foto84.heic" },
  { type: "image", src: "assets/fotos/foto85.heic" },
  { type: "image", src: "assets/fotos/foto86.heic" },
  { type: "image", src: "assets/fotos/foto87.heic" },
  { type: "image", src: "assets/fotos/foto88.heic" },
  { type: "image", src: "assets/fotos/foto89.heic" },
  { type: "image", src: "assets/fotos/foto90.heic" },
  { type: "image", src: "assets/fotos/foto91.heic" },
  { type: "image", src: "assets/fotos/foto92.heic" },
  { type: "image", src: "assets/fotos/foto93.heic" },
  { type: "image", src: "assets/fotos/foto94.heic" },
  { type: "image", src: "assets/fotos/foto95.heic" },
  { type: "image", src: "assets/fotos/foto96.heic" },
  { type: "image", src: "assets/fotos/foto97.heic" },
  { type: "image", src: "assets/fotos/foto98.heic" },
  { type: "image", src: "assets/fotos/foto99.heic" },
  { type: "image", src: "assets/fotos/foto100.heic" },
  { type: "image", src: "assets/fotos/foto101.heic" },
  { type: "image", src: "assets/fotos/foto102.heic" },
  { type: "image", src: "assets/fotos/foto103.heic" },
  { type: "image", src: "assets/fotos/foto104.heic" },
  { type: "video", src: "assets/videos/video1.mov" },
  { type: "video", src: "assets/videos/video2.mov" },
  { type: "video", src: "assets/videos/video3.mov" },
  { type: "video", src: "assets/videos/video4.mov" },
  { type: "video", src: "assets/videos/video5.mov" },
  { type: "video", src: "assets/videos/video6.mov" },
  { type: "video", src: "assets/videos/video7.mov" },
  { type: "video", src: "assets/videos/video8.mov" },
  { type: "video", src: "assets/videos/video9.mov" },
  { type: "video", src: "assets/videos/video10.mov" },
  { type: "video", src: "assets/videos/video11.mov" },
  { type: "video", src: "assets/videos/video12.mov" },
  { type: "video", src: "assets/videos/video13.mov" },
  { type: "video", src: "assets/videos/video14.mov" },
  { type: "video", src: "assets/videos/video15.mov" },
  { type: "video", src: "assets/videos/video16.mov" },
  { type: "video", src: "assets/videos/video17.mov" },
  { type: "video", src: "assets/videos/video18.mov" },
  { type: "video", src: "assets/videos/video19.mov" },
  { type: "video", src: "assets/videos/video20.mov" },
  { type: "video", src: "assets/videos/video21.mov" },
  { type: "video", src: "assets/videos/video22.mov" },
  { type: "video", src: "assets/videos/video23.mov" },
  { type: "video", src: "assets/videos/video24.mov" },
  { type: "video", src: "assets/videos/video25.mov" },
  { type: "video", src: "assets/videos/video26.mov" },
  { type: "video", src: "assets/videos/video27.mov" },
  { type: "video", src: "assets/videos/video28.mov" },
  { type: "video", src: "assets/videos/video29.mov" },
  { type: "video", src: "assets/videos/video30.mov" },
  { type: "video", src: "assets/videos/video31.mov" },
  { type: "video", src: "assets/videos/video32.mov" },
  { type: "video", src: "assets/videos/video33.mov" },
  { type: "video", src: "assets/videos/video34.mov" },
];

// 3. Playlist (.flac locales)
//    Ejemplo:
//    {
//      title: "Nombre del tema",
//      artist: "Intérprete",
//      cover: "assets/portadas/portada-01.jpg",
//      src: "assets/musica/cancion-01.flac"
//    }
const PLAYLIST_TRACKS = [
  {
    title: "Mi Bendición",
    artist: "Juan Luis Guerra",
    cover: "assets/portadas/portada1.jpg",
    src: "assets/musica/cancion1.flac"
  },
  {
    title: "Dios Te Hizo Perfecta",
    artist: "Jara",
    cover: "assets/portadas/portada2.jpg",
    src: "assets/musica/cancion2.flac"
  },
  {
    title: "Contigo (Remastered 2021)",
    artist: "Los Panchos",
    cover: "assets/portadas/portada3.jpg",
    src: "assets/musica/cancion3.flac"
  },
  {
    title: "Hasta Donde Te Quiero",
    artist: "La Rondalla De Saltillo",
    cover: "assets/portadas/portada4.jpg",
    src: "assets/musica/cancion4.flac"
  },
  {
    title: "My One And Only Love",
    artist: "(feat. Natália Lafourcade & Silvana Estrada) – Mon Laferte",
    cover: "assets/portadas/portada5.jpg",
    src: "assets/musica/cancion5.flac"
  },
  {
    title: "Vale la Pena",
    artist: "Juan Luis Guerra",
    cover: "assets/portadas/portada6.jpg",
    src: "assets/musica/cancion6.flac"
  },
  {
    title: "Bachata En Fukuoka",
    artist: "Juan Luis Guerra",
    cover: "assets/portadas/portada7.jpg",
    src: "assets/musica/cancion7.flac"
  },
  {
    title: "Todo Tiene Su Hora",
    artist: "Juan Luis Guerra",
    cover: "assets/portadas/portada8.jpg",
    src: "assets/musica/cancion8.flac"
  }
  
];

/* =====================================================================
   1. ANIMACIÓN INICIAL: GIRASOL ABRIÉNDOSE
   ===================================================================== */
const introOverlay = document.getElementById("introOverlay");
const sunflower = document.getElementById("sunflower");
const sunflowerPetals = document.getElementById("sunflowerPetals");

const PETAL_COUNT = 16;
for (let i = 0; i < PETAL_COUNT; i++) {
  const petal = document.createElement("span");
  petal.className = "sunflower-petal";
  petal.style.setProperty("--angle", `${(360 / PETAL_COUNT) * i}deg`);
  sunflowerPetals.appendChild(petal);
}

requestAnimationFrame(() => {
  setTimeout(() => sunflower.classList.add("is-blooming"), 180);
});

function closeIntro() {
  introOverlay.classList.add("is-hidden");
}

sunflower.addEventListener("click", closeIntro);
sunflower.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") closeIntro();
});
setTimeout(closeIntro, 2800);

/* =====================================================================
   2. PÉTALOS SUTILES FLOTANDO (TULIPANES, GIRASOLES Y LIRIOS ROSAS)
   ===================================================================== */
const ambientLayer = document.getElementById("ambientLayer");
const PETAL_TYPES = ["petal-tulip", "petal-sunflower", "petal-lily"];
const TOTAL_PETALS = 18;

for (let i = 0; i < TOTAL_PETALS; i++) {
  const p = document.createElement("span");
  const flowerClass = PETAL_TYPES[i % PETAL_TYPES.length];
  const driftX = (Math.random() * 90 - 45).toFixed(1);
  const rotEnd = (Math.random() > 0.5 ? 1 : -1) * (160 + Math.random() * 200);
  const scale = (0.72 + Math.random() * 0.52).toFixed(2);

  p.className = `floating-petal ${flowerClass}`;
  p.style.left = `${(Math.random() * 100).toFixed(2)}%`;
  p.style.animationDuration = `${(12 + Math.random() * 14).toFixed(2)}s`;
  p.style.animationDelay = `${(-Math.random() * 18).toFixed(2)}s`;
  p.style.setProperty("--drift-x", `${driftX}px`);
  p.style.setProperty("--rot-end", `${rotEnd.toFixed(0)}deg`);
  p.style.setProperty("--petal-scale", scale);

  ambientLayer.appendChild(p);
}

/* =====================================================================
   3. CONTADOR DE TIEMPO JUNTOS (DESDE EL 1 DE JUNIO)
   ===================================================================== */
function updateCounter() {
  const now = new Date();
  let diff = Math.max(0, Math.floor((now - START_DATE) / 1000));

  const days = Math.floor(diff / 86400);
  diff %= 86400;
  const hours = Math.floor(diff / 3600);
  diff %= 3600;
  const minutes = Math.floor(diff / 60);
  const seconds = diff % 60;

  document.getElementById("cntDays").textContent = days;
  document.getElementById("cntHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cntMinutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("cntSeconds").textContent = String(seconds).padStart(2, "0");
}
updateCounter();
setInterval(updateCounter, 1000);

/* =====================================================================
   4. APARICIÓN SUAVE AL HACER SCROLL
   ===================================================================== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* =====================================================================
   5. ÁLBUM (CARRUSEL) + VISTA DE ENFOQUE (LIGHTBOX)
   ===================================================================== */
const albumTrack = document.getElementById("albumTrack");
const lightbox = document.getElementById("lightbox");
const lightboxMedia = document.getElementById("lightboxMedia");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxIndex = document.getElementById("lightboxIndex");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentAlbumIndex = 0;

ALBUM_ITEMS.forEach((item, index) => {
  const card = document.createElement("article");
  card.className = "album-card";

  const mediaWrap = document.createElement("div");
  mediaWrap.className = "album-media-wrap";

  if (item.type === "video") {
    const video = document.createElement("video");
    video.src = item.src;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.addEventListener("click", (e) => e.stopPropagation());
    mediaWrap.appendChild(video);

    const badge = document.createElement("span");
    badge.className = "album-badge";
    badge.textContent = "Video";
    mediaWrap.appendChild(badge);
  } else {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = `Recuerdo ${index + 1}`;
    img.loading = "lazy";
    mediaWrap.appendChild(img);
  }



  card.appendChild(mediaWrap);

  card.addEventListener("click", () => openLightbox(index));
  albumTrack.appendChild(card);
});

function renderLightbox() {
  const activeVideo = lightboxMedia.querySelector("video");
  if (activeVideo) activeVideo.pause();

  const item = ALBUM_ITEMS[currentAlbumIndex];
  lightboxMedia.innerHTML = "";

  if (item.type === "video") {
    const video = document.createElement("video");
    video.src = item.src;
    video.controls = true;
    video.playsInline = true;
    lightboxMedia.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.comment || `Recuerdo ${currentAlbumIndex + 1}`;
    lightboxMedia.appendChild(img);
  }


  lightboxIndex.textContent = `${currentAlbumIndex + 1} / ${ALBUM_ITEMS.length}`;
}

function openLightbox(index) {
  currentAlbumIndex = index;
  renderLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  const activeVideo = lightboxMedia.querySelector("video");
  if (activeVideo) activeVideo.pause();
}

function stepLightbox(dir) {
  if (ALBUM_ITEMS.length <= 1) return;
  currentAlbumIndex =
    (currentAlbumIndex + dir + ALBUM_ITEMS.length) % ALBUM_ITEMS.length;
  renderLightbox();
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => stepLightbox(-1));
lightboxNext.addEventListener("click", () => stepLightbox(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

let touchStartX = 0;
lightbox.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 45) {
    stepLightbox(diff < 0 ? 1 : -1);
  }
}, { passive: true });

/* =====================================================================
   6. PLAYLIST (.flac) CON TARJETA Y BARRA DE PROGRESO INDIVIDUAL
   ===================================================================== */
const playlistGrid = document.getElementById("playlistGrid");
const audioInstances = [];

function formatTime(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

PLAYLIST_TRACKS.forEach((track) => {
  const audio = new Audio(track.src);
  audio.preload = "metadata";

  const card = document.createElement("div");
  card.className = "track-card";

  const coverBtn = document.createElement("button");
  coverBtn.className = "track-cover-btn";
  coverBtn.type = "button";
  coverBtn.setAttribute("aria-label", `Reproducir ${track.title}`);

  const coverImg = document.createElement("img");
  coverImg.src = track.cover;
  coverImg.alt = track.title;

  const overlay = document.createElement("span");
  overlay.className = "track-play-overlay";
  overlay.textContent = "▶";

  coverBtn.appendChild(coverImg);
  coverBtn.appendChild(overlay);

  const info = document.createElement("div");
  info.className = "track-info";

  const title = document.createElement("div");
  title.className = "track-title";
  title.textContent = track.title;

  const artist = document.createElement("div");
  artist.className = "track-artist";
  artist.textContent = track.artist;

  const progress = document.createElement("input");
  progress.type = "range";
  progress.className = "track-progress";
  progress.min = 0;
  progress.max = 100;
  progress.value = 0;

  const times = document.createElement("div");
  times.className = "track-times";
  const curTime = document.createElement("span");
  curTime.textContent = "0:00";
  const durTime = document.createElement("span");
  durTime.textContent = "0:00";
  times.appendChild(curTime);
  times.appendChild(durTime);

  info.appendChild(title);
  info.appendChild(artist);
  info.appendChild(progress);
  info.appendChild(times);

  card.appendChild(coverBtn);
  card.appendChild(info);
  playlistGrid.appendChild(card);

  audioInstances.push({ audio, card, overlay });

  audio.addEventListener("loadedmetadata", () => {
    durTime.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      progress.value = (audio.currentTime / audio.duration) * 100;
      curTime.textContent = formatTime(audio.currentTime);
    }
  });

  audio.addEventListener("ended", () => {
    card.classList.remove("is-playing");
    overlay.textContent = "▶";
    progress.value = 0;
    curTime.textContent = "0:00";
  });

  progress.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = (progress.value / 100) * audio.duration;
    }
  });

  coverBtn.addEventListener("click", () => {
    const wasPlaying = !audio.paused;

    audioInstances.forEach((inst) => {
      inst.audio.pause();
      inst.card.classList.remove("is-playing");
      inst.overlay.textContent = "▶";
    });

    if (!wasPlaying) {
      if (audio.ended) audio.currentTime = 0;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            card.classList.add("is-playing");
            overlay.textContent = "❚❚";
          })
          .catch((err) => {
            console.warn("No se pudo reproducir la canción:", err);
          });
      } else {
        card.classList.add("is-playing");
        overlay.textContent = "❚❚";
      }
    }
  });
});

/* =====================================================================
   7. BOTÓN VOLVER ARRIBA SUAVEMENTE
   ===================================================================== */
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


