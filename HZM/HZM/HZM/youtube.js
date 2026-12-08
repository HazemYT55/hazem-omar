// ضع مفتاح الـ API بتاعك هنا بين العلامتين
const API_KEY = "YOUR_YOUTUBE_API_KEY_HERE"; 
// ضع ID قناة حازم هنا
const CHANNEL_ID = "UCxxxxxxxxxxxxxxxxxxxxxx"; 

async function fetchLatestVideos() {
    const container = document.getElementById('video-container');
    // بنجيب 3 فيديوهات (تقدر تزود الرقم ده)
    const url = `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=3`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        // نشيل اللودر
        container.innerHTML = '';

        if (data.items && data.items.length > 0) {
            data.items.forEach(item => {
                // لو العنصر فيديو مش بلاي ليست
                if (item.id.kind === "youtube#video") {
                    const videoId = item.id.videoId;
                    const title = item.snippet.title;
                    const thumbnail = item.snippet.thumbnails.high.url;
                    const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

                    // نعمل كارت الفيديو ونضيفه
                    const videoCard = document.createElement('a');
                    videoCard.href = videoUrl;
                    videoCard.target = "_blank";
                    videoCard.className = "video-card";
                    videoCard.innerHTML = `
                        <img src="${thumbnail}" alt="${title}" class="video-thumb">
                        <div class="video-title">${title}</div>
                    `;
                    container.appendChild(videoCard);
                }
            });
        } else {
            container.innerHTML = '<p style="color: #fff; text-align: center; width: 100%;">مفيش فيديوهات متاحة حالياً.</p>';
        }
    } catch (error) {
        console.error("Error fetching YouTube data:", error);
        container.innerHTML = '<p style="color: #ff4d4d; text-align: center; width: 100%;">حصل خطأ في تحميل الفيديوهات.</p>';
    }
}

// نشغل الدالة أول ما الصفحة تحمل
document.addEventListener("DOMContentLoaded", fetchLatestVideos);
