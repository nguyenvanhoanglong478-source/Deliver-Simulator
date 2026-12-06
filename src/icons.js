const BIKE="__BIKE__";
// ===== PIXEL ART: icons, avatar, skyline (all drawn from tiny maps, no image files) =====
const ICONS={
  bowl:{p:{'a': '#ff4d5e', 'b': '#9c1f2c', 'c': '#f3efff', 'n': '#ffd43b', 'm': '#d9a21a', 'h': '#ff8a96', 't': '#7a1020', 'e': '#fff7c2', 'k': '#4a2a10'},m:[
    '....c...c..c....',
    '...c...c..c.....',
    '....c...c..c....',
    '...nmnnmnnmnn.k.',
    '..nnnmnnnmnnnk..',
    '.bbbbbbbbbbbbbk.',
    '.baaaaaaaaaaaab.',
    '.bahhaaaaaaaaab.',
    '.bahaaaaaaaaaab.',
    '.baaaaaaaaaaaab.',
    '..baaaaaaaaaab..',
    '..bbaaaaaaaabb..',
    '...bbaaaaaabb...',
    '....bbbbbbbb....',
    '...bttttttttb...',
    '....bbbbbbbb....']},
  box:{p:{'a': '#c98a4b', 'b': '#6b4220', 'c': '#f0c987', 'd': '#a56a33', 't': '#e8e0c8', 's': '#8a5a2b'},m:[
    '................',
    '..bbbbbbbbbbbb..',
    '.bccccccccccccb.',
    '.bcddddttddddcb.',
    'bbbbbbbbttbbbbbb',
    'baaaaaaattaaaaab',
    'baaaaaaattaaaaab',
    'baaaaaaattaaaaab',
    'baaaaaaaaaaaaaab',
    'baaasssaaaaaaaab',
    'baaasssaaaaaaaab',
    'baaaaaaaaaaaaaab',
    'baaaaaaaaaaaaadb',
    'baaaaaaaaaaaaddb',
    'bbbbbbbbbbbbbbbb',
    '................']},
  coin:{p:{'a': '#ffd43b', 'b': '#b8860b', 'c': '#fff4a8', 'd': '#e8a912'},m:[
    '................',
    '.....bbbbbb.....',
    '...bbaaaaaabb...',
    '..baaccaaaaaab..',
    '..bacaaaaaaaab..',
    '.baacaaddaaaaab.',
    '.baaaaddddaaaab.',
    '.baaaadaaddaaab.',
    '.baaaadaaddaaab.',
    '.baaaaddddaaaab.',
    '.baaaaaddaaaadb.',
    '..baaaaaaaaadb..',
    '..bdaaaaaaaddb..',
    '...bbddddddbb...',
    '.....bbbbbb.....',
    '................']},
  fuel:{p:{'a': '#ff9d2e', 'b': '#a85a00', 'c': '#38d9ff', 'd': '#ffc875', 'k': '#3a3180', 'h': '#ffffff'},m:[
    '................',
    '..bbbbbbbb......',
    '.baddddddab.bb..',
    '.bacchhccab.bab.',
    '.baccccccab.bab.',
    '.baccccccabbbab.',
    '.baddddddab.bab.',
    '.baaaaaaaab.bab.',
    '.baaaaaaaab.bab.',
    '.baaaaaaaab.bb..',
    '.baakkkkaab.bb..',
    '.baakkkkaab.bb..',
    '.baaaaaaaab.....',
    'bbbbbbbbbbbb....',
    'bkkkkkkkkkkb....',
    'bbbbbbbbbbbb....']},
  bolt:{p:{'a': '#52ff7a', 'b': '#0f8a2e', 'c': '#d4ffe0'},m:[
    '................',
    '.......bbbb.....',
    '......baaacb....',
    '.....baaacb.....',
    '....baaacb......',
    '...baaaacb......',
    '..baaaaaacbbb...',
    '..bbbbaaaaaacb..',
    '......baaaacb...',
    '.....baaaacb....',
    '....baaaacb.....',
    '...baaacb.......',
    '...baacb........',
    '..baacb.........',
    '..bacb..........',
    '..bbb...........']},
  gear:{p:{'a': '#c9c2f5', 'b': '#6c63b5', 'c': '#ffffff', 'd': '#9a90d6', 'k': '#1b1650'},m:[
    '................',
    '.......bb.......',
    '...bb.baab.bb...',
    '..baabbaabbaab..',
    '..baaaaaaaaaab..',
    '...baaccaaaab...',
    '.bbbaacddaaabbb.',
    '.baaaakkkkaaaab.',
    '.baaaakkkkaaaab.',
    '.bbbaadkkdaabbb.',
    '...baaddddaab...',
    '..baaaaaaaaaab..',
    '..baabbaabbaab..',
    '...bb.baab.bb...',
    '.......bb.......',
    '................']},
  star:{p:{'a': '#ffd43b', 'b': '#b8860b', 'c': '#fff4a8', 'd': '#e8a912'},m:[
    '................',
    '.......bb.......',
    '......baab......',
    '......bacab.....',
    '.....baccab.....',
    'bbbbbbaaaabbbbbb',
    'baaaaaaccaaaaaab',
    '.bdaaaaaaaaaaab.',
    '..bdaaaaaaaadb..',
    '...bdaaaaaaab...',
    '...baaaaaaaab...',
    '..baaaabbaaaab..',
    '..baaab..baaab..',
    '.baab......baab.',
    '.bbb........bbb.',
    '................']},
  starOff:{p:{'a': '#3a3180', 'b': '#241c5e', 'c': '#4b41a0'},m:[
    '................',
    '.......bb.......',
    '......baab......',
    '......bacab.....',
    '.....baccab.....',
    'bbbbbbaaaabbbbbb',
    'baaaaaaccaaaaaab',
    '.baaaaaaaaaaaab.',
    '..baaaaaaaaaab..',
    '...baaaaaaaab...',
    '...baaaaaaaab...',
    '..baaaabbaaaab..',
    '..baaab..baaab..',
    '.baab......baab.',
    '.bbb........bbb.',
    '................']},
  moon:{p:{'a': '#38d9ff', 'b': '#1b7f9c', 'c': '#d4f7ff', 'y': '#ffd43b', 'w': '#fff4a8'},m:[
    '................',
    '...bbbcbbb......',
    '..bcaaab...y....',
    '.bcaaab...ywy...',
    'bcaaab.....y....',
    'baaab...........',
    'baaab...........',
    'baaab...........',
    'baaab...........',
    'baaab...........',
    'baaaab......y...',
    '.baaaab....ywy..',
    '..baaaab....y...',
    '...bbbabbb......',
    '................',
    '................']},
  bank:{p:{'a': '#ffd43b', 'b': '#b8860b', 'c': '#fff4a8', 'd': '#e8a912', 'w': '#f3efff'},m:[
    '................',
    '.......bb.......',
    '......baab......',
    '.....baccab.....',
    '....baccaaab....',
    '...baaaaaaaab...',
    '..bbbbbbbbbbbb..',
    '...bddbddbddb...',
    '...bcabcabcab...',
    '...bcabcabcab...',
    '...bcabcabcab...',
    '...bcabcabcab...',
    '...bdabdabdab...',
    '..bbbbbbbbbbbb..',
    '.baaaaaaaaaaaab.',
    '.bbbbbbbbbbbbbb.']},
  flag:{p:{'a': '#ff4d5e', 'b': '#9c1f2c', 'c': '#ff8a96', 'w': '#f3efff', 'k': '#c9c2f5', 'p': '#6c63b5'},m:[
    '................',
    '..bb............',
    '..bwbbbbbbbbb...',
    '..bkaaaaaaaaab..',
    '..bkaccaaaaaaab.',
    '..bkacaaaaaaab..',
    '..bkaaaaaaaab...',
    '..bkaaaaaaab....',
    '..bkaaaaaab.....',
    '..bkbbbbbb......',
    '..bk............',
    '..bk............',
    '..bp............',
    '..bp............',
    '.bbpbb..........',
    '.bpppb..........']},
  cal:{p:{'a': '#f3efff', 'b': '#9a90d6', 'c': '#ff4d5e', 'd': '#6c63b5', 'e': '#d6d0f5', 'r': '#c9c2f5'},m:[
    '................',
    '..b..........b..',
    '.bbb........bbb.',
    'bbbbbbbbbbbbbbbb',
    'bcccccccccccccb.',
    'bcccccccccccccb.',
    'bbbbbbbbbbbbbbbb',
    'baaaaaaaaaaaaaab',
    'baddaddaddaddaab',
    'baaaaaaaaaaaaaab',
    'baddaddaccaddaab',
    'baaaaaaaaaaaaaab',
    'baddaddaddaaaaab',
    'baeeeeeeeeeeeeab',
    'bbbbbbbbbbbbbbbb',
    '................']},
  cloud:{p:{'a': '#9a90d6', 'b': '#6c63b5', 'c': '#c9c2f5', 'w': '#38d9ff'},m:[
    '................',
    '......bbbb......',
    '....bbccccbb....',
    '...bcccccccab...',
    '.bbbcccccccaabb.',
    'bcccccccccccaaab',
    'bccccccccccaaaab',
    'baaaaaaaaaaaaaab',
    '.bbbbbbbbbbbbbb.',
    '..w..w..w..w....',
    '..w..w..w..w....',
    '.w..w..w..w.....',
    '.w..w..w..w.....',
    '................',
    '................',
    '................']},
  trophy:{p:{'a': '#ffd43b', 'b': '#b8860b', 'c': '#fff4a8', 'd': '#e8a912', 'k': '#6b4220'},m:[
    '................',
    '..bbbbbbbbbbbb..',
    '..bcccaaaaaadb..',
    'bbbcccaaaaaadbbb',
    'b.bccaaaaaaadb.b',
    'b.bcaaaaaaaadb.b',
    'bbbcaaaaaaaadbbb',
    '..bbcaaaaaadbb..',
    '...bbaaaaadbb...',
    '....bbaaadbb....',
    '.....bbadbb.....',
    '......badb......',
    '......badb......',
    '....bbbadbbb....',
    '...bkkkkkkkkb...',
    '...bbbbbbbbbb...']},
  back:{p:{'a': '#f3efff', 'b': '#9a90d6'},m:[
    '................',
    '......b.........',
    '.....bab........',
    '....baab........',
    '...baaabbbbbbbb.',
    '..baaaaaaaaaaab.',
    '.baaaaaaaaaaaab.',
    '.baaaaaaaaaaaab.',
    '..baaaaaaaaaab..',
    '...baaabbbbbbb..',
    '....baab........',
    '.....bab........',
    '......b.........',
    '................',
    '................',
    '................']},
  check:{p:{'a': '#52ff7a', 'b': '#0f8a2e'},m:[
    '................',
    '................',
    '.............bb.',
    '............baab',
    '...........baab.',
    '..........baab..',
    '.b.......baab...',
    'bab.....baab....',
    'baab...baab.....',
    '.baab.baab......',
    '..baabaab.......',
    '...baaab........',
    '....bab.........',
    '.....b..........',
    '................',
    '................']},
  warn:{p:{'a': '#ffd43b', 'b': '#7a5a00', 'k': '#1a1030', 'c': '#fff4a8'},m:[
    '................',
    '.......bb.......',
    '......baab......',
    '......baab......',
    '.....baaaab.....',
    '.....bakkab.....',
    '....baakkaab....',
    '....baakkaab....',
    '...baaakkaaab...',
    '...baaakkaaab...',
    '..baaaaaaaaaab..',
    '..baaaakkaaaab..',
    '.baaaaakkaaaaab.',
    '.baaaaaaaaaaaab.',
    'bbbbbbbbbbbbbbbb',
    '................']},
  skull:{p:{'a': '#f3efff', 'b': '#9a90d6', 'k': '#000000', 'r': '#ff4d5e'},m:[
    '................',
    '....bbbbbbbb....',
    '..bbaaaaaaaabb..',
    '.baaaaaaaaaaaab.',
    '.baaaaaaaaaaaab.',
    '.bakkkaaaakkkab.',
    '.bakkkkaakkkkab.',
    '.bakkkkaakkkkab.',
    '.baakkaaaakkaab.',
    '..baaaaakaaaab..',
    '...bbaaakaabb...',
    '....bbaaaabb....',
    '....bakabakb....',
    '....bakabakb....',
    '.....bbbbbb.....',
    '................']},
  wrench:{p:{'a': '#c9c2f5', 'b': '#6c63b5', 'c': '#ffffff'},m:[
    '................',
    '.........bbb....',
    '......bbbaaab...',
    '.....baaaaaab...',
    '.....baab.bab...',
    '.....baab.bb....',
    '......baab......',
    '.....baaab......',
    '....baaab.......',
    '...baaab........',
    '..baaab.........',
    '.baaab..........',
    'baaab...........',
    'baab............',
    '.bb.............',
    '................']},
  sound:{p:{'a': '#f3efff', 'b': '#9a90d6', 'w': '#38d9ff'},m:[
    '................',
    '................',
    '....bb..........',
    '...bab..........',
    'bbbbaab..w......',
    'baaaaab...w.w...',
    'baaaaab....w.w..',
    'baaaaab....w.w..',
    'baaaaab....w.w..',
    'baaaaab...w.w...',
    'bbbbaab..w......',
    '...bab..........',
    '....bb..........',
    '................',
    '................',
    '................']},
  mute:{p:{'a': '#6c63b5', 'b': '#3a3180', 'r': '#ff4d5e'},m:[
    '................',
    '................',
    '....bb..........',
    '...bab..........',
    'bbbbaab.r...r...',
    'baaaaab..r.r....',
    'baaaaab...r.....',
    'baaaaab..r.r....',
    'baaaaab.r...r...',
    'baaaaab.........',
    'bbbbaab.........',
    '...bab..........',
    '....bb..........',
    '................',
    '................',
    '................']},
  pause:{p:{'a': '#ffd23f', 'b': '#8a6a00'},m:[
    '................',
    '................',
    '................',
    '..aaaab..aaaab..',
    '..aaaab..aaaab..',
    '..aaaab..aaaab..',
    '..aaaab..aaaab..',
    '..aaaab..aaaab..',
    '..aaaab..aaaab..',
    '..aaaab..aaaab..',
    '..aaaab..aaaab..',
    '..aaaab..aaaab..',
    '..bbbbb..bbbbb..',
    '................',
    '................',
    '................']},
  heart:{p:{"a": "#ff4d5e", "b": "#8a1020", "h": "#ffb3bb"},m:[
    "................",
    "...bbbb..bbbb...",
    "..baaaabbaaaab..",
    ".baahaaaaaaaaab.",
    ".baahaaaaaaaaab.",
    ".baaaaaaaaaaaab.",
    ".baaaaaaaaaaaab.",
    "..baaaaaaaaaab..",
    "...baaaaaaaab...",
    "....baaaaaab....",
    ".....baaaab.....",
    "......baab......",
    ".......bb.......",
    "................",
    "................",
    "................"]},
  house:{p:{"a": "#d9534f", "b": "#6b1d1d", "c": "#f5deb3", "d": "#8b5a2b", "e": "#7ec8ff", "k": "#3b2a1a"},m:[
    "................",
    "................",
    ".......bb.......",
    "......baab......",
    ".....baaaab.....",
    "....baaaaaab....",
    "...baaaaaaaab...",
    "..baaaaaaaaaab..",
    ".bbbbbbbbbbbbbb.",
    "...kcccccccck...",
    "...keecddceek...",
    "...keecddceek...",
    "...kcccddccck...",
    "...kkkkkkkkkk...",
    "................",
    "................"]},
  beer:{p:{"a": "#ffb000", "y": "#ffd23f", "w": "#fff8dc", "k": "#6b4a00"},m:[
    "................",
    "................",
    "...wwwwwwww.....",
    "..wwwwwwwwww....",
    "..wwwwwwwwww....",
    "...wwwwwwww.....",
    "...kyyaaaak.....",
    "...kyyaaaakkkk..",
    "...kyyaaaak..k..",
    "...kyyaaaak..k..",
    "...kyyaaaak..k..",
    "...kyyaaaakkkk..",
    "...kyyaaaak.....",
    "...kkkkkkkk.....",
    "................",
    "................"]},
  dice:{p:{"k": "#2a2540", "w": "#f2f2f2", "r": "#d02a3a"},m:[
    "................",
    "................",
    "..kkkkkkkkkkkk..",
    "..kwwwwwwwwwwk..",
    "..kwrrwwwwrrwk..",
    "..kwrrwwwwrrwk..",
    "..kwwwwwwwwwwk..",
    "..kwwwwrrwwwwk..",
    "..kwwwwrrwwwwk..",
    "..kwwwwwwwwwwk..",
    "..kwrrwwwwrrwk..",
    "..kwrrwwwwrrwk..",
    "..kwwwwwwwwwwk..",
    "..kkkkkkkkkkkk..",
    "................",
    "................"]},
  ticket:{p:{"k": "#7a5a00", "y": "#ffd23f", "r": "#d02a3a"},m:[
    "................",
    "................",
    "................",
    "................",
    ".kkkkkkkkkkkkkk.",
    ".kyyyyyyyyyyyyk.",
    ".kyykkkkkyyrryk.",
    "..yyyyyyyyyrry..",
    "..yykkkkkkkyyy..",
    ".kyyyyyyyyyyyyk.",
    ".kyykkkyyyyyyyk.",
    ".kkkkkkkkkkkkkk.",
    "................",
    "................",
    "................",
    "................"]},
  pill:{p:{"r": "#ff4d5e", "w": "#f2f2f2", "k": "#2a2540"},m:[
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "...kkkkkkkkkk...",
    "..krrrrrkwwwwk..",
    "..krrrrrkwwwwk..",
    "..krrrrrkwwwwk..",
    "...kkkkkkkkkk...",
    "................",
    "................",
    "................",
    "................",
    "................"]},
  chart:{p:{"k": "#8888bb", "g": "#3dff7a", "h": "#b8ffd0"},m:[
    "................",
    ".k..............",
    ".k..............",
    ".k.........hh...",
    ".k.........gg...",
    ".k.........gg...",
    ".k.......gggg...",
    ".k.......gggg...",
    ".k.......gggg...",
    ".k...gg..gggg...",
    ".k...gggggggg...",
    ".k.gggggggggg...",
    ".k.gggggggggg...",
    ".k.gggggggggg...",
    ".kkkkkkkkkkkkkk.",
    "................"]},
  gold:{p:{"a": "#ffb000", "h": "#fff3a8", "k": "#6b4a00"},m:[
    "................",
    "................",
    "................",
    "................",
    "....kkkkkkkk....",
    "...kkkkkkkkkk...",
    "...ahhhhhhhha...",
    "...aaaaaaaaaa...",
    "...aaaaaaaaaa...",
    "...aaaaaaaaaa...",
    "...aaaaaaaaaa...",
    ".khhhhhhhhhhhhk.",
    ".kaaaaaaaaaaaak.",
    ".kaaaaaaaaaaaak.",
    "..kkkkkkkkkkkk..",
    "................"]},
  shop:{p:{"r": "#d9534f", "w": "#f5f5f5", "k": "#3b2a1a", "c": "#f5deb3", "d": "#8b5a2b", "e": "#7ec8ff"},m:[
    "................",
    "................",
    "................",
    ".rrwwrrwwrrwwrrw",
    ".rrwwrrwwrrwwrrw",
    ".rrwwrrwwrrwwrrw",
    ".kkkkkkkkkkkkkk.",
    "..kcccccccccck..",
    "..kcccccccccck..",
    "..keecddddceek..",
    "..keecddddceek..",
    "..kcccddddccck..",
    "..kcccddddccck..",
    "..kcccddddccck..",
    "..kkkkkkkkkkkk..",
    "................"]},
  phone:{p:{"k": "#2a2540", "e": "#7ec8ff", "w": "#f2f2f2"},m:[
    "................",
    "....kkkkkkkk....",
    "....keeeeeek....",
    "....kewwwwek....",
    "....keeeeeek....",
    "....keeeeeek....",
    "....keeeeeek....",
    "....keeeeeek....",
    "....keeeeeek....",
    "....keeeeeek....",
    "....keeeeeek....",
    "....keeeeeek....",
    "....kkkkkkkk....",
    "....kkkwwkkk....",
    "....kkkkkkkk....",
    "................"]},
  bag:{p:{"a": "#c8963c", "k": "#4a3410"},m:[
    "................",
    "................",
    "......aaaa......",
    "......kkkk......",
    ".....aaaaaa.....",
    "....aaaaaaaa....",
    "...aaaaaaaaaa...",
    "...aaaakkaaaa...",
    "...aaakkkkaaa...",
    "...aaaakkaaaa...",
    "...aaakkkkaaa...",
    "...aaaakkaaaa...",
    "...aaaaaaaaaa...",
    "....aaaaaaaa....",
    "................",
    "................"]},
  shield:{p:{'k':'#0a0c16','b':'#0369a1','c':'#38bdf8','h':'#bae6fd','g':'#fbbf24'},m:[
    '................',
    '..kkkkkkkkkkkk..',
    '.kbbbbggggbbbbk.',
    '.kbccchhhhcccbk.',
    '.kbcchhhhhccbbk.',
    '.kbccchhhcccbbk.',
    '.kbcccgggcccbbk.',
    '..kbccgggccbbk..',
    '..kbcccgcccbbk..',
    '...kbcccccbbk...',
    '...kbbcccbbbk...',
    '....kbbccbbk....',
    '.....kbbbbk.....',
    '......kbbk......',
    '.......kk.......',
    '................']},
  speed:{p:{'k':'#0a0c16','s':'#94a3b8','d':'#334155','w':'#f4f1ea','r':'#ff4d6d','g':'#4ade80'},m:[
    '................',
    '....kkkkkkkk....',
    '..kksssssssskk..',
    '.kssddddddddssk.',
    '.ksddggddwwddsk.',
    'ksddgddddddrrddk',
    'ksdgddddddrddddk',
    'ksdddddddrrddddk',
    'ksddddddrrdddddk',
    'ksdddddkkddddddk',
    '.ksddddkkddddsk.',
    '.kssddddddddssk.',
    '..kksssssssskk..',
    '....kkkkkkkk....',
    '................',
    '................']},
  rest:{p:{'k':'#0a0c16','w':'#f4f1ea','c':'#38bdf8','b':'#1e3a8a','d':'#92400e','y':'#fbbf24'},m:[
    '................',
    '................',
    '..........yy....',
    '..........y.....',
    '................',
    '.kk.............',
    '.kdk..kkkkk.....',
    '.kdk.kwwwwwk....',
    '.kdkkwwwwwwwkkk.',
    '.kdkccccccccbbk.',
    '.kddddddddddddk.',
    '.kdkkkkkkkkkkdk.',
    '.kdk........kdk.',
    '.kkk........kkk.',
    '................',
    '................']},
  tabFam:{p:{'k':'#0a0c16','r':'#ff4d6d','w':'#f4f1ea','c':'#fbbf24','d':'#b45309'},m:[
    '................',
    '.......kk.......',
    '......kcck......',
    '.....kcccck.....',
    '....kcccccck....',
    '...kcccccccck...',
    '..kccddddddcck..',
    '.kk.kwwwwwwk.kk.',
    '....kwrrwrrk....',
    '....kwrrrrrk....',
    '....kwwrrrwk....',
    '....kwwwrwkk....',
    '....kwwwwwwk....',
    '....kkkkkkkk....',
    '................',
    '................']},
  tabFin:{p:{'k':'#0a0c16','g':'#fbbf24','d':'#b45309','h':'#fef08a','v':'#4ade80'},m:[
    '................',
    '..........vvv...',
    '...........vv...',
    '.........vv.v...',
    '....kkkkkk......',
    '...kghhhggk.....',
    '..kggddddggk....',
    '..kggggggggk....',
    '..kddddddddk....',
    '..kghhhggggk....',
    '..kggggggggk....',
    '..kddddddddk....',
    '..kghhhggggk....',
    '..kggggggggk....',
    '...kkkkkkkk.....',
    '................']},
  tabFun:{p:{'k':'#0a0c16','w':'#f4f1ea','r':'#ff4d6d','p':'#8b5cf6','d':'#4c1d95'},m:[
    '................',
    '..kkkkkkk.......',
    '.kwwwwwwwk......',
    '.kwrrwwwwk......',
    '.kwrrwwkkkkkkkk.',
    '.kwwwwkpppppppk.',
    '.kwwwwkpwwwwppk.',
    '.kwwwwkpkwwkwpk.',
    '.kwwwwkpwwwwppk.',
    '.kwwwwkppwwpppk.',
    '..kkkkkpwwwwppk.',
    '......kpkwwkwpk.',
    '......kpwwwwppk.',
    '......kddddpppk.',
    '.......kkkkkkk..',
    '................']},
  finish:{p:{'k':'#0a0c16','w':'#f4f1ea','s':'#94a3b8','g':'#fbbf24'},m:[
    '................',
    '.kk.............',
    '.kgkkkkkkkkkkk..',
    '.kswwkkwwkkwwk..',
    '.kswwkkwwkkwwk..',
    '.kskkwwkkwwkkk..',
    '.kskkwwkkwwkkk..',
    '.kswwkkwwkkwwk..',
    '.kswwkkwwkkwwk..',
    '.kskkkkkkkkkkk..',
    '.ks.............',
    '.ks.............',
    '.ks.............',
    '.ks.............',
    'kksk............',
    'kkkk............']},
};
function ic(name,size){
  const d=ICONS[name];if(!d)return'';size=size||24;
  const rows=d.m;let r='';
  for(let y=0;y<rows.length;y++){
    let x=0;const row=rows[y];
    while(x<row.length){
      const ch=row[x];
      if(ch==='.'){x++;continue}
      let w=1;while(x+w<row.length&&row[x+w]===ch)w++;
      r+=`<rect x="${x}" y="${y}" width="${w}" height="1" fill="${d.p[ch]}"/>`;
      x+=w;
    }
  }
  return`<svg class="px-ic" width="${size}" height="${size}" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
function starsHTML(avg,size){
  const n=Math.round(avg);let h='';
  for(let i=1;i<=5;i++)h+=ic(i<=n?'star':'starOff',size||16);
  return`<span class="stars" role="img" aria-label="${T(`${avg.toFixed(1)} trên 5 sao`,`${avg.toFixed(1)} out of 5 stars`)}">${h}</span>`;
}
function starsFixed(n,size){
  let h='';for(let i=1;i<=5;i++)h+=ic(i<=n?'star':'starOff',size||16);
  return`<span class="stars" role="img" aria-label="${T(`${n} trên 5 sao`,`${n} out of 5 stars`)}">${h}</span>`;
}

function pxSvg(rows,pal,w,h,cls){
  let r='';
  for(let y=0;y<rows.length;y++){
    let x=0;const row=rows[y];
    while(x<row.length){
      const ch=row[x];
      if(ch==='.'){x++;continue}
      let len=1;while(x+len<row.length&&row[x+len]===ch)len++;
      r+=`<rect x="${x}" y="${y}" width="${len}" height="1" fill="${pal[ch]}"/>`;
      x+=len;
    }
  }
  return`<svg class="${cls||'px-ic'}" width="${w}" height="${h}" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}

// 16x16 driver portrait: helmet dome, visor highlight, face shading, shipper jacket collar
const AV_MAP=[
  '....oooooooo....',
  '..oohgghhhhhoo..',
  '.ohgghhhhhhhhho.',
  '.ohhhhhhhhhhhHo.',
  'oohhhhhhhhhhhHoo',
  'oHhhhhhhhhhhhHHo',
  'oovvvVVvvvvvvvoo',
  '.osssssssssssSo.',
  '.ossessssssesSo.',
  '.ossessssssesSo.',
  '..ossssmmmssSo..',
  '...oSSSSSSSSo...',
  '.ooyjjjJJjjjyoo.',
  '.ojjjyjjjjyjjJo.',
  'ojyyjjjJJjjjyyJo',
  'ojjjjjjJJjjjjjJo',
];
const HELMETS=['#ff4d5e','#ffd43b','#38d9ff','#52ff7a','#b983ff','#ff9d2e','#f3efff'];
function shade(hex,f){
  const n=parseInt(hex.slice(1),16);
  const c=[(n>>16)&255,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*f))));
  return'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
}
function tint(hex,f){
  const n=parseInt(hex.slice(1),16);
  const c=[(n>>16)&255,(n>>8)&255,n&255].map(v=>Math.min(255,Math.round(v+(255-v)*f)));
  return'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
}
function avatarHTML(helmet,size){
  const hc=helmet||HELMETS[0];
  const pal={o:'#0a0c16',h:hc,H:shade(hc,.62),g:tint(hc,.45),v:'#1e293b',V:'#7dd3fc',s:'#f2c28f',S:'#d49b6a',e:'#0b0e1a',m:'#b5503c',j:'#16a34a',J:'#15803d',y:'#fbbf24'};
  return pxSvg(AV_MAP,pal,size||40,size||40,'px-ic');
}

// 24x28 shipper rider sitting on the bike facing LEFT
const RIDER_MAP=[
  '......oooooooo..........',
  '....oohgghhhhhoo........',
  '...ohgghhhhhhhhho.......',
  '..oohhhhhhhhhhhHoo......',
  '..oVVvhhhhhhhhhHHo......',
  '..oVVvsssssssssHoo......',
  '...oossessssssSo........',
  '....oossmmsssSo.........',
  '.....oooyyyyyoooo.......',
  '....oojjjJJjjjjyyoo.....',
  '...ojjjjjJJjjjjjjyyyo...',
  '..ojjyyjjJJjjjjjoooyyo..',
  '.ossjjjjjJJjjjjjo.......',
  '.oojjjjjjJJjjjjo........',
  '..ooojjjjJJjjjjo........',
  '.....ojjjJJjjjjo........',
  '.....opppPPppppo........',
  '....opppppppPPpo........',
  '...oppppooooppPo........',
  '...opppo...oppo.........',
  '...oppo....oppo.........',
  '..owwwo...owwwo.........',
  '..okkkko..okkkko........',
  '........................',
];
function riderHTML(helmet){
  const hc=helmet||HELMETS[0];
  const pal={o:'#0a0c16',h:hc,H:shade(hc,.62),g:tint(hc,.45),v:'#1e293b',V:'#7dd3fc',s:'#f2c28f',S:'#d49b6a',e:'#0b0e1a',m:'#b5503c',j:'#16a34a',J:'#15803d',y:'#fbbf24',p:'#1e293b',P:'#0f172a',w:'#f4f1ea',k:'#334155'};
  return pxSvg(RIDER_MAP,pal,48,48,'rider-svg');
}

// Rear-rack cargo sprite reflecting upgrades (heat/crate) or current order type
const BAG_HEAT=[
  '..kkkkkkkkkkkk..',
  '.krrrrrrrrrrrrk.',
  '.krhhrrrrrrhhhk.',
  'kkrrrrrrrrrrrrkk',
  'kyyyyyyyyyyyyyyk',
  'krrrrrrrrrrrrrrk',
  'krrrddddddddrrrk',
  'krrrddddddddrrrk',
  'krrrrrrrrrrrrrrk',
  'kddddddddddddddk',
  '.kkkkkkkkkkkkkk.',
];
const BAG_CRATE=[
  'kkkkkkkkkkkkkkkk',
  'kbbbbbbccbbbbbbk',
  'kbssssssssssssbk',
  'kbsyyyyyyyyyysbk',
  'kbsddddddddddsbk',
  'kbsskkkkkkkkssbk',
  'kbsddddddddddsbk',
  'kbssssssssssssbk',
  'kbbbbbbbbbbbbbbk',
  'kddddddddddddddk',
  '.kkkkkkkkkkkkkk.',
];
const BAG_BOX=[
  '..kkkkkkkkkkkk..',
  '.kcccccccccccck.',
  '.kcddddttddddck.',
  'kkkkkkkkttkkkkkk',
  'kaaaaaaattaaaaak',
  'kaaaaaaaaaaaaaak',
  'kaaasssaaaaaaaak',
  'kaaaaaaaaaaaaadk',
  'kaaaaaaaaaaaaddk',
  '.kkkkkkkkkkkkkk.',
];
function cargoBagHTML(ups,activeJob){
  if(ups&&ups.heat){
    return pxSvg(BAG_HEAT,{k:'#0a0c16',r:'#e11d48',h:'#fb7185',d:'#9f1239',y:'#fbbf24'},32,22,'cargo-svg');
  }
  if(ups&&ups.crate){
    return pxSvg(BAG_CRATE,{k:'#0a0c16',b:'#1d4ed8',c:'#60a5fa',s:'#475569',d:'#1e293b',y:'#fbbf24'},32,22,'cargo-svg');
  }
  if(activeJob==='food'){
    return pxSvg(BAG_HEAT,{k:'#0a0c16',r:'#ea580c',h:'#fdba74',d:'#9a3412',y:'#f4f1ea'},30,20,'cargo-svg');
  }
  if(activeJob){
    return pxSvg(BAG_BOX,{k:'#0a0c16',a:'#c98a4b',c:'#f0c987',d:'#a56a33',t:'#e8e0c8',s:'#8a5a2b'},30,20,'cargo-svg');
  }
  return'';
}

// 22x14 mini pixel motorbike facing RIGHT for delivery progress track
const MINI_BIKE=[
  '........oooo..........',
  '.......ohhhho.........',
  '.......ohhhVo.........',
  '..oooo..ojjjo.........',
  '.orrrroojjjjjooo......',
  '.orrrroojjjooccco.....',
  '..ooooooooooocclyo....',
  '....okkkkkoocccco.....',
  '..ookkwwkkookkkkko....',
  '.okwwkkkkwwkkwwkkwo...',
  '.okwwsssswwkkssssko...',
  '.okwwsssswwkkssssko...',
  '..okkkkkkkk..kkkkko...',
  '...ooooooo....oooo....',
];
function miniBikeHTML(helmet){
  const hc=helmet||HELMETS[0];
  const pal={o:'#0a0c16',h:hc,V:'#7dd3fc',j:'#16a34a',r:'#e11d48',c:'#1d4ed8',l:'#bae6fd',y:'#fbbf24',k:'#1e293b',w:'#cbd5e1',s:'#64748b'};
  return pxSvg(MINI_BIKE,pal,26,17,'mini-bike-svg');
}

// Tiling Vietnamese pixel streetscape as an SVG data URI (seeded so it looks identical each load)
function skylineURI(seed,body,win,h){
  let s=seed;const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
  const W=480;let x=0,r='';
  if(seed===7){
    // Far skyline: stepped Vietnamese tube houses, water tanks, antennas, lit apartment windows
    while(x<W){
      const bw=Math.min(W-x,24+Math.floor(rnd()*4)*8);
      const bh=28+Math.floor(rnd()*((h-32)/8))*8;
      const top=h-bh;
      r+=`<rect x="${x}" y="${top}" width="${bw}" height="${bh}" fill="${body}"/>`;
      r+=`<rect x="${x}" y="${top}" width="${bw}" height="3" fill="#324170"/>`;
      if(rnd()>.55&&bw>=24){
        // Rooftop water tank (bồn nước inox)
        r+=`<rect x="${x+4}" y="${top-8}" width="10" height="6" fill="#64748b"/>`;
        r+=`<rect x="${x+6}" y="${top-2}" width="2" height="2" fill="#475569"/>`;
        r+=`<rect x="${x+10}" y="${top-2}" width="2" height="2" fill="#475569"/>`;
      }else if(rnd()>.65){
        // Roof antenna
        r+=`<rect x="${x+Math.floor(bw/2)}" y="${top-10}" width="2" height="10" fill="#475569"/>`;
        r+=`<rect x="${x+Math.floor(bw/2)-3}" y="${top-8}" width="8" height="2" fill="#475569"/>`;
      }
      for(let wy=top+8;wy<h-8;wy+=12)for(let wx=x+6;wx<x+bw-6;wx+=10)
        if(rnd()>.42)r+=`<rect x="${wx}" y="${wy}" width="4" height="6" fill="${rnd()>.85?'#fbbf24':win}"/>`;
      x+=bw;
    }
  }else{
    // Near streetscape: shophouses, awnings, street trees, and warm streetlamps
    while(x<W){
      const bw=Math.min(W-x,32+Math.floor(rnd()*4)*8);
      const bh=24+Math.floor(rnd()*((h-28)/8))*8;
      const top=h-bh;
      r+=`<rect x="${x}" y="${top}" width="${bw}" height="${bh}" fill="${body}"/>`;
      // Shop windows
      for(let wy=top+6;wy<h-16;wy+=12)for(let wx=x+6;wx<x+bw-8;wx+=12)
        if(rnd()>.35)r+=`<rect x="${wx}" y="${wy}" width="6" height="6" fill="${win}"/>`;
      // Striped shopfront awning near street level
      if(bw>=32&&rnd()>.35){
        const aw=bw-8;
        r+=`<rect x="${x+4}" y="${h-14}" width="${aw}" height="4" fill="#be123c"/>`;
        for(let ax=x+4;ax<x+4+aw;ax+=8)r+=`<rect x="${ax}" y="${h-14}" width="4" height="4" fill="#f4f1ea"/>`;
        r+=`<rect x="${x+6}" y="${h-10}" width="${aw-4}" height="10" fill="#1e293b"/>`;
      }
      // Pixel streetlamp or tree between blocks
      if(x+bw<W-12){
        if(rnd()>.5){
          const tx=x+bw-6;
          r+=`<rect x="${tx+2}" y="${h-12}" width="4" height="12" fill="#5c3a21"/>`;
          r+=`<rect x="${tx-2}" y="${h-22}" width="12" height="10" fill="#15803d"/>`;
          r+=`<rect x="${tx}" y="${h-24}" width="8" height="4" fill="#22c55e"/>`;
        }else{
          const lx=x+bw-4;
          r+=`<rect x="${lx}" y="${h-26}" width="2" height="26" fill="#475569"/>`;
          r+=`<rect x="${lx-4}" y="${h-26}" width="6" height="2" fill="#475569"/>`;
          r+=`<rect x="${lx-4}" y="${h-24}" width="4" height="3" fill="#fbbf24"/>`;
        }
      }
      x+=bw;
    }
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" shape-rendering="crispEdges">${r}</svg>`;
  return'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
}
(function(){
  const rs=document.documentElement.style;
  rs.setProperty('--sky-far',skylineURI(7,'#1d2442','#3b4d82',96));
  rs.setProperty('--sky-near',skylineURI(21,'#11162a','#fbbf24',72));
})();

