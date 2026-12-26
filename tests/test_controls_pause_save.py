"""Test controls (tap-to-route, WASD, Space, 1-4), Pause visibility (opacity 1 & no softlock), and Save/Load."""
import os
from playwright.sync_api import sync_playwright

URL = "file://" + os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "index.html"))
res = []
def ok(n, c, x=""): res.append(("PASS" if c else "FAIL", n, x))

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 800})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(URL)
    pg.evaluate("localStorage.clear();CAR=defCareer();CAR.tutSeen=true;saveCareer();renderUI()")
    E = pg.evaluate

    # Start shift
    E("startShift(0)")
    pg.wait_for_timeout(150)

    # Quick-accept order via keyboard '1'
    pg.keyboard.press("1")
    ok("key '1' accepts first incoming order", E("APP.shift.bag.length===1"))

    # Keyboard WASD steering moves rider smoothly
    x0 = E("APP.shift.rider.x")
    pg.keyboard.press("d")
    pg.wait_for_timeout(450)
    ok("WASD steering moves rider on 2D map", E("APP.shift.rider.x") > x0 + 0.3, f"{x0}->{E('APP.shift.rider.x')}")

    # Space activates boost
    pg.keyboard.press("Space")
    ok("Space triggers boost", E("APP.shift.rider.boostLeft > 1.5"))

    # Pause button click -> modal visually opaque (opacity === 1), time & rider frozen, overlay covers #snd-btn
    pg.click("#pause-btn")
    pg.wait_for_timeout(300)
    pinfo = E("""() => {
        const m = document.querySelector('.modal');
        const snd = document.getElementById('snd-btn');
        const rs = snd.getBoundingClientRect();
        const topAtSnd = document.elementFromPoint(rs.left + rs.width/2, rs.top + rs.height/2);
        return {
            type: APP.modal && APP.modal.type,
            opacity: m ? parseFloat(getComputedStyle(m).opacity) : 0,
            paused: GT.paused,
            pbHidden: document.getElementById('pause-btn').hidden,
            sndCovered: topAtSnd && !snd.contains(topAtSnd) && topAtSnd !== snd
        };
    }""")
    ok("pause modal opens visually opaque (opacity 1) and covers #snd-btn",
       pinfo["type"] == "pause" and pinfo["opacity"] >= 0.99 and pinfo["paused"] and pinfo["pbHidden"] and pinfo["sndCovered"],
       str(pinfo))

    t0 = E("APP.shift.timeLeft"); rx0 = E("APP.shift.rider.x")
    pg.wait_for_timeout(800)
    ok("shift clock & rider completely frozen while paused",
       E("APP.shift.timeLeft") == t0 and E("APP.shift.rider.x") == rx0)

    # Open Settings from Pause -> verify opaque & calling openSettings() again cannot softlock
    pg.click("text=Âm thanh & Ngôn ngữ")
    pg.wait_for_timeout(250)
    ok("settings from pause is opaque", E("APP.modal.type==='settings' && parseFloat(getComputedStyle(document.querySelector('.modal')).opacity)>=0.99"))
    E("openSettings()")
    pg.click("text=Đóng")
    ok("closing settings returns cleanly to pause (no softlock)", E("APP.modal && APP.modal.type==='pause'"))

    # Tutorial from Pause -> opaque & Esc returns to Pause
    pg.click("text=Hướng dẫn lái xe")
    pg.wait_for_timeout(250)
    ok("tutorial from pause is opaque", E("APP.modal.type==='tut' && parseFloat(getComputedStyle(document.querySelector('.modal')).opacity)>=0.99"))
    pg.keyboard.press("Escape")
    ok("Esc closes tutorial back to pause", E("APP.modal && APP.modal.type==='pause'"))

    # Resume -> clock & movement resume
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(500)
    ok("resume unfreezes shift clock", E("APP.modal===null && !GT.paused && APP.shift.timeLeft < " + str(t0)))

    # Profile live name & helmet save/load persistence
    E("leaveShiftToHub('garage')")
    pg.fill("#drv-name-in", "HoangLong")
    ok("driver name updates live in hub header", pg.inner_text(".drv-preview-name").strip() == "HoangLong")
    E("setHelmetColor(2); CAR.cash = 7777000; CAR.upg.bag = 2; saveCareer()")
    pg.reload()
    ok("career state persists across reload",
       E("CAR.profile.name==='HoangLong' && CAR.profile.helmet===HELMETS[2] && CAR.cash===7777000 && CAR.upg.bag===2"))

    # Corrupt save recovery
    E("localStorage.setItem('btd_city_v1', '{broken json!!!')")
    pg.reload()
    ok("corrupt localStorage recovers cleanly with default career", E("CAR.cash===300000 && CAR.districts[0].unlocked===true"))

    ok("no page errors", not errs, str(errs))
    b.close()

for r in res: print(*r)
print(sum(r[0] == "PASS" for r in res), "/", len(res))
assert all(r[0] == "PASS" for r in res)
