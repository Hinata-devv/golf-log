const STORAGE_KEY = "golf-log-rounds";
const DRAFT_KEY = "golf-log-current-round";
const SUPABASE_URL = "https://jxjvgxezqfiapyuilnmx.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp4anZneGV6cWZpYXB5dWlsbm14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA3MDUzOTksImV4cCI6MjA5NjI4MTM5OX0.qgy0HMYIf-XLqUi2J5Q-FVF_3ftZUzON0vrQ6jpw9Sw";
const SUPABASE_ANON_KEY_PLACEHOLDER = "YOUR_SUPABASE_ANON_KEY";

const PAR_OPTIONS = [3, 4, 5];
const ROUND_TYPES = {
  full: { label: "18H フル", holeCount: 18 },
  half: { label: "9H ハーフ", holeCount: 9 }
};
const SCORE_OPTIONS = [
  { key: "par", label: "Par" },
  { key: "+1", label: "+1" },
  { key: "+2", label: "+2" },
  { key: "+3", label: "+3" },
  { key: "other", label: "その他" }
];
const PUTT_OPTIONS = [
  { key: 1, label: "1" },
  { key: 2, label: "2" },
  { key: 3, label: "3" },
  { key: 4, label: "4+" }
];
const MISS_OPTIONS = ["OB", "池", "バンカー", "3パット", "チョロ"];
const FEELING_OPTIONS = ["良かった", "ふつう", "崩れた"];
const TEE_OPTIONS = ["未入力", "フェアウェイ", "右", "左", "OB", "池"];
const BOOLEAN_CHOICES = [
  { value: true, label: "はい" },
  { value: false, label: "いいえ" },
  { value: null, label: "未入力" }
];
const MOJIBAKE_PATTERN = new RegExp("[\\u8389\\u7e3a\\u8b41\\u96dc\\u873f\\u83a8\\u9b18\\u9666\\u7e67\\u7e5d]");

const TEXT = {
  home: "ホーム",
  heroLabel: "TODAY'S ROUND",
  heroTitle: "今日の一打を残す",
  heroDescription: "スコアも気づきも、あとで。",
  startRound: "新しいラウンドをはじめる",
  resumeRound: "ラウンドを再開する",
  continueRound: "ラウンドを続けよう",
  continueDescription: "今の流れを、そのまま残す。",
  latestRound: "直近のラウンド",
  viewPastRounds: "過去のラウンドを見る",
  detail: "詳細を見る",
  delete: "削除",
  roundStarted: "ラウンドをはじめました",
  toReflection: "ふり返りへ",
  next: "次へ",
  recorded: "記録済み",
  inputDone: "入力済み",
  previousHole: "前のホール",
  nextHole: "次のホール",
  viewResult: "結果を見る",
  scorecard: "スコアカード",
  reflection: "ふり返り",
  saveScorecard: "スコアカードを保存",
  scorecardBackground: "背景",
  scorecardDefaultMode: "デフォルト",
  scorecardPhotoMode: "写真を使う",
  choosePhoto: "写真を選ぶ",
  takePhoto: "写真を撮る",
  photoPreview: "写真プレビュー",
  photoScorecardNote: "写真にスコアを重ねて保存します",
  noPhotoMessage: "写真が選択されていません。デフォルトで保存しますか？",
  choosePhotoAction: "写真を選ぶ",
  saveDefaultAction: "デフォルトで保存",
  scorecardSaved: "スコアカードを保存しました",
  scorecardSaveFailed: "画像保存に失敗しました",
  scorecardLongPress: "画像を長押しで保存してください",
  members: "メンバー",
  feelingSaved: "ホールの感触を保存しました",
  parSaved: "Parを更新しました",
  scoreSaved: "スコアを記録しました",
  scoreAdjusted: "スコアを調整しました",
  puttSaved: "パット数を記録しました",
  missSaved: "気になったことを記録しました",
  teeSaved: "ティーショットを記録しました",
  fairwaySaved: "フェアウェイキープを更新しました",
  girSaved: "GIRを更新しました",
  roundRecorded: "ラウンドを記録しました",
  recordSaved: "記録しました",
  reflectionSaved: "ふり返りを保存しました",
  cloudSaved: "クラウドに保存しました",
  deviceSaved: "端末に保存しました",
  loginRequired: "ログインしてください",
  googleLoginLoading: "Googleログインへ移動します...",
  loginLoading: "ログインしています...",
  loginSuccess: "ログインしました",
  signupLoading: "確認メールを送信しています...",
  signupSuccess: "確認メールを送信しました。メールを確認してください。",
  signupErrorPrefix: "新規登録エラー：",
  authInputRequired: "メールアドレスとパスワードを入力してください。",
  emailNotConfirmed: "メール認証後にログインしてください。",
  logoutSuccess: "ログアウトしました",
  authFailed: "認証に失敗しました",
  googleLoginFailed: "Googleログインに失敗しました",
  cloudLoaded: "クラウドから読み込みました",
  supabaseNotConfigured: "Supabaseのanon keyを設定してください。"
};

const state = {
  rounds: [],
  currentRound: null,
  currentUser: null,
  currentHoleIndex: 0,
  selectedRoundType: "full",
  selectedRoundId: null,
  editorMode: "live",
  missPanelOpen: false,
  memoPanelOpen: false,
  toastTimer: null,
  lastToastAt: 0,
  holeSlideDirection: "next",
  shouldAnimateHoleSlide: false,
  supabaseClient: null,
  supabaseReady: false,
  authFlow: null,
  scorecardImageTools: {
    result: { roundId: null, mode: "default", photoDataUrl: "" },
    detail: { roundId: null, mode: "default", photoDataUrl: "" }
  }
};

const screens = {
  auth: document.getElementById("authScreen"),
  home: document.getElementById("homeScreen"),
  start: document.getElementById("startScreen"),
  round: document.getElementById("roundScreen"),
  scorecard: document.getElementById("scorecardScreen"),
  result: document.getElementById("resultScreen"),
  history: document.getElementById("historyScreen"),
  detail: document.getElementById("detailScreen")
};

const elements = {
  authStatus: document.getElementById("authStatus"),
  authEmail: document.getElementById("authEmail"),
  authPassword: document.getElementById("authPassword"),
  authMessage: document.getElementById("authMessage"),
  googleLoginButton: document.getElementById("googleLoginButton"),
  loginButton: document.getElementById("loginButton"),
  signupButton: document.getElementById("signupButton"),
  logoutButton: document.getElementById("logoutButton"),
  homeShortcut: document.getElementById("homeShortcut"),
  startRoundButton: document.getElementById("startRoundButton"),
  heroTitle: document.getElementById("heroTitle"),
  heroCopy: document.getElementById("heroCopy"),
  heroCopyCard: document.getElementById("heroCopyCard"),
  viewHistoryButton: document.getElementById("viewHistoryButton"),
  recentRoundCard: document.getElementById("recentRoundCard"),
  resumeDraftCard: document.getElementById("resumeDraftCard"),
  roundDate: document.getElementById("roundDate"),
  courseName: document.getElementById("courseName"),
  weather: document.getElementById("weather"),
  members: document.getElementById("members"),
  roundTypeOptions: document.getElementById("roundTypeOptions"),
  beginRoundButton: document.getElementById("beginRoundButton"),
  finishRoundButton: document.getElementById("finishRoundButton"),
  todayRoundCard: document.getElementById("todayRoundCard"),
  liveModeButton: document.getElementById("liveModeButton"),
  reviewModeButton: document.getElementById("reviewModeButton"),
  holeStatusRail: document.getElementById("holeStatusRail"),
  currentHoleOverline: document.getElementById("currentHoleOverline"),
  parQuickButtons: document.getElementById("parQuickButtons"),
  scoreDiffBadge: document.getElementById("scoreDiffBadge"),
  scoreDisplay: document.getElementById("scoreDisplay"),
  scoreQuickButtons: document.getElementById("scoreQuickButtons"),
  scoreAdjuster: document.getElementById("scoreAdjuster"),
  scoreAdjustValue: document.getElementById("scoreAdjustValue"),
  scoreMinusButton: document.getElementById("scoreMinusButton"),
  scorePlusButton: document.getElementById("scorePlusButton"),
  puttDisplay: document.getElementById("puttDisplay"),
  puttQuickButtons: document.getElementById("puttQuickButtons"),
  feelingOptions: document.getElementById("feelingOptions"),
  toggleMissButton: document.getElementById("toggleMissButton"),
  toggleMemoButton: document.getElementById("toggleMemoButton"),
  missToggleLabel: document.getElementById("missToggleLabel"),
  memoToggleLabel: document.getElementById("memoToggleLabel"),
  missPanel: document.getElementById("missPanel"),
  memoPanel: document.getElementById("memoPanel"),
  missOptions: document.getElementById("missOptions"),
  holeMemo: document.getElementById("holeMemo"),
  reviewExtrasCard: document.getElementById("reviewExtrasCard"),
  teeOptions: document.getElementById("teeOptions"),
  fairwayOptions: document.getElementById("fairwayOptions"),
  girOptions: document.getElementById("girOptions"),
  scorecardTotal: document.getElementById("scorecardTotal"),
  scorecardProgress: document.getElementById("scorecardProgress"),
  scorecardList: document.getElementById("scorecardList"),
  backToRoundButton: document.getElementById("backToRoundButton"),
  resultScorecard: document.getElementById("resultScorecard"),
  resultScorecardTools: document.getElementById("resultScorecardTools"),
  resultStats: document.getElementById("resultStats"),
  resultBackButton: document.getElementById("resultBackButton"),
  reflectionGood: document.getElementById("reflectionGood"),
  reflectionCaution: document.getElementById("reflectionCaution"),
  reflectionPractice: document.getElementById("reflectionPractice"),
  recordRoundButton: document.getElementById("recordRoundButton"),
  resultHomeButton: document.getElementById("resultHomeButton"),
  historyList: document.getElementById("historyList"),
  detailContent: document.getElementById("detailContent"),
  detailBackButton: document.getElementById("detailBackButton"),
  bottomDock: document.getElementById("bottomDock"),
  dockInputButton: document.getElementById("dockInputButton"),
  dockScorecardButton: document.getElementById("dockScorecardButton"),
  dockResultButton: document.getElementById("dockResultButton"),
  dockActionRow: document.getElementById("dockActionRow"),
  prevHoleButton: document.getElementById("prevHoleButton"),
  nextHoleButton: document.getElementById("nextHoleButton"),
  toast: document.getElementById("toast"),
  confirmDialog: document.getElementById("confirmDialog"),
  confirmTitle: document.getElementById("confirmTitle"),
  confirmMessage: document.getElementById("confirmMessage"),
  confirmCancelButton: document.getElementById("confirmCancelButton"),
  confirmOkButton: document.getElementById("confirmOkButton")
};

function getLocalDateString() {
  const now = new Date();
  const timezoneOffset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - timezoneOffset).toISOString().slice(0, 10);
}

function cloneRound(round) {
  return JSON.parse(JSON.stringify(round));
}

function hasMojibake(value) {
  return typeof value === "string" && MOJIBAKE_PATTERN.test(value);
}

function normalizeTextValue(value, fallback = "") {
  if (typeof value !== "string" || hasMojibake(value)) {
    return fallback;
  }
  return value;
}

function getUserStorageKey(baseKey) {
  return state.currentUser?.id ? `${baseKey}:${state.currentUser.id}` : baseKey;
}

function loadRounds() {
  try {
    return JSON.parse(localStorage.getItem(getUserStorageKey(STORAGE_KEY))) || [];
  } catch (error) {
    return [];
  }
}

function loadDraft() {
  try {
    return JSON.parse(localStorage.getItem(getUserStorageKey(DRAFT_KEY)));
  } catch (error) {
    return null;
  }
}

function saveRounds() {
  localStorage.setItem(getUserStorageKey(STORAGE_KEY), JSON.stringify(state.rounds));
}

function saveDraft() {
  if (state.currentRound) {
    localStorage.setItem(getUserStorageKey(DRAFT_KEY), JSON.stringify(state.currentRound));
  } else {
    localStorage.removeItem(getUserStorageKey(DRAFT_KEY));
  }
}

function initSupabase() {
  const hasKey = SUPABASE_ANON_KEY && SUPABASE_ANON_KEY !== SUPABASE_ANON_KEY_PLACEHOLDER;
  const factory = window.supabase?.createClient;
  if (!hasKey || typeof factory !== "function") {
    state.supabaseClient = null;
    state.supabaseReady = false;
    return null;
  }

  try {
    state.supabaseClient = factory(SUPABASE_URL, SUPABASE_ANON_KEY);
    state.supabaseReady = true;
    return state.supabaseClient;
  } catch (error) {
    console.error("Supabase init failed", error);
    state.supabaseClient = null;
    state.supabaseReady = false;
    return null;
  }
}

function getSupabaseClient() {
  return state.supabaseClient || initSupabase();
}

function getReflectionNotes(round) {
  return JSON.stringify({
    good: round.reflection?.good || "",
    caution: round.reflection?.caution || "",
    practice: round.reflection?.practice || ""
  });
}

function parseReflectionNotes(notes) {
  if (!notes) {
    return { good: "", caution: "", practice: "" };
  }
  try {
    const parsed = typeof notes === "string" ? JSON.parse(notes) : notes;
    return {
      good: normalizeTextValue(parsed.good),
      caution: normalizeTextValue(parsed.caution),
      practice: normalizeTextValue(parsed.practice)
    };
  } catch (error) {
    return { good: normalizeTextValue(String(notes)), caution: "", practice: "" };
  }
}

function mapRoundToSupabaseRow(round) {
  const normalized = normalizeRound(round);
  const stats = calculateRoundStats(normalized);
  return {
    user_id: state.currentUser?.id,
    course_name: normalized.courseName,
    play_date: normalized.date,
    weather: normalized.weather,
    members: normalized.members,
    round_type: normalized.roundType,
    total_score: stats.totalScore,
    total_putts: stats.totalPutts,
    fairway_keep: stats.fairwayHits,
    gir: stats.girCount,
    notes: getReflectionNotes(normalized),
    scorecard: {
      hole_count: getRoundHoleCount(normalized),
      holes: getRoundHoles(normalized),
      reflection: normalized.reflection,
      created_at: normalized.createdAt,
      updated_at: normalized.updatedAt
    },
    image_url: null
  };
}

function mapSupabaseRowToRound(row) {
  const scorecard = row.scorecard || {};
  const holes = Array.isArray(scorecard.holes) ? scorecard.holes : [];
  const roundType = row.round_type === "half" ? "half" : "full";
  return normalizeRound({
    id: row.id,
    date: row.play_date,
    courseName: row.course_name,
    weather: row.weather,
    members: row.members,
    roundType,
    holeCount: scorecard.hole_count || ROUND_TYPES[roundType].holeCount,
    holes,
    reflection: scorecard.reflection || parseReflectionNotes(row.notes),
    createdAt: row.created_at || scorecard.created_at,
    updatedAt: scorecard.updated_at || row.created_at
  });
}

async function saveRoundToCloud(round) {
  const client = getSupabaseClient();
  if (!client || !state.currentUser) {
    return null;
  }

  try {
    const row = mapRoundToSupabaseRow(round);
    const isCloudRound = round.id && !String(round.id).startsWith("round-");
    const request = isCloudRound
      ? client.from("rounds").update(row).eq("id", round.id).eq("user_id", state.currentUser.id)
      : client.from("rounds").insert(row);
    const { data, error } = await request.select().single();
    if (error) {
      throw error;
    }
    return data ? mapSupabaseRowToRound(data) : null;
  } catch (error) {
    console.error("Supabase save failed", error);
    return null;
  }
}

async function loadRoundsFromCloud() {
  const client = getSupabaseClient();
  if (!client || !state.currentUser) {
    return [];
  }

  try {
    const { data, error } = await client
      .from("rounds")
      .select("*")
      .eq("user_id", state.currentUser.id)
      .order("play_date", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) {
      throw error;
    }
    return (data || []).map(mapSupabaseRowToRound).filter(Boolean);
  } catch (error) {
    console.error("Supabase load failed", error);
    return [];
  }
}

async function deleteRoundFromCloud(id) {
  const client = getSupabaseClient();
  if (!client || !state.currentUser || !id || String(id).startsWith("round-")) {
    return false;
  }

  try {
    const { error } = await client.from("rounds").delete().eq("id", id).eq("user_id", state.currentUser.id);
    if (error) {
      throw error;
    }
    return true;
  } catch (error) {
    console.error("Supabase delete failed", error);
    return false;
  }
}

function mergeRounds(localRounds, cloudRounds) {
  const merged = new Map();
  [...cloudRounds, ...localRounds].forEach((round) => {
    if (!round?.id || merged.has(round.id)) {
      return;
    }
    merged.set(round.id, normalizeRound(round));
  });
  return Array.from(merged.values()).sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));
}

async function refreshRoundsFromCloud() {
  const cloudRounds = await loadRoundsFromCloud();
  if (!cloudRounds.length) {
    return;
  }
  state.rounds = mergeRounds(state.rounds, cloudRounds);
  saveRounds();
  renderHome();
  if (screens.history && !screens.history.classList.contains("hidden")) {
    renderHistoryScreen();
  }
}

function setAuthMessage(message = "") {
  elements.authMessage.textContent = message;
}

function updateAuthHeader() {
  const email = state.currentUser?.email || "";
  elements.authStatus.textContent = email;
  elements.logoutButton.classList.toggle("hidden", !state.currentUser);
  elements.homeShortcut.classList.toggle("hidden", !state.currentUser);
}

function loadUserLocalState() {
  state.rounds = loadRounds().map(normalizeRound).filter(Boolean);
  const draft = loadDraft();
  state.currentRound = draft ? normalizeRound(draft) : null;
  state.currentHoleIndex = state.currentRound ? getFirstIncompleteHoleIndex(state.currentRound) : 0;
}

async function showAuthenticatedApp(user, { showLoadedToast = false } = {}) {
  state.currentUser = user;
  updateAuthHeader();
  loadUserLocalState();
  renderHome();
  showScreen("home");
  const cloudRounds = await loadRoundsFromCloud();
  if (cloudRounds.length) {
    state.rounds = mergeRounds(state.rounds, cloudRounds);
    saveRounds();
    renderHome();
    if (showLoadedToast) {
      showToast(TEXT.cloudLoaded);
    }
  }
}

function showAuthScreen(message = TEXT.loginRequired) {
  state.currentUser = null;
  state.rounds = [];
  state.currentRound = null;
  updateAuthHeader();
  bindGoogleLoginButton();
  setAuthMessage(message);
  showScreen("auth");
}

function isEmailNotConfirmedError(error) {
  const message = String(error?.message || "").toLowerCase();
  return error?.code === "email_not_confirmed" || message.includes("email not confirmed") || message.includes("not confirmed");
}

async function loginWithGoogle() {
  console.log("google login clicked");
  const supabase = getSupabaseClient();
  if (!supabase) {
    setAuthMessage(TEXT.supabaseNotConfigured);
    showToast(TEXT.supabaseNotConfigured);
    return;
  }
  setAuthMessage(TEXT.googleLoginLoading);
  state.authFlow = "google";
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "https://hinata-devv.github.io/golf-log/"
      }
    });
    if (error) {
      console.error("google login error:", error);
      setAuthMessage(error.message || TEXT.googleLoginFailed);
      showToast(error.message || TEXT.googleLoginFailed);
    }
  } catch (error) {
    console.error("google login error:", error);
    const message = error?.message || TEXT.googleLoginFailed;
    setAuthMessage(message);
    showToast(message);
  } finally {
    state.authFlow = null;
  }
}

function bindGoogleLoginButton() {
  const button = document.getElementById("googleLoginButton");
  if (!button) {
    console.error("google login button not found");
    return;
  }
  elements.googleLoginButton = button;
  button.onclick = loginWithGoogle;
}

async function loginWithEmail() {
  const supabase = getSupabaseClient();
  if (!supabase) {
    setAuthMessage(TEXT.supabaseNotConfigured);
    return;
  }
  const email = elements.authEmail.value.trim();
  const password = elements.authPassword.value;
  if (!email || !password) {
    setAuthMessage(TEXT.authInputRequired);
    showToast(TEXT.authInputRequired);
    return;
  }
  setAuthMessage(TEXT.loginLoading);
  state.authFlow = "login";
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) {
      console.error("login error:", error);
      const message = isEmailNotConfirmedError(error) ? TEXT.emailNotConfirmed : error.message;
      setAuthMessage(message);
      showToast(message);
      return;
    }
    console.log("login success:", data);
    setAuthMessage(TEXT.loginSuccess);
    showToast(TEXT.loginSuccess);
    if (state.currentUser?.id !== data.user?.id) {
      await showAuthenticatedApp(data.user, { showLoadedToast: true });
    }
  } catch (error) {
    console.error("login error:", error);
    const message = error?.message || TEXT.authFailed;
    setAuthMessage(message);
    showToast(message);
  } finally {
    state.authFlow = null;
  }
}

async function signupWithEmail() {
  console.log("signUp clicked");
  const supabase = getSupabaseClient();
  if (!supabase) {
    console.error("signUp error:", new Error(TEXT.supabaseNotConfigured));
    setAuthMessage(TEXT.supabaseNotConfigured);
    showToast(TEXT.supabaseNotConfigured);
    return;
  }
  const email = elements.authEmail.value.trim();
  const password = elements.authPassword.value;
  if (!email || !password) {
    setAuthMessage(TEXT.authInputRequired);
    showToast(TEXT.authInputRequired);
    return;
  }
  setAuthMessage(TEXT.signupLoading);
  state.authFlow = "signup";
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: "https://hinata-devv.github.io/golf-log/"
      }
    });
    if (error) {
      console.error("signUp error:", error);
      setAuthMessage(`${TEXT.signupErrorPrefix}${error.message}`);
      showToast(error.message);
      return;
    }
    console.log("signUp success:", data);
    setAuthMessage(TEXT.signupSuccess);
    showToast(TEXT.signupSuccess);
  } catch (error) {
    console.error("signUp error:", error);
    const message = error?.message || TEXT.authFailed;
    setAuthMessage(`${TEXT.signupErrorPrefix}${message}`);
    showToast(message);
  } finally {
    state.authFlow = null;
  }
}

async function logout() {
  const client = getSupabaseClient();
  if (client) {
    const { error } = await client.auth.signOut();
    if (error) {
      console.error("Supabase logout failed", error);
    }
  }
  showAuthScreen(TEXT.loginRequired);
  showToast(TEXT.logoutSuccess);
}

function createEmptyHole(number) {
  return {
    number,
    par: 4,
    score: null,
    putts: null,
    misses: [],
    memo: "",
    feeling: "",
    scorePreset: null,
    teeResult: "未入力",
    fairwayKeep: null,
    gir: null
  };
}

function normalizeHole(hole, index) {
  const normalized = {
    ...createEmptyHole(index + 1),
    ...hole,
    number: hole?.number ?? index + 1
  };

  if (!PAR_OPTIONS.includes(normalized.par)) {
    normalized.par = 4;
  }
  if (!Array.isArray(normalized.misses)) {
    normalized.misses = [];
  }
  normalized.misses = normalized.misses
    .map((miss) => normalizeTextValue(miss))
    .filter((miss) => MISS_OPTIONS.includes(miss));
  normalized.memo = normalizeTextValue(normalized.memo);
  if (!FEELING_OPTIONS.includes(normalized.feeling)) {
    normalized.feeling = "";
  }
  normalized.feeling = normalizeTextValue(normalized.feeling);
  if (!TEE_OPTIONS.includes(normalized.teeResult)) {
    normalized.teeResult = "未入力";
  }
  normalized.teeResult = normalizeTextValue(normalized.teeResult, "未入力");
  normalized.scorePreset = inferScorePreset(normalized);
  return normalized;
}

function normalizeRound(round) {
  if (!round) {
    return null;
  }

  const roundType = ROUND_TYPES[round.roundType] ? round.roundType : "full";
  const holeCount = Number(round.holeCount) === 9 || roundType === "half" ? 9 : 18;
  const normalizedRoundType = holeCount === 9 ? "half" : "full";
  const holes = Array.from({ length: holeCount }, (_, index) => normalizeHole(round.holes?.[index], index));
  return {
    id: round.id || `round-${Date.now()}`,
    date: round.date || getLocalDateString(),
    courseName: normalizeTextValue(round.courseName),
    weather: normalizeTextValue(round.weather, "晴れ"),
    members: normalizeTextValue(round.members),
    roundType: normalizedRoundType,
    holeCount,
    holes,
    reflection: {
      good: normalizeTextValue(round.reflection?.good),
      caution: normalizeTextValue(round.reflection?.caution),
      practice: normalizeTextValue(round.reflection?.practice)
    },
    createdAt: round.createdAt || new Date().toISOString(),
    updatedAt: round.updatedAt || new Date().toISOString()
  };
}

function inferScorePreset(hole) {
  if (hole.score === null || hole.par === null) {
    return null;
  }
  const diff = hole.score - hole.par;
  if (diff === 0) {
    return "par";
  }
  if (diff === 1) {
    return "+1";
  }
  if (diff === 2) {
    return "+2";
  }
  if (diff === 3) {
    return "+3";
  }
  return "other";
}

function createNewRound() {
  const roundType = ROUND_TYPES[state.selectedRoundType] ? state.selectedRoundType : "full";
  const holeCount = ROUND_TYPES[roundType].holeCount;
  return {
    id: `round-${Date.now()}`,
    date: elements.roundDate.value || getLocalDateString(),
    courseName: elements.courseName.value.trim(),
    weather: elements.weather.value,
    members: elements.members.value.trim(),
    roundType,
    holeCount,
    holes: Array.from({ length: holeCount }, (_, index) => createEmptyHole(index + 1)),
    reflection: { good: "", caution: "", practice: "" },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

function isHoleStarted(hole) {
  return hole.score !== null || hole.putts !== null || hole.misses.length > 0 || hole.memo.trim();
}

function isHoleComplete(hole) {
  return hole.score !== null;
}

function getCompletedHoleCount(round) {
  return getRoundHoles(round).filter(isHoleComplete).length;
}

function getStartedHoleCount(round) {
  return getRoundHoles(round).filter(isHoleStarted).length;
}

function getRoundHoleCount(round) {
  return round?.holeCount || round?.holes?.length || 18;
}

function getRoundTypeLabel(round) {
  return round?.roundType === "half" ? "9H ハーフ" : "18H フル";
}

function getRoundHoles(round) {
  return round?.holes?.slice(0, getRoundHoleCount(round)) || [];
}

function formatDate(value) {
  return value ? value.replaceAll("-", ".") : "日付未設定";
}

function formatHoleNumber(number) {
  return String(number).padStart(2, "0");
}

function formatDiff(score, par) {
  if (score === null || par === null) {
    return "--";
  }
  const diff = score - par;
  if (diff === 0) {
    return "E";
  }
  return diff > 0 ? `+${diff}` : `${diff}`;
}

function formatScoreSymbol(score, par) {
  if (score === null || par === null) {
    return "—";
  }
  const diff = score - par;
  if (diff <= -2) {
    return "◎";
  }
  if (diff === -1) {
    return "○";
  }
  if (diff === 0) {
    return "—";
  }
  if (diff === 1) {
    return "△";
  }
  if (diff === 2) {
    return "□";
  }
  return `+${diff}`;
}

function getRoundTotalScore(round) {
  return getRoundHoles(round).reduce((sum, hole) => sum + (hole.score ?? 0), 0);
}

function getRoundDisplayTitle(round) {
  return round.courseName || "ゴルフ場名未入力";
}

function getRoundMembers(round) {
  return normalizeTextValue(round?.members)
    .split(/[\n,、/／|]+|\s{2,}/)
    .map((member) => member.trim())
    .filter(Boolean);
}

function getMembersDisplay(round) {
  return getRoundMembers(round).join(" / ");
}

function getMembersSummary(round) {
  const members = getRoundMembers(round);
  if (!members.length) {
    return "";
  }
  const shown = members.slice(0, 2).join(" / ");
  const rest = members.length - 2;
  return rest > 0 ? `${TEXT.members}：${shown} / ほか${rest}名` : `${TEXT.members}：${shown}`;
}

function getTimeLabel(round) {
  const source = round.createdAt || round.updatedAt || "";
  const hour = source ? new Date(source).getHours() : 9;
  if (hour < 11) {
    return "Morning Round";
  }
  if (hour < 15) {
    return "Day Round";
  }
  return "Late Round";
}

function getCurrentHole() {
  return state.currentRound?.holes[state.currentHoleIndex] || null;
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    screen.classList.toggle("active", key === name);
  });
  updateBottomDock(name);
}

function updateBottomDock(screenName) {
  const visible = ["round", "scorecard", "result"].includes(screenName) && !!state.currentRound;
  elements.bottomDock.classList.toggle("hidden", !visible);

  if (!visible) {
    return;
  }

  const isRound = screenName === "round";
  const isScorecard = screenName === "scorecard";
  const isResult = screenName === "result";
  elements.dockInputButton.classList.toggle("active", isRound);
  elements.dockScorecardButton.classList.toggle("active", isScorecard);
  elements.dockResultButton.classList.toggle("active", isResult);
  elements.dockActionRow.classList.toggle("hidden", !isRound);
}

function showToast(message) {
  const now = Date.now();
  if (now - state.lastToastAt < 600) {
    return;
  }
  state.lastToastAt = now;
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    elements.toast.classList.remove("visible");
  }, 1300);
}

function showConfirmDialog({ title = "確認", message, cancelLabel = "キャンセル", okLabel = "OK", danger = false }) {
  return new Promise((resolve) => {
    elements.confirmTitle.textContent = title;
    elements.confirmMessage.textContent = message;
    elements.confirmCancelButton.textContent = cancelLabel;
    elements.confirmOkButton.textContent = okLabel;
    elements.confirmOkButton.classList.toggle("danger-confirm", danger);
    elements.confirmDialog.classList.remove("hidden");

    const close = (result) => {
      elements.confirmDialog.classList.add("hidden");
      elements.confirmCancelButton.removeEventListener("click", onCancel);
      elements.confirmOkButton.removeEventListener("click", onOk);
      elements.confirmDialog.removeEventListener("click", onBackdrop);
      resolve(result);
    };
    const onCancel = () => close(false);
    const onOk = () => close(true);
    const onBackdrop = (event) => {
      if (event.target === elements.confirmDialog) {
        close(false);
      }
    };

    elements.confirmCancelButton.addEventListener("click", onCancel);
    elements.confirmOkButton.addEventListener("click", onOk);
    elements.confirmDialog.addEventListener("click", onBackdrop);
  });
}

function getEmptyStateHtml() {
  return document.getElementById("emptyStateTemplate").innerHTML;
}

function prepareStartScreen() {
  elements.roundDate.value = getLocalDateString();
  elements.courseName.value = "";
  elements.weather.value = "晴れ";
  elements.members.value = "";
  setRoundTypeSelection("full");
}

function setRoundTypeSelection(roundType) {
  state.selectedRoundType = ROUND_TYPES[roundType] ? roundType : "full";
  elements.roundTypeOptions?.querySelectorAll("[data-round-type]").forEach((button) => {
    const selected = button.dataset.roundType === state.selectedRoundType;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-checked", String(selected));
  });
}

function renderHome() {
  const latest = state.rounds[0];
  const draft = state.currentRound;

  if (draft) {
    const stats = calculateRoundStats(draft);
    const nextHole = getRoundHoles(draft).find((hole) => !isHoleComplete(hole))?.number || getRoundHoleCount(draft);
    const completedCount = getCompletedHoleCount(draft);
    const holeCount = getRoundHoleCount(draft);
    const incompleteCount = holeCount - completedCount;
    const progressRate = Math.round((completedCount / holeCount) * 100);
    elements.heroTitle.textContent = TEXT.continueRound;
    elements.heroCopy.textContent = TEXT.continueDescription;
    elements.startRoundButton.textContent = TEXT.resumeRound;
    elements.resumeDraftCard.classList.remove("hidden");
    elements.resumeDraftCard.innerHTML = `
      <div class="progress-card-label">ラウンド中</div>
      <div class="progress-card-top">
        <div>
          <h3>${getRoundDisplayTitle(draft)}</h3>
          <p class="subtle">${formatDate(draft.date)} / ${draft.weather}</p>
        </div>
        <span class="tag">HOLE ${nextHole} / ${holeCount}</span>
      </div>
      <div class="round-progress" aria-label="入力進捗">
        <span style="width: ${progressRate}%"></span>
      </div>
      <div class="progress-metrics">
        <div><span>現在ホール</span><strong>${nextHole} / ${holeCount}</strong></div>
        <div><span>合計スコア</span><strong>${stats.totalScore}</strong></div>
        <div><span>合計パット</span><strong>${stats.totalPutts}</strong></div>
      </div>
      <p class="progress-summary">入力済み ${completedCount}ホール / 未入力 ${incompleteCount}ホール</p>
      <button id="resumeRoundButton" class="primary-button">${TEXT.resumeRound}</button>
    `;
  } else {
    elements.heroTitle.textContent = TEXT.heroTitle;
    elements.heroCopy.textContent = TEXT.heroDescription;
    elements.startRoundButton.textContent = TEXT.startRound;
    elements.resumeDraftCard.classList.add("hidden");
    elements.resumeDraftCard.innerHTML = "";
  }

  if (latest) {
    const stats = calculateRoundStats(latest);
    elements.recentRoundCard.innerHTML = `
      <article class="recent-card">
        <p class="mini-label">${getTimeLabel(latest)}</p>
        <div class="card-row card-row-start">
          <div>
            <p class="subtle">${formatDate(latest.date)}</p>
            <h3>${getRoundDisplayTitle(latest)}</h3>
          </div>
          <span class="tag">${getRoundTypeLabel(latest)} / Score ${stats.totalScore}</span>
        </div>
        <div class="log-meta-grid">
          <span>Putts ${stats.totalPutts}</span>
          <span>${latest.weather}</span>
          ${getMembersSummary(latest) ? `<span>${getMembersSummary(latest)}</span>` : ""}
          <span>${getRoundHoles(latest).find((hole) => hole.feeling)?.feeling || "Round Log"}</span>
        </div>
        <button class="ghost-button small" data-open-round="${latest.id}">${TEXT.detail}</button>
      </article>
    `;
  } else {
    elements.recentRoundCard.innerHTML = getEmptyStateHtml();
  }
}

function startRound() {
  state.currentRound = normalizeRound(createNewRound());
  state.currentHoleIndex = 0;
  state.editorMode = "live";
  state.missPanelOpen = false;
  state.memoPanelOpen = false;
  saveDraft();
  renderRoundScreen();
  showScreen("round");
  showToast(TEXT.roundStarted);
}

function resumeDraftRound() {
  state.currentHoleIndex = getFirstIncompleteHoleIndex(state.currentRound);
  renderRoundScreen();
  showScreen("round");
}

function getFirstIncompleteHoleIndex(round) {
  const incomplete = getRoundHoles(round).findIndex((hole) => !isHoleComplete(hole));
  return incomplete === -1 ? 0 : incomplete;
}

function setEditorMode(mode) {
  state.editorMode = mode;
  if (mode === "review") {
    state.missPanelOpen = true;
    state.memoPanelOpen = true;
  }
  renderRoundScreen();
}

function renderRoundScreen() {
  if (!state.currentRound) {
    return;
  }

  const round = state.currentRound;
  const holeCount = getRoundHoleCount(round);
  const hole = getCurrentHole();
  const totalScore = getRoundTotalScore(round);
  const startedCount = getStartedHoleCount(round);

  elements.todayRoundCard.innerHTML = `
    <div class="today-round-grid">
      <div class="today-round-top">
        <div>
          <p class="mini-label">Today's Round</p>
          <h3>${getRoundDisplayTitle(round)}</h3>
          <p class="subtle">${formatDate(round.date)} / ${round.weather} / ${getRoundTypeLabel(round)}</p>
        </div>
        <div class="today-score-chip">
          <span class="mini-label">Score</span>
          <strong>${totalScore}</strong>
        </div>
      </div>
      <div class="today-round-bottom">
        <div class="today-hole-chip">
          <span class="mini-label">Current Hole</span>
          <strong>HOLE ${formatHoleNumber(hole.number)}</strong>
        </div>
        <div class="today-hole-chip">
          <span class="mini-label">${TEXT.recorded}</span>
          <strong>${startedCount} / ${holeCount}</strong>
        </div>
      </div>
    </div>
  `;

  elements.liveModeButton.classList.toggle("active", state.editorMode === "live");
  elements.reviewModeButton.classList.toggle("active", state.editorMode === "review");
  elements.reviewExtrasCard.classList.toggle("hidden", state.editorMode !== "review");

  elements.currentHoleOverline.textContent = `HOLE ${formatHoleNumber(hole.number)}`;
  elements.scoreDisplay.textContent = hole.score ?? hole.par;
  elements.puttDisplay.textContent = hole.putts === null ? "-" : hole.putts === 4 ? "4+" : String(hole.putts);
  elements.scoreDiffBadge.textContent = formatDiff(hole.score ?? hole.par, hole.par);
  elements.scoreAdjustValue.textContent = hole.score ?? hole.par;
  elements.holeMemo.value = hole.memo;
  elements.prevHoleButton.disabled = state.currentHoleIndex === 0;
  elements.prevHoleButton.textContent = TEXT.previousHole;
  elements.nextHoleButton.textContent = state.currentHoleIndex === holeCount - 1 ? TEXT.viewResult : TEXT.nextHole;

  renderHoleStatusRail();
  renderParQuickButtons(hole);
  renderScoreQuickButtons(hole);
  renderPuttQuickButtons(hole);
  renderFeelingOptions(hole);
  renderMissOptions(hole);
  renderReviewOptions(hole);
  renderPanels();
  if (state.shouldAnimateHoleSlide) {
    animateHoleTransition();
    state.shouldAnimateHoleSlide = false;
  }
}

function renderFeelingOptions(hole) {
  elements.feelingOptions.innerHTML = "";
  FEELING_OPTIONS.forEach((feeling) => {
    const button = document.createElement("button");
    button.className = "choice-pill soft-pill";
    if (hole.feeling === feeling) {
      button.classList.add("active");
    }
    button.textContent = feeling;
    button.addEventListener("click", () => {
      hole.feeling = hole.feeling === feeling ? "" : feeling;
      persistRound(TEXT.recordSaved);
    });
    elements.feelingOptions.appendChild(button);
  });
}

function renderPanels() {
  const missOpen = state.missPanelOpen || state.editorMode === "review";
  const memoOpen = state.memoPanelOpen || state.editorMode === "review";
  elements.missPanel.classList.toggle("hidden", !missOpen);
  elements.memoPanel.classList.toggle("hidden", !memoOpen);
  elements.missToggleLabel.textContent = missOpen ? "閉じる" : "開く";
  elements.memoToggleLabel.textContent = memoOpen ? "閉じる" : "開く";
}

function renderHoleStatusRail() {
  elements.holeStatusRail.innerHTML = "";
  getRoundHoles(state.currentRound).forEach((hole, index) => {
    const button = document.createElement("button");
    button.className = "hole-pill";
    const complete = isHoleComplete(hole);
    if (index === state.currentHoleIndex) {
      button.classList.add("active");
    }
    if (complete) {
      button.classList.add("done");
    } else {
      button.classList.add("empty");
    }
    button.innerHTML = `
      <span class="hole-pill-number">${formatHoleNumber(hole.number)}</span>
      <span class="hole-pill-state">${complete ? "✓" : "未入力"}</span>
    `;
    button.addEventListener("click", () => {
      state.currentHoleIndex = index;
      renderRoundScreen();
    });
    elements.holeStatusRail.appendChild(button);
  });
}

function renderParQuickButtons(hole) {
  elements.parQuickButtons.innerHTML = "";
  PAR_OPTIONS.forEach((par) => {
    const button = document.createElement("button");
    button.className = "choice-pill";
    if (hole.par === par) {
      button.classList.add("active");
    }
    button.textContent = `Par ${par}`;
    button.addEventListener("click", () => {
      hole.par = par;
      if (hole.score === null || hole.scorePreset === "par" || hole.scorePreset === null) {
        hole.score = par;
        hole.scorePreset = "par";
      }
      persistRound(TEXT.recordSaved);
    });
    elements.parQuickButtons.appendChild(button);
  });
}

function renderScoreQuickButtons(hole) {
  elements.scoreQuickButtons.innerHTML = "";
  SCORE_OPTIONS.forEach((option) => {
    const button = document.createElement("button");
    button.className = "quick-button score";
    if (hole.scorePreset === option.key) {
      button.classList.add("active");
    }
    button.textContent = option.label;
    button.addEventListener("click", () => {
      applyScorePreset(option.key);
    });
    elements.scoreQuickButtons.appendChild(button);
  });
  elements.scoreAdjuster.classList.toggle("hidden", hole.scorePreset !== "other");
}

function applyScorePreset(preset) {
  const hole = getCurrentHole();
  hole.scorePreset = preset;
  if (preset === "par") {
    hole.score = hole.par;
  } else if (preset === "+1") {
    hole.score = hole.par + 1;
  } else if (preset === "+2") {
    hole.score = hole.par + 2;
  } else if (preset === "+3") {
    hole.score = hole.par + 3;
  } else {
    hole.score = hole.score ?? hole.par + 4;
  }
  persistRound(TEXT.recordSaved);
}

function adjustScore(delta) {
  const hole = getCurrentHole();
  hole.scorePreset = "other";
  const base = hole.score ?? hole.par;
  hole.score = Math.max(1, base + delta);
  persistRound(TEXT.recordSaved);
}

function renderPuttQuickButtons(hole) {
  elements.puttQuickButtons.innerHTML = "";
  PUTT_OPTIONS.forEach((option) => {
    const button = document.createElement("button");
    button.className = "quick-button putt";
    const selected = option.key === 4 ? hole.putts >= 4 : hole.putts === option.key;
    if (selected) {
      button.classList.add("active");
    }
    button.textContent = option.label;
    button.addEventListener("click", () => {
      hole.putts = option.key;
      persistRound(TEXT.recordSaved);
    });
    elements.puttQuickButtons.appendChild(button);
  });
}

function renderMissOptions(hole) {
  elements.missOptions.innerHTML = "";
  MISS_OPTIONS.forEach((miss) => {
    const button = document.createElement("button");
    button.className = "tag-button";
    if (hole.misses.includes(miss)) {
      button.classList.add("active");
    }
    button.textContent = miss;
    button.addEventListener("click", () => {
      if (hole.misses.includes(miss)) {
        hole.misses = hole.misses.filter((item) => item !== miss);
      } else {
        hole.misses = [...hole.misses, miss];
      }
      persistRound(TEXT.recordSaved);
    });
    elements.missOptions.appendChild(button);
  });
}

function renderReviewOptions(hole) {
  renderTagChoiceGroup(elements.teeOptions, TEE_OPTIONS, hole.teeResult, (value) => {
    hole.teeResult = value;
    persistRound(TEXT.recordSaved);
  });
  renderBooleanChoices(elements.fairwayOptions, hole.fairwayKeep, (value) => {
    hole.fairwayKeep = value;
    persistRound(TEXT.recordSaved);
  });
  renderBooleanChoices(elements.girOptions, hole.gir, (value) => {
    hole.gir = value;
    persistRound(TEXT.recordSaved);
  });
}

function renderTagChoiceGroup(container, values, selectedValue, onSelect) {
  container.innerHTML = "";
  values.forEach((value) => {
    const button = document.createElement("button");
    button.className = "tag-button";
    if (selectedValue === value) {
      button.classList.add("active");
    }
    button.textContent = value;
    button.addEventListener("click", () => onSelect(value));
    container.appendChild(button);
  });
}

function renderBooleanChoices(container, selectedValue, onSelect) {
  container.innerHTML = "";
  BOOLEAN_CHOICES.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-pill";
    if (selectedValue === choice.value) {
      button.classList.add("active");
    }
    button.textContent = choice.label;
    button.addEventListener("click", () => onSelect(choice.value));
    container.appendChild(button);
  });
}

function persistRound(message) {
  state.currentRound.updatedAt = new Date().toISOString();
  saveDraft();
  renderRoundScreen();
  showToast(message);
}

function saveRoundSilently() {
  if (!state.currentRound) {
    return;
  }
  state.currentRound.updatedAt = new Date().toISOString();
  saveDraft();
}

function hasIncompleteHoles(round) {
  return getRoundHoles(round).some((hole) => !isHoleComplete(hole));
}

function getIncompleteHoleNumbers(round) {
  return getRoundHoles(round)
    .filter((hole) => !isHoleComplete(hole))
    .map((hole) => `HOLE ${hole.number}`);
}

async function showResultWithIncompleteCheck() {
  if (hasIncompleteHoles(state.currentRound)) {
    const holes = getIncompleteHoleNumbers(state.currentRound).join(" / ");
    const proceed = await showConfirmDialog({
      title: "未入力ホール",
      message: `未入力ホール：${holes}\nこのまま結果を見ますか？`,
      cancelLabel: "入力に戻る",
      okLabel: "このまま見る"
    });
    if (!proceed) {
      return;
    }
  }
  saveReflectionToCurrentRound();
  renderResultScreen();
  showScreen("result");
}

async function navigateHole(delta) {
  const lastHoleIndex = getRoundHoleCount(state.currentRound) - 1;
  if (delta > 0 && state.currentHoleIndex === lastHoleIndex) {
    await showResultWithIncompleteCheck();
    return;
  }
  state.holeSlideDirection = delta > 0 ? "next" : "prev";
  state.shouldAnimateHoleSlide = true;
  const nextIndex = state.currentHoleIndex + delta;
  if (nextIndex < 0 || nextIndex > lastHoleIndex) {
    return;
  }
  state.currentHoleIndex = nextIndex;
  renderRoundScreen();
}

function animateHoleTransition() {
  screens.round.classList.remove("hole-slide-next", "hole-slide-prev");
  void screens.round.offsetWidth;
  screens.round.classList.add(state.holeSlideDirection === "prev" ? "hole-slide-prev" : "hole-slide-next");
}

function renderScorecardScreen() {
  const round = state.currentRound;
  const stats = calculateRoundStats(round);
  elements.scorecardTotal.textContent = stats.totalScore;
  elements.scorecardProgress.textContent = `${getCompletedHoleCount(round)} / ${getRoundHoleCount(round)}`;
  elements.scorecardList.innerHTML = "";

  getRoundHoles(round).forEach((hole, index) => {
    const row = document.createElement("button");
    row.className = "scorecard-row";
    if (!isHoleComplete(hole)) {
      row.classList.add("muted");
    }
    row.innerHTML = `
      <span class="scorecard-hole">HOLE<br>${formatHoleNumber(hole.number)}</span>
      <span class="scorecard-meta">
        <strong>Par ${hole.par} / Score ${hole.score ?? "--"} / Putts ${hole.putts ?? "--"}</strong>
        <span class="scorecard-note">${hole.feeling || "感触メモなし"}${hole.misses.length ? ` / ${hole.misses.join(" / ")}` : ""}${hole.memo ? " / メモあり" : ""}</span>
      </span>
      <span class="scorecard-values">${formatDiff(hole.score, hole.par)}</span>
    `;
    row.addEventListener("click", () => {
      state.currentHoleIndex = index;
      state.editorMode = "review";
      state.missPanelOpen = true;
      state.memoPanelOpen = true;
      renderRoundScreen();
      showScreen("round");
    });
    elements.scorecardList.appendChild(row);
  });
}

function calculateRoundStats(round) {
  const holes = getRoundHoles(round);
  const totalScore = holes.reduce((sum, hole) => sum + (hole.score ?? 0), 0);
  const totalPar = holes.reduce((sum, hole) => sum + (hole.par ?? 0), 0);
  const totalPutts = holes.reduce((sum, hole) => sum + (hole.putts ?? 0), 0);
  const enteredPuttHoles = holes.filter((hole) => hole.putts !== null).length;
  const countMiss = (label) => holes.filter((hole) => hole.misses.includes(label)).length;
  const fairwayHits = holes.filter((hole) => hole.fairwayKeep === true).length;
  const girCount = holes.filter((hole) => hole.gir === true).length;
  const totalMistakes = holes.reduce((sum, hole) => sum + hole.misses.length, 0);
  const averagePutts = enteredPuttHoles ? (totalPutts / enteredPuttHoles).toFixed(1) : "0.0";

  const scoredHoles = holes.filter((hole) => hole.score !== null);
  const rankedHoles = holes.filter((hole) => hole.score !== null && hole.par !== null);
  let bestHole = null;
  let worstHole = null;
  rankedHoles.forEach((hole) => {
    const diff = hole.score - hole.par;
    if (!bestHole || diff < bestHole.diff) {
      bestHole = { number: hole.number, diff, score: hole.score, par: hole.par };
    }
    if (!worstHole || diff > worstHole.diff) {
      worstHole = { number: hole.number, diff, score: hole.score, par: hole.par };
    }
  });

  return {
    totalScore,
    totalPar,
    totalDiff: totalScore - totalPar,
    totalPutts,
    averagePutts,
    obCount: countMiss("OB"),
    waterCount: countMiss("池"),
    bunkerCount: countMiss("バンカー"),
    threePuttCount: countMiss("3パット"),
    fairwayHits,
    girCount,
    totalMistakes,
    enteredHoles: scoredHoles.length,
    bestHole,
    worstHole
  };
}

function getScorecardBreakdown(round) {
  const holes = getRoundHoles(round);
  const sumRange = (start, end) => holes.slice(start, end).reduce((sum, hole) => sum + (hole.score ?? 0), 0);
  const outTotal = sumRange(0, 9);
  const inTotal = round.roundType === "half" ? null : sumRange(9, 18);
  const total = holes.reduce((sum, hole) => sum + (hole.score ?? 0), 0);

  return {
    outLabel: round.roundType === "half" ? "HALF" : "OUT",
    outTotal,
    inTotal,
    total,
    holes,
    symbols: holes.map((hole) => formatScoreSymbol(hole.score, hole.par)),
    completed: holes.map((hole) => isHoleComplete(hole))
  };
}

function getSafeFilePart(value) {
  const normalized = normalizeTextValue(value)
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase();
  return normalized.replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

function getScorecardFileName(round) {
  const date = round.date || getLocalDateString();
  const course = getSafeFilePart(round.courseName);
  return course ? `golf-log-${date}-${course}.png` : `golf-log-${date}.png`;
}

function getScorecardToolState(scope, roundId = null) {
  if (scope === "detail") {
    if (state.scorecardImageTools.detail.roundId !== roundId) {
      state.scorecardImageTools.detail = { roundId, mode: "default", photoDataUrl: "" };
    }
    return state.scorecardImageTools.detail;
  }
  if (state.scorecardImageTools.result.roundId !== roundId) {
    state.scorecardImageTools.result = { roundId, mode: "default", photoDataUrl: "" };
  }
  return state.scorecardImageTools.result;
}

function buildScorecardSaveToolsHtml(scope, round, toolState = getScorecardToolState(scope, round?.id)) {
  const photoStyle = toolState.photoDataUrl ? ` style="background-image: url('${toolState.photoDataUrl}')"` : "";
  const photoPreviewClass = toolState.photoDataUrl ? "" : " hidden";
  const photoControlsClass = toolState.mode === "photo" ? "" : " hidden";
  const members = getMembersDisplay(round);
  return `
    <section class="scorecard-save-tools" data-scorecard-tool-scope="${scope}" data-round-id="${round?.id || ""}">
      <div class="scorecard-mode-row" role="group" aria-label="${TEXT.scorecardBackground}">
        <span>${TEXT.scorecardBackground}</span>
        <button class="scorecard-mode-chip ${toolState.mode === "default" ? "active" : ""}" type="button" data-scorecard-mode="default">${TEXT.scorecardDefaultMode}</button>
        <button class="scorecard-mode-chip ${toolState.mode === "photo" ? "active" : ""}" type="button" data-scorecard-mode="photo">${TEXT.scorecardPhotoMode}</button>
      </div>
      <div class="scorecard-photo-controls${photoControlsClass}">
        <div class="inline-button-row">
          <label class="secondary-button small photo-file-button">
            ${TEXT.choosePhoto}
            <input type="file" accept="image/*" data-scorecard-photo-input="choose">
          </label>
          <label class="ghost-button small photo-file-button">
            ${TEXT.takePhoto}
            <input type="file" accept="image/*" capture="environment" data-scorecard-photo-input="camera">
          </label>
        </div>
        <div class="scorecard-photo-preview${photoPreviewClass}"${photoStyle}>
          <div class="photo-preview-overlay">
            <p class="mini-label">GOLF LOG</p>
            <div>
              <span>${formatDate(round.date)}</span>
              <strong>${getRoundDisplayTitle(round)}</strong>
              ${members ? `<small>${members}</small>` : ""}
            </div>
            <p>${TEXT.photoScorecardNote}</p>
          </div>
        </div>
      </div>
      <button type="button" class="secondary-button scorecard-save-button" data-save-scorecard-scope="${scope}">${TEXT.saveScorecard}</button>
    </section>
  `;
}

function roundedRectPath(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function drawScorecardIllustration(context, x, y, width, height) {
  const sky = context.createLinearGradient(0, y, 0, y + height);
  sky.addColorStop(0, "#acd5e5");
  sky.addColorStop(0.58, "#edf5ed");
  sky.addColorStop(1, "#7ba45d");
  context.fillStyle = sky;
  roundedRectPath(context, x, y, width, height, 42);
  context.fill();

  context.save();
  roundedRectPath(context, x, y, width, height, 42);
  context.clip();

  context.fillStyle = "rgba(55, 107, 64, 0.72)";
  context.beginPath();
  context.moveTo(x, y + height * 0.42);
  context.bezierCurveTo(x + 100, y + height * 0.2, x + 190, y + height * 0.38, x + 300, y + height * 0.28);
  context.bezierCurveTo(x + 430, y + height * 0.16, x + 590, y + height * 0.24, x + width, y + height * 0.32);
  context.lineTo(x + width, y + height);
  context.lineTo(x, y + height);
  context.closePath();
  context.fill();

  const green = context.createLinearGradient(x, y + height * 0.52, x + width, y + height);
  green.addColorStop(0, "#9fc875");
  green.addColorStop(1, "#3f6f3f");
  context.fillStyle = green;
  context.beginPath();
  context.moveTo(x, y + height * 0.58);
  context.bezierCurveTo(x + 160, y + height * 0.45, x + 300, y + height * 0.58, x + 460, y + height * 0.52);
  context.bezierCurveTo(x + 620, y + height * 0.46, x + 760, y + height * 0.56, x + width, y + height * 0.5);
  context.lineTo(x + width, y + height);
  context.lineTo(x, y + height);
  context.closePath();
  context.fill();

  context.fillStyle = "rgba(219, 232, 190, 0.86)";
  context.beginPath();
  context.ellipse(x + width * 0.69, y + height * 0.62, 140, 42, -0.08, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "#31533f";
  context.lineWidth = 6;
  context.beginPath();
  context.moveTo(x + width * 0.7, y + height * 0.58);
  context.lineTo(x + width * 0.7, y + height * 0.33);
  context.stroke();

  context.fillStyle = "#d95a55";
  context.beginPath();
  context.moveTo(x + width * 0.7 + 6, y + height * 0.33);
  context.lineTo(x + width * 0.7 + 72, y + height * 0.39);
  context.lineTo(x + width * 0.7 + 10, y + height * 0.47);
  context.closePath();
  context.fill();

  context.fillStyle = "rgba(18, 44, 28, 0.38)";
  context.fillRect(x, y + height * 0.76, width, height * 0.24);
  context.restore();
}

function drawText(context, text, x, y, options = {}) {
  const {
    size = 34,
    weight = 500,
    color = "#1e2a24",
    align = "left",
    baseline = "alphabetic",
    family = "\"Hiragino Maru Gothic ProN\", \"Yu Gothic\", \"Noto Sans JP\", sans-serif"
  } = options;
  context.font = `${weight} ${size}px ${family}`;
  context.fillStyle = color;
  context.textAlign = align;
  context.textBaseline = baseline;
  context.fillText(text, x, y);
}

function drawWrappedText(context, text, x, y, maxWidth, lineHeight, options = {}) {
  const words = String(text || "").split("");
  let line = "";
  let currentY = y;
  words.forEach((char) => {
    const test = line + char;
    if (context.measureText(test).width > maxWidth && line) {
      drawText(context, line, x, currentY, options);
      line = char;
      currentY += lineHeight;
    } else {
      line = test;
    }
  });
  if (line) {
    drawText(context, line, x, currentY, options);
  }
}

function drawScorecardToCanvas(round) {
  const stats = calculateRoundStats(round);
  const breakdown = getScorecardBreakdown(round);
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext("2d");

  context.fillStyle = "#f6f5f1";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "#ffffff";
  roundedRectPath(context, 54, 54, 972, 1242, 54);
  context.fill();

  drawScorecardIllustration(context, 84, 84, 912, 690);

  const overlay = context.createLinearGradient(0, 250, 0, 774);
  overlay.addColorStop(0, "rgba(20, 45, 32, 0)");
  overlay.addColorStop(0.56, "rgba(20, 45, 32, 0.2)");
  overlay.addColorStop(1, "rgba(20, 45, 32, 0.78)");
  context.fillStyle = overlay;
  roundedRectPath(context, 84, 84, 912, 690, 42);
  context.fill();

  drawText(context, TEXT.scorecard, 124, 146, { size: 30, weight: 800, color: "rgba(255,255,255,0.82)" });
  drawText(context, formatDate(round.date), 124, 572, { size: 34, weight: 500, color: "rgba(255,255,255,0.92)" });
  drawWrappedText(context, getRoundDisplayTitle(round), 124, 638, 620, 56, { size: 48, weight: 800, color: "#ffffff" });
  const members = getMembersDisplay(round);
  if (members) {
    drawText(context, `${TEXT.members} ${members}`, 124, 728, { size: 28, weight: 600, color: "rgba(255,255,255,0.84)" });
  }

  context.fillStyle = "rgba(255,255,255,0.16)";
  roundedRectPath(context, 756, 604, 200, 58, 29);
  context.fill();
  drawText(context, getRoundTypeLabel(round), 856, 634, { size: 26, weight: 800, color: "#ffffff", align: "center", baseline: "middle" });

  const metrics = [
    { label: breakdown.outLabel, value: breakdown.outTotal },
    ...(round.roundType === "half" ? [] : [{ label: "IN", value: breakdown.inTotal }]),
    { label: "Total", value: breakdown.total, total: true },
    { label: "Putts", value: stats.totalPutts }
  ];
  const metricWidth = 912 / metrics.length;
  metrics.forEach((metric, index) => {
    const center = 84 + metricWidth * index + metricWidth / 2;
    drawText(context, metric.label, center, 850, { size: 30, weight: 600, color: "#5f7569", align: "center" });
    drawText(context, String(metric.value), center, 928, { size: metric.total ? 76 : 66, weight: 500, color: "#173a2c", align: "center" });
  });

  context.strokeStyle = "rgba(31,77,58,0.2)";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(96, 986);
  context.lineTo(984, 986);
  context.stroke();

  const holes = breakdown.holes;
  const startX = 132;
  const endX = 956;
  const gap = holes.length > 1 ? (endX - startX) / (holes.length - 1) : 0;
  drawText(context, "No", 84, 1048, { size: 25, weight: 800, color: "#6d7c73" });
  drawText(context, "差", 84, 1120, { size: 25, weight: 800, color: "#6d7c73" });
  holes.forEach((hole, index) => {
    const x = startX + gap * index;
    if (!breakdown.completed[index]) {
      context.fillStyle = "#ecebe7";
      roundedRectPath(context, x - 21, 1091, 42, 42, 10);
      context.fill();
    }
    drawText(context, String(hole.number), x, 1048, { size: holes.length > 9 ? 24 : 30, weight: 700, color: "#31533f", align: "center" });
    drawText(context, breakdown.symbols[index], x, 1120, { size: holes.length > 9 ? 28 : 36, weight: 700, color: breakdown.completed[index] ? "#1f4d3a" : "#8b8b86", align: "center" });
  });

  drawText(context, "Golf Log", 540, 1232, {
    size: 32,
    weight: 700,
    color: "rgba(31,77,58,0.55)",
    align: "center",
    family: "Georgia, \"Times New Roman\", serif"
  });

  return canvas;
}

function loadCanvasImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });
}

function drawCoverImage(context, image, x, y, width, height) {
  const sourceRatio = image.width / image.height;
  const targetRatio = width / height;
  let sourceWidth = image.width;
  let sourceHeight = image.height;
  let sourceX = 0;
  let sourceY = 0;

  if (sourceRatio > targetRatio) {
    sourceWidth = image.height * targetRatio;
    sourceX = (image.width - sourceWidth) / 2;
  } else {
    sourceHeight = image.width / targetRatio;
    sourceY = (image.height - sourceHeight) / 2;
  }

  context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
}

async function drawPhotoScorecardToCanvas(round, photoDataUrl) {
  const stats = calculateRoundStats(round);
  const breakdown = getScorecardBreakdown(round);
  const members = getMembersDisplay(round);
  const image = await loadCanvasImage(photoDataUrl);
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext("2d");

  drawCoverImage(context, image, 0, 0, canvas.width, canvas.height);

  let overlay = context.createLinearGradient(0, 0, 0, canvas.height);
  overlay.addColorStop(0, "rgba(8, 25, 18, 0.58)");
  overlay.addColorStop(0.36, "rgba(8, 25, 18, 0.28)");
  overlay.addColorStop(0.68, "rgba(8, 25, 18, 0.46)");
  overlay.addColorStop(1, "rgba(8, 25, 18, 0.84)");
  context.fillStyle = overlay;
  context.fillRect(0, 0, canvas.width, canvas.height);

  overlay = context.createRadialGradient(540, 612, 80, 540, 612, 530);
  overlay.addColorStop(0, "rgba(255, 255, 255, 0.14)");
  overlay.addColorStop(1, "rgba(255, 255, 255, 0)");
  context.fillStyle = overlay;
  context.fillRect(0, 0, canvas.width, canvas.height);

  drawText(context, "GOLF LOG", 84, 118, { size: 32, weight: 900, color: "rgba(255,255,255,0.82)" });
  drawText(context, formatDate(round.date), 84, 174, { size: 34, weight: 600, color: "rgba(255,255,255,0.9)" });
  drawWrappedText(context, getRoundDisplayTitle(round), 84, 254, 840, 62, { size: 54, weight: 850, color: "#fffaf0" });
  if (members) {
    drawWrappedText(context, members, 84, 340, 820, 42, { size: 32, weight: 650, color: "rgba(255,250,240,0.86)" });
  }

  context.fillStyle = "rgba(255,250,240,0.14)";
  roundedRectPath(context, 84, 414, 198, 58, 29);
  context.fill();
  drawText(context, getRoundTypeLabel(round), 183, 444, { size: 27, weight: 850, color: "#fffaf0", align: "center", baseline: "middle" });

  drawText(context, "Total", 540, 558, { size: 42, weight: 650, color: "rgba(255,250,240,0.78)", align: "center" });
  drawText(context, String(breakdown.total), 540, 704, { size: 162, weight: 500, color: "#fffaf0", align: "center" });
  drawText(context, `${getRoundHoleCount(round)}H  /  Putts ${stats.totalPutts}`, 540, 780, { size: 34, weight: 750, color: "rgba(255,250,240,0.86)", align: "center" });

  const metrics = [
    { label: breakdown.outLabel, value: breakdown.outTotal },
    ...(round.roundType === "half" ? [] : [{ label: "IN", value: breakdown.inTotal }]),
    { label: "Total", value: breakdown.total },
    { label: "Putts", value: stats.totalPutts }
  ];
  const metricWidth = 912 / metrics.length;
  context.fillStyle = "rgba(11, 35, 24, 0.48)";
  roundedRectPath(context, 84, 868, 912, 144, 34);
  context.fill();
  metrics.forEach((metric, index) => {
    const center = 84 + metricWidth * index + metricWidth / 2;
    drawText(context, metric.label, center, 918, { size: 28, weight: 700, color: "rgba(255,250,240,0.72)", align: "center" });
    drawText(context, String(metric.value), center, 984, { size: 52, weight: 650, color: "#fffaf0", align: "center" });
  });

  const holes = breakdown.holes;
  const startX = 152;
  const endX = 956;
  const gap = holes.length > 1 ? (endX - startX) / (holes.length - 1) : 0;
  context.fillStyle = "rgba(11, 35, 24, 0.52)";
  roundedRectPath(context, 84, 1060, 912, 168, 32);
  context.fill();
  drawText(context, "No", 112, 1118, { size: 24, weight: 850, color: "rgba(255,250,240,0.64)" });
  drawText(context, "差", 112, 1182, { size: 24, weight: 850, color: "rgba(255,250,240,0.64)" });
  holes.forEach((hole, index) => {
    const x = startX + gap * index;
    if (!breakdown.completed[index]) {
      context.fillStyle = "rgba(255,250,240,0.18)";
      roundedRectPath(context, x - 22, 1152, 44, 42, 12);
      context.fill();
    }
    drawText(context, String(hole.number), x, 1118, { size: holes.length > 9 ? 23 : 29, weight: 750, color: "rgba(255,250,240,0.86)", align: "center" });
    drawText(context, breakdown.symbols[index], x, 1182, { size: holes.length > 9 ? 27 : 35, weight: 850, color: breakdown.completed[index] ? "#fffaf0" : "rgba(255,250,240,0.62)", align: "center" });
  });

  return canvas;
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Canvas export failed"));
      }
    }, "image/png");
  });
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

async function getScorecardCanvas(round, options = {}) {
  if (options.mode === "photo" && options.photoDataUrl) {
    return drawPhotoScorecardToCanvas(round, options.photoDataUrl);
  }
  return drawScorecardToCanvas(round);
}

async function saveScorecardImage(round, options = {}) {
  if (!round) {
    showToast(TEXT.scorecardSaveFailed);
    return;
  }
  try {
    const canvas = await getScorecardCanvas(round, options);
    const blob = await canvasToBlob(canvas);
    const fileName = getScorecardFileName(round);
    const file = new File([blob], fileName, { type: "image/png" });

    if (navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: "Golf Log",
        text: getRoundDisplayTitle(round)
      });
    } else {
      downloadBlob(blob, fileName);
    }
    showToast(TEXT.scorecardSaved);
  } catch (error) {
    try {
      const canvas = await getScorecardCanvas(round, options);
      const imageWindow = window.open(canvas.toDataURL("image/png"), "_blank");
      showToast(imageWindow ? TEXT.scorecardLongPress : TEXT.scorecardSaveFailed);
    } catch (fallbackError) {
      showToast(TEXT.scorecardSaveFailed);
    }
  }
}

function buildScorecardHeroHtml(round, stats) {
  const breakdown = getScorecardBreakdown(round);
  const holeNumbers = breakdown.holes.map((hole) => `<span>${hole.number}</span>`).join("");
  const scoreSymbols = breakdown.symbols.map((symbol, index) => `<span class="${breakdown.completed[index] ? "" : "is-empty"}">${symbol}</span>`).join("");
  const members = getMembersDisplay(round);
  const membersHtml = members ? `<p class="scorecard-members"><span>${TEXT.members}</span>${members}</p>` : "";
  const inMetric = round.roundType === "half" ? "" : `
    <div class="scorecard-metric">
      <span>IN</span>
      <strong>${breakdown.inTotal}</strong>
    </div>
  `;

  return `
    <div class="result-course-art" aria-hidden="true">
      <svg viewBox="0 0 520 320" preserveAspectRatio="none">
        <defs>
          <linearGradient id="resultSky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#acd5e5"/>
            <stop offset="62%" stop-color="#edf5ed"/>
            <stop offset="100%" stop-color="#7ba45d"/>
          </linearGradient>
          <linearGradient id="resultGreen" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stop-color="#9fc875"/>
            <stop offset="100%" stop-color="#3f6f3f"/>
          </linearGradient>
        </defs>
        <rect width="520" height="320" fill="url(#resultSky)"/>
        <path d="M0 166c70-28 139-25 203 9 52-27 107-34 166-12 56 21 99 25 151 7v150H0z" fill="#7eaa67" opacity=".72"/>
        <path d="M0 220c97-30 188-29 272 5 77-26 159-21 248 16v79H0z" fill="url(#resultGreen)"/>
        <path d="M120 250c62-38 137-48 226-31 41 8 82 8 124-2-37 34-90 54-160 59-77 6-140-4-190-26z" fill="#b5cf84" opacity=".58"/>
        <ellipse cx="363" cy="210" rx="74" ry="23" fill="#dbe8be" opacity=".82"/>
        <path d="M372 199v-61" stroke="#31533f" stroke-width="3"/>
        <path d="M374 140c21 7 31 17 29 32-18 2-31-5-42-18z" fill="#d95a55"/>
        <path d="M-4 184c44-25 82-34 114-26 19-31 52-47 80-31 19-22 48-28 71-14 26-21 61-24 90-5v74H-4z" fill="#376b40" opacity=".72"/>
      </svg>
    </div>
    <div class="result-scorecard-content">
      <p class="mini-label">${TEXT.scorecard}</p>
      <div class="result-scorecard-title">
        <div>
          <p>${formatDate(round.date)}</p>
          <h3>${getRoundDisplayTitle(round)}</h3>
          ${membersHtml}
        </div>
        <span>${getRoundTypeLabel(round)}</span>
      </div>
      <div class="scorecard-metrics ${round.roundType === "half" ? "half" : "full"}">
        <div class="scorecard-metric">
          <span>${breakdown.outLabel}</span>
          <strong>${breakdown.outTotal}</strong>
        </div>
        ${inMetric}
        <div class="scorecard-metric total">
          <span>Total</span>
          <strong>${breakdown.total}</strong>
        </div>
        <div class="scorecard-metric">
          <span>Putts</span>
          <strong>${stats.totalPutts}</strong>
        </div>
      </div>
      <div class="scorecard-symbol-scroll">
        <div class="scorecard-symbol-grid" style="--hole-count: ${breakdown.holes.length}">
          <span class="scorecard-row-label">No</span>
          ${holeNumbers}
          <span class="scorecard-row-label">差</span>
          ${scoreSymbols}
        </div>
      </div>
    </div>
  `;
}

function renderScorecardHero(round, stats) {
  elements.resultScorecard.innerHTML = buildScorecardHeroHtml(round, stats);
}

function getDetailStatCards(stats) {
  return [
    { label: "スコア差分", value: formatDiff(stats.totalScore, stats.totalPar), featured: true },
    { label: "平均パット数", value: String(stats.averagePutts) },
    { label: "OB", value: String(stats.obCount) },
    { label: "池", value: String(stats.waterCount) },
    { label: "バンカー", value: String(stats.bunkerCount) },
    { label: "3パット", value: String(stats.threePuttCount) },
    { label: "フェアウェイキープ", value: String(stats.fairwayHits) },
    { label: "GIR", value: String(stats.girCount) },
    { label: "Best Hole", value: stats.bestHole ? `HOLE ${stats.bestHole.number} / ${formatDiff(stats.bestHole.score, stats.bestHole.par)}` : "--" },
    { label: "Tough Hole", value: stats.worstHole ? `HOLE ${stats.worstHole.number} / ${formatDiff(stats.worstHole.score, stats.worstHole.par)}` : "--" }
  ];
}

function renderStatCardsHtml(stats) {
  return getDetailStatCards(stats).map((card) => `
    <article class="dashboard-card ${card.featured ? "featured" : ""}">
      <p class="stat-label">${card.label}</p>
      <p class="stat-value">${card.value}</p>
    </article>
  `).join("");
}

function renderResultScreen(round = state.currentRound) {
  const stats = calculateRoundStats(round);
  renderScorecardHero(round, stats);
  elements.resultScorecardTools.innerHTML = buildScorecardSaveToolsHtml("result", round);
  elements.reflectionGood.value = round.reflection.good;
  elements.reflectionCaution.value = round.reflection.caution;
  elements.reflectionPractice.value = round.reflection.practice;

  elements.resultStats.innerHTML = renderStatCardsHtml(stats);
}

function saveReflectionToCurrentRound() {
  if (!state.currentRound) {
    return;
  }
  state.currentRound.reflection = {
    good: elements.reflectionGood.value.trim(),
    caution: elements.reflectionCaution.value.trim(),
    practice: elements.reflectionPractice.value.trim()
  };
  state.currentRound.updatedAt = new Date().toISOString();
  saveDraft();
}

async function saveCurrentRoundToHistory() {
  if (!state.currentUser) {
    showAuthScreen();
    return;
  }
  if (!state.currentRound) {
    return;
  }
  saveReflectionToCurrentRound();
  const next = cloneRound(state.currentRound);
  const localId = next.id;
  const existingIndex = state.rounds.findIndex((round) => round.id === next.id);
  if (existingIndex >= 0) {
    state.rounds[existingIndex] = next;
  } else {
    state.rounds.unshift(next);
  }
  state.rounds.sort((a, b) => new Date(b.date) - new Date(a.date));
  saveRounds();
  state.currentRound = null;
  saveDraft();
  renderHome();

  const cloudRound = await saveRoundToCloud(next);
  if (cloudRound) {
    const replaceIndex = state.rounds.findIndex((round) => round.id === localId || round.id === cloudRound.id);
    if (replaceIndex >= 0) {
      state.rounds[replaceIndex] = cloudRound;
    } else {
      state.rounds.unshift(cloudRound);
    }
    state.rounds = mergeRounds(state.rounds, []);
    saveRounds();
    renderHome();
    showToast(TEXT.cloudSaved);
  } else {
    showToast(TEXT.deviceSaved);
  }
}

function discardDraft() {
  state.currentRound = null;
  saveDraft();
  renderHome();
}

function renderHistoryScreen() {
  if (!state.rounds.length) {
    elements.historyList.innerHTML = getEmptyStateHtml();
    return;
  }

  elements.historyList.innerHTML = "";
  state.rounds.forEach((round) => {
    const stats = calculateRoundStats(round);
    const membersSummary = getMembersSummary(round);
    const card = document.createElement("article");
    card.className = "history-card";
    card.innerHTML = `
      <p class="mini-label">${getTimeLabel(round)}</p>
      <div class="card-row card-row-start">
        <div>
          <p class="subtle">${formatDate(round.date)}</p>
          <h3>${getRoundDisplayTitle(round)}</h3>
        </div>
        <span class="tag">${getRoundTypeLabel(round)} / Score ${stats.totalScore}</span>
      </div>
      <div class="log-meta-grid">
        <span>Putts ${stats.totalPutts}</span>
        <span>${round.weather}</span>
        ${membersSummary ? `<span>${membersSummary}</span>` : ""}
        <span>${getRoundHoles(round).find((hole) => hole.feeling)?.feeling || "Round Log"}</span>
      </div>
      <div class="inline-button-row">
        <button class="ghost-button small" data-detail-id="${round.id}">${TEXT.detail}</button>
        <button class="ghost-button danger-button" data-delete-id="${round.id}">${TEXT.delete}</button>
      </div>
    `;
    elements.historyList.appendChild(card);
  });
}

function renderDetailScreen() {
  const round = state.rounds.find((item) => item.id === state.selectedRoundId);
  if (!round) {
    showScreen("history");
    return;
  }

  const stats = calculateRoundStats(round);
  const detailToolState = getScorecardToolState("detail", round.id);
  elements.detailContent.innerHTML = `
    <article class="card reflection-hero-card detail-scorecard-card">
      ${buildScorecardHeroHtml(round, stats)}
    </article>
    ${buildScorecardSaveToolsHtml("detail", round, detailToolState)}
    <article class="detail-card memory-card">
      <p class="mini-label">${TEXT.reflection}</p>
      <h3>ラウンドのメモ</h3>
      <div class="reflection-memory-list editable">
        <label class="field">
          <span>今日よかったこと</span>
          <textarea id="detailReflectionGood" rows="3">${round.reflection.good || ""}</textarea>
        </label>
        <label class="field">
          <span>次回意識すること</span>
          <textarea id="detailReflectionCaution" rows="3">${round.reflection.caution || ""}</textarea>
        </label>
        <label class="field">
          <span>練習したいこと</span>
          <textarea id="detailReflectionPractice" rows="3">${round.reflection.practice || ""}</textarea>
        </label>
      </div>
      <button class="primary-button small" data-save-reflection-id="${round.id}">ふり返りを保存</button>
    </article>
    <section class="detail-section">
      <div class="detail-section-heading">
        <p class="mini-label">詳細スタッツ</p>
        <h3>プレーの内訳</h3>
      </div>
      <div class="stats-dashboard">
        ${renderStatCardsHtml(stats)}
      </div>
    </section>
  `;
}

function getRoundForScorecardScope(scope, roundId) {
  if (scope === "detail") {
    return state.rounds.find((item) => item.id === roundId);
  }
  return state.currentRound;
}

function rerenderScorecardTools(scope, round) {
  if (scope === "detail") {
    const tool = document.querySelector(`[data-scorecard-tool-scope="detail"][data-round-id="${round.id}"]`);
    if (tool) {
      tool.outerHTML = buildScorecardSaveToolsHtml("detail", round);
    }
    return;
  }
  elements.resultScorecardTools.innerHTML = buildScorecardSaveToolsHtml("result", round);
}

function readPhotoFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Invalid image"));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handleScorecardSave(scope, roundId) {
  const round = getRoundForScorecardScope(scope, roundId);
  const toolState = getScorecardToolState(scope, round?.id);
  if (!round) {
    showToast(TEXT.scorecardSaveFailed);
    return;
  }

  if (toolState.mode === "photo" && !toolState.photoDataUrl) {
    const shouldUseDefault = await showConfirmDialog({
      title: TEXT.scorecardPhotoMode,
      message: TEXT.noPhotoMessage,
      cancelLabel: TEXT.choosePhotoAction,
      okLabel: TEXT.saveDefaultAction
    });
    if (!shouldUseDefault) {
      const input = document.querySelector(`[data-scorecard-tool-scope="${scope}"][data-round-id="${round.id}"] [data-scorecard-photo-input="choose"]`);
      input?.click();
      return;
    }
    await saveScorecardImage(round, { mode: "default" });
    return;
  }

  await saveScorecardImage(round, {
    mode: toolState.mode,
    photoDataUrl: toolState.photoDataUrl
  });
}

function bindEvents() {
  bindGoogleLoginButton();
  elements.loginButton.addEventListener("click", loginWithEmail);
  elements.signupButton.addEventListener("click", signupWithEmail);
  elements.logoutButton.addEventListener("click", logout);
  elements.authPassword.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      loginWithEmail();
    }
  });

  elements.homeShortcut.addEventListener("click", () => {
    if (!state.currentUser) {
      showAuthScreen();
      return;
    }
    renderHome();
    showScreen("home");
  });

  document.querySelectorAll("[data-action='go-home']").forEach((button) => {
    button.addEventListener("click", () => {
      if (!state.currentUser) {
        showAuthScreen();
        return;
      }
      renderHome();
      showScreen("home");
    });
  });

  elements.startRoundButton.addEventListener("click", () => {
    if (!state.currentUser) {
      showAuthScreen();
      return;
    }
    if (state.currentRound) {
      resumeDraftRound();
      return;
    }
    prepareStartScreen();
    showScreen("start");
  });

  elements.viewHistoryButton.addEventListener("click", () => {
    if (!state.currentUser) {
      showAuthScreen();
      return;
    }
    renderHistoryScreen();
    showScreen("history");
  });

  elements.beginRoundButton.addEventListener("click", startRound);
  elements.roundTypeOptions?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-round-type]");
    if (!button) {
      return;
    }
    setRoundTypeSelection(button.dataset.roundType);
  });

  elements.finishRoundButton.addEventListener("click", showResultWithIncompleteCheck);

  elements.liveModeButton.addEventListener("click", () => setEditorMode("live"));
  elements.reviewModeButton.addEventListener("click", () => setEditorMode("review"));

  elements.toggleMissButton.addEventListener("click", () => {
    state.missPanelOpen = !state.missPanelOpen;
    renderPanels();
  });

  elements.toggleMemoButton.addEventListener("click", () => {
    state.memoPanelOpen = !state.memoPanelOpen;
    renderPanels();
  });

  elements.holeMemo.addEventListener("input", () => {
    const hole = getCurrentHole();
    hole.memo = elements.holeMemo.value;
    saveRoundSilently();
  });

  elements.scoreMinusButton.addEventListener("click", () => adjustScore(-1));
  elements.scorePlusButton.addEventListener("click", () => adjustScore(1));

  elements.prevHoleButton.addEventListener("click", () => navigateHole(-1));
  elements.nextHoleButton.addEventListener("click", () => navigateHole(1));

  elements.dockInputButton.addEventListener("click", () => {
    renderRoundScreen();
    showScreen("round");
  });
  elements.dockScorecardButton.addEventListener("click", () => {
    renderScorecardScreen();
    showScreen("scorecard");
  });
  elements.dockResultButton.addEventListener("click", showResultWithIncompleteCheck);

  elements.backToRoundButton.addEventListener("click", () => {
    renderRoundScreen();
    showScreen("round");
  });

  elements.resultBackButton.addEventListener("click", () => {
    renderRoundScreen();
    showScreen("round");
  });

  elements.reflectionGood.addEventListener("input", saveReflectionToCurrentRound);
  elements.reflectionCaution.addEventListener("input", saveReflectionToCurrentRound);
  elements.reflectionPractice.addEventListener("input", saveReflectionToCurrentRound);

  elements.recordRoundButton.addEventListener("click", async () => {
    const savePromise = saveCurrentRoundToHistory();
    showScreen("home");
    await savePromise;
  });

  elements.resultHomeButton.addEventListener("click", async () => {
    const savePromise = saveCurrentRoundToHistory();
    showScreen("home");
    await savePromise;
  });

  elements.detailBackButton.addEventListener("click", () => {
    renderHistoryScreen();
    showScreen("history");
  });

  document.addEventListener("click", async (event) => {
    const target = event.target;
    const modeButton = target.closest("[data-scorecard-mode]");
    const saveScopeButton = target.closest("[data-save-scorecard-scope]");
    const openId = target.getAttribute("data-open-round");
    const detailId = target.getAttribute("data-detail-id");
    const deleteId = target.getAttribute("data-delete-id");
    const saveReflectionId = target.getAttribute("data-save-reflection-id");

    if (modeButton) {
      const tool = modeButton.closest("[data-scorecard-tool-scope]");
      const scope = tool.dataset.scorecardToolScope;
      const round = getRoundForScorecardScope(scope, tool.dataset.roundId);
      const toolState = getScorecardToolState(scope, round?.id);
      toolState.mode = modeButton.dataset.scorecardMode;
      rerenderScorecardTools(scope, round);
      return;
    }

    if (saveScopeButton) {
      const tool = saveScopeButton.closest("[data-scorecard-tool-scope]");
      await handleScorecardSave(tool.dataset.scorecardToolScope, tool.dataset.roundId);
      return;
    }

    if (openId || detailId) {
      state.selectedRoundId = openId || detailId;
      renderDetailScreen();
      showScreen("detail");
    }

    if (deleteId) {
      const shouldDelete = await showConfirmDialog({
        title: "削除確認",
        message: "このラウンドを削除しますか？",
        cancelLabel: "キャンセル",
        okLabel: "削除する",
        danger: true
      });
      if (!shouldDelete) {
        return;
      }
      state.rounds = state.rounds.filter((round) => round.id !== deleteId);
      saveRounds();
      await deleteRoundFromCloud(deleteId);
      renderHistoryScreen();
      renderHome();
    }

    if (saveReflectionId) {
      const round = state.rounds.find((item) => item.id === saveReflectionId);
      if (!round) {
        return;
      }
      round.reflection = {
        good: document.getElementById("detailReflectionGood").value.trim(),
        caution: document.getElementById("detailReflectionCaution").value.trim(),
        practice: document.getElementById("detailReflectionPractice").value.trim()
      };
      round.updatedAt = new Date().toISOString();
      saveRounds();
      const cloudRound = await saveRoundToCloud(round);
      if (cloudRound) {
        const index = state.rounds.findIndex((item) => item.id === round.id || item.id === cloudRound.id);
        if (index >= 0) {
          state.rounds[index] = cloudRound;
          state.selectedRoundId = cloudRound.id;
          saveRounds();
        }
      }
      renderDetailScreen();
      renderHistoryScreen();
      showToast(TEXT.reflectionSaved);
    }

    if (target.id === "resumeRoundButton") {
      resumeDraftRound();
    }

    if (target.id === "discardDraftButton") {
      if (window.confirm("進行中のラウンドの下書きを削除しますか？")) {
        discardDraft();
      }
    }
  });

  document.addEventListener("change", async (event) => {
    const input = event.target.closest("[data-scorecard-photo-input]");
    if (!input) {
      return;
    }
    const tool = input.closest("[data-scorecard-tool-scope]");
    const scope = tool.dataset.scorecardToolScope;
    const round = getRoundForScorecardScope(scope, tool.dataset.roundId);
    const toolState = getScorecardToolState(scope, round?.id);
    try {
      toolState.mode = "photo";
      toolState.photoDataUrl = await readPhotoFile(input.files?.[0]);
      rerenderScorecardTools(scope, round);
    } catch (error) {
      showToast(TEXT.scorecardSaveFailed);
    } finally {
      input.value = "";
    }
  });
}

async function initialize() {
  bindEvents();
  prepareStartScreen();
  const client = initSupabase();
  if (!client) {
    showAuthScreen(TEXT.supabaseNotConfigured);
    return;
  }

  client.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") {
      if (state.authFlow !== "signup") {
        showAuthScreen(TEXT.loginRequired);
      }
    }
    if (event === "SIGNED_IN" && session?.user && !state.currentUser && state.authFlow !== "signup") {
      showAuthenticatedApp(session.user, { showLoadedToast: true });
    }
  });

  const { data, error } = await client.auth.getSession();
  if (error) {
    console.error("Supabase session load failed", error);
  }
  if (data?.session?.user) {
    await showAuthenticatedApp(data.session.user);
  } else {
    showAuthScreen(TEXT.loginRequired);
  }
}

initialize();
