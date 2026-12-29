"""Prueba de lectura del sitio publicado. No escribe datos."""
import os
import sys
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


@contextmanager
def local_site():
    root = Path(__file__).resolve().parents[1]
    handler = partial(QuietHandler, directory=root)
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{server.server_port}/"
    finally:
        server.shutdown()
        server.server_close()
        thread.join()


def check_site(base):
    chrome = Path("C:/Program Files/Google/Chrome/Application/chrome.exe")
    executable = os.environ.get("CHROME_PATH") or (str(chrome) if chrome.exists() else None)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=executable)
        try:
            for path, width in [("", 1280), ("es/", 390)]:
                page = browser.new_page(viewport={"width": width, "height": 850})
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                response = page.goto(base + path, wait_until="networkidle")
                assert response and response.ok, f"Página no disponible: {path}"
                game_link = page.locator('a[href="https://asosab.github.io/Ring-Racer/"]')
                assert game_link.count() == 1
                assert game_link.inner_text().strip().startswith("Jugar Ring Racer")
                tripo_link = page.locator('a[href="https://www.tripo3d.ai/"]')
                assert tripo_link.count() == 1
                assert tripo_link.inner_text().strip().startswith("tripo3d.ai")
                assert "Todas las imágenes 3D de los juegos del evento" in tripo_link.locator("xpath=..").inner_text()
                assert page.get_by_text("juego navideño en 3D", exact=False).count() >= 2
                assert page.get_by_text("3.000 créditos por participante", exact=False).count() >= 2
                assert page.locator(".album-card").count() >= 14
                for image in page.locator(".album-card img").all():
                    image.scroll_into_view_if_needed()
                    image.evaluate("(img) => img.decode()")
                    assert image.evaluate("(img) => img.naturalWidth > 0")
                page.locator('[data-filter="juego"]').click()
                assert page.locator(".album-card").count() >= 10
                page.locator(".album-card").first.click()
                assert page.locator("#photo-dialog").is_visible()
                page.locator("#close-photo").click()
                page.locator('[data-filter="evento"]').click()
                assert page.locator(".album-card").count() >= 4
                page.locator(".album-card").first.click()
                title = page.locator("#photo-title").inner_text()
                page.locator("#next-photo").click()
                assert page.locator("#photo-title").inner_text() != title
                page.keyboard.press("Escape")
                assert not page.locator("#photo-dialog").is_visible()
                page.locator('[data-filter="todas"]').click()
                assert page.locator(".log-row").count() >= 11
                assert page.locator(".entry-time time").count() >= 8
                page.locator(".open-entry").first.click()
                assert page.locator("#entry-dialog").is_visible()
                page.locator("#close-entry").click()
                assert not page.locator("#agenda").evaluate("(el) => el.open")
                page.locator("#agenda summary").click()
                assert page.locator("#agenda").evaluate("(el) => el.open")
                assert not errors, errors
                print(f"OK {base + path} ({width}px)")
                page.close()
        finally:
            browser.close()


def main():
    target = sys.argv[1] if len(sys.argv) > 1 else "https://asosab.github.io/Codex-Hackathon/"
    if target == "--local":
        with local_site() as base:
            check_site(base)
    else:
        check_site(target.rstrip("/") + "/")


if __name__ == "__main__":
    main()
