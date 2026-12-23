"""
Descarga incremental segura de más publicaciones públicas de @k_leidoo
(sin iniciar sesión, con pausas prudentes y corte inmediato ante 401/429).
"""

import json
import time
from pathlib import Path
import instaloader
from instaloader.exceptions import (
    ConnectionException,
    LoginRequiredException,
    QueryReturnedBadRequestException,
    TooManyRequestsException,
)

BASE_DIR = Path(__file__).resolve().parent.parent
KALEIDO_DIR = BASE_DIR / "raw_data" / "k_leidoo"
KALEIDO_DIR.mkdir(parents=True, exist_ok=True)


def main(max_posts: int = 24):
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

    downloaded = 0
    skipped = 0
    stopped_reason = None

    try:
        print(f"[KALEIDO] Buscando hasta {max_posts} publicaciones recientes de @k_leidoo...")
        profile = instaloader.Profile.from_username(L.context, "k_leidoo")

        seen = 0
        for post in profile.get_posts():
            if seen >= max_posts:
                break
            if post.is_video:
                print(f"[KALEIDO] Saltando video {post.shortcode}")
                continue
            seen += 1
            date_prefix = post.date_utc.strftime("%Y-%m-%d_%H-%M-%S_UTC")
            txt_file = KALEIDO_DIR / f"{date_prefix}.txt"
            if txt_file.exists():
                skipped += 1
                print(f"[KALEIDO] Ya existe ({seen}/{max_posts}): {date_prefix}")
                continue

            print(f"[KALEIDO] Descargando ({seen}/{max_posts}): {post.shortcode} ({date_prefix})")
            L.download_post(post, target=str(KALEIDO_DIR))
            downloaded += 1
            time.sleep(2.5)

    except (
        TooManyRequestsException,
        LoginRequiredException,
        ConnectionException,
        QueryReturnedBadRequestException,
    ) as exc:
        stopped_reason = str(exc)
        print(f"[SEGURIDAD] Deteniendo descarga sin reintentar: {exc}")
    except Exception as exc:
        stopped_reason = str(exc)
        print(f"[SEGURIDAD] Error inesperado, deteniendo: {exc}")

    summary = {
        "new_posts_downloaded": downloaded,
        "already_existing_skipped": skipped,
        "stopped_reason": stopped_reason,
    }
    print("\n=== RESUMEN INCREMENTAL ===")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main(max_posts=24)
