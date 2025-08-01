const API_KEY = 'AIzaSyAEqeIA70aaieKkuotNa6pNhfLvDki0DY8'

const videos = [
  {
    title: "IVE - After LIKE",
    genre: "K-POP",
    videoId: "F0B7HDiY-10"
  },
  {
    title: "Charlie Puth - Attention",
    genre: "Pop",
    videoId: "nfs8NYg7yQM"
  },
  {
    title: "All day project - Famous",
    genre: "K-POP",
    videoId: "VjvzYjU1mY0"
  },
  {
    title: "언에듀 - 룰루랄라",
    genre: "Hip-hop",
    videoId: "-A6qbVttE1A"
  },
  {
    title: "Ph-1 - Good day",
    genre: "Hip-hop",
    videoId: "G9crpffgwx0"
  },
  {
    title: "호미들 - 사임쌓임",
    genre: "Hip-hop",
    videoId: "u5a1CGlLUoU"
  },
  {
    title: "버즈 - My Love",
    genre: "발라드",
    videoId: "i-TFmaRcoKs"
  },
  {
    title: "우원재 - 시차",
    genre: "Hip-hop",
    videoId: "H04mbKV44so"
  },
  {
    title: "포스트맨 - 신촌을 못",
    genre: "발라드",
    videoId: "SBukflMO7O4"
  },
  {
    title: "Post Malone, Swae Lee - Sunflower",
    genre: "Pop",
    videoId: "ApXoWvfEYVU"
  },
  {
    title: "NewJeans - OMG",
    genre: "K-POP",
    videoId: "sVTy_wmn5SU"
  },
  {
    title: "V.O.S - 울어",
    genre: "발라드",
    videoId: "eXkspcN19Tg"
  },
  {
    title: "The Kid LAROI, Justin Bieber - STAY",
    genre: "Pop",
    videoId: "kTJczUoc26U"
  },
   {
    title: "창모 - 메테오",
    genre: "Hip-hop",
    videoId: "lOrU0MH0bMk"
  },
  {
    title: "NewJeans - ETA",
    genre: "K-POP",
    videoId: "jOTfBlKSQYY"
  },
  {
    title: "Aespa - Whiplash",
    genre: "K-POP",
    videoId: "-jWQx2f-CErU"
  },
  {
    title: "Potty Monkey - 남자니까",
    genre: "Hip-hop",
    videoId: "1rY2vIBPVaA"
  },
   {
    title: "오혁 - 소녀",
    genre: "발라드",
    videoId: "43Oh_-A3eI8"
  },
  {
    title: "카더가든 - 가까운 듯 먼 그대여",
    genre: "발라드",
    videoId: "CAxPgfOqtr8"
  },
  {
    title: "더 넛츠 - 사랑의 바보",
    genre: "발라드",
    videoId: "fuCmW_1_wxs"
  },
  {
    title: "Clean Bandit - Symphony",
    genre: "Pop",
    videoId: "aatr_2MstrI"
  },
   {
    title: "Wiz Khalifa - See You Again ",
    genre: "Pop",
    videoId: "RgKAFK5djSk"
  },
  {
    title: "Lukas Graham - 7 Years ",
    genre: "Pop",
    videoId: "LHCob76kigA"
  },
  {
    title: "The Weekend - Blinding lights ",
    genre: "Pop",
    videoId: "4NRXx6U8ABQ"
  },
  {
    title: "Avicii - The Nights ",
    genre: "Pop",
    videoId: "UtF6Jej8yb4"
  },
  {
    title: "10cm - 너에게 닿기를 ",
    genre: "K-POP",
    videoId: "qRdFd34gnOY"
  },
  {
    title: "HUNTR/X - Golden ",
    genre: "K-POP",
    videoId: "9_bTl2vvYQg"
  },
  {
    title: "AESPA - Dirty Work ",
    genre: "K-POP",
    videoId: "M2WTUoy4y6E"
  },
  {
    title: "fromis_9 - Like You Better ",
    genre: "K-POP",
    videoId: "r1QapH1SIAI"
  },
  
  
];

const searchInput = document.getElementById("searchInput");
const videoList = document.getElementById("videoList");
const genreButtons = document.querySelectorAll("#genreMenu button");
const noResults = document.getElementById("noResults");

let selectedGenre = "all";
let videoInfo = {};  // 영상별 데이터 저장

// API 데이터 가져오기
async function fetchVideoData() {
  const ids = videos.map(v => v.videoId).join(',');
  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&id=${ids}&key=${API_KEY}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    if (!data.items || !Array.isArray(data.items)) {
      console.warn("API 응답에 items 없음:", data);
      return;
    }

    data.items.forEach(item => {
      videoInfo[item.id] = {
        title: item.snippet.title || '',
        viewCount: item.statistics?.viewCount || '0',
        commentCount: item.statistics?.commentCount || '0',
        publishedAt: item.snippet.publishedAt || '',
        tags: item.snippet.tags || [],
        duration: item.contentDetails?.duration || '',
        definition: item.contentDetails?.definition || ''
      };
    });

    renderVideos();
  } catch (err) {
    console.error("YouTube API 오류:", err);
  }
}

// ISO 8601 duration (PT3M45S) -> "3:45" 변환
function formatDuration(iso) {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return iso;
  const [, h, m, s] = match;
  const hours = parseInt(h || 0);
  const mins = parseInt(m || 0);
  const secs = parseInt(s || 0);
  const parts = [];
  if (hours) parts.push(hours);
  parts.push(String(mins).padStart(hours ? 2 : 1, '0'));
  parts.push(String(secs).padStart(2, '0'));
  return parts.join(':');
}

// 영상 목록 렌더링
function renderVideos() {
  const kw = searchInput.value.trim().toLowerCase();
  const filtered = videos.filter(v => {
    const titleLower = v.title.toLowerCase();
    const matchTitle = titleLower.includes(kw);
    const matchGenre = selectedGenre === "all" || v.genre === selectedGenre;
    return matchTitle && matchGenre;
  });

  videoList.innerHTML = "";
  if (filtered.length === 0) {
    noResults.style.display = "block";
    return;
  } else {
    noResults.style.display = "none";
  }

    filtered.forEach(v => {
    const info = videoInfo[v.videoId] || {};
    const view = info.viewCount ? Number(info.viewCount).toLocaleString() : '로딩 중...';
    const comments = info.commentCount ? Number(info.commentCount).toLocaleString() : '로딩 중...';
    const published = info.publishedAt ? new Date(info.publishedAt).toLocaleDateString() : '';
    const dur = info.duration ? formatDuration(info.duration) : '';
    const def = info.definition || '';

    const cleanedTags = cleanTags(info.tags);
    const tagStr = cleanedTags.length ? cleanedTags.join(', ') : '없음';

    const card = document.createElement("div");
    card.className = "video-card";
    card.innerHTML = `
        <strong>${v.title} (${v.genre})</strong>
        <iframe src="https://www.youtube.com/embed/${v.videoId}" allowfullscreen></iframe>
        <ul class="info-list">
        <li>👁️ 조회수: ${view}</li>
        <li>💬 댓글 수: ${comments}</li>
        <li>🗓 업로드일: ${published}</li>
        <li>🏷 태그: <span class="tags">${tagStr}</span></li>
        <li>⏱ 길이: ${dur}</li>
        <li>📺 해상도: ${def}</li>
        </ul>
    `;
    videoList.appendChild(card);
    });
}

searchInput.addEventListener("input", renderVideos);
genreButtons.forEach(btn => btn.addEventListener("click", () => {
  genreButtons.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  selectedGenre = btn.dataset.genre;
  renderVideos();
}));

// 초기 데이터 호출
fetchVideoData();

const TAG_BLACKLIST = [
  'official', 'mv', 'music', 'video', 'audio',
  'kpop', 'lyrics', 'hd', 'live', 'performance',
  'track', 'full', 'song', 'album'
];

function cleanTags(tags) {
  if (!Array.isArray(tags)) return [];
  return tags
    .filter(tag => 
      !TAG_BLACKLIST.includes(tag.toLowerCase()) &&
      tag.length >= 2 && tag.length <= 30
    )
    .slice(0, 5); // 최대 5개만
}
