"""Test all 4 2D city district maps, full road connectivity, and traffic-aware A* pathfinding."""
import os
from playwright.sync_api import sync_playwright

URL = "file://" + os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "index.html"))
res = []
def ok(n, c, x=""): res.append(("PASS" if c else "FAIL", n, x))

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(URL)

    # Validate all 4 districts: grid integrity, single connected road graph, all shops/customers/gas/tea reachable
    for did in range(4):
        info = pg.evaluate("""(id) => {
            const m = buildMap(id);
            const rectOk = m.rows.every(r => r.length === m.w);
            const sp = m.def.spawn;
            const spawnOk = isWalk(m.rows[sp[1]][sp[0]]);
            const vis = new Set([sp[0]+','+sp[1]]);
            const q = [[sp[0], sp[1]]];
            const dirs = [[0,-1],[1,0],[0,1],[-1,0]];
            while (q.length) {
                const [cx, cy] = q.shift();
                for (const [dx, dy] of dirs) {
                    const nx = cx+dx, ny = cy+dy, k = nx+','+ny;
                    if (nx>=0 && ny>=0 && nx<m.w && ny<m.h && !vis.has(k) && isWalk(m.rows[ny][nx])) {
                        vis.add(k); q.push([nx, ny]);
                    }
                }
            }
            const allWalkReach = m.walkList.every(t => vis.has(t.x+','+t.y));
            const allShopsReach = m.shops.length >= 4 && m.shops.every(s => vis.has(s.ax+','+s.ay));
            const allCustsReach = m.custs.length >= 8 && m.custs.every(c => vis.has(c.ax+','+c.ay));
            const hasGasTea = m.gas.length >= 1 && m.tea.length >= 1;
            const hasLights = m.lights.length >= 1;
            return {rectOk, spawnOk, allWalkReach, allShopsReach, allCustsReach, hasGasTea, hasLights,
                    shops: m.shops.length, custs: m.custs.length, bridges: m.bridges.length};
        }""", did)
        ok(f"district {did}: valid grid & connected road network",
           info["rectOk"] and info["spawnOk"] and info["allWalkReach"] and info["allShopsReach"] and info["allCustsReach"] and info["hasGasTea"] and info["hasLights"],
           str(info))

    # Traffic-aware A* avoids jammed red avenue by detouring via alley / alternate bridge
    reroute = pg.evaluate("""() => {
        const m = buildMap(2); // Canal district with 2 bridges at (4,5) & (10,5)
        const pDirect = findPath(m, 4, 4, 4, 6, {avoidTraffic: false});
        m.traffic[5][4] = 2; // jam West Bridge red!
        const pAvoid = findPath(m, 4, 4, 4, 6, {avoidTraffic: true});
        const usesWestDirect = pDirect.some(t => t.x === 4 && t.y === 5);
        // Also test alley detour on District 0 when avenue (4,2..4) is jammed red
        const m0 = buildMap(0);
        const p0Direct = findPath(m0, 4, 1, 4, 7, {avoidTraffic: false});
        m0.traffic[2][4] = 2; m0.traffic[3][4] = 2; m0.traffic[4][4] = 2; m0.traffic[5][4] = 2;
        const p0Avoid = findPath(m0, 4, 1, 4, 7, {avoidTraffic: true});
        const detoured = p0Avoid.some(t => t.x !== 4);
        return {lenDirect: pDirect.length, lenAvoid: pAvoid.length, usesWestDirect, p0Direct: p0Direct.length, p0Avoid: p0Avoid.length, detoured};
    }""")
    ok("A* finds direct bridge path & detours jammed avenue via side street/alley",
       reroute["usesWestDirect"] and reroute["lenDirect"] == 2 and reroute["detoured"], str(reroute))

    # resolveTarget snaps building clicks onto adjacent walkable road
    snap = pg.evaluate("""() => {
        const m = buildMap(0);
        const s = m.shops[0], c = m.custs[0];
        const ts = resolveTarget(m, s.x, s.y), tc = resolveTarget(m, c.x, c.y);
        return ts.x === s.ax && ts.y === s.ay && tc.x === c.ax && tc.y === c.ay;
    }""")
    ok("resolveTarget snaps shop & customer clicks to adjacent road", snap)
    ok("no page errors", not errs, str(errs))
    b.close()

for r in res: print(*r)
print(sum(r[0] == "PASS" for r in res), "/", len(res))
assert all(r[0] == "PASS" for r in res)
