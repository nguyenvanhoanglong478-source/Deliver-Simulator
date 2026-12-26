"""Test 2D city shift gameplay: batching, pickup/dropoff, combos, fuel/gas, tea, boost, lights, rain, upgrades & unlocks."""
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

    # Start District 0 shift
    E("startShift(0)")
    ok("shift started on district 0 with 3 opening offers", E("APP.screen==='play' && APP.shift.offers.length===3"))

    # Batch up to maxBagSlots (2 default), block 3rd
    E("acceptOrder(APP.shift.offers[0].id); acceptOrder(APP.shift.offers[0].id)")
    ok("accepted 2 orders into cargo bag", E("APP.shift.bag.length===2"))
    E("acceptOrder(APP.shift.offers[0].id)")
    ok("3rd order refused at default cargo limit (2)", E("APP.shift.bag.length===2"))

    # Auto-pickup at shop, then auto-dropoff at customer with Hot Bonus + Combo x2
    E("""(() => {
        const S = APP.shift;
        S.rain = false;
        const o1 = S.bag[0], o2 = S.bag[1];
        o1.type = 'food'; o1.basePay = 100000;
        o2.type = 'boba'; o2.basePay = 100000;
        // Move to shop 1 -> auto pickup
        S.rider.x = o1.shop.ax; S.rider.y = o1.shop.ay; checkOrderStops(S);
        window._picked1 = o1.status === 'deliver';
        // Move to cust 1 -> hot bonus (+20% => 120K)
        S.rider.x = o1.cust.ax; S.rider.y = o1.cust.ay; checkOrderStops(S);
        window._rev1 = S.rev;
        // Pick & deliver order 2 immediately -> hot (+20%) + combo x2 (+15%) => 138K
        S.rider.x = o2.shop.ax; S.rider.y = o2.shop.ay; checkOrderStops(S);
        S.rider.x = o2.cust.ax; S.rider.y = o2.cust.ay; checkOrderStops(S);
        window._rev2 = S.rev;
        window._combo = S.combo;
    })()""")
    ok("auto-pickup transitions order to deliver", E("_picked1===true"))
    ok("hot food bonus (+20%) paid cleanly", E("_rev1===120000"), str(E("_rev1")))
    ok("batch combo x2 (+15%) stacks cleanly", E("_combo===2 && _rev2===120000+138000"), str(E("[_combo,_rev2]")))

    # Rain surge (+30%)
    E("""(() => {
        const S = APP.shift;
        S.rain = true; S.combo = 0; S.comboTimer = 0;
        spawnOffer(S);
        const o = S.offers[0]; o.type = 'express'; o.basePay = 100000;
        acceptOrder(o.id);
        const bo = S.bag[0];
        S.rider.x = bo.shop.ax; S.rider.y = bo.shop.ay; checkOrderStops(S);
        const before = S.rev;
        S.rider.x = bo.cust.ax; S.rider.y = bo.cust.ay; checkOrderStops(S);
        window._rainPay = S.rev - before;
    })()""")
    ok("rain surge awards +30%", E("_rainPay===130000"), str(E("_rainPay")))

    # Fuel drain, Gas station auto-refuel, and Tea stall auto-stamina
    E("""(() => {
        const S = APP.shift;
        S.rider.fuel = 40;
        const gTile = S.map.gas[0];
        S.rider.x = gTile.x; S.rider.y = gTile.y; S.rider.route = []; S.rider.dir = {dx:0,dy:0};
        const f0 = S.rider.fuel, sp0 = S.spent;
        for (let i = 0; i < 20; i++) updateRider(S, 0.05);
        window._refuelOk = S.rider.fuel > f0 + 30 && S.spent > sp0;

        S.rider.stamina = 30; S.rider.teaCd = 0;
        const tTile = S.map.tea[0];
        S.rider.x = tTile.x; S.rider.y = tTile.y;
        const sp1 = S.spent;
        updateRider(S, 0.05);
        window._teaOk = S.rider.stamina >= 75 && S.spent - sp1 === 15000;
    })()""")
    ok("gas station auto-refuels and charges cash", E("_refuelOk===true"))
    ok("tea stall restores +45 stamina for 15K", E("_teaOk===true"))

    # Boost & Red Light patrol fine
    E("""(() => {
        const S = APP.shift;
        S.rider.fuel = 100; S.rider.stamina = 100; S.rider.boostLeft = 0; S.rider.fineCd = 0;
        triggerBoost();
        window._boosted = S.rider.boostLeft > 2 && S.rider.stamina === 75;
        // Approach a patrolled red light while boosting -> fined 120K
        const l = S.map.lights[0];
        l.nsGreen = false; l.yellow = false; l.patrol = true;
        S.rider.x = l.x; S.rider.y = l.y + 0.6;
        S.rider.dir = {dx: 0, dy: -1}; S.rider.route = [];
        const f0 = S.fines;
        updateRider(S, 0.05);
        window._fined = S.fines - f0 === 120000;
    })()""")
    ok("boost consumes 25 stamina and activates speed surge", E("_boosted===true"))
    ok("running a patrolled red light while boosting incurs 120K fine", E("_fined===true"))

    # Fuel rescue at 0%
    E("APP.shift.rider.dir = {dx:0,dy:0}; APP.shift.rider.route = []; APP.shift.rider.fuel = 0; callRescueFuel()")
    ok("fuel rescue restores 65% fuel for 120K", E("APP.shift.rider.fuel >= 64.5 && APP.shift.fuelSpent >= 120000"))

    # Finish shift -> 3 stars, banked earnings, Garage upgrades & District unlock
    E("APP.shift.rev = 1200000; APP.shift.spent = 100000; APP.shift.delivered = 10; APP.shift.missed = 0; finishShift()")
    ok("shift summary awards 3 stars and banks net earnings",
       E("APP.modal && APP.modal.type==='summary' && APP.modal.stars===3 && CAR.districts[0].stars===3 && CAR.cash===300000+1100000"))

    E("CAR.cash = 20000000; buyUpg('bag'); buyUpg('radar'); buyBike(2); unlockDistrict(1)")
    ok("garage upgrades, electric bike, and district 2 unlock work",
       E("CAR.upg.bag===1 && maxBagSlots()===3 && CAR.upg.radar===1 && CAR.bike===2 && CAR.districts[1].unlocked===true"))

    ok("no page errors", not errs, str(errs))
    b.close()

for r in res: print(*r)
print(sum(r[0] == "PASS" for r in res), "/", len(res))
assert all(r[0] == "PASS" for r in res)
