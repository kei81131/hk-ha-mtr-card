const HK_HA_MTR_CARD_VERSION = "1.0.0";
const MTR_NEXT_TRAIN_API = "https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php";

const MTR_LINES = {
  AEL: {
    name: "機場快綫",
    en: "Airport Express",
    color: "#00888A",
    directions: {UP: "往機場／博覽館", DOWN: "往香港"},
    stations: [
      ["HOK", "香港"], ["KOW", "九龍"], ["TSY", "青衣"],
      ["AIR", "機場"], ["AWE", "博覽館"]
    ]
  },
  TCL: {
    name: "東涌綫",
    en: "Tung Chung Line",
    color: "#F7943E",
    directions: {UP: "往東涌", DOWN: "往香港"},
    stations: [
      ["HOK", "香港"], ["KOW", "九龍"], ["OLY", "奧運"],
      ["NAC", "南昌"], ["LAK", "荔景"], ["TSY", "青衣"],
      ["SUN", "欣澳"], ["TUC", "東涌"]
    ]
  },
  TML: {
    name: "屯馬綫",
    en: "Tuen Ma Line",
    color: "#9A3820",
    directions: {UP: "往屯門", DOWN: "往烏溪沙"},
    stations: [
      ["WKS", "烏溪沙"], ["MOS", "馬鞍山"], ["HEO", "恆安"],
      ["TSH", "大水坑"], ["SHM", "石門"], ["CIO", "第一城"],
      ["STW", "沙田圍"], ["CKT", "車公廟"], ["TAW", "大圍"],
      ["HIK", "顯徑"], ["DIH", "鑽石山"], ["KAT", "啟德"],
      ["SUW", "宋皇臺"], ["TKW", "土瓜灣"], ["HOM", "何文田"],
      ["HUH", "紅磡"], ["ETS", "尖東"], ["AUS", "柯士甸"],
      ["NAC", "南昌"], ["MEF", "美孚"], ["TWW", "荃灣西"],
      ["KSR", "錦上路"], ["YUL", "元朗"], ["LOP", "朗屏"],
      ["TIS", "天水圍"], ["SIH", "兆康"], ["TUM", "屯門"]
    ]
  },
  TKL: {
    name: "將軍澳綫",
    en: "Tseung Kwan O Line",
    color: "#7D499D",
    directions: {UP: "往寶琳／康城", DOWN: "往調景嶺／北角"},
    stations: [
      ["NOP", "北角"], ["QUB", "鰂魚涌"], ["YAT", "油塘"],
      ["TIK", "調景嶺"], ["TKO", "將軍澳"], ["LHP", "康城"],
      ["HAH", "坑口"], ["POA", "寶琳"]
    ]
  },
  EAL: {
    name: "東鐵綫",
    en: "East Rail Line",
    color: "#53B7E8",
    directions: {
      UP: "往落馬洲／羅湖／上水等",
      DOWN: "往金鐘／紅磡／旺角東"
    },
    stations: [
      ["ADM", "金鐘"], ["EXC", "會展"], ["HUH", "紅磡"],
      ["MKK", "旺角東"], ["KOT", "九龍塘"], ["TAW", "大圍"],
      ["SHT", "沙田"], ["FOT", "火炭"], ["RAC", "馬場"],
      ["UNI", "大學"], ["TAP", "大埔墟"], ["TWO", "太和"],
      ["FAN", "粉嶺"], ["SHS", "上水"], ["LOW", "羅湖"],
      ["LMC", "落馬洲"]
    ]
  },
  SIL: {
    name: "南港島綫",
    en: "South Island Line",
    color: "#B5BD00",
    directions: {UP: "往海怡半島", DOWN: "往金鐘"},
    stations: [
      ["ADM", "金鐘"], ["OCP", "海洋公園"], ["WCH", "黃竹坑"],
      ["LET", "利東"], ["SOH", "海怡半島"]
    ]
  },
  TWL: {
    name: "荃灣綫",
    en: "Tsuen Wan Line",
    color: "#ED1D24",
    directions: {UP: "往荃灣", DOWN: "往中環"},
    stations: [
      ["CEN", "中環"], ["ADM", "金鐘"], ["TST", "尖沙咀"],
      ["JOR", "佐敦"], ["YMT", "油麻地"], ["MOK", "旺角"],
      ["PRE", "太子"], ["SSP", "深水埗"], ["CSW", "長沙灣"],
      ["LCK", "荔枝角"], ["MEF", "美孚"], ["LAK", "荔景"],
      ["KWF", "葵芳"], ["KWH", "葵興"], ["TWH", "大窩口"],
      ["TSW", "荃灣"]
    ]
  },
  ISL: {
    name: "港島綫",
    en: "Island Line",
    color: "#007DC5",
    directions: {UP: "往柴灣", DOWN: "往堅尼地城"},
    stations: [
      ["KET", "堅尼地城"], ["HKU", "香港大學"], ["SYP", "西營盤"],
      ["SHW", "上環"], ["CEN", "中環"], ["ADM", "金鐘"],
      ["WAC", "灣仔"], ["CAB", "銅鑼灣"], ["TIH", "天后"],
      ["FOH", "炮台山"], ["NOP", "北角"], ["QUB", "鰂魚涌"],
      ["TAK", "太古"], ["SWH", "西灣河"], ["SKW", "筲箕灣"],
      ["HFC", "杏花邨"], ["CHW", "柴灣"]
    ]
  },
  KTL: {
    name: "觀塘綫",
    en: "Kwun Tong Line",
    color: "#00AB4E",
    directions: {UP: "往調景嶺", DOWN: "往黃埔"},
    stations: [
      ["WHA", "黃埔"], ["HOM", "何文田"], ["YMT", "油麻地"],
      ["MOK", "旺角"], ["PRE", "太子"], ["SKM", "石硤尾"],
      ["KOT", "九龍塘"], ["LOF", "樂富"], ["WTS", "黃大仙"],
      ["DIH", "鑽石山"], ["CHH", "彩虹"], ["KOB", "九龍灣"],
      ["NTK", "牛頭角"], ["KWT", "觀塘"], ["LAT", "藍田"],
      ["YAT", "油塘"], ["TIK", "調景嶺"]
    ]
  },
  DRL: {
    name: "迪士尼綫",
    en: "Disneyland Resort Line",
    color: "#E879B9",
    directions: {UP: "往欣澳", DOWN: "往迪士尼"},
    stations: [["SUN", "欣澳"], ["DIS", "迪士尼"]]
  }
};

const STATION_NAMES = Object.values(MTR_LINES).reduce((map, line) => {
  line.stations.forEach(([code, name]) => {
    if (!map[code]) map[code] = name;
  });
  return map;
}, {});

const DEFAULT_CONFIG = {
  type: "custom:hk-ha-mtr-card",
  title: "港鐵下一班車",
  session_key: "auto",
  update_interval: 30,
  session_minutes: 15,
  max_trains: 4,
  queries: []
};

const HK_HA_MTR_SESSIONS = window.__hkHaMtrCardSessions || new Map();
window.__hkHaMtrCardSessions = HK_HA_MTR_SESSIONS;

const clone = (value) => JSON.parse(JSON.stringify(value));
const finiteNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;"
})[char]);

function parseMtrTime(value) {
  const text = String(value || "").trim();
  if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(text)) return null;
  const parsed = Date.parse(`${text.replace(" ", "T")}+08:00`);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatHongKongTime(value) {
  const time = Number(value);
  if (!Number.isFinite(time)) return "--:--";
  return new Date(time).toLocaleTimeString("zh-HK", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Hong_Kong"
  });
}

function hashSessionIdentity(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function normalizeQuery(query = {}, index = 0) {
  const line = MTR_LINES[String(query.line || "").toUpperCase()] ? String(query.line).toUpperCase() : "AEL";
  const stations = MTR_LINES[line].stations;
  const station = stations.some(([code]) => code === String(query.station || "").toUpperCase())
    ? String(query.station).toUpperCase()
    : stations[0][0];
  const direction = ["UP", "DOWN", "BOTH"].includes(String(query.direction || "").toUpperCase())
    ? String(query.direction).toUpperCase()
    : "BOTH";
  return {
    id: String(query.id || `query_${index + 1}`),
    name: String(query.name || `查詢 ${index + 1}`),
    line,
    station,
    direction
  };
}

function normalizeConfig(config = {}) {
  const merged = {...clone(DEFAULT_CONFIG), ...clone(config)};
  merged.title = String(merged.title || DEFAULT_CONFIG.title);
  merged.session_key = String(merged.session_key || "auto").trim() || "auto";
  merged.update_interval = Math.max(10, finiteNumber(merged.update_interval, 30));
  merged.session_minutes = Math.max(1, finiteNumber(merged.session_minutes, 15));
  merged.max_trains = Math.min(4, Math.max(1, finiteNumber(merged.max_trains, 4)));
  merged.queries = Array.isArray(config.queries)
    ? config.queries.map((query, index) => normalizeQuery(query, index))
    : [];
  return merged;
}

function resolveSessionKey(config = {}) {
  const requested = String(config.session_key || "auto").trim();
  if (requested && requested !== "auto" && requested !== "hk_ha_mtr_card") return requested;
  const identity = JSON.stringify({
    title: config.title,
    update_interval: config.update_interval,
    session_minutes: config.session_minutes,
    max_trains: config.max_trains,
    queries: config.queries
  });
  return `auto_${hashSessionIdentity(identity)}`;
}

function stationName(lineCode, stationCode) {
  const line = MTR_LINES[lineCode];
  return line?.stations.find(([code]) => code === stationCode)?.[1] || STATION_NAMES[stationCode] || stationCode;
}

function directionName(lineCode, direction) {
  return MTR_LINES[lineCode]?.directions?.[direction] || direction;
}

async function fetchJson(url, {signal} = {}) {
  const target = `${url}${url.includes("?") ? "&" : "?"}_=${Date.now()}`;
  const response = await fetch(target, {
    method: "GET",
    cache: "no-store",
    signal,
    headers: {Accept: "application/json"}
  });
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

class HkHaMtrCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode: "open"});
    this._config = normalizeConfig();
    this._sessionKey = resolveSessionKey(this._config);
    this._status = "idle";
    this._activeQuery = null;
    this._result = null;
    this._updatedAt = null;
    this._expiresAt = null;
    this._lastError = "";
    this._sessionSerial = 0;
    this._refreshTimer = null;
    this._expiryTimer = null;
    this._clockTimer = null;
    this._requestController = null;
    this._connected = false;
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);
  }

  static getConfigElement() {
    return document.createElement("hk-ha-mtr-card-editor");
  }

  static getStubConfig() {
    return clone(DEFAULT_CONFIG);
  }

  setConfig(config) {
    if (!config || typeof config !== "object") {
      throw new Error("Invalid HK HA MTR Card configuration");
    }
    const normalized = normalizeConfig(config);
    const nextSessionKey = resolveSessionKey(normalized);
    if (this._sessionKey && this._sessionKey !== nextSessionKey) {
      const oldEntry = HK_HA_MTR_SESSIONS.get(this._sessionKey);
      oldEntry?.subscribers.delete(this);
      if (oldEntry?.owner === this) {
        this._invalidateSession();
        oldEntry.owner = null;
      }
    }
    this._config = normalized;
    this._sessionKey = nextSessionKey;
    if (this._connected) {
      const entry = this._sessionEntry();
      entry.subscribers.add(this);
      if (entry.owner && entry.owner !== this) {
        this._adoptSession(entry.owner);
      } else if (!entry.owner) {
        this._restorePersistedSession(entry);
      }
      this._render();
    }
  }

  set hass(value) {
    this._hass = value;
  }

  connectedCallback() {
    this._connected = true;
    document.addEventListener("visibilitychange", this._onVisibilityChange);
    const entry = this._sessionEntry();
    entry.subscribers.add(this);
    if (entry.owner && entry.owner !== this) {
      this._adoptSession(entry.owner);
    } else if (!entry.owner) {
      this._restorePersistedSession(entry);
    }
    this._render();
  }

  disconnectedCallback() {
    this._connected = false;
    document.removeEventListener("visibilitychange", this._onVisibilityChange);
    this._sessionEntry().subscribers.delete(this);
  }

  getCardSize() {
    const directions = this._result?.groups?.length || 1;
    const trains = this._result?.groups?.reduce((sum, group) => sum + (group.trains?.length || 0), 0) || 2;
    return 3 + directions + Math.ceil(trains * 1.2);
  }

  getGridOptions() {
    return {columns: "full", min_columns: 6};
  }

  _sessionEntry() {
    const key = this._sessionKey || resolveSessionKey(this._config);
    if (!HK_HA_MTR_SESSIONS.has(key)) {
      HK_HA_MTR_SESSIONS.set(key, {owner: null, subscribers: new Set()});
    }
    return HK_HA_MTR_SESSIONS.get(key);
  }

  _storageKey() {
    return `hk-ha-mtr-card:session:${this._sessionKey}`;
  }

  _invalidateSession() {
    this._sessionSerial += 1;
    if (this._refreshTimer) clearTimeout(this._refreshTimer);
    if (this._expiryTimer) clearTimeout(this._expiryTimer);
    if (this._clockTimer) clearInterval(this._clockTimer);
    this._refreshTimer = null;
    this._expiryTimer = null;
    this._clockTimer = null;
    if (this._requestController) this._requestController.abort();
    this._requestController = null;
  }

  _persistSession() {
    if (this._sessionEntry().owner !== this) return;
    try {
      if (this._status === "idle" || !this._activeQuery) {
        window.sessionStorage?.removeItem(this._storageKey());
        return;
      }
      window.sessionStorage?.setItem(this._storageKey(), JSON.stringify({
        version: 1,
        status: this._status,
        active_query_id: this._activeQuery.id,
        active_query: this._activeQuery,
        result: this._result,
        updated_at: this._updatedAt,
        expires_at: this._expiresAt,
        last_error: this._lastError
      }));
    } catch (error) {
      console.warn("HK HA MTR Card could not persist its browser session", error);
    }
  }

  _restorePersistedSession(entry) {
    try {
      const raw = window.sessionStorage?.getItem(this._storageKey());
      if (!raw) return false;
      const snapshot = JSON.parse(raw);
      const query = this._config.queries.find((item) => item.id === snapshot.active_query_id) || snapshot.active_query;
      if (!query || !snapshot.expires_at) {
        window.sessionStorage?.removeItem(this._storageKey());
        return false;
      }
      this._activeQuery = normalizeQuery(query);
      this._result = snapshot.result || null;
      this._updatedAt = snapshot.updated_at || null;
      this._expiresAt = Number(snapshot.expires_at);
      this._lastError = String(snapshot.last_error || "");
      this._status = Date.now() >= this._expiresAt ? "expired" : String(snapshot.status || "loading");
      entry.owner = this;
      entry.subscribers.add(this);
      if (this._status === "expired") {
        this._result = null;
        this._persistSession();
        return true;
      }
      this._sessionSerial += 1;
      const sessionId = this._sessionSerial;
      this._expiryTimer = setTimeout(
        () => this._expireSession(sessionId),
        Math.max(0, this._expiresAt - Date.now())
      );
      this._clockTimer = setInterval(() => {
        if (sessionId === this._sessionSerial && this._connected) this._render();
      }, 15000);
      const staleFor = this._updatedAt ? Date.now() - this._updatedAt : Infinity;
      const nextDelay = Math.max(0, this._config.update_interval * 1000 - staleFor);
      this._refreshTimer = setTimeout(() => this._refresh(sessionId), nextDelay);
      return true;
    } catch (error) {
      console.warn("HK HA MTR Card could not restore its browser session", error);
      try { window.sessionStorage?.removeItem(this._storageKey()); } catch (_) {}
      return false;
    }
  }

  _adoptSession(owner) {
    this._status = owner._status;
    this._activeQuery = owner._activeQuery ? clone(owner._activeQuery) : null;
    this._result = owner._result ? clone(owner._result) : null;
    this._updatedAt = owner._updatedAt;
    this._expiresAt = owner._expiresAt;
    this._lastError = owner._lastError;
  }

  async _startQuery(queryId) {
    const query = this._config.queries.find((item) => item.id === queryId);
    if (!query) return;
    const entry = this._sessionEntry();
    if (entry.owner && entry.owner !== this) entry.owner._invalidateSession();
    entry.owner = this;
    entry.subscribers.add(this);
    this._invalidateSession();
    const sessionId = this._sessionSerial;
    this._activeQuery = clone(query);
    this._result = null;
    this._updatedAt = null;
    this._lastError = "";
    this._status = "loading";
    this._expiresAt = Date.now() + this._config.session_minutes * 60 * 1000;
    this._expiryTimer = setTimeout(
      () => this._expireSession(sessionId),
      Math.max(0, this._expiresAt - Date.now())
    );
    this._clockTimer = setInterval(() => {
      if (sessionId === this._sessionSerial && this._connected) this._render();
    }, 15000);
    this._render();
    await this._refresh(sessionId);
  }

  _stopQuery() {
    const entry = this._sessionEntry();
    if (entry.owner && entry.owner !== this) {
      entry.owner._stopQuery();
      return;
    }
    this._invalidateSession();
    this._status = "idle";
    this._activeQuery = null;
    this._result = null;
    this._updatedAt = null;
    this._expiresAt = null;
    this._lastError = "";
    try { window.sessionStorage?.removeItem(this._storageKey()); } catch (_) {}
    this._render();
  }

  _expireSession(sessionId) {
    if (sessionId !== this._sessionSerial) return;
    this._invalidateSession();
    this._status = "expired";
    this._result = null;
    this._render();
  }

  async _refresh(sessionId) {
    if (
      sessionId !== this._sessionSerial ||
      !this._activeQuery ||
      !this._expiresAt ||
      Date.now() >= this._expiresAt
    ) {
      if (this._expiresAt && Date.now() >= this._expiresAt) this._expireSession(sessionId);
      return;
    }

    if (this._requestController) this._requestController.abort();
    this._requestController = new AbortController();
    const signal = this._requestController.signal;

    try {
      const result = await this._fetchSchedule(this._activeQuery, signal);
      if (sessionId !== this._sessionSerial || signal.aborted) return;
      this._result = result;
      this._updatedAt = Date.now();
      this._lastError = "";
      this._status = result.kind === "alert" ? "alert" : "active";
    } catch (error) {
      if (signal.aborted || sessionId !== this._sessionSerial) return;
      this._updatedAt = Date.now();
      this._lastError = this._friendlyError(error);
      this._status = this._result ? "degraded" : "error";
    }

    this._render();
    if (Date.now() < this._expiresAt) {
      this._refreshTimer = setTimeout(
        () => this._refresh(sessionId),
        this._config.update_interval * 1000
      );
    } else {
      this._expireSession(sessionId);
    }
  }

  async _fetchSchedule(query, signal) {
    const url = `${MTR_NEXT_TRAIN_API}?line=${encodeURIComponent(query.line)}&sta=${encodeURIComponent(query.station)}&lang=TC`;
    const payload = await fetchJson(url, {signal});
    const receivedAtMs = Date.now();

    if (Number(payload?.status) !== 1) {
      return {
        kind: "alert",
        message: String(payload?.message || "港鐵現正實施特別列車服務安排"),
        url: String(payload?.url || ""),
        is_delay: String(payload?.isdelay || "").toUpperCase() === "Y",
        received_at_ms: receivedAtMs
      };
    }

    const key = `${query.line}-${query.station}`;
    const stationData = payload?.data?.[key] || {};
    const apiCurrentRaw = stationData.curr_time || payload.curr_time;
    const apiCurrentMs = parseMtrTime(apiCurrentRaw) ?? receivedAtMs;
    const requestedDirections = query.direction === "BOTH" ? ["UP", "DOWN"] : [query.direction];
    const groups = requestedDirections.map((direction) => {
      const trains = (Array.isArray(stationData?.[direction]) ? stationData[direction] : [])
        .slice()
        .sort((a, b) => finiteNumber(a?.seq, 99) - finiteNumber(b?.seq, 99))
        .slice(0, this._config.max_trains)
        .map((train) => ({
          seq: finiteNumber(train?.seq, 0),
          destination_code: String(train?.dest || ""),
          destination: stationName(query.line, String(train?.dest || "")),
          platform: String(train?.plat ?? ""),
          time_raw: String(train?.time || ""),
          time_ms: parseMtrTime(train?.time),
          timetype: String(train?.timetype || ""),
          route: String(train?.route || "")
        }));
      return {
        direction,
        label: directionName(query.line, direction),
        trains
      };
    });

    return {
      kind: "ok",
      message: String(payload?.message || "successful"),
      is_delay: String(payload?.isdelay || "").toUpperCase() === "Y",
      api_current_ms: apiCurrentMs,
      received_at_ms: receivedAtMs,
      system_time_raw: String(stationData.sys_time || payload.sys_time || ""),
      groups
    };
  }

  _friendlyError(error) {
    const status = Number(error?.status);
    if (status === 429 || String(error?.message || "").includes("HTTP 429")) {
      return "查詢太頻密（HTTP 429），Card 會按原定時間稍後再試";
    }
    if (status === 500 || String(error?.message || "").includes("HTTP 500")) {
      return "港鐵公開數據服務暫時出錯（HTTP 500）";
    }
    if (error?.name === "TypeError") {
      return "無法連接港鐵公開數據，請檢查網絡、DNS 或瀏覽器限制";
    }
    return String(error?.message || error || "查詢失敗");
  }

  _handleVisibilityChange() {
    const owner = this._sessionEntry().owner;
    if (owner && owner !== this) {
      owner._handleVisibilityChange();
      return;
    }
    if (document.visibilityState !== "visible" || !this._activeQuery || !this._expiresAt) return;
    if (Date.now() >= this._expiresAt) {
      this._expireSession(this._sessionSerial);
      return;
    }
    const staleFor = this._updatedAt ? Date.now() - this._updatedAt : Infinity;
    if (staleFor >= this._config.update_interval * 1000) {
      if (this._refreshTimer) clearTimeout(this._refreshTimer);
      this._refreshTimer = null;
      this._refresh(this._sessionSerial);
    }
  }

  _statusText() {
    if (!this._config.queries.length) return "尚未設定查詢按鈕";
    if (this._status === "idle") return "按查詢按鈕後先會連接港鐵公開數據";
    if (this._status === "loading") return "正在查詢下一班車…";
    if (this._status === "expired") return "查詢時段已結束，請重新按查詢按鈕";
    const remaining = this._expiresAt
      ? Math.max(0, Math.ceil((this._expiresAt - Date.now()) / 60000))
      : 0;
    const updated = this._updatedAt ? formatHongKongTime(this._updatedAt) : "--:--";
    if (this._status === "error") return `查詢失敗 · 尚餘約 ${remaining} 分鐘 · ${updated}`;
    if (this._status === "degraded") return `暫時更新失敗，保留上次資料 · 尚餘約 ${remaining} 分鐘 · ${updated}`;
    if (this._status === "alert") return `港鐵服務提示 · 尚餘約 ${remaining} 分鐘 · ${updated}`;
    return `每 ${this._config.update_interval} 秒更新 · 尚餘約 ${remaining} 分鐘 · ${updated}`;
  }

  _estimatedApiNow() {
    if (!this._result || !Number.isFinite(this._result.api_current_ms)) return Date.now();
    const elapsed = Math.max(0, Date.now() - finiteNumber(this._result.received_at_ms, Date.now()));
    return this._result.api_current_ms + elapsed;
  }

  _displayGroups() {
    if (!Array.isArray(this._result?.groups)) return [];
    const reference = this._estimatedApiNow();
    return this._result.groups.map((group) => ({
      ...group,
      trains: (group.trains || [])
        .filter((train) => Number.isFinite(train.time_ms) && train.time_ms >= reference - 60000)
        .map((train) => ({
          ...train,
          minutes: Math.max(0, Math.ceil((train.time_ms - reference) / 60000))
        }))
    }));
  }

  _message(icon, title, detail, extra = "") {
    return `<div class="message">
      <div class="message-icon">${icon}</div>
      <div class="message-title">${escapeHtml(title)}</div>
      <div class="message-detail">${escapeHtml(detail)}</div>
      ${extra}
    </div>`;
  }

  _renderTrain(train) {
    const due = train.minutes <= 0 ? "即將到站" : `${train.minutes} 分鐘`;
    const urgent = train.minutes <= 2 ? "urgent" : "";
    const platform = train.platform ? `${escapeHtml(train.platform)} 號月台` : "月台待定";
    const remarks = [];
    if (train.timetype === "A") remarks.push("到站時間");
    if (train.timetype === "D") remarks.push("開出時間");
    if (train.route === "RAC") remarks.push("經馬場");
    return `<div class="train-row ${urgent}">
      <div class="destination">
        <span class="arrow">➜</span>
        <div><small>往</small><strong>${escapeHtml(train.destination || train.destination_code || "目的地待定")}</strong></div>
      </div>
      <div class="arrival">
        <strong>${escapeHtml(due)}</strong>
        <small>${formatHongKongTime(train.time_ms)}</small>
      </div>
      <div class="train-meta">
        <span>🚉 ${platform}</span>
        ${remarks.length ? `<span>${escapeHtml(remarks.join(" · "))}</span>` : ""}
      </div>
    </div>`;
  }

  _renderResult() {
    if (!this._config.queries.length) {
      return this._message("⚙️", "尚未設定查詢", "請開啟 Card Editor，新增路線、車站及方向");
    }
    if (this._status === "idle") {
      return this._message("🚇", "準備查詢", "撳上面其中一個按鈕，Card 先會開始查詢下一班車");
    }
    if (this._status === "loading") {
      return `<div class="skeleton-wrap">
        <div class="skeleton"><span></span><span></span><span></span></div>
        <div class="skeleton"><span></span><span></span><span></span></div>
      </div>`;
    }
    if (this._status === "expired") {
      return this._message("⏱️", "查詢時段已結束", "為免長期查詢及顯示過時資料，請重新按查詢按鈕");
    }
    if (this._status === "error" && !this._result) {
      return this._message("⚠️", "未能取得下一班車", this._lastError || "請檢查網絡或稍後再試");
    }
    if (this._result?.kind === "alert") {
      const link = this._result.url
        ? `<a class="alert-link" href="${escapeHtml(this._result.url)}" target="_blank" rel="noopener noreferrer">查看港鐵通告</a>`
        : "";
      return this._message("⚠️", "港鐵服務提示", this._result.message, link);
    }

    const groups = this._displayGroups();
    const hasAnyTrain = groups.some((group) => group.trains.length > 0);
    const warning = [
      this._result?.is_delay ? "⚠️ 港鐵資料顯示列車服務有延誤" : "",
      this._status === "degraded" ? `⚠️ ${this._lastError}` : ""
    ].filter(Boolean).map((text) => `<div class="warning">${escapeHtml(text)}</div>`).join("");

    if (!hasAnyTrain) {
      const detail = this._result?.is_delay
        ? "目前沒有正常列車資料，可能與延誤或服務調整有關"
        : "所選方向暫時沒有下一班列車資料，亦可能已過尾班車";
      return `${warning}${this._message("🕒", "暫時沒有列車資料", detail)}`;
    }

    return `${warning}${groups.map((group) => {
      const rows = group.trains.length
        ? group.trains.map((train) => this._renderTrain(train)).join("")
        : `<div class="empty-direction">此方向暫時沒有下一班車</div>`;
      return `<section class="direction-section">
        <div class="direction-heading">
          <strong>${escapeHtml(group.label)}</strong>
          <span>${escapeHtml(group.direction)}</span>
        </div>
        <div class="train-list">${rows}</div>
      </section>`;
    }).join("")}`;
  }

  _render(broadcast = true) {
    if (!this.shadowRoot) return;
    if (broadcast) {
      const entry = this._sessionEntry();
      if (entry.owner === this) {
        this._persistSession();
        entry.subscribers.forEach((subscriber) => {
          if (subscriber !== this && subscriber._connected) {
            subscriber._adoptSession(this);
            subscriber._render(false);
          }
        });
      }
    }

    const queries = this._config.queries || [];
    const buttons = queries.map((query) => {
      const active = this._activeQuery?.id === query.id && !["idle", "expired"].includes(this._status);
      const line = MTR_LINES[query.line];
      return `<button class="query-button ${active ? "active" : ""}" data-query="${escapeHtml(query.id)}" style="--button-line:${escapeHtml(line.color)}">
        <span class="line-dot"></span>
        <span class="button-copy">
          <strong>${escapeHtml(query.name)}</strong>
          <small>${escapeHtml(line.name)} · ${escapeHtml(stationName(query.line, query.station))}</small>
        </span>
      </button>`;
    }).join("");

    const activeLine = this._activeQuery ? MTR_LINES[this._activeQuery.line] : null;
    const activeSummary = this._activeQuery
      ? `<div class="active-summary" style="--line-color:${escapeHtml(activeLine.color)}">
          <span class="line-pill">${escapeHtml(activeLine.name)}</span>
          <strong>${escapeHtml(stationName(this._activeQuery.line, this._activeQuery.station))}站</strong>
          <span>${escapeHtml(this._activeQuery.direction === "BOTH" ? "兩個方向" : directionName(this._activeQuery.line, this._activeQuery.direction))}</span>
        </div>`
      : "";

    this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;color:var(--primary-text-color)}
        ha-card{overflow:hidden;border-radius:20px;background:var(--card-background-color,var(--ha-card-background));box-shadow:var(--ha-card-box-shadow)}
        .top-accent{height:5px;background:${activeLine ? escapeHtml(activeLine.color) : "var(--primary-color)"}}
        .header{padding:16px 16px 12px}.title-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}.title{font-size:19px;font-weight:800}.version{color:var(--secondary-text-color);font-size:10px}
        .query-buttons{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px}.query-button{appearance:none;display:flex;align-items:center;gap:10px;min-width:0;padding:12px;border:1px solid var(--divider-color);border-radius:14px;color:var(--primary-text-color);background:color-mix(in srgb,var(--card-background-color) 94%,var(--button-line));cursor:pointer;text-align:left;transition:.18s ease}.query-button:hover{border-color:var(--button-line);transform:translateY(-1px)}.query-button.active{border-color:var(--button-line);background:color-mix(in srgb,var(--button-line) 14%,var(--card-background-color));box-shadow:0 0 0 1px color-mix(in srgb,var(--button-line) 55%,transparent)}.line-dot{width:12px;height:32px;border-radius:9px;background:var(--button-line);flex:0 0 auto}.button-copy{display:flex;flex-direction:column;min-width:0;gap:2px}.button-copy strong,.button-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.button-copy strong{font-size:14px}.button-copy small{color:var(--secondary-text-color);font-size:11px}
        .controls{display:flex;align-items:center;gap:10px;margin-top:10px}.stop-button{appearance:none;padding:8px 12px;border:1px solid var(--error-color,#db4437);border-radius:10px;color:var(--error-color,#db4437);background:transparent;cursor:pointer;font-weight:700}.status{min-width:0;color:var(--secondary-text-color);font-size:11px;line-height:1.35}.body{padding:0 16px 14px}.active-summary{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--line-color) 10%,transparent);font-size:12px}.line-pill{padding:4px 8px;border-radius:999px;color:white;background:var(--line-color);font-weight:800}.active-summary strong{font-size:15px}.active-summary>span:last-child{color:var(--secondary-text-color)}
        .warning{margin:0 0 8px;padding:9px 11px;border-radius:10px;background:color-mix(in srgb,var(--warning-color,#ff9800) 14%,transparent);font-size:12px}.direction-section{margin-bottom:12px;border:1px solid var(--divider-color);border-radius:15px;overflow:hidden}.direction-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)}.direction-heading strong{font-size:14px}.direction-heading span{color:var(--secondary-text-color);font-size:10px}.train-list{display:flex;flex-direction:column}.train-row{display:grid;grid-template-columns:minmax(110px,1.2fr) minmax(92px,.8fr);gap:8px 12px;padding:12px;border-top:1px solid var(--divider-color)}.train-row:first-child{border-top:0}.train-row.urgent{background:color-mix(in srgb,var(--error-color,#db4437) 6%,transparent)}.destination{display:flex;align-items:center;gap:8px;min-width:0}.arrow{font-size:18px}.destination div{display:flex;align-items:baseline;gap:5px;min-width:0}.destination small{color:var(--secondary-text-color)}.destination strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:17px}.arrival{text-align:right}.arrival strong{display:block;font-size:20px}.urgent .arrival strong{color:var(--error-color,#db4437)}.arrival small{color:var(--secondary-text-color)}.train-meta{grid-column:1/-1;display:flex;flex-wrap:wrap;justify-content:space-between;gap:5px;color:var(--secondary-text-color);font-size:11px}.empty-direction{padding:15px;color:var(--secondary-text-color);text-align:center;font-size:12px}
        .message{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:150px;padding:22px;text-align:center}.message-icon{font-size:34px}.message-title{margin-top:8px;font-size:16px;font-weight:800}.message-detail{max-width:520px;margin-top:5px;color:var(--secondary-text-color);font-size:12px;line-height:1.55}.alert-link{display:inline-block;margin-top:12px;padding:8px 12px;border-radius:9px;color:var(--text-primary-color,#fff);background:var(--primary-color);text-decoration:none;font-size:12px;font-weight:700}.skeleton-wrap{display:flex;flex-direction:column;gap:10px}.skeleton{padding:14px;border:1px solid var(--divider-color);border-radius:14px}.skeleton span{display:block;height:12px;margin:8px 0;border-radius:8px;background:linear-gradient(90deg,color-mix(in srgb,var(--primary-text-color) 5%,transparent),color-mix(in srgb,var(--primary-text-color) 13%,transparent),color-mix(in srgb,var(--primary-text-color) 5%,transparent));background-size:220% 100%;animation:shimmer 1.4s infinite}.skeleton span:nth-child(1){width:42%}.skeleton span:nth-child(2){height:24px;width:72%}.skeleton span:nth-child(3){width:58%}@keyframes shimmer{to{background-position:-220% 0}}
        .footer{padding:9px 16px;border-top:1px solid var(--divider-color);color:var(--secondary-text-color);font-size:9px;text-align:right}
        @media(max-width:480px){.header{padding:14px 12px 10px}.body{padding:0 12px 12px}.query-buttons{grid-template-columns:1fr 1fr}.train-row{grid-template-columns:minmax(0,1fr) auto}.arrival strong{font-size:18px}.destination strong{font-size:15px}}
        @media(max-width:340px){.query-buttons{grid-template-columns:1fr}.controls{align-items:flex-start;flex-direction:column}}
      </style>
      <ha-card>
        <div class="top-accent"></div>
        <div class="header">
          <div class="title-row"><div class="title">${escapeHtml(this._config.title)}</div><div class="version">v${HK_HA_MTR_CARD_VERSION}</div></div>
          <div class="query-buttons">${buttons}</div>
          <div class="controls">
            ${this._activeQuery && this._status !== "idle" ? `<button class="stop-button" data-stop>停止更新</button>` : ""}
            <div class="status">${escapeHtml(this._statusText())}</div>
          </div>
        </div>
        <div class="body">${activeSummary}${this._renderResult()}</div>
        <div class="footer">資料來源：港鐵 Next Train Open Data · 此 Card 並非港鐵官方產品</div>
      </ha-card>`;

    this.shadowRoot.querySelectorAll("[data-query]").forEach((button) => {
      button.addEventListener("click", () => this._startQuery(button.dataset.query));
    });
    this.shadowRoot.querySelector("[data-stop]")?.addEventListener("click", () => this._stopQuery());
  }
}

class HkHaMtrCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode: "open"});
    this._config = normalizeConfig();
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._render();
  }

  set hass(value) {
    this._hass = value;
  }

  _fireChanged() {
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: {config: clone(this._config)},
      bubbles: true,
      composed: true
    }));
  }

  _lineOptions(selected) {
    return Object.entries(MTR_LINES).map(([code, line]) =>
      `<option value="${code}" ${code === selected ? "selected" : ""}>${escapeHtml(line.name)} (${code})</option>`
    ).join("");
  }

  _stationOptions(lineCode, selected) {
    return MTR_LINES[lineCode].stations.map(([code, name]) =>
      `<option value="${code}" ${code === selected ? "selected" : ""}>${escapeHtml(name)} (${code})</option>`
    ).join("");
  }

  _directionOptions(lineCode, selected) {
    const line = MTR_LINES[lineCode];
    const options = [
      ["UP", line.directions.UP],
      ["DOWN", line.directions.DOWN],
      ["BOTH", "兩個方向"]
    ];
    return options.map(([value, label]) =>
      `<option value="${value}" ${value === selected ? "selected" : ""}>${escapeHtml(label)}</option>`
    ).join("");
  }

  _addQuery() {
    const index = this._config.queries.length;
    this._config.queries.push(normalizeQuery({
      id: `query_${Date.now()}_${index + 1}`,
      name: `查詢 ${index + 1}`,
      line: "AEL",
      station: "HOK",
      direction: "BOTH"
    }, index));
    this._fireChanged();
    this._render();
  }

  _deleteQuery(index) {
    this._config.queries.splice(index, 1);
    this._fireChanged();
    this._render();
  }

  _moveQuery(index, delta) {
    const target = index + delta;
    if (target < 0 || target >= this._config.queries.length) return;
    const [item] = this._config.queries.splice(index, 1);
    this._config.queries.splice(target, 0, item);
    this._fireChanged();
    this._render();
  }

  _render() {
    if (!this.shadowRoot) return;
    const queryEditors = this._config.queries.map((query, index) => {
      const line = MTR_LINES[query.line];
      return `<section class="query-editor">
        <div class="section-head">
          <strong>查詢按鈕 ${index + 1}</strong>
          <div class="row-actions">
            <button title="向上移" data-move="-1" data-index="${index}" ${index === 0 ? "disabled" : ""}>↑</button>
            <button title="向下移" data-move="1" data-index="${index}" ${index === this._config.queries.length - 1 ? "disabled" : ""}>↓</button>
            <button class="danger" data-delete="${index}">刪除</button>
          </div>
        </div>
        <div class="grid two">
          <label>按鈕名稱<input data-query-field="name" data-index="${index}" value="${escapeHtml(query.name)}" placeholder="例如：返屋企"></label>
          <label>路線<select data-query-field="line" data-index="${index}">${this._lineOptions(query.line)}</select></label>
          <label>車站<select data-query-field="station" data-index="${index}">${this._stationOptions(query.line, query.station)}</select></label>
          <label>方向<select data-query-field="direction" data-index="${index}">${this._directionOptions(query.line, query.direction)}</select></label>
        </div>
        <div class="preview" style="--line:${escapeHtml(line.color)}"><span></span>${escapeHtml(line.name)} · ${escapeHtml(stationName(query.line, query.station))}站 · ${escapeHtml(query.direction === "BOTH" ? "兩個方向" : directionName(query.line, query.direction))}</div>
      </section>`;
    }).join("");

    this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;color:var(--primary-text-color)}.editor{display:flex;flex-direction:column;gap:14px;padding:4px 0}.grid{display:grid;gap:12px}.grid.two{grid-template-columns:1fr 1fr}label{display:flex;flex-direction:column;gap:6px;color:var(--secondary-text-color);font-size:12px}input,select,button{box-sizing:border-box;font:inherit}input,select{width:100%;min-height:42px;padding:9px 10px;border:1px solid var(--divider-color);border-radius:10px;color:var(--primary-text-color);background:var(--card-background-color,var(--ha-card-background))}button{appearance:none;min-height:36px;padding:7px 10px;border:1px solid var(--divider-color);border-radius:9px;color:var(--primary-text-color);background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);cursor:pointer}button:hover{border-color:var(--primary-color)}button:disabled{opacity:.35;cursor:not-allowed}.danger{color:var(--error-color,#db4437)}.query-editor{padding:14px;border:1px solid var(--divider-color);border-radius:14px}.section-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}.section-head strong{font-size:14px}.row-actions{display:flex;gap:5px}.preview{display:flex;align-items:center;gap:8px;margin-top:10px;padding:8px 10px;border-radius:9px;color:var(--secondary-text-color);background:color-mix(in srgb,var(--line) 9%,transparent);font-size:11px}.preview span{width:10px;height:24px;border-radius:8px;background:var(--line)}.add{align-self:flex-start;border-color:var(--primary-color);color:var(--primary-color);font-weight:700}.hint{padding:10px 12px;border-radius:10px;color:var(--secondary-text-color);background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);font-size:11px;line-height:1.55}@media(max-width:620px){.grid.two{grid-template-columns:1fr}.section-head{align-items:flex-start}.row-actions{flex-wrap:wrap;justify-content:flex-end}}
      </style>
      <div class="editor">
        <div class="grid two">
          <label>Card 標題<input data-config-field="title" value="${escapeHtml(this._config.title)}"></label>
          <label>Session Key<input data-config-field="session_key" value="${escapeHtml(this._config.session_key)}" placeholder="auto"></label>
          <label>更新間隔（秒）<input type="number" min="10" data-config-field="update_interval" value="${this._config.update_interval}"></label>
          <label>自動停止（分鐘）<input type="number" min="1" data-config-field="session_minutes" value="${this._config.session_minutes}"></label>
          <label>每方向最多班次<input type="number" min="1" max="4" data-config-field="max_trains" value="${this._config.max_trains}"></label>
        </div>
        ${queryEditors || `<div class="hint">目前未有查詢按鈕。撳「新增查詢按鈕」，再用 GUI 選擇路線、車站及方向。</div>`}
        <button class="add" data-add>＋ 新增查詢按鈕</button>
        <div class="hint">Dashboard 載入時唔會查詢。只有撳查詢按鈕後先會立即讀取一次，之後按設定間隔更新，預設 15 分鐘自動停止。Session Key 使用 auto 時，不同設定嘅 Card 會自動分開；手動填入相同 Key 可令幾張 Card 共用同一個 browser session。</div>
      </div>`;

    this.shadowRoot.querySelectorAll("[data-config-field]").forEach((input) => {
      input.addEventListener("change", () => {
        const key = input.dataset.configField;
        this._config[key] = input.type === "number"
          ? finiteNumber(input.value, this._config[key])
          : input.value;
        this._config = normalizeConfig(this._config);
        this._fireChanged();
        this._render();
      });
    });

    this.shadowRoot.querySelectorAll("[data-query-field]").forEach((input) => {
      input.addEventListener("change", () => {
        const index = Number(input.dataset.index);
        const field = input.dataset.queryField;
        const query = this._config.queries[index];
        if (!query) return;
        query[field] = input.value;
        if (field === "line") {
          query.station = MTR_LINES[query.line].stations[0][0];
          query.direction = "BOTH";
        }
        this._config.queries[index] = normalizeQuery(query, index);
        this._fireChanged();
        this._render();
      });
    });

    this.shadowRoot.querySelector("[data-add]")?.addEventListener("click", () => this._addQuery());
    this.shadowRoot.querySelectorAll("[data-delete]").forEach((button) => {
      button.addEventListener("click", () => this._deleteQuery(Number(button.dataset.delete)));
    });
    this.shadowRoot.querySelectorAll("[data-move]").forEach((button) => {
      button.addEventListener("click", () => this._moveQuery(Number(button.dataset.index), Number(button.dataset.move)));
    });
  }
}

if (!customElements.get("hk-ha-mtr-card")) {
  customElements.define("hk-ha-mtr-card", HkHaMtrCard);
}
if (!customElements.get("hk-ha-mtr-card-editor")) {
  customElements.define("hk-ha-mtr-card-editor", HkHaMtrCardEditor);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "hk-ha-mtr-card")) {
  window.customCards.push({
    type: "hk-ha-mtr-card",
    name: "HK HA MTR Card",
    description: "以全 GUI 設定港鐵路線、車站及方向，按掣後先查詢下一班車。",
    preview: true
  });
}

console.info(`%c HK HA MTR Card %c v${HK_HA_MTR_CARD_VERSION} `, "color:white;background:#7D499D;font-weight:bold", "color:#7D499D;background:#eee");
