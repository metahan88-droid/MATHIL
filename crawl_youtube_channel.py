#!/usr/bin/env python3
"""
YouTube Channel Video Crawler
==============================
Crawls all video links from a YouTube channel using yt-dlp.

Usage:
    pip install yt-dlp
    python crawl_youtube_channel.py https://youtube.com/@editorp89

Output:
    - Prints all video links to stdout
    - Saves results to a JSON file (channel_videos.json)
    - Saves a simple text list (channel_videos.txt)
"""

import json
import subprocess
import sys
from datetime import datetime


def crawl_channel(channel_url: str) -> list[dict]:
    """Crawl all videos from a YouTube channel using yt-dlp."""
    print(f"Crawling channel: {channel_url}")
    print("This may take a moment...\n")

    try:
        result = subprocess.run(
            [
                "yt-dlp",
                "--flat-playlist",
                "--print", "%(id)s\t%(title)s\t%(upload_date)s\t%(duration)s\t%(view_count)s",
                "--no-warnings",
                channel_url,
            ],
            capture_output=True,
            text=True,
            timeout=300,
        )
    except FileNotFoundError:
        print("Error: yt-dlp is not installed. Install it with: pip install yt-dlp")
        sys.exit(1)
    except subprocess.TimeoutExpired:
        print("Error: Crawling timed out after 5 minutes.")
        sys.exit(1)

    if result.returncode != 0:
        print(f"Error running yt-dlp:\n{result.stderr}")
        sys.exit(1)

    videos = []
    for line in result.stdout.strip().split("\n"):
        if not line.strip():
            continue
        parts = line.split("\t")
        video_id = parts[0] if len(parts) > 0 else "unknown"
        title = parts[1] if len(parts) > 1 else "Unknown Title"
        upload_date = parts[2] if len(parts) > 2 else "NA"
        duration = parts[3] if len(parts) > 3 else "NA"
        view_count = parts[4] if len(parts) > 4 else "NA"

        videos.append({
            "id": video_id,
            "title": title,
            "url": f"https://www.youtube.com/watch?v={video_id}",
            "upload_date": upload_date,
            "duration": duration,
            "view_count": view_count,
        })

    return videos


def main():
    channel_url = sys.argv[1] if len(sys.argv) > 1 else "https://www.youtube.com/@editorp89/videos"

    # Ensure URL ends with /videos for full listing
    if "/videos" not in channel_url:
        channel_url = channel_url.rstrip("/") + "/videos"

    videos = crawl_channel(channel_url)

    if not videos:
        print("No videos found.")
        sys.exit(0)

    print(f"Found {len(videos)} videos:\n")
    print("=" * 80)

    for i, video in enumerate(videos, 1):
        print(f"{i:3d}. {video['title']}")
        print(f"     URL: {video['url']}")
        if video["upload_date"] != "NA":
            print(f"     Date: {video['upload_date']}")
        print()

    # Save as JSON
    output = {
        "channel_url": channel_url,
        "crawled_at": datetime.now().isoformat(),
        "total_videos": len(videos),
        "videos": videos,
    }
    json_path = "channel_videos.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)
    print(f"Saved detailed results to {json_path}")

    # Save as plain text list
    txt_path = "channel_videos.txt"
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write(f"# Videos from {channel_url}\n")
        f.write(f"# Crawled at: {datetime.now().isoformat()}\n")
        f.write(f"# Total: {len(videos)} videos\n\n")
        for i, video in enumerate(videos, 1):
            f.write(f"{i}. {video['title']}\n")
            f.write(f"   {video['url']}\n\n")
    print(f"Saved link list to {txt_path}")


if __name__ == "__main__":
    main()
