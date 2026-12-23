import re
import urllib.request
from pathlib import Path

URLS = [
    ("refero-shop", "https://styles.refero.design/style/4fa67bd1-f01d-454a-b522-4a0359ff9815"),
    ("refero-arket", "https://styles.refero.design/style/3c605c8e-daf2-4d46-94d7-2cb705a93b7b"),
    ("refero-everlane", "https://styles.refero.design/style/34b4856c-cc2b-4164-ab90-1b87cf8e0213"),
    ("refero-visionnaire", "https://styles.refero.design/style/0ecfea58-c1f3-4671-806d-5ae0eb779f38"),
    ("refero-ysl", "https://styles.refero.design/style/bb2a2b0b-c84e-48ee-9dd9-7b623f81a422"),
]

SKILLS_ROOT = Path(r"C:\Users\spekt\.gemini\config\skills")
PENDING_FILE = Path(r"c:\Users\spekt\Desktop\k leido\refero-styles-pending.md")


def main():
    pending = []
    for slug, url in URLS:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        try:
            html = urllib.request.urlopen(req, timeout=12).read().decode("utf-8", errors="ignore")
            title_m = re.search(r"<title[^>]*>(.*?)</title>", html, re.S)
            title = title_m.group(1).strip() if title_m else slug
            desc_m = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)["\']', html)
            desc = desc_m.group(1).strip() if desc_m else f"Design system reference from {title}."

            hexes = sorted(set(re.findall(r"#[0-9a-fA-F]{6}\b", html)))
            fonts = sorted(set(re.findall(r"font-family:\s*([^;\"'<>}]+)", html)))

            # Check if Refero embeds full design system markdown/JSON in Next.js RSC payload
            skill_prompt_matches = re.findall(r"(# [A-Za-z0-9 &/\-]+ Design System\\n.*?)(?=\"\s*[,}\]])", html)

            skill_dir = SKILLS_ROOT / slug
            skill_dir.mkdir(parents=True, exist_ok=True)

            if skill_prompt_matches:
                raw_md = max(skill_prompt_matches, key=len)
                body = raw_md.encode("utf-8").decode("unicode_escape", errors="ignore")
                content = (
                    f"---\nname: {slug}\n"
                    f"description: On-demand Refero design system ({title}). Activate ONLY when user explicitly asks for this style.\n"
                    f"---\n\nSource: {url}\n\n{body}\n"
                )
                (skill_dir / "SKILL.md").write_text(content, encoding="utf-8")
                print(f"FULL {slug} ({len(content)} bytes)")
            else:
                palette_line = ", ".join(f"`{h}`" for h in hexes[:18]) if hexes else "N/A"
                fonts_block = "\n".join(f"- `{f.strip()}`" for f in fonts[:10]) if fonts else "- N/A"
                content = (
                    f"---\nname: {slug}\n"
                    f"description: On-demand Refero design system ({title}). Activate ONLY when user explicitly asks for this style.\n"
                    f"---\n\n# {title}\n\nSource: {url}\n\n## Overview\n{desc}\n\n"
                    f"## Palette Tokens (extracted)\n{palette_line}\n\n"
                    f"## Font Families (extracted)\n{fonts_block}\n\n"
                    f"> Note: Refero renders full interactive `SKILL.md` export behind client/auth UI. Paste full export here if desired.\n"
                )
                (skill_dir / "SKILL.md").write_text(content, encoding="utf-8")
                pending.append((slug, title, url))
                print(f"PARTIAL {slug} hexes={len(hexes)} fonts={len(fonts)}")
        except Exception as exc:
            pending.append((slug, slug, url))
            print(f"ERR {slug}: {exc}")

    if pending:
        lines = [
            "# Refero Styles — Full SKILL.md Pending Manual Copy",
            "",
            "On-demand skill stubs with extracted tokens were created in `C:\\Users\\spekt\\.gemini\\config\\skills\\refero-*\\SKILL.md`.",
            "Refero hides the full downloadable `SKILL.md` behind client-side/auth UI; paste the full export into each file if needed:",
            "",
        ]
        for slug, title, url in pending:
            lines.append(f"- **{slug}** (`{title}`): {url}")
        PENDING_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")
        print(f"PENDING_LIST={len(pending)}")


if __name__ == "__main__":
    main()
