#!/usr/bin/env python3
"""
《我爱小田杯2.0》官方联赛 (League ID: 20770) 自动采集脚本
通过 Valve Steam Web API + OpenDota API 拉取联赛全部对局详情，
自动映射选手简称、英雄中文名、胜负、K/D/A、暴走与开局双倍，
输出可直接写入腾讯文档的结构化 JSON（pending_league_*.json）。

安全说明：
  STEAM_API_KEY 仅从环境变量或本地 gitignored 文件 `.env.local` 读取，
  绝不硬编码或提交至公开仓库。
"""

import argparse
import datetime as dt
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
MAP_FILE = ROOT_DIR / "player_id_map.json"
ENV_LOCAL = ROOT_DIR / ".env.local"
LEAGUE_DETAILS_FILE = ROOT_DIR / "league_details.json"

DEFAULT_LEAGUE_ID = 20770
STEAM_ID64_BASE = 76561197960265728
TZ_CN = dt.timezone(dt.timedelta(hours=8))

# 标准 Dota 2 简体中文英雄名兜底映射（hero_id -> 中文名，与网页 app.js HERO_SLUG_MAP 完全对齐）
FALLBACK_HERO_ZH = {
    1: "敌法师", 2: "斧王", 3: "祸乱之源", 4: "血魔", 5: "水晶室女",
    6: "卓尔游侠", 7: "撼地者", 8: "主宰", 9: "米拉娜", 10: "变体精灵",
    11: "影魔", 12: "幻影长矛手", 13: "帕克", 14: "帕吉", 15: "剃刀",
    16: "沙王", 17: "风暴之灵", 18: "斯温", 19: "小小", 20: "复仇之魂",
    21: "风行者", 22: "宙斯", 23: "昆卡", 25: "莉娜", 26: "莱恩",
    27: "暗影萨满", 28: "斯拉达", 29: "潮汐猎人", 30: "巫医", 31: "巫妖",
    32: "力丸", 33: "谜团", 34: "修补匠", 35: "狙击手", 36: "瘟疫法师",
    37: "术士", 38: "兽王", 39: "痛苦女王", 40: "剧毒术士", 41: "虚空假面",
    42: "冥魂大帝", 43: "死亡先知", 44: "幻影刺客", 45: "帕格纳", 46: "圣堂刺客",
    47: "冥界亚龙", 48: "露娜", 49: "龙骑士", 50: "戴泽", 51: "发条技师",
    52: "拉席克", 53: "先知", 54: "噬魂鬼", 55: "黑暗贤者", 56: "克林克兹",
    57: "全能骑士", 58: "魅惑魔女", 59: "哈斯卡", 60: "暗夜魔王", 61: "育母蜘蛛",
    62: "赏金猎人", 63: "编织者", 64: "杰奇洛", 65: "蝙蝠骑士", 66: "陈",
    67: "幽鬼", 68: "远古冰魄", 69: "末日使者", 70: "熊战士", 71: "裂魂人",
    72: "矮人直升机", 73: "炼金术士", 74: "祈求者", 75: "沉默术士", 76: "殁境神蚀者",
    77: "狼人", 78: "酒仙", 79: "暗影恶魔", 80: "德鲁伊", 81: "混沌骑士",
    82: "米波", 83: "树精卫士", 84: "食人魔魔法师", 85: "不朽尸王", 86: "拉比克",
    87: "干扰者", 88: "司夜刺客", 89: "娜迦海妖", 90: "光之守卫", 91: "艾欧",
    92: "维萨吉", 93: "斯拉克", 94: "美杜莎", 95: "巨魔战将", 96: "半人马战行者",
    97: "马格纳斯", 98: "伐木机", 99: "钢背兽", 100: "巨牙海民", 101: "天怒法师",
    102: "亚巴顿", 103: "上古巨神", 104: "军团指挥官", 105: "工程师", 106: "灰烬之灵",
    107: "大地之灵", 108: "孽主", 109: "恐怖利刃", 110: "凤凰", 111: "神谕者",
    112: "寒冬飞龙", 113: "天穹守望者", 114: "齐天大圣", 119: "邪影芳灵",
    120: "石鳞剑士", 121: "天涯墨客", 123: "森海飞霞", 126: "虚无之灵",
    128: "电炎绝手", 129: "玛尔斯", 131: "百戏大王", 135: "破晓辰星",
    136: "玛西", 137: "兽", 138: "琼英碧灵", 145: "凯", 155: "朗戈",
}


def load_steam_api_key() -> str:
    key = os.environ.get("STEAM_API_KEY", "").strip()
    if key:
        return key
    if ENV_LOCAL.exists():
        for line in ENV_LOCAL.read_text(encoding="utf-8-sig").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            if k.strip() == "STEAM_API_KEY":
                return v.strip().strip('"').strip("'")
    return ""


def http_get_json(url: str, timeout: int = 15, retries: int = 3):
    last_err = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "XiaotianCup-Collector/1.0"})
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            last_err = e
            if e.code in (429, 500, 502, 503, 504) and attempt < retries - 1:
                time.sleep(1.5 * (attempt + 1))
                continue
            raise
        except Exception as e:
            last_err = e
            if attempt < retries - 1:
                time.sleep(1.5 * (attempt + 1))
                continue
            raise
    raise last_err


def fetch_match_detail_with_fallback(match_id: int, api_key: str) -> dict:
    """优先调用 Valve Steam Web API GetMatchDetails（带重试），若 500/失败则自动降级 OpenDota"""
    if api_key:
        url = (
            "https://api.steampowered.com/IDOTA2Match_570/GetMatchDetails/v1/?"
            + urllib.parse.urlencode({"match_id": str(match_id), "key": api_key})
        )
        try:
            res = http_get_json(url, timeout=15, retries=3).get("result", {})
            if res and res.get("players"):
                return res
        except Exception as e:
            print(f"      Steam GetMatchDetails({match_id}) 失败 ({e})，自动切换 OpenDota 接口...")
    try:
        od = http_get_json(f"https://api.opendota.com/api/matches/{match_id}", timeout=15, retries=2)
        if isinstance(od, dict) and od.get("players"):
            return od
    except Exception as e:
        print(f"      OpenDota matches/{match_id} 失败: {e}")
    return {}


def http_post_json(url: str, timeout: int = 15):
    req = urllib.request.Request(url, method="POST", headers={"User-Agent": "XiaotianCup-Collector/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def load_hero_map(api_key: str) -> dict:
    hero_map = dict(FALLBACK_HERO_ZH)
    if api_key:
        try:
            url = f"https://api.steampowered.com/IEconDOTA2_570/GetHeroes/v1/?language=zh_cn&key={urllib.parse.quote(api_key)}"
            data = http_get_json(url, timeout=12)
            for h in data.get("result", {}).get("heroes", []):
                hid = int(h["id"])
                lname = (h.get("localized_name") or "").strip()
                if lname and hid not in hero_map:
                    hero_map[hid] = lname
        except Exception:
            pass
    return hero_map


def load_item_map(api_key: str) -> dict:
    """获取 Dota 2 物品 ID -> {slug, name} 映射（用于网页渲染六神出装图标）"""
    item_map = {}
    if not api_key:
        return item_map
    try:
        url = f"https://api.steampowered.com/IEconDOTA2_570/GetGameItems/v1/?language=zh_cn&key={urllib.parse.quote(api_key)}"
        data = http_get_json(url, timeout=12)
        for it in data.get("result", {}).get("items", []):
            iid = int(it["id"])
            raw_name = str(it.get("name") or "")
            slug = raw_name[5:] if raw_name.startswith("item_") else raw_name
            lname = str(it.get("localized_name") or slug).strip()
            item_map[iid] = {"id": iid, "slug": slug, "name": lname}
    except Exception:
        pass
    return item_map


def fetch_league_match_ids(league_id: int, api_key: str) -> list:
    match_ids = []
    seen = set()

    if api_key:
        start_at = None
        while True:
            qs = {"league_id": str(league_id), "key": api_key, "matches_requested": "100"}
            if start_at:
                qs["start_at_match_id"] = str(start_at)
            url = "https://api.steampowered.com/IDOTA2Match_570/GetMatchHistory/v1/?" + urllib.parse.urlencode(qs)
            data = http_get_json(url, timeout=15)
            res = data.get("result", {})
            matches = res.get("matches", [])
            if not matches:
                break
            for m in matches:
                mid = int(m["match_id"])
                if mid not in seen:
                    seen.add(mid)
                    match_ids.append(mid)
            if res.get("results_remaining", 0) <= 0:
                break
            start_at = int(matches[-1]["match_id"]) - 1

    # 额外补充 OpenDota 联赛接口（防止缓存差异）
    try:
        od_matches = http_get_json(f"https://api.opendota.com/api/leagues/{league_id}/matches", timeout=12)
        if isinstance(od_matches, list):
            for m in od_matches:
                mid = int(m["match_id"])
                if mid not in seen:
                    seen.add(mid)
                    match_ids.append(mid)
    except Exception:
        pass

    match_ids.sort()
    return match_ids


def fetch_steam_personas(account_ids: list, api_key: str) -> dict:
    if not api_key or not account_ids:
        return {}
    unique_ids = sorted({int(a) for a in account_ids if a and int(a) != 4294967295})
    out = {}
    for i in range(0, len(unique_ids), 100):
        chunk = unique_ids[i : i + 100]
        sids = ",".join(str(a + STEAM_ID64_BASE) for a in chunk)
        url = (
            "https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?"
            + urllib.parse.urlencode({"key": api_key, "steamids": sids})
        )
        try:
            data = http_get_json(url, timeout=12)
            for pl in data.get("response", {}).get("players", []):
                aid = int(pl["steamid"]) - STEAM_ID64_BASE
                out[aid] = (pl.get("personaname") or "").strip()
        except Exception:
            pass
    return out


def fetch_opendota_extras(match_id: int, request_parse: bool = False) -> dict:
    """获取 OpenDota 扩展数据（暴走 multi_kills、公屏聊天双倍宣言等）"""
    try:
        od = http_get_json(f"https://api.opendota.com/api/matches/{match_id}", timeout=12)
    except Exception:
        od = None

    if request_parse and (not od or not od.get("od_data", {}).get("has_parsed")):
        try:
            http_post_json(f"https://api.opendota.com/api/request/{match_id}", timeout=10)
        except Exception:
            pass

    if not isinstance(od, dict):
        return {"parsed": False, "rampageBySlot": {}, "doubleMentionSlots": set()}

    rampage_by_slot = {}
    for pl in od.get("players") or []:
        slot = pl.get("player_slot")
        mk = pl.get("multi_kills") or {}
        ramp = int(mk.get("5", 0) or 0)
        if slot is not None and ramp > 0:
            rampage_by_slot[int(slot)] = ramp

    double_slots = set()
    for msg in od.get("chat") or []:
        if msg.get("type") == "chat" and "双倍" in str(msg.get("key") or ""):
            slot = msg.get("player_slot")
            if slot is not None:
                double_slots.add(int(slot))

    return {
        "parsed": bool(od.get("version")),
        "rampageBySlot": rampage_by_slot,
        "doubleMentionSlots": double_slots,
    }


def load_id_map() -> dict:
    if MAP_FILE.exists():
        return json.loads(MAP_FILE.read_text(encoding="utf-8"))
    return {"accountIdToShortName": {}, "idToShortName": {}}


def resolve_player_name(account_id: int, persona: str, id_map: dict) -> tuple:
    acc_map = id_map.get("accountIdToShortName") or {}
    nick_map = id_map.get("idToShortName") or {}
    aid_str = str(account_id)
    if aid_str in acc_map and acc_map[aid_str]:
        return acc_map[aid_str], "account_id"
    if persona:
        if persona in nick_map:
            return nick_map[persona], "nickname_exact"
        # 去除战队前缀/后缀方括号匹配（如 "vv.tian [种花一番]"）
        cleaned = persona.split("[")[0].strip()
        if cleaned in nick_map:
            return nick_map[cleaned], "nickname_clean"
        for k, v in nick_map.items():
            if k.lower() == persona.lower() or k.lower() == cleaned.lower():
                return v, "nickname_ci"
    return "", "unmapped"


def to_cn_date_label(start_ts: int, evening_cutoff_hour: int = 4) -> str:
    t = dt.datetime.fromtimestamp(start_ts, tz=TZ_CN)
    # 凌晨 0:00~04:00 的熬夜场自动归入前一晚比赛日
    if t.hour < evening_cutoff_hour:
        t = t - dt.timedelta(days=1)
    return f"{t.month}.{t.day}"


def main():
    parser = argparse.ArgumentParser(description="采集我爱小田杯2.0 (League 20770) 官方联赛数据")
    parser.add_argument("--league-id", type=int, default=DEFAULT_LEAGUE_ID)
    parser.add_argument("--date", type=str, default="", help="仅筛选指定赛日（如 12.29）；留空则返回全部")
    parser.add_argument("--parse-replay", action="store_true", help="若 OpenDota 未解析录像则自动提交解析请求")
    parser.add_argument("--out", type=str, default="", help="输出 JSON 文件路径")
    args = parser.parse_args()

    api_key = load_steam_api_key()
    if not api_key:
        print("错误：未找到 STEAM_API_KEY。请设置环境变量或在 .env.local 中配置 STEAM_API_KEY=你的32位Key", file=sys.stderr)
        sys.exit(1)

    print(f"[1/4] 正在查询联赛 {args.league_id} 比赛列表...")
    match_ids = fetch_league_match_ids(args.league_id, api_key)
    print(f"      共发现 {len(match_ids)} 场联赛对局")
    if not match_ids:
        print("      当前暂无已结束的联赛对局。请在建房时选中联赛「我爱小田杯 (20770)」后再试。")
        return

    print("[2/4] 正在拉取每场详细战绩、出装与英雄映射...")
    hero_map = load_hero_map(api_key)
    item_map = load_item_map(api_key)
    id_map = load_id_map()

    raw_details = []
    all_account_ids = []
    for mid in match_ids:
        detail = fetch_match_detail_with_fallback(mid, api_key)
        if not detail or not detail.get("players"):
            continue
        start_ts = int(detail.get("start_time") or 0)
        date_label = to_cn_date_label(start_ts)
        if args.date and date_label != args.date:
            continue
        raw_details.append((mid, date_label, detail))
        for pl in detail.get("players", []):
            if pl.get("account_id"):
                all_account_ids.append(int(pl["account_id"]))

    print(f"[3/4] 正在匹配 {len(raw_details)} 场对局的 Steam 昵称与 OpenDota 暴走/聊天信息...")
    personas = fetch_steam_personas(all_account_ids, api_key)

    grouped_days = {}
    new_account_suggestions = {}
    unmapped_players = {}

    for mid, date_label, detail in raw_details:
        od_extra = fetch_opendota_extras(mid, request_parse=args.parse_replay)
        radiant_win = bool(detail.get("radiant_win"))
        start_ts = int(detail.get("start_time") or 0)
        start_str = dt.datetime.fromtimestamp(start_ts, tz=TZ_CN).strftime("%Y-%m-%d %H:%M")
        dur_sec = int(detail.get("duration") or 0)
        dur_str = f"{dur_sec // 60}:{dur_sec % 60:02d}"

        team_a_players = []
        team_b_players = []

        for pl in detail.get("players", []):
            slot = int(pl.get("player_slot", 0))
            is_radiant = slot < 128
            aid = int(pl.get("account_id") or 0)
            persona = personas.get(aid, "")
            short_name, match_src = resolve_player_name(aid, persona, id_map)

            if short_name and match_src != "account_id" and aid and aid != 4294967295:
                new_account_suggestions[str(aid)] = {"shortName": short_name, "persona": persona}
            elif not short_name:
                unmapped_players[str(aid)] = persona or f"匿名({aid})"

            hid = int(pl.get("hero_id") or 0)
            hero_zh = hero_map.get(hid, f"未知英雄#{hid}")
            is_win = radiant_win if is_radiant else (not radiant_win)
            rampage = od_extra["rampageBySlot"].get(slot, 0)
            chat_double = slot in od_extra["doubleMentionSlots"]

            items_list = []
            for idx in range(6):
                iid = int(pl.get(f"item_{idx}") or 0)
                if iid > 0:
                    it_info = item_map.get(iid) or {"id": iid, "slug": "", "name": f"#{iid}"}
                    items_list.append(it_info)

            entry = {
                "shortName": short_name or f"待认领:{persona or aid}",
                "accountId": aid,
                "persona": persona,
                "hero": hero_zh,
                "heroId": hid,
                "result": "胜" if is_win else "负",
                "kills": int(pl.get("kills") or 0),
                "deaths": int(pl.get("deaths") or 0),
                "assists": int(pl.get("assists") or 0),
                "rampage": rampage,
                "isDouble": chat_double,
                "gpm": int(pl.get("gold_per_min") or 0),
                "xpm": int(pl.get("xp_per_min") or 0),
                "heroDamage": int(pl.get("hero_damage") or 0),
                "towerDamage": int(pl.get("tower_damage") or 0),
                "heroHealing": int(pl.get("hero_healing") or 0),
                "lastHits": int(pl.get("last_hits") or 0),
                "denies": int(pl.get("denies") or 0),
                "netWorth": int(pl.get("net_worth") or 0),
                "items": items_list,
            }
            if is_radiant:
                team_a_players.append(entry)
            else:
                team_b_players.append(entry)

        picks_bans = []
        for pb in detail.get("picks_bans") or []:
            pb_hid = int(pb.get("hero_id") or 0)
            picks_bans.append(
                {
                    "isPick": bool(pb.get("is_pick")),
                    "heroId": pb_hid,
                    "hero": hero_map.get(pb_hid, f"未知英雄#{pb_hid}"),
                    "team": "radiant" if int(pb.get("team") or 0) == 0 else "dire",
                    "order": int(pb.get("order") or 0),
                }
            )

        day_list = grouped_days.setdefault(date_label, [])
        day_list.append(
            {
                "matchNo": len(day_list) + 1,
                "matchId": mid,
                "startTime": start_str,
                "duration": dur_str,
                "openDotaParsed": od_extra["parsed"],
                "radiantScore": int(detail.get("radiant_score") or 0),
                "direScore": int(detail.get("dire_score") or 0),
                "picksBans": picks_bans,
                "teamA": {
                    "name": "天辉",
                    "result": "胜" if radiant_win else "负",
                    "players": team_a_players,
                },
                "teamB": {
                    "name": "夜魇",
                    "result": "负" if radiant_win else "胜",
                    "players": team_b_players,
                },
            }
        )

    # 同步写入持久化联赛扩展数据文件 league_details.json（供网页渲染出装/伤害/GPM/BP）
    existing_details = {"leagueId": args.league_id, "matchesByKey": {}}
    if LEAGUE_DETAILS_FILE.exists():
        try:
            existing_details = json.loads(LEAGUE_DETAILS_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    by_key = existing_details.setdefault("matchesByKey", {})
    for dlabel, mlist in grouped_days.items():
        for m in mlist:
            key = f"{dlabel}#{m['matchNo']}"
            p_by_name = {}
            for p in m["teamA"]["players"] + m["teamB"]["players"]:
                p_by_name[p["shortName"]] = {
                    "hero": p["hero"],
                    "gpm": p["gpm"],
                    "xpm": p["xpm"],
                    "heroDamage": p["heroDamage"],
                    "towerDamage": p["towerDamage"],
                    "heroHealing": p["heroHealing"],
                    "netWorth": p["netWorth"],
                    "lastHits": p["lastHits"],
                    "denies": p["denies"],
                    "items": p["items"],
                }
            by_key[key] = {
                "matchId": m["matchId"],
                "startTime": m["startTime"],
                "duration": m["duration"],
                "picksBans": m["picksBans"],
                "players": p_by_name,
            }
    existing_details["updatedAt"] = dt.datetime.now(TZ_CN).strftime("%Y-%m-%d %H:%M:%S")
    LEAGUE_DETAILS_FILE.write_text(json.dumps(existing_details, ensure_ascii=False, indent=2), encoding="utf-8")

    out_payload = {
        "leagueId": args.league_id,
        "fetchedAt": dt.datetime.now(TZ_CN).strftime("%Y-%m-%d %H:%M:%S"),
        "days": grouped_days,
        "newAccountIdSuggestions": new_account_suggestions,
        "unmappedPlayers": unmapped_players,
    }

    out_path = Path(args.out) if args.out else (
        ROOT_DIR / f"pending_league_{(args.date or 'all').replace('.', '')}.json"
    )
    out_path.write_text(json.dumps(out_payload, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"\n[4/4] 采集完成！结果已保存至: {out_path}")
    for dlabel, mlist in grouped_days.items():
        print(f"\n=== 赛日 {dlabel}（共 {len(mlist)} 场）===")
        for m in mlist:
            print(f"  场{m['matchNo']} | Match {m['matchId']} | {m['startTime']} ({m['duration']}) | 天辉 {m['radiantScore']}:{m['direScore']} 夜魇 | OD解析={m['openDotaParsed']}")
            for tkey in ("teamA", "teamB"):
                tm = m[tkey]
                print(f"    [{tm['name']}·{tm['result']}]")
                for p in tm["players"]:
                    flags = []
                    if p["rampage"]:
                        flags.append(f"暴走x{p['rampage']}")
                    if p["isDouble"]:
                        flags.append("公屏双倍?")
                    fstr = (" | " + ",".join(flags)) if flags else ""
                    print(f"      {p['shortName']:<12} | {p['hero']:<6} | {p['kills']:>2}/{p['deaths']:>2}/{p['assists']:>2} | ID={p['accountId']} ({p['persona']}){fstr}")

    if new_account_suggestions:
        print(f"\n[自动识别可绑定数字ID]: {len(new_account_suggestions)} 人")
    if unmapped_players:
        print(f"\n[待认领新选手]: {unmapped_players}")


if __name__ == "__main__":
    main()
