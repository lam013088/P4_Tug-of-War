// 24 倉頡主字根與官方校準輔助字型題庫（100% 同步自最新版 P4_速成打字學習教具/index.html）
window.RADICAL_GROUPS = [
      { cat: "哲理類", key: "A", ch: "日", hint: "四四方方封閉的框，中間有一橫", shapes: [
        { id: "A_ri", label: "日", tip: "長方形「日」字框", svg: '<rect x="7" y="4" width="14" height="20" fill="none" stroke="#1E293B" stroke-width="2.4"/><line x1="7" y1="14" x2="21" y2="14" stroke="#1E293B" stroke-width="2.2"/>' },
        { id: "A_yue", label: "曰(扁日)", tip: "扁扁寬寬的「曰」字框", svg: '<rect x="4" y="8" width="20" height="12" fill="none" stroke="#1E293B" stroke-width="2.4"/><line x1="4" y1="14" x2="24" y2="14" stroke="#1E293B" stroke-width="2.2"/>' }
      ]},
      { cat: "哲理類", key: "B", ch: "月", hint: "月、月外框「冂」、冧宮頭「冖」、斜月（內兩點）或爪字頭「爫」", shapes: [
        { id: "B_rou", label: "月", tip: "一撇配橫折鉤、裡面兩橫「月」（如：明、有、朋）", svg: '<path d="M9 5 V15 Q9 21 6 24 M9 5 H19 V23 L16 20 M9 11 H19 M9 16 H19" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' },
        { id: "B_jiong", label: "冂", tip: "月外框（撇、橫折鉤，無中橫，如：同、內、骨）", svg: '<path d="M7 6 V16 Q7 21 5 23 M7 6 H21 V23 L18 20" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "B_mi", label: "冖", tip: "冧宮頭／禿寶蓋（點、橫鉤，如：軍、寫、冠）", svg: '<path d="M7 10 L5 16 M7 11 H23 L19 16" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "B_gu", label: "冂(寬框)", tip: "「月」寬扁外框（如：骨、冎、同）", svg: '<path d="M6 9 V21 M6 9 H22 V21" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "B_xi", label: "斜月(兩點)", tip: "傾斜的「月」字，內有兩點（如：然、炙、祭）", svg: '<path d="M13 4 Q10 10 5 15 M12 7 H21 Q17 16 8 24 M11 11 L15 13 M9 15 L13 17" fill="none" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "B_zhao", label: "爫", tip: "爪字頭（平撇下有兩點一撇，如：愛、受、採）", svg: '<path d="M21 6 Q14 8 7 9 M8 14 L10 19 M14 13 L15 18 M21 12 L18 19" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' }
      ]},
      { cat: "哲理類", key: "C", ch: "金", hint: "像八字分開、兒字底或倒八兩點", shapes: [
        { id: "C_jin", label: "金", tip: "完整「金」字或左偏旁「釒」（如：錢、鐵）", svg: '<path d="M14 3 Q10 8 4.5 11.5 M14 3 Q18 8 23.5 11.5 M9 11 H19 M7 15.5 H21 M14 11 V23.5 M8.5 18.5 L10.5 21.5 M19.5 18.5 L17.5 21.5 M5.5 23.5 H22.5" fill="none" stroke="#1E293B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "C_ba", label: "八", tip: "「金」倒轉的八字分開（如：只、谷、空、分）", svg: '<path d="M11 8 Q9 15 5 21 M16 7 Q19 15 23 21" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "C_er", label: "儿", tip: "「金」的變形左撇右豎彎鉤「儿」（如：四、西、見）", svg: '<path d="M11 6 Q11 16 6 22 M17 6 V20 Q17 22 23 22 L23 18" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "C_daoba", label: "丷", tip: "「金」下方的兩點「丶丿」（如：弟、曾、業、並）", svg: '<path d="M8 11 L11 16 M20 9 Q18 14 15 19" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' }
      ]},
      { cat: "哲理類", key: "D", ch: "木", hint: "十字交叉配撇捺，或去撇捺的豎鉤／橫轉形", shapes: [
        { id: "D_mu", label: "木", tip: "一橫一豎加撇捺「木」（如：李、林）", svg: '<path d="M5 11 H23 M14 4 V24 M14 11 L6 21 M14 11 L22 21" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' },
        { id: "D_cun", label: "寸(無點)", tip: "「木」去撇捺，橫配豎鉤（無點，如：子、于）", svg: '<path d="M5 10.5 H23 M15.5 4 V23 L12 20" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "D_cai", label: "橫轉木", tip: "橫豎鉤逆時針轉九十度（如：也、他、地、皮）", svg: '<path d="M12 5 V23 M5 15 L22 13.5 L18.5 18" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' }
      ]},
      { cat: "哲理類", key: "E", ch: "水", hint: "左邊三點水「氵」、水底「氺」或「又」", shapes: [
        { id: "E_sandian", label: "氵", tip: "左邊三點水「氵」（如：沒、法、活）", svg: '<path d="M10 6 L14 9 M8 13 L13 15 M9 23 L14 18" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>' },
        { id: "E_shui", label: "氺", tip: "豎鉤兩邊四小筆「氺」（如：求、泰）", svg: '<path d="M14 4 V23 L11 20 M7 10 L10 13 M6 19 L11 16 M21 10 L17 13 M17 16 L22 20" fill="none" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round"/>' },
        { id: "E_you", label: "又", tip: "橫撇配一捺交叉「又」（如：友、雙）", svg: '<path d="M7 7 H19 L7 22 M9 11 L22 22" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' }
      ]},
      { cat: "哲理類", key: "F", ch: "火", hint: "四點底「灬」、小字形或三點頭「⺍」", shapes: [
        { id: "F_xiaotou", label: "⺌", tip: "小字頭「⺌」（如：堂、常）", svg: '<path d="M14 6 V17 M7 10 L10 15 M21 10 L18 15" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "F_xiao", label: "小", tip: "豎鉤兩點「小」（如：示、不）", svg: '<path d="M14 5 V22 L11 19 M8 12 L5 18 M20 12 L23 18" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "F_sandian", label: "⺍", tip: "上方三點「⺍」（如：學、營）", svg: '<path d="M6 10 L9 16 M13 9 L15 15 M22 9 L19 16" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>' },
        { id: "F_sidian", label: "灬", tip: "底下四點火「灬」（如：然、照、點）", svg: '<path d="M6 12 L4 18 M11 12 L11 18 M17 12 L18 18 M22 12 L25 18" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>' }
      ]},
      { cat: "哲理類", key: "G", ch: "土", hint: "上面長橫叫「士」，下面長橫叫「土」", shapes: [
        { id: "G_shi", label: "士", tip: "上長下短「士」（如：志、吉）", svg: '<path d="M5 11 H23 M14 5 V21 M8 21 H20" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "G_tu", label: "土", tip: "上短下長「土」（如：地、在、去）", svg: '<path d="M8 11 H20 M14 5 V21 M4 21 H24" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' }
      ]},
      { cat: "筆畫類", key: "H", ch: "竹", hint: "斜斜一撇「丿」、竹字頭「⺮」或撇廠", shapes: [
        { id: "H_zhutou", label: "⺮", tip: "竹字頭「⺮」（如：第、管）", svg: '<path d="M8 6 L5 14 M7 10 H13 M9 10 L11 14 M18 6 L15 14 M17 10 H24 M19 10 L21 14" fill="none" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round"/>' },
        { id: "H_pie", label: "丿", tip: "單獨一斜撇「丿」（如：的、我、生）", svg: '<path d="M19 5 Q15 15 7 23" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>' },
        { id: "H_chang", label: "厂", tip: "一撇配一豎撇「厂」（如：自、反）", svg: '<path d="M20 5 L8 9 V15 Q8 20 5 23" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' }
      ]},
      { cat: "筆畫類", key: "I", ch: "戈", hint: "單獨一點「丶」、廣字旁「广」或「厶」", shapes: [
        { id: "I_ge", label: "戈", tip: "完整「戈」字形（如：錢、幾、機、我）", svg: '<path d="M5 11 H22 M14 4 Q14 17 22 23 L24 19 M20 14 L10 23 M18 6 L21 9" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "I_dian", label: "丶", tip: "單獨一點「丶」（如：的、為、之）", svg: '<path d="M11 10 L17 17" fill="none" stroke="#1E293B" stroke-width="3.6" stroke-linecap="round"/>' },
        { id: "I_guang", label: "广", tip: "點橫加撇「广」（如：應、床、府）", svg: '<path d="M14 4 L16 8 M7 9 H23 M7 9 V16 Q7 21 4 24" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "I_si", label: "厶", tip: "撇折加一點「厶」（如：去、公、台）", svg: '<path d="M14 6 L7 19 H20 M17 14 L22 21" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' }
      ]},
      { cat: "筆畫類", key: "J", ch: "十", hint: "十字交叉「十」或寶蓋頭「宀」", shapes: [
        { id: "J_shi", label: "十", tip: "一橫一豎交叉「十」（如：車、古）", svg: '<path d="M5 14 H23 M14 5 V23" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>' },
        { id: "J_baogai", label: "宀", tip: "屋頂寶蓋頭「宀」（如：家、字、寫）", svg: '<path d="M14 4 L15 8 M6 10 L5 15 M6 10 H23 L20 15" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' }
      ]},
      { cat: "筆畫類", key: "K", ch: "大", hint: "大、橫撇「ナ」、狗爪邊少一撇、交叉「乂」或病字邊「疒」", shapes: [
        { id: "K_da", label: "大", tip: "橫撇捺「大」（如：天、太）", svg: '<path d="M5 11 H23 M14 5 V13 L6 23 M14 13 L23 23" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "K_na", label: "ナ", tip: "「大」字取橫、撇（無捺，如：有、布、在）", svg: '<path d="M5 11 H23 M15 4 Q13 15 6 23" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "K_quan", label: "狗爪少撇", tip: "狗爪邊「犭」少下面一撇（僅2筆，如：犯、狗）", svg: '<path d="M17 5 Q14 10 9 13.5 M11 6.5 Q15.5 10.5 15.5 16.5 Q15.5 21 14 23.5 L11.5 21.8" fill="none" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "K_yi", label: "乂", tip: "撇捺重疊交叉「乂」（如：史、文、義）", svg: '<path d="M19 6 Q14 16 6 22 M8 8 Q14 16 23 22" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "K_bing", label: "疒", tip: "病字邊「疒」（如：痛、疾）", svg: '<path d="M15 4 L16 7 M8 8 H23 M8 8 V17 Q8 22 5 24 M4 12 L7 14 M4 19 L8 16" fill="none" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round"/>' }
      ]},
      { cat: "筆畫類", key: "L", ch: "中", hint: "直直一豎「丨」、豎撇「丿」或衣字旁「衤」", shapes: [
        { id: "L_shu", label: "丨", tip: "直直一豎「丨」（如：中、史、上）", svg: '<path d="M14 4 V24" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>' },
        { id: "L_shupie", label: "丿(豎)", tip: "先直後撇「丿」（如：巾、川）", svg: '<path d="M16 4 V14 Q16 20 8 24" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>' },
        { id: "L_yu", label: "肀", tip: "三橫貫穿一豎「肀」（如：畫、書）", svg: '<path d="M7 8 H20 V17 M4 13 H24 M7 17 H20 M14 4 V24" fill="none" stroke="#1E293B" stroke-width="2.0" stroke-linecap="round"/>' },
        { id: "L_yi", label: "衤", tip: "衣字旁一點橫撇「衤」（如：被、補）", svg: '<path d="M13 4 L15 7 M7 10 H18 L7 19 M14 14 V24 M14 15 L20 18" fill="none" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round"/>' }
      ]},
      { cat: "筆畫類", key: "M", ch: "一", hint: "平平一橫「一」、廠字「厂」或「工」", shapes: [
        { id: "M_yi", label: "一", tip: "平平一橫「一」（如：一、可、下、天）", svg: '<path d="M4 14 H24" fill="none" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round"/>' },
        { id: "M_chang", label: "厂", tip: "一橫配左撇「厂」（如：原、壓）", svg: '<path d="M6 7 H23 M7 7 V16 Q7 21 4 24" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "M_shi", label: "𠂇", tip: "橫撇下面無封（如：石、面、百）", svg: '<path d="M5 8 H23 M12 8 Q11 16 6 22" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "M_gong", label: "工", tip: "上下兩橫中間一豎「工」（如：巧、空）", svg: '<path d="M6 7 H22 M14 7 V21 M5 21 H23" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' }
      ]},
      { cat: "筆畫類", key: "N", ch: "弓", hint: "各種轉彎、勾起來的筆畫（亅、乙、乛、𠃌）", shapes: [
        { id: "N_gou", label: "亅", tip: "一豎帶勾「亅」（如：子、了、小）", svg: '<path d="M15 4 V22 L10 19" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>' },
        { id: "N_yi", label: "乙", tip: "橫折彎鉤「乙」（如：吃、幾、九）", svg: '<path d="M6 7 H19 L9 18 Q9 22 18 22 L22 18" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "N_henggou", label: "乛", tip: "橫勾「乛」（如：寫、了、軍）", svg: '<path d="M6 10 H21 L17 17" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>' },
        { id: "N_zhe", label: "ク", tip: "撇配橫撇「ク」（如：免、多、名）", svg: '<path d="M13 4.5 L6.5 14.5 M11 9.5 H21.5 Q16.5 17 8 23.5" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "N_feng", label: "⺄", tip: "橫斜彎鉤「⺄」（如：風、沒、氣）", svg: '<path d="M6 8 H16 Q16 19 22 22 L24 18" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' }
      ]},
      { cat: "人身類", key: "O", ch: "人", hint: "單人旁「亻」、人字頭「𠆢」或撇捺「人」", shapes: [
        { id: "O_ren", label: "人", tip: "一撇一捺「人」（如：人、大、火）", svg: '<path d="M15 4 Q12 16 5 23 M13 12 L23 23" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "O_danren", label: "亻", tip: "左邊單人旁「亻」（如：他、你、們）", svg: '<path d="M16 5 L6 16 M12 11 V24" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>' },
        { id: "O_ru", label: "入", tip: "捺比撇高「入」（如：入、內）", svg: '<path d="M12 12 L5 23 M10 6 L23 23" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "O_renzi", label: "𠂉", tip: "臥人頭：一撇配一橫「𠂉」（如：年、知、每）", svg: '<path d="M12 5 L6 17 M10 11 H23" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "O_rentou", label: "𠆢", tip: "人字蓋頂「𠆢」（如：會、今、合）", svg: '<path d="M14 5 L4 18 M14 5 L24 18" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' }
      ]},
      { cat: "人身類", key: "P", ch: "心", hint: "心、豎心邊「忄」、左1右2點「⺗」、勹、匕、七、斜鉤貫橫", shapes: [
        { id: "P_xin", label: "心", tip: "三點加臥鉤「心」（如：心、思、感）", svg: '<path d="M6 13 L4 19 M10 12 Q10 21 18 21 L20 17 M14 8 L17 12 M22 11 L25 16" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' },
        { id: "P_shuxin", label: "忄", tip: "「心」字偏旁豎心邊「忄」（如：情、快、怕）", svg: '<path d="M9 11 L7 16 M14 4 V24 M18 11 L21 14" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "P_xindi", label: "⺗", tip: "左一點、右兩點配豎鉤（如：恭、慕、添）", svg: '<path d="M12 5 V22 L9 19 M6 13 L4 18 M17 12 L19 16 M22 11 L24 16" fill="none" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round"/>' },
        { id: "P_bao", label: "勹", tip: "撇配橫折鉤「勹」（如：句、的、包、忽）", svg: '<path d="M11 4 L6 13 M9 9 H21 L18 22 L15 19" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "P_bi", label: "匕", tip: "橫不貫穿豎彎「匕」（如：比、北、化、它）", svg: '<path d="M11 12 H21 M11 5 V18 Q11 22 20 22 L22 19" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "P_qi", label: "七", tip: "橫貫穿豎彎「七」（如：七、切、世）", svg: '<path d="M5 13 H22 M12 5 V18 Q12 22 20 22 L22 19" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "P_yi", label: "斜鉤貫橫", tip: "橫貫穿斜鉤（無點，如：代、武、民）", svg: '<path d="M6 12 H22 M13 4 Q14 16 22 23 L23 19" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' }
      ]},
      { cat: "人身類", key: "Q", ch: "手", hint: "左邊提手旁「扌」、雙橫「キ」、三橫斜撇或「牛」", shapes: [
        { id: "Q_tishou", label: "扌", tip: "左邊提手旁「扌」（如：把、拍、提）", svg: '<path d="M7 10 H21 M15 4 V23 L12 20 M6 18 L21 13" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "Q_sanheng", label: "キ", tip: "兩橫穿一豎「キ」（如：青、表、靜）", svg: '<path d="M7 10 H21 M5 17 H23 M14 5 V24" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' },
        { id: "Q_fu", label: "𠂇", tip: "兩橫穿斜撇「𠂇」（如：春、看、表）", svg: '<path d="M8 10 H21 M6 16 H22 M14 4 Q14 15 7 24" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' },
        { id: "Q_niu", label: "㐄", tip: "「年」字下半部「㐄」（如：年、舞、降）", svg: '<path d="M8 10 H21 M8 10 V17 M4 17 H24 M14 4 V25" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' }
      ]},
      { cat: "人身類", key: "R", ch: "口", hint: "小小一個方框「口」", shapes: [
        { id: "R_kou", label: "口", tip: "小方框「口」（如：只、和、說、可）", svg: '<rect x="6" y="7" width="16" height="14" fill="none" stroke="#1E293B" stroke-width="2.6"/>' }
      ]},
      { cat: "字形類", key: "S", ch: "尸", hint: "各種半包圍的拐角（匚、コ、フ、尸）", shapes: [
        { id: "S_shi", label: "尸", tip: "上框下長撇「尸」（如：局、屋、居）", svg: '<path d="M7 6 H21 V12 H7 M7 6 V16 Q7 21 4 24" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round"/>' },
        { id: "S_fang", label: "匚", tip: "右邊開口的框「匚」（如：區、醫）", svg: '<path d="M22 6 H7 V22 H22" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "S_kou_open", label: "コ", tip: "左邊開口的框「コ」（如：那、雪、尋）", svg: '<path d="M6 7 H21 V21 H6" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "S_dao", label: "フ", tip: "橫折或「刀」形（如：刀、書、司）", svg: '<path d="M7 7 H20 V22.5 L16 19.5" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "S_chang_top", label: "𠂇(長)", tip: "豎橫形（如：長、展上）", svg: '<path d="M8 6 V21 M8 6 H21 M8 12 H19 M8 17 H19" fill="none" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round"/>' }
      ]},
      { cat: "字形類", key: "T", ch: "廿", hint: "草字頭「艹」、兩豎配一橫「廿」或「並 / 廾」", shapes: [
        { id: "T_cao", label: "艹", tip: "草字頭「艹」（如：期、花、落、著）", svg: '<path d="M4 13 H24 M9 6 V19 M19 6 V19" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "T_ye", label: "业", tip: "中間兩豎兩點一橫「业」（如：業、對）", svg: '<path d="M10 5 V20 M18 5 V20 M5 12 H23 M4 20 H24" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' },
        { id: "T_sa", label: "卌", tip: "三豎或「共 / 虛」", svg: '<path d="M4 13 H24 M8 6 V21 M14 6 V21 M20 6 V21" fill="none" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round"/>' },
        { id: "T_bing", label: "䒑", tip: "兩點一橫「䒑」（如：前、並、差）", svg: '<path d="M9 7 L11 13 M19 7 L17 13 M4 17 H24" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "T_gong", label: "廾", tip: "一橫兩腳「廾」（如：開、升、典）", svg: '<path d="M4 12 H24 M10 6 V17 Q10 21 6 23 M18 6 V23" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' }
      ]},
      { cat: "字形類", key: "U", ch: "山", hint: "上面開口的盒子「凵」、豎彎鉤「乚」、「屮」或「山」", shapes: [
        { id: "U_shan", label: "山", tip: "山峰形「山」（如：山、仙、歲）", svg: '<path d="M14 5 V21 M6 10 V21 H22 V10" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "U_kan", label: "凵", tip: "上邊開口的框「凵」（如：出、凶、畫）", svg: '<path d="M6 7 V21 H22 V7" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "U_shuzhe", label: "乚(豎彎鉤)", tip: "圓角帶上鉤的豎彎鉤「乚」（如：亮、說、己、巴）", svg: '<path d="M7.5 6 V17 Q7.5 22 13 22 H19.5 Q22 22 23 16" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "U_che", label: "屮", tip: "小山配一豎撇「屮」（如：逆、塑、出）", svg: '<path d="M7 9 V16 H21 V9 M15 4 V16 Q15 21 11 24" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' }
      ]},
      { cat: "字形類", key: "V", ch: "女", hint: "女、撇折「ㄥ」、豎折「∟」、豎提「レ」、斜鉤「㇂」、衣底「𧘇」", shapes: [
        { id: "V_nv", label: "女", tip: "「女」字原形（如：好、她、姐）", svg: '<path d="M12 5 L8 16 L20 22 M19 10 Q16 19 6 23 M4 11 H24" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>' },
        { id: "V_zhe", label: "ㄥ", tip: "「女」字撇折（如：繑絲邊、經、紅、紀）", svg: '<path d="M16 6 L8 18 L19 16" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "V_shuzhe", label: "∟", tip: "逆時針轉45度成豎折（如：亡、區、切）", svg: '<path d="M8 6 V20 H21" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "V_shuti", label: "レ", tip: "逆時針轉45度成豎提（如：以、長、民、很）", svg: '<path d="M10 5 V22 L20 16" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "V_xiegou", label: "㇂", tip: "逆時針轉45度成斜鉤（如：鼠字有關字）", svg: '<path d="M10 5 Q11 17 19 22 L19 17" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "V_yi", label: "𧘇", tip: "豎提加右邊撇捺（如：衣、遠、裝、旅）", svg: '<path d="M8 6 V21 L14 17 M21 9 L14 15 M12 11 L23 22" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' }
      ]},
      { cat: "字形類", key: "W", ch: "田", hint: "田字格「田」、大大外框「囗」或延伸相交帶鉤外框", shapes: [
        { id: "W_tian", label: "田", tip: "田字格「田」（如：思、里、畫）", svg: '<rect x="5" y="6" width="18" height="16" fill="none" stroke="#1E293B" stroke-width="2.3"/><line x1="14" y1="6" x2="14" y2="22" stroke="#1E293B" stroke-width="2.0"/><line x1="5" y1="14" x2="23" y2="14" stroke="#1E293B" stroke-width="2.0"/>' },
        { id: "W_wei", label: "囗", tip: "「田」字外圍「囗」（內含其他筆畫，如：國、因、回）", svg: '<rect x="5" y="5" width="18" height="18" fill="none" stroke="#1E293B" stroke-width="2.5"/>' },
        { id: "W_mu", label: "毋框", tip: "橫折與豎折尾部延長相交並加鉤（如：母、每、海）", svg: '<path d="M10 6 L7 19 H22 M10 6 H19 L17 23 L14 20" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' }
      ]},
      { cat: "字形類", key: "Y", ch: "卜", hint: "卜、點變橫「⺊」、點橫「亠」、艇仔邊「辶」或上下兩點", shapes: [
        { id: "Y_bu", label: "卜", tip: "一豎一點「卜」（如：下、外）", svg: '<path d="M12 4 V24 M12 12 L21 17" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>' },
        { id: "Y_heng", label: "⺊", tip: "將「卜」字的點變成橫（如：上、占、止）", svg: '<path d="M11 4 V24 M11 13 H22" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>' },
        { id: "Y_tou", label: "亠", tip: "一點一橫「亠」（如：亮、說、方、於）", svg: '<path d="M14 8 L15 11 M6 14 H22" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>' },
        { id: "Y_chuo", label: "辶", tip: "艇仔邊／走之底「辶」（如：這、道、進、遠）", svg: '<path d="M8 5 L11 8 M5 12 H11 L8 17 L11 20 L6 22 M11 20 L23 22" fill="none" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' },
        { id: "Y_liangdian", label: "兩點", tip: "豎變點，上下斜排兩點（如：於、冬、寒）", svg: '<path d="M12 7 L17 12 M10 16 L15 21" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>' }
      ]}
    ];

window.CANGJIE_KEYS = (function() {
  const map = {};
  const list = [];
  for (const item of window.RADICAL_GROUPS) {
    const entry = {
      key: item.key,
      name: item.ch,
      group: item.cat,
      hint: item.hint || "",
      shapes: (item.shapes || []).map(sh => ({
        id: sh.id,
        label: sh.label || "",
        tip: sh.tip || "",
        svg: `<svg viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">${sh.svg}</svg>`
      }))
    };
    map[item.key] = entry;
    list.push(entry);
  }
  return { map, list };
})();

// 將英文速成碼（如 "DA"）1 對 1 轉換為 24 倉頡基本字根名稱（如 "木日"）
window.codeToRadicals = function(code) {
  if (!code) return "";
  return String(code).toUpperCase().split("").map(ch => {
    const entry = window.CANGJIE_KEYS.map[ch];
    return entry ? entry.name : ch;
  }).join("");
};
