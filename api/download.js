// Serverless function，負責爬影片並下載
// 用 axios 抓 HTML，再用 cheerio 找 .mp4 連結。
import axios from "axios";
import * as cheerio from "cheerio";

export default async function handler(req, res) {
  const { url } = req.query;

  if (!url) {
    return res.status(400).send("❌ 請輸入影片網址");
  }

  try {
    const { data } = await axios.get(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });

    const $ = cheerio.load(data);
    let videoUrl;

    $("video, source").each((i, el) => {
      const src = $(el).attr("src");
      if (src && src.includes(".mp4")) {
        videoUrl = src.startsWith("http") ? src : new URL(src, url).href;
      }
    });

    if (!videoUrl) {
      return res
        .status(404)
        .json({ error: "⚠️ 沒有找到 mp4 影片，可能是 m3u8 格式" });
    }

    // 直接代理影片檔案回傳
    const response = await axios.get(videoUrl, { responseType: "arraybuffer" });
    res.setHeader("Content-Type", "video/mp4");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=shopee-video.mp4"
    );
    res.send(response.data);
  } catch (err) {
    res.status(500).json({ error: "抓取錯誤: " + err.message });
  }
}
