// 雲端字庫載入器：優先讀取官方 GAS 微服務（SSOT），次選公開試算表 CSV，最後使用內建完整離線快取
window.FALLBACK_WEEKLY_BANKS = {"W2_HW1": {"week": 2, "hw": 1, "label": "第2周 功課1", "chars": "枝晶暗最深殼間榮赤景照然增沒受愛坡肚晴汪漂橫淨具消精鯊渡演湖雞滑骨柱漁", "codes": "DE,AA,AA,AE,ED,GE,AA,FD,GC,AF,AF,BF,GA,EE,BE,BE,GE,BG,AB,EG,EF,DC,ED,BC,EB,FB,EF,EE,EC,EB,BG,EB,BB,DG,EF"}, "W2_HW2": {"week": 2, "hw": 2, "label": "第2周 功課2", "chars": "池淡潑澡肖明祭林服煙橋曾鐘糕杜清量棉樣標爭錄森皮李棵棋柏板昌注米埋堆鼓", "codes": "ED,EF,EE,ED,FB,AB,BF,DD,BE,FG,DB,CA,CG,FF,DG,EB,AG,DB,DE,DF,BD,CE,DD,DE,DD,DD,DC,DA,DE,AA,EG,FD,GG,GG,GE"}, "W2_HW3": {"week": 2, "hw": 3, "label": "第2周 功課3", "chars": "蛋的更正弱利射梨予多卵卑天丟鬼几事陣箭廠郎等甜五琴序斬幹教乾宜兔都了究", "codes": "NI,HI,MK,MM,NM,HN,HI,HD,NN,NI,HI,HJ,MK,MI,HI,HN,JN,NJ,HN,IK,IL,HI,HM,MM,MN,IN,JL,JJ,JK,JN,JM,NI,JL,NN,JN"}, "W2_HW4": {"week": 2, "hw": 4, "label": "第2周 功課4", "chars": "夕空專硬鼻九左南雪我歷雲到玉平臭特舟街陰符得二工畫寬郵干風術第亞凡竿衝", "codes": "NI,JM,JI,MK,HL,KN,KM,JJ,MM,HI,MM,MI,MN,MI,MJ,HK,HI,HI,HN,NI,HI,HI,MM,MM,LM,JI,HL,MJ,HI,HN,HH,MM,HI,HJ,HN"}, "W3_HW1": {"week": 3, "hw": 1, "label": "第3周 功課1", "chars": "貝熱糧炎波潔杯常采朋昊昔巴象用冥冤炙只共弟並朮術材村五韋汝求叉反丕否肉", "codes": "BC,GF,FG,FF,EE,EF,DF,FB,BD,BB,AK,TA,AU,NO,BQ,BC,BI,BF,RC,TC,CH,TC,IC,HN,DH,DI,MM,DQ,EV,IE,EI,HE,MM,MR,OO"}, "W3_HW2": {"week": 3, "hw": 2, "label": "第3周 功課2", "chars": "鳥烈當嘗尖少戀絲壞壯壬淦周汨胴圣杰唱淌沖熒軍同示汙桑冉沿不鉛罕沁妥沐胚", "codes": "HF,MF,FW,FA,FK,FH,VP,VF,GV,VG,HG,EC,BR,EA,BR,EG,DF,RA,ER,EL,FF,BJ,BR,MF,ED,ED,GB,ER,MF,CR,BJ,EP,BV,ED,BM"}, "W3_HW3": {"week": 3, "hw": 3, "label": "第3周 功課3", "chars": "式行微川冷租戊拜牧強鬥所翻麥數斤神參物厭底生祖筷丈府車附穿窗較守划疾麵", "codes": "IM,HN,HK,LL,II,HM,IH,HJ,HK,NI,LN,HL,HM,JI,LK,HL,IL,IH,HH,MK,IM,HM,IM,HK,JK,II,JJ,NI,JH,JK,JK,JI,IN,KK,JL"}, "W3_HW4": {"week": 3, "hw": 4, "label": "第3周 功課4", "chars": "州蜜故飄犬猴需而央麼蜂秤轉初節陽士太歹片翅申珍形身史列瓦丁三垂武蚊致千", "codes": "IL,JI,JK,MI,IK,KK,ML,ML,LK,II,LJ,HJ,JI,LH,HL,NH,JM,KI,MI,LL,JM,LL,MH,MH,HH,LK,MN,MI,MN,MM,HM,MM,LK,MK,HJ"}, "W4_HW1": {"week": 4, "hw": 1, "label": "第4周 功課1", "chars": "免雨直兩具重面馬兌頁予瓦先臣舟辰其垂乘島互充與商為真車業矛色角丈夫井及氏之歹巨市", "codes": "NU,MY,JM,MO,BC,HG,ML,SF,CU,MC,NN,MI,HU,SL,HI,MV,TC,HM,HP,HU,MM,YU,HC,YR,IF,JC,JJ,TD,NH,NU,NG,JK,QO,TT,NE,HP,IO,MI,SS,YB"}, "W4_HW2": {"week": 4, "hw": 2, "label": "第4周 功課2", "chars": "萬丈力孝功劣勞井米半平乎缶也世七央者夜匆囪由甲申車曳洩軒更奄淹史吏事婁縷向生師永", "codes": "TB,JK,KS,JD,MS,FS,FS,TT,FD,FQ,MJ,HD,OU,PD,PT,JU,LK,JA,YK,PK,HK,LW,WL,LL,JJ,LP,EP,JJ,MK,KU,EU,LK,JK,JN,LV,VV,HR,HM,HB,IE"}, "W4_HW3": {"week": 4, "hw": 3, "label": "第4周 功課3", "chars": "羊牢扒丹扳展姘曲芒已屈茁甘苟泵屁迴徊幻乩忌窄帚巨刃長句穴豆恭皿逆以妄方週五幸宜皇", "codes": "TQ,JQ,QC,BY,QE,SV,VT,TW,TV,SU,SU,TU,TM,TR,ME,SP,YR,HR,VS,YU,SP,JS,SB,SS,SI,SV,PR,JC,MT,TP,BT,YU,VO,YV,YS,YR,MM,GJ,JM,HG"}, "W4_HW4": {"week": 4, "hw": 4, "label": "第4周 功課4", "chars": "刺夷姨痍卷再冉也世葉泄碟東來睞束柬鍊煉爽拳脊夾俠峽首冒隻員眉親看們現隊維覺附降郊", "codes": "DN,KN,VN,KN,FU,MB,GB,PD,PT,TD,ET,MD,DW,DO,BO,DL,DF,CF,FF,KK,FQ,FB,KO,OO,UO,TU,AU,OE,RC,AU,YU,HU,ON,MU,NO,VG,HU,NI,NQ,YL"}, "W5_HW1": {"week": 5, "hw": 1, "label": "第5周 功課1", "chars": "免雨直兩具重面馬兌頁予瓦先臣舟辰其垂乘島互充與商為真車業矛色角丈夫井及氏之歹巨市", "codes": "NU,MY,JM,MO,BC,HG,ML,SF,CU,MC,NN,MI,HU,SL,HI,MV,TC,HM,HP,HU,MM,YU,HC,YR,IF,JC,JJ,TD,NH,NU,NG,JK,QO,TT,NE,HP,IO,MI,SS,YB"}, "W5_HW2": {"week": 5, "hw": 2, "label": "第5周 功課2", "chars": "萬丈力孝功劣勞井米半平乎缶也世七央者夜匆囪由甲申車曳洩軒更奄淹史吏事婁縷向生師永", "codes": "TB,JK,KS,JD,MS,FS,FS,TT,FD,FQ,MJ,HD,OU,PD,PT,JU,LK,JA,YK,PK,HK,LW,WL,LL,JJ,LP,EP,JJ,MK,KU,EU,LK,JK,JN,LV,VV,HR,HM,HB,IE"}, "W5_HW3": {"week": 5, "hw": 3, "label": "第5周 功課3", "chars": "羊牢扒丹扳展姘曲芒已屈茁甘苟泵屁迴徊幻乩忌窄帚巨刃長句穴豆恭皿逆以妄方週五幸宜皇", "codes": "TQ,JQ,QC,BY,QE,SV,VT,TW,TV,SU,SU,TU,TM,TR,ME,SP,YR,HR,VS,YU,SP,JS,SB,SS,SI,SV,PR,JC,MT,TP,BT,YU,VO,YV,YS,YR,MM,GJ,JM,HG"}, "W5_HW4": {"week": 5, "hw": 4, "label": "第5周 功課4", "chars": "刺夷姨痍卷再冉也世葉泄碟東來睞束柬鍊煉爽拳脊夾俠峽首冒隻員眉親看們現隊維覺附降郊", "codes": "DN,KN,VN,KN,FU,MB,GB,PD,PT,TD,ET,MD,DW,DO,BO,DL,DF,CF,FF,KK,FQ,FB,KO,OO,UO,TU,AU,OE,RC,AU,YU,HU,ON,MU,NO,VG,HU,NI,NQ,YL"}, "W6_HW1": {"week": 6, "hw": 1, "label": "第6周 功課1", "chars": "刺夷姨痍卷再冉也世葉泄碟東來睞束柬鍊煉爽拳脊夾俠峽身寫兒姊鹿齊與插嫂慶稻興擠舊繩蠅來卷圈勝問都雄進視", "codes": "DN,KN,VN,KN,FU,MB,GB,PD,PT,TD,ET,MD,DW,DO,BO,DL,DF,CF,FF,KK,FQ,FB,KO,OO,UO,HH,JF,HU,VH,IP,YX,HC,QX,VE,IE,HX,HC,QX,TX,VU,LU,DO,FU,WU,BS,AR,JL,KG,YG,IU"}, "W6_HW2": {"week": 6, "hw": 2, "label": "第6周 功課2", "chars": "身慶龜鹿麓薦姊淵肅鏽繩蠅兼嫌賺舀臼兒舅倪與興叟嫂臾蕭簫霽齊擠劑慶嫌齋濟盥舊搜樁鼠稻諂插焰寫舂輿慶鹿齊", "codes": "HH,IE,NU,IP,DP,TF,VH,EL,LX,CX,VU,LU,TC,VC,BC,BX,HX,HU,HS,OU,HC,HC,HE,VE,HO,TX,HX,MX,YX,QX,YN,IE,VC,YF,EX,HT,TX,QE,DX,HV,HX,YX,QX,FX,JF,QX,HC,IE,IP,YX"}, "W6_HW3": {"week": 6, "hw": 3, "label": "第6周 功課3", "chars": "業事詔霸靈浙概勢甫功甥盈颺稿醇東柬勝魑裊髮雄嫌嫂輸賽轟蓮條翻到別候哪做假條游跳蝴樹列徵制鄉划批刻例迎", "codes": "TD,JN,YR,MB,MM,EL,DU,GS,IB,MS,HS,NT,HH,HB,MD,DW,DF,BS,HB,HV,SK,KG,VC,VE,JN,JC,JJ,TJ,OD,HM,MN,RN,OK,RL,OK,OE,OD,ED,RO,LB,DI,MN,HK,HN,VL,IN,QP,YN,ON,YL"}, "W6_HW4": {"week": 6, "hw": 4, "label": "第6周 功課4", "chars": "亡羊牢精彩萬力丈步吏民巧功沒目牙孝泳倫橋圖滴瓶喝夠齡痛需敵總為真車業舟鳥央雨卓允事妻重予具晴輸條翻地", "codes": "YV,TQ,JQ,FB,BH,TB,KS,JK,YH,JK,RP,MS,MS,EE,BU,MH,JD,EE,OB,DB,WW,EB,TN,RV,NR,YI,KB,ML,YK,VP,IF,JC,JJ,TD,HI,HF,LK,MY,YJ,IU,JN,JV,HG,NN,BC,AB,JN,OD,HM,GD"}, "W7_HW1": {"week": 7, "hw": 1, "label": "第7周 功課1", "chars": "合區東題車像較誰止機封破米去雖金喊素永假迷拍級確票麗才浪象命介飛同千足庭拿登免春鄉博氣哪她露許志花汽", "codes": "OR,SR,DW,AC,JJ,OO,JK,YG,YM,DI,GI,ME,FD,GI,RG,C,RR,QF,IE,OE,YD,QA,VE,MG,MF,MP,DH,EV,NO,OL,OL,NO,BR,HJ,RO,IG,OQ,NT,NU,QA,VL,JI,OD,RL,VD,MR,YJ,GP,TP,EN"}, "W7_HW2": {"week": 7, "hw": 2, "label": "第7周 功課2", "chars": "蒙持取境雨跑傳求尋受上道列朋貝證隨兵台富背敢蓋頓半將管認笑短第影近面沙吧規響次方水清竟住必甚亂就商嗎", "codes": "TO,QI,SE,GU,MY,RU,OI,IE,SI,BE,YM,YU,MN,BB,BC,YT,NB,OC,IR,JW,LB,MK,TT,PC,FQ,VI,HR,YP,HK,OT,HH,AH,YL,ML,EH,RU,QU,VA,IO,YS,E,EB,YU,OG,PH,TV,BU,YU,YR,RF"}, "W7_HW3": {"week": 7, "hw": 3, "label": "第7周 功課3", "chars": "堂寫章講爾後火適救忙很室都林字編未息蘇群初領重禁啊請耳解送桌原獨先百紀或望子判周呼項旁波害令各單圖曾", "codes": "FG,JF,YJ,YB,MK,HE,F,YB,IK,PV,HV,JG,JL,DD,JD,VB,JD,HP,TD,SQ,LH,OC,HG,DF,RR,YB,SJ,NQ,YK,YD,MF,KI,HU,MA,VU,IM,YG,ND,FN,BR,RD,MC,YS,EE,JR,OI,HR,RJ,WW,CA"}, "W7_HW4": {"week": 7, "hw": 4, "label": "第7周 功課4", "chars": "賣遠度識痛丈想強查貴換選幾男前諾教印忽見報銀指整些病例魯托北他空座使備默英小條頭莫某如會居府護傑位左", "codes": "GC,YV,IE,YA,KB,JK,DP,NI,DM,LC,QK,YC,VI,WS,TN,YR,JK,HL,PP,BU,GE,CV,QA,DM,YM,KB,ON,NA,QP,LP,OD,JM,IG,OK,OB,WK,TK,NC,OD,MC,TK,TD,VR,OA,SR,II,YE,OD,OT,KM"}, "W8_HW1": {"week": 8, "hw": 1, "label": "第8周 功課1", "chars": "隊葉搖夏該族然把飯總禮行深年就拉吃令案剛絲餘筆溫曾淚穿麼派止片位否州精不和印急每舞熟論早貝鮮當人程星", "codes": "NO,TD,QU,ME,YO,YK,BF,QU,OE,VP,IT,HN,ED,OQ,YU,QT,RN,OI,JD,BN,VF,OD,HQ,ET,CA,EK,JH,II,EV,YM,LL,OT,MR,IL,FB,MF,HR,HL,NP,OI,OQ,YF,YB,AJ,BC,NQ,FW,O,HG,AM"}, "W8_HW2": {"week": 8, "hw": 2, "label": "第8周 功課2", "chars": "言弄光問鄉窗最東外鞋面存理錢等投敢兒屋臨系店值加怕點館記伊花七熱示委歐阿範洲況左業從野奧習康圍完句草", "codes": "YR,MT,FU,AR,VL,JK,AE,DW,NY,TG,ML,KD,MG,CI,HI,QE,MK,HU,SG,SR,HF,IR,OM,KR,PA,WR,OR,YU,OK,TP,JU,GF,MF,HV,SO,NR,HU,EL,EU,KM,TD,HO,WN,HK,SA,IE,WQ,JU,PR,TJ"}, "W8_HW3": {"week": 8, "hw": 3, "label": "第8周 功課3", "chars": "沒京少新聽願竟付授斷喜千警才票致內拍雷像達區凡專話推信陽刻超群象越妻征屬察消南英路普帶庭短孤藏供主朋", "codes": "EE,YF,FH,YL,SP,MC,YU,OI,QE,VL,GR,HJ,TR,DH,MF,MK,OB,QA,MW,OO,YQ,SR,HI,JI,YR,QG,OR,NH,YN,GR,SQ,NO,GV,JV,HM,SI,JF,EB,JJ,TK,RR,TA,KB,IG,OT,NO,TS,OC,YG,BB"}, "W8_HW4": {"week": 8, "hw": 4, "label": "第8周 功課4", "chars": "意備編離還打魯看義並奇念參衛接卡宮立吸決興著音丈線勞長練領隨例計伴既端故如西指惡仍根雖鐵啊司擁瑪門利", "codes": "YP,OB,VB,YG,YV,QN,NA,HU,TI,TC,KR,OP,IH,HN,QV,YY,JR,YT,RE,EK,HC,TA,YA,JK,VE,FS,SV,VF,OC,NB,ON,YJ,OQ,AU,YB,JK,VR,MW,QA,MP,OS,DV,RG,CG,RR,SR,QG,MF,AN,HN"}, "W10_HW1": {"week": 10, "hw": 1, "label": "第10周 功課1", "chars": "生地森室喝哭窗任另體滿集半座害小淚導認起假接鞋線論像忍旁幹奇高拍列句幾懷持維傳羅得漢理排如況各已雲每", "codes": "HM,GD,DD,JG,RV,RK,JK,OG,RS,BT,EB,OD,FQ,IG,JR,NC,EK,YI,YP,GU,OE,QV,TG,VE,YB,OO,SP,YS,JJ,KR,YR,QA,MN,PR,VI,PV,QI,VG,OI,WG,HI,EO,MG,QY,VR,EU,HR,SU,MI,OI"}, "W10_HW2": {"week": 10, "hw": 2, "label": "第10周 功課2", "chars": "責海雨帝默春加跡德要業承銀資諾放步右普派跑流莫娜歲黃留亮判鄉拉院走六神媽彩找盛喊火玩稱場趕坐圖原可沙", "codes": "QC,EY,MY,YB,WK,QA,KR,RC,HP,MV,TD,NO,CV,IC,YR,YK,YH,KR,TA,EV,RU,EU,TK,VL,YH,TC,HW,YU,FN,VL,QT,NU,GO,YC,IL,VF,BH,QI,IT,RR,F,MU,HB,GH,GJ,OG,WW,MF,MR,EH"}, "W10_HW3": {"week": 10, "hw": 3, "label": "第10周 功課3", "chars": "預繼報夫際談求夢今見藝四保負張參數速伊易翻濟中親士失然課取聯宣征到意藥付園醫九何拿話沒回擁答袋勢樹力", "codes": "NC,VI,GE,QO,NF,YF,IE,TN,ON,BU,TI,WC,OD,NC,NV,IH,LK,YL,OK,AH,HM,EX,L,YU,JM,HO,BF,YD,SE,ST,JM,HM,MN,YP,TD,OI,WV,SW,KN,OR,OQ,YR,EE,WR,QG,HR,OV,GS,DI,KS"}, "W10_HW4": {"week": 10, "hw": 4, "label": "第10周 功課4", "chars": "造遇端希疑聲久感背本板行多桌長忘八授隊才頓模古動難基救型慢間免擔投家緊望完險剛設表面靈民算故布傑水鐘", "codes": "YR,YB,YB,KB,PO,GJ,NO,IP,LB,DM,DE,HN,NI,YD,SV,YP,HO,QE,NO,DH,PC,DK,JR,HS,TG,TG,IK,MG,PE,AA,NU,QR,QE,JO,SF,YG,JU,NO,BN,YE,QV,ML,MM,RP,HT,JK,KB,OD,E,CG"}, "W11_HW1": {"week": 11, "hw": 1, "label": "第11周 功課1", "chars": "的一是了我不人在他有這個上們來到時大地為子中你說生國年著就那和要她出也得里後自以會家可下而過天去能對", "codes": "HI,M,AO,NN,HI,MF,O,KG,OD,KB,YR,OR,YM,ON,DO,MN,AI,K,GD,IF,ND,L,OF,YU,HM,WM,OQ,TA,YU,SL,HR,MV,VD,UU,PD,HI,WG,HE,HU,VO,OA,JO,MR,MY,ML,YR,MK,GI,IP,TI"}, "W11_HW2": {"week": 11, "hw": 2, "label": "第11周 功課2", "chars": "小多然於心學麼之都好看起發當沒成只如事把還用第樣道想作種開美總從無情己面最女但現前些所同日手又行意動", "codes": "NC,NI,BF,YY,P,HD,II,IO,JL,VD,HU,GU,NE,FW,EE,IS,RC,VR,JN,QU,YV,BQ,HH,DE,YU,DP,OS,HG,AT,TK,VP,HO,OF,PB,SU,ML,AE,V,OM,MU,TN,YM,HL,BR,A,Q,NK,HN,YP,HS"}, "W11_HW3": {"week": 11, "hw": 3, "label": "第11周 功課3", "chars": "方期它頭經長兒回位分愛老因很給名法間斯知世什兩次使身者被高已親其進此話常與活正感的一是了我不人在他有", "codes": "YS,TB,JP,MC,VM,SV,HU,WR,OT,CH,BE,JP,WK,HV,VR,NR,EI,AA,TL,OR,PT,OJ,MO,IO,OK,HH,JA,LE,YR,SU,YU,TC,YG,YP,YR,FB,HC,ER,MM,IP,HI,M,AO,NN,HI,MF,O,KG,OD,KB"}, "W11_HW4": {"week": 11, "hw": 4, "label": "第11周 功課4", "chars": "這個上們來到時大地為子中你說生國年著就那和要她出也得里後自以會家可下而過天去能對小多然於心學麼之都好", "codes": "YR,OR,YM,ON,DO,MN,AI,K,GD,IF,ND,L,OF,YU,HM,WM,OQ,TA,YU,SL,HR,MV,VD,UU,PD,HI,WG,HE,HU,VO,OA,JO,MR,MY,ML,YR,MK,GI,IP,TI,NC,NI,BF,YY,P,HD,II,IO,JL,VD"}, "W12_HW1": {"week": 12, "hw": 1, "label": "第12周 功課1", "chars": "伯破且思浪遠分候宮魚字助迷台香退夢日房象士段賣承民封客著劇判布密集花部讓七犯裝止老酒時露樹具圍木音較", "codes": "OA,ME,BM,WP,EV,YV,CH,OK,JR,NF,JD,BS,YD,IR,HA,YV,TN,A,HS,NO,JM,HE,GC,NO,RP,GI,JR,TA,YN,FN,KB,JU,OD,TP,YL,YV,JU,KU,VV,YM,JP,EW,AI,MR,DI,BC,WQ,D,YA,JK"}, "W12_HW2": {"week": 12, "hw": 2, "label": "第12周 功課2", "chars": "因比石記早句吧素眾搖紅紀法白雜近都免波此結問釋事睡究提前整餐雨亞骨貴被夜麗受堅管擔脫臨投證以育案調也", "codes": "WK,PP,MR,YU,AJ,PR,RU,QF,WO,QU,VM,VU,EI,HA,YG,YL,JL,NU,EE,YP,VR,AR,HJ,JN,BM,JN,QO,TN,DM,YV,MY,MM,BB,LC,LE,YK,MP,BE,SG,HR,QR,BU,SR,QE,YT,VO,YB,JD,YR,PD"}, "W12_HW3": {"week": 12, "hw": 3, "label": "第12周 功課3", "chars": "史幾雲冷亮床今息查算游持加軍陽保落足典顧之制吉揮河府哪院福激治禍姐即洲是委公副嚴達功商斯批休勝希差些", "codes": "LK,VI,MI,II,YU,ID,ON,HP,DM,HT,ED,QI,KR,BJ,NH,OD,TR,RO,TC,HC,IO,HN,GR,QJ,ER,II,RL,NU,IW,EK,ER,IR,VM,AL,EL,AO,HV,CI,MN,RK,YQ,MS,YR,TL,QP,OD,BS,KB,TM,YM"}, "W12_HW4": {"week": 12, "hw": 4, "label": "第12周 功課4", "chars": "並武護須組旅洗翻醫果言您島化名怎求朋忽活烈錢窗得洋在全為將仍機愛爸塞解聖你鐵至庭夥真生西賽熟再清少動", "codes": "TC,MM,YE,HC,VM,YV,EU,HM,SW,WD,YR,OP,HU,OP,NR,HP,IE,BB,PP,ER,MF,CI,JK,HI,EQ,KG,OG,IF,VI,OS,DI,BE,CU,JG,NQ,SG,OF,CG,MG,IG,WN,JC,HM,MW,JC,YF,MB,EB,FH,HS"}, "W13_HW1": {"week": 13, "hw": 1, "label": "第13周 功課1", "chars": "推架裡忍假京產氣別畢授印亞翻康尋最研默千師難腦致在狗公出表書夥擁退性習色繼酒牛具劇客呼凡體忙仍清練急", "codes": "QG,KD,LG,SP,OE,YF,YM,OD,RN,WJ,QE,HL,MM,HM,IE,SI,AE,MT,WK,HJ,HB,TG,BW,MK,KG,KR,CI,UU,QV,LA,WN,QG,YV,PM,SA,NU,VI,EW,HQ,BC,YN,JR,RD,HI,BT,PV,OS,EB,VF,NP"}, "W13_HW2": {"week": 13, "hw": 2, "label": "第13周 功課2", "chars": "例畫汽肉迷功注秘成溫親短骨商靜選要她讀回頓犯走有怕喜活套票近直丈續洲等希春提根樣托懷納索響雨收相敢加", "codes": "ON,LM,EN,OO,YD,MS,EG,HH,IS,ET,YU,OT,BB,YR,QD,YC,MV,VD,YC,WR,PC,KU,GO,KB,PA,GR,ER,KI,MF,YL,JM,JK,VC,EL,HI,KB,QA,QO,DV,DE,QP,PV,VB,JF,VA,MY,VK,DU,MK,KR"}, "W13_HW3": {"week": 13, "hw": 3, "label": "第13周 功課3", "chars": "每編應設廣感惡照散准瑪組魯於隊彈跑警才務吃命很麗增桌育小願由項片多意脫牌術人塞席示奧即錯機雄克解禮度", "codes": "OI,VB,IP,YE,IC,IP,MP,AF,TK,IG,MF,VM,NA,YY,NO,NJ,RU,TR,DH,NS,RN,OL,HV,MP,GA,YD,YB,NC,MC,LW,MC,LL,NI,YP,BU,LJ,HN,O,JG,IB,MF,HK,AL,CA,DI,KG,JU,NQ,IT,IE"}, "W13_HW4": {"week": 13, "hw": 4, "label": "第13周 功課4", "chars": "案所從醒資塊舊留將啊管科濟形宮路拍搖斯察做之升紀議點戲交結左況葉勞考系名亡飯較姐可文了獎教簡使另身分", "codes": "JD,HL,HO,MM,IC,GI,TX,HW,VI,RR,HR,HJ,EX,MH,JR,RR,QA,QU,TL,JF,OK,IO,HT,VU,YI,WR,YI,YK,VR,KM,EU,TD,FS,JS,HF,NR,YV,OE,JK,VM,MR,YK,NN,VK,JK,HA,OK,RS,HH,CH"}, "W14_HW1": {"week": 14, "hw": 1, "label": "第14周 功課1", "chars": "蝴此首響晴眼插免麓淵求琳候淮師概輿敏地榭富你邈未瀛現批爽強教博築服打伴親見隊邸銀項嫌叟圖快牆陋想閥漸", "codes": "LB,YP,TU,VA,AB,BV,QX,NU,DP,EL,IE,MD,OK,EG,HB,DU,HC,OK,GD,DI,JW,OF,YU,JD,EK,MU,QP,KK,NI,JK,JI,HD,BE,QN,OQ,YU,BU,NO,HL,CV,MC,VC,HE,WW,PK,VW,NV,DP,AI,EL"}, "W14_HW2": {"week": 14, "hw": 2, "label": "第14周 功課2", "chars": "鵬敵蕭渴指震取息較邢空油兵法攤杯粵犒輪排千祖庭浪氣酒腦貝煉目蓮颺瀕看洗聰齡跳倪千碟員浪跑半夥列鄉病相", "codes": "BF,YK,TX,EV,QA,MV,SE,HP,JK,ML,JM,EW,OC,EI,QG,DF,HS,HB,JB,QY,HJ,IM,IG,EV,OD,EW,BW,BC,FF,BU,TJ,HH,EC,HU,EU,SP,YI,RO,OU,HJ,MD,RC,EV,RU,FQ,WN,MN,VL,KB,DU"}, "W14_HW3": {"week": 14, "hw": 3, "label": "第14周 功課3", "chars": "做葉栩總靈北北颱報票登假護到虛他瀏追鄉志映翱懈萬東條冒清衝翻痍陽樁攜處電注池順堂嬴枝降摘御批游頓制自", "codes": "OK,TD,DM,VP,MM,LP,LP,HR,GE,MF,NT,OE,YE,MN,YM,OD,EN,YR,VL,GP,AK,HM,PQ,TB,DW,OD,AU,EB,HN,HM,KN,NH,DX,QB,YN,MU,EG,ED,LC,FG,YK,DE,NQ,QB,HL,QP,ED,PC,HN,HU"}, "W14_HW4": {"week": 14, "hw": 4, "label": "第14周 功課4", "chars": "游忙假刺火校材輸奧規刻識夠解早來柬姐炒丈些臾昨重郊郊魑破去作管或龜濟瓶雄禽們渺適持鄉再桶晰印腿判划鬧", "codes": "ED,PV,OE,DN,F,DK,DH,JN,HK,QU,YN,YA,NR,NQ,AJ,DO,DF,VM,FH,JK,YM,HO,AS,HG,YL,YL,HB,ME,GI,OS,HR,IM,NU,EX,TN,KG,OB,ON,EH,YB,QI,VL,MB,DB,AL,HL,BV,FN,IN,LB"}, "W15_HW1": {"week": 15, "hw": 1, "label": "第15周 功課1", "chars": "劇飛戀書亡犯警按開再油另圖輕元範腳賣訴職助僅繼禮利奇除使睛列量燈毛升集順修雨現明野棋項聖叫居變娜地紙", "codes": "YN,NO,VP,LA,YV,KU,TR,QV,AT,MB,EW,RS,WW,JM,MU,HU,BL,GC,YY,SA,BS,OM,VI,IT,HN,KR,ND,OK,BB,MN,AG,FT,HU,HT,OD,LC,OH,MY,MU,AB,WN,DC,MC,SG,RL,SR,VK,VL,GD,VP"}, "W15_HW2": {"week": 15, "hw": 2, "label": "第15周 功課2", "chars": "絲不海傑醒力用旅廣預若藥退圖程盛買秘深卡背流雖環宣參琴些拿擁普供超見彩圍巴青彈腿才以洛介技悲型取朋車", "codes": "VF,MF,EY,OD,MM,KS,BQ,YV,IC,NC,TR,TD,YV,WW,HG,IT,WC,HH,ED,YY,LB,EU,RG,MV,JM,IH,MN,YM,OQ,QG,TA,OC,GR,BU,BH,WQ,AU,QB,NJ,BV,DH,VO,ER,OL,QE,LP,MG,SE,BB,JJ"}, "W15_HW3": {"week": 15, "hw": 3, "label": "第15周 功課3", "chars": "弟推珍軍死好靠精卻熱話穿忘慢伯京常親恩則雜乎實士消求之宮睡多拉量月支情誤記坐周主破康產禮時象布睛注相", "codes": "CH,QG,MH,BJ,MP,VD,HY,FB,CL,GF,YR,JH,YP,PE,OA,YF,FB,YU,WP,BN,YG,HD,JC,JM,EB,IE,IO,JR,BM,NI,QT,AG,B,JE,PB,YK,YU,OG,BR,YG,ME,IE,YM,IT,AI,NO,KB,BB,EG,DU"}, "W15_HW4": {"week": 15, "hw": 4, "label": "第15周 功課4", "chars": "另忙鐵險端夠板石星還博李介承香是遍洗保發向晚繼門漢知酒卻靈院聖退隊會畫音賣單氣包驗萬戰致高存時必樹由告條頂游做語毫春餐光", "codes": "RS,PV,CG,NO,YB,NR,DE,MR,AM,YV,JI,DD,OL,NO,HA,AO,YB,EU,OD,NE,HR,AU,VI,AN,EO,OR,EW,CL,MM,NU,SG,YV,NO,OA,LM,YA,GC,RJ,OD,PU,SO,TB,RI,MK,YR,KD,AI,PH,DI,LW,HR,OD,MC,ED,OK,YR,YU,QA,YV,FU"}, "W16_HW1": {"week": 16, "hw": 1, "label": "第16周 功課1", "chars": "寫進熱諾生哭汽急錄鳥盛佛掉冷呢喜首腦鞋送處吃對淚草重正降誰我續既笑放斷米起公端離聽皇大預達吉推讀到康", "codes": "JF,YG,GF,YR,HM,RK,EN,NP,CE,HF,IT,ON,QJ,II,RP,GR,TU,BW,TG,YK,YN,RN,TI,EK,TJ,HG,MM,NQ,YG,HI,VC,AU,HK,YK,VL,FD,GU,CI,YB,YG,SP,HG,K,NC,YQ,GR,QG,YC,MN,IE"}, "W16_HW2": {"week": 16, "hw": 2, "label": "第16周 功課2", "chars": "曲樹急語塞狀忘滿塊另格了卡游錯健令銀視餐妹病流之除直性酒少景條莫任治家呼等舊日煙投個城長久完遍局雙秘", "codes": "TW,DI,NP,YR,JG,VK,YP,EB,GI,RS,DR,NN,YY,ED,CA,OQ,OI,CV,IU,YV,VD,KB,EU,IO,ND,JM,PM,EW,FH,AF,OD,TK,OG,ER,JO,RD,HI,TX,A,FG,QE,OR,GS,SV,NO,JU,YB,SR,OE,HH"}, "W16_HW3": {"week": 16, "hw": 3, "label": "第16周 功課3", "chars": "架警他胡夏供油蓋堅蘭孤求狀球班島留餐頓接禮加毫怕必題最就找起主它點背房蒙際世河體趕僅這亡功驗天方春菜", "codes": "KD,TR,OD,JB,ME,OC,EW,TT,SG,TW,NO,IE,VK,ME,MG,HU,HW,YV,PC,QV,IT,KR,YU,PA,PH,AC,AE,YU,QI,GU,YG,JP,WR,LB,HS,TO,NF,PT,ER,BT,GJ,OM,YR,YV,MS,SO,MK,YS,QA,TD"}, "W16_HW4": {"week": 16, "hw": 4, "label": "第16周 功課4", "chars": "夠往足呢聯鐵獨成皇打許呀片勞麼著變或莫適腳區濟族放資是票球臉法又穿議密星傳方佛靜吸寶任易堂康吉釋系樹高婚青午雙他舞得繼深", "codes": "NR,HG,RO,RP,ST,CG,KI,IS,HG,QN,YJ,RH,LL,FS,II,TA,VK,IM,TK,YB,BL,SR,EX,YK,YK,IC,AO,MF,ME,BO,EI,NK,JH,YI,JU,AM,OI,YS,ON,QD,RE,JC,OG,AH,FG,IE,GR,HJ,HF,DI,YR,VA,QB,OJ,OE,OD,OQ,HI,VI,ED"}, "W18_HW1": {"week": 18, "hw": 1, "label": "第18周 功課1", "chars": "證解妙波全演婚登爭型我周約身機水星小功那刻寫這彈根石通永到右便類長諾察觀高營聖主喝順誤能隨揮按候驗此", "codes": "YT,NQ,VH,EE,OG,EC,VA,NT,BD,MG,HI,BR,VI,HH,DI,E,AM,NC,MS,SL,YN,JF,YR,NJ,DV,MR,YB,IE,MN,KR,OK,FC,SV,YR,JF,TU,YR,FR,SG,YG,RV,LC,YK,IP,NB,QJ,QV,OK,SO,YP"}, "W18_HW2": {"week": 18, "hw": 2, "label": "第18周 功課2", "chars": "參緊只修石魚使界黨達頂對今票肯經習勢突征禮爭揮氣物知春靜尼娜哥變詩曆數封批字跟婦親登黃窗長分升越著玩", "codes": "IH,SF,RC,OH,MR,NF,OK,WL,FF,YQ,MC,TI,ON,MF,YB,VM,SA,GS,JK,HM,IT,BD,QJ,OD,HH,OR,QA,QD,SP,VL,MR,VK,YI,MA,LK,GI,QP,JD,RV,VB,YU,NT,TC,JK,SV,CH,HT,GV,TA,MU"}, "W18_HW3": {"week": 18, "hw": 3, "label": "第18周 功課3", "chars": "衛生局正採購治療新冠病毒口服藥梁亦好稱目前全球主要有默沙東藥廠和輝瑞藥廠兩款新冠病毒口服藥當局均已採", "codes": "HN,HM,SR,MM,QD,BB,ER,KF,YL,BI,KB,QJ,R,BE,TD,ED,YC,VD,HB,BU,TN,OG,ME,YG,MV,KB,WK,EH,DW,TD,IK,HR,FJ,MB,TD,IK,MO,GO,YL,BI,KB,QJ,R,BE,TD,FW,SR,GM,SU,QD"}, "W18_HW4": {"week": 18, "hw": 4, "label": "第18周 功課4", "chars": "購首批到貨的為默沙東新冠口服藥預計今年初抵澳口服藥主要適用於沒有接種疫苗同時具有危險因素譬如肥胖高齡糖尿病心臟疾病等的輕", "codes": "BB,TU,QP,MN,OC,HI,IF,WK,EH,DW,YL,BI,R,BE,TD,NC,YJ,ON,OQ,LH,QM,EK,R,BE,TD,YG,MV,YB,BQ,YY,EE,KB,QV,HG,KE,TW,BR,AI,BC,KB,NU,NO,WK,QF,SR,VR,BU,BQ,YR,YI,FR,SE,KB,P,BS,KK,KB,HI,HI,JM"}};

window.WordBankManager = (function() {
  let banks = JSON.parse(JSON.stringify(window.FALLBACK_WEEKLY_BANKS));
  let sourceStatus = "離線備援字庫";

  function parseCsvRows(text) {
    const rows = [];
    let row = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (inQuotes) {
        if (c === '"' && text[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (c === '"') {
          inQuotes = false;
        } else {
          cur += c;
        }
      } else {
        if (c === '"') {
          inQuotes = true;
        } else if (c === ',') {
          row.push(cur);
          cur = "";
        } else if (c === '\r') {
          // skip
        } else if (c === '\n') {
          row.push(cur);
          rows.push(row);
          row = [];
          cur = "";
        } else {
          cur += c;
        }
      }
    }
    if (cur.length > 0 || row.length > 0) {
      row.push(cur);
      rows.push(row);
    }
    return rows;
  }

  async function syncCloud() {
    const cfg = window.TUG_CONFIG || {};
    // 1. 優先讀取官方 GAS 字庫微服務
    if (cfg.WORD_BANK_URL) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        const res = await fetch(cfg.WORD_BANK_URL, { signal: controller.signal });
        clearTimeout(timer);
        if (res.ok) {
          const payload = await res.json();
          const wb = payload && payload.weeklyBanks;
          if (wb && typeof wb === "object") {
            let count = 0;
            for (const [rawKey, b] of Object.entries(wb)) {
              const km = rawKey.match(/w(\d+)_hw(\d+)/i);
              if (!km || !b || !Array.isArray(b.words) || b.words.length === 0) continue;
              const wk = parseInt(km[1], 10);
              const hw = parseInt(km[2], 10);
              const chars = b.words.map(w => (w.char || "").trim()).join("");
              const codes = b.words.map(w => {
                const q = w.quickCode || (Array.isArray(w.codes) ? w.codes.join("") : "") || "";
                return String(q).trim().toUpperCase();
              }).join(",");
              if (!chars || !codes) continue;
              const key = `W${wk}_HW${hw}`;
              banks[key] = { week: wk, hw: hw, label: `第${wk}周 功課${hw}`, chars, codes };
              count++;
            }
            if (count > 0) {
              sourceStatus = `已同步雲端 GAS（${count} 份功課）`;
              return { ok: true, source: sourceStatus };
            }
          }
        }
      } catch (err) {
        console.warn("GAS 字庫微服務讀取失敗，嘗試公開 CSV 備援:", err);
      }
    }

    // 2. 次選：Google Sheets gviz CSV
    if (cfg.WORD_BANK_SHEET_ID) {
      try {
        const url = `https://docs.google.com/spreadsheets/d/${cfg.WORD_BANK_SHEET_ID}/gviz/tq?tqx=out:csv`;
        const res = await fetch(url);
        if (res.ok) {
          const csvText = await res.text();
          const rows = parseCsvRows(csvText);
          let count = 0;
          for (let i = 1; i < rows.length; i++) {
            const r = rows[i];
            if (!r || r.length < 7) continue;
            const wkM = (r[0] || "").trim().match(/第(\d+)[周週]/);
            const hwM = (r[1] || "").trim().match(/功課(\d+)/);
            const chars = (r[2] || "").replace(/\s+/g, "");
            const codes = (r[6] || "").trim();
            if (!wkM || !hwM || !chars || !codes) continue;
            const wk = parseInt(wkM[1], 10);
            const hw = parseInt(hwM[1], 10);
            const key = `W${wk}_HW${hw}`;
            banks[key] = { week: wk, hw: hw, label: `第${wk}周 功課${hw}`, chars, codes: codes.toUpperCase() };
            count++;
          }
          if (count > 0) {
            sourceStatus = `已同步試算表 CSV（${count} 份功課）`;
            return { ok: true, source: sourceStatus };
          }
        }
      } catch (err) {
        console.warn("CSV 備援讀取失敗，維持離線內建字庫:", err);
      }
    }

    sourceStatus = `內建離線字庫（${Object.keys(banks).length} 份功課）`;
    return { ok: false, source: sourceStatus };
  }

  function getSortedOptions() {
    const options = [
      { value: "AUX_ALL", label: "【字根輔助字型】全部 24 字根（96 輔助字型）", type: "aux" },
      { value: "AUX_哲理類", label: "【字根輔助字型】哲理類（日月金木水火土）", type: "aux", group: "哲理類" },
      { value: "AUX_筆畫類", label: "【字根輔助字型】筆畫類（竹戈十大中一弓）", type: "aux", group: "筆畫類" },
      { value: "AUX_人身類", label: "【字根輔助字型】人身類（人心手口）", type: "aux", group: "人體類" },
      { value: "AUX_字形類", label: "【字根輔助字型】字形類（尸廿山女田卜）", type: "aux", group: "字形類" }
    ];

    const byWeek = {};
    for (const [k, b] of Object.entries(banks)) {
      if (!byWeek[b.week]) byWeek[b.week] = [];
      byWeek[b.week].push({ key: k, ...b });
    }
    const weekNums = Object.keys(byWeek).map(Number).sort((a, b) => b - a);
    for (const wk of weekNums) {
      const list = byWeek[wk].sort((a, b) => a.hw - b.hw);
      options.push({ value: `WEEK_ALL_${wk}`, label: `第${wk}周 全部功課合併（綜合挑戰）`, type: "week_all", week: wk });
      for (const item of list) {
        options.push({ value: item.key, label: `　└ 第${item.week}周 功課${item.hw}（${item.chars.length}字）`, type: "hw" });
      }
    }
    return options;
  }

  function getQuestionPool(modeValue) {
    if (modeValue && modeValue.startsWith("AUX_")) {
      const targetGroup = modeValue === "AUX_ALL" ? null : modeValue.replace("AUX_", "");
      const pool = [];
      for (const item of window.CANGJIE_KEYS.list) {
        if (targetGroup && item.group !== targetGroup && !item.group.includes(targetGroup.slice(0, 1))) continue;
        for (const sh of (item.shapes || [])) {
          pool.push({
            kind: "aux",
            promptSvg: sh.svg,
            shapeId: sh.id,
            answerCode: item.key,
            answerRadicals: item.name,
            group: item.group,
            displayLabel: `${sh.label || "輔助字型"}（${item.group}）`
          });
        }
      }
      return pool;
    }

    if (modeValue && modeValue.startsWith("WEEK_ALL_")) {
      const wk = parseInt(modeValue.replace("WEEK_ALL_", ""), 10);
      const pool = [];
      const seen = new Set();
      for (const b of Object.values(banks)) {
        if (b.week !== wk) continue;
        const codeArr = b.codes.split(",").map(s => s.trim().toUpperCase());
        for (let i = 0; i < b.chars.length; i++) {
          const ch = b.chars[i];
          const cd = codeArr[i];
          if (!ch || !cd || seen.has(ch)) continue;
          seen.add(ch);
          pool.push({
            kind: "char",
            char: ch,
            answerCode: cd,
            answerRadicals: window.codeToRadicals(cd),
            displayLabel: ch
          });
        }
      }
      return pool;
    }

    const b = banks[modeValue] || Object.values(banks)[0];
    if (!b) return [];
    const codeArr = b.codes.split(",").map(s => s.trim().toUpperCase());
    const pool = [];
    for (let i = 0; i < b.chars.length; i++) {
      const ch = b.chars[i];
      const cd = codeArr[i];
      if (!ch || !cd) continue;
      pool.push({
        kind: "char",
        char: ch,
        answerCode: cd,
        answerRadicals: window.codeToRadicals(cd),
        displayLabel: ch
      });
    }
    return pool;
  }

  function getStatus() {
    return sourceStatus;
  }

  return { syncCloud, getSortedOptions, getQuestionPool, getStatus };
})();
