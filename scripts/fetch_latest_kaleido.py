"""
Descarga solo las 6 publicaciones más recientes de @k_leidoo (sin login)
para detectar las 2 últimas publicaciones disponibles.
"""

import json
import time
from pathlib import Path
import instaloader

BASE_DIR = Path(__file__).resolve().parent.parent
KALEIDO_DIR = BASE_DIR / "raw_data" / "k_leidoo"
KALEIDO_DIR.mkdir(parents=True, exist_ok=True)


def main():
    L = instaloader.Instaloader(
        download_pictures=True,
        download_videos=False,
        download_video_thumbnails=False,
        download_geotags=False,
        download_comments=False,
        save_metadata=False,
        compress_json=False,
        post_metadata_txt_pattern="{caption}",
        max_connection_attempts=1,
        quiet=False,
    )
    L.dirname_pattern = str(KALEIDO_DIR)

    latest = []
    stopped_reason = None
    try:
        profile = instaloader.Profile.from_username(L.context, "k_leidoo")
        count = 0
        for post in profile.get_posts():
            if count >= 6:
                break
            if post.is_video:
                continue
            count += 1
            date_prefix = post.date_utc.strftime("%Y-%m-%d_%H-%M-%S_UTC")
            txt_file = KALEIDO_DIR / f"{date_prefix}.txt"
            existed = txt_file.exists()
            if not existed:
                print(f"[NEW {count}/6] {date_prefix} ({post.shortcode})")
                L.download_post(post, target=str(KALEIDO_DIR))
                time.sleep(2.5)
            else:
                print(f"[EXISTS {count}/6] {date_prefix}")
            latest.append(
                {
                    "date_prefix": date_prefix,
                    "shortcode": post.shortcode,
                    "existed": existed,
                    "caption": post.caption or "",
                }
            )
    except Exception as exc:
        stopped_reason = str(exc)
        print(f"[STOP] {exc}")

    print("\n=== LATEST 6 POSTS ===")
    print(json.dumps({"latest": latest, "stopped_reason": stopped_reason}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
