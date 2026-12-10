// 四年級寶可夢速成拔河大賽 — 全域設定檔（GitHub Pages 公開零個資版）
window.TUG_CONFIG = {
  APP_VERSION: "v1.2.3",
  // 沿用現有打字遊戲官方 GAS 字庫微服務（優先雲端 SSOT 同步）
  WORD_BANK_URL: "https://script.google.com/macros/s/AKfycbydQR_lU2tNwhlDkhwpkD6cXZ43n6W2GxH6nwL0fVvUa8DdDaGXnq31xaHi-WJRZNMVsQ/exec",
  WORD_BANK_SHEET_ID: "1ESOrrSeYCTfqV1VG4RoBPgcoVaHTzfKu435EpP2X-6o",

  // 預設比賽參數
  DEFAULT_DURATION_SEC: 60,
  DEFAULT_WIN_STEPS: 7,
  DEFAULT_TEAM_SIZE: 2,
  WRONG_LOCK_MS: 800,
  REVEAL_ANSWER_AFTER_WRONG: 3,
  COMBO_THRESHOLD: 3,
  COMBO_MULTIPLIER: 1.5,



  // 全套道館背景音樂與互動音效（Web Audio API AudioBuffer 預載入緩衝池）
  AUDIO_VOLUMES: {
    BGM: 0.42,
    SFX: 0.95
  },
  AUDIO_ASSETS: {
    bgm_gym_battle:     "assets/audio/bgm_gym_battle.mp3",
    bgm_final_sprint:   "assets/audio/bgm_final_sprint.mp3",
    se_key_tap:         "assets/audio/se_key_tap.mp3",
    se_pull_correct:    "assets/audio/se_pull_correct.mp3",
    se_combo_power:     "assets/audio/se_combo_power.mp3",
    se_wrong_slip:      "assets/audio/se_wrong_slip.mp3",
    se_countdown_beep:  "assets/audio/se_countdown_beep.mp3",
    se_match_start:     "assets/audio/se_match_start.mp3",
    se_danger_alert:    "assets/audio/se_danger_alert.mp3",
    se_victory_fanfare: "assets/audio/se_victory_fanfare.mp3"
  },

  // 5 款寶可夢道館戰鬥場地背景（每局開戰隨機切換）
  GYM_BACKGROUNDS: [
    { id: "grass",    name: "陽光草地道館",   img: "assets/bg/01_grass_gym.jpg" },
    { id: "volcano",  name: "熾熱火山道館",   img: "assets/bg/02_volcano_gym.jpg" },
    { id: "water",    name: "清涼水系道館",   img: "assets/bg/03_water_gym.jpg" },
    { id: "ice",      name: "極光冰雪道館",   img: "assets/bg/04_ice_gym.jpg" },
    { id: "electric", name: "電光夜賽道館",   img: "assets/bg/05_electric_gym.jpg" }
  ],

  // 5 組（共 10 隻）人氣寶可夢透明拔河動態 GIF
  POKEMON_PAIRS: [
    {
      id: "pair_1",
      title: "萌王閃電對決",
      left:  { id: "01_pikachu",    name: "皮卡丘",   gif: "assets/pokemon/01_pikachu.gif",    color: "#FACC15" },
      right: { id: "02_eevee",      name: "伊布",     gif: "assets/pokemon/02_eevee.gif",      color: "#D99B52" }
    },
    {
      id: "pair_2",
      title: "經典水火對決",
      left:  { id: "03_charizard",  name: "噴火龍",   gif: "assets/pokemon/03_charizard.gif",  color: "#F97316" },
      right: { id: "04_blastoise",  name: "水箭龜",   gif: "assets/pokemon/04_blastoise.gif",  color: "#3B82F6" }
    },
    {
      id: "pair_3",
      title: "御三家草火對決",
      left:  { id: "05_bulbasaur",  name: "妙蛙種子", gif: "assets/pokemon/05_bulbasaur.gif",  color: "#22C55E" },
      right: { id: "06_charmander", name: "小火龍",   gif: "assets/pokemon/06_charmander.gif", color: "#EF4444" }
    },
    {
      id: "pair_4",
      title: "重量級與幽靈對決",
      left:  { id: "07_snorlax",    name: "卡比獸",   gif: "assets/pokemon/07_snorlax.gif",    color: "#14B8A6" },
      right: { id: "08_gengar",     name: "耿鬼",     gif: "assets/pokemon/08_gengar.gif",     color: "#9333EA" }
    },
    {
      id: "pair_5",
      title: "格鬥與忍者對決",
      left:  { id: "09_lucario",    name: "路卡利歐", gif: "assets/pokemon/09_lucario.gif",    color: "#2563EB" },
      right: { id: "10_greninja",   name: "甲賀忍蛙", gif: "assets/pokemon/10_greninja.gif",   color: "#0EA5E9" }
    }
  ]
};
