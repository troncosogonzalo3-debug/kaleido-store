"""
Descarga anónima y prudente de assets públicos de Instagram para KALEIDO (@k_leidoo)
y metadatos/descripciones de perfiles de competencia en Chile.

Regla de seguridad:
- Funciona SIN iniciar sesión para evitar bloqueos de cuenta.
- Si Instagram devuelve HTTP 401 o 429 (rate-limit / login required),
  detiene la descarga inmediatamente sin entrar en bucles de reintentos.
"""

import json
import os
import sys
import time
from pathlib import Path
import instaloader
from instaloader.exceptions import (
    ConnectionException,
    LoginRequiredException,
    ProfileNotExistsException,
    QueryReturnedBadRequestException,
    TooManyRequestsException,
)

BASE_DIR = Path(__file__).resolve().parent.parent
KALEIDO_DIR = BASE_DIR / "raw_data" / "k_leidoo"
COMPETITORS_DIR = BASE_DIR / "raw_data" / "competitors"

COMPETITORS = [
    "emotional.cl",
    "conejitovende",
    "chimi.cl",
    "moon.sabbath",
    "nea.makiaaavela",
]


def is_rate_limit_or_auth_error(exc: Exception) -> bool:
    msg = str(exc).lower()
    return (
        isinstance(exc, (TooManyRequestsException, LoginRequiredException))
        or "401" in msg
        or "429" in msg
        or "please wait a few minutes" in msg
        or "login" in msg
    )


def create_loader(download_pictures: bool = True) -> instaloader.Instaloader:
    return instaloader.Instaloader(
        download_pictures=download_pictures,
        download_videos=False,
        download_video_thumbnails=False,
        download_geotags=False,
        download_comments=False,
        save_metadata=False,
        compress_json=False,
        post_metadata_txt_pattern="{caption}",
        max_connection_attempts=1,  # Nunca entrar en bucles de reintentos
        quiet=False,
    )


def fetch_kaleido(max_posts: int = 8) -> dict:
    KALEIDO_DIR.mkdir(parents=True, exist_ok=True)
    summary = {"profile": "k_leidoo", "posts_downloaded": 0, "profile_pic": False, "stopped_reason": None}
    L = create_loader(download_pictures=True)
    L.dirname_pattern = str(KALEIDO_DIR)

    try:
        print("[KALEIDO] Obteniendo perfil público @k_leidoo...")
        profile = instaloader.Profile.from_username(L.context, "k_leidoo")

        # Guardar metadata básica del perfil
        profile_info = {
            "username": profile.username,
            "full_name": profile.full_name,
            "biography": profile.biography,
            "followers": profile.followers,
            "mediacount": profile.mediacount,
        }
        (KALEIDO_DIR / "profile_info.json").write_text(
            json.dumps(profile_info, ensure_ascii=False, indent=2), encoding="utf-8"
        )

        # Foto de perfil
        try:
            L.download_profilepic(profile)
            summary["profile_pic"] = True
        except Exception as exc:
            print(f"[KALEIDO] No se pudo bajar foto de perfil: {exc}")
            if is_rate_limit_or_auth_error(exc):
                summary["stopped_reason"] = f"Rate-limit/Auth error: {exc}"
                return summary

        time.sleep(2.5)

        count = 0
        for post in profile.get_posts():
            if count >= max_posts:
                break
            if post.is_video:
                print(f"[KALEIDO] Saltando video {post.shortcode}")
                continue
            print(f"[KALEIDO] Descargando publicación {count + 1}/{max_posts}: {post.shortcode}")
            L.download_post(post, target=str(KALEIDO_DIR))
            count += 1
            summary["posts_downloaded"] = count
            time.sleep(3.0)

    except (
        ConnectionException,
        TooManyRequestsException,
        LoginRequiredException,
        QueryReturnedBadRequestException,
        ProfileNotExistsException,
    ) as exc:
        print(f"[KALEIDO] Deteniendo descarga por respuesta de Instagram: {exc}")
        summary["stopped_reason"] = str(exc)
    except Exception as exc:
        print(f"[KALEIDO] Error inesperado: {exc}")
        summary["stopped_reason"] = str(exc)

    return summary


def fetch_competitors(max_posts: int = 3) -> list:
    COMPETITORS_DIR.mkdir(parents=True, exist_ok=True)
    results = []
    L = create_loader(download_pictures=False)

    for username in COMPETITORS:
        item = {"profile": username, "posts_saved": 0, "stopped_reason": None}
        out_dir = COMPETITORS_DIR / username
        out_dir.mkdir(parents=True, exist_ok=True)
        try:
            print(f"[COMPETENCIA] Leyendo descripciones de @{username}...")
            profile = instaloader.Profile.from_username(L.context, username)
            posts_data = []
            for idx, post in enumerate(profile.get_posts()):
                if idx >= max_posts:
                    break
                posts_data.append(
                    {
                        "shortcode": post.shortcode,
                        "date_utc": post.date_utc.isoformat(),
                        "caption": post.caption or "",
                        "likes": post.likes,
                    }
                )
                (out_dir / f"{idx + 1}_{post.shortcode}.txt").write_text(
                    post.caption or "", encoding="utf-8"
                )
                item["posts_saved"] += 1
                time.sleep(2.0)

            (out_dir / "metadata.json").write_text(
                json.dumps(
                    {
                        "username": profile.username,
                        "biography": profile.biography,
                        "posts": posts_data,
                    },
                    ensure_ascii=False,
                    indent=2,
                ),
                encoding="utf-8",
            )
            time.sleep(3.0)
        except Exception as exc:
            print(f"[COMPETENCIA] Deteniendo en @{username}: {exc}")
            item["stopped_reason"] = str(exc)
            results.append(item)
            if is_rate_limit_or_auth_error(exc):
                print("[SEGURIDAD] HTTP 401/429 detectado. Deteniendo todas las descargas sin reintentar.")
                break
            continue
        results.append(item)

    return results


def main():
    print("=== KALEIDO Instagram Asset Fetcher (Modo Anónimo Seguro) ===")
    kaleido_summary = fetch_kaleido(max_posts=8)
    competitors_summary = []

    if kaleido_summary["stopped_reason"] and (
        "401" in kaleido_summary["stopped_reason"]
        or "429" in kaleido_summary["stopped_reason"]
        or "login" in kaleido_summary["stopped_reason"].lower()
        or "wait" in kaleido_summary["stopped_reason"].lower()
    ):
        print("[SEGURIDAD] Instagram bloqueó el acceso anónimo (401/429). Saltando perfiles de competencia.")
    else:
        competitors_summary = fetch_competitors(max_posts=3)

    report = {
        "kaleido": kaleido_summary,
        "competitors": competitors_summary,
    }
    report_path = BASE_DIR / "raw_data" / "fetch_report.json"
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print("\n=== RESUMEN ===")
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
