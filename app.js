(function () {
  "use strict";

  const STORAGE_KEY = "xiaotian_cup_2_tournament_v2";
  const THEME_KEY = "xiaotian_cup_2_theme_v1";
  const VALID_PAGES = ["scoreboard", "matches", "heroes", "players", "prizes", "rules"];

  // Valve official Dota 2 hero portrait CDN slug map (126+ heroes + common aliases)
  const HERO_CDN_BASE = "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/";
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
    "破晓辰星": "dawnbreaker", "大锤": "dawnbreaker", "玛西": "marci", "兽": "primal_beast",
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
    return sorted;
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
    return `<td class="align-center sticky-rank"><span class="rank-badge num ${cls}">${p.rank}</span></td>`;
  }

  function renderPlayerCell(p) {
    const sponsorBadge = p.sponsor > 0 ? `<span class="sponsor-chip">金主</span>` : "";
    return `
    <td class="align-left sticky-player">
      <div class="player-cell">
        ${avatarHtml(p, "avatar-sm")}
        <div class="player-names">
          <div class="player-short">${esc(p.shortName)}${sponsorBadge}</div>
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

    function renderTeamTable(team) {
      return `
      <div class="match-team-col">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong style="font-size:13.5px;">${esc(team.name)}</strong>
          <span class="team-result-badge ${team.result === "胜" ? "win" : "loss"}">${esc(team.result)} · ${team.kills}/${team.deaths}/${team.assists}</span>
        </div>
        <table class="match-mini-table">
          <thead>
            <tr>
              <th>选手</th>
              <th>K / D / A</th>
              <th>KDA</th>
              <th>标签</th>
              <th>单场分</th>
            </tr>
          </thead>
          <tbody>
            ${team.players
              .map((mp) => {
                const pObj = lookup.byName.get(mp.name);
                const kda = mp.deaths > 0 ? (mp.kills + mp.assists) / mp.deaths : mp.kills + mp.assists;
                const badges = [];
                if (mp.isDouble) {
                  badges.push(mp.result === "胜" ? `<span class="tag-double-win">2× 成功</span>` : `<span class="tag-double-loss">2× 翻车</span>`);
                }
                if (mp.rampage > 0) badges.push(`<span class="tag-rampage">暴走×${mp.rampage}</span>`);
                const heroClean = String(mp.hero || "").trim();
                return `
                <tr ${pObj ? `data-player-id="${pObj.id}"` : ""}>
                  <td>
                    <div class="player-cell" style="gap:8px;">
                      ${avatarHtml(pObj || { name: mp.name }, "avatar-xs")}
                      <div class="match-player-stack">
                        <span style="font-weight:700;">${esc(mp.name)}</span>
                        ${heroClean ? `<span class="match-hero-line">${heroIconHtml(heroClean, true)}<span>${esc(heroClean)}</span></span>` : ""}
                      </div>
                    </div>
                  </td>
                  <td class="num">${mp.kills} / ${mp.deaths} / ${mp.assists}</td>
                  <td class="num ${kda >= 6 ? "val-amber" : ""}">${fmtNum(kda, 2)}</td>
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
              <div class="match-title-tag">${esc(day.dateLabel)} · 第 ${g.matchNo} 场（${esc(g.label)}）</div>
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
            ${renderTeamTable(g.teamA)}
            ${renderTeamTable(g.teamB)}
          </div>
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
      <div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <h2 id="playerModalTitle" style="margin:0; font-size:20px;">${esc(p.shortName)}</h2>
          <span class="rank-badge ${p.rank === 1 ? "top-1" : p.rank === 2 ? "top-2" : p.rank === 3 ? "top-3" : ""}">第 ${p.rank} 名</span>
          ${p.sponsor > 0 ? `<span class="sponsor-chip">赛事赞助商 ${fmtMoney(p.sponsor)}</span>` : ""}
        </div>
        <div style="color:var(--text-secondary); font-size:13px; margin-top:3px;">
          微信群名：${esc(p.wechatName)} · 选手序号 #${p.id}
        </div>
      </div>`;

    const history = getPlayerMatchHistory(p.shortName);
    const heroStats = computeHeroAnalytics();
    const pHeroPool = heroStats.byPlayer.get(p.shortName);
    const bioBlock = p.bio
      ? `<div class="roster-bio-box" style="margin-bottom:14px;"><span class="roster-bio-tag">💬 小田的评价</span>${esc(p.bio)}</div>`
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
    renderHeaderAndNav(players, summary, heroStats);
    renderScoreboardKPI(players, summary, heroStats);
    renderSpotlight(players);
    renderHomeHeroSummary(players, heroStats);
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
