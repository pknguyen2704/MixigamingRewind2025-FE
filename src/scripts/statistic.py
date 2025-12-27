import json
import re
from datetime import datetime

INPUT_FILE = "youtubeData.js"
OUTPUT_FILE = "stats.js"

def parse_iso8601_duration(duration_str):
    hours = minutes = seconds = 0
    match = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", duration_str)
    if match:
        hours = int(match.group(1) or 0)
        minutes = int(match.group(2) or 0)
        seconds = int(match.group(3) or 0)
    return hours * 3600 + minutes * 60 + seconds

def parse_rfc3339(ts):
    return datetime.strptime(ts, "%Y-%m-%dT%H:%M:%SZ")

def normalize_game_name(raw):
    name = raw.strip()
    name = re.sub(r"-?\s*END$", "", name, flags=re.IGNORECASE)
    name = re.sub(r"#\s*\d+.*$", "", name).strip()
    name = name.replace("'25", " 2025")
    name = re.sub(r"\s+", " ", name).strip()
    return name.title()

def main():
    with open(INPUT_FILE, "r", encoding="utf-8") as f:
        content = f.read()

    content = re.sub(r"export\s+const\s+\w+\s*=\s*", "", content).strip()
    if content.endswith(";"):
        content = content[:-1]

    data = json.loads(content)

    channel = data.get("channel", {})
    videos = data.get("videos", [])

    # --- Tổng quan channel ---
    channel_info = {
        "subscribers": int(channel.get("subscribers", "0")),
        "totalViews": int(channel.get("totalViews", "0")),
        "totalVideos": int(channel.get("totalVideos", "0"))
    }

    # --- Thống kê video 2025 ---
    total_videos_2025 = 0
    total_views_2025 = 0
    total_likes_2025 = 0
    total_comments_2025 = 0

    type_count_2025 = {"short": 0, "upload": 0, "livestream": 0}

    upload_videos = []
    livestream_videos = []
    short_videos = []

    game_count = {}

    for v in videos:
        pub = parse_rfc3339(v["publishedAt"])
        if pub.year != 2025:
            continue

        total_videos_2025 += 1
        stats = v.get("statistics", {})
        views = int(stats.get("viewCount", 0))
        likes = int(stats.get("likeCount", 0))
        comments = int(stats.get("commentCount", 0))

        total_views_2025 += views
        total_likes_2025 += likes
        total_comments_2025 += comments

        # xác định loại video
        title_low = v["title"].lower()
        if "#short" in title_low:
            type_count_2025["short"] += 1
            short_videos.append({
                "title": v["title"],
                "views": views,
                "likes": likes,
                "duration": parse_iso8601_duration(v.get("duration", "PT0S")),
                "url": f"https://youtu.be/{v['videoId']}"
            })
        elif v.get("liveStreamingDetails"):
            type_count_2025["livestream"] += 1
            start = v["liveStreamingDetails"].get("actualStartTime")
            end = v["liveStreamingDetails"].get("actualEndTime")
            duration = 0
            if start and end:
                duration = int((parse_rfc3339(end) - parse_rfc3339(start)).total_seconds())
            livestream_videos.append({
                "title": v["title"],
                "views": views,
                "likes": likes,
                "duration": duration,
                "url": f"https://youtu.be/{v['videoId']}"
            })
        else:
            type_count_2025["upload"] += 1
            upload_videos.append({
                "title": v["title"],
                "views": views,
                "likes": likes,
                "duration": parse_iso8601_duration(v.get("duration", "PT0S")),
                "url": f"https://youtu.be/{v['videoId']}"
            })

        # game từ title
        game_match = re.match(r"\((.*?)\)", v["title"])
        if game_match:
            raw_game = game_match.group(1).strip()
            if "restream" not in raw_game.lower():
                game = normalize_game_name(raw_game)
                game_count[game] = game_count.get(game, 0) + 1

    avg_views_2025 = total_views_2025 / total_videos_2025 if total_videos_2025 else 0
    avg_likes_2025 = total_likes_2025 / total_videos_2025 if total_videos_2025 else 0
    avg_comments_2025 = total_comments_2025 / total_videos_2025 if total_videos_2025 else 0

    def get_max_video(video_list, key_field):
        if not video_list:
            return None
        return max(video_list, key=lambda x: x[key_field])

    most_played_game = None
    if game_count:
        most_played_game = [max(game_count, key=game_count.get), max(game_count.values())]

    stats_2025 = {
        "total_videos": total_videos_2025,
        "type_count": type_count_2025,
        "total_views": total_views_2025,
        "total_likes": total_likes_2025,
        "total_comments": total_comments_2025,
        "avg_views": avg_views_2025,
        "avg_likes": avg_likes_2025,
        "avg_comments": avg_comments_2025,
        "upload_videos": {
            "total": len(upload_videos),
            "most_viewed": get_max_video(upload_videos, "views"),
            "most_liked": get_max_video(upload_videos, "likes"),
            "longest": get_max_video(upload_videos, "duration")
        },
        "livestream_videos": {
            "total": len(livestream_videos),
            "longest_stream": get_max_video(livestream_videos, "duration")
        },
        "short_videos": {
            "total": len(short_videos),
            "most_viewed": get_max_video(short_videos, "views")
        },
        "game_statistics": {
            "games": game_count,
            "total_unique_games": len(game_count),
            "most_played_game": most_played_game
        }
    }

    result = {
        "channel_info": channel_info,
        "stats_2025": stats_2025
    }

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write("export const youtubeStats = ")
        json.dump(result, f, ensure_ascii=False, indent=2)
        f.write(";")

    print(f"Saved statistics to {OUTPUT_FILE}")

if __name__ == "__main__":
    main()
