"""Test VI/EN zero leaks, audio controls, offline PWA service worker, and responsive fit across 5 viewports."""
import os, re, threading, http.server
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
URL = "file://" + os.path.join(ROOT, "index.html")
VI = re.compile(r"[ạảãàáâấầẩẫậăắằẳẵặẹẻẽèéêếềểễệỉĩìíịọỏõòóôốồổỗộơớờởỡợụủũùúưứừửữựỳỷỹýỵđĐ]", re.I)
res = []
def ok(n, c, x=""): res.append(("PASS" if c else "FAIL", n, x))

with sync_playwright() as p:
    b = p.chromium.launch()

    # 1. English mode: zero Vietnamese leaks across every screen and modal
    pg = b.new_page(viewport={"width": 1280, "height": 800})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(URL)
    pg.evaluate("localStorage.clear(); localStorage.setItem('btd_lang','en')")
    pg.reload()
    leaks = []
    def scan(tag):
        txt = pg.evaluate("document.body.innerText")
        for line in txt.splitlines():
            clean = line.replace("VI", "").replace("EN", "")
            if VI.search(clean):
                leaks.append((tag, line.strip()))
    scan("start")
    pg.evaluate("openHub('districts')"); scan("hub-districts")
    pg.evaluate("openHub('garage')"); scan("hub-garage")
    pg.evaluate("CAR.tutSeen=true; startShift(0)"); pg.wait_for_timeout(150); scan("play")
    pg.evaluate("pauseGame()"); scan("pause")
    pg.evaluate("openSettings()"); scan("settings")
    pg.evaluate("APP.modal={type:'tut',i:0,from:'pause'};renderUI()"); scan("tut-0")
    pg.evaluate("APP.modal={type:'tut',i:3,from:'pause'};renderUI()"); scan("tut-3")
    pg.evaluate("finishShift()"); scan("summary")
    ok("English mode has 0 Vietnamese leaks across all screens/modals", len(leaks) == 0, str(leaks[:5]))

    # 2. Audio controls & SFX
    pg.evaluate("localStorage.setItem('btd_lang','vi')"); pg.reload()
    pg.click("#snd-btn")
    ok("sound settings opens cleanly", pg.locator("#vol-slider").count() == 1)
    pg.evaluate("['pickup','deliver','combo','boost','fuel','tea','fine','rain','buy','win','bad','tick'].forEach(k=>sfx(k))")
    ok("all 12 Web Audio SFX play without error", not errs)
    pg.click("text=Đóng")

    # 3. Responsive check across 5 viewports (0 horizontal overflow, start fits desktop & mobile, no button overlap in play)
    for w, h in [(320, 568), (375, 812), (820, 1180), (1280, 800), (1440, 900)]:
        pg.set_viewport_size({"width": w, "height": h})
        pg.evaluate("goTitle()")
        pg.wait_for_timeout(120)
        st_fit = pg.evaluate("document.documentElement.scrollWidth <= innerWidth + 1 && document.documentElement.scrollHeight <= innerHeight + 2")
        ok(f"start screen fits cleanly at {w}x{h} (0 scroll)", st_fit,
           str(pg.evaluate("[document.documentElement.scrollWidth, innerWidth, document.documentElement.scrollHeight, innerHeight]")))

        pg.evaluate("openHub('garage')")
        pg.wait_for_timeout(100)
        ok(f"hub/garage has 0 horizontal overflow at {w}x{h}", pg.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"))

        pg.evaluate("CAR.tutSeen=true; startShift(0)")
        pg.wait_for_timeout(150)
        play_chk = pg.evaluate("""() => {
            const noX = document.documentElement.scrollWidth <= innerWidth + 1;
            const pb = document.getElementById('pause-btn').getBoundingClientRect();
            const sb = document.getElementById('snd-btn').getBoundingClientRect();
            const bb = document.getElementById('boost-btn').getBoundingClientRect();
            const ov = (a, b) => !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
            return {noX, pbBoostOv: ov(pb, bb), sbBoostOv: ov(sb, bb), pbSbOv: ov(pb, sb)};
        }""")
        ok(f"live 2D play has 0 overflow & 0 button overlap at {w}x{h}",
           play_chk["noX"] and not play_chk["pbBoostOv"] and not play_chk["sbBoostOv"] and not play_chk["pbSbOv"],
           str(play_chk))
    pg.close()

    # 4. Offline PWA & Local Fonts Check via local HTTP server
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw): super().__init__(*a, directory=ROOT, **kw)
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler)
    port = srv.server_address[1]
    th = threading.Thread(target=srv.serve_forever, daemon=True); th.start()

    ctx = b.new_context()
    pg2 = ctx.new_page()
    fails = []
    pg2.on("requestfailed", lambda r: fails.append(r.url))
    pg2.on("pageerror", lambda e: errs.append(str(e)))
    pg2.goto(f"http://127.0.0.1:{port}/index.html")
    pg2.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.ready")
    pg2.wait_for_timeout(600)
    pg2.reload()
    pg2.wait_for_timeout(400)
    fonts_ok = pg2.evaluate("document.fonts.check('16px Nunito', 'Shipper Phố 2D') && document.fonts.check('800 20px Nunito', 'Quận')")
    sw_ctrl = pg2.evaluate("!!navigator.serviceWorker.controller")
    ok("local Vietnamese Nunito fonts loaded", fonts_ok)
    ok("service worker controls page", sw_ctrl)
    srv.shutdown()
    pg2.reload()
    pg2.wait_for_timeout(400)
    ok("page loads cleanly offline after server stopped", "Shipper Phố 2D" in pg2.inner_text("body") and len(fails) == 0, str(fails))
    ok("no page errors", not errs, str(errs))
    ctx.close()
    b.close()

for r in res: print(*r)
print(sum(r[0] == "PASS" for r in res), "/", len(res))
assert all(r[0] == "PASS" for r in res)
