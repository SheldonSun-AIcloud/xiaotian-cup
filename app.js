(function () {
  "use strict";

  const STORAGE_KEY = "xiaotian_cup_2_tournament_v2";
  const THEME_KEY = "xiaotian_cup_2_theme_v1";
  const VALID_PAGES = ["scoreboard", "matches", "heroes", "players", "prizes", "rules"];

  // Valve official Dota 2 hero & item portrait CDN
  const HERO_CDN_BASE = "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/";
  const ITEM_CDN_BASE = "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/";
  const TREND_COLORS = ["#f5a623", "#e5484d", "#38bdf8", "#22c55e", "#a855f7", "#ec4899", "#14b8a6", "#f97316"];
  const HERO_SLUG_MAP = {
    "敌法师": "antimage", "斧王": "axe", "祸乱之源": "bane", "血魔": "bloodseeker",
    "水晶室女": "crystal_maiden", "冰女": "crystal_maiden", "卓尔游侠": "drow_ranger", "小黑": "drow_ranger",
    "撼地者": "earthshaker", "牛头": "earthshaker", "主宰": "juggernaut", "剑圣": "juggernaut",
    "米拉娜": "mirana", "白虎": "mirana", "变体精灵": "morphling", "水人": "morphling",
    "影魔": "nevermore", "幻影长矛手": "phantom_lancer", "猴子": "phantom_lancer",
    "帕克": "puck", "帕吉": "pudge", "屠夫": "pudge", "剃刀": "razor", "电魂": "razor",
    "沙王": "sand_king", "风暴之灵": "storm_spirit", "蓝猫": "storm_spirit",
    "斯温": "sven", "流浪剑客": "sven", "小小": "tiny", "复仇之魂": "vengefulspirit",
    "风行者": "windrunner", "宙斯": "zuus", "昆卡": "kunkka", "船长": "kunkka",
    "莉娜": "lina", "火女": "lina", "莱恩": "lion", "暗影萨满": "shadow_shaman", "小Y": "shadow_shaman",
    "斯拉达": "slardar", "大鱼人": "slardar", "潮汐猎人": "tidehunter", "巫医": "witch_doctor",
    "巫妖": "lich", "力丸": "riki", "隐刺": "riki", "谜团": "enigma", "修补匠": "tinker",
    "狙击手": "sniper", "火枪": "sniper", "瘟疫法师": "necrolyte", "死灵法师": "necrolyte",
    "术士": "warlock", "兽王": "beastmaster", "痛苦女王": "queenofpain", "剧毒术士": "venomancer",
    "虚空假面": "faceless_void", "冥魂大帝": "skeleton_king", "骷髅王": "skeleton_king",
    "死亡先知": "death_prophet", "幻影刺客": "phantom_assassin", "帕格纳": "pugna", "骨法": "pugna",
    "圣堂刺客": "templar_assassin", "冥界亚龙": "viper", "毒龙": "viper", "露娜": "luna",
    "龙骑士": "dragon_knight", "戴泽": "dazzle", "发条技师": "rattletrap", "拉席克": "leshrac", "老鹿": "leshrac",
    "先知": "furion", "噬魂鬼": "life_stealer", "小狗": "life_stealer", "黑暗贤者": "dark_seer",
    "克林克兹": "clinkz", "骨弓": "clinkz", "全能骑士": "omniknight", "魅惑魔女": "enchantress", "小鹿": "enchantress",
    "哈斯卡": "huskar", "暗夜魔王": "night_stalker", "夜魔": "night_stalker", "育母蜘蛛": "broodmother",
    "赏金猎人": "bounty_hunter", "编织者": "weaver", "蚂蚁": "weaver", "杰奇洛": "jakiro", "双头龙": "jakiro",
    "蝙蝠骑士": "batrider", "陈": "chen", "幽鬼": "spectre", "远古冰魄": "ancient_apparition", "冰魂": "ancient_apparition",
    "末日使者": "doom_bringer", "末日": "doom_bringer", "熊战士": "ursa", "拍拍熊": "ursa",
    "裂魂人": "spirit_breaker", "白牛": "spirit_breaker", "矮人直升机": "gyrocopter", "飞机": "gyrocopter",
    "炼金术士": "alchemist", "祈求者": "invoker", "卡尔": "invoker", "沉默术士": "silencer",
    "殁境神蚀者": "obsidian_destroyer", "黑鸟": "obsidian_destroyer", "狼人": "lycan",
    "酒仙": "brewmaster", "熊猫酒仙": "brewmaster", "暗影恶魔": "shadow_demon", "毒狗": "shadow_demon",
    "德鲁伊": "lone_druid", "熊德": "lone_druid", "混沌骑士": "chaos_knight", "米波": "meepo",
    "树精卫士": "treant", "大树": "treant", "食人魔魔法师": "ogre_magi", "蓝胖": "ogre_magi",
    "不朽尸王": "undying", "拉比克": "rubick", "干扰者": "disruptor", "萨尔": "disruptor",
    "司夜刺客": "nyx_assassin", "小强": "nyx_assassin", "娜迦海妖": "naga_siren",
    "光之守卫": "keeper_of_the_light", "光法": "keeper_of_the_light", "艾欧": "wisp", "小精灵": "wisp",
    "维萨吉": "visage", "斯拉克": "slark", "小鱼人": "slark", "美杜莎": "medusa",
    "巨魔战将": "troll_warlord", "半人马战行者": "centaur", "人马": "centaur", "马格纳斯": "magnataur", "猛犸": "magnataur",
    "伐木机": "shredder", "钢背兽": "bristleback", "巨牙海民": "tusk", "天怒法师": "skywrath_mage",
    "亚巴顿": "abaddon", "上古巨神": "elder_titan", "大牛": "elder_titan", "军团指挥官": "legion_commander",
    "工程师": "techies", "炸弹人": "techies", "灰烬之灵": "ember_spirit", "火猫": "ember_spirit",
    "大地之灵": "earth_spirit", "土猫": "earth_spirit", "孽主": "abyssal_underlord", "大屁股": "abyssal_underlord",
    "恐怖利刃": "terrorblade", "凤凰": "phoenix", "神谕者": "oracle", "寒冬飞龙": "winter_wyvern", "冰龙": "winter_wyvern",
    "天穹守望者": "arc_warden", "电狗": "arc_warden", "齐天大圣": "monkey_king", "大圣": "monkey_king",
    "邪影芳灵": "dark_willow", "小仙女": "dark_willow", "石鳞剑士": "pangolier", "滚滚": "pangolier",
    "天涯墨客": "grimstroke", "森海飞霞": "hoodwink", "松鼠": "hoodwink", "虚无之灵": "void_spirit", "紫猫": "void_spirit",
    "电炎绝手": "snapfire", "老奶奶": "snapfire", "玛尔斯": "mars", "百戏大王": "ringmaster",
    "破晓辰星": "dawnbreaker", "破晓星辰": "dawnbreaker", "大锤": "dawnbreaker", "玛西": "marci", "兽": "primal_beast",
    "琼英碧灵": "muerta", "奶绿": "muerta", "凯": "kez", "朗戈": "largo"
  };

  function getHeroIconUrl(heroName) {
    const clean = String(heroName || "").trim();
    const slug = HERO_SLUG_MAP[clean];
    return slug ? HERO_CDN_BASE + slug + ".png" : "";
  }

  function heroIconHtml(heroName, small) {
    const clean = String(heroName || "").trim();
    if (!clean) return "";
    const url = getHeroIconUrl(clean);
    const cls = small ? "hero-icon-sm" : "hero-icon";
    const fbCls = small ? "hero-icon-fallback sm" : "hero-icon-fallback";
    const shortTxt = esc(clean.slice(0, 2));
    if (url) {
      return `<img class="${cls}" src="${esc(url)}" alt="${esc(clean)}" title="${esc(clean)}" loading="lazy" onerror="this.outerHTML='<span class=\\'${fbCls}\\'>${shortTxt}</span>'" />`;
    }
    return `<span class="${fbCls}" title="${esc(clean)}">${shortTxt}</span>`;
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitialData() {
    const fileData = window.TOURNAMENT_DATA || window.SCOREBOARD_DATA;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.players) && parsed.meta) {
          // 如果文件 data.js 已通过一键同步更新到更新的时间戳，自动优先读取最新文件数据
          const fileTs = (fileData && fileData.meta && fileData.meta.syncedAt) || "";
          const savedTs = (parsed.meta && parsed.meta.syncedAt) || "";
          if (!fileTs || savedTs >= fileTs) {
            return parsed;
          }
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch (e) {
      // ignore storage errors
    }
    return deepClone(fileData);
  }

  const state = {
    data: loadInitialData(),
    page: getInitialPage(),
    // Page 1: Scoreboard
    view: "overview",
    filter: "all",
    search: "",
    sortKey: "rank",
    sortDir: "asc",
    showFutureDays: false,
    // Page 2: Matches
    selectedMatchDayIdx: 0,
    matchSubTab: "games", // games | summary
    // Page 1 extra: Trend & Synergy
    trendSelectedNames: null, // null = auto top 6
    synergyTab: "best", // best | worst | rival
    // Tools: Balancer & Poster
    balancerSelectedIds: new Set(),
    lastPosterDataUrl: "",
    lastPosterFilename: "xiaotiancup_poster.png",
    // Page 2.5: Heroes
    heroFilter: "all", // all | popular | perfect | cold
    heroPlayer: "all",
    heroSearch: "",
    heroSortKey: "picks",
    heroSortDir: "desc",
    // Page 3: Roster
    rosterFilter: "all", // all | active | inactive | sponsors
    rosterSort: "id",    // id | rank | kda | matches
    rosterSearch: ""
  };

  function getInitialPage() {
    const h = (window.location.hash || "").replace(/^#/, "").trim();
    return VALID_PAGES.includes(h) ? h : "scoreboard";
  }

  // Utilities
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtMoney(val, showPlus) {
    const n = Number(val) || 0;
    if (Math.abs(n) < 0.005) return "¥0.00";
    const sign = n < 0 ? "-" : (showPlus && n > 0 ? "+" : "");
    return sign + "¥" + Math.abs(n).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtPct(val) {
    const n = Number(val) || 0;
    return (n * 100).toFixed(1).replace(/\.0$/, "") + "%";
  }

  function fmtNum(val, digits) {
    const n = Number(val) || 0;
    if (Math.abs(n) < 1e-9) return "0";
    return n.toFixed(digits != null ? digits : 2).replace(/\.?0+$/, "");
  }

  function fmtSigned(val) {
    const n = Number(val) || 0;
    if (n > 0) return "+" + fmtNum(n, 2);
    if (n < 0) return fmtNum(n, 2);
    return "0";
  }

  function avatarHtml(p, sizeClass) {
    const cls = sizeClass || "avatar-sm";
    const fbCls =
      cls === "podium-avatar" || cls === "roster-avatar"
        ? "avatar-fallback avatar-fallback-md"
        : cls === "detail-avatar"
        ? "avatar-fallback avatar-fallback-lg"
        : cls === "avatar-xs"
        ? "avatar-fallback avatar-fallback-xs"
        : "avatar-fallback";
    const name = p ? (p.shortName || p.wechatName || p.name || "?") : "?";
    const initial = esc(String(name).trim().slice(0, 1) || "?");
    if (p && p.avatar) {
      return `<img class="${cls}" src="${esc(p.avatar)}" alt="${esc(name)}" loading="lazy" onerror="this.outerHTML='<span class=\\'${fbCls}\\'>${initial}</span>'" />`;
    }
    return `<span class="${fbCls}">${initial}</span>`;
  }

  function computeEnrichedPlayers() {
    const raw = state.data.players || [];
    const sorted = raw.map((p, idx) => Object.assign({ _origIdx: idx }, p));
    sorted.sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      const aAct = a.matches > 0 ? 1 : 0;
      const bAct = b.matches > 0 ? 1 : 0;
      if (bAct !== aAct) return bAct - aAct;
      if (b.winRate !== a.winRate) return b.winRate - a.winRate;
      if (b.kda !== a.kda) return b.kda - a.kda;
      return a.id - b.id;
    });

    let currentRank = 1;
    for (let i = 0; i < sorted.length; i++) {
      if (i > 0) {
        const prev = sorted[i - 1];
        const curr = sorted[i];
        const sameScore = curr.totalScore === prev.totalScore;
        const sameActiveZero = curr.totalScore === 0 && ((curr.matches > 0) === (prev.matches > 0));
        if (!(sameScore && (curr.totalScore !== 0 || sameActiveZero))) {
          currentRank = i + 1;
        }
      }
      sorted[i].rank = currentRank;
    }

    // 附加上一赛日排名变化（rankDelta）与当前连胜/连败（streakType / streakCount）
    const activeDays = (state.data.meta && state.data.meta.activeMatchDays) || [];
    if (activeDays.length >= 2) {
      const prevDays = activeDays.slice(0, activeDays.length - 1);
      const prevScored = sorted.map((p) => {
        const prevScore = prevDays.reduce((s, d) => s + (Number((p.dailyScores && p.dailyScores[d]) || 0)), 0);
        return { id: p.id, prevScore };
      });
      prevScored.sort((a, b) => b.prevScore - a.prevScore || a.id - b.id);
      const prevRankMap = new Map();
      let pr = 1;
      for (let i = 0; i < prevScored.length; i++) {
        if (i > 0 && prevScored[i].prevScore !== prevScored[i - 1].prevScore) pr = i + 1;
        prevRankMap.set(prevScored[i].id, pr);
      }
      sorted.forEach((p) => {
        const oldR = prevRankMap.get(p.id);
        p.rankDelta = oldR != null ? oldR - p.rank : 0;
      });
    } else {
      sorted.forEach((p) => { p.rankDelta = 0; });
    }

    const streakMap = new Map();
    (state.data.matchDays || []).forEach((d) => {
      (d.matches || []).forEach((m) => {
        [...((m.teamA && m.teamA.players) || []), ...((m.teamB && m.teamB.players) || [])].forEach((mp) => {
          const isW = mp.result === "胜";
          const cur = streakMap.get(mp.name);
          if (!cur) streakMap.set(mp.name, { type: isW ? "W" : "L", count: 1 });
          else if ((isW && cur.type === "W") || (!isW && cur.type === "L")) cur.count++;
          else streakMap.set(mp.name, { type: isW ? "W" : "L", count: 1 });
        });
      });
    });
    sorted.forEach((p) => {
      const st = streakMap.get(p.shortName);
      p.streakType = st ? st.type : "";
      p.streakCount = st ? st.count : 0;
    });

    return sorted;
  }

  function computeSynergyAndRivals() {
    const togetherMap = new Map();
    const againstMap = new Map();

    function addPair(map, key, a, b, isWin) {
      if (!map.has(key)) map.set(key, { a, b, games: 0, wins: 0, losses: 0 });
      const r = map.get(key);
      r.games++;
      if (isWin) r.wins++; else r.losses++;
    }

    (state.data.matchDays || []).forEach((d) => {
      (d.matches || []).forEach((m) => {
        const teamA = (m.teamA && m.teamA.players) || [];
        const teamB = (m.teamB && m.teamB.players) || [];
        [teamA, teamB].forEach((team) => {
          for (let i = 0; i < team.length; i++) {
            for (let j = i + 1; j < team.length; j++) {
              const pair = [team[i].name, team[j].name].sort((x, y) => x.localeCompare(y, "zh-CN"));
              addPair(togetherMap, pair[0] + "||" + pair[1], pair[0], pair[1], team[i].result === "胜");
            }
          }
        });
        teamA.forEach((pa) => {
          teamB.forEach((pb) => {
            addPair(againstMap, pa.name + ">>" + pb.name, pa.name, pb.name, pa.result === "胜");
            addPair(againstMap, pb.name + ">>" + pa.name, pb.name, pa.name, pb.result === "胜");
          });
        });
      });
    });

    const together = Array.from(togetherMap.values()).map((r) =>
      Object.assign({}, r, { winRate: r.games > 0 ? r.wins / r.games : 0 })
    );
    const against = Array.from(againstMap.values()).map((r) =>
      Object.assign({}, r, { winRate: r.games > 0 ? r.wins / r.games : 0 })
    );
    return { together, against };
  }

  function getPersonalSynergy(shortName, synData) {
    const myTogether = synData.together
      .filter((r) => r.a === shortName || r.b === shortName)
      .map((r) => ({ partner: r.a === shortName ? r.b : r.a, games: r.games, wins: r.wins, losses: r.losses, winRate: r.winRate }));
    const myAgainst = synData.against
      .filter((r) => r.a === shortName)
      .map((r) => ({ opp: r.b, games: r.games, wins: r.wins, losses: r.losses, winRate: r.winRate }));

    const togMin2 = myTogether.filter((x) => x.games >= 2);
    const togPool = togMin2.length ? togMin2 : myTogether;
    const agMin2 = myAgainst.filter((x) => x.games >= 2);
    const agPool = agMin2.length ? agMin2 : myAgainst;

    return {
      bestMate: togPool.slice().sort((a, b) => b.winRate - a.winRate || b.wins - a.wins || b.games - a.games)[0] || null,
      worstMate: togPool.slice().sort((a, b) => a.winRate - b.winRate || b.losses - a.losses || b.games - a.games)[0] || null,
      favTarget: agPool.slice().sort((a, b) => b.winRate - a.winRate || b.wins - a.wins || b.games - a.games)[0] || null,
      nemesis: agPool.slice().sort((a, b) => a.winRate - b.winRate || b.losses - a.losses || b.games - a.games)[0] || null
    };
  }

  function computeMatchMvpScore(mp, teamKills, teamHeroDmg) {
    const k = Number(mp.kills) || 0;
    const d = Number(mp.deaths) || 0;
    const a = Number(mp.assists) || 0;
    const kp = teamKills > 0 ? Math.min(1, (k + a) / teamKills) : 0;
    const kda = (k + a * 0.72) / Math.max(1, d);
    let score = 5.2 + Math.min(3.4, kda * 0.42) + kp * 1.45 + (mp.result === "胜" ? 0.85 : -0.35);
    if (mp.rampage > 0) score += 0.9;
    if (mp.heroDamage > 0 && teamHeroDmg > 0) {
      const dmgShare = mp.heroDamage / teamHeroDmg;
      score += Math.min(1.0, dmgShare * 2.4);
    }
    if (mp.gpm > 0) {
      score += Math.min(0.6, Math.max(0, (mp.gpm - 350) / 700));
    }
    return Math.max(3.0, Math.min(10.0, score));
  }

  function computePlayerPower(p) {
    if (!p || p.matches === 0) return 50.0;
    const conf = Math.min(1, p.matches / 5);
    const wrScore = 50 + ((Number(p.winRate) || 0.5) - 0.5) * 44 * conf;
    const kdaScore = Math.min(18, Math.max(-10, ((Number(p.kda) || 2.5) - 2.6) * 4.2)) * conf;
    const effScore = Math.min(12, Math.max(-8, (Number(p.scoreEfficiency) || 0) * 5.5)) * conf;
    return Math.round(Math.max(25, Math.min(98, wrScore + kdaScore + effScore)) * 10) / 10;
  }

  function computePlayerRadar(p, allPlayers, heroStats) {
    const active = allPlayers.filter((x) => x.matches > 0);
    if (!p || p.matches === 0 || !active.length) return null;
    const avgK = active.map((x) => x.kills / x.matches);
    const avgA = active.map((x) => x.assists / x.matches);
    const avgD = active.map((x) => x.deaths / x.matches);
    const poolCounts = active.map((x) => {
      const hp = heroStats.byPlayer.get(x.shortName);
      return hp ? hp.uniqueHeroes : 1;
    });

    const maxK = Math.max(1, ...avgK);
    const maxA = Math.max(1, ...avgA);
    const maxD = Math.max(1, ...avgD);
    const minD = Math.min(...avgD);
    const maxPool = Math.max(1, ...poolCounts);

    const pK = p.kills / p.matches;
    const pA = p.assists / p.matches;
    const pD = p.deaths / p.matches;
    const pPoolObj = heroStats.byPlayer.get(p.shortName);
    const pPool = pPoolObj ? pPoolObj.uniqueHeroes : 1;

    const norm = (val, max) => Math.round(Math.max(15, Math.min(100, (val / Math.max(1e-6, max)) * 96)));
    const survNorm = (dVal) => {
      if (maxD === minD) return 65;
      return Math.round(Math.max(18, Math.min(100, 22 + ((maxD - dVal) / (maxD - minD)) * 78)));
    };

    const pVals = [
      norm(pK, maxK),
      norm(pA, maxA),
      survNorm(pD),
      Math.round(Math.max(15, Math.min(100, p.winRate * 100))),
      norm(pPool, maxPool)
    ];

    const mean = (arr) => arr.reduce((s, v) => s + v, 0) / arr.length;
    const avgVals = [
      norm(mean(avgK), maxK),
      norm(mean(avgA), maxA),
      survNorm(mean(avgD)),
      Math.round(mean(active.map((x) => x.winRate * 100))),
      norm(mean(poolCounts), maxPool)
    ];

    return {
      labels: ["输出/击杀", "参战/助攻", "生存/低死", "胜率掌控", "英雄池深度"],
      values: pVals,
      leagueAvg: avgVals
    };
  }

  function renderRadarSvg(radar) {
    if (!radar) {
      return `<div style="padding:36px 12px; color:var(--text-muted); font-size:12px; text-align:center;">出战 1 场后自动生成五维雷达图</div>`;
    }
    const cx = 110, cy = 104, R = 68;
    const angles = radar.labels.map((_, i) => -Math.PI / 2 + (i * 2 * Math.PI) / 5);
    const pt = (val, idx) => {
      const r = (val / 100) * R;
      return [cx + r * Math.cos(angles[idx]), cy + r * Math.sin(angles[idx])];
    };
    const polyStr = (vals) => vals.map((v, i) => pt(v, i).map((n) => n.toFixed(1)).join(",")).join(" ");

    const grids = [25, 50, 75, 100].map(
      (lv) => `<polygon points="${polyStr([lv, lv, lv, lv, lv])}" fill="none" stroke="var(--border)" stroke-width="1" />`
    ).join("");
    const spokes = angles.map((a) => `<line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(a)).toFixed(1)}" y2="${(cy + R * Math.sin(a)).toFixed(1)}" stroke="var(--border)" stroke-width="1" />`).join("");
    const lbls = radar.labels.map((lbl, i) => {
      const lx = cx + (R + 22) * Math.cos(angles[i]);
      const ly = cy + (R + 18) * Math.sin(angles[i]);
      return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="var(--text-secondary)" font-size="10.5" font-weight="600">${esc(lbl)}</text>`;
    }).join("");
    const dots = radar.values.map((v, i) => {
      const [x, y] = pt(v, i);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="var(--brand-amber)" stroke="var(--bg-surface)" stroke-width="1.2" />`;
    }).join("");

    return `
      <svg viewBox="0 0 220 206" width="220" height="206" aria-label="五维能力雷达图">
        ${grids}
        ${spokes}
        <polygon points="${polyStr(radar.leagueAvg)}" fill="rgba(148,163,184,0.12)" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="3 3" />
        <polygon points="${polyStr(radar.values)}" fill="rgba(245,166,35,0.24)" stroke="var(--brand-amber)" stroke-width="2" />
        ${dots}
        ${lbls}
      </svg>
      <div style="display:flex; gap:12px; font-size:10.5px; color:var(--text-muted); margin-top:2px;">
        <span><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--brand-amber);margin-right:4px;"></i>个人能力</span>
        <span><i style="display:inline-block;width:10px;height:0;border-top:1.5px dashed var(--text-muted);vertical-align:middle;margin-right:4px;"></i>赛事均值</span>
      </div>`;
  }

  function buildPlayerLookup(players) {
    const byId = new Map();
    const byName = new Map();
    players.forEach((p) => {
      byId.set(p.id, p);
      if (p.shortName) byName.set(p.shortName.trim(), p);
      if (p.wechatName) byName.set(p.wechatName.trim(), p);
    });
    return { byId, byName };
  }

  function computeSummary(players) {
    const totalPrize = players.reduce((s, p) => s + (Number(p.prize) || 0), 0);
    const totalSponsor = players.reduce((s, p) => s + (Number(p.sponsor) || 0), 0);
    const totalProfit = players.reduce((s, p) => s + (Number(p.profit) || 0), 0);
    const totalNetScore = players.reduce((s, p) => s + (Number(p.totalScore) || 0), 0);
    const activePlayers = players.filter((p) => p.matches > 0);
    const positivePlayers = players.filter((p) => p.totalScore > 0);
    const negativePlayers = players.filter((p) => p.totalScore < 0);
    const sponsorPlayers = players.filter((p) => p.sponsor > 0);
    const totalMatchesSlots = players.reduce((s, p) => s + (Number(p.matches) || 0), 0);
    const totalKills = players.reduce((s, p) => s + (Number(p.kills) || 0), 0);
    const totalDoubles = players.reduce((s, p) => s + (Number(p.doubles) || 0), 0);
    const doubleWins = players.reduce((s, p) => s + Math.round((Number(p.doubles) || 0) * (Number(p.doubleSuccessRate) || 0)), 0);
    const pointValue = totalNetScore !== 0 ? totalSponsor / totalNetScore : 0;

    return {
      totalPrize, totalSponsor, totalProfit, totalNetScore,
      activeCount: activePlayers.length,
      inactiveCount: players.length - activePlayers.length,
      positiveCount: positivePlayers.length,
      negativeCount: negativePlayers.length,
      sponsorCount: sponsorPlayers.length,
      sponsorPlayers, totalMatchesSlots, totalKills, totalDoubles, doubleWins, pointValue
    };
  }

  function computeHeroAnalytics() {
    const matchDays = state.data.matchDays || [];
    const heroMap = new Map();
    const playerMap = new Map();
    const duoMap = new Map();
    let totalRecordedPicks = 0;
    let totalGamesWithHeroes = 0;
    let totalGamesAll = 0;

    matchDays.forEach((day) => {
      (day.matches || []).forEach((m) => {
        totalGamesAll++;
        const allP = [...((m.teamA && m.teamA.players) || []), ...((m.teamB && m.teamB.players) || [])];
        let gameHasHero = false;
        allP.forEach((mp) => {
          const hName = String(mp.hero || "").trim();
          if (!hName) return;
          gameHasHero = true;
          totalRecordedPicks++;
          const isWin = mp.result === "胜";
          const k = Number(mp.kills) || 0;
          const d = Number(mp.deaths) || 0;
          const a = Number(mp.assists) || 0;
          const sc = Number(mp.finalScore) || 0;
          const ramp = Number(mp.rampage) || 0;
          const dbl = mp.isDouble ? 1 : 0;

          if (!heroMap.has(hName)) {
            heroMap.set(hName, {
              name: hName,
              picks: 0, wins: 0, losses: 0,
              kills: 0, deaths: 0, assists: 0,
              totalScore: 0, rampages: 0, doubles: 0, doubleWins: 0,
              playerSub: new Map()
            });
          }
          const h = heroMap.get(hName);
          h.picks++;
          if (isWin) h.wins++; else h.losses++;
          h.kills += k; h.deaths += d; h.assists += a;
          h.totalScore += sc; h.rampages += ramp;
          h.doubles += dbl; if (dbl && isWin) h.doubleWins++;

          if (!h.playerSub.has(mp.name)) {
            h.playerSub.set(mp.name, { name: mp.name, picks: 0, wins: 0, losses: 0, kills: 0, deaths: 0, assists: 0 });
          }
          const ps = h.playerSub.get(mp.name);
          ps.picks++; if (isWin) ps.wins++; else ps.losses++;
          ps.kills += k; ps.deaths += d; ps.assists += a;

          if (!playerMap.has(mp.name)) {
            playerMap.set(mp.name, { name: mp.name, totalPicks: 0, wins: 0, losses: 0, heroSub: new Map() });
          }
          const pm = playerMap.get(mp.name);
          pm.totalPicks++; if (isWin) pm.wins++; else pm.losses++;
          if (!pm.heroSub.has(hName)) {
            pm.heroSub.set(hName, { name: hName, picks: 0, wins: 0, losses: 0, kills: 0, deaths: 0, assists: 0 });
          }
          const ph = pm.heroSub.get(hName);
          ph.picks++; if (isWin) ph.wins++; else ph.losses++;
          ph.kills += k; ph.deaths += d; ph.assists += a;

          const duoKey = mp.name + "||" + hName;
          if (!duoMap.has(duoKey)) {
            duoMap.set(duoKey, { playerName: mp.name, heroName: hName, picks: 0, wins: 0, losses: 0, kills: 0, deaths: 0, assists: 0 });
          }
          const duo = duoMap.get(duoKey);
          duo.picks++; if (isWin) duo.wins++; else duo.losses++;
          duo.kills += k; duo.deaths += d; duo.assists += a;
        });
        if (gameHasHero) totalGamesWithHeroes++;
      });
    });

    const heroes = Array.from(heroMap.values()).map((h) => {
      const winRate = h.picks > 0 ? h.wins / h.picks : 0;
      const kda = h.deaths > 0 ? (h.kills + h.assists) / h.deaths : h.kills + h.assists;
      const playersList = Array.from(h.playerSub.values())
        .map((ps) => ({
          name: ps.name,
          picks: ps.picks,
          wins: ps.wins,
          losses: ps.losses,
          kda: ps.deaths > 0 ? (ps.kills + ps.assists) / ps.deaths : ps.kills + ps.assists
        }))
        .sort((a, b) => b.picks - a.picks || b.wins - a.wins || b.kda - a.kda);
      return {
        name: h.name,
        picks: h.picks,
        wins: h.wins,
        losses: h.losses,
        winRate,
        kills: h.kills,
        deaths: h.deaths,
        assists: h.assists,
        avgKills: h.kills / Math.max(1, h.picks),
        avgDeaths: h.deaths / Math.max(1, h.picks),
        avgAssists: h.assists / Math.max(1, h.picks),
        kda,
        avgScore: h.totalScore / Math.max(1, h.picks),
        rampages: h.rampages,
        doubles: h.doubles,
        doubleWins: h.doubleWins,
        players: playersList
      };
    });
    heroes.sort((a, b) => b.picks - a.picks || b.winRate - a.winRate || b.kda - a.kda);

    const byPlayer = new Map();
    playerMap.forEach((pm, pName) => {
      const list = Array.from(pm.heroSub.values())
        .map((ph) => ({
          name: ph.name,
          picks: ph.picks,
          wins: ph.wins,
          losses: ph.losses,
          winRate: ph.picks > 0 ? ph.wins / ph.picks : 0,
          kda: ph.deaths > 0 ? (ph.kills + ph.assists) / ph.deaths : ph.kills + ph.assists
        }))
        .sort((a, b) => b.picks - a.picks || b.wins - a.wins || b.kda - a.kda);
      byPlayer.set(pName, {
        name: pName,
        totalPicks: pm.totalPicks,
        wins: pm.wins,
        losses: pm.losses,
        winRate: pm.totalPicks > 0 ? pm.wins / pm.totalPicks : 0,
        uniqueHeroes: list.length,
        heroes: list
      });
    });

    const duos = Array.from(duoMap.values()).map((d) => ({
      playerName: d.playerName,
      heroName: d.heroName,
      picks: d.picks,
      wins: d.wins,
      losses: d.losses,
      winRate: d.picks > 0 ? d.wins / d.picks : 0,
      kda: d.deaths > 0 ? (d.kills + d.assists) / d.deaths : d.kills + d.assists
    }));
    duos.sort((a, b) => b.picks - a.picks || b.winRate - a.winRate || b.kda - a.kda);

    return { totalRecordedPicks, totalGamesWithHeroes, totalGamesAll, heroes, byPlayer, duos };
  }

  function renderScorePill(val) {
    const n = Number(val) || 0;
    const cls = n > 0 ? "score-pos" : n < 0 ? "score-neg" : "score-zero";
    return `<span class="score-pill num ${cls}">${fmtSigned(n)}</span>`;
  }

  // ==================== HEADER & NAV ====================
  function renderHeaderAndNav(players, summary, heroStats) {
    const meta = state.data.meta || {};
    const matchDays = state.data.matchDays || [];
    const totalGames = matchDays.reduce((s, d) => s + ((d.matches && d.matches.length) || 0), 0);
    const prizes = state.data.prizes || [];
    const ruleSecs = (state.data.rules && state.data.rules.sections) || [];
    const heroCount = heroStats ? heroStats.heroes.length : 0;

    document.getElementById("eventTitle").textContent = meta.title || "我爱小田杯 2.0";
    document.getElementById("metaDate").textContent = meta.latestDate || "2026-12-22";
    document.getElementById("metaSyncedAt").textContent = meta.syncedAt || "本地快照";
    document.getElementById("metaPointVal").textContent = fmtMoney(summary.pointValue);
    if (meta.sourceUrl) {
      document.getElementById("sourceDocLink").href = meta.sourceUrl;
    }

    document.getElementById("navCountScoreboard").textContent = players.length;
    document.getElementById("navCountMatches").textContent = totalGames;
    const navHeroes = document.getElementById("navCountHeroes");
    if (navHeroes) navHeroes.textContent = heroCount;
    document.getElementById("navCountPlayers").textContent = players.length;
    document.getElementById("navCountPrizes").textContent = prizes.length;
    document.getElementById("navCountRules").textContent = ruleSecs.length;

    document.getElementById("modalSyncedAt").textContent = meta.syncedAt || "未知";
    document.getElementById("modalSyncStats").textContent =
      `${players.length} 选手 · ${matchDays.length} 赛日 (${totalGames} 场) · ${heroCount} 英雄 · ${prizes.length} 奖品 · ${ruleSecs.length} 规则章`;
  }

  function switchPage(pageName, updateHash) {
    if (!VALID_PAGES.includes(pageName)) pageName = "scoreboard";
    state.page = pageName;
    if (updateHash) {
      if (window.location.hash !== "#" + pageName) {
        window.location.hash = pageName;
      }
    }
    document.querySelectorAll(".nav-tab").forEach((el) => {
      el.classList.toggle("active", el.dataset.page === pageName);
    });
    document.querySelectorAll(".page-view").forEach((el) => {
      el.classList.toggle("active", el.dataset.pageView === pageName);
    });
    hideTooltip();
    if (updateHash && window.innerWidth <= 720) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ==================== PAGE 1: 积分总看板 ====================
  function renderScoreboardKPI(players, summary, heroStats) {
    const sponsorsText = summary.sponsorPlayers
      .slice()
      .sort((a, b) => b.sponsor - a.sponsor)
      .map((p) => `${p.shortName} ¥${p.sponsor}`)
      .join(" · ");
    const leader = players[0];
    const active = players.filter((p) => p.matches > 0);
    const bestKda = active.slice().sort((a, b) => b.kda - a.kda)[0];

    const hotHeroes = heroStats ? heroStats.heroes : [];
    const kpis = [
      {
        label: "总奖金池 / 赞助总额",
        badge: `${summary.sponsorCount} 位金主`,
        value: fmtMoney(summary.totalSponsor),
        valueClass: "kpi-accent-amber",
        sub: sponsorsText || "暂无赞助记录"
      },
      {
        label: "当前单分价值",
        badge: `净积分 ${fmtNum(summary.totalNetScore, 2)}`,
        value: fmtMoney(summary.pointValue),
        valueClass: "kpi-accent-pos",
        sub: `奖金合计 ${fmtMoney(summary.totalPrize)} · 账面盈亏平衡 ${fmtMoney(summary.totalProfit)}`
      },
      {
        label: "出战活跃度",
        badge: `${fmtPct(summary.activeCount / Math.max(1, players.length))} 参赛 · ${hotHeroes.length} 英雄`,
        value: `${summary.activeCount} / ${players.length}`,
        valueClass: "kpi-accent-info",
        sub: `累计 ${summary.totalMatchesSlots} 人次 · ${summary.totalKills} 击杀 · 双倍 ${summary.totalDoubles} 次（成 ${summary.doubleWins}）`
      },
      {
        label: "当前积分领跑",
        badge: bestKda ? `KDA 王 ${bestKda.shortName} ${fmtNum(bestKda.kda, 2)}` : "",
        value: leader ? `${leader.shortName} (${fmtSigned(leader.totalScore)})` : "-",
        valueClass: "",
        sub: leader ? `暂获预计奖金 ${fmtMoney(leader.prize)} · 胜率 ${fmtPct(leader.winRate)} · KDA ${fmtNum(leader.kda, 2)}` : ""
      }
    ];

    document.getElementById("kpiGrid").innerHTML = kpis
      .map(
        (k) => `
      <div class="kpi-card">
        <div class="kpi-label">
          <span>${esc(k.label)}</span>
          <span style="color:var(--text-muted); font-weight:600;">${esc(k.badge)}</span>
        </div>
        <div class="kpi-value num ${k.valueClass}">${esc(k.value)}</div>
        <div class="kpi-sub" title="${esc(k.sub)}">${esc(k.sub)}</div>
      </div>`
      )
      .join("");
  }

  function renderSpotlight(players) {
    const top4 = players.slice(0, 4);
    document.getElementById("podiumGrid").innerHTML = top4
      .map((p) => {
        const rankCls = p.rank === 1 ? "rank-1" : p.rank === 2 ? "rank-2" : "";
        const rankLabel = p.rank === 1 ? "NO.1" : `T-${p.rank}`;
        return `
        <div class="podium-card ${rankCls}" data-player-id="${p.id}">
          <span class="podium-rank-tag num">${rankLabel}</span>
          ${avatarHtml(p, "podium-avatar")}
          <div class="podium-name" title="${esc(p.shortName)}">${esc(p.shortName)}</div>
          <div class="podium-subname" title="${esc(p.wechatName)}">${esc(p.wechatName)}</div>
          <div class="podium-score-row">
            <span class="podium-score num">${fmtSigned(p.totalScore)}分</span>
            <span class="podium-prize num">${fmtMoney(p.prize)}</span>
          </div>
          <div class="podium-stats num">
            <div>胜率<strong>${fmtPct(p.winRate)}</strong></div>
            <div>战绩<strong>${p.wins}胜${p.losses}负</strong></div>
            <div>KDA<strong>${fmtNum(p.kda, 2)}</strong></div>
          </div>
        </div>`;
      })
      .join("");

    const active = players.filter((p) => p.matches > 0);
    const byKda = active.slice().sort((a, b) => b.kda - a.kda)[0];
    const byKills = active.slice().sort((a, b) => b.kills - a.kills)[0];
    const byAssists = active.slice().sort((a, b) => b.assists - a.assists)[0];
    const bySponsor = players.slice().sort((a, b) => b.sponsor - a.sponsor)[0];
    const byEff = active.slice().sort((a, b) => b.scoreEfficiency - a.scoreEfficiency);
    const effTopVal = byEff[0] ? byEff[0].scoreEfficiency : 0;
    const effWinners = byEff.filter((p) => Math.abs(p.scoreEfficiency - effTopVal) < 1e-6);
    const byDeaths = active.slice().sort((a, b) => b.deaths - a.deaths)[0];

    const honors = [
      { icon: "🎯", label: "KDA 之王", player: byKda ? byKda.shortName : "-", val: byKda ? fmtNum(byKda.kda, 2) : "-", id: byKda ? byKda.id : null },
      { icon: "⚔️", label: "最高击杀", player: byKills ? byKills.shortName : "-", val: byKills ? `${byKills.kills} 杀` : "-", id: byKills ? byKills.id : null },
      { icon: "🤝", label: "助攻之王", player: byAssists ? byAssists.shortName : "-", val: byAssists ? `${byAssists.assists} 助` : "-", id: byAssists ? byAssists.id : null },
      { icon: "💎", label: "最大金主", player: bySponsor && bySponsor.sponsor > 0 ? bySponsor.shortName : "-", val: bySponsor && bySponsor.sponsor > 0 ? fmtMoney(bySponsor.sponsor) : "-", id: bySponsor && bySponsor.sponsor > 0 ? bySponsor.id : null },
      { icon: "🔥", label: "得分效率王", player: effWinners.map((x) => x.shortName).join(" / ") || "-", val: effWinners.length ? `${fmtNum(effTopVal, 2)}/场` : "-", id: effWinners[0] ? effWinners[0].id : null },
      { icon: "💀", label: "阵亡最多", player: byDeaths ? byDeaths.shortName : "-", val: byDeaths ? `${byDeaths.deaths} 死` : "-", id: byDeaths ? byDeaths.id : null }
    ];

    document.getElementById("honorsGrid").innerHTML = honors
      .map(
        (h) => `
      <div class="honor-item" ${h.id != null ? `data-player-id="${h.id}"` : ""}>
        <div class="honor-icon" aria-hidden="true">${h.icon}</div>
        <div class="honor-body">
          <div class="honor-label">${esc(h.label)}</div>
          <div class="honor-player" title="${esc(h.player)}">${esc(h.player)}</div>
        </div>
        <div class="honor-val num">${esc(h.val)}</div>
      </div>`
      )
      .join("");
  }

  // Tooltip helpers
  const tooltipEl = document.getElementById("chartTooltip");
  function showTooltip(e, html) {
    tooltipEl.innerHTML = html;
    tooltipEl.style.display = "block";
    moveTooltip(e);
  }
  function moveTooltip(e) {
    const pad = 14;
    let x = e.clientX + pad;
    let y = e.clientY + pad;
    const rect = tooltipEl.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 10) x = e.clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 10) y = e.clientY - rect.height - pad;
    tooltipEl.style.left = x + "px";
    tooltipEl.style.top = y + "px";
  }
  function hideTooltip() {
    tooltipEl.style.display = "none";
  }

  function renderScoreChart(players) {
    const box = document.getElementById("scoreChartBox");
    const active = players.filter((p) => p.matches > 0);
    if (!active.length) {
      box.innerHTML = `<div style="padding:40px; text-align:center; color:var(--text-muted);">暂无已出战选手数据</div>`;
      return;
    }

    const rowH = 23;
    const padTop = 10;
    const padBot = 24;
    const padLeft = 88;
    const padRight = 132;
    const W = 580;
    const H = padTop + active.length * rowH + padBot;
    const plotW = W - padLeft - padRight;

    const minVal = Math.min(-1, ...active.map((p) => p.totalScore));
    const maxVal = Math.max(3, ...active.map((p) => p.totalScore));
    const plotMin = minVal - 0.35;
    const plotMax = maxVal + 0.35;
    const span = plotMax - plotMin || 1;
    const zeroX = padLeft + ((0 - plotMin) / span) * plotW;

    const ticks = [];
    for (let v = Math.floor(minVal); v <= Math.ceil(maxVal); v++) ticks.push(v);

    const gridSvg = ticks
      .map((v) => {
        const x = padLeft + ((v - plotMin) / span) * plotW;
        const isZero = v === 0;
        return `
        <line x1="${x}" y1="${padTop - 4}" x2="${x}" y2="${H - padBot}"
          stroke="${isZero ? "rgba(148,163,184,0.5)" : "rgba(148,163,184,0.12)"}"
          stroke-width="${isZero ? 1.5 : 1}" ${isZero ? "" : 'stroke-dasharray="3,3"'} />
        <text x="${x}" y="${H - 7}" text-anchor="middle" fill="var(--text-muted)" font-size="11" class="num">${v > 0 ? "+" + v : v}</text>`;
      })
      .join("");

    const barsSvg = active
      .map((p, idx) => {
        const y = padTop + idx * rowH;
        const valX = padLeft + ((p.totalScore - plotMin) / span) * plotW;
        const barX = Math.min(zeroX, valX);
        const barW = Math.max(Math.abs(valX - zeroX), p.totalScore === 0 ? 4 : 6);
        const fill = p.totalScore > 0 ? (p.totalScore >= 3 ? "#f5c451" : "#34d399") : p.totalScore < 0 ? "#f87171" : "#64748b";
        const valColor = p.totalScore > 0 ? "var(--pos)" : p.totalScore < 0 ? "var(--neg)" : "var(--text-muted)";
        const labelText = p.totalScore === 0 ? "0分 · ¥0" : `${fmtSigned(p.totalScore)}分 · ${fmtMoney(p.prize)}`;

        return `
        <g class="bar-row" data-player-id="${p.id}" style="cursor:pointer;">
          <rect x="0" y="${y}" width="${W}" height="${rowH}" fill="${idx % 2 === 0 ? "rgba(148,163,184,0.03)" : "transparent"}" rx="4" />
          <text x="${padLeft - 10}" y="${y + 15}" text-anchor="end" fill="var(--text-primary)" font-size="11.5" font-weight="600">${esc(p.shortName.slice(0, 7))}</text>
          <rect x="${barX}" y="${y + 4}" width="${barW}" height="${rowH - 8}" rx="4" fill="${fill}" opacity="0.92" />
          <text x="${W - 6}" y="${y + 15}" text-anchor="end" fill="${valColor}" font-size="11" font-weight="600" class="num">${esc(labelText)}</text>
        </g>`;
      })
      .join("");

    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block; max-height:385px;">${gridSvg}${barsSvg}</svg>`;

    const playerMap = new Map(players.map((p) => [p.id, p]));
    box.querySelectorAll(".bar-row").forEach((el) => {
      const p = playerMap.get(Number(el.dataset.playerId));
      el.addEventListener("mouseenter", (e) => {
        showTooltip(
          e,
          `<div style="font-weight:700; margin-bottom:4px;">${esc(p.shortName)} <span style="color:#94a3b8; font-weight:400;">(${esc(p.wechatName)})</span></div>
           <div>总分：<strong style="color:${p.totalScore > 0 ? "#34d399" : p.totalScore < 0 ? "#f87171" : "#cbd5e1"}">${fmtSigned(p.totalScore)}</strong></div>
           <div>预计奖金：<strong style="color:#ffb561">${fmtMoney(p.prize)}</strong></div>
           <div>战绩：${p.wins}胜 ${p.losses}负（胜率 ${fmtPct(p.winRate)}）</div>
           <div>KDA：${fmtNum(p.kda, 2)}（${p.kills}/${p.deaths}/${p.assists}）</div>`
        );
      });
      el.addEventListener("mousemove", moveTooltip);
      el.addEventListener("mouseleave", hideTooltip);
      el.addEventListener("click", () => openPlayerModal(p.id));
    });
  }

  function renderKdaChart(players) {
    const box = document.getElementById("kdaChartBox");
    const active = players.filter((p) => p.matches > 0);
    if (!active.length) {
      box.innerHTML = `<div style="padding:40px; text-align:center; color:var(--text-muted);">暂无已出战选手数据</div>`;
      return;
    }

    const W = 500;
    const H = 340;
    const padL = 46;
    const padR = 26;
    const padT = 22;
    const padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxKda = Math.max(13, Math.ceil(Math.max(...active.map((p) => p.kda)) + 1.5));
    const avgKda = active.reduce((s, p) => s + p.kda, 0) / active.length;
    const xOf = (wr) => padL + wr * plotW;
    const yOf = (kda) => padT + plotH - (kda / maxKda) * plotH;

    let grid = "";
    [0, 0.25, 0.5, 0.75, 1].forEach((wr) => {
      const x = xOf(wr);
      grid += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="rgba(148,163,184,${wr === 0.5 ? 0.35 : 0.12})" ${wr === 0.5 ? 'stroke-dasharray="4,4"' : ""} />`;
      grid += `<text x="${x}" y="${H - 18}" text-anchor="middle" fill="var(--text-muted)" font-size="11" class="num">${Math.round(wr * 100)}%</text>`;
    });
    const yStep = maxKda <= 14 ? 3 : 4;
    for (let k = 0; k <= maxKda; k += yStep) {
      const y = yOf(k);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.12)" />`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="var(--text-muted)" font-size="11" class="num">${k}</text>`;
    }

    const avgY = yOf(avgKda);
    grid += `<line x1="${padL}" y1="${avgY}" x2="${W - padR}" y2="${avgY}" stroke="rgba(255,181,97,0.45)" stroke-dasharray="4,4" />`;
    grid += `<text x="${W - padR}" y="${avgY - 5}" text-anchor="end" fill="var(--brand-amber)" font-size="10">均 KDA ${fmtNum(avgKda, 2)}</text>`;
    grid += `<text x="${padL + plotW / 2}" y="${H - 3}" text-anchor="middle" fill="var(--text-secondary)" font-size="11">胜率</text>`;
    grid += `<text x="14" y="${padT + plotH / 2}" text-anchor="middle" fill="var(--text-secondary)" font-size="11" transform="rotate(-90 14 ${padT + plotH / 2})">KDA</text>`;

    const placed = [];
    const pointsSvg = active
      .map((p) => {
        let cx = xOf(p.winRate);
        let cy = yOf(p.kda);
        let dupCount = 0;
        for (const q of placed) {
          if (Math.hypot(q.cx - cx, q.cy - cy) < 13) dupCount++;
        }
        if (dupCount > 0) {
          cx += (dupCount % 2 === 1 ? -1 : 1) * 9;
          cy += dupCount * 7;
        }
        placed.push({ cx, cy });

        const r = 5 + Math.min(5, p.matches * 1.4);
        const fill = p.totalScore > 0 ? "#34d399" : p.totalScore < 0 ? "#f87171" : "#60a5fa";
        const anchor = p.winRate > 0.85 ? "end" : "start";
        const lx = anchor === "end" ? cx - r - 4 : cx + r + 4;
        const ly = cy + (dupCount % 2 === 1 ? -6 : 4);

        return `
        <g class="scatter-pt" data-player-id="${p.id}" style="cursor:pointer;">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" fill-opacity="0.86" stroke="#0b0e14" stroke-width="1.5" />
          <text x="${lx}" y="${ly}" text-anchor="${anchor}" fill="var(--text-primary)" font-size="10.5" font-weight="600">${esc(p.shortName.slice(0, 5))}</text>
        </g>`;
      })
      .join("");

    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block; max-height:385px;">${grid}${pointsSvg}</svg>`;

    const playerMap = new Map(players.map((p) => [p.id, p]));
    box.querySelectorAll(".scatter-pt").forEach((el) => {
      const p = playerMap.get(Number(el.dataset.playerId));
      el.addEventListener("mouseenter", (e) => {
        showTooltip(
          e,
          `<div style="font-weight:700; margin-bottom:4px;">${esc(p.shortName)} <span style="color:#94a3b8; font-weight:400;">(${esc(p.wechatName)})</span></div>
           <div>KDA：<strong style="color:#ffb561">${fmtNum(p.kda, 2)}</strong>（${p.kills}杀 / ${p.deaths}死 / ${p.assists}助）</div>
           <div>胜率：<strong>${fmtPct(p.winRate)}</strong>（${p.wins}胜 ${p.losses}负 · ${p.matches}场）</div>
           <div>总分：<strong>${fmtSigned(p.totalScore)}</strong> · 奖金 ${fmtMoney(p.prize)}</div>`
        );
      });
      el.addEventListener("mousemove", moveTooltip);
      el.addEventListener("mouseleave", hideTooltip);
      el.addEventListener("click", () => openPlayerModal(p.id));
    });
  }

  function renderFilterPills(players, summary) {
    const defs = [
      { key: "all", label: `全部选手 (${players.length})` },
      { key: "active", label: `已出战 (${summary.activeCount})` },
      { key: "positive", label: `正分榜 (${summary.positiveCount})` },
      { key: "negative", label: `负分榜 (${summary.negativeCount})` },
      { key: "inactive", label: `未出战 (${summary.inactiveCount})` },
      { key: "sponsors", label: `赞助金主 (${summary.sponsorCount})` }
    ];
    document.getElementById("filterPills").innerHTML = defs
      .map((d) => `<button class="pill ${state.filter === d.key ? "active" : ""}" data-filter="${d.key}" type="button">${esc(d.label)}</button>`)
      .join("");
  }

  function applyFilterAndSort(players) {
    let list = players.slice();
    if (state.filter === "active") list = list.filter((p) => p.matches > 0);
    else if (state.filter === "positive") list = list.filter((p) => p.totalScore > 0);
    else if (state.filter === "negative") list = list.filter((p) => p.totalScore < 0);
    else if (state.filter === "inactive") list = list.filter((p) => p.matches === 0);
    else if (state.filter === "sponsors") list = list.filter((p) => p.sponsor > 0);

    const q = state.search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.shortName.toLowerCase().includes(q) ||
          p.wechatName.toLowerCase().includes(q) ||
          String(p.id) === q
      );
    }

    const dir = state.sortDir === "asc" ? 1 : -1;
    const key = state.sortKey;
    list.sort((a, b) => {
      let va, vb;
      if (key.startsWith("day:")) {
        const dKey = key.slice(4);
        va = (a.dailyScores && a.dailyScores[dKey]) || 0;
        vb = (b.dailyScores && b.dailyScores[dKey]) || 0;
      } else {
        va = a[key];
        vb = b[key];
      }
      if (typeof va === "string" || typeof vb === "string") {
        return String(va || "").localeCompare(String(vb || ""), "zh-CN") * dir;
      }
      if (va !== vb) return ((Number(va) || 0) - (Number(vb) || 0)) * dir;
      return a.rank - b.rank;
    });
    return list;
  }

  function sortIndicator(key) {
    if (state.sortKey !== key) return `<span class="sort-ind">⇅</span>`;
    return `<span class="sort-ind">${state.sortDir === "asc" ? "▲" : "▼"}</span>`;
  }

  function th(label, key, extraClass) {
    const isSorted = state.sortKey === key ? "sorted" : "";
    return `<th class="sortable ${isSorted} ${extraClass || ""}" data-sort="${esc(key)}">${esc(label)}${sortIndicator(key)}</th>`;
  }

  function renderRankCell(p) {
    const cls = p.rank === 1 ? "top-1" : p.rank === 2 ? "top-2" : p.rank === 3 ? "top-3" : "";
    let deltaHtml = "";
    if (p.rankDelta > 0) deltaHtml = `<span class="rank-delta up num" title="较上一赛日上升 ${p.rankDelta} 名">↑${p.rankDelta}</span>`;
    else if (p.rankDelta < 0) deltaHtml = `<span class="rank-delta down num" title="较上一赛日下降 ${Math.abs(p.rankDelta)} 名">↓${Math.abs(p.rankDelta)}</span>`;
    return `<td class="align-center sticky-rank"><span class="rank-badge num ${cls}">${p.rank}</span>${deltaHtml}</td>`;
  }

  function renderPlayerCell(p) {
    const sponsorBadge = p.sponsor > 0 ? `<span class="sponsor-chip">金主</span>` : "";
    let streakBadge = "";
    if (p.streakCount >= 2) {
      streakBadge = p.streakType === "W"
        ? `<span class="streak-chip hot num">🔥${p.streakCount}连胜</span>`
        : `<span class="streak-chip cold num">🧊${p.streakCount}连败</span>`;
    }
    return `
    <td class="align-left sticky-player">
      <div class="player-cell">
        ${avatarHtml(p, "avatar-sm")}
        <div class="player-names">
          <div class="player-short">${esc(p.shortName)}${sponsorBadge}${streakBadge}</div>
          <div class="player-wx">${esc(p.wechatName)} · #${p.id}</div>
        </div>
      </div>
    </td>`;
  }

  function renderWinRateCell(p) {
    if (p.matches === 0) return `<td class="val-muted num">-</td>`;
    const pct = Math.max(0, Math.min(100, p.winRate * 100));
    return `
    <td class="num">
      <div class="winrate-cell">
        <div class="winrate-track"><div class="winrate-fill" style="width:${pct.toFixed(1)}%"></div></div>
        <span>${fmtPct(p.winRate)}</span>
      </div>
    </td>`;
  }

  function renderKdaCell(p) {
    if (p.matches === 0) return `<td class="val-muted num">-</td>`;
    const cls = p.kda >= 6 ? "kda-god" : p.kda >= 3 ? "kda-good" : p.kda >= 1.5 ? "kda-mid" : "kda-low";
    return `<td class="num"><span class="kda-badge ${cls}">${fmtNum(p.kda, 2)}</span></td>`;
  }

  function renderMoneyCell(val) {
    const cls = val > 0.005 ? "val-pos" : val < -0.005 ? "val-neg" : "val-muted";
    return `<td class="${cls} num">${fmtMoney(val)}</td>`;
  }

  function renderHomeHeroSummary(players, heroStats) {
    const secEl = document.getElementById("homeHeroSection");
    if (!secEl) return;
    const heroesAll = (heroStats && heroStats.heroes) || [];
    if (!heroesAll.length) {
      secEl.style.display = "none";
      return;
    }
    secEl.style.display = "";

    const lookup = buildPlayerLookup(players);
    const popularPool = heroesAll.filter((h) => h.picks >= 2);
    const topPick = heroesAll[0];
    const winKing = (popularPool.length ? popularPool : heroesAll)
      .slice()
      .sort((a, b) => b.winRate - a.winRate || b.picks - a.picks || b.kda - a.kda)[0];
    const kdaKing = heroesAll.slice().sort((a, b) => b.kda - a.kda || b.picks - a.picks)[0];

    const subEl = document.getElementById("homeHeroSub");
    if (subEl) {
      subEl.textContent = `已覆盖 ${heroStats.totalGamesWithHeroes}/${heroStats.totalGamesAll} 场 · ${heroesAll.length} 位英雄`;
    }

    document.getElementById("homeHeroSummaryPills").innerHTML = `
      <div class="home-hero-stat-pill">
        <span class="hsp-label">登场英雄</span>
        <strong class="num kpi-accent-info">${heroesAll.length} 位</strong>
      </div>
      <div class="home-hero-stat-pill" data-jump-hero="${esc(topPick.name)}" style="cursor:pointer;">
        <span class="hsp-label">最热门</span>
        <strong>${esc(topPick.name)} <span class="num val-amber">${topPick.picks}场</span></strong>
      </div>
      <div class="home-hero-stat-pill" data-jump-hero="${esc(winKing.name)}" style="cursor:pointer;">
        <span class="hsp-label">胜率王(≥2场)</span>
        <strong>${esc(winKing.name)} <span class="num val-pos">${fmtPct(winKing.winRate)}</span></strong>
      </div>
      <div class="home-hero-stat-pill" data-jump-hero="${esc(kdaKing.name)}" style="cursor:pointer;">
        <span class="hsp-label">KDA 王</span>
        <strong>${esc(kdaKing.name)} <span class="num val-amber">${fmtNum(kdaKing.kda, 1)}</span></strong>
      </div>`;

    // Top 6 popular heroes cards
    const top6 = heroesAll.slice(0, 6);
    document.getElementById("homeTopHeroesGrid").innerHTML = top6
      .map((h) => {
        const wrPct = (h.winRate * 100).toFixed(0);
        const wrColor = h.winRate >= 0.65 ? "var(--pos)" : h.winRate >= 0.45 ? "var(--brand-amber)" : "var(--neg)";
        return `
        <div class="home-hero-card" data-jump-hero="${esc(h.name)}" title="点击前往英雄分析查看 ${esc(h.name)} 详情">
          <div class="home-hero-card-top">
            ${heroIconHtml(h.name, false)}
            <div style="min-width:0; flex:1;">
              <div class="home-hero-name">${esc(h.name)}</div>
              <div class="home-hero-meta num">${h.picks} 场 · ${h.wins}W-${h.losses}L · KDA ${fmtNum(h.kda, 1)}</div>
            </div>
            <span class="num" style="font-weight:800; font-size:13px; color:${wrColor};">${fmtPct(h.winRate)}</span>
          </div>
          <div class="winrate-track" style="width:100%; height:5px; margin-top:6px;">
            <div class="winrate-fill" style="width:${wrPct}%; background:${wrColor};"></div>
          </div>
        </div>`;
      })
      .join("");

    // Win rate red list (best) & cold list (worst) among picks >= 2
    const pool = popularPool.length >= 3 ? popularPool : heroesAll;
    const redList = pool
      .slice()
      .sort((a, b) => b.winRate - a.winRate || b.picks - a.picks || b.kda - a.kda)
      .slice(0, 3);
    const coldList = pool
      .slice()
      .sort((a, b) => a.winRate - b.winRate || b.picks - a.picks || a.kda - b.kda)
      .slice(0, 3);

    function renderMiniHeroRows(list, accentCls) {
      return list
        .map(
          (h) => `
        <div class="home-hero-mini-row" data-jump-hero="${esc(h.name)}">
          <div class="hero-cell" style="gap:6px; min-width:0;">
            ${heroIconHtml(h.name, true)}
            <span style="font-weight:700; font-size:12.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(h.name)}</span>
          </div>
          <div class="num" style="display:flex; align-items:center; gap:6px; flex-shrink:0; font-size:12px;">
            <span class="val-muted">${h.wins}W-${h.losses}L</span>
            <strong class="${accentCls}">${fmtPct(h.winRate)}</strong>
          </div>
        </div>`
        )
        .join("");
    }

    document.getElementById("homeHeroWinRateSplit").innerHTML = `
      <div class="home-hero-col">
        <div class="home-hero-mini-title val-pos">🔴 胜率红榜 Top 3</div>
        ${renderMiniHeroRows(redList, "val-pos")}
      </div>
      <div class="home-hero-col">
        <div class="home-hero-mini-title val-neg">🧊 慎选黑榜 Top 3</div>
        ${renderMiniHeroRows(coldList, "val-neg")}
      </div>`;

    // Player hero pool depth Top 3
    const poolTop3 = Array.from(heroStats.byPlayer.values())
      .sort((a, b) => b.uniqueHeroes - a.uniqueHeroes || b.totalPicks - a.totalPicks || b.winRate - a.winRate)
      .slice(0, 3);

    document.getElementById("homeHeroPoolTop3").innerHTML = poolTop3
      .map((pp, idx) => {
        const pObj = lookup.byName.get(pp.name);
        return `
        <div class="home-hero-pool-item" ${pObj ? `data-player-id="${pObj.id}"` : ""}>
          <div class="player-cell" style="gap:7px; min-width:0;">
            <span class="rank-badge num ${idx === 0 ? "top-1" : idx === 1 ? "top-2" : "top-3"}">${idx + 1}</span>
            ${avatarHtml(pObj || { name: pp.name }, "avatar-xs")}
            <div style="min-width:0;">
              <div style="font-weight:700; font-size:12.5px;">${esc(pp.name)}</div>
              <div class="num" style="font-size:11px; color:var(--text-muted);">${pp.uniqueHeroes} 英雄 / ${pp.totalPicks} 场</div>
            </div>
          </div>
          <div class="hero-pool-icons">
            ${pp.heroes.slice(0, 4).map((hh) => heroIconHtml(hh.name, true)).join("")}
            ${pp.heroes.length > 4 ? `<span class="val-muted num" style="font-size:10.5px;">+${pp.heroes.length - 4}</span>` : ""}
          </div>
        </div>`;
      })
      .join("");
  }

  // ==================== TREND CHART & SYNERGY PANEL ====================
  function renderTrendChart(players) {
    const pillsEl = document.getElementById("trendPlayerPills");
    const box = document.getElementById("trendChartBox");
    if (!pillsEl || !box) return;

    const active = players.filter((p) => p.matches > 0);
    const days = (state.data.meta && state.data.meta.activeMatchDays) || [];
    if (!active.length || !days.length) {
      pillsEl.innerHTML = "";
      box.innerHTML = `<div style="padding:50px; text-align:center; color:var(--text-muted);">暂无多赛日趋势数据</div>`;
      return;
    }

    if (!state.trendSelectedNames) {
      state.trendSelectedNames = active.slice(0, 6).map((p) => p.shortName);
    }
    const selSet = new Set(state.trendSelectedNames);

    const colorByName = new Map();
    active.forEach((p, idx) => colorByName.set(p.shortName, TREND_COLORS[idx % TREND_COLORS.length]));

    pillsEl.innerHTML = active
      .slice(0, 14)
      .map((p) => {
        const isSel = selSet.has(p.shortName);
        const col = colorByName.get(p.shortName);
        return `<button class="trend-pill ${isSel ? "active" : ""}" data-trend-name="${esc(p.shortName)}" type="button">
          <span class="trend-dot" style="background:${isSel ? col : "var(--text-muted)"};"></span>
          <span>${esc(p.shortName)}</span>
        </button>`;
      })
      .join("");

    const selectedPlayers = active.filter((p) => selSet.has(p.shortName));
    const labels = ["起点", ...days];
    const series = selectedPlayers.map((p) => {
      let acc = 0;
      const pts = [0];
      days.forEach((d) => {
        acc += Number((p.dailyScores && p.dailyScores[d]) || 0);
        pts.push(acc);
      });
      return { player: p, color: colorByName.get(p.shortName), pts };
    });

    const allVals = series.flatMap((s) => s.pts).concat([0]);
    const minV = Math.min(...allVals, -2);
    const maxV = Math.max(...allVals, 4);
    const padV = Math.max(1, (maxV - minV) * 0.14);
    const yMin = Math.floor(minV - padV);
    const yMax = Math.ceil(maxV + padV);

    const W = 560, H = 250, ml = 38, mr = 24, mt = 18, mb = 30;
    const cw = W - ml - mr;
    const ch = H - mt - mb;
    const xOf = (i) => ml + (labels.length > 1 ? (i / (labels.length - 1)) * cw : cw / 2);
    const yOf = (v) => mt + ((yMax - v) / Math.max(1e-6, yMax - yMin)) * ch;

    const yTicks = [];
    const step = Math.max(1, Math.ceil((yMax - yMin) / 5));
    for (let v = Math.ceil(yMin / step) * step; v <= yMax; v += step) yTicks.push(v);
    if (!yTicks.includes(0) && yMin <= 0 && yMax >= 0) yTicks.push(0);

    const gridLines = yTicks
      .map((v) => {
        const y = yOf(v);
        const isZero = v === 0;
        return `<line x1="${ml}" y1="${y.toFixed(1)}" x2="${W - mr}" y2="${y.toFixed(1)}" stroke="${isZero ? "var(--border-strong)" : "var(--border)"}" stroke-width="${isZero ? "1.3" : "1"}" ${isZero ? "" : 'stroke-dasharray="3 3"'} />
        <text x="${ml - 7}" y="${(y + 3).toFixed(1)}" text-anchor="end" fill="var(--text-muted)" font-size="10.5" class="num">${v > 0 ? "+" + v : v}</text>`;
      })
      .join("");

    const xLabels = labels
      .map((lb, i) => `<text x="${xOf(i).toFixed(1)}" y="${H - 9}" text-anchor="middle" fill="var(--text-secondary)" font-size="11">${esc(lb)}</text>`)
      .join("");

    const linesSvg = series
      .map((s) => {
        const dPath = s.pts
          .map((v, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`)
          .join(" ");
        const dots = s.pts
          .map((v, i) => `<circle class="trend-pt" cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="4" fill="${s.color}" stroke="var(--bg-surface)" stroke-width="1.5" data-tname="${esc(s.player.shortName)}" data-tday="${esc(labels[i])}" data-tval="${fmtSigned(v)}" style="cursor:pointer;" />`)
          .join("");
        const lastY = yOf(s.pts[s.pts.length - 1]);
        return `<path d="${dPath}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
          ${dots}
          <text x="${(W - mr + 4).toFixed(1)}" y="${(lastY + 3).toFixed(1)}" fill="${s.color}" font-size="10" font-weight="700">${esc(s.player.shortName.slice(0, 4))}</text>`;
      })
      .join("");

    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="250" style="display:block;">${gridLines}${xLabels}${linesSvg}</svg>`;

    box.querySelectorAll(".trend-pt").forEach((dot) => {
      dot.addEventListener("mouseenter", (e) => {
        showTooltip(e, `<div style="font-weight:800;margin-bottom:3px;">${esc(dot.dataset.tname)}</div><div>赛日：<strong>${esc(dot.dataset.tday)}</strong></div><div>累计积分：<strong class="num">${esc(dot.dataset.tval)} 分</strong></div>`);
      });
      dot.addEventListener("mousemove", moveTooltip);
      dot.addEventListener("mouseleave", hideTooltip);
    });
  }

  function renderSynergyPanel(players, synData) {
    const listEl = document.getElementById("synergyList");
    if (!listEl) return;
    const lookup = buildPlayerLookup(players);

    const togMin2 = synData.together.filter((r) => r.games >= 2);
    const agMin2 = synData.against.filter((r) => r.games >= 2);

    let rows = [];
    if (state.synergyTab === "best") {
      rows = (togMin2.length ? togMin2 : synData.together)
        .slice()
        .sort((a, b) => b.winRate - a.winRate || b.wins - a.wins || b.games - a.games)
        .slice(0, 5);
    } else if (state.synergyTab === "worst") {
      rows = (togMin2.length ? togMin2 : synData.together)
        .slice()
        .sort((a, b) => a.winRate - b.winRate || b.losses - a.losses || b.games - a.games)
        .slice(0, 5);
    } else {
      rows = (agMin2.length ? agMin2 : synData.against)
        .slice()
        .sort((a, b) => b.winRate - a.winRate || b.wins - a.wins || b.games - a.games)
        .slice(0, 5);
    }

    if (!rows.length) {
      listEl.innerHTML = `<div style="padding:28px; text-align:center; color:var(--text-muted); font-size:12.5px;">暂无足够的同场对局统计</div>`;
      return;
    }

    listEl.innerHTML = rows
      .map((r, idx) => {
        const pA = lookup.byName.get(r.a);
        const pB = lookup.byName.get(r.b);
        const isRival = state.synergyTab === "rival";
        const wrCls = state.synergyTab === "worst" ? "val-neg" : "val-pos";
        const connText = isRival ? "压制" : "同队";
        return `
        <div class="synergy-row">
          <div class="synergy-pair">
            <span class="rank-badge num ${idx === 0 ? "top-1" : idx === 1 ? "top-2" : idx === 2 ? "top-3" : ""}">${idx + 1}</span>
            ${avatarHtml(pA || { name: r.a }, "avatar-xs")}
            <span class="synergy-link-name" ${pA ? `data-player-id="${pA.id}"` : ""}>${esc(r.a)}</span>
            <span class="synergy-connector">${connText}</span>
            ${avatarHtml(pB || { name: r.b }, "avatar-xs")}
            <span class="synergy-link-name" ${pB ? `data-player-id="${pB.id}"` : ""}>${esc(r.b)}</span>
          </div>
          <div style="text-align:right; flex-shrink:0;" class="num">
            <div style="font-weight:800; font-size:13.5px;" class="${wrCls}">${fmtPct(r.winRate)}</div>
            <div style="font-size:11px; color:var(--text-muted);">${r.games}场 · ${r.wins}胜${r.losses}负</div>
          </div>
        </div>`;
      })
      .join("");
  }

  function renderTable(allPlayers, summary, heroStats) {
    const list = applyFilterAndSort(allPlayers);
    const thead = document.getElementById("tableHead");
    const tbody = document.getElementById("tableBody");
    const tfoot = document.getElementById("tableFoot");

    document.getElementById("toggleFutureDaysWrap").style.display = state.view === "daily" ? "inline-flex" : "none";

    const activeDays = (state.data.meta && state.data.meta.activeMatchDays) || ["12.22"];
    const latestDay = activeDays[activeDays.length - 1] || "12.22";

    const hStats = heroStats || computeHeroAnalytics();
    if (state.view === "overview") {
      thead.innerHTML = `
      <tr>
        ${th("排名", "rank", "align-center sticky-rank")}
        ${th("选手（简称 / 微信群名）", "shortName", "align-left sticky-player")}
        ${th("总分", "totalScore", "align-center")}
        ${th("胜率", "winRate")}
        ${th("预计奖金", "prize")}
        ${th("赞助", "sponsor")}
        ${th("盈利", "profit")}
        ${th("场次", "matches", "align-center")}
        ${th("双倍", "doubles", "align-center")}
        ${th("得分效率", "scoreEfficiency")}
        ${th("击杀/死亡/助攻", "kills", "align-center")}
        ${th("KDA", "kda")}
        <th class="align-left">常用英雄</th>
        ${th(latestDay + " 分日", "day:" + latestDay, "align-center")}
      </tr>`;

      tbody.innerHTML = !list.length
        ? `<tr><td colspan="14" class="align-center" style="padding:36px; color:var(--text-muted);">未找到匹配的选手</td></tr>`
        : list
            .map((p) => {
              const dayScore = (p.dailyScores && p.dailyScores[latestDay]) || 0;
              const dblText = p.doubles > 0 ? `${p.doubles}次 (${fmtPct(p.doubleSuccessRate)})` : "-";
              const kdaSplit = p.matches > 0 ? `${p.kills} / ${p.deaths} / ${p.assists}` : "-";
              const pPool = hStats && hStats.byPlayer ? hStats.byPlayer.get(p.shortName) : null;
              const heroesCellHtml = pPool && pPool.heroes.length
                ? `<div class="table-heroes-cell" title="${esc(pPool.heroes.map((hh) => `${hh.name}(${hh.wins}W-${hh.losses}L)`).join("、"))}">
                    ${pPool.heroes.slice(0, 3).map((hh) => heroIconHtml(hh.name, true)).join("")}
                    ${pPool.heroes.length > 3 ? `<span class="val-muted num" style="font-size:11px;">+${pPool.heroes.length - 3}</span>` : ""}
                  </div>`
                : `<span class="val-muted">-</span>`;
              return `
              <tr class="${p.matches === 0 ? "inactive-row" : ""}" data-player-id="${p.id}">
                ${renderRankCell(p)}
                ${renderPlayerCell(p)}
                <td class="align-center">${renderScorePill(p.totalScore)}</td>
                ${renderWinRateCell(p)}
                ${renderMoneyCell(p.prize)}
                <td class="${p.sponsor > 0 ? "val-amber" : "val-muted"} num">${p.sponsor > 0 ? fmtMoney(p.sponsor) : "-"}</td>
                ${renderMoneyCell(p.profit)}
                <td class="align-center num">${p.matches > 0 ? `${p.matches} <span class="val-muted">(${p.wins}W-${p.losses}L)</span>` : '<span class="val-muted">0</span>'}</td>
                <td class="align-center num ${p.doubles > 0 && p.doubleSuccessRate === 1 ? "val-pos" : "val-muted"}">${esc(dblText)}</td>
                <td class="num ${p.scoreEfficiency > 0 ? "val-pos" : p.scoreEfficiency < 0 ? "val-neg" : "val-muted"}">${p.matches > 0 ? fmtNum(p.scoreEfficiency, 2) : "-"}</td>
                <td class="align-center num ${p.matches === 0 ? "val-muted" : ""}">${kdaSplit}</td>
                ${renderKdaCell(p)}
                <td class="align-left">${heroesCellHtml}</td>
                <td class="align-center">${renderScorePill(dayScore)}</td>
              </tr>`;
            })
            .join("");

      tfoot.innerHTML = `
      <tr>
        <td class="align-center sticky-rank">合计</td>
        <td class="align-left sticky-player">当前展示 ${list.length} / ${allPlayers.length} 人（总表汇总）</td>
        <td class="align-center num">${fmtSigned(summary.totalNetScore)}</td>
        <td class="val-muted">-</td>
        <td class="val-amber num">${fmtMoney(summary.totalPrize)}</td>
        <td class="val-amber num">${fmtMoney(summary.totalSponsor)}</td>
        <td class="num">${fmtMoney(summary.totalProfit)}</td>
        <td class="align-center num">${summary.totalMatchesSlots} 人次</td>
        <td class="align-center num">${summary.totalDoubles} 次</td>
        <td class="val-muted">-</td>
        <td class="align-center num">${summary.totalKills} 杀</td>
        <td class="val-muted">-</td>
        <td class="align-left num val-muted">${hStats.heroes.length} 英雄</td>
        <td class="align-center num">${fmtSigned(summary.totalNetScore)}</td>
      </tr>`;
    } else if (state.view === "full") {
      thead.innerHTML = `
      <tr class="group-row">
        <th colspan="3">基础信息</th>
        <th colspan="5">核心战绩与资金</th>
        <th colspan="3">积分构成</th>
        <th colspan="7">场次与赛事机制</th>
        <th colspan="4">战斗数据</th>
      </tr>
      <tr>
        ${th("排名", "rank", "align-center sticky-rank")}
        ${th("选手", "shortName", "align-left sticky-player")}
        ${th("序号", "id", "align-center")}
        ${th("胜率", "winRate")}
        ${th("奖金", "prize")}
        ${th("赞助", "sponsor")}
        ${th("盈利", "profit")}
        ${th("总分", "totalScore", "align-center")}
        ${th("比赛分", "matchScore")}
        ${th("赢*4+1分", "win4Plus1")}
        ${th("负*4+1分", "lose4Plus1")}
        ${th("比赛场次", "matches")}
        ${th("胜场次", "wins")}
        ${th("负场次", "losses")}
        ${th("暴走次数", "rampages")}
        ${th("双倍次数", "doubles")}
        ${th("双倍成功率", "doubleSuccessRate")}
        ${th("得分效率", "scoreEfficiency")}
        ${th("击杀", "kills")}
        ${th("死亡", "deaths")}
        ${th("助攻", "assists")}
        ${th("KDA", "kda")}
      </tr>`;

      tbody.innerHTML = list
        .map(
          (p) => `
        <tr class="${p.matches === 0 ? "inactive-row" : ""}" data-player-id="${p.id}">
          ${renderRankCell(p)}
          ${renderPlayerCell(p)}
          <td class="align-center num val-muted">${p.id}</td>
          ${renderWinRateCell(p)}
          ${renderMoneyCell(p.prize)}
          <td class="${p.sponsor > 0 ? "val-amber" : "val-muted"} num">${p.sponsor > 0 ? fmtMoney(p.sponsor) : "-"}</td>
          ${renderMoneyCell(p.profit)}
          <td class="align-center">${renderScorePill(p.totalScore)}</td>
          <td class="num">${fmtNum(p.matchScore, 2)}</td>
          <td class="num val-muted">${fmtNum(p.win4Plus1, 2)}</td>
          <td class="num val-muted">${fmtNum(p.lose4Plus1, 2)}</td>
          <td class="num">${p.matches}</td>
          <td class="num ${p.wins > 0 ? "val-pos" : "val-muted"}">${p.wins}</td>
          <td class="num ${p.losses > 0 ? "val-neg" : "val-muted"}">${p.losses}</td>
          <td class="num ${p.rampages > 0 ? "val-amber" : "val-muted"}">${p.rampages}</td>
          <td class="num">${p.doubles}</td>
          <td class="num ${p.doubles > 0 && p.doubleSuccessRate > 0 ? "val-pos" : "val-muted"}">${p.doubles > 0 ? fmtPct(p.doubleSuccessRate) : "-"}</td>
          <td class="num ${p.scoreEfficiency > 0 ? "val-pos" : p.scoreEfficiency < 0 ? "val-neg" : "val-muted"}">${fmtNum(p.scoreEfficiency, 2)}</td>
          <td class="num">${p.kills}</td>
          <td class="num">${p.deaths}</td>
          <td class="num">${p.assists}</td>
          ${renderKdaCell(p)}
        </tr>`
        )
        .join("");

      tfoot.innerHTML = `
      <tr>
        <td class="align-center sticky-rank">合计</td>
        <td class="align-left sticky-player">总表校验行（原表第 36 行）</td>
        <td class="align-center val-muted">*</td>
        <td class="val-muted">*</td>
        <td class="val-amber num">${fmtMoney(summary.totalPrize)}</td>
        <td class="val-amber num">${fmtMoney(summary.totalSponsor)}</td>
        <td class="num">${fmtMoney(summary.totalProfit)}</td>
        <td class="align-center num">${fmtSigned(summary.totalNetScore)}</td>
        <td colspan="14" class="align-left val-muted" style="font-weight:500;">单分奖金 = 总赞助 ¥${summary.totalSponsor} ÷ 净总分 ${summary.totalNetScore} = ${fmtMoney(summary.pointValue)} / 分</td>
      </tr>`;
    } else {
      const days = state.showFutureDays ? (state.data.meta && state.data.meta.plannedMatchDays) || activeDays : activeDays;
      thead.innerHTML = `
      <tr>
        ${th("排名", "rank", "align-center sticky-rank")}
        ${th("选手", "shortName", "align-left sticky-player")}
        ${th("累计总分", "totalScore", "align-center")}
        ${th("预计奖金", "prize")}
        ${days.map((d) => th(d, "day:" + d, "align-center")).join("")}
      </tr>`;

      tbody.innerHTML = list
        .map(
          (p) => `
        <tr class="${p.matches === 0 ? "inactive-row" : ""}" data-player-id="${p.id}">
          ${renderRankCell(p)}
          ${renderPlayerCell(p)}
          <td class="align-center">${renderScorePill(p.totalScore)}</td>
          ${renderMoneyCell(p.prize)}
          ${days
            .map((d) => {
              const v = (p.dailyScores && p.dailyScores[d]) || 0;
              return `<td class="align-center">${v === 0 ? '<span class="val-muted num">0</span>' : renderScorePill(v)}</td>`;
            })
            .join("")}
        </tr>`
        )
        .join("");

      tfoot.innerHTML = `
      <tr>
        <td class="align-center sticky-rank">合计</td>
        <td class="align-left sticky-player">各比赛日净得分汇总</td>
        <td class="align-center num">${fmtSigned(summary.totalNetScore)}</td>
        <td class="val-amber num">${fmtMoney(summary.totalPrize)}</td>
        ${days
          .map((d) => {
            const sumD = allPlayers.reduce((s, p) => s + ((p.dailyScores && p.dailyScores[d]) || 0), 0);
            return `<td class="align-center num">${sumD === 0 ? '<span class="val-muted">0</span>' : fmtSigned(sumD)}</td>`;
          })
          .join("")}
      </tr>`;
    }
  }

  // ==================== PAGE 2: 比赛明细 ====================
  function renderMatchesPage(players) {
    const matchDays = state.data.matchDays || [];
    const pillsEl = document.getElementById("matchDayPills");
    const kpiEl = document.getElementById("matchDayKpiGrid");
    const gamesEl = document.getElementById("matchGamesContainer");
    const summaryEl = document.getElementById("matchSummaryContainer");

    if (!matchDays.length) {
      pillsEl.innerHTML = `<span class="val-muted">暂无比赛日数据</span>`;
      kpiEl.innerHTML = "";
      gamesEl.innerHTML = `<div class="panel" style="text-align:center; padding:40px; color:var(--text-muted);">暂未录入比赛明细，请运行一键同步脚本更新。</div>`;
      summaryEl.innerHTML = "";
      return;
    }

    if (state.selectedMatchDayIdx >= matchDays.length) state.selectedMatchDayIdx = 0;

    pillsEl.innerHTML = matchDays
      .map(
        (d, idx) => `
      <button class="pill ${idx === state.selectedMatchDayIdx ? "active" : ""}" data-day-idx="${idx}" type="button">
        📅 ${esc(d.dateLabel)}（${d.matchCount} 场）
      </button>`
      )
      .join("");

    const day = matchDays[state.selectedMatchDayIdx];
    const lookup = buildPlayerLookup(players);
    const games = day.matches || [];
    const daySummary = (day.summary || []).slice().sort((a, b) => b.totalScore - a.totalScore || b.wins - a.wins || b.kills - a.kills);

    const dayKills = games.reduce((s, g) => s + (g.teamA.kills || 0) + (g.teamB.kills || 0), 0);
    const dayDoubles = games.reduce((s, g) => s + [...g.teamA.players, ...g.teamB.players].filter((x) => x.isDouble).length, 0);
    const dayDoubleWins = games.reduce((s, g) => s + [...g.teamA.players, ...g.teamB.players].filter((x) => x.isDouble && x.result === "胜").length, 0);
    const mvp = daySummary[0];

    kpiEl.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label"><span>当日对局场次</span><span>${esc(day.dateLabel)}</span></div>
        <div class="kpi-value num kpi-accent-info">${games.length} 场</div>
        <div class="kpi-sub">共 ${daySummary.length} 位选手上场对决</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>当日总人头爆发</span><span>场均 ${fmtNum(dayKills / Math.max(1, games.length), 1)} 杀</span></div>
        <div class="kpi-value num kpi-accent-amber">${dayKills} 击杀</div>
        <div class="kpi-sub">血腥程度拉满的 5v5 内战</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>双倍翻倍战绩</span><span>${dayDoubles > 0 ? fmtPct(dayDoubleWins / dayDoubles) : "0%"} 成功率</span></div>
        <div class="kpi-value num kpi-accent-pos">${dayDoubleWins} 成 / ${dayDoubles - dayDoubleWins} 翻车</div>
        <div class="kpi-sub">当日累计拍下 ${dayDoubles} 次双倍</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>当日得分 MVP</span><span>${mvp ? `${mvp.wins}胜${mvp.losses}负` : ""}</span></div>
        <div class="kpi-value num">${mvp ? `${esc(mvp.name)} (${fmtSigned(mvp.totalScore)})` : "-"}</div>
        <div class="kpi-sub">${mvp ? `战绩 ${mvp.kills}/${mvp.deaths}/${mvp.assists} · 参赛 ${mvp.matches} 场` : ""}</div>
      </div>`;

    gamesEl.style.display = state.matchSubTab === "games" ? "block" : "none";
    summaryEl.style.display = state.matchSubTab === "summary" ? "block" : "none";

    function renderTeamTable(team, mvpName) {
      const teamKills = Math.max(1, team.kills || team.players.reduce((s, x) => s + (Number(x.kills) || 0), 0));
      const teamDmg = team.players.reduce((s, x) => s + (Number(x.heroDamage) || 0), 0);
      const hasDmg = teamDmg > 0;
      return `
      <div class="match-team-col">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong style="font-size:13.5px;">${esc(team.name)}</strong>
          <span class="team-result-badge ${team.result === "胜" ? "win" : "loss"}">${esc(team.result)} · ${team.kills}/${team.deaths}/${team.assists}</span>
        </div>
        <table class="match-mini-table">
          <thead>
            <tr>
              <th>选手 / 英雄${hasDmg ? " / 出装" : ""}</th>
              <th>K / D / A</th>
              <th>${hasDmg ? "伤害 / GPM" : "参战 / 评分"}</th>
              <th>标签</th>
              <th>单场分</th>
            </tr>
          </thead>
          <tbody>
            ${team.players
              .map((mp) => {
                const pObj = lookup.byName.get(mp.name);
                const mvpScore = computeMatchMvpScore(mp, teamKills, teamDmg);
                const isMvp = mp.name === mvpName;
                const kpPct = Math.min(100, Math.round(((mp.kills + mp.assists) / teamKills) * 100));
                const dmgPct = hasDmg ? Math.round(((mp.heroDamage || 0) / teamDmg) * 100) : 0;
                const badges = [];
                if (isMvp) badges.push(`<span class="tag-mvp">👑 MVP</span>`);
                if (mp.isDouble) {
                  badges.push(mp.result === "胜" ? `<span class="tag-double-win">2× 成功</span>` : `<span class="tag-double-loss">2× 翻车</span>`);
                }
                if (mp.rampage > 0) badges.push(`<span class="tag-rampage">暴走×${mp.rampage}</span>`);
                const heroClean = String(mp.hero || "").trim();
                const itemsHtml = Array.isArray(mp.items) && mp.items.length
                  ? `<div class="match-items-row">${mp.items.map((it) => it.slug ? `<img class="dota-item-icon" src="${ITEM_CDN_BASE}${esc(it.slug)}.png" alt="${esc(it.name || it.slug)}" title="${esc(it.name || it.slug)}" loading="lazy" onerror="this.style.display='none'" />` : "").join("")}</div>`
                  : "";
                const metricCell = hasDmg
                  ? `<div class="dmg-bar-wrap num">
                      <div style="font-size:11px;"><strong>${(mp.heroDamage / 1000).toFixed(1)}k</strong> <span class="val-muted">(${dmgPct}%)</span></div>
                      <div class="dmg-bar-track"><div class="dmg-bar-fill" style="width:${Math.min(100, dmgPct * 2.5).toFixed(0)}%"></div></div>
                      <div style="font-size:10px; color:var(--text-muted);">GPM ${mp.gpm || "-"} · 评分 ${mvpScore.toFixed(1)}</div>
                    </div>`
                  : `<div class="dmg-bar-wrap num">
                      <div style="font-size:11px; display:flex; align-items:center; justify-content:space-between; gap:4px;">
                        <span class="val-muted">参战 ${kpPct}%</span>
                        <span class="mvp-score-pill">${mvpScore.toFixed(1)}</span>
                      </div>
                      <div class="dmg-bar-track"><div class="dmg-bar-fill" style="width:${kpPct}%"></div></div>
                    </div>`;
                return `
                <tr ${pObj ? `data-player-id="${pObj.id}"` : ""}>
                  <td>
                    <div class="player-cell" style="gap:8px;">
                      ${avatarHtml(pObj || { name: mp.name }, "avatar-xs")}
                      <div class="match-player-stack">
                        <span style="font-weight:700;">${esc(mp.name)}</span>
                        ${heroClean ? `<span class="match-hero-line">${heroIconHtml(heroClean, true)}<span>${esc(heroClean)}</span></span>` : ""}
                        ${itemsHtml}
                      </div>
                    </div>
                  </td>
                  <td class="num">${mp.kills} / ${mp.deaths} / ${mp.assists}</td>
                  <td>${metricCell}</td>
                  <td>${badges.join(" ") || '<span class="val-muted">-</span>'}</td>
                  <td>${renderScorePill(mp.finalScore)}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>`;
    }

    gamesEl.innerHTML = games
      .map((g) => {
        const totK = Math.max(1, (g.teamA.kills || 0) + (g.teamB.kills || 0));
        const pctA = ((g.teamA.kills || 0) / totK) * 100;
        const aWin = g.teamA.result === "胜";

        // 计算单场 MVP（优先胜方最高综合评分）
        const winTeam = aWin ? g.teamA : g.teamB;
        const winKills = Math.max(1, winTeam.kills || 0);
        const winDmg = (winTeam.players || []).reduce((s, x) => s + (Number(x.heroDamage) || 0), 0);
        let mvpName = "";
        let bestSc = -1;
        (winTeam.players || []).forEach((mp) => {
          const sc = computeMatchMvpScore(mp, winKills, winDmg);
          if (sc > bestSc) { bestSc = sc; mvpName = mp.name; }
        });

        const metaExtra = [
          g.duration ? `时长 ${g.duration}` : "",
          g.matchId ? `Match #${g.matchId}` : ""
        ].filter(Boolean).join(" · ");

        const bans = (g.picksBans || []).filter((pb) => !pb.isPick);
        const banStripHtml = bans.length
          ? `<div class="match-ban-strip">
              <strong style="color:var(--neg);">🚫 本场禁用 (${bans.length})：</strong>
              ${bans.map((b) => `<span class="ban-hero-chip">${heroIconHtml(b.hero, true)}<span>${esc(b.hero)}</span></span>`).join("")}
            </div>`
          : "";

        return `
        <article class="match-card">
          <div class="match-banner">
            <div class="match-team-head">
              <span class="team-result-badge ${aWin ? "win" : "loss"}">${esc(g.teamA.result)}</span>
              <div>
                <div style="font-size:15px; font-weight:800;">${esc(g.teamA.name)}</div>
                <div style="font-size:12px; color:var(--text-muted);" class="num">助攻 ${g.teamA.assists} · 阵亡 ${g.teamA.deaths}</div>
              </div>
            </div>

            <div class="match-vs-center">
              <div class="match-title-tag">${esc(day.dateLabel)} · 第 ${g.matchNo} 场（${esc(g.label)}）${metaExtra ? ` · ${esc(metaExtra)}` : ""}</div>
              <div class="match-kill-score num">
                <span class="${aWin ? "val-pos" : "val-neg"}">${g.teamA.kills}</span>
                <span style="color:var(--text-muted); margin:0 6px; font-size:18px;">:</span>
                <span class="${!aWin ? "val-pos" : "val-neg"}">${g.teamB.kills}</span>
              </div>
              <div class="kill-bar">
                <div class="kill-bar-a" style="width:${pctA.toFixed(1)}%; background:${aWin ? "var(--pos)" : "var(--neg)"};"></div>
                <div class="kill-bar-b" style="width:${(100 - pctA).toFixed(1)}%; background:${!aWin ? "var(--pos)" : "var(--neg)"};"></div>
              </div>
            </div>

            <div class="match-team-head right">
              <div>
                <div style="font-size:15px; font-weight:800;">${esc(g.teamB.name)}</div>
                <div style="font-size:12px; color:var(--text-muted);" class="num">助攻 ${g.teamB.assists} · 阵亡 ${g.teamB.deaths}</div>
              </div>
              <span class="team-result-badge ${!aWin ? "win" : "loss"}">${esc(g.teamB.result)}</span>
            </div>
          </div>

          <div class="match-teams-grid">
            ${renderTeamTable(g.teamA, mvpName)}
            ${renderTeamTable(g.teamB, mvpName)}
          </div>
          ${banStripHtml}
        </article>`;
      })
      .join("");

    summaryEl.innerHTML = `
      <div class="table-panel">
        <div class="table-toolbar">
          <h3 class="panel-title" style="margin:0;">📋 ${esc(day.dateLabel)} 当日选手战绩汇总（${daySummary.length} 人）</h3>
          <span class="panel-sub">同步自原表右侧当日汇总区</span>
        </div>
        <div class="table-wrap">
          <table class="board-table">
            <thead>
              <tr>
                <th class="align-left">选手</th>
                <th class="align-center">当日总分</th>
                <th>比赛分</th>
                <th>场次</th>
                <th>胜 / 负</th>
                <th>双倍(成/次)</th>
                <th>暴走</th>
                <th class="align-center">击杀 / 死亡 / 助攻</th>
                <th>当日 KDA</th>
              </tr>
            </thead>
            <tbody>
              ${daySummary
                .map((s) => {
                  const pObj = lookup.byName.get(s.name);
                  const kda = s.deaths > 0 ? (s.kills + s.assists) / s.deaths : s.kills + s.assists;
                  return `
                  <tr ${pObj ? `data-player-id="${pObj.id}"` : ""}>
                    <td class="align-left">
                      <div class="player-cell">
                        ${avatarHtml(pObj || { name: s.name }, "avatar-sm")}
                        <div class="player-names">
                          <div class="player-short">${esc(s.name)}</div>
                          <div class="player-wx">${pObj ? esc(pObj.wechatName) : ""}</div>
                        </div>
                      </div>
                    </td>
                    <td class="align-center">${renderScorePill(s.totalScore)}</td>
                    <td class="num">${fmtNum(s.matchScore, 2)}</td>
                    <td class="num">${s.matches}</td>
                    <td class="num"><span class="val-pos">${s.wins}W</span> - <span class="val-neg">${s.losses}L</span></td>
                    <td class="num">${s.doubles > 0 ? `${s.doubleWins} / ${s.doubles}` : '<span class="val-muted">-</span>'}</td>
                    <td class="num ${s.rampages > 0 ? "val-amber" : "val-muted"}">${s.rampages}</td>
                    <td class="align-center num">${s.kills} / ${s.deaths} / ${s.assists}</td>
                    <td class="num"><span class="kda-badge ${kda >= 6 ? "kda-god" : kda >= 3 ? "kda-good" : "kda-mid"}">${fmtNum(kda, 2)}</span></td>
                  </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  // ==================== PAGE 2.5: 英雄分析 ====================
  function renderHeroesPage(players, heroStats) {
    const kpiEl = document.getElementById("heroKpiGrid");
    const spotEl = document.getElementById("heroSpotlightGrid");
    const leadersEl = document.getElementById("heroPoolLeadersGrid");
    const filterPillsEl = document.getElementById("heroFilterPills");
    const playerSelectEl = document.getElementById("heroPlayerFilter");
    const theadEl = document.getElementById("heroTableHead");
    const tbodyEl = document.getElementById("heroTableBody");
    const poolGridEl = document.getElementById("playerHeroPoolGrid");
    const covNoteEl = document.getElementById("heroCoverageNote");
    if (!kpiEl) return;

    const lookup = buildPlayerLookup(players);
    const heroesAll = heroStats.heroes || [];

    if (covNoteEl) {
      covNoteEl.textContent = heroStats.totalGamesWithHeroes < heroStats.totalGamesAll
        ? `已录入英雄 ${heroStats.totalGamesWithHeroes} / ${heroStats.totalGamesAll} 场 · 共 ${heroStats.totalRecordedPicks} 人次`
        : `全量覆盖 ${heroStats.totalGamesWithHeroes} 场 · 共 ${heroStats.totalRecordedPicks} 人次`;
    }

    if (!heroesAll.length) {
      kpiEl.innerHTML = `<div class="kpi-card" style="grid-column:1/-1;"><div class="kpi-label"><span>英雄分析</span></div><div class="kpi-value">暂无英雄记录</div><div class="kpi-sub">在腾讯文档比赛明细 M 列录入英雄名并同步后自动展示</div></div>`;
      spotEl.innerHTML = "";
      leadersEl.innerHTML = "";
      filterPillsEl.innerHTML = "";
      theadEl.innerHTML = "";
      tbodyEl.innerHTML = "";
      poolGridEl.innerHTML = "";
      return;
    }

    const mostPicked = heroesAll[0];
    const popularPool = heroesAll.filter((h) => h.picks >= 2);
    const winRateKing = (popularPool.length ? popularPool : heroesAll)
      .slice()
      .sort((a, b) => b.winRate - a.winRate || b.picks - a.picks || b.kda - a.kda)[0];
    const kdaKing = heroesAll.slice().sort((a, b) => b.kda - a.kda || b.picks - a.picks)[0];
    const killKing = heroesAll.slice().sort((a, b) => b.avgKills - a.avgKills || b.picks - a.picks)[0];
    const assistKing = heroesAll.slice().sort((a, b) => b.avgAssists - a.avgAssists || b.picks - a.picks)[0];
    const coldHero = (popularPool.length ? popularPool : heroesAll)
      .slice()
      .sort((a, b) => a.winRate - b.winRate || b.picks - a.picks || a.kda - b.kda)[0];
    const topDuo = heroStats.duos[0];

    kpiEl.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label"><span>登场英雄总数</span><span>${heroStats.totalGamesWithHeroes} 场 / ${heroStats.totalRecordedPicks} 人次</span></div>
        <div class="kpi-value num kpi-accent-info">${heroesAll.length} 位英雄</div>
        <div class="kpi-sub">平均每场登场 ${fmtNum(heroesAll.length / Math.max(1, heroStats.totalGamesWithHeroes), 1)} 位不重复英雄</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>最热门英雄</span><span>登场率 ${fmtPct(mostPicked.picks / Math.max(1, heroStats.totalGamesWithHeroes))}</span></div>
        <div class="kpi-value" style="display:flex; align-items:center; gap:8px;">${heroIconHtml(mostPicked.name, false)}<span>${esc(mostPicked.name)}</span></div>
        <div class="kpi-sub">出场 ${mostPicked.picks} 次 · ${mostPicked.wins}胜${mostPicked.losses}负（${fmtPct(mostPicked.winRate)}）· KDA ${fmtNum(mostPicked.kda, 2)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>胜率之王（${popularPool.length ? "≥2场" : "全英雄"}）</span><span>${winRateKing.wins}W-${winRateKing.losses}L</span></div>
        <div class="kpi-value kpi-accent-pos" style="display:flex; align-items:center; gap:8px;">${heroIconHtml(winRateKing.name, false)}<span>${esc(winRateKing.name)} · ${fmtPct(winRateKing.winRate)}</span></div>
        <div class="kpi-sub">场均 ${fmtNum(winRateKing.avgKills, 1)}/${fmtNum(winRateKing.avgDeaths, 1)}/${fmtNum(winRateKing.avgAssists, 1)} · KDA ${fmtNum(winRateKing.kda, 2)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>最高 KDA 英雄</span><span>出场 ${kdaKing.picks} 次</span></div>
        <div class="kpi-value kpi-accent-amber" style="display:flex; align-items:center; gap:8px;">${heroIconHtml(kdaKing.name, false)}<span>${esc(kdaKing.name)} (${fmtNum(kdaKing.kda, 2)})</span></div>
        <div class="kpi-sub">战绩 ${kdaKing.wins}胜${kdaKing.losses}负 · 场均 ${fmtNum(kdaKing.avgKills, 1)}/${fmtNum(kdaKing.avgDeaths, 1)}/${fmtNum(kdaKing.avgAssists, 1)}</div>
      </div>`;

    const spotCards = [
      {
        title: "🔥 最热门 Pick",
        hero: mostPicked.name,
        val: `${mostPicked.picks} 场`,
        sub: `${mostPicked.wins}W-${mostPicked.losses}L · ${fmtPct(mostPicked.winRate)}`
      },
      {
        title: "🏆 上分密码",
        hero: winRateKing.name,
        val: fmtPct(winRateKing.winRate),
        sub: `${winRateKing.wins}胜${winRateKing.losses}负 · KDA ${fmtNum(winRateKing.kda, 2)}`
      },
      {
        title: "⚔️ 场均击杀王",
        hero: killKing.name,
        val: `${fmtNum(killKing.avgKills, 1)} 杀`,
        sub: `场均 ${fmtNum(killKing.avgKills, 1)}/${fmtNum(killKing.avgDeaths, 1)}/${fmtNum(killKing.avgAssists, 1)}`
      },
      {
        title: "🤝 场均助攻王",
        hero: assistKing.name,
        val: `${fmtNum(assistKing.avgAssists, 1)} 助`,
        sub: `KDA ${fmtNum(assistKing.kda, 2)} · ${assistKing.wins}W-${assistKing.losses}L`
      },
      topDuo
        ? {
            title: "💎 绝活王组合",
            hero: topDuo.heroName,
            val: `${topDuo.playerName}`,
            sub: `${topDuo.picks}场 ${topDuo.wins}W-${topDuo.losses}L · KDA ${fmtNum(topDuo.kda, 2)}`,
            playerId: lookup.byName.get(topDuo.playerName) ? lookup.byName.get(topDuo.playerName).id : null
          }
        : null,
      coldHero
        ? {
            title: "🧊 慎选预警",
            hero: coldHero.name,
            val: fmtPct(coldHero.winRate),
            sub: `${coldHero.picks}场 ${coldHero.wins}W-${coldHero.losses}L · KDA ${fmtNum(coldHero.kda, 2)}`
          }
        : null
    ].filter(Boolean);

    spotEl.innerHTML = spotCards
      .map(
        (c) => `
      <div class="honor-item" ${c.playerId ? `data-player-id="${c.playerId}"` : 'style="cursor:default;"'}>
        ${heroIconHtml(c.hero, false)}
        <div class="honor-body">
          <div class="honor-title">${esc(c.title)}</div>
          <div class="honor-player">${esc(c.hero)}</div>
          <div style="font-size:11px; color:var(--text-muted);">${esc(c.sub)}</div>
        </div>
        <div class="honor-val num">${esc(c.val)}</div>
      </div>`
      )
      .join("");

    // 选手英雄海深度 Top 6
    const playerPools = Array.from(heroStats.byPlayer.values()).sort(
      (a, b) => b.uniqueHeroes - a.uniqueHeroes || b.totalPicks - a.totalPicks || b.winRate - a.winRate
    );

    leadersEl.innerHTML = playerPools
      .slice(0, 6)
      .map((pp, idx) => {
        const pObj = lookup.byName.get(pp.name);
        return `
        <div class="hero-pool-leader-row" ${pObj ? `data-player-id="${pObj.id}"` : ""}>
          <div class="player-cell" style="gap:8px;">
            <span class="rank-badge num ${idx === 0 ? "top-1" : idx === 1 ? "top-2" : idx === 2 ? "top-3" : ""}">${idx + 1}</span>
            ${avatarHtml(pObj || { name: pp.name }, "avatar-xs")}
            <div>
              <div style="font-weight:700; font-size:13px;">${esc(pp.name)}</div>
              <div style="font-size:11px; color:var(--text-muted);" class="num">${pp.uniqueHeroes} 英雄 / ${pp.totalPicks} 场 · ${pp.wins}W-${pp.losses}L</div>
            </div>
          </div>
          <div class="hero-pool-icons">
            ${pp.heroes.slice(0, 5).map((hh) => heroIconHtml(hh.name, true)).join("")}
            ${pp.heroes.length > 5 ? `<span class="val-muted num" style="font-size:11px;">+${pp.heroes.length - 5}</span>` : ""}
          </div>
        </div>`;
      })
      .join("");

    // 选手下拉筛选项（保持当前选中值）
    const activePlayerNames = playerPools.map((pp) => pp.name);
    if (state.heroPlayer !== "all" && !activePlayerNames.includes(state.heroPlayer)) {
      state.heroPlayer = "all";
    }
    playerSelectEl.innerHTML =
      `<option value="all">全部选手 (${activePlayerNames.length} 人)</option>` +
      activePlayerNames
        .map((n) => {
          const pp = heroStats.byPlayer.get(n);
          return `<option value="${esc(n)}" ${state.heroPlayer === n ? "selected" : ""}>${esc(n)} (${pp.uniqueHeroes} 英雄 / ${pp.totalPicks} 场)</option>`;
        })
        .join("");

    // 根据选中的选手动态构建待展示的英雄行
    let workingHeroes = heroesAll;
    if (state.heroPlayer !== "all") {
      const pp = heroStats.byPlayer.get(state.heroPlayer);
      if (pp) {
        workingHeroes = pp.heroes.map((ph) => {
          const globalH = heroesAll.find((x) => x.name === ph.name);
          return {
            name: ph.name,
            picks: ph.picks,
            wins: ph.wins,
            losses: ph.losses,
            winRate: ph.winRate,
            avgKills: (globalH && ph.picks === globalH.picks) ? globalH.avgKills : 0,
            avgDeaths: (globalH && ph.picks === globalH.picks) ? globalH.avgDeaths : 0,
            avgAssists: (globalH && ph.picks === globalH.picks) ? globalH.avgAssists : 0,
            kda: ph.kda,
            avgScore: globalH ? globalH.avgScore : 0,
            players: [{ name: state.heroPlayer, picks: ph.picks, wins: ph.wins, losses: ph.losses, kda: ph.kda }],
            _playerOnly: true
          };
        });
        // 精确计算该选手该英雄的场均 K/D/A
        workingHeroes.forEach((wh) => {
          let tk = 0, td = 0, ta = 0, ts = 0, cnt = 0;
          (state.data.matchDays || []).forEach((day) => {
            (day.matches || []).forEach((m) => {
              [...(m.teamA.players || []), ...(m.teamB.players || [])].forEach((mp) => {
                if (mp.name === state.heroPlayer && String(mp.hero || "").trim() === wh.name) {
                  tk += Number(mp.kills) || 0;
                  td += Number(mp.deaths) || 0;
                  ta += Number(mp.assists) || 0;
                  ts += Number(mp.finalScore) || 0;
                  cnt++;
                }
              });
            });
          });
          if (cnt > 0) {
            wh.avgKills = tk / cnt;
            wh.avgDeaths = td / cnt;
            wh.avgAssists = ta / cnt;
            wh.avgScore = ts / cnt;
          }
        });
      }
    }

    const cntPopular = workingHeroes.filter((h) => h.picks >= 2).length;
    const cntPerfect = workingHeroes.filter((h) => h.winRate >= 0.999).length;
    const cntCold = workingHeroes.filter((h) => h.winRate < 0.5).length;

    const pillDefs = [
      { key: "all", label: `全部英雄 (${workingHeroes.length})` },
      { key: "popular", label: `热门 ≥2场 (${cntPopular})` },
      { key: "perfect", label: `100% 胜率 (${cntPerfect})` },
      { key: "cold", label: `胜率 <50% (${cntCold})` }
    ];

    filterPillsEl.innerHTML = pillDefs
      .map((f) => `<button class="pill ${state.heroFilter === f.key ? "active" : ""}" data-hero-filter="${f.key}" type="button">${esc(f.label)}</button>`)
      .join("");

    let filtered = workingHeroes.slice();
    if (state.heroFilter === "popular") filtered = filtered.filter((h) => h.picks >= 2);
    else if (state.heroFilter === "perfect") filtered = filtered.filter((h) => h.winRate >= 0.999);
    else if (state.heroFilter === "cold") filtered = filtered.filter((h) => h.winRate < 0.5);

    const q = state.heroSearch.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.players.some((pl) => pl.name.toLowerCase().includes(q))
      );
    }

    const dir = state.heroSortDir === "asc" ? 1 : -1;
    filtered.sort((a, b) => {
      const k = state.heroSortKey;
      if (k === "name") return a.name.localeCompare(b.name, "zh-CN") * dir;
      const diff = (Number(a[k]) || 0) - (Number(b[k]) || 0);
      if (Math.abs(diff) > 1e-9) return diff * dir;
      return b.picks - a.picks || b.winRate - a.winRate || b.kda - a.kda;
    });

    function heroTh(key, label, align) {
      const active = state.heroSortKey === key;
      const arrow = active ? (state.heroSortDir === "asc" ? "▲" : "▼") : "⇅";
      return `<th class="sortable ${active ? "sort-active" : ""} ${align || ""}" data-hero-sort="${key}">${esc(label)}<span class="sort-arrow">${arrow}</span></th>`;
    }

    theadEl.innerHTML = `<tr>
      ${heroTh("name", "英雄", "align-left")}
      ${heroTh("picks", "出场次数", "align-center")}
      ${heroTh("winRate", "胜率 (胜-负)", "align-center")}
      ${heroTh("kda", "场均 KDA", "")}
      ${heroTh("avgKills", "场均 K / D / A", "align-center")}
      ${heroTh("avgScore", "场均得分", "align-center")}
      <th class="align-left">使用选手（点击看详情）</th>
    </tr>`;

    if (!filtered.length) {
      tbodyEl.innerHTML = `<tr><td colspan="7" class="align-center" style="padding:32px; color:var(--text-muted);">未找到符合条件的英雄记录</td></tr>`;
    } else {
      tbodyEl.innerHTML = filtered
        .map((h) => {
          const wrPct = (h.winRate * 100).toFixed(0);
          const wrColor = h.winRate >= 0.65 ? "var(--pos)" : h.winRate >= 0.45 ? "var(--brand-amber)" : "var(--neg)";
          const kdaCls = h.kda >= 6 ? "kda-god" : h.kda >= 3 ? "kda-good" : "kda-mid";
          const playerTagsHtml = h.players
            .map((pl) => {
              const pObj = lookup.byName.get(pl.name);
              const wlCls = pl.wins > pl.losses ? "val-pos" : pl.wins < pl.losses ? "val-neg" : "val-muted";
              return `<span class="hero-player-tag" ${pObj ? `data-player-id="${pObj.id}"` : ""}>
                <span>${esc(pl.name)}</span>
                <span class="tag-wl num ${wlCls}">${pl.wins}W-${pl.losses}L</span>
              </span>`;
            })
            .join("");

          return `
          <tr style="cursor:default;">
            <td class="align-left">
              <div class="hero-cell">
                ${heroIconHtml(h.name, false)}
                <strong style="font-size:13.5px;">${esc(h.name)}</strong>
              </div>
            </td>
            <td class="align-center num"><strong>${h.picks}</strong> <span class="val-muted" style="font-size:11px;">(${fmtPct(h.picks / Math.max(1, heroStats.totalGamesWithHeroes))})</span></td>
            <td class="align-center">
              <div class="winrate-cell" style="justify-content:center;">
                <span class="num" style="min-width:44px; font-weight:700; color:${wrColor};">${fmtPct(h.winRate)}</span>
                <div class="winrate-bar"><div class="winrate-fill" style="width:${wrPct}%; background:${wrColor};"></div></div>
                <span class="num val-muted" style="font-size:11px;">${h.wins}W-${h.losses}L</span>
              </div>
            </td>
            <td class="num"><span class="kda-badge ${kdaCls}">${fmtNum(h.kda, 2)}</span></td>
            <td class="align-center num">${fmtNum(h.avgKills, 1)} / ${fmtNum(h.avgDeaths, 1)} / ${fmtNum(h.avgAssists, 1)}</td>
            <td class="align-center">${renderScorePill(h.avgScore)}</td>
            <td class="align-left"><div class="hero-player-tags">${playerTagsHtml}</div></td>
          </tr>`;
        })
        .join("");
    }

    // 联赛 BP（禁选）趋势 & 高危绝活预警
    renderHeroBpPanel(players, heroStats);

    // 底部：全员英雄池一览
    poolGridEl.innerHTML = playerPools
      .map((pp) => {
        const pObj = lookup.byName.get(pp.name);
        return `
        <article class="hero-pool-card" ${pObj ? `data-player-id="${pObj.id}"` : ""}>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <div class="player-cell" style="gap:8px;">
              ${avatarHtml(pObj || { name: pp.name }, "avatar-sm")}
              <div>
                <div style="font-weight:800; font-size:14px;">${esc(pp.name)}</div>
                <div style="font-size:11px; color:var(--text-muted);" class="num">${pp.uniqueHeroes} 英雄 · ${pp.wins}W-${pp.losses}L (${fmtPct(pp.winRate)})</div>
              </div>
            </div>
            ${pObj ? renderScorePill(pObj.totalScore) : ""}
          </div>
          <div class="hero-pool-chips">
            ${pp.heroes
              .map((hh) => {
                const wlCls = hh.wins > hh.losses ? "val-pos" : hh.wins < hh.losses ? "val-neg" : "val-muted";
                return `<span class="hero-pool-chip" title="${esc(hh.name)} · KDA ${fmtNum(hh.kda, 2)}">
                  ${heroIconHtml(hh.name, true)}
                  <span>${esc(hh.name)}</span>
                  <span class="chip-meta num ${wlCls}">${hh.picks > 1 ? `${hh.picks}场 ` : ""}${hh.wins}W-${hh.losses}L</span>
                </span>`;
              })
              .join("")}
          </div>
        </article>`;
      })
      .join("");
  }

  function renderHeroBpPanel(players, heroStats) {
    const bodyEl = document.getElementById("heroBpBody");
    const statusEl = document.getElementById("heroBpStatus");
    if (!bodyEl) return;

    const lookup = buildPlayerLookup(players);
    const bpMap = new Map();
    let bpGames = 0;

    (state.data.matchDays || []).forEach((d) => {
      (d.matches || []).forEach((m) => {
        const pbs = m.picksBans || [];
        if (pbs.length) {
          bpGames++;
          pbs.forEach((pb) => {
            const hn = String(pb.hero || "").trim();
            if (!hn) return;
            if (!bpMap.has(hn)) bpMap.set(hn, { name: hn, bans: 0, picks: 0 });
            const row = bpMap.get(hn);
            if (pb.isPick) row.picks++; else row.bans++;
          });
        }
      });
    });

    // 高危绝活针对预警（无论是否有 Ban 数据都自动生效）
    const highThreatDuos = (heroStats.duos || [])
      .filter((d) => d.wins >= 1 && (d.picks >= 2 || d.kda >= 8))
      .sort((a, b) => b.wins - a.wins || b.winRate - a.winRate || b.kda - a.kda)
      .slice(0, 6);

    const threatHtml = `
      <div>
        <div class="home-hero-mini-title" style="margin-bottom:8px;">⚠️ 赛前 Ban 位预警（高威胁绝活组合）</div>
        <div class="bp-alert-grid">
          ${highThreatDuos
            .map((d) => {
              const pObj = lookup.byName.get(d.playerName);
              return `
              <div class="bp-alert-card" ${pObj ? `data-player-id="${pObj.id}"` : ""}>
                <div class="hero-cell" style="gap:7px; min-width:0;">
                  ${heroIconHtml(d.heroName, true)}
                  <div style="min-width:0;">
                    <div style="font-weight:700; font-size:12.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(d.playerName)} · ${esc(d.heroName)}</div>
                    <div style="font-size:11px; color:var(--text-muted);" class="num">${d.wins}胜${d.losses}负 · KDA ${fmtNum(d.kda, 1)}</div>
                  </div>
                </div>
                <span class="tag-double-loss" style="flex-shrink:0;">建议针对</span>
              </div>`;
            })
            .join("")}
        </div>
      </div>`;

    if (bpGames > 0) {
      if (statusEl) statusEl.textContent = `已接入 League 20770 官方 BP 数据（覆盖 ${bpGames} 场联赛）`;
      const topBp = Array.from(bpMap.values())
        .map((r) => Object.assign({}, r, { total: r.bans + r.picks, rate: (r.bans + r.picks) / bpGames }))
        .sort((a, b) => b.total - a.total || b.bans - a.bans)
        .slice(0, 6);
      const bpLeftHtml = `
        <div>
          <div class="home-hero-mini-title" style="margin-bottom:8px;">🚫 League 20770 官方 BP 总率 Top 6</div>
          <div class="synergy-list">
            ${topBp
              .map(
                (r) => `
              <div class="synergy-row" style="padding:7px 10px;">
                <div class="hero-cell">${heroIconHtml(r.name, true)}<strong>${esc(r.name)}</strong></div>
                <div class="num" style="font-size:12px;">
                  <span class="val-neg">Ban ${r.bans}</span> · <span class="val-pos">Pick ${r.picks}</span> · <strong class="val-amber">BP率 ${fmtPct(r.rate)}</strong>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>`;
      bodyEl.innerHTML = `<div class="bp-layout">${bpLeftHtml}${threatHtml}</div>`;
    } else {
      if (statusEl) statusEl.textContent = `League 20770 首场联赛开打后自动解锁官方 Ban 率榜 · 当前展示高危绝活与热门 Pick 预警`;
      const topPickBp = (heroStats.heroes || []).slice(0, 6);
      const bpLeftHtml = `
        <div>
          <div class="home-hero-mini-title" style="margin-bottom:8px;">🔥 当前热门 Pick 趋势 Top 6（联赛开打后叠加 Ban 率）</div>
          <div class="synergy-list">
            ${topPickBp
              .map(
                (h) => `
              <div class="synergy-row" style="padding:7px 10px;">
                <div class="hero-cell">${heroIconHtml(h.name, true)}<strong>${esc(h.name)}</strong></div>
                <div class="num" style="font-size:12px;">
                  <span>登场 ${h.picks} 场 (${fmtPct(h.picks / Math.max(1, heroStats.totalGamesWithHeroes))})</span> ·
                  <strong class="${h.winRate >= 0.5 ? "val-pos" : "val-neg"}">${fmtPct(h.winRate)} 胜率</strong>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>`;
      bodyEl.innerHTML = `<div class="bp-layout">${bpLeftHtml}${threatHtml}</div>`;
    }
  }

  // ==================== PAGE 3: 运动员介绍 ====================
  function renderRosterPage(players, summary, heroStats) {
    const filterDefs = [
      { key: "all", label: `全部运动员 (${players.length})` },
      { key: "active", label: `已出战 (${summary.activeCount})` },
      { key: "inactive", label: `待首秀 (${summary.inactiveCount})` },
      { key: "sponsors", label: `赛事金主 (${summary.sponsorCount})` }
    ];

    document.getElementById("rosterFilterPills").innerHTML = filterDefs
      .map((f) => `<button class="pill ${state.rosterFilter === f.key ? "active" : ""}" data-roster-filter="${f.key}" type="button">${esc(f.label)}</button>`)
      .join("");

    let list = players.slice();
    if (state.rosterFilter === "active") list = list.filter((p) => p.matches > 0);
    else if (state.rosterFilter === "inactive") list = list.filter((p) => p.matches === 0);
    else if (state.rosterFilter === "sponsors") list = list.filter((p) => p.sponsor > 0);

    const q = state.rosterSearch.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.shortName.toLowerCase().includes(q) ||
          p.wechatName.toLowerCase().includes(q) ||
          (p.bio || "").toLowerCase().includes(q) ||
          String(p.id) === q
      );
    }

    if (state.rosterSort === "id") list.sort((a, b) => a.id - b.id);
    else if (state.rosterSort === "rank") list.sort((a, b) => a.rank - b.rank || a.id - b.id);
    else if (state.rosterSort === "kda") list.sort((a, b) => b.kda - a.kda || b.matches - a.matches);
    else if (state.rosterSort === "matches") list.sort((a, b) => b.matches - a.matches || b.totalScore - a.totalScore);

    const grid = document.getElementById("rosterGrid");
    if (!list.length) {
      grid.innerHTML = `<div class="panel" style="grid-column:1/-1; text-align:center; padding:36px; color:var(--text-muted);">未找到匹配的运动员</div>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const rankCls = p.rank === 1 ? "top-1" : p.rank === 2 ? "top-2" : p.rank === 3 ? "top-3" : "";
        const pPool = heroStats && heroStats.byPlayer ? heroStats.byPlayer.get(p.shortName) : null;
        const topHeroesHtml = pPool && pPool.heroes.length
          ? `<div class="roster-heroes-row">
              ${pPool.heroes
                .slice(0, 3)
                .map(
                  (hh) => `<span class="hero-badge-inline" title="${esc(hh.name)} · ${hh.wins}W-${hh.losses}L">
                    ${heroIconHtml(hh.name, true)}
                    <span>${esc(hh.name)}</span>
                    <span class="num ${hh.wins > hh.losses ? "val-pos" : hh.wins < hh.losses ? "val-neg" : "val-muted"}" style="font-size:10.5px;">${hh.wins}W-${hh.losses}L</span>
                  </span>`
                )
                .join("")}
            </div>`
          : "";
        return `
        <article class="roster-card" data-player-id="${p.id}">
          <div class="roster-head">
            ${avatarHtml(p, "roster-avatar")}
            <div style="min-width:0; flex:1;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <strong style="font-size:15.5px;">${esc(p.shortName)}</strong>
                <span class="rank-badge num ${rankCls}">#${p.id} · 第${p.rank}名</span>
                ${p.sponsor > 0 ? `<span class="sponsor-chip">金主 ¥${p.sponsor}</span>` : ""}
              </div>
              <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">微信群名：${esc(p.wechatName)}</div>
            </div>
          </div>

          <div class="roster-bio-box">
            <span class="roster-bio-tag">💬 小田的评价</span>
            ${esc(p.bio || "暂无评语")}
          </div>

          ${topHeroesHtml}

          <div class="roster-stats-bar num">
            <div>总分<strong class="${p.totalScore > 0 ? "val-pos" : p.totalScore < 0 ? "val-neg" : ""}">${fmtSigned(p.totalScore)}</strong></div>
            <div>胜率<strong>${p.matches > 0 ? fmtPct(p.winRate) : "-"}</strong></div>
            <div>KDA<strong>${p.matches > 0 ? fmtNum(p.kda, 2) : "-"}</strong></div>
            <div>场次<strong>${p.matches} 场</strong></div>
          </div>
        </article>`;
      })
      .join("");
  }

  // ==================== PAGE 4: 奖品一览 ====================
  function renderPrizesPage(players, summary) {
    const prizes = state.data.prizes || [];
    const cashItems = prizes.filter((pr) => /元/.test(pr.name));
    const physicalItems = prizes.filter((pr) => !/元/.test(pr.name));

    document.getElementById("prizesKpiGrid").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label"><span>现金总奖池</span><span>${cashItems.length} 笔赞助</span></div>
        <div class="kpi-value num kpi-accent-amber">${fmtMoney(summary.totalSponsor)}</div>
        <div class="kpi-sub">活动结束后按最终积分权重结算</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>重磅实物大奖</span><span>小田赞助</span></div>
        <div class="kpi-value kpi-accent-pos">罗技 GPW4 × 10</div>
        <div class="kpi-sub">活跃度前10名（需 ≥20把且 ≥15天）</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>神秘加码奖品</span><span>lvlv 赞助</span></div>
        <div class="kpi-value kpi-accent-info">很多奖品</div>
        <div class="kpi-sub">赛程期间陆续揭晓，欢迎继续赞助</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label"><span>当前单分价值</span><span>净积分 ${fmtNum(summary.totalNetScore, 2)}</span></div>
        <div class="kpi-value num">${fmtMoney(summary.pointValue)}</div>
        <div class="kpi-sub">当前正分榜首可分得 ${fmtMoney(players[0] ? players[0].prize : 0)}</div>
      </div>`;

    document.getElementById("prizeCardsList").innerHTML = prizes
      .map((pr, idx) => {
        const isFeatured = idx === 0 || /1000/.test(pr.name);
        const icon = /鼠标|GPW/i.test(pr.name) ? "🖱️" : /元/.test(pr.name) ? "💵" : "🎁";
        return `
        <div class="prize-item-card ${isFeatured ? "featured" : ""}">
          <div>
            <div class="prize-title">
              <span>${icon} ${esc(pr.name)}</span>
              ${pr.quantity ? `<span class="prize-qty-badge">${esc(pr.quantity)}</span>` : ""}
            </div>
            <div class="prize-method">${esc(pr.method || "待赛事组公布发放细则")}</div>
          </div>
          <span class="prize-sponsor-tag">赞助人：${esc(pr.sponsor || "赛事组")}</span>
        </div>`;
      })
      .join("");

    // GPW4 活跃度追踪（取前12名活跃选手）
    const activeRanked = players
      .slice()
      .sort((a, b) => b.matches - a.matches || (b.activeDays || 0) - (a.activeDays || 0) || b.totalScore - a.totalScore)
      .slice(0, 12);

    document.getElementById("gpwProgressList").innerHTML = activeRanked
      .map((p, idx) => {
        const days = p.activeDays || Object.values(p.dailyScores || {}).filter((v) => v !== 0).length || (p.matches > 0 ? 1 : 0);
        const mPct = Math.min(100, (p.matches / 20) * 100);
        const dPct = Math.min(100, (days / 15) * 100);
        const inTop10 = idx < 10;
        return `
        <div class="gpw-row" data-player-id="${p.id}">
          <div class="player-cell" style="gap:8px;">
            <span class="rank-badge num ${inTop10 ? "top-2" : ""}">${idx + 1}</span>
            ${avatarHtml(p, "avatar-xs")}
            <span style="font-weight:700; overflow:hidden; text-overflow:ellipsis;">${esc(p.shortName)}</span>
          </div>
          <div class="prog-wrap">
            <div class="prog-label num"><span>场次进度</span><strong>${p.matches} / 20 把</strong></div>
            <div class="prog-track"><div class="prog-fill-m" style="width:${mPct.toFixed(1)}%"></div></div>
          </div>
          <div class="prog-wrap">
            <div class="prog-label num"><span>参赛日进度</span><strong>${days} / 15 天</strong></div>
            <div class="prog-track"><div class="prog-fill-d" style="width:${dPct.toFixed(1)}%"></div></div>
          </div>
        </div>`;
      })
      .join("");

    // 现金奖池赞助与实时分配
    const sponsors = players.filter((p) => p.sponsor > 0).sort((a, b) => b.sponsor - a.sponsor);
    const nonZeroPrize = players.filter((p) => Math.abs(p.prize) > 0.01);

    document.getElementById("cashPoolBreakdown").innerHTML = `
      <div class="cash-grid">
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div style="font-size:13px; font-weight:700; color:var(--text-secondary);">赞助商贡献明细（合计 ${fmtMoney(summary.totalSponsor)}）</div>
          ${sponsors
            .map((sp) => {
              const share = (sp.sponsor / Math.max(1, summary.totalSponsor)) * 100;
              return `
              <div class="honor-item" data-player-id="${sp.id}">
                ${avatarHtml(sp, "avatar-sm")}
                <div class="honor-body">
                  <div class="honor-player">${esc(sp.shortName)} <span style="color:var(--text-muted); font-weight:400;">(${esc(sp.wechatName)})</span></div>
                  <div class="prog-track" style="margin-top:6px;"><div class="prog-fill-d" style="width:${share.toFixed(1)}%"></div></div>
                </div>
                <div style="text-align:right;" class="num">
                  <div class="honor-val">${fmtMoney(sp.sponsor)}</div>
                  <div style="font-size:11px; color:var(--text-muted);">${share.toFixed(1)}%</div>
                </div>
              </div>`;
            })
            .join("")}
        </div>

        <div class="table-wrap">
          <table class="board-table">
            <thead>
              <tr>
                <th class="align-left">选手</th>
                <th class="align-center">当前总分</th>
                <th>预计奖金</th>
                <th>已赞助</th>
                <th>当前净盈利</th>
              </tr>
            </thead>
            <tbody>
              ${nonZeroPrize
                .map(
                  (p) => `
                <tr data-player-id="${p.id}">
                  <td class="align-left">
                    <div class="player-cell">
                      ${avatarHtml(p, "avatar-xs")}
                      <span style="font-weight:700;">${esc(p.shortName)}</span>
                    </div>
                  </td>
                  <td class="align-center">${renderScorePill(p.totalScore)}</td>
                  ${renderMoneyCell(p.prize)}
                  <td class="num ${p.sponsor > 0 ? "val-amber" : "val-muted"}">${p.sponsor > 0 ? fmtMoney(p.sponsor) : "-"}</td>
                  ${renderMoneyCell(p.profit)}
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  // ==================== PAGE 5: 赛事规则 ====================
  function renderRulesPage() {
    const rules = state.data.rules || {};
    const sections = rules.sections || [];

    const quickCards = [
      { val: "+1", cls: "val-pos", title: "普通胜场", desc: "获胜基础分" },
      { val: "0", cls: "val-muted", title: "普通负场", desc: "败方不扣分" },
      { val: "+1", cls: "val-pos", title: "当日4连胜/负", desc: "连胜连败均有奖" },
      { val: "+1", cls: "val-amber", title: "单场暴走", desc: "上限 +1 / 把" },
      { val: "+2 / -1", cls: "val-amber", title: "每日双倍", desc: "赛前房间内宣言" },
      { val: "+1", cls: "kpi-accent-info", title: "神级操作", desc: "≥5人同意认可" },
      { val: "-3", cls: "val-neg", title: "违规嘲讽", desc: "两次直接886" }
    ];

    document.getElementById("ruleQuickGrid").innerHTML = quickCards
      .map(
        (c) => `
      <div class="rule-quick-card">
        <div class="rule-quick-val num ${c.cls}">${esc(c.val)}</div>
        <div class="rule-quick-title">${esc(c.title)}</div>
        <div class="rule-quick-desc">${esc(c.desc)}</div>
      </div>`
      )
      .join("");

    document.getElementById("ruleJumpPills").innerHTML = sections
      .map((sec, idx) => `<button class="pill" data-rule-jump="rule-sec-${idx}" type="button">${esc(sec.title)}</button>`)
      .join("");

    document.getElementById("rulesSections").innerHTML = sections
      .map(
        (sec, idx) => `
      <article class="rule-section-card" id="rule-sec-${idx}">
        <h3 class="rule-section-title">${esc(sec.title)}</h3>
        <div class="rule-items-list">
          ${(sec.items || [])
            .map(
              (item) => `
            <div class="rule-row">
              <div class="rule-code num">${esc(item.code)}</div>
              <div class="rule-label">${esc(item.label)}</div>
              <div class="rule-lines">
                ${(item.lines || []).map((ln) => `<p>${esc(ln)}</p>`).join("")}
              </div>
            </div>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");

    const discEl = document.getElementById("rulesDisclaimer");
    discEl.textContent = rules.disclaimer || "";
    discEl.style.display = rules.disclaimer ? "block" : "none";
  }

  // ==================== PLAYER DETAIL MODAL ====================
  function getPlayerMatchHistory(shortName) {
    const history = [];
    const days = state.data.matchDays || [];
    days.forEach((d) => {
      (d.matches || []).forEach((m) => {
        const inA = (m.teamA.players || []).find((x) => x.name === shortName);
        const inB = (m.teamB.players || []).find((x) => x.name === shortName);
        const found = inA || inB;
        if (found) {
          history.push({
            dateLabel: d.dateLabel,
            matchLabel: m.label,
            teamName: inA ? m.teamA.name : m.teamB.name,
            scoreStr: `${m.teamA.kills}:${m.teamB.kills}`,
            hero: String(found.hero || "").trim(),
            result: found.result,
            kills: found.kills,
            deaths: found.deaths,
            assists: found.assists,
            isDouble: found.isDouble,
            rampage: found.rampage,
            finalScore: found.finalScore
          });
        }
      });
    });
    return history;
  }

  function openPlayerModal(playerId) {
    const players = computeEnrichedPlayers();
    const p = players.find((x) => x.id === Number(playerId));
    if (!p) return;

    document.getElementById("playerModalHeader").innerHTML = `
      ${avatarHtml(p, "detail-avatar")}
      <div style="flex:1; min-width:0;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <h2 id="playerModalTitle" style="margin:0; font-size:20px;">${esc(p.shortName)}</h2>
          <span class="rank-badge ${p.rank === 1 ? "top-1" : p.rank === 2 ? "top-2" : p.rank === 3 ? "top-3" : ""}">第 ${p.rank} 名</span>
          ${p.streakCount >= 2 ? (p.streakType === "W" ? `<span class="streak-chip hot num">🔥${p.streakCount}连胜</span>` : `<span class="streak-chip cold num">🧊${p.streakCount}连败</span>`) : ""}
          ${p.sponsor > 0 ? `<span class="sponsor-chip">赛事赞助商 ${fmtMoney(p.sponsor)}</span>` : ""}
          <button class="btn-link" id="btnPlayerPoster" data-poster-player="${p.id}" type="button" style="margin-left:auto;">📸 生成战绩海报</button>
        </div>
        <div style="color:var(--text-secondary); font-size:13px; margin-top:3px;">
          微信群名：${esc(p.wechatName)} · 选手序号 #${p.id} · 综合战力 <strong class="num val-amber">${computePlayerPower(p)}</strong>
        </div>
      </div>`;

    const history = getPlayerMatchHistory(p.shortName);
    const heroStats = computeHeroAnalytics();
    const pHeroPool = heroStats.byPlayer.get(p.shortName);
    const synData = computeSynergyAndRivals();
    const psyn = getPersonalSynergy(p.shortName, synData);
    const radar = computePlayerRadar(p, players, heroStats);

    const bioBlock = p.bio
      ? `<div class="roster-bio-box" style="margin-bottom:14px;"><span class="roster-bio-tag">💬 小田的评价</span>${esc(p.bio)}</div>`
      : "";

    const radarAndSynergyHtml = p.matches > 0
      ? `<div class="modal-analytics-grid">
          <div class="radar-box">
            <div style="font-size:12px; font-weight:700; color:var(--text-secondary); margin-bottom:2px;">🕸️ 五维能力雷达图</div>
            ${renderRadarSvg(radar)}
          </div>
          <div class="personal-synergy-box">
            <div style="font-size:12px; font-weight:700; color:var(--text-secondary);">🤝 个人羁绊与克星档案</div>
            <div class="psyn-grid">
              <div class="psyn-card">
                <div class="psyn-label">💎 最佳拍档（同队）</div>
                <div class="psyn-val val-pos">${psyn.bestMate ? `${esc(psyn.bestMate.partner)} <span class="num" style="font-size:11.5px;">${fmtPct(psyn.bestMate.winRate)} (${psyn.bestMate.wins}W-${psyn.bestMate.losses}L)</span>` : '<span class="val-muted">暂无</span>'}</div>
              </div>
              <div class="psyn-card">
                <div class="psyn-label">💀 毒奶队友（同队）</div>
                <div class="psyn-val val-neg">${psyn.worstMate ? `${esc(psyn.worstMate.partner)} <span class="num" style="font-size:11.5px;">${fmtPct(psyn.worstMate.winRate)} (${psyn.worstMate.wins}W-${psyn.worstMate.losses}L)</span>` : '<span class="val-muted">暂无</span>'}</div>
              </div>
              <div class="psyn-card">
                <div class="psyn-label">🎯 最爱打的对手</div>
                <div class="psyn-val val-pos">${psyn.favTarget ? `${esc(psyn.favTarget.opp)} <span class="num" style="font-size:11.5px;">${fmtPct(psyn.favTarget.winRate)} (${psyn.favTarget.wins}W-${psyn.favTarget.losses}L)</span>` : '<span class="val-muted">暂无</span>'}</div>
              </div>
              <div class="psyn-card">
                <div class="psyn-label">🛡️ 最大天敌克星</div>
                <div class="psyn-val val-neg">${psyn.nemesis ? `${esc(psyn.nemesis.opp)} <span class="num" style="font-size:11.5px;">${fmtPct(psyn.nemesis.winRate)} (${psyn.nemesis.wins}W-${psyn.nemesis.losses}L)</span>` : '<span class="val-muted">暂无</span>'}</div>
              </div>
            </div>
            <div style="font-size:11px; color:var(--text-muted); margin-top:auto;">
              优先统计同场 ≥2 场组合，数据随赛程自动更新。
            </div>
          </div>
        </div>`
      : "";

    const poolStripHtml = pHeroPool && pHeroPool.heroes.length
      ? `<div style="margin-bottom:14px; background:var(--bg-surface-2); border:1px solid var(--border); border-radius:12px; padding:10px 14px;">
          <div style="font-size:12px; font-weight:700; margin-bottom:8px; color:var(--text-secondary);">🦸 英雄池记录（共使用 ${pHeroPool.uniqueHeroes} 位不同英雄 · ${pHeroPool.totalPicks} 场）</div>
          <div class="hero-pool-chips">
            ${pHeroPool.heroes
              .map(
                (hh) => `<span class="hero-pool-chip">
                  ${heroIconHtml(hh.name, true)}
                  <span>${esc(hh.name)}</span>
                  <span class="chip-meta num ${hh.wins > hh.losses ? "val-pos" : hh.wins < hh.losses ? "val-neg" : "val-muted"}">${hh.wins}W-${hh.losses}L · KDA ${fmtNum(hh.kda, 1)}</span>
                </span>`
              )
              .join("")}
          </div>
        </div>`
      : "";

    const historyHtml = history.length
      ? `
      <div style="margin-top:14px; background:var(--bg-surface-2); border:1px solid var(--border); border-radius:12px; padding:12px 14px;">
        <div style="font-size:12.5px; font-weight:700; margin-bottom:8px; color:var(--text-secondary);">⚔️ 历史单场战绩（共 ${history.length} 场）</div>
        <table class="match-mini-table">
          <thead>
            <tr>
              <th>赛日 / 场次</th>
              <th>英雄</th>
              <th>胜负</th>
              <th>K / D / A</th>
              <th>机制</th>
              <th>单场分</th>
            </tr>
          </thead>
          <tbody>
            ${history
              .map(
                (h) => `
              <tr style="cursor:default;">
                <td>${esc(h.dateLabel)} · ${esc(h.matchLabel)} <span class="val-muted">(${esc(h.teamName)})</span></td>
                <td>${h.hero ? `<span class="hero-cell" style="gap:5px;">${heroIconHtml(h.hero, true)}<span>${esc(h.hero)}</span></span>` : '<span class="val-muted">-</span>'}</td>
                <td><span class="team-result-badge ${h.result === "胜" ? "win" : "loss"}">${esc(h.result)}</span></td>
                <td class="num">${h.kills} / ${h.deaths} / ${h.assists}</td>
                <td>${h.isDouble ? (h.result === "胜" ? '<span class="tag-double-win">双倍✓</span>' : '<span class="tag-double-loss">双倍✗</span>') : '<span class="val-muted">-</span>'}</td>
                <td>${renderScorePill(h.finalScore)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`
      : "";

    document.getElementById("playerModalBody").innerHTML = `
      ${bioBlock}
      ${radarAndSynergyHtml}
      ${poolStripHtml}
      <div class="detail-grid">
        <div class="detail-stat">
          <div class="detail-stat-label">累计总分</div>
          <div class="detail-stat-val num ${p.totalScore > 0 ? "val-pos" : p.totalScore < 0 ? "val-neg" : ""}">${fmtSigned(p.totalScore)} 分</div>
        </div>
        <div class="detail-stat">
          <div class="detail-stat-label">预计奖金</div>
          <div class="detail-stat-val num val-amber">${fmtMoney(p.prize)}</div>
        </div>
        <div class="detail-stat">
          <div class="detail-stat-label">净盈利（奖金-赞助）</div>
          <div class="detail-stat-val num ${p.profit > 0 ? "val-pos" : p.profit < 0 ? "val-neg" : ""}">${fmtMoney(p.profit, true)}</div>
        </div>
        <div class="detail-stat">
          <div class="detail-stat-label">胜率 / 战绩</div>
          <div class="detail-stat-val num">${p.matches > 0 ? `${fmtPct(p.winRate)} (${p.wins}W-${p.losses}L)` : "未出战"}</div>
        </div>
        <div class="detail-stat">
          <div class="detail-stat-label">KDA（击杀/死亡/助攻）</div>
          <div class="detail-stat-val num">${p.matches > 0 ? `${fmtNum(p.kda, 2)} <span style="font-size:12px; color:var(--text-muted); font-weight:600;">(${p.kills}/${p.deaths}/${p.assists})</span>` : "-"}</div>
        </div>
        <div class="detail-stat">
          <div class="detail-stat-label">得分效率 / 双倍</div>
          <div class="detail-stat-val num">${p.matches > 0 ? `${fmtNum(p.scoreEfficiency, 2)}/场` : "-"} <span style="font-size:12px; color:var(--text-muted); font-weight:600;">· 双倍${p.doubles}次(${fmtPct(p.doubleSuccessRate)})</span></div>
        </div>
      </div>
      ${historyHtml}`;

    document.getElementById("playerModal").classList.add("open");
    const posterBtn = document.getElementById("btnPlayerPoster");
    if (posterBtn) {
      posterBtn.addEventListener("click", () => generatePlayerPoster(p.id));
    }
  }

  // ==================== BALANCED 5V5 TEAM BALANCER ====================
  function openBalancerModal() {
    const players = computeEnrichedPlayers();
    if (state.balancerSelectedIds.size === 0) {
      // 默认选中最近一场对局的 10 人（不足 10 人则补积分前 10）
      selectLastMatch10(players);
    }
    renderBalancerPicker(players);
    if (state.balancerSelectedIds.size === 10) {
      solveAndRenderBalancer(players);
    } else {
      document.getElementById("balancerResults").innerHTML = `<div style="text-align:center; padding:18px; color:var(--text-muted); font-size:13px;">请选择刚好 10 位选手后点击「⚡ 生成最优分队方案」</div>`;
    }
    document.getElementById("balancerModal").classList.add("open");
  }

  function selectLastMatch10(players) {
    state.balancerSelectedIds.clear();
    const lookup = buildPlayerLookup(players);
    const days = state.data.matchDays || [];
    const lastDay = days[days.length - 1];
    const lastGame = lastDay && lastDay.matches && lastDay.matches[lastDay.matches.length - 1];
    if (lastGame) {
      [...(lastGame.teamA.players || []), ...(lastGame.teamB.players || [])].forEach((mp) => {
        const pObj = lookup.byName.get(mp.name);
        if (pObj && state.balancerSelectedIds.size < 10) state.balancerSelectedIds.add(pObj.id);
      });
    }
    if (state.balancerSelectedIds.size < 10) {
      players.forEach((p) => {
        if (state.balancerSelectedIds.size < 10) state.balancerSelectedIds.add(p.id);
      });
    }
  }

  function renderBalancerPicker(players) {
    const grid = document.getElementById("balancerPickerGrid");
    const counter = document.getElementById("balancerCounter");
    if (!grid || !counter) return;

    counter.textContent = `已选 ${state.balancerSelectedIds.size} / 10 人`;
    counter.style.color = state.balancerSelectedIds.size === 10 ? "var(--pos)" : "var(--brand-amber)";

    const sorted = players.slice().sort((a, b) => (b.matches > 0 ? 1 : 0) - (a.matches > 0 ? 1 : 0) || a.rank - b.rank || a.id - b.id);
    grid.innerHTML = sorted
      .map((p) => {
        const sel = state.balancerSelectedIds.has(p.id);
        const pwr = computePlayerPower(p);
        return `
        <button class="bal-pick-btn ${sel ? "selected" : ""}" data-bal-pid="${p.id}" type="button">
          ${avatarHtml(p, "avatar-xs")}
          <div style="min-width:0; flex:1;">
            <div style="font-weight:700; font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(p.shortName)}</div>
            <div class="num" style="font-size:10.5px; color:var(--text-muted);">战力 ${pwr} · ${p.matches > 0 ? fmtPct(p.winRate) : "首秀"}</div>
          </div>
        </button>`;
      })
      .join("");
  }

  function solveAndRenderBalancer(players) {
    const resEl = document.getElementById("balancerResults");
    if (!resEl) return;
    if (state.balancerSelectedIds.size !== 10) {
      resEl.innerHTML = `<div style="text-align:center; padding:18px; color:var(--neg); font-size:13px;">当前已选 ${state.balancerSelectedIds.size} 人，请刚好选择 10 位选手再分队！</div>`;
      return;
    }

    const pool = players
      .filter((p) => state.balancerSelectedIds.has(p.id))
      .map((p) => Object.assign({}, p, { power: computePlayerPower(p) }));

    // 穷举全部 C(10,5)/2 = 126 种唯一 5v5 分队（固定第 0 号选手在天辉）
    const totalPower = pool.reduce((s, p) => s + p.power, 0);
    const combos = [];
    for (let a = 1; a < 10; a++) {
      for (let b = a + 1; b < 10; b++) {
        for (let c = b + 1; c < 10; c++) {
          for (let d = c + 1; d < 10; d++) {
            const t1Idx = new Set([0, a, b, c, d]);
            const team1 = [];
            const team2 = [];
            pool.forEach((p, idx) => (t1Idx.has(idx) ? team1.push(p) : team2.push(p)));
            const sum1 = team1.reduce((s, p) => s + p.power, 0);
            const sum2 = totalPower - sum1;
            const diff = Math.abs(sum1 - sum2);
            // 同队高分选手分布方差惩罚，防止"1带4"极端格局
            const max1 = Math.max(...team1.map((x) => x.power));
            const max2 = Math.max(...team2.map((x) => x.power));
            const spreadPenalty = Math.abs(max1 - max2) * 0.15;
            combos.push({
              team1: team1.sort((x, y) => y.power - x.power),
              team2: team2.sort((x, y) => y.power - x.power),
              sum1,
              sum2,
              diff,
              score: diff + spreadPenalty
            });
          }
        }
      }
    }
    combos.sort((x, y) => x.score - y.score || x.diff - y.diff);
    const top3 = combos.slice(0, 3);

    resEl.innerHTML = top3
      .map((sol, idx) => {
        const balancePct = Math.max(0, Math.min(100, 100 - sol.diff * 1.6));
        const prob1 = Math.round((1 / (1 + Math.exp(-(sol.sum1 - sol.sum2) / 28))) * 100);
        const prob2 = 100 - prob1;
        const copyText = `【我爱小田杯2.0 均衡分队方案${idx + 1}】\n天辉(${sol.sum1.toFixed(1)}战力): ${sol.team1.map((x) => x.shortName).join(" / ")}\n夜魇(${sol.sum2.toFixed(1)}战力): ${sol.team2.map((x) => x.shortName).join(" / ")}\n均衡度 ${balancePct.toFixed(1)}% · 预计胜率 ${prob1}% vs ${prob2}%`;

        function renderSide(title, team, sum, prob, badgeCls) {
          return `
          <div class="bal-team-box">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="font-size:13.5px;">${title}</strong>
              <span class="team-result-badge ${badgeCls} num">战力 ${sum.toFixed(1)} · 胜率 ${prob}%</span>
            </div>
            ${team
              .map(
                (m) => `
              <div class="bal-member-line">
                <div class="player-cell" style="gap:6px;">
                  ${avatarHtml(m, "avatar-xs")}
                  <span style="font-weight:700;">${esc(m.shortName)}</span>
                </div>
                <span class="num val-muted" style="font-size:11.5px;">战力 <strong style="color:var(--text-primary);">${m.power}</strong> · KDA ${fmtNum(m.kda, 1)}</span>
              </div>`
              )
              .join("")}
          </div>`;
        }

        return `
        <div class="bal-solution-card ${idx === 0 ? "best" : ""}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="rank-badge ${idx === 0 ? "top-1" : ""}">方案 ${idx + 1}${idx === 0 ? " · 推荐" : ""}</span>
              <span class="num" style="font-size:12.5px; color:var(--text-secondary);">战力差 <strong class="val-pos">${sol.diff.toFixed(1)}</strong> · 均衡度 <strong class="val-amber">${balancePct.toFixed(1)}%</strong></span>
            </div>
            <button class="btn" data-copy-bal="${esc(copyText)}" type="button" style="padding:4px 10px; font-size:12px;">📋 复制发微信群</button>
          </div>
          <div class="bal-teams-row">
            ${renderSide("🌿 天辉阵容", sol.team1, sol.sum1, prob1, "win")}
            ${renderSide("🔥 夜魇阵容", sol.team2, sol.sum2, prob2, "loss")}
          </div>
        </div>`;
      })
      .join("");
  }

  // ==================== WECHAT HD POSTER GENERATOR ====================
  function loadImageSafe(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function openPosterModal(dataUrl, filename, titleText) {
    state.lastPosterDataUrl = dataUrl;
    state.lastPosterFilename = filename;
    document.getElementById("posterModalTitle").textContent = titleText || "📸 微信群高清战报海报";
    document.getElementById("posterPreviewWrap").innerHTML = `<img src="${dataUrl}" alt="${esc(titleText)}" />`;
    document.getElementById("posterModal").classList.add("open");
  }

  async function generateDayPoster(dayIdx) {
    const matchDays = state.data.matchDays || [];
    if (!matchDays.length) return;
    const idx = dayIdx != null ? dayIdx : matchDays.length - 1;
    const day = matchDays[Math.max(0, Math.min(matchDays.length - 1, idx))];
    const players = computeEnrichedPlayers();
    const summary = computeSummary(players);
    const games = day.matches || [];
    const daySum = (day.summary || []).slice().sort((a, b) => b.totalScore - a.totalScore || b.wins - a.wins || b.kills - a.kills);
    const mvp = daySum[0];

    const W = 900;
    const H = 640 + games.length * 145;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Deep esports gradient background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#0b0f19");
    bg.addColorStop(0.5, "#111827");
    bg.addColorStop(1, "#090d16");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle crimson/amber glow accents
    const g1 = ctx.createRadialGradient(140, 80, 10, 140, 80, 320);
    g1.addColorStop(0, "rgba(229,72,77,0.22)");
    g1.addColorStop(1, "rgba(229,72,77,0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, 420);

    const g2 = ctx.createRadialGradient(780, 100, 10, 780, 100, 320);
    g2.addColorStop(0, "rgba(245,166,35,0.18)");
    g2.addColorStop(1, "rgba(245,166,35,0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, 420);

    // Header bar
    const logoImg = await loadImageSafe("assets/logo.jpg");
    if (logoImg) {
      ctx.save();
      drawRoundRect(ctx, 44, 40, 76, 76, 16);
      ctx.clip();
      ctx.drawImage(logoImg, 44, 40, 76, 76);
      ctx.restore();
    }

    ctx.fillStyle = "#f8fafc";
    ctx.font = "900 36px 'Microsoft YaHei', 'PingFang SC', sans-serif";
    ctx.fillText("《我爱小田杯 2.0》赛日战报", 138, 76);

    ctx.fillStyle = "#f5a623";
    ctx.font = "700 20px 'Microsoft YaHei', 'PingFang SC', sans-serif";
    ctx.fillText(`📅 赛日 ${day.dateLabel}  ·  共 ${games.length} 场 5v5 内战  ·  单分价值 ${fmtMoney(summary.pointValue)}`, 138, 110);

    // Top 3 KPI summary cards
    const dayKills = games.reduce((s, g) => s + (g.teamA.kills || 0) + (g.teamB.kills || 0), 0);
    const kpiBoxes = [
      { label: "当日得分 MVP", val: mvp ? `${mvp.name} (${fmtSigned(mvp.totalScore)}分)` : "-", sub: mvp ? `${mvp.wins}胜${mvp.losses}负 · ${mvp.kills}/${mvp.deaths}/${mvp.assists}` : "", col: "#f5a623" },
      { label: "当日总人头", val: `${dayKills} 击杀`, sub: `场均 ${(dayKills / Math.max(1, games.length)).toFixed(1)} 杀 · ${daySum.length} 人参战`, col: "#e5484d" },
      { label: "当前积分榜首", val: players[0] ? `${players[0].shortName} (${fmtSigned(players[0].totalScore)}分)` : "-", sub: players[0] ? `暂获预计奖金 ${fmtMoney(players[0].prize)}` : "", col: "#22c55e" }
    ];

    kpiBoxes.forEach((kb, i) => {
      const bx = 44 + i * 276;
      drawRoundRect(ctx, bx, 146, 260, 114, 16);
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 15px 'Microsoft YaHei', sans-serif";
      ctx.fillText(kb.label, bx + 18, 178);

      ctx.fillStyle = kb.col;
      ctx.font = "800 24px 'Microsoft YaHei', sans-serif";
      ctx.fillText(kb.val, bx + 18, 214);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "500 14px 'Microsoft YaHei', sans-serif";
      ctx.fillText(kb.sub, bx + 18, 242);
    });

    // Match scoreboards
    let curY = 290;
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 22px 'Microsoft YaHei', sans-serif";
    ctx.fillText("⚔️ 单场 5v5 战况速览", 44, curY);
    curY += 20;

    games.forEach((g) => {
      drawRoundRect(ctx, 44, curY, W - 88, 126, 14);
      ctx.fillStyle = "rgba(18, 24, 38, 0.92)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.stroke();

      const aWin = g.teamA.result === "胜";
      ctx.fillStyle = "#f5a623";
      ctx.font = "700 16px 'Microsoft YaHei', sans-serif";
      ctx.fillText(`${day.dateLabel} · ${g.label}${g.duration ? " · " + g.duration : ""}`, 64, curY + 30);

      ctx.fillStyle = aWin ? "#22c55e" : "#ef4444";
      ctx.font = "900 28px 'Microsoft YaHei', sans-serif";
      ctx.fillText(`${g.teamA.kills}`, W - 180, curY + 34);
      ctx.fillStyle = "#64748b";
      ctx.fillText(":", W - 134, curY + 32);
      ctx.fillStyle = !aWin ? "#22c55e" : "#ef4444";
      ctx.fillText(`${g.teamB.kills}`, W - 114, curY + 34);

      const lineA = `${g.teamA.result === "胜" ? "🏆 胜方" : "💀 败方"}：` + (g.teamA.players || []).map((p) => `${p.name}${p.hero ? "(" + p.hero + ")" : ""}`).join("、");
      const lineB = `${g.teamB.result === "胜" ? "🏆 胜方" : "💀 败方"}：` + (g.teamB.players || []).map((p) => `${p.name}${p.hero ? "(" + p.hero + ")" : ""}`).join("、");

      ctx.fillStyle = aWin ? "#bbf7d0" : "#cbd5e1";
      ctx.font = "600 15px 'Microsoft YaHei', sans-serif";
      ctx.fillText(lineA.slice(0, 56), 64, curY + 68);

      ctx.fillStyle = !aWin ? "#bbf7d0" : "#cbd5e1";
      ctx.fillText(lineB.slice(0, 56), 64, curY + 100);

      curY += 142;
    });

    // Day Red/Black Movers
    curY += 16;
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 22px 'Microsoft YaHei', sans-serif";
    ctx.fillText("📊 当日积分红黑榜", 44, curY);
    curY += 18;

    const topMovers = daySum.slice(0, 4);
    const botMovers = daySum.slice(-3).reverse();

    drawRoundRect(ctx, 44, curY, 398, 172, 14);
    ctx.fillStyle = "rgba(34,197,94,0.08)";
    ctx.fill();
    ctx.strokeStyle = "rgba(34,197,94,0.28)";
    ctx.stroke();
    ctx.fillStyle = "#4ade80";
    ctx.font = "800 17px 'Microsoft YaHei', sans-serif";
    ctx.fillText("🔥 当日上分榜", 64, curY + 32);
    topMovers.forEach((m, i) => {
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 16px 'Microsoft YaHei', sans-serif";
      ctx.fillText(`${i + 1}. ${m.name}`, 64, curY + 66 + i * 28);
      ctx.fillStyle = "#4ade80";
      ctx.fillText(`${fmtSigned(m.totalScore)}分 (${m.wins}W-${m.losses}L · ${m.kills}/${m.deaths}/${m.assists})`, 190, curY + 66 + i * 28);
    });

    drawRoundRect(ctx, 458, curY, 398, 172, 14);
    ctx.fillStyle = "rgba(239,68,68,0.08)";
    ctx.fill();
    ctx.strokeStyle = "rgba(239,68,68,0.28)";
    ctx.stroke();
    ctx.fillStyle = "#f87171";
    ctx.font = "800 17px 'Microsoft YaHei', sans-serif";
    ctx.fillText("🧊 当日承压榜", 478, curY + 32);
    botMovers.forEach((m, i) => {
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 16px 'Microsoft YaHei', sans-serif";
      ctx.fillText(`${i + 1}. ${m.name}`, 478, curY + 66 + i * 32);
      ctx.fillStyle = "#fca5a5";
      ctx.fillText(`${fmtSigned(m.totalScore)}分 (${m.wins}W-${m.losses}L · ${m.kills}/${m.deaths}/${m.assists})`, 604, curY + 66 + i * 32);
    });

    // Footer
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 15px 'Microsoft YaHei', sans-serif";
    ctx.fillText("完整互动看板 / 英雄分析 / 奖金池：https://is.gd/xiaotiancup2", 44, H - 34);
    ctx.fillStyle = "#64748b";
    ctx.fillText(`生成时间：${new Date().toLocaleString("zh-CN")}`, W - 290, H - 34);

    openPosterModal(canvas.toDataURL("image/png"), `我爱小田杯2.0_${day.dateLabel}_赛日战报.png`, `📸 ${day.dateLabel} 赛日战报海报`);
  }

  async function generatePlayerPoster(playerId) {
    const players = computeEnrichedPlayers();
    const p = players.find((x) => x.id === Number(playerId));
    if (!p) return;
    const heroStats = computeHeroAnalytics();
    const pPool = heroStats.byPlayer.get(p.shortName);
    const psyn = getPersonalSynergy(p.shortName, computeSynergyAndRivals());

    const W = 820, H = 960;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#0b0f1a");
    bg.addColorStop(1, "#131b2e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(160, 140, 20, 160, 140, 360);
    glow.addColorStop(0, "rgba(245,166,35,0.25)");
    glow.addColorStop(1, "rgba(245,166,35,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 480);

    // Header
    ctx.fillStyle = "#f5a623";
    ctx.font = "800 18px 'Microsoft YaHei', sans-serif";
    ctx.fillText("《我爱小田杯 2.0》选手个人战绩名片", 44, 54);

    // Avatar
    const avImg = await loadImageSafe(p.avatar || "assets/logo.jpg");
    ctx.save();
    ctx.beginPath();
    ctx.arc(106, 148, 56, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    if (avImg) {
      ctx.drawImage(avImg, 50, 92, 112, 112);
    } else {
      ctx.fillStyle = "#334155";
      ctx.fillRect(50, 92, 112, 112);
    }
    ctx.restore();
    ctx.strokeStyle = "#f5a623";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(106, 148, 56, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 40px 'Microsoft YaHei', sans-serif";
    ctx.fillText(p.shortName, 186, 140);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 18px 'Microsoft YaHei', sans-serif";
    ctx.fillText(`当前第 ${p.rank} 名 · 微信群名：${p.wechatName} · 综合战力 ${computePlayerPower(p)}`, 186, 176);

    // 6 Stats Grid
    const stats = [
      { label: "累计总分", val: `${fmtSigned(p.totalScore)} 分`, col: p.totalScore >= 0 ? "#4ade80" : "#f87171" },
      { label: "预计奖金", val: fmtMoney(p.prize), col: "#f5a623" },
      { label: "综合胜率", val: p.matches > 0 ? `${fmtPct(p.winRate)} (${p.wins}W-${p.losses}L)` : "未出战", col: "#38bdf8" },
      { label: "场均 KDA", val: p.matches > 0 ? `${fmtNum(p.kda, 2)} (${p.kills}/${p.deaths}/${p.assists})` : "-", col: "#f8fafc" },
      { label: "双倍战绩", val: `${p.doubles} 次 (${fmtPct(p.doubleSuccessRate)})`, col: "#c084fc" },
      { label: "净盈利", val: fmtMoney(p.profit, true), col: p.profit >= 0 ? "#4ade80" : "#f87171" }
    ];
    stats.forEach((st, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const sx = 44 + col * 374;
      const sy = 236 + row * 102;
      drawRoundRect(ctx, sx, sy, 358, 86, 14);
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 15px 'Microsoft YaHei', sans-serif";
      ctx.fillText(st.label, sx + 18, sy + 30);

      ctx.fillStyle = st.col;
      ctx.font = "800 24px 'Microsoft YaHei', sans-serif";
      ctx.fillText(st.val, sx + 18, sy + 66);
    });

    // Top Heroes
    drawRoundRect(ctx, 44, 558, W - 88, 112, 14);
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.stroke();
    ctx.fillStyle = "#f5a623";
    ctx.font = "800 17px 'Microsoft YaHei', sans-serif";
    ctx.fillText(`🦸 常用英雄池（共 ${pPool ? pPool.uniqueHeroes : 0} 位）`, 64, 592);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 17px 'Microsoft YaHei', sans-serif";
    const heroLine = pPool && pPool.heroes.length
      ? pPool.heroes.slice(0, 5).map((h) => `${h.name}(${h.wins}W-${h.losses}L)`).join("  ·  ")
      : "暂无英雄记录";
    ctx.fillText(heroLine.slice(0, 44), 64, 636);

    // Personal Synergy
    drawRoundRect(ctx, 44, 688, W - 88, 112, 14);
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.stroke();
    ctx.fillStyle = "#38bdf8";
    ctx.font = "800 17px 'Microsoft YaHei', sans-serif";
    ctx.fillText("🤝 羁绊与克星", 64, 722);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 16px 'Microsoft YaHei', sans-serif";
    const synLine1 = `最佳拍档：${psyn.bestMate ? `${psyn.bestMate.partner} (${fmtPct(psyn.bestMate.winRate)})` : "-"}    |    最爱打：${psyn.favTarget ? `${psyn.favTarget.opp} (${fmtPct(psyn.favTarget.winRate)})` : "-"}`;
    const synLine2 = `毒奶队友：${psyn.worstMate ? `${psyn.worstMate.partner} (${fmtPct(psyn.worstMate.winRate)})` : "-"}    |    最大克星：${psyn.nemesis ? `${psyn.nemesis.opp} (${fmtPct(psyn.nemesis.winRate)})` : "-"}`;
    ctx.fillText(synLine1, 64, 756);
    ctx.fillText(synLine2, 64, 784);

    // Bio
    drawRoundRect(ctx, 44, 818, W - 88, 82, 14);
    ctx.fillStyle = "rgba(245,166,35,0.09)";
    ctx.fill();
    ctx.strokeStyle = "rgba(245,166,35,0.3)";
    ctx.stroke();
    ctx.fillStyle = "#fcd34d";
    ctx.font = "700 15px 'Microsoft YaHei', sans-serif";
    ctx.fillText("💬 小田评语：" + (p.bio || "期待赛场高光表现！").slice(0, 38), 64, 865);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 14px 'Microsoft YaHei', sans-serif";
    ctx.fillText("我爱小田杯 2.0 线上实时看板 · https://is.gd/xiaotiancup2", 44, H - 24);

    openPosterModal(canvas.toDataURL("image/png"), `我爱小田杯2.0_${p.shortName}_战绩海报.png`, `📸 ${p.shortName} · 个人战绩名片`);
  }

  // Export CSV
  function exportCsv() {
    const players = computeEnrichedPlayers();
    const headers = [
      "排名", "序号", "微信群名", "简称", "小田的评价", "胜率", "奖金", "赞助", "盈利", "总分",
      "比赛分", "赢*4+1分", "负*4+1分", "比赛场次", "胜场次", "负场次", "暴走次数",
      "双倍次数", "双倍成功率", "得分效率", "击杀", "死亡", "助攻", "KDA"
    ];
    const rows = players.map((p) => [
      p.rank, p.id, p.wechatName, p.shortName, p.bio || "", fmtPct(p.winRate),
      p.prize.toFixed(2), p.sponsor.toFixed(2), p.profit.toFixed(2), p.totalScore,
      p.matchScore, p.win4Plus1, p.lose4Plus1, p.matches, p.wins, p.losses, p.rampages,
      p.doubles, fmtPct(p.doubleSuccessRate), p.scoreEfficiency.toFixed(2),
      p.kills, p.deaths, p.assists, p.kda.toFixed(2)
    ]);
    const csv = "\uFEFF" + [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `我爱小田杯2.0_积分总看板_${(state.data.meta && state.data.meta.latestDate) || "export"}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // Render Everything
  function renderAll() {
    const players = computeEnrichedPlayers();
    const summary = computeSummary(players);
    const heroStats = computeHeroAnalytics();
    const synData = computeSynergyAndRivals();
    renderHeaderAndNav(players, summary, heroStats);
    renderScoreboardKPI(players, summary, heroStats);
    renderSpotlight(players);
    renderHomeHeroSummary(players, heroStats);
    renderTrendChart(players);
    renderSynergyPanel(players, synData);
    renderScoreChart(players);
    renderKdaChart(players);
    renderFilterPills(players, summary);
    renderTable(players, summary, heroStats);
    renderMatchesPage(players);
    renderHeroesPage(players, heroStats);
    renderRosterPage(players, summary, heroStats);
    renderPrizesPage(players, summary);
    renderRulesPage();
    switchPage(state.page, false);
  }

  // Bind All Interactive Events
  function bindEvents() {
    // Primary nav tabs
    document.getElementById("mainNav").addEventListener("click", (e) => {
      const tab = e.target.closest(".nav-tab");
      if (!tab) return;
      e.preventDefault();
      switchPage(tab.dataset.page, true);
    });
    window.addEventListener("hashchange", () => {
      switchPage(getInitialPage(), false);
    });

    // Scoreboard view tabs
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        document.querySelectorAll("[data-view]").forEach((b) => {
          const act = b === btn;
          b.classList.toggle("active", act);
          b.setAttribute("aria-selected", act ? "true" : "false");
        });
        const players = computeEnrichedPlayers();
        renderTable(players, computeSummary(players));
      });
    });

    document.getElementById("toggleFutureDays").addEventListener("change", (e) => {
      state.showFutureDays = e.target.checked;
      const players = computeEnrichedPlayers();
      renderTable(players, computeSummary(players));
    });

    document.getElementById("filterPills").addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      state.filter = btn.dataset.filter;
      const players = computeEnrichedPlayers();
      const summary = computeSummary(players);
      renderFilterPills(players, summary);
      renderTable(players, summary);
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      const players = computeEnrichedPlayers();
      renderTable(players, computeSummary(players));
    });

    document.getElementById("tableHead").addEventListener("click", (e) => {
      const thEl = e.target.closest("th[data-sort]");
      if (!thEl) return;
      const key = thEl.dataset.sort;
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = ["rank", "id", "shortName"].includes(key) ? "asc" : "desc";
      }
      const players = computeEnrichedPlayers();
      renderTable(players, computeSummary(players));
    });

    // Match day pills & sub-tabs
    document.getElementById("matchDayPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-day-idx]");
      if (!btn) return;
      state.selectedMatchDayIdx = Number(btn.dataset.dayIdx);
      renderMatchesPage(computeEnrichedPlayers());
    });

    document.getElementById("matchSubTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-match-sub]");
      if (!btn) return;
      state.matchSubTab = btn.dataset.matchSub;
      document.querySelectorAll("[data-match-sub]").forEach((b) => b.classList.toggle("active", b === btn));
      renderMatchesPage(computeEnrichedPlayers());
    });

    // Homepage hero summary interactions (jump to #heroes with optional hero search)
    const btnGoHeroes = document.getElementById("btnGoHeroesPage");
    if (btnGoHeroes) {
      btnGoHeroes.addEventListener("click", () => {
        state.heroFilter = "all";
        state.heroPlayer = "all";
        state.heroSearch = "";
        const hsInput = document.getElementById("heroSearchInput");
        if (hsInput) hsInput.value = "";
        renderHeroesPage(computeEnrichedPlayers(), computeHeroAnalytics());
        switchPage("heroes", true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const homeHeroSec = document.getElementById("homeHeroSection");
    if (homeHeroSec) {
      homeHeroSec.addEventListener("click", (e) => {
        const jumpEl = e.target.closest("[data-jump-hero]");
        if (!jumpEl) return;
        const hName = jumpEl.dataset.jumpHero || "";
        state.heroFilter = "all";
        state.heroPlayer = "all";
        state.heroSearch = hName;
        const hsInput = document.getElementById("heroSearchInput");
        if (hsInput) hsInput.value = hName;
        renderHeroesPage(computeEnrichedPlayers(), computeHeroAnalytics());
        switchPage("heroes", true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Heroes page filters / search / sort
    const heroFilterPillsEl = document.getElementById("heroFilterPills");
    if (heroFilterPillsEl) {
      heroFilterPillsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-hero-filter]");
        if (!btn) return;
        state.heroFilter = btn.dataset.heroFilter;
        renderHeroesPage(computeEnrichedPlayers(), computeHeroAnalytics());
      });
    }

    const heroPlayerFilterEl = document.getElementById("heroPlayerFilter");
    if (heroPlayerFilterEl) {
      heroPlayerFilterEl.addEventListener("change", (e) => {
        state.heroPlayer = e.target.value;
        renderHeroesPage(computeEnrichedPlayers(), computeHeroAnalytics());
      });
    }

    const heroSearchInputEl = document.getElementById("heroSearchInput");
    if (heroSearchInputEl) {
      heroSearchInputEl.addEventListener("input", (e) => {
        state.heroSearch = e.target.value;
        renderHeroesPage(computeEnrichedPlayers(), computeHeroAnalytics());
      });
    }

    const heroTableHeadEl = document.getElementById("heroTableHead");
    if (heroTableHeadEl) {
      heroTableHeadEl.addEventListener("click", (e) => {
        const thEl = e.target.closest("th[data-hero-sort]");
        if (!thEl) return;
        const key = thEl.dataset.heroSort;
        if (state.heroSortKey === key) {
          state.heroSortDir = state.heroSortDir === "asc" ? "desc" : "asc";
        } else {
          state.heroSortKey = key;
          state.heroSortDir = key === "name" ? "asc" : "desc";
        }
        renderHeroesPage(computeEnrichedPlayers(), computeHeroAnalytics());
      });
    }

    // Roster filters / sort / search
    document.getElementById("rosterFilterPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-roster-filter]");
      if (!btn) return;
      state.rosterFilter = btn.dataset.rosterFilter;
      const players = computeEnrichedPlayers();
      renderRosterPage(players, computeSummary(players), computeHeroAnalytics());
    });

    document.getElementById("rosterSortSelect").addEventListener("change", (e) => {
      state.rosterSort = e.target.value;
      const players = computeEnrichedPlayers();
      renderRosterPage(players, computeSummary(players), computeHeroAnalytics());
    });

    document.getElementById("rosterSearchInput").addEventListener("input", (e) => {
      state.rosterSearch = e.target.value;
      const players = computeEnrichedPlayers();
      renderRosterPage(players, computeSummary(players), computeHeroAnalytics());
    });

    // Rules jump pills
    document.getElementById("ruleJumpPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rule-jump]");
      if (!btn) return;
      const target = document.getElementById(btn.dataset.ruleJump);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Global player detail click delegation across all pages
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-player-id]");
      if (el && !e.target.closest(".modal-card")) {
        openPlayerModal(el.dataset.playerId);
      }
    });

    // Trend player toggle pills
    const trendPillsEl = document.getElementById("trendPlayerPills");
    if (trendPillsEl) {
      trendPillsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-trend-name]");
        if (!btn) return;
        const name = btn.dataset.trendName;
        const players = computeEnrichedPlayers();
        if (!state.trendSelectedNames) {
          state.trendSelectedNames = players.filter((p) => p.matches > 0).slice(0, 6).map((p) => p.shortName);
        }
        const idx = state.trendSelectedNames.indexOf(name);
        if (idx >= 0) {
          if (state.trendSelectedNames.length > 1) state.trendSelectedNames.splice(idx, 1);
        } else {
          state.trendSelectedNames.push(name);
        }
        renderTrendChart(players);
      });
    }

    // Synergy sub-tabs
    const synTabsEl = document.getElementById("synergyTabs");
    if (synTabsEl) {
      synTabsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-syn-tab]");
        if (!btn) return;
        state.synergyTab = btn.dataset.synTab;
        synTabsEl.querySelectorAll("[data-syn-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        renderSynergyPanel(computeEnrichedPlayers(), computeSynergyAndRivals());
      });
    }

    // Balanced 5v5 Team Balancer modal events
    const balancerModal = document.getElementById("balancerModal");
    const btnOpenBal = document.getElementById("btnOpenBalancer");
    if (btnOpenBal) btnOpenBal.addEventListener("click", openBalancerModal);
    const btnCloseBal = document.getElementById("closeBalancerModal");
    if (btnCloseBal) btnCloseBal.addEventListener("click", () => balancerModal.classList.remove("open"));
    if (balancerModal) {
      balancerModal.addEventListener("click", (e) => {
        if (e.target === balancerModal) balancerModal.classList.remove("open");
        const pickBtn = e.target.closest("[data-bal-pid]");
        if (pickBtn) {
          const pid = Number(pickBtn.dataset.balPid);
          if (state.balancerSelectedIds.has(pid)) state.balancerSelectedIds.delete(pid);
          else if (state.balancerSelectedIds.size < 10) state.balancerSelectedIds.add(pid);
          const pl = computeEnrichedPlayers();
          renderBalancerPicker(pl);
          if (state.balancerSelectedIds.size === 10) solveAndRenderBalancer(pl);
        }
        const copyBtn = e.target.closest("[data-copy-bal]");
        if (copyBtn && navigator.clipboard) {
          navigator.clipboard.writeText(copyBtn.dataset.copyBal).then(() => {
            const old = copyBtn.textContent;
            copyBtn.textContent = "已复制 ✓";
            setTimeout(() => { copyBtn.textContent = old; }, 1600);
          });
        }
      });
    }

    const btnBalLast = document.getElementById("btnBalLastMatch");
    if (btnBalLast) {
      btnBalLast.addEventListener("click", () => {
        const pl = computeEnrichedPlayers();
        selectLastMatch10(pl);
        renderBalancerPicker(pl);
        solveAndRenderBalancer(pl);
      });
    }
    const btnBalTop = document.getElementById("btnBalTop10");
    if (btnBalTop) {
      btnBalTop.addEventListener("click", () => {
        const pl = computeEnrichedPlayers();
        state.balancerSelectedIds = new Set(pl.slice(0, 10).map((x) => x.id));
        renderBalancerPicker(pl);
        solveAndRenderBalancer(pl);
      });
    }
    const btnBalRand = document.getElementById("btnBalRandom");
    if (btnBalRand) {
      btnBalRand.addEventListener("click", () => {
        const pl = computeEnrichedPlayers();
        const shuffled = pl.slice().sort(() => Math.random() - 0.5).slice(0, 10);
        state.balancerSelectedIds = new Set(shuffled.map((x) => x.id));
        renderBalancerPicker(pl);
        solveAndRenderBalancer(pl);
      });
    }
    const btnBalClear = document.getElementById("btnBalClear");
    if (btnBalClear) {
      btnBalClear.addEventListener("click", () => {
        state.balancerSelectedIds.clear();
        renderBalancerPicker(computeEnrichedPlayers());
        document.getElementById("balancerResults").innerHTML = "";
      });
    }
    const btnBalSolve = document.getElementById("btnBalSolve");
    if (btnBalSolve) {
      btnBalSolve.addEventListener("click", () => solveAndRenderBalancer(computeEnrichedPlayers()));
    }

    // Poster modal & triggers
    const posterModal = document.getElementById("posterModal");
    const btnTopPoster = document.getElementById("btnOpenDayPoster");
    if (btnTopPoster) btnTopPoster.addEventListener("click", () => generateDayPoster());
    const btnDayPoster = document.getElementById("btnDayPoster");
    if (btnDayPoster) btnDayPoster.addEventListener("click", () => generateDayPoster(state.selectedMatchDayIdx));
    const closePosterFn = () => posterModal && posterModal.classList.remove("open");
    const btnClosePoster = document.getElementById("closePosterModal");
    if (btnClosePoster) btnClosePoster.addEventListener("click", closePosterFn);
    const btnClosePoster2 = document.getElementById("btnPosterClose2");
    if (btnClosePoster2) btnClosePoster2.addEventListener("click", closePosterFn);
    if (posterModal) {
      posterModal.addEventListener("click", (e) => { if (e.target === posterModal) closePosterFn(); });
    }
    const btnDlPoster = document.getElementById("btnDownloadPoster");
    if (btnDlPoster) {
      btnDlPoster.addEventListener("click", () => {
        if (!state.lastPosterDataUrl) return;
        const a = document.createElement("a");
        a.href = state.lastPosterDataUrl;
        a.download = state.lastPosterFilename || "xiaotiancup_poster.png";
        a.click();
      });
    }

    // Modals close
    const playerModal = document.getElementById("playerModal");
    const syncModal = document.getElementById("syncModal");
    document.getElementById("closePlayerModal").addEventListener("click", () => playerModal.classList.remove("open"));
    document.getElementById("closeSyncModal").addEventListener("click", () => syncModal.classList.remove("open"));
    [playerModal, syncModal].forEach((m) => {
      m.addEventListener("click", (e) => { if (e.target === m) m.classList.remove("open"); });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        playerModal.classList.remove("open");
        syncModal.classList.remove("open");
        if (balancerModal) balancerModal.classList.remove("open");
        if (posterModal) posterModal.classList.remove("open");
      }
    });

    // Sync & Data Modal
    document.getElementById("btnSyncModal").addEventListener("click", () => {
      document.getElementById("jsonEditor").value = JSON.stringify(state.data, null, 2);
      document.getElementById("jsonError").textContent = "";
      syncModal.classList.add("open");
    });

    document.getElementById("syncModalTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sync-tab]");
      if (!btn) return;
      const tab = btn.dataset.syncTab;
      document.querySelectorAll("[data-sync-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("syncTabGuide").style.display = tab === "guide" ? "block" : "none";
      document.getElementById("syncTabJson").style.display = tab === "json" ? "block" : "none";
    });

    document.getElementById("btnCopySyncCmd").addEventListener("click", () => {
      const txt = document.getElementById("syncCmdText").textContent;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(txt).then(() => {
          const btn = document.getElementById("btnCopySyncCmd");
          btn.textContent = "已复制 ✓";
          setTimeout(() => { btn.textContent = "复制"; }, 1500);
        });
      }
    });

    document.getElementById("btnClearOverride").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    });

    document.getElementById("btnReloadPage").addEventListener("click", () => {
      window.location.reload();
    });

    document.getElementById("btnSaveJson").addEventListener("click", () => {
      try {
        const parsed = JSON.parse(document.getElementById("jsonEditor").value);
        if (!parsed || !Array.isArray(parsed.players)) throw new Error("JSON 必须包含 players 数组");
        state.data = parsed;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        syncModal.classList.remove("open");
        renderAll();
      } catch (err) {
        document.getElementById("jsonError").textContent = "JSON 格式错误：" + err.message;
      }
    });

    document.getElementById("btnResetData").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state.data = deepClone(window.TOURNAMENT_DATA || window.SCOREBOARD_DATA);
      document.getElementById("jsonEditor").value = JSON.stringify(state.data, null, 2);
      document.getElementById("jsonError").textContent = "已恢复 data.js 文件数据。";
      renderAll();
    });

    document.getElementById("btnDownloadJson").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: "application/json;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "我爱小田杯2.0_全站数据.json";
      a.click();
      URL.revokeObjectURL(a.href);
    });

    document.getElementById("btnExportCsv").addEventListener("click", exportCsv);

    // Theme toggle
    const themeBtn = document.getElementById("btnTheme");
    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      themeBtn.textContent = theme === "dark" ? "☀ 浅色" : "🌙 深色";
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "light" || savedTheme === "dark") applyTheme(savedTheme);
    } catch (e) {}

    themeBtn.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(curr === "dark" ? "light" : "dark");
    });
  }

  // 在线部署时自动绕过微信浏览器静态缓存，静默拉取最新 data.json
  function refreshRemoteJsonIfOnline() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    if (localStorage.getItem(STORAGE_KEY)) return;
    fetch("data.json?t=" + Date.now(), { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((remote) => {
        if (!remote || !Array.isArray(remote.players)) return;
        const currTs = (state.data && state.data.meta && state.data.meta.syncedAt) || "";
        const nextTs = (remote.meta && remote.meta.syncedAt) || "";
        if (nextTs && nextTs !== currTs) {
          state.data = remote;
          renderAll();
        }
      })
      .catch(() => {});
  }

  bindEvents();
  renderAll();
  refreshRemoteJsonIfOnline();
})();
