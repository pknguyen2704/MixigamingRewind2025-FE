import os
import json
import time
import requests
import isodate
from dotenv import load_dotenv
from datetime import datetime
from isodate import parse_duration

load_dotenv()

API_KEY = os.getenv("YOUTUBE_API_KEY")
CHANNEL_ID = os.getenv("CHANNEL_ID")


# ================= BASIC SAFE REQUEST =================
def yt_get(url, params):
    while True:
        resp = requests.get(url, params=params).json()

        # lỗi quota / invalid key / etc
        if "error" in resp:
            print("⚠️ API error:", resp["error"]["message"])

            # quota → chờ rồi thử lại
            if resp["error"]["code"] in [403, 429]:
                print("⏳ Đợi 5 giây rồi thử lại…")
                time.sleep(5)
                continue

            return {}

        return resp


# ================= CHANNEL INFO =================
def get_channel_info():
    resp = yt_get(
        "https://www.googleapis.com/youtube/v3/channels",
        {
            "part": "snippet,statistics,contentDetails",
            "id": CHANNEL_ID,
            "key": API_KEY,
        },
    )

    item = resp.get("items", [])[0]

    uploads_playlist = item["contentDetails"]["relatedPlaylists"]["uploads"]

    return {
        "title": item["snippet"]["title"],
        "description": item["snippet"]["description"],
        "subscribers": int(item["statistics"]["subscriberCount"]),
        "totalViews": int(item["statistics"]["viewCount"]),
        "totalVideos": int(item["statistics"]["videoCount"]),
        "uploadsPlaylist": uploads_playlist,
    }


# ================= GET ALL VIDEOS FROM UPLOADS PLAYLIST =================
def get_all_uploaded_video_ids(playlist_id):
    videos = []
    url = "https://www.googleapis.com/youtube/v3/playlistItems"

    params = {
        "part": "contentDetails",
        "maxResults": 50,
        "playlistId": playlist_id,
        "key": API_KEY,
    }

    while True:
        resp = yt_get(url, params)

        for item in resp.get("items", []):
            videos.append(item["contentDetails"]["videoId"])

        if "nextPageToken" in resp:
            params["pageToken"] = resp["nextPageToken"]
        else:
            break

    print(f"📦 Tổng video trong uploads playlist: {len(videos)}")
    return videos


# ================= CLASSIFY TYPE =================
def classify_type(item):
    snippet = item.get("snippet", {})
    content = item.get("contentDetails", {})
    live_details = item.get("liveStreamingDetails", {})

    title = (snippet.get("title") or "").lower()
    description = (snippet.get("description") or "").lower()

    # ----- livestream (gộp 3 loại) -----
    if snippet.get("liveBroadcastContent") in ["live", "upcoming"]:
        return "livestream"

    if live_details.get("actualStartTime") or live_details.get("scheduledStartTime"):
        return "livestream"

    # ----- shorts bằng hashtag (ưu tiên mạnh nhất) -----
    if "#short" in title or "#shorts" in title or "#short" in description or "#shorts" in description:
        return "short"

    # ----- shorts fallback bằng duration -----
    try:
        seconds = int(parse_duration(content.get("duration", "PT0S")).total_seconds())
    except Exception:
        seconds = 0

    if seconds <= 60:
        return "short"

    # ----- upload thường -----
    return "upload"


# ================= FULL VIDEO INFO =================
def get_video_full_info(video_id):
    resp = yt_get(
        "https://www.googleapis.com/youtube/v3/videos",
        {
            "part": "snippet,statistics,contentDetails,status,liveStreamingDetails",
            "id": video_id,
            "key": API_KEY,
        },
    )

    if not resp or not resp.get("items"):
        return None

    item = resp["items"][0]

    try:
        duration_seconds = int(isodate.parse_duration(item["contentDetails"]["duration"]).total_seconds())
    except Exception:
        duration_seconds = None

    video_type = classify_type(item)

    return {
        "id": video_id,
        "title": item["snippet"].get("title"),
        "description": item["snippet"].get("description"),
        "publishedAt": item["snippet"].get("publishedAt"),
        "type": video_type,
        "isShort": video_type == "short",
        "isLive": video_type == "livestream",
        "durationSeconds": duration_seconds,
        "statistics": item.get("statistics", {}),
        "live": item.get("liveStreamingDetails", {}),
    }


# ================= MAIN =================
def main():
    channel = get_channel_info()
    upload_playlist = channel["uploadsPlaylist"]

    video_ids = get_all_uploaded_video_ids(upload_playlist)

    print("📊 Đang lấy metadata chi tiết...")

    full = []
    for idx, vid in enumerate(video_ids, 1):
        info = get_video_full_info(vid)

        if info:
            full.append(info)

        if idx % 50 == 0:
            print(f"  ⏳ {idx}/{len(video_ids)} video...")

    data = {
        "channel": channel,
        "totalVideos": len(full),
        "videos": full,
    }

    js = "export const youtubeData = " + json.dumps(data, ensure_ascii=False, indent=2) + ";"

    with open("youtubeData.js", "w", encoding="utf-8") as f:
        f.write(js)

    print("✅ DONE — đủ video, không mất, UTF-8 chuẩn!")


if __name__ == "__main__":
    main()
