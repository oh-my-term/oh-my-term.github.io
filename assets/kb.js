(function(){const I={layouts:{qwerty:{label:"kb_layout_qwerty",rows:["qwertyuiop",{keys:"asdfghjkl",indent:!0},{keys:"zxcvbnm",shift:!0,bksp:!0}],alts:{q:"1",w:"2",e:"3",r:"4",t:"5",y:"6",u:"7",i:"8",o:"9",p:"0",a:"-",s:"/",d:":",f:";",g:"(",h:")",j:"~",k:"'",l:'"',z:"@",x:"_",c:"#",v:"&",b:"?",n:"!",m:"$",".":","}},azerty:{label:"kb_layout_azerty",rows:["azertyuiop",{keys:"qsdfghjklm",indent:!0},{keys:"wxcvbn",shift:!0,bksp:!0}],alts:{a:"1",z:"2",r:"4",t:"5",y:"6",e:{c:["3","é","è","ê","ë"],up:"3",down:"é"},u:{c:["7","ù","û","ü"],up:"7",down:"ù"},i:{c:["8","î","ï"],up:"8",down:"î"},o:{c:["9","œ","ô","ö"],up:"9",down:"ô"},q:"-",s:"/",d:":",f:";",g:"(",h:")",j:"~",k:"'",l:'"',w:"é",x:"è",v:"à",b:"ù",n:"ô",c:{c:["ç","Ç"],up:"ç",down:"Ç"},".":","}},"qwerty-fr":{label:"kb_layout_qwerty_fr",rows:["qwertyuiop",{keys:"asdfghjkl",indent:!0},{keys:"zxcvbnm",shift:!0,bksp:!0}],alts:{q:"1",w:"2",r:"4",t:"5",y:"6",e:{c:["3","é","è","ê","ë"],up:"3",down:"é"},u:{c:["7","ù","û","ü"],up:"7",down:"ù"},i:{c:["8","î","ï"],up:"8",down:"î"},o:{c:["9","œ","ô","ö"],up:"9",down:"ô"},a:{c:["à","â","ä"],up:"à",down:"â"},s:"è",d:"ê",f:"ë",g:"à",h:"â",j:"ç",k:"ù",l:"û",z:"î",x:"ï",c:{c:["#","ç","Ç"],up:"#",down:"ç"},v:"ö",b:"œ",n:"É",m:"Ç",".":","}},cyrillic:{label:"kb_layout_cyrillic",rows:["йцукенгшщзхъ",{keys:"фывапролджэ",indent:!0},{keys:"ячсмитьбю",shift:!0,bksp:!0}],alts:{й:"1",ц:"2",у:"3",к:"4",е:"5",н:"6",г:"7",ш:"8",щ:"9",з:"0",ф:"-",ы:"/",в:":",а:";",п:"(",р:")",о:"~",л:'"',д:"э",я:"@",ч:"_",с:"#",м:"&",и:"?",т:"!",ь:".",".":","}},kana:{label:"kb_layout_kana",rows:["あいうえおかきくけこ","さしすせそたちつてと","なにぬねのはひふへほ","まみむめもやゆよら",{keys:"るれろわをんー、。",bksp:!0}],alts:{".":","}}},symTabs:[{id:"common",t:"sym_tab_common"},{id:"recent",t:"sym_tab_recent"},{id:"url",t:"sym_tab_url"},{id:"script",t:"sym_tab_script"},{id:"vim",t:"sym_tab_vim"},{id:"terminal",t:"sym_tab_terminal"},{id:"quotes",t:"sym_tab_quotes"},{id:"currency",t:"sym_tab_currency"},{id:"math",t:"sym_tab_math"},{id:"special",t:"sym_tab_special"},{id:"box",t:"sym_tab_box"},{id:"directions",t:"sym_tab_directions"},{id:"numbers",t:"sym_tab_numbers"},{id:"pinyin",t:"sym_tab_pinyin"},{id:"hiragana",t:"sym_tab_hiragana"},{id:"katakana",t:"sym_tab_katakana"},{id:"greek",t:"sym_tab_greek"}],symLayouts:{common:[["1","2","3","4","5","6","7","8","9","0"],["-","/",":",";","[","]","|","<",">","="],["{","}","&","^","`","*","\\","+","$","%"],[",",".","(",")","?","!","'",'"',"@","#"],["_","~"]],"common-zh":[["1","2","3","4","5","6","7","8","9","0"],["－","／","：","；","［","］","｜","＜","＞","＝"],["｛","｝","＆","＾","｀","＊","＼","＋","＄","％"],["，","。","（","）","？","！","‘","’","“","”"],["＠","＃","＿","～","、","…","—","·","￥"]],quotes:[["「","」","『","』","《","》","〈","〉","【","】"],["“","”","‘","’","〔","〕","〖","〗","«","»"],["(",")","[","]","{","}","<",">",'"',"'"],["`","〝","〞","‹","›","„","‟","‚","‛"]],currency:[["$","¥","€","£","￥","¢","₩","₹","₽","₿"],["฿","₫","₱","₪","₺","₴","₦","₲","₡","₭"],["₮","₵","₸","₾","₼","₢","₣","₤","₥","₧"],["₨","₳","₠","₯","৳","﷼","ƒ","¤"]],math:[["+","-","×","÷","=","≠","≈","≤","≥","±"],["∞","√","∛","∑","∏","∫","∂","∇","∆","∈"],["∉","⊂","⊃","⊆","⊇","∩","∪","∅","∧","∨"],["∀","∃","¬","≡","≅","∝","∠","⊥","⊕","⊗"],["⊙","∴","∵","°","′","″","‰","‱","−","∓"],["⋅","∗","⌈","⌉","⌊","⌋","≪","≫","∥","∣"],["µ","℃","℉"]],special:[["★","☆","✓","✗","✦","✧","✔","✘","☐","☑"],["○","●","□","■","◇","◆","◎","◈","▲","▼"],["◀","▶","◢","◣","◤","◥","♠","♥","♦","♣"],["♤","♡","♢","♧","♩","♪","♫","♬","☒","✩"],["♔","♕","♖","♗","♘","♙","♚","♛","♜","♝"],["♞","♟","▢","▣","▤","▥","▦","▧","▨","▩"],["◐","◑","◒","◓","©","®","™","§","¶","†"],["‡","•","ª","º","¨","¦","–","々"]],box:[["─","│","┌","┐","└","┘","├","┤","┬","┴"],["┼","╭","╮","╯","╰","═","║","╔","╗","╚"],["╝","╠","╣","╦","╩","╬","━","┃","┄","┅"],["┆","┇","┈","┉","┊","┋","┍","┎","┏","┑"],["┒","┓","┕","┖","┗","┙","┚","┛","┝","┞"],["┟","┠","┡","┢","┣","┥","┦","┧","┨","┩"],["┪","┫","┭","┮","┯","┰","┱","┲","┳","┵"],["┶","┷","┸","┹","┺","┻","┽","┾","┿","╀"],["╁","╂","╃","╄","╅","╆","╇","╈","╉","╊"],["╋","╌","╍","╎","╏","╒","╓","╕","╖","╘"],["╙","╛","╜","╞","╟","╡","╢","╤","╥","╧"],["╨","╪","╫","╱","╲","╳","╴","╵","╶","╷"],["╸","╹","╺","╻","╼","╽","╾","╿"]],directions:[["←","↑","→","↓","↔","↕","↖","↗","↘","↙"],["⇐","⇑","⇒","⇓","⇔","⇕","↩","↪","↰","↱"],["⇦","⇧","⇨","⇩","↲","↳","⇠","⇡","⇢","⇣"]],numbers:[["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩"],["⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],["⓪","㉑","㉒","㉓","㉔","㉕","㉖","㉗","㉘","㉙"],["㉚","㉛","㉜","㉝","㉞","㉟","㊱","㊲","㊳","㊴"],["㊵","㊶","㊷","㊸","㊹","㊺","㊻","㊼","㊽","㊾"],["㊿","⑴","⑵","⑶","⑷","⑸","⑹","⑺","⑻","⑼"],["⑽","⑾","⑿","⒀","⒁","⒂","⒃","⒄","⒅","⒆"],["⒇","⒈","⒉","⒊","⒋","⒌","⒍","⒎","⒏","⒐"],["⒑","⒒","⒓","⒔","⒕","⒖","⒗","⒘","⒙","⒚"],["⒛","Ⅰ","Ⅱ","Ⅲ","Ⅳ","Ⅴ","Ⅵ","Ⅶ","Ⅷ","Ⅸ"],["Ⅹ","Ⅺ","Ⅻ","Ⅼ","Ⅽ","Ⅾ","Ⅿ","ⅰ","ⅱ","ⅲ"],["ⅳ","ⅴ","ⅵ","ⅶ","ⅷ","ⅸ","ⅹ","ⅺ","ⅻ","㈠"],["㈡","㈢","㈣","㈤","㈥","㈦","㈧","㈨","㈩","㊀"],["㊁","㊂","㊃","㊄","㊅","㊆","㊇","㊈","㊉","〇"],["№"]],pinyin:[["ā","á","ǎ","à","ō","ó","ǒ","ò","ē","é"],["ě","è","ī","í","ǐ","ì","ū","ú","ǔ","ù"],["ǖ","ǘ","ǚ","ǜ","ü","ê","ń","ň","ǹ","Ā"],["Á","Ǎ","À","Ō","Ó","Ǒ","Ò","Ē","É","Ě"],["È","Ī","Í","Ǐ","Ì","Ū","Ú","Ǔ","Ù","Ǖ"],["Ǘ","Ǚ","Ǜ","Ü","Ê","Ń","Ň","Ǹ","â","ä"],["ë","î","ï","ô","ö","û","ç","œ","æ","ÿ"],["ø","å","ñ","ã","õ","ý","č","š","ž","¿"],["¡","ř","ź"]],hiragana:[["あ","い","う","え","お","か","き","く","け","こ"],["さ","し","す","せ","そ","た","ち","つ","て","と"],["な","に","ぬ","ね","の","は","ひ","ふ","へ","ほ"],["ま","み","む","め","も","や","ゆ","よ","ら","り"],["る","れ","ろ","わ","を","ん","ゐ","ゑ"],["ぁ","ぃ","ぅ","ぇ","ぉ","ゃ","ゅ","ょ","っ","ゎ"],["が","ぎ","ぐ","げ","ご","ざ","じ","ず","ぜ","ぞ"],["だ","ぢ","づ","で","ど","ば","び","ぶ","べ","ぼ"],["ぱ","ぴ","ぷ","ぺ","ぽ","ゔ"],["ー","゛","゜","ゝ","ゞ","・"]],katakana:[["ア","イ","ウ","エ","オ","カ","キ","ク","ケ","コ"],["サ","シ","ス","セ","ソ","タ","チ","ツ","テ","ト"],["ナ","ニ","ヌ","ネ","ノ","ハ","ヒ","フ","ヘ","ホ"],["マ","ミ","ム","メ","モ","ヤ","ユ","ヨ","ラ","リ"],["ル","レ","ロ","ワ","ヲ","ン","ヰ","ヱ"],["ァ","ィ","ゥ","ェ","ォ","ャ","ュ","ョ","ッ","ヮ"],["ガ","ギ","グ","ゲ","ゴ","ザ","ジ","ズ","ゼ","ゾ"],["ダ","ヂ","ヅ","デ","ド","バ","ビ","ブ","ベ","ボ"],["パ","ピ","プ","ペ","ポ","ヴ","ヷ","ヸ","ヹ","ヺ"],["ー","゛","゜","ヽ","ヾ","・"]],greek:[["Α","Β","Γ","Δ","Ε","Ζ","Η","Θ","Ι","Κ"],["Λ","Μ","Ν","Ξ","Ο","Π","Ρ","Σ","Τ","Υ"],["Φ","Χ","Ψ","Ω","α","β","γ","δ","ε","ζ"],["η","θ","ι","κ","λ","μ","ν","ξ","ο","π"],["ρ","ς","σ","τ","υ","φ","χ","ψ","ω","Ά"],["Έ","Ή","Ί","Ό","Ύ","Ώ","ά","έ","ή","ί"],["ό","ύ","ώ","Ϊ","Ϋ","ϊ","ϋ","ΐ","ΰ"]],terminal:[["~/","./","../","|",">",">>","&&","||"],["$","${}","$()","'",'"',"`",";","#"],["*","?","[ ]","<","=","2>&1","\\","!"]],script:[["if","then","elif","else","fi","esac"],["for","in","do","done","while","until"],["case","function","local","exit","echo","printf"]],vim:[[{t:"ggVGy",seq:"\x1BggVGy"},{t:"ggdG",seq:"\x1BggdG"},{t:"%y",seq:"\x1B:%y\r"},{t:"ciw",seq:"\x1Bciw"},{t:'ci"',seq:'\x1Bci"'},{t:"ci(",seq:"\x1Bci("}],[{t:"vim_hl_off",seq:"\x1B:noh\r"},{t:"vim_wrap_on",seq:"\x1B:set wrap\r"},{t:"vim_wrap_off",seq:"\x1B:set nowrap\r"},{t:"vim_syn_on",seq:"\x1B:syntax on\r"},{t:"vim_syn_off",seq:"\x1B:syntax off\r"},{t:"vim_num_toggle",seq:"\x1B:set number!\r"}],[{t:"vim_utf8",seq:"\x1B:e! ++enc=utf-8\r"},{t:"vim_sudo_w",seq:"\x1B:w !sudo tee % >/dev/null\r"},{t:"e!",seq:"\x1B:e!\r"},{t:"wq",seq:"\x1B:wq\r"},{t:"q!",seq:"\x1B:q!\r"},{t:"vim_sort",seq:"\x1B:%sort\r"}]],url:[["http://","https://","www.",".com",".cn"],["git","sudo","ssh","curl","wget"],["{ }","[ ]","( )","< >","2>&1"]]},ctrlComboGrid:[[{t:"^U",ch:""},{t:"^L",ch:"\f"},{t:"^K",ch:"\v"}],[{t:"^A",ch:""},{t:"^C",ch:""},{t:"^E",ch:""}],[{t:"^W",ch:""},{t:"^D",ch:""},{t:"^Z",ch:""}]],altComboGrid:[[{t:"M-⌫",ch:"\x1B"},{t:"M-u",ch:"\x1Bu"},{t:"M-d",ch:"\x1Bd"}],[{t:"M-b",ch:"\x1Bb"},{t:"M-.",ch:"\x1B."},{t:"M-f",ch:"\x1Bf"}],[{t:"M-l",ch:"\x1Bl"},{t:"M-c",ch:"\x1Bc"},{t:"M-t",ch:"\x1Bt"}]]};/*! Pinyin dictionary: AOSP (Copyright 2009, Apache-2.0) and amzxyz / Wanxiang Pinyin (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Adapted with tone removal, selection and ranking. */const S={vibrate:window.navigator.vibrate?.bind(window.navigator)},H=`# Copyright (c) 2009, The Android Open Source Project
# AOSP entries: Apache-2.0. Source: https://android.googlesource.com/platform/packages/inputmethods/PinyinIME/+/49aebad1c1cfbbcaa9288ffed5161e79e57c3679/jni/data/rawdict_utf16_65105_freq.txt
# Wanxiang Pinyin entries and weights: amzxyz and the Wanxiang Pinyin project, CC BY 4.0.
# https://creativecommons.org/licenses/by/4.0/ — source: https://github.com/amzxyz/rime-wanxiang-data/blob/ead3c33154ca3329771cd6f4618d84ed5ae0ea0a/dicts/jichu.dict.yaml
# Adapted by choosing high-frequency phrases, stripping tones, merging and sorting candidates.
a 啊 阿 吖 呵 腌 嗄 锕
ai 爱 唉 哎 艾 挨 矮 癌 埃 哀 碍 暧 嗳 隘 霭 捱 蔼 皑 嫒 瑷 嗌 砹 锿 呆
an 按 俺 安 案 暗 岸 鞍 氨 庵 胺 黯 铵 谙 桉 鹌 犴 厂 埯 广 揞
ang 昂 盎 肮
ao 奥 熬 澳 傲 凹 敖 袄 嗷 獒 拗 坳 鳌 岙 螯 翱 遨 骜 媪 懊 鏊 鏖 廒 聱
ba 吧 把 八 爸 巴 拔 罢 霸 坝 扒 芭 疤 靶 捌 叭 灞 跋 耙 粑 钯 笆 茇 岜 魃 鲅 菝
bai 白 百 摆 拜 败 柏 掰 呗 佰 伯 稗 捭 擘
ban 办 版 半 班 板 般 搬 伴 斑 扮 拌 瓣 绊 扳 颁 坂 阪 钣 瘢 癍 舨
bang 帮 棒 榜 邦 浜 绑 磅 傍 镑 蚌 谤 膀 梆 旁 蒡
bao 包 报 宝 抱 保 爆 暴 饱 薄 堡 鲍 煲 豹 胞 曝 苞 褒 葆 孢 勹 雹 刨 剥 鸨 龅 褓 瀑 趵 炮
bei 被 呗 北 背 倍 杯 贝 备 悲 碑 卑 辈 蓓 焙 惫 钡 悖 陂 孛 狈 臂 碚 邶 鹎 褙 鞴 鐾 庳
ben 本 笨 奔 苯 锛 贲 畚 坌 夯
beng 泵 蹦 崩 甭 绷 迸 嘣 蚌 甏
bi 比 必 笔 逼 币 俾 碧 毕 壁 避 鼻 闭 彼 臂 弊 畀 璧 毙 辟 蔽 弼 痹 敝 庇 鄙 吡 婢 滗 陛 荜 铋 濞 匕 哔 妣 薜 篦 蓖 芘 嬖 髀 毖 秕 襞 裨 箅 跸 泌 愎 筚 萆 睥 贲 荸 狴 庳 秘 舭
bian 便 边 变 遍 编 扁 辩 鞭 辨 贬 卞 辫 匾 煸 弁 苄 汴 砭 褊 笾 忭 蝙 鳊 碥 缏 窆
biao 表 标 彪 飙 飚 镖 膘 裱 婊 骠 镳 杓 飑 鳔 瘭
bie 别 憋 鳖 瘪 蹩
bin 斌 彬 宾 滨 鬓 镔 濒 殡 缤 槟 摈 玢 膑 豳 髌 傧
bing 并 病 冰 兵 饼 丙 柄 炳 秉 禀 摒 邴 屏 槟
bo 波 博 播 拨 伯 薄 啵 剥 搏 柏 勃 泊 膊 驳 卜 钵 玻 脖 铂 帛 渤 舶 跛 箔 菠 亳 钹 簸 擘 礴 魄 孛 踣 檗 饽 鹁
bu 不 部 补 布 步 卜 捕 簿 埠 卟 哺 怖 钚 逋 堡 埔 瓿 晡 钸 醭
ca 擦 拆 礤 嚓
cai 才 菜 猜 踩 蔡 采 彩 财 材 裁 睬
can 惨 残 餐 参 灿 蚕 惭 璨 粲 骖 孱 黪
cang 藏 仓 苍 舱 沧 伧 臧
cao 草 操 曹 槽 糙 嘈 漕 螬 艚
ce 测 侧 册 策 厕 恻
cen 岑 涔 参
ceng 曾 层 蹭 噌
cha 差 查 茶 插 叉 察 茬 搽 岔 碴 槎 檫 汊 杈 诧 姹 镲 嚓 刹 衩 楂 锸 猹 馇 喳
chai 拆 柴 差 钗 豺 侪 虿 瘥
chan 产 缠 禅 铲 颤 馋 掺 蝉 婵 谗 搀 蟾 澶 阐 忏 觇 谄 蒇 潺 躔 单 廛 孱 羼 冁 骣
chang 长 唱 常 厂 场 昌 尝 肠 畅 偿 娼 倡 敞 昶 怅 嫦 苌 猖 徜 阊 鲳 伥 氅 菖 裳 鬯 倘 惝
chao 超 炒 朝 吵 抄 潮 巢 钞 绰 嘲 焯 晁 耖 剿 怊
che 车 扯 撤 彻 澈 掣 坼 砗 尺
chen 陈 趁 沉 晨 尘 臣 辰 称 衬 琛 嗔 宸 郴 谌 抻 忱 谶 碜 伧 龀 榇 沈 肜
cheng 成 称 城 呈 程 乘 撑 诚 承 橙 澄 秤 丞 盛 逞 惩 骋 铖 塍 埕 蛏 瞠 裎 柽 枨 酲 铛
chi 吃 持 池 迟 赤 尺 齿 痴 驰 翅 耻 斥 炽 弛 彳 敕 叱 嗤 螭 匙 豉 侈 哧 墀 饬 笞 篪 蚩 鸱 茌 啻 魑 媸 褫 傺 瘛 坻 踟 眵
chong 冲 重 充 虫 宠 崇 铳 舂 憧 忡 种 艟 茺
chou 抽 丑 臭 愁 仇 筹 畴 瞅 稠 酬 绸 俦 踌 雠 惆 瘳 帱
chu 出 处 除 初 楚 触 储 厨 褚 畜 雏 锄 杵 橱 亍 怵 矗 刍 础 滁 黜 楮 蹰 绌 樗 躇 搐 憷 蜍
chuai 踹 揣 啜 搋 嘬 膪
chuan 传 穿 船 川 串 喘 舛 椽 钏 氚 遄 舡
chuang 床 创 窗 闯 疮 怆 幢
chui 吹 垂 锤 捶 炊 槌 棰 陲 缍 椎
chun 春 纯 唇 蠢 醇 淳 椿 莼 蝽 鹑
chuo 戳 绰 啜 辍 龊 踔
ci 次 此 词 刺 辞 赐 磁 瓷 慈 茨 雌 祠 兹 疵 差 糍 鹚 伺 茈
cong 从 葱 聪 丛 琮 璁 匆 骢 淙 囱 枞 苁
cou 凑 腠 辏 楱
cu 粗 促 醋 簇 蹙 蹴 猝 徂 蔟 殂 卒 酢
cuan 窜 蹿 攒 篡 爨 汆 撺 镩
cui 催 崔 翠 脆 摧 粹 萃 淬 啐 璀 瘁 悴 毳 衰 榱
cun 村 存 寸 忖 皴 蹲
cuo 错 撮 搓 措 挫 厝 锉 磋 矬 痤 鹾 蹉 嵯 脞 瘥
da 打 大 达 答 搭 哒 嗒 妲 怛 沓 鞑 耷 笪 瘩 褡 靼
dai 带 待 代 呆 戴 袋 贷 黛 逮 岱 大 甙 歹 怠 殆 傣 埭 玳 迨 绐 呔
dan 但 单 蛋 丹 淡 胆 担 弹 氮 旦 诞 啖 耽 掸 澹 儋 惮 殚 箪 聃 眈 赕 石 郸 疸 瘅 萏
dang 当 党 档 挡 荡 裆 铛 宕 凼 砀 谠 菪
dao 到 道 倒 刀 岛 导 盗 稻 捣 悼 叨 蹈 祷 纛 忉 氘 焘 帱
de 的 得 地 德 锝 底
dei 得
deng 等 灯 登 邓 瞪 蹬 凳 噔 澄 镫 磴 嶝 戥 簦
di 地 第 低 滴 底 睇 帝 的 迪 弟 敌 抵 递 蒂 狄 堤 笛 谛 娣 嘀 荻 涤 邸 骶 棣 嫡 缔 氐 砥 镝 觌 翟 诋 碲 柢 籴 坻 提 羝
dia 嗲
dian 点 店 电 殿 垫 典 颠 掂 碘 滇 甸 癫 丶 踮 靛 淀 巅 奠 佃 癜 簟 钿 惦 玷 坫 阽
diao 掉 吊 调 叼 钓 雕 刁 凋 貂 鲷 碉 鸟 铞 铫
die 跌 碟 爹 蝶 叠 迭 谍 牒 喋 耋 堞 鲽 垤 蹀 瓞
ding 定 顶 丁 订 盯 鼎 钉 锭 叮 町 腚 啶 碇 酊 玎 仃 疔 耵
diu 丢 铥
dong 动 懂 东 洞 董 冬 栋 冻 咚 氡 侗 夂 峒 硐 恫 胴 垌 鸫 岽 胨
dou 都 斗 豆 逗 抖 兜 窦 陡 痘 蔸 钭 篼 蚪 读
du 读 度 都 毒 杜 独 赌 堵 渡 肚 督 嘟 镀 睹 笃 妒 犊 渎 蠹 顿 牍 椟 芏 黩 髑
duan 段 短 断 端 锻 缎 椴 煅 簖
dui 对 队 堆 兑 碓 敦 怼 镦 憝
dun 吨 顿 盾 炖 蹲 敦 墩 钝 遁 盹 趸 囤 沌 礅 砘 不 镦
duo 多 躲 夺 朵 堕 剁 哆 铎 跺 踱 舵 垛 惰 掇 哚 咄 柁 驮 沲 裰 度
e 额 俄 饿 呃 恶 哦 厄 诶 鹅 鄂 娥 莪 蛾 扼 峨 噩 鳄 屙 丨 萼 颚 讹 遏 愕 腭 锷 谔 轭 婀 垩 阿 鹗 锇 苊
ei 诶
en 恩 嗯 唔 摁 蒽
er 而 二 儿 尔 耳 贰 饵 迩 洱 珥 铒 鸸 鲕 佴
fa 发 法 伐 罚 阀 乏 筏 珐 垡 砝
fan 饭 反 烦 翻 凡 范 返 犯 番 泛 繁 樊 帆 贩 梵 藩 钒 蕃 幡 攵 矾 畈 犭 蘩 燔 蹯
fang 放 方 房 防 芳 坊 仿 访 纺 舫 妨 枋 肪 鲂 彷 钫 邡
fei 非 飞 费 肥 菲 废 肺 妃 匪 斐 绯 沸 翡 霏 吠 扉 啡 腓 诽 痱 淝 蜚 芾 狒 镄 篚 悱 榧 怫 鲱
fen 分 份 粉 芬 粪 坟 奋 酚 愤 纷 焚 汾 忿 氛 鼢 瀵 吩 鲼 偾 玢 棼
feng 风 封 峰 疯 冯 凤 丰 锋 枫 逢 缝 奉 蜂 烽 沣 讽 俸 砜 葑 酆 唪
fo 佛
fou 否 缶
fu 副 付 服 福 富 负 夫 复 赴 府 父 附 符 傅 扶 浮 幅 腹 伏 敷 赋 弗 甫 妇 覆 辅 抚 腐 拂 氟 芙 肤 斧 阜 俯 缚 孚 馥 佛 釜 孵 腑 辐 俘 蝠 凫 苻 涪 祓 脯 麸 呋 讣 黻 滏 罘 咐 赙 拊 黼 匐 绂 绋 蝮 驸 鲋 跗 桴 茯 趺 袱 幞 稃 郛 砩 菔 艴 芾 蚨 蜉 怫 鳆 莩
ga 噶 嘎 咖 伽 尬 尕 轧 旮 钆 夹 尜
gai 该 改 盖 钙 概 丐 溉 赅 垓 陔 芥 戤
gan 干 甘 感 敢 赶 肝 杆 赣 竿 苷 乾 柑 秆 淦 擀 绀 橄 酐 矸 疳 尴 坩 泔 旰 澉
gang 刚 港 钢 岗 缸 纲 冈 杠 肛 罡 戆 扛 筻
gao 高 搞 告 稿 膏 糕 皋 镐 锆 郜 羔 篙 诰 杲 睾 缟 槁 藁 槔
ge 个 各 格 歌 哥 隔 割 阁 葛 戈 咯 搁 革 铬 鸽 镉 舸 嗝 膈 硌 疙 圪 胳 鬲 骼 纥 颌 哿 搿 盖 虼 袼 蛤 仡 塥 合
gei 给
gen 跟 根 艮 哏 亘 茛
geng 更 庚 耿 耕 梗 羹 哽 埂 鲠 赓 绠 颈
gong 共 工 公 供 宫 功 攻 弓 龚 拱 恭 贡 巩 汞 躬 肱 觥 珙 蚣 红
gou 够 狗 购 沟 勾 钩 构 苟 垢 媾 诟 篝 枸 觏 彀 岣 缑 遘 佝 笱 鞲 句
gu 股 故 古 顾 谷 骨 鼓 孤 固 姑 估 雇 沽 菇 蛊 箍 辜 钴 呱 咕 瞽 毂 崮 菰 臌 牯 鹄 痼 诂 锢 觚 蛄 汩 轱 酤 罟 鹘 鲴 鸪 梏 贾 嘏 牿
gua 挂 瓜 刮 卦 寡 呱 剐 褂 胍 栝 诖 鸹 括
guai 乖 怪 拐 掴
guan 管 关 官 观 馆 灌 冠 罐 惯 贯 棺 莞 倌 掼 鹳 纶 鳏 涫 盥 矜
guang 光 广 逛 咣 桄 胱 犷
gui 贵 鬼 归 桂 规 龟 柜 硅 跪 轨 圭 闺 癸 诡 瑰 妫 桧 鲑 刿 簋 炅 皈 匦 晷 庋 宄 鳜 刽
gun 滚 棍 辊 衮 鲧 丨 绲 磙
guo 过 国 果 郭 锅 裹 掴 囗 虢 椁 蝈 帼 呙 聒 涡 埚 馘 崞 蜾 猓
ha 哈 蛤 虾 铪
hai 还 海 害 嗨 咳 孩 亥 骇 嘿 氦 骸 醢 胲
han 汗 喊 含 寒 韩 汉 涵 函 焊 翰 旱 憨 瀚 罕 撼 悍 憾 晗 酣 菡 捍 邯 焓 鼾 颔 邗 蚶 顸 犴 撖 阚
hang 行 航 杭 夯 吭 巷 绗 沆 颃
hao 好 号 浩 豪 耗 郝 昊 皓 毫 灏 嚎 蒿 濠 蚝 壕 颢 镐 嗥 薅 貉 嚆
he 和 喝 何 合 河 呵 核 盒 贺 荷 鹤 赫 禾 褐 诃 壑 颌 阖 涸 嗬 阂 菏 翮 劾 曷 貉 盍 纥 吓 蚵
hei 黑 嘿 嗨
hen 很 恨 狠 痕
heng 横 哼 恒 衡 亨 珩 蘅 桁
hng 哼
hong 红 宏 洪 哄 鸿 虹 弘 轰 泓 烘 薨 闳 荭 訇 黉 蕻 讧
hou 后 厚 後 侯 吼 候 猴 喉 鲎 骺 篌 逅 堠 瘊 糇
hu 胡 户 湖 虎 呼 沪 乎 互 护 忽 糊 壶 狐 弧 唬 扈 斛 祜 琥 许 浒 笏 瑚 戏 蝴 葫 瓠 滹 鹄 和 惚 怙 槲 煳 戽 唿 觳 鹘 囫 鹕 烀 猢 醐 岵 鹱 核 冱 轷
hua 话 花 化 画 华 划 滑 桦 哗 骅 铧 猾 砉
huai 坏 怀 淮 槐 踝 徊 划
huan 换 还 环 患 欢 幻 缓 唤 焕 桓 浣 寰 宦 涣 奂 鬟 獾 洹 豢 痪 郇 缳 擐 圜 鲩 逭 漶 萑 锾
huang 黄 晃 皇 慌 荒 煌 谎 凰 恍 簧 磺 璜 惶 蝗 篁 幌 徨 湟 肓 潢 隍 遑 癀 蟥 鳇
hui 会 回 灰 辉 汇 惠 慧 毁 挥 晖 绘 徽 悔 蕙 卉 秽 晦 讳 恢 烩 诲 荟 喙 贿 茴 彗 恚 珲 洄 麾 桧 隳 蛔 咴 虺 溃 诙 蟪 徊 缋
hun 混 昏 魂 婚 荤 浑 溷 馄 阍 诨 珲
huo 或 活 货 火 获 霍 祸 惑 伙 豁 和 镬 嚯 藿 钬 夥 耠 蠖 攉 劐 锪
ji 及 级 即 几 机 既 急 集 记 极 鸡 寄 基 继 吉 计 挤 季 剂 暨 纪 己 积 籍 技 击 姬 济 肌 忌 祭 疾 激 迹 辑 际 冀 叽 寂 妓 脊 饥 霁 戟 骥 藉 绩 汲 棘 髻 矶 蓟 畸 伎 箕 唧 讥 畿 稽 系 偈 羁 嫉 稷 缉 嵇 鲫 亟 悸 玑 屐 赍 觊 期 殛 笈 其 咭 麂 嵴 奇 戢 楫 跻 佶 圾 给 骑 笄 瘠 剞 芨 洎 芰 乩 掎 齑 革 虮 岌 荠 墼 蕺 鲚 诘 跽 犄 蒺
jia 家 加 假 价 架 甲 佳 夹 嘉 嫁 贾 驾 钾 迦 茄 颊 稼 痂 珈 葭 荚 枷 伽 戛 镓 岬 笳 铗 郏 瘕 浃 胛 袈 恝 跏 蛱 嘏
jian 见 间 建 件 剑 键 兼 减 贱 健 捡 剪 简 箭 检 肩 尖 渐 坚 煎 监 舰 拣 奸 碱 鉴 溅 荐 涧 茧 歼 俭 谏 践 笺 柬 艰 睑 戋 翦 蹇 腱 僭 菅 缄 槛 硷 饯 锏 犍 囝 戬 谫 蒹 湔 枧 缣 鞯 裥 踺 謇 笕 搛 牮 毽 趼 楗 鹣 鲣 浅
jiang 将 讲 江 奖 降 姜 蒋 酱 浆 僵 疆 匠 绛 桨 犟 缰 洚 耩 豇 茳 礓 糨 虹 强
jiao 叫 交 教 较 脚 角 胶 焦 娇 觉 浇 搅 缴 嚼 矫 绞 椒 郊 轿 骄 窖 礁 蕉 姣 蛟 饺 皎 铰 剿 跤 狡 校 酵 鲛 侥 醮 徼 佼 茭 湫 鹪 挢 噍 峤 敫 僬 艽 爝
jie 接 借 解 节 姐 街 界 结 杰 皆 届 戒 洁 介 截 捷 揭 劫 阶 婕 嗟 藉 竭 孑 喈 桀 诫 芥 睫 颉 羯 诘 桔 蚧 讦 秸 疖 偈 疥 碣 拮 家 骱 鲒 楷 阂 价
jin 进 金 近 仅 尽 紧 今 劲 斤 锦 禁 晋 津 筋 浸 谨 靳 瑾 巾 噤 襟 矜 堇 槿 缙 衿 烬 觐 妗 荩 馑 卺 赆 廑
jing 经 静 竟 精 景 净 京 井 惊 镜 敬 晶 警 颈 境 竞 靖 径 劲 茎 荆 菁 婧 鲸 睛 泾 旌 胫 兢 迳 粳 阱 肼 腈 痉 憬 儆 刭 靓 弪 獍
jiong 迥 炯 窘 扃 炅
jiu 就 酒 久 旧 九 救 揪 玖 究 舅 纠 鸠 灸 咎 臼 鹫 韭 僦 啾 厩 疚 赳 桕 柩 阄 鬏
ju 据 局 距 句 居 具 巨 剧 聚 举 菊 俱 拒 矩 锯 鞠 惧 橘 桔 驹 拘 炬 狙 钜 掬 讵 踞 遽 沮 裾 苴 椐 莒 琚 疽 雎 榘 咀 锔 倨 苣 屦 榉 飓 趄 柜 鞫 龃 窭 枸 醵 踽 且 车 犋
juan 卷 捐 娟 倦 绢 涓 鹃 眷 圈 隽 镌 狷 鄄 蠲 桊 锩
jue 觉 绝 决 角 掘 诀 爵 珏 倔 厥 撅 孓 嚼 噘 蕨 攫 崛 谲 蹶 抉 橛 噱 矍 镢 桷 獗 劂 脚 觖 爝
jun 均 军 君 俊 菌 郡 钧 骏 峻 筠 隽 竣 浚 捃 龟 麇 皲
ka 卡 喀 咖 咔 佧 咯 胩
kai 开 凯 楷 恺 铠 揩 慨 锴 剀 蒈 忾 垲 锎
kan 看 砍 坎 侃 刊 堪 勘 阚 槛 龛 瞰 戡 嵌 莰
kang 抗 康 扛 炕 亢 糠 慷 伉 钪 闶
kao 靠 考 烤 拷 尻 铐 栲 犒
ke 可 课 克 科 客 刻 壳 颗 柯 棵 渴 磕 咳 珂 苛 恪 嗑 坷 髁 轲 颏 缂 蝌 窠 氪 岢 瞌 疴 稞 溘 骒 钶 蚵 锞
ken 肯 啃 垦 恳 裉 龈
keng 坑 吭 铿
kong 空 孔 控 恐 倥 箜 崆
kou 口 扣 抠 寇 叩 蔻 眍 筘 芤
ku 哭 库 苦 酷 裤 枯 窟 堀 刳 绔 骷 喾
kua 跨 夸 垮 挎 胯 侉
kuai 快 块 筷 侩 蒯 会 脍 哙 浍 郐 狯
kuan 款 宽 髋
kuang 狂 矿 框 况 匡 筐 旷 圹 邝 眶 诳 哐 诓 夼 贶 纩
kui 亏 奎 葵 魁 窥 盔 溃 愧 馈 逵 夔 揆 匮 勹 喹 岿 蒉 蝰 馗 聩 篑 傀 愦 喟 睽 悝 隗 暌 跬
kun 困 坤 昆 捆 琨 鲲 锟 醌 悃 髡 阃
kuo 扩 阔 括 廓 蛞 适
la 啦 拉 喇 辣 蜡 腊 剌 落 垃 邋 砬 瘌 旯
lai 来 赖 莱 濑 睐 癞 徕 赉 籁 涞 铼 崃
lan 蓝 烂 兰 懒 栏 岚 拦 揽 篮 滥 览 澜 阑 缆 榄 谰 斓 镧 婪 褴 漤 罱
lang 狼 浪 郎 朗 廊 琅 啷 榔 螂 阆 莨 锒 蒗 稂
lao 老 捞 劳 牢 佬 烙 涝 唠 姥 痨 酪 铑 落 醪 崂 栳 耢 潦 络 铹
le 了 乐 勒 叻 仂 肋 泐 鳓
lei 类 累 雷 泪 磊 蕾 嘞 垒 勒 镭 肋 擂 羸 耒 酹 诔 缧 儡 嫘 檑
leng 冷 楞 愣 棱 塄
li 里 李 离 力 理 立 利 丽 例 黎 礼 哩 粒 莉 梨 历 厉 沥 栗 厘 吏 励 犁 俐 荔 笠 锂 骊 隶 狸 傈 璃 鲤 篱 俪 喱 郦 痢 戾 砺 砾 漓 藜 澧 莅 俚 溧 罹 蠡 呖 唳 鹂 醴 栎 枥 蛎 娌 詈 疬 逦 蓠 鬲 缡 坜 苈 雳 鳢 疠 猁 黧 粝 嫠 蜊 篥 轹 鲡 跞
lia 俩
lian 连 练 脸 联 恋 莲 链 炼 帘 怜 廉 敛 濂 涟 琏 镰 殓 潋 楝 鲢 奁 蠊 臁 裢 裣 蔹
liang 两 量 亮 梁 良 凉 辆 靓 粮 俩 晾 谅 粱 椋 魉 踉 墚
liao 了 聊 料 廖 辽 疗 撩 寮 撂 僚 燎 寥 蓼 嘹 缭 潦 獠 镣 钌 尥 鹩
lie 列 咧 烈 裂 猎 劣 冽 洌 鬣 捩 趔 埒 躐
lin 林 临 琳 淋 霖 邻 磷 麟 拎 鳞 凛 蔺 吝 啉 膦 廪 赁 粼 檩 遴 懔 嶙 辚 躏 瞵
ling 另 令 领 灵 零 凌 玲 岭 陵 铃 龄 菱 翎 伶 绫 泠 苓 羚 聆 呤 棱 棂 瓴 蛉 囹 酃 柃 鲮
liu 刘 留 六 流 柳 溜 瘤 硫 陆 遛 琉 榴 浏 碌 绺 馏 鎏 熘 骝 旒 镏 锍 鹨
lo 咯
long 龙 隆 弄 笼 拢 聋 陇 垄 珑 胧 泷 垅 窿 栊 咙 茏 砻 癃
lou 楼 喽 漏 露 搂 娄 瘘 陋 篓 镂 蒌 耧 蝼 偻 髅 嵝
lu 路 陆 录 鲁 露 卢 炉 鹿 禄 璐 芦 卤 麓 庐 鹭 噜 颅 虏 潞 掳 戮 撸 泸 橹 碌 漉 绿 赂 渌 逯 鲈 鸬 垆 氇 舻 辂 胪 辘 六 栌 镥 簏 轳
luan 乱 卵 栾 鸾 峦 銮 滦 挛 孪 娈 脔
lue 略 掠 锊
lun 论 轮 伦 纶 仑 抡 沦 囵
luo 罗 落 洛 咯 裸 骆 络 萝 螺 摞 锣 珞 箩 骡 雒 椤 逻 倮 烙 镙 蠃 猡 捋 泺 瘰 荦 漯 猓 脶 跞 硌
lv 率 绿 吕 铝 驴 旅 律 屡 氯 履 滤 虑 侣 缕 捋 闾 褛 榈 偻 膂 稆
m 呒
ma 吗 嘛 马 妈 骂 码 麻 玛 抹 么 麽 杩 蟆 蚂 犸 摩
mai 买 卖 麦 埋 迈 脉 劢 唛 霾 荬
man 慢 满 蛮 曼 漫 瞒 蔓 螨 熳 幔 鳗 谩 馒 缦 颟 墁 镘 埋 鞔
mang 忙 盲 芒 莽 茫 蟒 氓 漭 邙 硭
mao 毛 猫 冒 茂 帽 茅 矛 貌 贸 卯 锚 懋 铆 昴 旄 茆 瑁 峁 髦 耄 牦 袤 泖 蟊 瞀 蝥
me 么 麽
mei 没 每 美 梅 妹 煤 眉 酶 枚 媚 霉 媒 玫 镁 魅 昧 寐 湄 莓 袂 楣 浼 嵋 糜 鹛 镅 猸
men 们 门 闷 焖 扪 懑 鞔 钔
meng 梦 猛 蒙 孟 盟 萌 锰 懵 檬 朦 勐 虻 蠓 甍 瞢 礞 艋 蜢 氓 艨
mi 米 迷 密 咪 蜜 秘 谜 弥 觅 眯 靡 糜 醚 祢 幂 宓 泌 蘼 谧 弭 芈 汨 嘧 麋 脒 汩 縻 敉 猕
mian 面 免 棉 眠 绵 缅 勉 冕 眄 沔 腼 娩 湎 渑
miao 秒 苗 妙 庙 喵 瞄 描 淼 渺 缪 邈 藐 缈 鹋 眇 杪
mie 咩 灭 乜 蔑 篾 蠛
min 民 敏 闵 闽 珉 抿 泯 皿 岷 悯 愍 缗 玟 黾 苠 鳘
ming 名 明 命 鸣 铭 冥 茗 溟 螟 暝 瞑 酩
miu 缪 谬
mo 莫 摸 魔 末 膜 磨 模 墨 抹 摩 默 没 沫 陌 漠 馍 茉 摹 麽 谟 蘑 殁 寞 脉 蓦 么 嫫 耱 嬷 貘 貊 秣 镆 冒 万 瘼 嘿
mou 某 谋 眸 牟 哞 侔 鍪 蛑 缪
mu 木 母 目 亩 穆 墓 姆 慕 牧 幕 暮 沐 募 钼 睦 牡 牟 拇 模 苜 呒 仫 坶 毪 姥
n 嗯 唔
na 那 拿 哪 纳 娜 呐 钠 捺 衲 肭 镎
nai 乃 奶 耐 奈 萘 氖 鼐 柰 艿 佴
nan 男 难 南 喃 楠 囡 腩 囝 赧 蝻
nang 囊 囔 馕 曩 攮
nao 闹 脑 挠 恼 孬 瑙 呶 淖 铙 垴 猱 蛲 硇
ne 呢 哪 呐 讷
nei 内 那 馁 哪
nen 嫩 恁
neng 能
ng 嗯 唔
ni 你 拟 尼 呢 泥 妮 腻 逆 倪 昵 匿 霓 溺 睨 铌 旎 坭 鲵 怩 伲 猊
nian 年 念 粘 廿 捻 黏 碾 蔫 撵 拈 辇 辗 鲇 鲶 埝
niang 娘 酿
niao 鸟 尿 嬲 脲 袅 溺 茑
nie 捏 聂 涅 镍 孽 乜 颞 啮 嗫 蘖 蹑 镊 臬 摄 陧
nin 您
ning 宁 凝 拧 柠 甯 佞 咛 狞 泞 聍
niu 牛 妞 扭 纽 钮 拗 忸 狃
nong 弄 农 侬 浓 脓 哝
nou 耨
nu 怒 奴 努 弩 驽 胬 孥 帑
nuan 暖
nue 虐 疟
nuo 诺 挪 喏 糯 傩 懦 锘 搦 娜
nv 女 钕 衄 恧
o 哦 噢 喔
ou 偶 欧 藕 呕 鸥 殴 耦 瓯 沤 区 怄 讴
pa 怕 爬 帕 趴 啪 扒 耙 琶 葩 杷 筢 钯
pai 拍 派 排 牌 哌 湃 徘 俳 迫 蒎
pan 盘 潘 判 盼 攀 畔 叛 磐 番 泮 蟠 胖 爿 袢 襻 拚 蹒
pang 胖 旁 庞 滂 逄 乓 彷 膀 磅 螃 耪
pao 跑 泡 抛 炮 袍 刨 疱 庖 咆 狍 匏 脬
pei 陪 配 赔 培 佩 裴 呸 沛 胚 辔 霈 醅 旆 帔 锫
pen 喷 盆 湓
peng 碰 彭 鹏 捧 朋 棚 蓬 烹 硼 澎 砰 膨 篷 嘭 堋 怦 抨 蟛
pi 皮 批 屁 披 脾 劈 匹 癖 坯 辟 疲 痞 丕 啤 毗 僻 譬 噼 圮 铍 邳 陂 霹 琵 蜱 罴 媲 鼙 仳 淠 甓 枇 裨 庀 砒 郫 纰 陴 埤 蚍 貔 疋 睥 否
pian 片 篇 骗 偏 便 翩 骈 谝 扁 胼 蹁 犏
piao 票 飘 漂 朴 嫖 瞟 瓢 剽 缥 殍 嘌 螵 骠 莩
pie 撇 瞥 丿 苤 氕
pin 品 拼 频 贫 聘 嫔 颦 姘 拚 牝 榀
ping 平 凭 评 瓶 屏 萍 坪 苹 娉 乒 枰 鲆 俜
po 破 坡 颇 婆 泼 迫 魄 泊 珀 粕 皤 叵 鄱 陂 钋 泺 朴 笸 钷 繁
pou 剖 掊 裒
pu 普 铺 扑 谱 浦 蒲 朴 噗 瀑 仆 葡 璞 圃 濮 埔 溥 曝 莆 菩 脯 堡 蹼 氆 镨 匍 暴 镤
qi 其 起 期 气 器 七 齐 奇 骑 妻 启 旗 企 棋 漆 弃 琪 琦 岂 戚 祁 汽 绮 欺 契 泣 祈 砌 祺 淇 柒 崎 栖 乞 岐 麒 脐 歧 鳍 凄 畦 亓 骐 杞 沏 耆 迄 圻 嘁 讫 颀 憩 欹 芪 綦 葺 萁 蛴 桤 汔 蕲 碛 蹊 槭 荠 蜞 屺 萋 芑 俟 亟 稽 缉
qia 掐 恰 洽 卡 髂 葜 袷
qian 钱 前 千 签 欠 浅 牵 迁 潜 倩 铅 谦 乾 茜 遣 黔 嵌 纤 钳 仟 歉 骞 芊 虔 芡 谴 钎 堑 阡 悭 褰 佥 钤 搴 扦 箝 荨 缱 愆 慊 掮 肷 椠 岍 犍
qiang 强 抢 枪 墙 腔 呛 羌 蔷 羟 炝 锵 樯 嫱 戗 戕 镪 跄 蜣 襁 锖
qiao 桥 敲 巧 乔 瞧 翘 俏 窍 侨 撬 鞘 樵 悄 跷 谯 峭 愀 锹 橇 壳 荞 峤 憔 诮 劁 硗 鞒 缲 雀
qie 且 切 妾 窃 茄 怯 惬 锲 箧 挈 郄 趄 慊 伽
qin 亲 秦 琴 勤 钦 沁 侵 寝 禽 覃 芹 擒 嗪 衾 噙 芩 溱 揿 吣 檎 廑 螓 锓 矜
qing 请 清 情 轻 青 庆 晴 倾 卿 氢 擎 氰 顷 苘 磬 箐 罄 黥 亲 謦 檠 圊 蜻 鲭 綮
qiong 穷 琼 穹 邛 茕 蛩 跫 銎 筇
qiu 球 求 秋 邱 丘 裘 囚 仇 糗 泅 酋 虬 遒 楸 逑 鳅 湫 俅 巯 犰 赇 蚯 龟 蝤 鼽
qu 去 区 取 曲 娶 屈 渠 趋 趣 驱 祛 瞿 蛆 躯 龋 衢 觑 黢 麴 阒 蘧 璩 诎 氍 蕖 朐 劬 蛐 彡 岖 鸲 蠼 癯 磲 苣
quan 全 权 圈 劝 泉 犬 拳 券 荃 醛 蜷 铨 犭 诠 绻 颧 筌 痊 悛 鬈 辁 畎
que 却 缺 确 雀 阙 瘸 鹊 阕 炔 榷 悫
qun 群 裙 逡 麇
ran 然 染 燃 冉 髯 苒 蚺
rang 让 嚷 壤 瓤 攘 穰 禳
rao 绕 饶 扰 桡 娆 荛
re 热 惹 喏
ren 人 任 忍 认 仁 刃 韧 壬 仞 妊 稔 荏 纫 轫 衽 葚 饪
reng 仍 扔
ri 日
rong 荣 容 融 蓉 溶 绒 榕 熔 戎 茸 嵘 冗 蝾 肜 狨
rou 肉 柔 揉 糅 蹂 鞣
ru 如 入 乳 汝 儒 茹 辱 濡 孺 褥 蠕 嚅 襦 洳 溽 铷 缛 蓐 薷 颥
ruan 软 阮 朊
rui 瑞 锐 睿 蕊 芮 蕤 蚋 枘
run 润 闰
ruo 若 弱 偌 箬
sa 撒 萨 洒 仨 卅 飒 脎 挲
sai 赛 塞 噻 腮 鳃
san 三 散 伞 叁 彡 糁 馓 毵
sang 桑 丧 嗓 搡 颡 磉
sao 扫 骚 嫂 搔 臊 瘙 缫 埽 鳋 缲
se 色 瑟 涩 塞 啬 铯 穑
sen 森
seng 僧
sha 啥 杀 傻 沙 砂 纱 煞 莎 刹 厦 鲨 痧 霎 裟 铩 唼 歃 杉 挲 嗄
shai 晒 筛 色 酾 骰
shan 山 删 闪 善 衫 扇 珊 杉 陕 擅 栅 姗 疝 膳 煽 汕 鳝 缮 跚 单 膻 掸 赡 苫 骟 讪 蟮 嬗 剡 芟 彡 钐 鄯 潸 禅 舢 埏
shang 上 商 伤 尚 赏 殇 裳 熵 觞 墒 晌 绱 垧 汤
shao 少 烧 稍 邵 绍 勺 哨 梢 韶 捎 芍 劭 苕 杓 召 蛸 潲 艄 筲 鞘
she 设 社 射 蛇 舍 摄 舌 涉 佘 奢 赦 赊 慑 畲 折 麝 歙 厍 滠 揲 猞
shei 谁
shen 神 深 沈 身 甚 申 肾 伸 审 什 慎 渗 谂 婶 砷 参 绅 哂 莘 呻 蜃 诜 矧 糁 胂 娠 椹 渖 葚
sheng 生 省 声 升 胜 盛 圣 剩 绳 晟 笙 牲 甥 乘 嵊 眚 渑
shi 是 时 事 使 市 式 试 石 十 室 师 诗 食 史 世 实 施 视 氏 士 湿 失 识 饰 始 屎 势 适 尸 仕 拾 示 释 似 逝 狮 誓 侍 嗜 驶 蚀 矢 什 拭 虱 噬 匙 恃 柿 礻 弑 谥 轼 峙 舐 豕 莳 铈 筮 蓍 殖 埘 炻 鲺 螫 鲥 贳 酾 嘘
shou 收 手 受 首 瘦 守 售 兽 寿 授 熟 狩 绶 艏
shu 书 数 树 输 属 熟 术 舒 鼠 叔 淑 束 疏 署 述 竖 俞 蜀 梳 孰 殊 姝 恕 赎 暑 漱 薯 墅 枢 庶 抒 曙 戍 澍 蔬 塾 黍 丨 倏 纾 菽 沭 沐 殳 秫 疋 腧 摅 毹
shua 刷 耍 唰
shuai 帅 甩 摔 衰 率 蟀
shuan 栓 拴 涮 闩
shuang 爽 双 霜 孀 泷
shui 谁 水 睡 税 说
shun 顺 舜 瞬 吮
shuo 说 硕 朔 烁 数 铄 槊 搠 妁 蒴
si 死 四 思 斯 似 司 丝 寺 私 撕 肆 巳 嗣 饲 祀 食 泗 厮 厶 嘶 俟 伺 锶 驷 姒 汜 耜 笥 兕 咝 澌 缌 鸶 蛳
song 送 宋 松 颂 诵 耸 嵩 怂 讼 淞 崧 菘 悚 竦 凇 忪
sou 搜 艘 叟 馊 嗖 嗽 薮 擞 溲 螋 飕 瞍 嗾 锼
su 素 苏 速 俗 诉 宿 酥 塑 粟 肃 溯 夙 愫 稣 谡 僳 涑 簌 嗉 蔌 缩 觫
suan 算 酸 蒜 狻
sui 岁 随 虽 遂 碎 穗 隋 髓 绥 睢 隧 祟 邃 燧 眭 濉 尿 谇 荽
sun 孙 损 笋 隼 荪 榫 飧 狲
suo 所 锁 索 缩 嗦 唆 莎 梭 琐 娑 蓑 羧 嗍 挲 桫 睃 唢
ta 他 她 它 塔 踏 塌 沓 榻 蹋 铊 挞 獭 闼 溻 遢 趿 鳎 拓 漯 嗒
tai 太 台 泰 抬 胎 态 钛 苔 肽 汰 邰 骀 酞 薹 呔 跆 鲐 炱
tan 谈 弹 探 谭 贪 坛 叹 摊 坦 碳 痰 潭 滩 炭 檀 瘫 毯 昙 钽 澹 坍 覃 郯 袒 忐 锬
tang 汤 唐 堂 糖 趟 躺 烫 塘 棠 淌 倘 膛 溏 镗 搪 樘 瑭 傥 耥 螳 铴 醣 帑 羰 螗 惝
tao 套 逃 陶 涛 讨 桃 淘 掏 韬 滔 绦 焘 洮 丶 萄 饕 啕 鼗 叨
te 特 忒 忑 慝 铽
tei 忒
teng 疼 腾 藤 滕 誊
ti 提 体 题 踢 替 梯 剃 蹄 啼 剔 缇 涕 锑 屉 惕 悌 倜 鹈 醍 嚏 逖 绨 荑 裼
tian 天 田 填 添 甜 舔 恬 钿 忝 阗 殄 腆 掭 畋 佃
tiao 条 跳 调 挑 眺 苕 迢 蜩 佻 窕 粜 龆 祧 笤 髫 鲦
tie 贴 帖 铁 萜 餮 揲
ting 听 挺 停 厅 庭 亭 婷 廷 汀 艇 霆 烃 梃 葶 蜓 町 铤 莛
tong 同 通 痛 铜 童 桶 统 筒 捅 桐 瞳 彤 佟 酮 砼 潼 仝 恸 侗 嗵 僮 峒 茼 垌
tou 头 投 偷 透 骰 钭
tu 图 土 吐 涂 兔 突 徒 凸 途 屠 秃 荼 菟 钍 堍 酴
tuan 团 湍 疃 抟 彖
tui 退 推 腿 褪 忒 颓 蜕 煺
tun 吞 屯 臀 囤 豚 氽 暾 饨 褪
tuo 托 拖 脱 拓 陀 妥 坨 驼 驮 砣 沱 唾 佗 庹 乇 铊 橐 椭 箨 鸵 柁 柝 鼍 魄 跎 酡
wa 哇 挖 瓦 娃 蛙 袜 洼 娲 佤 腽
wai 外 歪 崴
wan 玩 万 完 晚 碗 湾 弯 丸 婉 腕 挽 宛 皖 蔓 绾 顽 烷 剜 琬 菀 脘 纨 蜿 惋 莞 畹 豌 芄
wang 网 王 往 忘 望 汪 旺 亡 妄 枉 罔 惘 魍 辋
wei 为 未 位 喂 味 微 伟 维 威 魏 胃 卫 委 唯 围 韦 薇 伪 尾 谓 惟 危 炜 玮 蔚 纬 慰 畏 苇 违 巍 尉 渭 萎 煨 偎 囗 帷 圩 葳 痿 桅 帏 潍 猥 娓 隗 洧 嵬 隈 逶 闱 沩 韪 猬 艉 涠 遗 诿 崴 鲔 軎
wen 问 文 温 稳 闻 吻 纹 雯 蚊 汶 瘟 刎 玟 蕴 紊 璺 阌
weng 翁 瓮 嗡 蓊 蕹
wo 我 喔 窝 握 卧 沃 硪 涡 倭 渥 蜗 肟 斡 幄 挝 龌 莴
wu 无 五 唔 吴 物 吾 舞 武 屋 误 乌 雾 勿 伍 务 午 悟 捂 巫 污 呜 毋 戊 邬 钨 兀 坞 晤 梧 芜 诬 侮 忤 妩 婺 鹜 蜈 仵 骛 庑 寤 焐 於 怃 圬 痦 鼯 芴 鋈 阢 杌 亡 鹉 迕 牾 恶
xi 系 西 洗 戏 喜 细 吸 希 溪 锡 息 兮 熙 席 惜 稀 习 夕 袭 曦 昔 悉 膝 析 奚 玺 硒 隙 熄 腊 嘻 禧 烯 汐 栖 犀 嬉 徙 羲 熹 茜 晰 铣 浠 媳 矽 皙 僖 郗 醯 蜥 觋 淅 唏 檄 翕 牺 舄 屣 蹊 粞 隰 葸 欷 饩 螅 蟋 舾 阋 禊 穸 樨 菥 歙 裼 蓰 鼷
xia 下 夏 吓 瞎 虾 霞 侠 峡 厦 辖 匣 狭 暇 呷 遐 瑕 狎 黠 罅 硖 柙 唬
xian 先 线 县 现 闲 仙 显 嫌 贤 限 鲜 险 咸 弦 献 陷 宪 馅 掀 腺 衔 娴 见 纤 羡 冼 酰 涎 舷 祆 藓 痫 霰 蚬 籼 岘 苋 铣 暹 锨 跣 跹 氙 彡 鹇 莶 洗 筅 燹 猃
xiang 想 向 像 象 相 香 项 乡 箱 响 祥 湘 翔 巷 享 详 镶 厢 襄 橡 飨 饷 缃 骧 降 芗 庠 葙 鲞 蟓
xiao 小 笑 晓 肖 校 萧 消 孝 销 效 啸 筱 削 箫 霄 潇 宵 硝 枭 逍 骁 嚣 绡 哮 哓 魈 淆 崤 蛸 枵
xie 写 些 谢 鞋 邪 斜 携 协 蟹 歇 泻 血 卸 泄 屑 挟 蝎 胁 谐 械 偕 燮 懈 榭 楔 撷 亵 缬 契 解 邂 勰 绁 躞 獬 廨 薤 瀣 渫 叶 榍 颉
xin 新 心 信 欣 馨 鑫 辛 芯 锌 薪 昕 歆 忻 莘 衅 囟 镡 寻
xing 行 性 型 星 姓 醒 兴 形 幸 刑 邢 杏 腥 荇 惺 猩 硎 擤 省 饧 悻 陉 荥
xiong 熊 兄 雄 胸 凶 匈 芎 汹
xiu 修 秀 休 绣 袖 羞 嗅 锈 溴 宿 朽 岫 咻 貅 庥 馐 髹 鸺 臭
xu 需 须 徐 许 虚 续 旭 序 恤 嘘 叙 蓄 绪 絮 胥 墟 煦 戌 婿 吁 圩 栩 畜 勖 诩 顼 盱 酗 浒 蓿 溆 醑 糈 砉 洫
xuan 选 玄 轩 宣 悬 旋 炫 萱 璇 喧 眩 癣 绚 铉 暄 煊 漩 渲 泫 儇 楦 谖 券 县 镟 揎 碹 痃
xue 学 血 雪 薛 穴 靴 削 谑 鳕 踅 噱 泶
xun 寻 讯 训 熏 薰 勋 巡 逊 循 迅 旬 询 荀 巽 驯 汛 洵 浚 殉 浔 徇 埙 蕈 鲟 恂 醺 曛 窨 峋 獯 郇 荨
ya 呀 丫 压 亚 牙 雅 押 鸭 芽 娅 崖 哑 涯 吖 鸦 伢 衙 轧 蚜 垭 氩 桠 讶 琊 痖 睚 砑 迓 岈 揠 疋
yan 眼 烟 演 言 严 燕 盐 岩 沿 颜 炎 艳 研 延 妍 彦 雁 验 焉 阎 咽 宴 闫 掩 厌 焰 晏 嫣 淹 衍 砚 焱 堰 檐 阉 琰 鄢 筵 腌 偃 恹 谚 蜒 滟 奄 魇 俨 谳 湮 酽 郾 胭 阏 芫 厣 兖 赝 崦 唁 剡 餍 菸 鼹 罨 铅 埏 殷 阽
yang 样 杨 养 阳 羊 洋 扬 痒 氧 央 仰 漾 秧 佯 殃 恙 炀 鞅 泱 疡 徉 鸯 烊 蛘 怏
yao 要 药 咬 腰 姚 妖 摇 耀 邀 尧 遥 瑶 窑 幺 曜 爻 谣 舀 夭 钥 吆 杳 肴 鹞 侥 鳐 窈 徭 繇 崾 珧 疟 么 铫 轺 约 陶
ye 也 页 叶 业 夜 野 耶 液 爷 冶 椰 烨 晔 噎 曳 掖 咽 谒 腋 邺 靥 揶 铘 邪 拽
yi 一 以 已 亿 易 亦 伊 意 依 衣 义 宜 仪 乙 益 医 矣 逸 异 艺 翼 译 移 怡 尾 壹 毅 疑 忆 倚 议 姨 咦 遗 夷 奕 溢 抑 颐 椅 裔 役 邑 蚁 懿 驿 谊 弋 轶 贻 翊 漪 疫 彝 胰 弈 沂 佚 揖 屹 羿 咿 诣 翌 熠 翳 绎 刈 诒 苡 镱 噫 挹 臆 薏 埸 嶷 迤 猗 圯 铱 艾 悒 缢 怿 饴 镒 旖 呓 钇 峄 瘗 殪 佾 荑 劓 痍 舣 黟 癔 肄 蜴 眙 仡 酏 嗌 蛇
yin 因 引 银 音 印 阴 饮 尹 隐 淫 殷 吟 瘾 胤 茵 荫 寅 垠 铟 龈 姻 洇 蚓 喑 霪 夂 鄞 氤 茚 窨 吲 堙 狺 湮 夤
ying 应 赢 英 硬 影 营 迎 鹰 盈 颖 映 莹 樱 瑛 婴 蝇 莺 瀛 滢 缨 萦 嬴 萤 郢 颍 荧 楹 璎 膺 茔 瘿 蓥 罂 鹦 潆 嘤 撄 媵 荥
yo 哟 唷
yong 用 永 勇 拥 涌 咏 泳 雍 庸 蛹 佣 甬 俑 慵 镛 壅 痈 邕 墉 踊 鳙 饔 臃 恿 喁
you 有 又 由 油 游 友 右 优 幽 尤 忧 幼 犹 邮 佑 悠 呦 诱 铀 釉 酉 疣 柚 攸 囿 鼬 尢 侑 猷 宥 莜 蚴 铕 卣 牖 黝 鱿 莠 莸 蚰 繇 蝤 蝣
yu 与 于 鱼 雨 玉 欲 余 语 宇 遇 羽 域 愈 预 浴 予 於 御 育 逾 渝 喻 郁 裕 瑜 俞 虞 愚 禹 渔 豫 淤 娱 钰 誉 狱 毓 寓 煜 峪 馀 榆 昱 瘀 屿 隅 舆 妤 芋 吁 谕 愉 聿 驭 盂 熨 鹆 迂 欤 庾 腴 阈 禺 萸 谀 鬻 嵛 觎 鹬 竽 纡 圉 妪 俣 雩 狳 燠 龉 圄 揄 饫 窳 臾 舁 瘐 尉 窬 蜮 蝓 伛 蔚 丿 喁 谷 蓣 菸
yuan 元 远 原 源 员 园 院 愿 圆 袁 缘 苑 怨 媛 冤 渊 援 猿 垣 沅 鸢 鸳 塬 辕 瑗 爰 垸 鼋 芫 掾 圜 橼 螈 箢 眢
yue 月 越 约 曰 岳 悦 粤 跃 阅 乐 说 栎 钺 瀹 樾 哕 龠 刖 钥
yun 晕 云 运 韵 芸 孕 允 匀 蕴 昀 耘 筠 陨 熨 韫 愠 恽 殒 酝 郧 氲 郓 纭 狁 员
za 咋 砸 杂 匝 扎 咂 拶
zai 在 再 载 仔 宰 哉 栽 灾 崽 甾
zan 咱 赞 暂 攒 簪 瓒 昝 錾 趱 拶 糌
zang 脏 藏 葬 臧 赃 驵 奘
zao 早 造 遭 澡 糟 燥 灶 枣 藻 噪 皂 凿 躁 蚤 唣
ze 则 泽 责 择 仄 啧 咋 赜 帻 昃 舴 箦 迮 侧
zei 贼
zen 怎 谮
zeng 曾 增 赠 憎 综 甑 缯 罾 锃
zha 炸 扎 渣 闸 乍 眨 札 诈 榨 咋 轧 喳 吒 铡 揸 查 柞 咤 栅 楂 砟 痄 蚱 哳 齄 喋 蜡
zhai 摘 宅 窄 债 斋 寨 翟 砦 哜 择 瘵 侧
zhan 站 占 战 展 斩 沾 詹 粘 蘸 盏 湛 栈 瞻 毡 绽 颤 辗 旃 崭 谵 搌
zhang 张 涨 长 章 帐 掌 账 杖 仗 胀 丈 障 彰 璋 樟 漳 嶂 瘴 蟑 幛 獐 鄣 仉 嫜
zhao 找 照 赵 招 着 兆 朝 昭 罩 召 诏 肇 钊 沼 棹 爪 啁 笊 嘲
zhe 这 着 者 折 哲 遮 浙 辙 褶 蔗 辄 乇 蛰 锗 蜇 谪 赭 柘 摺 磔 螫 夂 鹧
zhei 这
zhen 真 镇 针 阵 震 振 珍 枕 帧 朕 贞 甄 臻 诊 祯 桢 疹 斟 侦 圳 榛 赈 箴 砧 轸 鸩 缜 蓁 胗 浈 稹 畛 椹 溱
zheng 正 整 证 郑 挣 争 症 征 政 蒸 睁 铮 筝 怔 峥 拯 诤 钲 狰 丁
zhi 之 只 至 值 指 知 直 制 纸 治 志 支 致 智 质 置 止 枝 汁 职 芝 执 植 脂 织 痣 滞 芷 掷 酯 址 旨 肢 趾 痔 稚 炙 吱 侄 徵 挚 秩 栀 殖 雉 祗 郅 峙 跖 窒 祉 枳 帜 彘 豸 陟 咫 桎 栉 卮 帙 蛭 贽 忮 摭 胝 骘 蜘 鸷 轵 絷 觯 黹 膣 埴 踯 踬 氏 轾 识
zhong 中 种 重 钟 仲 众 忠 终 肿 冢 衷 盅 锺 踵 夂 螽 舯 忪
zhou 周 州 粥 洲 轴 舟 咒 皱 肘 昼 骤 宙 绉 纣 胄 诌 帚 酎 妯 籀 碡 繇 啁 荮
zhu 住 猪 主 朱 祝 著 煮 注 竹 驻 珠 助 诸 柱 逐 株 筑 铸 烛 诛 贮 渚 竺 洙 嘱 蛛 拄 蛀 箸 伫 铢 潴 茱 侏 瞩 苎 炷 邾 翥 杼 褚 瘃 躅 麈 丶 槠 术 疰 橥 舳 属
zhua 抓 爪 挝
zhuai 拽
zhuan 转 赚 专 砖 传 撰 篆 馔 啭 颛
zhuang 装 状 庄 撞 壮 妆 桩 幢 僮 奘 戆
zhui 追 坠 缀 锥 椎 赘 骓 隹 惴 缒
zhun 准 肫 谆 窀 屯
zhuo 着 卓 桌 捉 浊 拙 灼 啄 酌 濯 焯 镯 斫 擢 倬 茁 琢 著 涿 浞 诼 禚 缴
zi 子 字 自 紫 资 仔 兹 姿 梓 籽 滋 渍 孜 姊 缁 咨 呲 恣 趑 吱 訾 眦 淄 鲻 滓 笫 谘 龇 髭 赀 耔 孳 秭 辎 茈 嵫 粢 锱 觜
zong 总 宗 纵 踪 棕 粽 综 鬃 腙 偬 枞
zou 走 邹 揍 奏 诹 驺 陬 鄹 鲰 楱
zu 组 租 足 族 祖 阻 卒 俎 诅 镞 菹
zuan 钻 赚 攥 纂 缵 躜
zui 最 嘴 罪 醉 咀 蕞 觜
zun 尊 遵 樽 鳟 撙
zuo 做 作 坐 左 座 佐 昨 唑 琢 祚 嘬 凿 酢 怍 柞 阼 笮 胙 撮
a'a 啊啊
a'la 阿拉
a'li 阿里
a'mi 阿弥
a'yi 阿姨
ai'chi 爱吃
ai'de 爱的
ai'dou 爱豆
ai'guo 爱国
ai'hao 爱好
ai'hu 爱护
ai'ji 埃及
ai'mei 暧昧
ai'ni 爱你
ai'qing 爱情
ai'ren 爱人 矮人
ai'shang 爱上
ai'ta 爱她 爱他
ai'wo 爱我
ai'xin 爱心
ai'ya 哎呀
ai'zhe 爱着
ai'zheng 癌症
an'an 暗暗 安安
an'ding 安定
an'fu 安抚
an'hei 暗黑
an'hui 安徽
an'jian 按键 案件
an'jie 按揭
an'jing 安静
an'li 案例 安利
an'lian 暗恋
an'men 俺们
an'mo 按摩
an'na 安娜
an'ning 安宁
an'niu 按钮
an'pai 安排
an'quan 安全
an'shi 暗示 按时
an'wei 安慰
an'xia 按下
an'xin 安心 安信
an'yi 安逸
an'ying 暗影
an'zhao 按照
an'zhi 安置
an'zhu 按住
an'zhuang 安装
an'zhuo 安卓
an'zi 案子
ang'gui 昂贵
ao'di 奥迪
ao'man 傲慢
ao'men 澳门
ao'ye 熬夜
ao'yun 奥运
ao'zhou 澳洲
ba'ba 爸爸
ba'da 八大
ba'dao 霸道
ba'ge 八个
ba'gua 八卦
ba'he 八核
ba'kong 把控
ba'le 罢了
ba'li 巴黎
ba'ma 爸妈
ba'ni 把你
ba'nian 八年
ba'qian 八千 把钱
ba'ren 把人
ba'sa 巴萨
ba'shi 巴士
ba'shou 把手
ba'ta 把他 把它 把她
ba'wang 霸王
ba'wo 把我 把握
ba'xi 把戏 巴西
ba'yue 八月
ba'zhe 把这
bai'bai 拜拜 白白
bai'cai 白菜
bai'chi 白痴
bai'du 百度
bai'fang 拜访 摆放
bai'he 百合
bai'huo 百货
bai'jiu 白酒
bai'ling 白领
bai'nian 拜年 百年
bai'piao 白嫖
bai'ren 白人 拜仁
bai'se 白色
bai'tian 白天 百天
bai'tuo 拜托 摆脱
bai'wan 百万
bai'xing 百姓
bai'yin 白银
bai'yuan 百元
bai'yun 白云
bai'zai 摆在
ban'an 办案
ban'ben 版本
ban'bu 颁布
ban'cai 板材
ban'che 班车
ban'dao 搬到 半岛
ban'de 办的 般的
ban'deng 板凳
ban'fa 办法 颁发
ban'ge 半个
ban'gong 办公
ban'hao 办好
ban'ji 班级
ban'jia 搬家
ban'jiang 颁奖
ban'jing 半径
ban'kuai 板块 版块
ban'li 办理 班里
ban'lv 伴侣
ban'mian 版面
ban'nian 半年
ban'qian 搬迁
ban'quan 版权
ban'shang 班上
ban'shi 办事
ban'sui 伴随
ban'tian 半天
ban'xue 办学
ban'yan 扮演
ban'ye 半夜
ban'yue 半月
ban'yun 搬运
ban'zhang 班长
ban'zhu 版主 斑竹
ban'zhuan 搬砖
ban'zi 板子 班子
ban'zou 伴奏
bang'bang 帮帮
bang'dan 榜单
bang'dao 帮到
bang'ding 绑定
bang'jia 绑架
bang'mang 帮忙
bang'ni 帮你 邦尼
bang'qiu 棒球
bang'ta 帮他 帮她
bang'wan 傍晚
bang'wo 帮我
bang'yang 榜样
bang'zhu 帮助
bang'zi 棒子
bao'an 保安 报案
bao'ban 报班
bao'bao 宝宝 包包 抱抱
bao'bei 宝贝
bao'biao 报表
bao'chi 保持
bao'chou 报酬
bao'cun 保存
bao'cuo 报错
bao'dan 保单
bao'dao 报道 报到 报导
bao'di 保底
bao'die 暴跌
bao'e 保额
bao'fa 爆发
bao'fei 报废
bao'feng 暴风
bao'fu 报复 包袱
bao'gang 宝钢
bao'gao 报告
bao'guan 保管 报关
bao'guang 曝光
bao'gui 宝贵
bao'guo 包裹
bao'han 包含
bao'he 饱和
bao'hu 保护
bao'jia 报价
bao'jian 保健
bao'jing 报警
bao'kan 报刊
bao'kao 报考
bao'kuan 爆款
bao'kuo 包括
bao'le 报了
bao'li 暴力 暴利
bao'liu 保留
bao'lu 暴露 报录
bao'luo 包罗
bao'ma 宝马
bao'man 饱满
bao'mi 保密
bao'ming 报名
bao'mu 保姆
bao'qian 抱歉
bao'rong 包容
bao'she 报社
bao'shi 保湿 宝石
bao'shou 保守
bao'song 报送
bao'wei 包围 保卫
bao'xian 保险
bao'xiao 报销
bao'xiu 保修
bao'xue 暴雪
bao'yan 保研
bao'yang 保养
bao'you 包邮 保佑
bao'yu 暴雨 宝玉
bao'yuan 抱怨
bao'yue 包月
bao'zang 宝藏
bao'zha 爆炸
bao'zhang 保障 暴涨
bao'zhe 抱着
bao'zheng 保证
bao'zhi 报纸
bao'zhong 保重
bao'zhu 保住 抱住
bao'zhuang 包装
bao'zi 包子
bei'ai 悲哀
bei'an 备案
bei'bao 背包
bei'bei 贝贝
bei'bu 北部
bei'can 悲惨
bei'da 北大 被打
bei'dao 被盗
bei'de 背的
bei'dong 被动
bei'fa 被罚
bei'fang 北方
bei'fen 备份
bei'feng 被封
bei'fu 背负
bei'gao 被告
bei'guan 悲观
bei'guo 背锅
bei'hai 北海
bei'hou 背后
bei'jing 北京 背景
bei'ju 悲剧
bei'kao 备考
bei'le 背了
bei'ma 被骂 北马
bei'mei 北美
bei'mian 背面
bei'ni 被你
bei'ou 北欧
bei'pan 背叛 被判
bei'pian 被骗
bei'po 被迫
bei'ren 被人 北人
bei'sha 被杀
bei'shang 悲伤 背上
bei'shou 备受
bei'shu 背书
bei'si 贝斯
bei'song 背诵 北宋
bei'ta 被他
bei'wan 背完
bei'wo 被我
bei'ying 背影
bei'yong 备用
bei'zhan 备战
bei'zhe 背着
bei'zhu 备注
bei'zi 杯子 被子 辈子
ben'an 本案
ben'ban 本版
ben'bao 本报
ben'ben 本本
ben'bo 奔波
ben'bu 本部
ben'chi 奔驰
ben'ci 本次
ben'dan 笨蛋
ben'di 本地
ben'guo 本国
ben'ji 本机
ben'jie 本届
ben'jin 本金
ben'jiu 本就
ben'ke 本科
ben'lai 本来
ben'ling 本领
ben'neng 本能
ben'pao 奔跑
ben'pian 本片
ben'qi 本期
ben'qian 本钱
ben'ren 本人
ben'se 本色
ben'shen 本身
ben'shi 本事 本市
ben'shu 本书
ben'teng 奔腾
ben'ti 本体
ben'tian 本田
ben'tu 本土
ben'wang 本网
ben'wen 本文
ben'xiang 本想
ben'xiao 本校
ben'xing 本性
ben'yue 本月
ben'zhan 本站
ben'zhe 奔着 本着
ben'zhi 本质
ben'zhou 本周
ben'zi 本子
ben'zuo 本座
beng'kui 崩溃
bi'bei 必备
bi'ci 彼此
bi'de 逼得
bi'ding 必定
bi'duan 弊端
bi'dui 比对
bi'er 比尔
bi'fang 比方
bi'fen 比分
bi'ge 逼格
bi'he 闭合
bi'hua 笔画
bi'ji 笔记
bi'jiang 必将
bi'jiao 比较
bi'jin 逼近
bi'jing 毕竟
bi'kai 避开
bi'li 比例
bi'lv 比率
bi'mian 避免
bi'ni 比你
bi'po 逼迫
bi'qi 比起
bi'ran 必然
bi'ru 比如
bi'sai 比赛
bi'shi 笔试 鄙视
bi'shou 匕首
bi'ta 比他
bi'wo 比我
bi'xia 笔下 陛下
bi'xu 必须 必需
bi'yan 鼻炎
bi'yao 必要
bi'ye 毕业
bi'you 必有
bi'yu 比喻
bi'zhe 逼着 笔者
bi'zhi 壁纸
bi'zhong 比重
bi'zi 鼻子
bian'bu 遍布
bian'cheng 变成 编程
bian'da 变大
bian'de 变得 变的
bian'di 贬低
bian'dong 变动
bian'fu 蝙蝠
bian'ge 变个 变革 边个
bian'geng 变更
bian'hao 编号
bian'hua 变化
bian'huan 变换
bian'hui 便会
bian'ji 编辑
bian'jie 便捷 边界
bian'jing 边境
bian'ju 编剧
bian'ke 便可
bian'kuang 边框
bian'le 变了
bian'li 便利
bian'liang 变量
bian'lu 边路
bian'lun 辩论
bian'ma 编码
bian'mi 便秘
bian'pai 编排
bian'qian 变迁
bian'qu 编曲
bian'shang 边上
bian'shen 变身
bian'shi 便是
bian'tai 变态
bian'wei 变为
bian'xian 变现
bian'xiang 变相
bian'xie 编写 便携
bian'xing 变形
bian'yi 编译 变异
bian'yu 便于
bian'yuan 边缘
bian'zhi 贬值 编制
biao'bai 表白
biao'da 表达
biao'dan 表单
biao'di 标的
biao'ge 表格 表哥
biao'ji 标记
biao'jue 表决
biao'mei 表妹
biao'mian 表面
biao'ming 表明 标明
biao'pei 标配
biao'qian 标签
biao'qing 表情
biao'shi 表示 标识
biao'shu 表述
biao'tai 表态
biao'ti 标题
biao'xian 表现
biao'xiang 表象
biao'yan 表演
biao'yang 表扬
biao'zhang 表彰
biao'zhi 标志
biao'zhu 标注
biao'zhun 标准
biao'zi 婊子
bie'de 别的
bie'ge 别个
bie'kan 别看
bie'niu 别扭
bie'ren 别人
bie'shu 别墅
bie'shuo 别说
bie'wang 别忘
bie'zai 别再
bin'guan 宾馆
bing'bian 病变
bing'bu 并不
bing'chuan 冰川
bing'du 病毒
bing'dui 并对
bing'fa 并发
bing'fang 病房
bing'fei 并非
bing'gan 饼干
bing'gou 并购
bing'jiang 并将
bing'leng 冰冷
bing'li 病例 病历 兵力
bing'mei 并没
bing'qi 兵器
bing'qie 并且
bing'qing 病情
bing'ren 病人
bing'wei 并未
bing'wu 并无
bing'xiang 冰箱 并向
bing'xing 并行
bing'xue 冰雪
bing'yi 并以
bing'yu 并与
bing'zai 并在
bo'bo 波波
bo'chang 波长
bo'chu 播出
bo'da 拨打
bo'dong 波动
bo'duan 波段
bo'duo 剥夺
bo'fang 播放
bo'hao 拨号
bo'ke 博客 播客
bo'lan 波兰
bo'li 玻璃
bo'lin 柏林
bo'ruo 薄弱
bo'shi 博士
bo'te 波特
bo'xue 剥削
bo'yi 博弈
bo'you 博友
bo'zhu 博主
bo'zi 脖子
bu'ai 不爱
bu'an 不安
bu'ba 不把
bu'bei 不被
bu'bi 不必 不比
bu'bian 不变 不便
bu'bing 补兵
bu'ceng 不曾
bu'cha 不差
bu'chang 补偿
bu'cheng 不成
bu'chi 不吃
bu'chong 补充
bu'chu 不出
bu'cuo 不错
bu'da 不大 不打
bu'dai 不带
bu'dan 不但
bu'dang 不当
bu'dao 不到
bu'de 不得
bu'deng 不等
bu'di 不敌
bu'diao 不掉
bu'ding 补丁 不定
bu'dong 不懂 不动
bu'duan 不断
bu'dui 不对 部队
bu'duo 不多
bu'fa 不发 步伐 不乏
bu'fang 不妨 不放
bu'fen 部分 不分 部份
bu'fu 不服 不符
bu'gai 不该
bu'gan 不敢 不干
bu'gao 不高
bu'gei 不给
bu'gou 不够
bu'gu 不顾
bu'guai 不乖
bu'guan 不管
bu'guang 不光
bu'gui 不贵
bu'guo 不过
bu'han 不含
bu'hao 不好
bu'he 不合
bu'hui 不会 不回
bu'ji 不急 不及
bu'jia 不加 不佳
bu'jian 不见 部件
bu'jiao 不叫
bu'jie 不解
bu'jin 不仅 不禁 不尽
bu'jiu 不就 不久
bu'ju 布局
bu'kai 不开 补开
bu'kan 不看 不堪
bu'ke 不可 补课
bu'ken 不肯
bu'kuai 不快
bu'kui 不愧
bu'lai 不来
bu'le 不了
bu'lei 不累
bu'li 不理 不利
bu'liang 不良
bu'liao 不了
bu'lun 不论
bu'luo 部落
bu'mai 不买 不卖
bu'man 不满
bu'mang 不忙
bu'men 部门
bu'mian 不免
bu'ming 不明
bu'nan 不难
bu'neng 不能
bu'pa 不怕
bu'pei 不配
bu'qi 不起
bu'qiang 不强
bu'qing 不清
bu'qu 不去
bu'quan 不全
bu'que 不缺
bu'ran 不然
bu'rang 不让
bu'ren 不忍
bu'rong 不容
bu'ru 不如 步入
bu'shang 不上 补上
bu'shao 不少
bu'shi 不是 不适 不时 不失 布什
bu'shou 不收 不受
bu'shu 部署 不熟
bu'shuang 不爽
bu'shui 不睡
bu'shuo 不说
bu'si 不死
bu'suan 不算
bu'tai 不太
bu'tan 不谈
bu'ti 不提
bu'tie 补贴
bu'ting 不停 不听
bu'tong 不同 不通
bu'tuo 不妥
bu'wan 不玩 不完
bu'wang 不忘
bu'wei 部位 不为
bu'wen 不稳
bu'xi 不惜
bu'xia 不下
bu'xian 不限
bu'xiang 不想 不像 不象
bu'xiao 不小
bu'xie 不屑
bu'xin 不信
bu'xing 不行 步行 不幸
bu'xu 不许 不需
bu'yao 不要
bu'yi 不易 不宜 不已
bu'ying 不应
bu'yong 不用
bu'you 不由
bu'yu 不予
bu'yuan 不远 不愿
bu'za 不咋
bu'zai 不在 不再
bu'zhang 部长
bu'zhao 不着
bu'zhi 不知 不止 布置
bu'zhou 步骤
bu'zhu 补助 不住
bu'zhun 不准
bu'zhuo 捕捉
bu'zou 不走
bu'zu 不足
bu'zuo 不做 不作
cai'bao 财报
cai'cai 踩踩
cai'ce 猜测
cai'chan 财产
cai'dan 菜单 彩蛋
cai'dian 彩电
cai'dui 才对
cai'fang 采访
cai'fu 财富
cai'gou 采购
cai'hao 才好
cai'hong 彩虹
cai'hua 才华
cai'hui 才会
cai'ji 采集
cai'jiao 才叫
cai'jing 财经
cai'li 财力
cai'liao 材料
cai'ling 彩铃
cai'na 采纳
cai'neng 才能
cai'niao 菜鸟
cai'pan 裁判
cai'piao 彩票
cai'qu 采取
cai'se 彩色
cai'shen 财神
cai'shi 才是
cai'suan 才算
cai'wu 财务
cai'xiang 猜想
cai'xin 彩信
cai'xing 才行
cai'yang 采样
cai'yong 采用
cai'you 才有
cai'yuan 裁员
cai'zheng 财政
cai'zhi 材质
can'gu 参股
can'guan 参观 餐馆
can'ji 残疾
can'jia 参加
can'jian 参见
can'kao 参考
can'ku 残酷
can'kui 惭愧
can'lan 灿烂
can'liu 残留
can'ren 残忍
can'sai 参赛
can'shu 参数
can'ting 餐厅
can'yin 餐饮
can'yu 参与
can'zhan 参展
can'zhao 参照
cang'bai 苍白
cang'ku 仓库
cang'sang 沧桑
cang'wei 仓位
cang'ying 苍蝇
cang'zai 藏在
cao'an 草案
cao'cao 曹操
cao'chang 操场
cao'di 草地
cao'gen 草根
cao'kong 操控
cao'mei 草莓
cao'pi 草皮
cao'xin 操心
cao'yuan 草原
cao'zong 操纵
cao'zuo 操作
ce'ding 测定
ce'hua 策划
ce'liang 测量
ce'lue 策略
ce'mian 侧面
ce'ping 测评
ce'shi 测试
ce'suan 测算
ce'suo 厕所
ce'zhong 侧重
ceng'ceng 层层
ceng'ci 层次
ceng'ji 层级
ceng'jing 曾经
ceng'mian 层面
ceng'you 曾有
ceng'zai 曾在
cha'bie 差别
cha'cha 查查
cha'chu 查出 查处
cha'dao 查到
cha'de 差的
cha'dian 差点
cha'hua 插画
cha'jia 差价
cha'jian 插件
cha'ju 差距
cha'jue 察觉
cha'kan 查看
cha'le 差了
cha'ping 差评
cha'ru 插入
cha'shou 查收
cha'xun 查询
cha'ye 茶叶
cha'yi 差异
cha'yue 查阅
cha'zhao 查找
chai'chu 拆除
chai'fen 拆分
chai'jie 拆解
chai'qian 拆迁
chai'you 柴油
chan'chu 产出
chan'di 产地
chan'dou 颤抖
chan'liang 产量
chan'mian 缠绵
chan'neng 产能
chan'pin 产品
chan'quan 产权
chan'sheng 产生
chan'shu 阐述
chan'wu 产物
chan'ye 产业
chan'zhi 产值
chang'an 长按 长安
chang'chang 常常
chang'cheng 长城
chang'chun 长春
chang'da 长达
chang'dao 倡导
chang'de 唱的 常德 长的
chang'di 场地
chang'du 长度
chang'duan 长短
chang'e 嫦娥
chang'fa 长发
chang'fang 厂房
chang'ge 唱歌
chang'gong 唱功
chang'gui 常规
chang'he 场合
chang'hong 长虹
chang'huan 偿还
chang'jia 厂家 长假
chang'jian 常见
chang'jiang 长江
chang'jing 场景
chang'jiu 长久
chang'jun 场均
chang'kai 敞开
chang'mian 场面
chang'nian 常年
chang'pian 唱片
chang'qi 长期
chang'ren 常人
chang'sha 长沙
chang'shang 厂商 场上
chang'shi 尝试 常识
chang'shuo 常说
chang'suo 场所
chang'tai 常态
chang'tong 畅通
chang'tu 长途
chang'wu 常务
chang'xian 长线
chang'xiao 畅销
chang'yong 常用
chang'you 常有
chang'yuan 长远
chang'zheng 长征
chang'zhou 常州
chao'biao 超标
chao'cai 炒菜
chao'chu 超出
chao'feng 嘲讽
chao'gu 炒股
chao'guo 超过
chao'ji 超级
chao'jia 吵架
chao'liu 潮流
chao'nv 超女
chao'piao 钞票
chao'pin 超频
chao'qiang 超强
chao'ren 超人
chao'shi 超市 潮湿 超时
chao'ting 朝廷
chao'xi 抄袭
chao'xian 朝鲜
chao'xiao 嘲笑
chao'yang 朝阳
chao'yue 超越
chao'zhe 朝着
chao'zhi 超值
chao'zuo 炒作
che'dan 扯淡
che'de 车的
che'di 彻底
che'dui 车队
che'fei 车费
che'huo 车祸
che'jian 车间
che'liang 车辆
che'men 车门
che'nei 车内
che'piao 车票
che'shang 车上
che'shen 车身
che'shou 车手
che'xiang 车厢
che'xiao 撤销
che'xing 车型
che'zhan 车站 车展
che'zhu 车主
che'zi 车子
chen'dian 沉淀
chen'jin 沉浸
chen'mi 沉迷
chen'mo 沉默
chen'shan 衬衫
chen'shu 陈述
chen'zhe 趁着
chen'zhong 沉重
cheng'ban 承办
cheng'bao 城堡 承包
cheng'ben 成本
cheng'che 乘车
cheng'dan 承担
cheng'du 程度 成都
cheng'fa 惩罚
cheng'fen 成分
cheng'gong 成功
cheng'guan 城管
cheng'guo 成果
cheng'hao 称号
cheng'hu 称呼
cheng'ji 成绩
cheng'jiao 成交
cheng'jie 承接
cheng'jiu 成就
cheng'ke 乘客
cheng'le 成了
cheng'li 成立 城里
cheng'long 成龙
cheng'ming 成名
cheng'nian 成年
cheng'nuo 承诺
cheng'pin 成品
cheng'qiang 逞强 城墙
cheng'qing 澄清
cheng'qu 城区
cheng'ran 诚然
cheng'ren 承认 成人
cheng'shi 城市 诚实
cheng'shou 承受 成手
cheng'shu 成熟
cheng'tian 成天
cheng'wei 成为 称为
cheng'xian 呈现
cheng'xiang 城乡 丞相 成像
cheng'xiao 成效
cheng'xin 诚信
cheng'xing 成型
cheng'xu 程序
cheng'yi 诚意
cheng'yu 成语
cheng'yuan 成员
cheng'zai 承载
cheng'zan 称赞
cheng'zhang 成长
cheng'zhen 城镇
cheng'zuo 乘坐 称作
chi'bang 翅膀
chi'bao 吃饱
chi'cang 持仓
chi'chi 迟迟
chi'cu 吃醋
chi'cun 尺寸
chi'dao 吃到 迟到
chi'de 吃的 吃得
chi'dian 吃点
chi'diao 吃掉
chi'du 尺度
chi'fan 吃饭
chi'gu 持股
chi'guo 吃过 吃果 持国
chi'jing 吃惊
chi'jiu 持久
chi'kui 吃亏
chi'le 吃了
chi'li 吃力
chi'qiu 持球
chi'rou 吃肉
chi'ru 耻辱
chi'tou 吃透
chi'wan 吃完
chi'xu 持续
chi'yao 吃药
chi'you 持有
chi'zao 迟早
chi'zhe 吃着
chong'bai 崇拜
chong'chi 充斥
chong'chong 重重
chong'ci 冲刺
chong'dang 充当
chong'dian 充电
chong'die 重叠
chong'dong 冲动
chong'fan 重返
chong'fen 充分
chong'fu 重复 冲服
chong'gao 崇高
chong'gou 重构
chong'he 重合
chong'ji 冲击
chong'jian 重建
chong'jing 憧憬
chong'lai 重来
chong'man 充满
chong'qi 重启
chong'qing 重庆
chong'sheng 重生
chong'shi 重试 充实
chong'tu 冲突
chong'wu 宠物
chong'xi 冲洗
chong'xian 重现
chong'xin 重新
chong'zhe 冲着
chong'zhi 充值 重置
chong'zhuang 重装
chong'zi 虫子
chong'zu 充足 重组
chou'bei 筹备
chou'cha 抽查
chou'chu 抽出
chou'hen 仇恨
chou'kong 抽空
chou'lou 丑陋
chou'ma 筹码
chou'ti 抽屉
chou'xiang 抽象
chou'yan 抽烟
chu'ban 出版
chu'bei 储备
chu'bu 初步
chu'cai 出彩
chu'chai 出差
chu'chang 出场
chu'chu 处处 出处
chu'ci 初次
chu'cun 储存
chu'cuo 出错
chu'dai 初代
chu'dao 出道
chu'de 出的
chu'dong 触动 出动
chu'fa 出发 处罚 触发
chu'fang 厨房
chu'fei 除非
chu'fen 处分
chu'gui 出轨 橱柜
chu'guo 出国 出过 出锅
chu'hai 出海
chu'huo 出货
chu'ji 初级 出击
chu'jia 出家 出价
chu'jing 处境
chu'ju 出具 出局
chu'kou 出口
chu'lai 出来
chu'le 除了 出了
chu'li 处理
chu'lian 初恋
chu'lu 出路 出炉
chu'mai 出卖
chu'men 出门
chu'mian 出面
chu'ming 出名
chu'mo 触摸
chu'nv 处女
chu'peng 触碰
chu'pin 出品
chu'qi 初期
chu'qian 出钱
chu'qu 出去 除去
chu'rang 出让
chu'ren 出任
chu'ru 出入
chu'se 出色
chu'shen 出身
chu'sheng 出生 畜生
chu'shi 出事 出示 初始 厨师
chu'shou 出售 出手
chu'tai 出台
chu'ti 出题
chu'tou 出头
chu'tu 出图
chu'wai 除外
chu'xi 出席
chu'xian 出现 出线
chu'xie 出血
chu'xin 初心
chu'xing 出行
chu'xu 储蓄
chu'xue 初学 出血
chu'yan 出演
chu'you 出游
chu'yu 处于 出于
chu'yuan 出院
chu'zai 处在
chu'zhang 处长
chu'zhi 处置
chu'zhong 初中 初衷 出众
chu'zi 出自 出资
chu'zu 出租
chuan'bo 传播 船舶
chuan'cha 穿插
chuan'cheng 传承
chuan'chu 传出
chuan'da 传达
chuan'dao 传到
chuan'de 穿的
chuan'di 传递
chuan'gei 传给
chuan'guo 穿过
chuan'kou 串口
chuan'lai 传来
chuan'le 穿了
chuan'lian 串联 串连
chuan'mei 传媒
chuan'qi 传奇
chuan'qiu 传球
chuan'ran 传染
chuan'shang 穿上 船上
chuan'shou 传授
chuan'shu 传输
chuan'shuo 传说
chuan'song 传送
chuan'suo 穿梭
chuan'tong 传统
chuan'wen 传闻
chuan'xiao 传销
chuan'yan 传言
chuan'yue 穿越
chuan'zhang 船长
chuan'zhe 穿着
chuan'zhen 传真
chuang'ban 创办
chuang'hu 窗户
chuang'jian 创建
chuang'kou 窗口
chuang'li 创立
chuang'lian 窗帘
chuang'shang 床上
chuang'wai 窗外
chuang'xia 创下
chuang'xin 创新
chuang'ye 创业
chuang'yi 创意
chuang'zao 创造
chuang'zuo 创作
chui'de 吹的
chui'niu 吹牛
chui'zhi 垂直
chui'zi 锤子
chun'cui 纯粹
chun'feng 春风
chun'ji 春季
chun'jie 春节 纯洁
chun'jing 纯净
chun'qiu 春秋
chun'shu 纯属
chun'tian 春天
chun'wan 春晚
chun'zhen 纯真
ci'an 此案
ci'chang 磁场
ci'chu 此处
ci'ci 次次 此次
ci'dai 磁带
ci'dian 词典
ci'hou 此后 伺候
ci'hui 词汇
ci'ji 刺激
ci'ju 此举
ci'ke 此刻 刺客
ci'lei 此类
ci'pan 磁盘
ci'qian 此前
ci'ren 此人
ci'shan 慈善
ci'shi 此时 此事
ci'shu 次数
ci'wai 此外
ci'wen 此文
ci'xiang 此项
ci'yu 词语
ci'zhi 辞职
ci'zhong 此种
cong'bu 从不
cong'ci 从此
cong'cong 匆匆
cong'er 从而
cong'lai 从来
cong'mang 匆忙
cong'mei 从没
cong'ming 聪明
cong'qian 从前
cong'rong 从容
cong'shi 从事
cong'tou 从头
cong'wei 从未
cong'wo 从我
cong'xiao 从小
cong'ye 从业
cong'zhong 从中
cou'he 凑合
cu'cao 粗糙
cu'cheng 促成
cu'jin 促进
cu'shi 促使
cu'xiao 促销
cui'hui 摧毁
cui'qu 萃取
cui'ruo 脆弱
cun'chu 存储
cun'dang 存档
cun'fang 存放
cun'huo 存货
cun'kuan 存款
cun'li 村里
cun'min 村民
cun'zai 存在
cun'zhuang 村庄
cun'zi 村子
cuo'de 错的
cuo'guo 错过
cuo'jue 错觉
cuo'le 错了
cuo'shi 措施
cuo'ti 错题
cuo'wu 错误
cuo'zhe 挫折
da'an 答案
da'ba 大巴 大把
da'bai 大白 打败
da'ban 打扮
da'bao 打包
da'bian 答辩 大便
da'biao 达标
da'chang 大厂
da'che 打车
da'chen 大臣
da'cheng 达成
da'chu 打出
da'cuo 打错
da'da 大大 打打
da'dan 大胆
da'dang 搭档
da'dao 达到 大道 打到 打倒
da'de 大的 打得 大德
da'di 打的 大地
da'diao 打掉
da'die 大跌
da'dong 打动
da'dou 大豆 大都
da'duan 打断
da'dui 大队
da'duo 大多
da'er 大二
da'fa 打发 打法
da'fang 大方
da'fen 打分
da'fu 大幅 答复
da'gai 大概
da'gang 大纲
da'ge 大哥 打个
da'gong 打工
da'guai 打怪
da'guo 打过 大国
da'hai 大海
da'han 大喊
da'hao 大号 大好 打好
da'hu 大户
da'hua 大话
da'hui 大会
da'huo 大伙 大火
da'ji 打击
da'jia 大家 打架
da'jian 搭建
da'jiang 大奖
da'jiao 大叫
da'jie 大姐 大街 打劫
da'jin 打进
da'ju 大局
da'jun 大军
da'ka 打卡
da'kai 打开
da'lai 打来
da'lao 大佬
da'le 打了 大了
da'lei 大类
da'li 搭理 大力 大理
da'lian 打脸 大连
da'liang 大量
da'lou 大楼
da'lu 大陆
da'ma 大吗 大妈
da'men 大门
da'mi 大米
da'mo 打磨
da'nao 大脑
da'niu 大牛
da'pai 打牌 大牌
da'pan 大盘
da'pei 搭配
da'pi 大批
da'pian 大片
da'po 打破
da'qi 大气
da'qiao 大桥
da'qiu 打球
da'quan 大全
da'rao 打扰
da'ren 大人 打人 达人
da'ru 打入
da'sai 大赛
da'san 大三
da'sao 打扫
da'sha 大厦
da'shen 大神
da'sheng 大声
da'shi 大事 大师 大使
da'shu 大叔 大树 大鼠
da'si 大四 打死 大肆
da'suan 打算
da'tang 大唐
da'ti 答题 大体 大题
da'ting 大厅 打听
da'tong 打通
da'tou 大头
da'tui 大腿
da'wan 打完
da'wang 大王
da'wei 大卫
da'wo 打我
da'xia 打下 大侠
da'xiang 大象
da'xiao 大小 大笑
da'xing 大型
da'xuan 大选
da'xue 大学
da'ya 大呀 打压
da'yang 大洋
da'ye 大爷 打野
da'yi 大一
da'yin 打印
da'ying 答应
da'you 大有
da'yu 大于 大雨
da'yue 大约
da'zai 搭载
da'zao 打造
da'zhan 大战
da'zhang 大涨 打仗
da'zhao 大招
da'zhe 打折 打着
da'zhi 大致
da'zhong 大众
da'zhu 打住
da'zhuan 大专
da'zi 打字
da'zuo 大作
dai'biao 代表
dai'bu 逮捕
dai'dao 带到
dai'de 带的
dai'dong 带动
dai'er 戴尔
dai'fu 大夫
dai'gei 带给
dai'hao 代号
dai'hui 带回
dai'ji 待机
dai'jia 代价
dai'kuan 贷款 带宽
dai'lai 带来
dai'le 带了 呆了
dai'li 代理
dai'ling 带领
dai'ma 代码
dai'ni 带你
dai'ru 代入 带入
dai'shang 带上 戴上
dai'ti 代替
dai'tou 带头
dai'tu 歹徒
dai'wo 带我
dai'xie 代谢
dai'yan 代言
dai'you 带有
dai'yu 待遇
dai'zai 呆在
dai'zhe 带着 戴着 呆着
dai'zi 袋子
dai'zou 带走
dan'bai 蛋白
dan'bao 担保
dan'bu 但不
dan'chun 单纯
dan'ci 单词
dan'cong 但从
dan'dan 蛋蛋 淡淡 单单
dan'dang 担当 但当
dan'diao 单调
dan'du 单独
dan'dui 但对
dan'fan 单反 但凡
dan'gao 蛋糕
dan'ge 单个
dan'ji 单击 单机
dan'jia 单价
dan'ju 单据
dan'mai 单买 丹麦
dan'mu 弹幕
dan'ni 但你
dan'pin 单品
dan'qi 但其
dan'qu 单曲
dan'que 但却
dan'ren 担任 单人
dan'shen 单身
dan'sheng 诞生
dan'shi 但是
dan'ta 但他 但它 但她
dan'tiao 单挑
dan'wei 单位
dan'wo 但我
dan'wu 耽误
dan'xin 担心
dan'yao 但要
dan'ye 但也
dan'yi 单一
dan'you 担忧 但有 但又
dan'yuan 单元 但愿
dan'zai 但在
dan'zhe 但这
dan'zi 单子 胆子
dang'an 档案
dang'chang 当场
dang'cheng 当成
dang'chu 当初
dang'ci 档次
dang'dai 当代
dang'dang 当当
dang'de 党的
dang'di 当地
dang'ge 当个 当歌
dang'ji 当即
dang'jin 当今
dang'ju 当局
dang'le 当了
dang'mian 当面
dang'nei 党内
dang'ni 当你
dang'nian 当年
dang'qian 当前
dang'ran 当然
dang'ri 当日
dang'shi 当时
dang'ta 当他 当她
dang'tian 当天
dang'wan 当晚
dang'wei 党委
dang'wo 当我
dang'xia 当下
dang'xin 当心
dang'xuan 当选
dang'yuan 党员
dang'zhe 当着
dang'zhen 当真
dang'zhong 当中
dang'zhu 挡住
dang'zuo 当作 当做
dao'ban 盗版
dao'bi 倒闭
dao'chang 到场
dao'chu 到处 导出
dao'ci 到此
dao'da 到达
dao'dan 导弹
dao'de 道德
dao'di 到底
dao'hang 导航
dao'huo 到货
dao'jia 到家 道家
dao'ju 道具
dao'lai 到来
dao'le 到了 倒了
dao'li 道理
dao'lu 道路
dao'luan 捣乱
dao'mei 倒霉
dao'ni 到你
dao'qi 到期
dao'qian 道歉
dao'qie 盗窃
dao'ru 导入 倒入
dao'shang 岛上
dao'shi 倒是 导师 道士 到时
dao'shou 到手
dao'shu 倒数
dao'ta 倒塌
dao'wei 到位
dao'wo 到我
dao'xia 倒下
dao'xiang 导向
dao'yan 导演
dao'ye 倒也
dao'you 导游
dao'zai 倒在
dao'zei 盗贼
dao'zhang 到帐
dao'zhi 导致
de'ai 的爱
de'chu 得出
de'da 的大
de'dao 得到
de'di 的第
de'duo 得多
de'fen 得分
de'ge 的歌
de'guo 德国
de'hao 的好
de'hen 得很
de'hua 的话
de'lao 的老
de'le 得了
de'lian 的脸
de'lu 的路
de'qian 的钱
de'ren 的人
de'shi 的是 的事
de'shou 的手
de'shu 的书
de'shuo 的说 地说
de'xian 得闲
de'xin 的心 的新
de'yi 得意 得以
de'yu 德语
de'zhi 得知
de'zui 得罪
deng'chang 登场
deng'dai 等待
deng'dao 等到
deng'deng 等等
deng'di 等地
deng'guang 灯光
deng'hou 等候
deng'ji 登记 等级
deng'le 等了
deng'lu 登录 登陆
deng'ni 等你
deng'pao 灯泡
deng'ren 等人
deng'shan 登山
deng'shang 登上
deng'wo 等我
deng'xia 灯下
deng'yu 等于
deng'zhe 等着
di'ba 第八
di'ban 地板
di'biao 地标
di'bu 地步 底部
di'ceng 底层
di'chan 地产
di'chu 地处 抵触
di'da 抵达
di'dai 地带
di'dao 地道
di'de 低的
di'di 弟弟 滴滴
di'dian 地点
di'diao 低调
di'duan 地段 低端
di'er 第二
di'fang 地方 敌方
di'gei 递给
di'gu 低估
di'guo 帝国
di'ji 低级
di'jia 低价
di'jiao 递交
di'kang 抵抗
di'kuai 地块
di'le 低了
di'li 地理
di'lian 低廉
di'liu 第六
di'mi 低迷
di'mian 地面
di'ming 地名
di'pan 地盘 底盘
di'pin 低频
di'qi 第七
di'qiu 地球
di'qu 地区
di'que 的确
di'ren 敌人
di'san 第三
di'shang 地上
di'shi 第十
di'si 第四
di'tie 地铁
di'tou 低头
di'tu 地图
di'wang 帝王
di'wei 地位
di'wen 低温
di'wu 第五
di'xia 地下 底下 低下
di'xian 底线
di'xin 底薪
di'xing 地形
di'ya 抵押
di'yi 第一
di'yin 低音
di'yu 低于 地域 地狱
di'zhen 地震
di'zhi 地址 地质 抵制
di'zhu 地主
di'zi 弟子 底子
dian'ban 点半
dian'chang 电厂
dian'chi 电池
dian'ci 点此
dian'de 点的
dian'di 点滴
dian'dian 点点
dian'ding 奠定
dian'dong 电动
dian'duo 点多
dian'er 点儿
dian'fan 典范
dian'fei 电费
dian'feng 巅峰
dian'fu 颠覆
dian'he 电荷
dian'hua 电话
dian'ji 点击 电机
dian'jia 店家
dian'ka 点卡
dian'kai 点开
dian'lan 电缆
dian'le 点了
dian'li 店里 电力
dian'liu 电流
dian'lu 电路
dian'lv 电驴
dian'mian 店面
dian'ming 点名
dian'nao 电脑
dian'ping 点评
dian'pu 店铺
dian'qi 电器 电气
dian'qian 点钱
dian'qiu 点球
dian'ran 点燃
dian'rong 电容
dian'shang 电商
dian'shi 电视
dian'shu 点数
dian'tai 电台
dian'ti 电梯
dian'tou 点头
dian'wang 电网
dian'wei 点位
dian'xian 电线
dian'xin 点心 电信
dian'xing 典型
dian'ya 电压
dian'ying 电影
dian'yuan 电源 店员
dian'zan 点赞
dian'zhu 店主
dian'zi 电子
dian'zu 电阻
diao'cha 调查
diao'chan 貂蝉
diao'da 吊打
diao'dong 调动
diao'du 调度
diao'ke 雕刻
diao'le 掉了
diao'luo 掉落
diao'shi 调试
diao'si 屌丝
diao'su 雕塑
diao'xian 掉线
diao'yan 调研
diao'yong 调用
diao'yu 钓鱼
die'dai 迭代
die'fu 跌幅
die'jia 叠加
die'po 跌破
die'ting 跌停
ding'bu 顶部
ding'dan 订单
ding'dian 定点
ding'duo 顶多
ding'gou 订购
ding'huo 订货
ding'ji 顶级
ding'jia 定价
ding'jian 顶尖
ding'jin 定金
ding'ju 定居
ding'le 定了
ding'li 定理
ding'lv 定律
ding'piao 订票
ding'qi 定期
ding'shi 定时
ding'tou 定投
ding'wei 定位 定为
ding'xiang 定向
ding'yi 定义
ding'yue 订阅
ding'zhe 盯着 顶着
ding'zhi 定制
diu'diao 丢掉
diu'le 丢了 丢勒
diu'lian 丢脸
diu'ren 丢人
diu'shi 丢失
dong'bei 东北
dong'bu 懂不 东部
dong'ci 动词
dong'dang 动荡
dong'de 懂得
dong'dong 东东
dong'fang 东方
dong'feng 东风
dong'gan 动感
dong'guan 东莞
dong'hai 东海
dong'hua 动画
dong'ji 冬季 动机
dong'jie 冻结
dong'jing 东京 动静
dong'le 懂了
dong'li 动力
dong'lu 东路
dong'man 动漫
dong'meng 东盟
dong'nan 东南
dong'neng 动能
dong'ren 动人
dong'shi 董事 懂事
dong'shou 动手
dong'tai 动态
dong'tian 冬天
dong'wu 动物
dong'xi 东西
dong'xiang 动向
dong'ya 东亚
dong'yao 动摇
dong'yong 动用
dong'yuan 动员
dong'zhe 冻着
dong'zhi 东芝
dong'zuo 动作
dou'ban 豆瓣
dou'bei 都被
dou'bi 都比
dou'bu 都不
dou'de 都得
dou'dei 都得
dou'dong 都懂
dou'dou 豆豆 痘痘
dou'dui 都对
dou'fu 豆腐
dou'gei 都给
dou'hao 都好
dou'he 都和
dou'hen 都很
dou'hui 都会
dou'jiang 都将
dou'kuai 都快
dou'mei 都没
dou'neng 都能
dou'qu 都去
dou'shi 都是
dou'shuo 都说
dou'suan 都算
dou'xiang 都想
dou'xing 都行
dou'yao 都要
dou'yi 都已 都以
dou'yin 抖音
dou'yong 都用
dou'you 都有
dou'zai 都在
dou'zheng 斗争
dou'zi 豆子
du'bo 赌博
du'chang 赌场
du'cu 督促
du'dao 读到
du'dong 读懂
du'du 嘟嘟
du'guo 度过 渡过 读过
du'jia 度假 独家
du'jue 杜绝
du'le 读了
du'li 独立
du'pin 毒品
du'qu 读取
du'shi 都市
du'shu 读书 度数
du'su 毒素
du'te 独特
du'wan 读完
du'xie 读写
du'yan 读研
du'yin 读音
du'you 独有
du'zhan 独占
du'zhe 读者
du'zi 独自 独资 肚子
duan'ban 短板 短版
duan'duan 短短
duan'kou 端口
duan'le 断了
duan'lian 锻炼
duan'lie 断裂
duan'luo 段落
duan'pian 短片
duan'qi 短期
duan'que 短缺
duan'wei 段位
duan'xian 断线 短线
duan'xin 短信
duan'yu 短语
duan'zan 短暂
duan'zi 段子
dui'a 对啊
dui'ba 对吧
dui'bi 对比
dui'biao 对标
dui'ce 对策
dui'chen 对称
dui'chong 对冲
dui'ci 对此
dui'cuo 对错
dui'dai 对待
dui'fang 对方
dui'fu 对付
dui'hua 对话
dui'huan 兑换
dui'ji 堆积
dui'jiao 对焦
dui'jie 对接
dui'jue 对决
dui'kang 对抗
dui'kou 对口
dui'le 对了
dui'li 对立
dui'lie 队列
dui'mian 对面
dui'ni 对你
dui'qi 对齐 对其
dui'ren 对人
dui'shou 对手
dui'ta 对他 对她 对它
dui'wai 对外
dui'wei 对味
dui'wo 对我
dui'wu 队伍
dui'xian 兑现
dui'xiang 对象
dui'ya 对呀
dui'ying 对应
dui'you 队友
dui'yu 对于
dui'yuan 队员
dui'zhan 对战
dui'zhang 队长
dui'zhao 对照
dui'zhe 对着
dui'zhen 对阵
dun'shi 顿时
duo'ban 多半
duo'bi 躲避
duo'chang 多长
duo'chi 多吃
duo'chu 多出
duo'ci 多次
duo'da 多大 多达
duo'de 多的 夺得
duo'dian 多点
duo'duo 朵朵 多多
duo'fang 多方
duo'gao 多高
duo'ge 多个
duo'guan 夺冠
duo'hao 多好 多号
duo'jia 多家
duo'jiu 多久
duo'kan 多看
duo'le 多了
duo'luo 堕落
duo'me 多么
duo'ming 多名
duo'nian 多年
duo'qian 多钱
duo'qing 多情
duo'qu 夺取
duo'ren 多人
duo'rou 多肉
duo'shao 多少
duo'shi 多是
duo'shu 多数
duo'shuo 多说
duo'sui 多岁
duo'wan 多万
duo'wei 多为 多位
duo'xiang 多项
duo'xie 多谢
duo'yang 多样
duo'yong 多用
duo'yu 多余 多于
duo'yuan 多远 多元
duo'yue 多月
duo'zai 躲在
duo'zhong 多种
duo'zuo 多做
e'du 额度 恶毒
e'gao 恶搞
e'guo 俄国
e'hua 恶化
e'lie 恶劣
e'meng 噩梦
e'mo 恶魔
e'si 饿死
e'tou 额头
e'wai 额外
e'xin 恶心
e'xing 恶性
e'yi 恶意
e'yu 鳄鱼
e'zhi 遏制
en'en 嗯嗯 恩恩
er'bai 二百
er'bei 而被
er'ben 二本
er'bian 耳边
er'bu 而不
er'cheng 而成 二成
er'chu 而出
er'ci 二次
er'cong 而从
er'dai 二代
er'dang 二档
er'ding 而定
er'dui 而对
er'duo 耳朵
er'fei 而非
er'ge 二个
er'guang 耳光
er'hou 而后
er'hu 二胡
er'ji 耳机 二级
er'lai 而来 二来
er'lou 二楼
er'ni 而你
er'nian 二年
er'nv 儿女
er'qi 二期
er'qie 而且
er'qu 而去
er'ren 二人 二任
er'shi 而是 二十 二是
er'shou 二手
er'si 二四
er'ta 而他
er'tong 儿童
er'wo 而我
er'yan 而言
er'yi 而已
er'you 而又
er'zai 而在 二载
er'zhan 二战
er'zhe 二者 而这
er'zi 儿子 二字
fa'bao 法宝
fa'biao 发表 发飙
fa'bing 发病
fa'bu 发布
fa'cai 发财
fa'chu 发出
fa'cuo 发错
fa'da 发达 法大
fa'dai 发呆
fa'dao 发到
fa'de 发的
fa'dian 发电
fa'ding 法定
fa'dong 发动
fa'fang 发放
fa'ge 发个
fa'gei 发给
fa'guan 法官
fa'guang 发光
fa'gui 法规
fa'guo 发过 法国
fa'hui 发挥
fa'huo 发货
fa'jiao 发酵
fa'jue 发觉 发掘
fa'kao 法考
fa'kuan 罚款
fa'lai 发来
fa'le 发了
fa'li 发力
fa'lv 法律
fa'ming 发明
fa'piao 发票
fa'qi 发起
fa're 发热
fa'ren 法人
fa'shao 发烧
fa'she 发射
fa'sheng 发生 发声
fa'shi 法师 发誓
fa'shou 发售
fa'shu 法术
fa'song 发送
fa'tiao 发条
fa'tie 发帖 发贴
fa'ting 法庭
fa'wu 法务
fa'xian 发现
fa'xie 发泄
fa'xing 发行 发型
fa'xue 法学
fa'yan 发言
fa'yang 发扬
fa'yin 发音
fa'yu 发育 法语
fa'yuan 法院
fa'ze 法则
fa'zhan 发展
fa'zhi 法治 法制
fa'zuo 发作
fan'bei 翻倍
fan'bo 反驳
fan'cai 饭菜
fan'chang 翻唱
fan'che 翻车
fan'chi 饭吃
fan'chou 犯愁 范畴
fan'cuo 犯错
fan'dao 反倒
fan'dian 饭店
fan'dui 反对
fan'er 反而
fan'fu 反复
fan'gan 反感
fan'guan 饭馆
fan'gui 犯规
fan'hua 繁华
fan'huan 返还
fan'hui 返回
fan'ji 反击
fan'kan 翻看
fan'kang 反抗
fan'kong 反恐
fan'kui 反馈
fan'lan 泛滥
fan'le 反了 犯了 翻了
fan'mang 繁忙
fan'nao 烦恼
fan'pai 反派
fan'qie 番茄
fan'ren 烦人 犯人
fan'rong 繁荣
fan'she 反射
fan'shen 翻身
fan'shi 凡是 凡事
fan'shou 反手
fan'si 烦死 反思
fan'suo 繁琐
fan'tan 反弹
fan'ti 繁体
fan'wei 范围
fan'wen 范文
fan'xiang 反向 反响
fan'xing 反省
fan'ye 翻页
fan'yi 翻译
fan'ying 反应 反映
fan'zao 烦躁
fan'zheng 反正
fan'zhi 繁殖 反之
fan'zhuan 反转
fan'zui 犯罪
fang'ai 妨碍
fang'an 方案
fang'bian 方便
fang'chan 房产
fang'cheng 方程
fang'chu 放出
fang'da 放大
fang'dai 房贷
fang'dao 放到
fang'de 方的
fang'dong 房东
fang'fa 方法
fang'fan 防范
fang'fu 仿佛
fang'guo 放过
fang'hu 防护
fang'huan 放缓
fang'huo 防火
fang'jia 放假 房价
fang'jian 房间
fang'jin 放进
fang'kai 放开
fang'ke 方可
fang'kuai 方块
fang'le 放了
fang'liang 放量
fang'mian 方面
fang'pi 放屁
fang'qi 放弃
fang'ru 放入
fang'shang 放上
fang'shi 方式
fang'shou 放手 防守
fang'shui 防水 放水
fang'song 放松
fang'tan 访谈
fang'wei 方位
fang'wen 访问
fang'wu 房屋
fang'xia 放下
fang'xian 防线
fang'xiang 方向 芳香
fang'xin 放心
fang'xue 放学
fang'xun 防汛
fang'yan 方言
fang'ying 放映
fang'yu 防御
fang'yuan 房源
fang'zai 放在
fang'zhe 放着
fang'zhen 方针 仿真
fang'zheng 方正
fang'zhi 防止 放置 防治 纺织
fang'zi 房子
fang'zong 放纵
fang'zu 房租
fei'chang 非常
fei'chuan 飞船
fei'cui 翡翠
fei'dei 非得
fei'dian 非典
fei'fa 非法
fei'fan 非凡
fei'fei 菲菲 飞飞
fei'hua 废话
fei'ji 飞机
fei'jin 费劲
fei'kuai 飞快
fei'lv 费率
fei'pang 肥胖
fei'wen 绯闻
fei'wu 废物
fei'xiang 飞翔
fei'xing 飞行
fei'xu 废墟
fei'yang 飞扬
fei'yao 非要
fei'yong 费用
fei'yue 飞跃
fei'zhou 非洲 飞舟
fen'bian 分辨
fen'bie 分别
fen'bu 分布
fen'ceng 分层
fen'cheng 分成
fen'dan 分担
fen'dao 分到
fen'dou 奋斗
fen'e 份额
fen'fen 纷纷
fen'ge 分割
fen'gong 分工
fen'guan 分管
fen'hang 分行
fen'hong 分红 粉红
fen'hua 分化
fen'ji 分机 分级
fen'jie 分解
fen'jing 分镜
fen'ju 分局
fen'kai 分开
fen'le 分了
fen'lei 分类
fen'li 分离
fen'liang 分量 份量
fen'lie 分裂
fen'liu 分流
fen'mi 分泌
fen'ming 分明
fen'nu 愤怒
fen'pei 分配
fen'qi 分期 分歧
fen'qian 分钱
fen'qing 愤青
fen'qu 分区
fen'san 分散
fen'se 粉色
fen'shou 分手
fen'shu 分数
fen'si 粉丝
fen'sui 粉碎
fen'wei 分为 氛围
fen'xi 分析
fen'xiang 分享
fen'xiao 分校
fen'ye 分页
fen'zhi 分支 分值
fen'zhong 分钟
fen'zi 分子
fen'zu 分组
feng'bao 风暴
feng'bi 封闭
feng'bo 风波
feng'cai 风采
feng'chui 风吹
feng'ci 讽刺
feng'du 风度
feng'fu 丰富
feng'ge 风格
feng'guang 风光
feng'hou 丰厚
feng'huang 凤凰
feng'hui 峰会
feng'jian 封建
feng'jing 风景
feng'kong 风控
feng'kou 风口
feng'kuang 疯狂
feng'le 疯了
feng'liu 风流
feng'man 丰满
feng'mi 蜂蜜
feng'mian 封面
feng'qi 风气
feng'qing 风情
feng'sha 封杀
feng'shan 风扇
feng'shui 风水
feng'suo 封锁
feng'tian 丰田
feng'wei 风味
feng'xian 风险 奉献
feng'yu 风雨
feng'yun 风云
feng'zheng 风筝
feng'zhong 风中
feng'zhuang 封装
feng'zi 疯子
fo'jiao 佛教
fo'shan 佛山
fou'ding 否定
fou'ren 否认
fou'ze 否则
fu'bai 腐败
fu'ben 副本
fu'bi 伏笔
fu'bu 腹部
fu'cha 复查
fu'chi 扶持
fu'chou 复仇
fu'chu 付出 复出
fu'cong 服从
fu'dai 附带
fu'dan 负担 复旦
fu'dao 辅导
fu'dong 浮动
fu'du 幅度 复读
fu'fa 复发
fu'fei 付费
fu'fu 夫妇
fu'gai 覆盖
fu'ge 副歌
fu'gu 复古
fu'gui 富贵
fu'hao 符号 富豪
fu'he 符合 复合 负荷
fu'huo 复活
fu'ji 腹肌
fu'jia 副驾 附加
fu'jian 附件 福建
fu'jin 附近
fu'kuan 付款
fu'li 福利
fu'mian 负面
fu'mo 抚摸 附魔
fu'mu 父母
fu'nv 妇女
fu'pan 复盘
fu'pin 扶贫
fu'qi 夫妻 福气
fu'qian 付钱
fu'qin 父亲
fu'ren 夫人 妇人 富人
fu'rong 芙蓉
fu'se 肤色
fu'shang 附上
fu'she 辐射
fu'shi 服饰 富士 复试 腐蚀
fu'shu 附属
fu'su 复苏
fu'te 福特
fu'tian 福田
fu'wu 服务
fu'xi 复习
fu'xian 浮现
fu'xie 腹泻
fu'xing 复兴
fu'ye 副业
fu'yin 复印
fu'yong 服用
fu'you 富有
fu'yu 富裕 赋予
fu'za 复杂
fu'zai 负载
fu'zao 浮躁
fu'ze 负责
fu'zhai 负债
fu'zhi 复制
fu'zhou 福州
fu'zhu 辅助
fu'zhuang 服装
fu'zi 父子
fu'zong 副总
ga'ga 嘎嘎
ga'li 咖喱
gai'ban 改版
gai'bian 改变 改编
gai'cheng 改成
gai'ci 盖茨
gai'dong 改动
gai'gai 改改
gai'ge 改革
gai'gu 该股
gai'ji 该机
gai'jin 改进
gai'ju 该剧
gai'kuang 概况
gai'kuo 概括
gai'le 改了
gai'liang 改良
gai'lv 概率
gai'ming 改名
gai'nian 概念
gai'pian 该片
gai'shan 改善
gai'shi 该市
gai'shu 概述
gai'si 该死
gai'tian 改天
gai'wei 改为
gai'xiang 该项
gai'xiao 该校
gai'zao 改造
gai'zhang 盖章
gai'zheng 改正
gai'zhi 改制
gai'zhuang 改装
gan'ai 肝癌
gan'bu 干部
gan'chu 感触
gan'cui 干脆
gan'dao 感到 赶到
gan'de 干的
gan'diao 干掉
gan'dong 感动
gan'en 感恩
gan'ga 尴尬
gan'guan 感官 感观 干管
gan'huo 干活 干货
gan'ji 感激
gan'jin 赶紧
gan'jing 干净
gan'jue 感觉
gan'kai 感慨
gan'kuai 赶快
gan'lai 赶来
gan'le 干了
gan'ma 干嘛 干吗
gan'mao 感冒
gan'qing 感情
gan'ran 感染
gan'rao 干扰
gan'ren 感人
gan'sha 干啥
gan'shang 赶上
gan'she 干涉
gan'shou 感受
gan'shuo 敢说
gan'su 甘肃
gan'tan 感叹
gan'wu 感悟
gan'xiang 感想
gan'xie 感谢
gan'xin 甘心
gan'xing 感性
gan'yan 感言
gan'ying 感应
gan'yu 敢于 干预
gan'zang 肝脏
gan'zao 干燥
gan'zhi 感知
gang'bi 港币
gang'cai 刚才 钢材
gang'cong 刚从
gang'dao 刚到
gang'gan 杠杆
gang'gang 刚刚
gang'gu 港股
gang'hao 刚好
gang'kou 港口
gang'lai 刚来
gang'ling 杠铃
gang'qin 钢琴
gang'tai 港台
gang'tie 钢铁
gang'wei 岗位
gang'xu 刚需
gao'bie 告别
gao'ceng 高层
gao'chao 高潮
gao'chu 搞出 高处 高出
gao'cuo 搞错
gao'da 高达 高大
gao'dang 高档
gao'dao 搞到
gao'de 搞得 高德 高的
gao'di 高低
gao'dian 高点
gao'diao 高调
gao'ding 搞定 高定
gao'dong 搞懂
gao'du 高度
gao'duan 高端
gao'e 高额
gao'er 高二
gao'fei 稿费
gao'fen 高分
gao'feng 高峰
gao'gao 高高
gao'ge 搞个
gao'gu 高估
gao'guan 高管 高官
gao'guang 高光
gao'gui 搞鬼 高贵
gao'hao 搞好
gao'ji 高级
gao'jia 高价
gao'jian 稿件
gao'jie 告诫
gao'jing 告警
gao'kai 高开
gao'kao 高考
gao'le 搞了 高了
gao'ming 高明
gao'pin 高频
gao'qing 高清
gao'ren 高人
gao'san 高三
gao'shan 高山
gao'shang 高尚
gao'shou 高手
gao'shu 高数
gao'su 告诉 高速
gao'tie 高铁
gao'wei 高位
gao'wen 高温
gao'xiao 高效 搞笑 高校
gao'xin 高薪
gao'xing 高兴
gao'ya 高压 高雅
gao'yi 高一
gao'yin 高音
gao'yu 高于
gao'yuan 高原
gao'zan 高赞
gao'zhang 高涨
gao'zhi 告知
gao'zhong 高中
gao'zi 稿子
ge'bi 隔壁
ge'bie 个别
ge'bo 胳膊
ge'chang 歌唱
ge'ci 歌词
ge'da 各大 个大
ge'di 各地
ge'dou 格斗
ge'fang 各方
ge'ge 各个 哥哥 个个
ge'gu 个股
ge'guo 各国
ge'ji 各级
ge'jia 各家
ge'jie 各界
ge'ju 格局 歌剧
ge'lei 各类
ge'li 隔离
ge'lin 格林
ge'lu 各路
ge'men 哥们
ge'mi 歌迷
ge'ming 革命
ge'qu 歌曲
ge'ren 个人 各人
ge'rou 割肉
ge'sheng 歌声 各省
ge'shi 格式
ge'shou 歌手
ge'shu 个数
ge'shui 个税
ge'ti 个体
ge'tou 个头
ge'wai 格外
ge'wei 各位
ge'xiang 各项
ge'xing 个性
ge'you 各有
ge'yue 个月
ge'zhe 隔着
ge'zhong 各种
ge'zi 各自 格子 鸽子 个子 个字
gei'chu 给出
gei'dao 给到
gei'dian 给点
gei'ge 给个
gei'le 给了
gei'ni 给你
gei'nin 给您
gei'qian 给钱
gei'ren 给人
gei'ta 给他 给她 给它
gei'wo 给我
gei'yu 给予
gen'ben 根本
gen'feng 跟风
gen'ji 根基
gen'jin 跟进
gen'ju 根据
gen'ni 跟你
gen'ren 跟人
gen'shang 跟上
gen'sui 跟随
gen'ta 跟他 跟她
gen'tie 跟帖 跟贴
gen'wo 跟我
gen'yuan 根源
gen'zhe 跟着
gen'zong 跟踪
geng'bu 更不
geng'da 更大
geng'di 更低 耕地
geng'duo 更多
geng'gai 更改
geng'gao 更高
geng'hao 更好
geng'huan 更换
geng'jia 更加
geng'ju 更具
geng'kuai 更快
geng'nan 更难
geng'neng 更能
geng'qiang 更强
geng'shao 更少
geng'shen 更深
geng'shi 更是
geng'wei 更为
geng'xiang 更像
geng'xiao 更小
geng'xin 更新
geng'yao 更要
geng'you 更有
geng'zao 更早
geng'zheng 更正
gong'an 公安
gong'bu 公布
gong'chang 工厂
gong'che 公车
gong'cheng 工程
gong'di 工地 功底
gong'dian 供电
gong'fu 功夫 工夫
gong'gao 公告
gong'gong 公共 公公
gong'gu 巩固
gong'guan 公关
gong'hang 工行
gong'hui 工会 公会
gong'huo 供货
gong'ji 攻击 供给 共计
gong'jian 共建
gong'jiao 公交
gong'jin 公斤
gong'ju 工具
gong'kai 公开
gong'ke 功课 攻克
gong'lao 功劳
gong'li 公里 公立 功力
gong'lu 公路
gong'lue 攻略
gong'lv 功率
gong'min 公民
gong'ming 共鸣
gong'neng 功能
gong'ping 公平
gong'qing 共情
gong'qiu 供求
gong'ren 工人 公认
gong'shang 工商
gong'shi 公式 共识 公示 攻势
gong'shui 供水
gong'si 公司
gong'tong 共同
gong'xi 恭喜
gong'xian 贡献
gong'xiang 共享
gong'xiao 功效
gong'xing 共性
gong'xu 供需 工序
gong'ye 工业
gong'yi 公益 工艺
gong'ying 供应
gong'yong 共用 公用
gong'you 共有
gong'yu 公寓
gong'yuan 公园 公元
gong'zheng 公正 公证
gong'zhong 公众
gong'zhu 公主
gong'zi 工资 公子
gong'zuo 工作
gou'bing 诟病 购并
gou'cheng 构成
gou'fang 购房
gou'gou 狗狗
gou'jian 构建
gou'le 够了
gou'mai 购买
gou'pi 狗屁
gou'ri 狗日
gou'si 构思
gou'tong 沟通
gou'tou 狗头
gou'tu 构图
gou'wu 购物
gou'yin 勾引
gou'yong 够用
gou'zao 构造
gou'zhi 购置
gou'zhu 构筑
gu'ben 股本
gu'cheng 古城
gu'chui 鼓吹
gu'dai 古代
gu'dan 孤单
gu'dian 古典
gu'ding 固定
gu'dong 股东
gu'du 孤独
gu'fen 股份
gu'fu 辜负
gu'gai 股改
gu'gan 骨干
gu'ge 谷歌 骨骼
gu'gu 姑姑
gu'guai 古怪
gu'ji 估计 古迹 顾及
gu'jia 股价
gu'ke 顾客
gu'lao 古老
gu'li 鼓励 孤立
gu'lv 顾虑
gu'min 股民
gu'niang 姑娘
gu'piao 股票
gu'qie 姑且
gu'quan 股权
gu'ran 固然
gu'ren 古人
gu'shi 故事 股市
gu'shou 鼓手
gu'suan 估算
gu'ti 固体
gu'tou 骨头
gu'wen 顾问
gu'wu 鼓舞
gu'xiang 故乡
gu'yi 故意
gu'yong 雇佣
gu'zhang 故障 鼓掌
gu'zhe 骨折
gu'zhi 估值 股指 固执
gua'gou 挂钩
gua'ji 挂机
gua'ke 挂科
gua'le 挂了
gua'pai 挂牌
gua'zai 挂在
gua'zhe 挂着
guai'guai 乖乖 怪怪
guai'shou 怪兽
guai'wu 怪物
guai'yi 怪异
guan'ai 关爱
guan'bi 关闭
guan'bing 官兵
guan'ce 观测
guan'cha 观察
guan'che 贯彻
guan'chuan 贯穿
guan'dao 管道
guan'dian 观点
guan'diao 关掉
guan'fang 官方
guan'gan 观感
guan'guan 灌灌
guan'guang 观光
guan'huai 关怀
guan'ji 关机
guan'jian 关键
guan'jie 关节
guan'jun 冠军
guan'ka 管卡
guan'kan 观看
guan'le 关了
guan'li 管理 惯例
guan'lian 关联
guan'men 关门
guan'nian 观念
guan'qia 关卡
guan'shang 关上 观赏
guan'shui 灌水 关税
guan'si 官司
guan'ta 管他
guan'wang 官网 观望
guan'xi 关系
guan'xia 管辖
guan'xin 关心
guan'xing 惯性
guan'ying 观影
guan'yu 关于
guan'yuan 官员
guan'zhao 关照
guan'zhi 管制
guan'zhong 观众
guan'zhu 关注
guang'bo 广播
guang'cai 光彩
guang'chang 广场
guang'da 广大
guang'dian 光电 广电
guang'dong 广东
guang'fa 广发
guang'fan 广泛
guang'gao 广告
guang'gu 光顾
guang'guang 逛逛
guang'hua 光滑
guang'huan 光环
guang'hui 光辉
guang'jie 逛街
guang'kuo 广阔
guang'lin 光临
guang'mang 光芒
guang'ming 光明
guang'pan 光盘
guang'qu 光驱
guang'quan 光圈
guang'rong 光荣
guang'shi 光是
guang'su 光速
guang'tou 光头
guang'xi 广西
guang'xian 光线 光纤
guang'xue 光学
guang'ying 光影
guang'yuan 光源
guang'ze 光泽
guang'zhou 广州
guang'zi 光子
gui'bi 规避
gui'dao 轨道
gui'de 贵的
gui'ding 规定
gui'fan 规范
gui'ge 规格
gui'gu 硅谷
gui'hua 规划
gui'ji 轨迹
gui'ju 规矩
gui'lai 归来
gui'lei 归类
gui'lin 桂林
gui'lv 规律
gui'mi 闺蜜
gui'mo 规模
gui'na 归纳
gui'shu 归属
gui'tai 柜台
gui'yang 贵阳
gui'yi 诡异
gui'ze 规则
gui'zhang 规章
gui'zhou 贵州
gui'zi 柜子 鬼子
gui'zu 贵族
gun'dong 滚动
guo'chan 国产
guo'cheng 过程
guo'cuo 过错
guo'da 过大
guo'de 过的 过得
guo'du 过度 过渡 国度
guo'duan 果断
guo'duo 过多
guo'fang 国防
guo'fen 过分
guo'fu 国服
guo'gao 过高
guo'guan 过关
guo'hang 国航
guo'hou 过后
guo'hu 过户
guo'hui 国会
guo'ji 国际
guo'jia 国家
guo'jie 过节
guo'jing 郭靖
guo'lai 过来
guo'le 过了
guo'lu 锅炉
guo'lv 过滤
guo'mao 国贸
guo'mei 国美
guo'mi 国米
guo'min 国民 过敏
guo'nei 国内
guo'nian 过年
guo'qi 过期 国企 国旗
guo'qing 国庆 国情
guo'qu 过去
guo'ran 果然
guo're 过热
guo'ren 国人
guo'sheng 过剩
guo'shi 过时 果实
guo'tou 过头
guo'tu 国土
guo'wai 国外
guo'wang 过往 国王
guo'yin 过瘾
guo'you 国有
guo'yu 过于 国语
guo'zhai 国债
guo'zhe 过着
guo'zhi 果汁
guo'zu 国足 过足 国族
ha'fo 哈佛
ha'ha 哈哈
ha'li 哈利
hai'ba 还把 海拔
hai'bao 海报
hai'bei 还被
hai'bian 海边
hai'bu 还不
hai'cha 还差
hai'dao 海岛 海盗
hai'de 还得
hai'dei 还得
hai'di 海底
hai'dian 海淀
hai'duo 还多
hai'er 海尔
hai'guan 海关
hai'hao 还好
hai'hen 还很
hai'hui 还会
hai'jiang 还将
hai'jun 海军
hai'ke 还可
hai'kou 海口
hai'liang 海量
hai'mei 还没
hai'nan 海南
hai'neng 还能
hai'pa 害怕
hai'shang 海上
hai'sheng 还剩
hai'shi 还是
hai'shui 海水
hai'shuo 还说
hai'suan 还算
hai'tan 海滩
hai'ting 还挺
hai'wai 海外
hai'wei 还未
hai'xian 海鲜
hai'xiang 还想
hai'xiao 海啸
hai'xing 还行
hai'xiu 害羞
hai'xu 还需
hai'yang 海洋
hai'yao 还要
hai'yong 还用
hai'you 还有
hai'yu 海域
hai'zai 还在
hai'zao 还早
hai'zhen 还真 海镇
hai'zi 孩子
han'chao 寒潮
han'gai 涵盖
han'guo 韩国
han'han 憨憨 韩寒
han'hua 汉化
han'jia 寒假
han'jian 罕见 汉奸
han'jie 焊接
han'ju 韩剧
han'leng 寒冷
han'liang 含量
han'ren 汉人
han'shu 函数
han'shui 汗水
han'xin 寒心
han'yi 含义
han'you 含有
han'yu 汉语
han'zi 汉字
han'zu 汉族
hang'ban 航班
hang'huo 行货
hang'kong 航空
hang'lie 行列
hang'mu 航母
hang'qing 行情
hang'tian 航天
hang'xian 航线
hang'ye 行业
hang'zhang 行长
hang'zhou 杭州
hao'a 好啊
hao'ba 好吧
hao'bi 好比
hao'bu 好不 毫不
hao'chang 好长
hao'cheng 号称
hao'chi 好吃
hao'chu 好处
hao'da 好大
hao'dai 好歹
hao'de 好的
hao'dian 好点
hao'duo 好多
hao'fei 好肥 耗费
hao'gan 好感
hao'guo 好过
hao'hao 好好
hao'he 好喝
hao'hua 豪华
hao'huai 好坏
hao'ji 好几
hao'jiu 好久
hao'kan 好看
hao'kuai 好快
hao'la 好啦
hao'le 好了
hao'lei 好累
hao'lou 号楼
hao'ma 好吗 号码 好嘛
hao'man 好慢
hao'me 好么
hao'meng 好梦
hao'mi 毫米
hao'ne 好呢
hao'ping 好评
hao'qi 好奇
hao'ren 好人
hao'shi 好事 好使
hao'shuo 好说
hao'si 好似
hao'ting 好听
hao'wan 好玩
hao'wu 毫无
hao'xian 号线
hao'xiang 好像 好想 好象
hao'xiao 好笑
hao'xie 好些
hao'xin 好心
hao'ya 好呀
hao'yong 好用
hao'you 好友
hao'yun 好运
hao'zai 好在
hao'zhai 豪宅
hao'zhao 号召
hao'zhuan 好转
he'bei 喝杯 河北
he'bi 何必
he'bian 河边
he'bing 合并
he'cha 喝茶 核查
he'cheng 合成
he'chu 何处
he'dao 河道
he'de 喝的
he'dui 核对
he'fa 合法
he'fei 合肥
he'ge 合格
he'gui 合规
he'he 呵呵 赫赫
he'hu 呵护
he'ji 合计 合集
he'jie 和解
he'jin 合金
he'jiu 喝酒
he'kuang 何况
he'lan 荷兰
he'le 喝了
he'li 合理 合力
he'liu 河流
he'nan 河南
he'ni 和你
he'ping 和平
he'shang 和尚
he'sheng 和声
he'shi 合适 何时 核实
he'shui 喝水 河水
he'suan 核算
he'ta 和他 和她
he'tong 合同
he'wo 和我
he'xian 和弦
he'xie 和谐
he'xin 核心
he'xun 和讯
he'yi 何以
he'ying 合影
he'yue 合约
he'zhong 何种
he'zhun 核准
he'zi 盒子 合资
he'zu 合租
he'zuo 合作
hei'an 黑暗
hei'bai 黑白
hei'de 黑的
hei'dong 黑洞
hei'hei 嘿嘿
hei'ke 黑客
hei'ma 黑马
hei'ping 黑屏
hei'ren 黑人
hei'se 黑色
hei'ye 黑夜
hen'bang 很棒
hen'bu 很不
hen'cha 很差
hen'chang 很长
hen'da 很大
hen'di 很低
hen'duan 很短
hen'duo 很多
hen'gao 很高
hen'gui 很贵
hen'hao 很好
hen'hen 狠狠
hen'huo 很火
hen'ji 痕迹
hen'jin 很近
hen'jiu 很久
hen'kuai 很快
hen'lan 很懒
hen'lei 很累
hen'man 很慢
hen'mang 很忙
hen'mei 很美
hen'nan 很难
hen'qiang 很强
hen'shao 很少
hen'shen 很深
hen'shi 很是
hen'shuang 很爽
hen'wan 很晚
hen'xiang 很想 很像
hen'xiao 很小
hen'you 很有
hen'yuan 很远
hen'zao 很早
hen'zhong 很重
heng'da 恒大
heng'heng 哼哼
heng'li 亨利
heng'liang 衡量
heng'xiang 横向
heng'xing 恒星
heng'zhong 衡中
hong'bao 红包
hong'bei 烘焙
hong'chen 红尘
hong'da 宏大
hong'dong 轰动
hong'guan 宏观
hong'jiu 红酒
hong'jun 红军
hong'le 红了
hong'li 红利 宏利 弘历
hong'qi 红旗
hong'se 红色
hong'shui 洪水
hong'wai 红外
hong'yang 弘扬
hou'bei 后背
hou'bian 后边
hou'cai 后才
hou'chang 候场
hou'dai 后代
hou'dao 厚道
hou'de 后的
hou'du 厚度
hou'duan 后端
hou'fang 后方
hou'guo 后果
hou'hou 吼吼
hou'hui 后悔 后会
hou'jiu 后就
hou'lai 后来
hou'long 喉咙
hou'men 后门
hou'mian 后面
hou'qi 后期
hou'qin 后勤
hou'ren 后人
hou'shi 厚实 后市
hou'tai 后台
hou'tian 后天
hou'tui 后退
hou'wei 后卫
hou'xu 后续
hou'yao 后腰
hou'you 后又
hou'zai 后再
hou'zhe 后者
hou'zhong 厚重
hou'zhui 后缀
hou'zi 猴子
hu'bei 湖北
hu'die 蝴蝶
hu'dong 互动
hu'hu 呼呼
hu'huan 呼唤
hu'ji 户籍
hu'jiao 呼叫
hu'kou 户口
hu'li 护理 狐狸
hu'lian 互联
hu'luan 胡乱
hu'lue 忽略
hu'nan 湖南
hu'ran 忽然
hu'ren 湖人
hu'shen 护身
hu'sheng 呼声
hu'shi 护士 忽视
hu'shuo 胡说
hu'tu 糊涂
hu'wai 户外
hu'xi 呼吸
hu'xiang 互相
hu'xing 户型
hu'you 忽悠
hu'yu 呼吁
hu'zhao 护照
hu'zi 胡子
hua'bei 华北
hua'chu 画出
hua'de 画的
hua'dong 华东
hua'duo 花朵
hua'er 花儿
hua'fei 话费 花费 化肥
hua'fen 划分
hua'feng 画风
hua'fu 华府
hua'gong 化工
hua'hua 画画 花花
hua'hui 花卉
hua'ji 滑稽
hua'jia 画家
hua'jie 化解
hua'ju 话剧
hua'kai 花开
hua'le 花了 华乐
hua'li 华丽
hua'liao 化疗
hua'mian 画面
hua'nan 华南
hua'qian 花钱
hua'qiao 华侨
hua'ren 华人
hua'shen 化身
hua'sheng 花生
hua'shi 化石
hua'shu 话术
hua'shuo 话说 华硕
hua'suan 划算
hua'ti 话题
hua'tong 话筒
hua'tu 画图 华图
hua'wei 华为
hua'wen 花纹
hua'xia 华夏
hua'xiang 花香
hua'xin 花心
hua'xue 化学 滑雪
hua'yang 花样
hua'yu 话语 华语
hua'yuan 花园
hua'zai 花在
hua'zhi 画质
hua'zhuang 化妆
huai'bao 怀抱
huai'chu 坏处
huai'dan 坏蛋
huai'de 坏的
huai'jiu 怀旧
huai'le 坏了
huai'li 怀里
huai'nian 怀念
huai'ren 坏人
huai'shi 坏事
huai'yi 怀疑
huai'yun 怀孕
huai'zhe 怀着
huan'bao 环保
huan'cheng 换成
huan'chong 缓冲
huan'cun 缓存
huan'ge 换个
huan'gei 还给
huan'huan 缓缓
huan'jie 缓解 环节
huan'jing 环境
huan'kuan 还款
huan'lai 换来
huan'le 换了 欢乐
huan'man 缓慢
huan'qiu 环球
huan'qu 换取
huan'shang 换上
huan'xi 欢喜
huan'xiang 幻想
huan'xing 唤醒
huan'ying 欢迎
huan'you 患有
huan'yuan 还原
huan'zhe 患者
huang'dan 黄疸
huang'di 皇帝
huang'gua 黄瓜
huang'guan 皇冠
huang'he 黄河
huang'hou 皇后
huang'hun 黄昏
huang'jia 皇家
huang'jin 黄金
huang'ma 黄码 皇马
huang'se 黄色
huang'shan 黄山
huang'shang 皇上
huang'yan 谎言
huang'you 黄油
hui'ba 会把
hui'bao 汇报 回报
hui'bei 会被
hui'ben 绘本
hui'bi 回避 会比
hui'chang 会场
hui'che 回车
hui'chen 灰尘
hui'cheng 回城
hui'da 回答
hui'dao 回到
hui'dui 会对
hui'er 会儿
hui'fu 回复 恢复
hui'gei 会给 汇给
hui'geng 会更
hui'gu 回顾
hui'gui 回归
hui'guo 回国 回过
hui'he 汇合 回合
hui'hen 会很
hui'hua 绘画
hui'huang 辉煌
hui'ji 汇集
hui'jia 回家
hui'jian 会见
hui'jiang 会将
hui'ju 汇聚
hui'kuan 汇款
hui'lai 回来
hui'luo 回落
hui'lv 汇率
hui'mie 毁灭
hui'pu 惠普
hui'qu 回去 会去
hui'rang 会让
hui'se 灰色
hui'shang 会上
hui'sheng 回升
hui'shi 回事 会使 会是
hui'shou 回收 回首
hui'shuo 会说 回说
hui'suo 会所
hui'tan 会谈
hui'tiao 回调
hui'tie 回帖
hui'tong 会同
hui'tou 回头
hui'wei 回味
hui'wen 会问
hui'xiang 回想
hui'xin 回信
hui'yi 会议 回忆
hui'ying 回应
hui'yong 会用
hui'you 会有
hui'yuan 会员
hui'zai 会在
hui'zhang 会长
hui'zhi 绘制
hui'zhou 惠州
hui'zong 汇总
hui'zuo 会做
hun'dan 混蛋
hun'dong 混动
hun'dun 混沌
hun'he 混合
hun'hou 婚后
hun'li 婚礼
hun'luan 混乱
hun'mi 昏迷
hun'sha 婚纱
hun'shen 浑身
hun'xiao 混淆
hun'yin 婚姻
huo'ban 伙伴
huo'bao 火爆
huo'bi 货币
huo'che 火车 货车
huo'de 获得 活的 活得
huo'dong 活动
huo'gai 活该
huo'guang 火光
huo'guo 火锅
huo'hua 火花
huo'jian 火箭
huo'jiang 或将 获奖
huo'ju 火炬
huo'kuan 货款
huo'le 火了
huo'li 活力 获利 火力
huo'po 活泼
huo'qu 获取
huo're 火热
huo'sai 活塞
huo'sheng 获胜
huo'shi 或是
huo'wu 货物
huo'xi 获悉
huo'xing 火星 活性
huo'xu 或许
huo'yan 火焰
huo'ying 火影
huo'yuan 货源
huo'yue 活跃
huo'yun 货运
huo'zai 火灾 活在
huo'zhe 或者 活着
ji'ba 鸡巴
ji'bai 击败 几百
ji'ben 基本 几本
ji'bian 几遍 即便
ji'bie 级别
ji'bing 疾病
ji'bu 几步 既不
ji'ceng 基层
ji'chang 机场
ji'cheng 继承 集成
ji'chu 基础
ji'ci 几次
ji'cuo 记错
ji'da 极大 几大
ji'dan 鸡蛋
ji'de 记得 级的
ji'di 基地 极低
ji'dian 几点 极点 机电
ji'diao 基调
ji'dong 激动
ji'du 极度 季度 嫉妒
ji'duan 极端
ji'duo 几多
ji'e 饥饿
ji'fa 激发 技法
ji'fang 机房
ji'fei 计费
ji'fen 积分 几分
ji'fu 肌肤
ji'gao 极高
ji'ge 几个 及格
ji'gou 机构
ji'guan 机关
ji'guang 激光
ji'hao 记号 几号
ji'he 集合 几何
ji'hu 几乎
ji'hua 计划
ji'hui 机会
ji'huo 激活
ji'ji 积极
ji'jia 几家
ji'jian 几件
ji'jiang 即将
ji'jiao 计较
ji'jie 季节
ji'jin 基金
ji'jing 寂静
ji'jiu 急救
ji'ju 几句 极具 急剧
ji'ke 即可
ji'kuan 几款
ji'lei 积累 几类
ji'li 激励 吉利 极力
ji'liang 计量 剂量
ji'lie 激烈
ji'lin 吉林
ji'lu 记录 纪录
ji'lv 几率 纪律
ji'mang 急忙
ji'mi 机密
ji'ming 几名
ji'mo 寂寞
ji'nan 济南
ji'neng 技能 机能 既能
ji'nian 几年 纪念
ji'nv 妓女
ji'pian 几片
ji'piao 机票
ji'pin 极品
ji'qi 机器 及其 记起 极其 激起
ji'qian 几千
ji'qiang 极强
ji'qiao 技巧
ji'qing 激情
ji'qiu 急求
ji'qun 集群
ji'ran 既然
ji'rou 鸡肉 肌肉
ji'sha 急刹
ji'shao 极少
ji'shen 机身
ji'shi 及时 即使 即时 几十 既是 计时 即是 几时
ji'shu 技术 基数
ji'si 急死
ji'su 激素 急速
ji'suan 计算
ji'sui 几岁
ji'ta 吉他
ji'tang 鸡汤
ji'ti 集体 机体
ji'tian 几天 吉田
ji'tiao 几条
ji'tuan 集团
ji'tuo 寄托
ji'wan 几万
ji'wei 极为 几位 即为
ji'xia 几下 记下
ji'xian 极限
ji'xiang 迹象 吉祥 机箱
ji'xiao 绩效
ji'xie 机械
ji'xin 机芯
ji'xing 机型 急性 畸形
ji'xu 继续 急需 积蓄
ji'ya 挤压
ji'yao 既要
ji'yi 记忆
ji'yin 基因
ji'you 既有
ji'yu 基于 给予 机遇 急于
ji'zai 记载
ji'zhan 基站
ji'zhang 几张 记账
ji'zhe 记者 急着
ji'zhi 机制 极致 几只
ji'zhong 集中 几种
ji'zhu 记住 脊柱
ji'zhun 基准
ji'zi 机子
ji'zu 机组
jia'ban 加班
jia'bin 嘉宾
jia'che 驾车
jia'cheng 加成
jia'chi 加持
jia'da 加大
jia'de 假的 加的 家的
jia'dian 加点 家电
jia'ding 假定
jia'fang 甲方
jia'fen 加分
jia'ge 价格 加个
jia'gei 嫁给
jia'gong 加工
jia'gou 架构
jia'huo 家伙 假货
jia'jiao 家教
jia'jin 加紧
jia'ju 家具 家居 加剧
jia'kuai 加快
jia'le 加了
jia'li 家里
jia'mao 假冒
jia'men 家门
jia'meng 加盟
jia'mi 加密
jia'neng 佳能
jia'qi 假期
jia'qian 价钱
jia'qiang 加强
jia're 加热
jia'ren 家人 嫁人
jia'ri 假日
jia'ru 加入 假如
jia'shang 加上
jia'she 假设
jia'shen 加深
jia'shi 驾驶
jia'shu 家属
jia'su 加速
jia'ting 家庭
jia'wei 价位
jia'wo 加我
jia'xi 加息
jia'xiang 家乡
jia'xing 嘉兴
jia'xue 加血
jia'yi 加以
jia'yong 家用
jia'you 加油
jia'yu 驾驭
jia'yuan 家园
jia'zai 加载
jia'zhang 家长
jia'zhao 驾照
jia'zhi 价值 加之
jia'zhong 家中 加重
jia'zhu 家住
jia'zhuang 假装
jia'zi 架子
jia'zu 家族
jian'ao 煎熬
jian'bang 肩膀
jian'bie 鉴别
jian'cai 建材
jian'cang 建仓
jian'ce 检测 监测
jian'cha 检查 监察
jian'cheng 简称 建成
jian'chi 坚持 减持
jian'dan 简单
jian'dao 见到
jian'de 间的
jian'die 间谍
jian'ding 鉴定 坚定
jian'du 监督
jian'dui 舰队
jian'fei 减肥
jian'ge 间隔
jian'gu 兼顾
jian'guan 监管
jian'guo 见过 建国
jian'hang 建行
jian'hua 简化
jian'ji 剪辑
jian'jian 渐渐
jian'jiao 尖叫
jian'jie 简介 简洁 间接 见解
jian'ju 间距
jian'jue 坚决
jian'kang 健康
jian'kong 监控
jian'ku 艰苦
jian'le 见了
jian'li 建立 简历 监理
jian'mian 见面 减免
jian'mo 建模
jian'nan 艰难
jian'ni 见你
jian'pai 减排
jian'pan 键盘 间盘
jian'qiang 坚强
jian'qing 减轻
jian'quan 健全
jian'ren 贱人
jian'rong 兼容
jian'rui 尖锐
jian'ruo 减弱
jian'shao 减少
jian'she 建设
jian'shen 健身
jian'shi 监视 坚实 见识 件事
jian'shou 坚守
jian'su 减速
jian'suo 检索
jian'tao 检讨
jian'ti 简体
jian'tou 箭头
jian'xi 间隙
jian'xiao 减小
jian'xin 坚信 艰辛
jian'yan 检验
jian'yi 建议 简易
jian'yu 建于 鉴于 监狱
jian'yue 简约
jian'zao 建造
jian'zheng 见证
jian'zhi 简直 兼职 键值
jian'zhu 建筑
jiang'bei 将被
jiang'cong 将从
jiang'dao 讲到 降到
jiang'de 讲的 讲得
jiang'di 降低
jiang'dui 将对
jiang'guo 讲过
jiang'hu 江湖
jiang'hua 讲话
jiang'hui 将会
jiang'jia 降价
jiang'jiang 讲讲
jiang'jie 讲解
jiang'jin 奖金 将近
jiang'jiu 将就 讲究
jiang'jun 将军
jiang'ke 讲课 姜科
jiang'lai 将来
jiang'le 讲了
jiang'li 奖励
jiang'lin 降临
jiang'ling 将领
jiang'nan 江南
jiang'pin 奖品
jiang'qi 将其
jiang'shan 江山
jiang'shi 将是 将使 僵尸 讲师
jiang'shu 讲述
jiang'su 江苏
jiang'ta 将他 将她 将它
jiang'wei 将为
jiang'wen 降温
jiang'xi 江西
jiang'xiang 奖项
jiang'yao 将要
jiang'yi 将以
jiang'you 酱油 将有 将由
jiang'yu 将于
jiang'zai 将在
jiang'zhen 讲真
jiang'zuo 讲座
jiao'ao 骄傲
jiao'ban 搅拌
jiao'ben 脚本
jiao'bu 脚步
jiao'cai 教材
jiao'cha 交叉 较差
jiao'chang 较长
jiao'che 轿车
jiao'cheng 教程
jiao'da 较大 交大
jiao'dai 交代 交待
jiao'dao 教导
jiao'de 教的
jiao'di 脚底 较低
jiao'dian 焦点
jiao'du 角度
jiao'duo 较多
jiao'fei 缴费
jiao'fu 交付 教父
jiao'gao 较高
jiao'gei 交给
jiao'hao 较好
jiao'hu 交互
jiao'huan 交换
jiao'hui 教会
jiao'huo 交货
jiao'ji 焦急
jiao'jie 交接
jiao'jing 交警
jiao'kuai 较快
jiao'le 叫了
jiao'lian 教练
jiao'liang 较量
jiao'liu 交流
jiao'luo 角落
jiao'lv 焦虑
jiao'na 缴纳 交纳
jiao'nang 胶囊
jiao'ni 教你
jiao'pian 胶片
jiao'qian 交钱
jiao'qiang 较强
jiao'qing 矫情
jiao'qu 郊区
jiao'ren 叫人
jiao'se 角色
jiao'shao 较少
jiao'shi 教师 教室
jiao'shou 教授
jiao'ta 叫他
jiao'tan 交谈
jiao'tang 焦糖 教堂
jiao'ti 交替
jiao'tong 交通
jiao'wang 交往
jiao'wei 较为
jiao'wo 叫我 教我
jiao'xia 脚下
jiao'xiao 娇小 较小
jiao'xue 教学
jiao'xun 教训
jiao'yi 交易
jiao'you 交友
jiao'yu 教育
jiao'zheng 矫正
jiao'zhu 教主
jiao'zi 饺子
jiao'zuo 叫做
jie'ceng 阶层
jie'chu 接触 解除 杰出
jie'ci 借此
jie'da 解答
jie'dai 接待
jie'dao 街道 接到
jie'dian 节点
jie'ding 界定
jie'du 解读
jie'duan 阶段
jie'fang 解放
jie'fu 姐夫
jie'geng 接梗
jie'gou 结构
jie'gui 接轨
jie'guo 结果 接过
jie'he 结合
jie'hun 结婚
jie'ji 阶级
jie'jian 借鉴
jie'jie 姐姐
jie'jin 接近
jie'jing 捷径 结晶
jie'ju 结局
jie'jue 解决
jie'kai 解开 揭开
jie'ke 皆可
jie'kou 借口 接口
jie'kuan 借款
jie'le 借了
jie'lian 接连
jie'lu 揭露
jie'lun 结论
jie'ma 解码
jie'mei 姐妹
jie'mi 揭秘 解密
jie'mian 界面
jie'mu 节目
jie'na 接纳
jie'neng 节能
jie'pou 解剖
jie'qian 借钱
jie'ri 节日
jie'ru 接入 介入
jie'san 解散
jie'shang 街上
jie'shao 介绍
jie'sheng 节省
jie'shi 解释 届时 结实 揭示 结识
jie'shou 接受 接收 接手
jie'shu 结束
jie'shuo 解说
jie'suan 结算
jie'suo 解锁
jie'ting 接听
jie'tou 街头
jie'tu 截图
jie'tuo 解脱
jie'wei 结尾
jie'xi 解析
jie'xian 界限
jie'xiao 揭晓
jie'ya 解压
jie'yi 介意
jie'yong 借用
jie'yu 介于
jie'yue 节约
jie'zhe 接着 借着
jie'zhi 截止 截至 戒指 介质
jie'zhong 接种
jie'zhu 借助
jie'zou 节奏
jin'bi 金币
jin'bu 进步
jin'chang 进场
jin'cheng 进程 进城
jin'chu 进出
jin'dai 近代
jin'du 进度
jin'e 金额
jin'er 进而 今儿
jin'gang 金刚
jin'gong 进攻 仅供
jin'guan 尽管
jin'hou 今后
jin'hu 近乎
jin'hua 进化 金华
jin'huo 进货
jin'ji 紧急 晋级
jin'jie 进阶
jin'jin 仅仅 紧紧
jin'jun 进军
jin'kou 进口
jin'kuai 尽快
jin'lai 进来 近来
jin'le 进了
jin'li 尽力
jin'liang 尽量
jin'men 进门
jin'mi 紧密
jin'nian 今年 近年
jin'pai 金牌
jin'pao 浸泡
jin'qi 近期
jin'qian 金钱
jin'qing 尽情
jin'qiu 进球
jin'qu 进去 禁区
jin'ri 今日 近日
jin'rong 金融
jin'ru 进入
jin'se 金色
jin'shan 金山
jin'shen 谨慎
jin'sheng 晋升 今生
jin'shi 近视 进食
jin'shu 金属
jin'si 近似
jin'tian 今天
jin'tou 尽头
jin'wan 今晚
jin'wei 仅为
jin'xing 进行
jin'ye 今夜
jin'yong 禁用 金庸
jin'you 仅有
jin'zao 今早 尽早
jin'zhan 进展
jin'zhang 紧张
jin'zhi 禁止
jin'zhu 进驻
jin'zi 金子
jing'cai 精彩
jing'cha 警察
jing'chang 经常
jing'cheng 京城
jing'dian 经典 景点
jing'dong 京东
jing'du 精度 京都
jing'fang 警方
jing'fei 经费
jing'gao 警告
jing'guan 景观
jing'guo 经过
jing'hua 精华 净化
jing'ji 经济 竞技
jing'jie 境界
jing'jing 静静
jing'li 经历 经理 精力
jing'ling 精灵
jing'mai 静脉
jing'mao 经贸
jing'mei 精美
jing'mi 精密
jing'ming 精明
jing'nei 境内
jing'pian 镜片
jing'pin 精品
jing'qi 惊奇
jing'qing 敬请
jing'qu 景区
jing'que 精确
jing'ran 竟然
jing'ren 惊人
jing'sai 竞赛
jing'se 景色
jing'shen 精神
jing'shi 竟是
jing'sui 精髓
jing'tai 静态
jing'tan 惊叹
jing'ti 警惕 晶体
jing'ting 经停
jing'tong 精通
jing'tou 镜头
jing'wai 境外
jing'xi 惊喜 精细
jing'xiang 镜像 景象
jing'xin 精心
jing'xing 惊醒
jing'xuan 精选 竞选
jing'ya 惊讶
jing'yan 经验 惊艳
jing'ye 敬业 精液
jing'ying 经营 精英
jing'you 精油
jing'zheng 竞争
jing'zhi 精致 净值
jing'zhou 荆州
jing'zhui 颈椎
jing'zhun 精准
jing'zi 镜子 精子
jiu'ba 就把 酒吧
jiu'bei 就被
jiu'bi 就比 旧币
jiu'bie 就别
jiu'bu 就不
jiu'cai 韭菜
jiu'chan 纠缠
jiu'cheng 就成
jiu'ci 就此
jiu'cong 就从
jiu'dang 就当
jiu'dao 就到
jiu'de 就得
jiu'dei 就得
jiu'dian 酒店 九点
jiu'du 就读
jiu'fen 纠纷
jiu'gai 就该
jiu'gei 就给
jiu'gen 就跟
jiu'geng 就更
jiu'gou 就够 救狗
jiu'hao 就好
jiu'he 就和
jiu'hen 就很 旧恨
jiu'hui 就会
jiu'jiang 就将
jiu'jiao 就叫
jiu'jie 纠结
jiu'jing 究竟 酒精
jiu'jiu 舅舅 久久
jiu'kan 就看
jiu'ke 就可
jiu'lai 就来
jiu'le 久了
jiu'lian 就连
jiu'mei 就没
jiu'ming 救命
jiu'na 就拿
jiu'neng 就能
jiu'pa 就怕
jiu'qu 就去
jiu'rang 就让
jiu'ru 就如 九如
jiu'shi 就是
jiu'shu 救赎
jiu'shuo 就说
jiu'suan 就算
jiu'xian 就先
jiu'xiang 就像 就想 就象
jiu'xing 就行
jiu'yao 就要
jiu'ye 就业
jiu'yi 就医
jiu'yong 就用
jiu'you 就有
jiu'yuan 救援
jiu'yue 九月 就越
jiu'zai 就在 救灾
jiu'zhe 就这
jiu'zheng 纠正
jiu'zhi 救治
jiu'zhou 九州
jiu'zhu 救助
jiu'zou 就走
ju'ban 举办
ju'bao 举报
ju'bei 具备
ju'ben 剧本
ju'bu 局部
ju'chang 剧场
ju'ci 据此
ju'cuo 举措
ju'da 巨大
ju'dong 举动
ju'duo 居多
ju'e 巨额
ju'ge 举个 居哥
ju'he 聚合
ju'hua 菊花 句话
ju'hui 聚会 钜惠
ju'ji 剧集 聚集
ju'jiao 聚焦
ju'jue 拒绝
ju'li 距离 举例
ju'lie 剧烈
ju'mian 局面
ju'min 居民
ju'qi 举起
ju'qing 剧情
ju'ran 居然
ju'ren 巨人
ju'sang 沮丧
ju'shi 局势 居室
ju'shuo 据说
ju'ti 具体
ju'tou 剧透 巨头
ju'xian 局限
ju'xing 举行 巨星 巨型
ju'you 具有
ju'zhang 局长
ju'zhen 矩阵
ju'zhong 居中 剧中
ju'zhu 居住
ju'zi 句子 橘子
ju'zu 剧组
juan'kuan 捐款
juan'zeng 捐赠
juan'zhu 捐助
juan'zi 卷子
jue'bu 绝不 决不
jue'ce 决策
jue'de 觉得
jue'ding 决定
jue'dui 绝对
jue'ji 绝迹
jue'jin 掘金
jue'qi 崛起
jue'sai 决赛
jue'se 角色
jue'shi 绝世 爵士
jue'wang 绝望
jue'wu 觉悟
jue'xin 决心 觉新
jue'xing 觉醒
jue'yi 决议
jue'ze 抉择
jun'dui 军队
jun'fang 军方
jun'fen 均分
jun'gong 竣工
jun'guan 军官
jun'heng 均衡
jun'jia 均价
jun'ke 均可
jun'ren 军人
jun'shi 军事
jun'tuan 军团
jun'wei 均为
jun'xian 均线
jun'xun 军训
jun'you 均有 均由
jun'yun 均匀
jun'zhu 君主
jun'zi 君子
ka'ba 卡巴
ka'che 卡车
ka'de 卡的
ka'fei 咖啡
ka'hao 卡号
ka'ka 咔咔 卡卡
ka'la 卡拉
ka'pai 卡牌
ka'pian 卡片
ka'tong 卡通
kai'ban 开办
kai'cai 开采
kai'chang 开场
kai'che 开车
kai'chu 开出 开除
kai'chuang 开创
kai'dao 开到
kai'de 开的
kai'dian 开店
kai'duan 开端
kai'fa 开发
kai'fang 开放
kai'ge 开个
kai'gong 开工
kai'gua 开挂
kai'guan 开关
kai'hu 开户
kai'hua 开花
kai'hui 开会
kai'ji 开机
kai'ju 开局
kai'kou 开口
kai'kuo 开阔
kai'lai 开来
kai'lang 开朗
kai'le 开了
kai'men 开门
kai'mu 开幕
kai'pan 开盘
kai'pi 开辟
kai'pian 开篇
kai'qi 开启
kai'she 开设
kai'shi 开始
kai'shui 开水
kai'tong 开通
kai'tou 开头
kai'tuo 开拓
kai'xiao 开销
kai'xin 开心 开新
kai'xue 开学
kai'ye 开业
kai'yuan 开源
kai'zhan 开展
kai'zhang 开张
kai'zhe 开着
kai'zhi 开支
kan'ba 看吧
kan'bi 堪比
kan'bing 看病
kan'bu 看不
kan'cheng 看成 堪称
kan'chu 看出
kan'cuo 看错
kan'dai 看待 看呆
kan'dao 看到
kan'de 看的 看得
kan'deng 刊登
kan'dian 看点
kan'dong 看懂
kan'fa 看法
kan'guo 看过
kan'hao 看好
kan'jian 看见
kan'kan 看看
kan'lai 看来
kan'le 看了
kan'ni 看你
kan'qing 看清
kan'qiu 看球
kan'shang 看上
kan'shu 看书
kan'si 看似
kan'ta 看他
kan'wan 看完
kan'wang 看望
kan'wo 看我
kan'wu 刊物
kan'xia 看下
kan'xiang 看向
kan'zhe 看着
kan'zhong 看重 看中
kan'zuo 看作
kang'fu 康复
kang'ri 抗日
kang'ti 抗体
kang'xi 康熙
kang'yi 抗议
kang'zhan 抗战
kao'bei 拷贝
kao'cha 考察 考查
kao'chang 烤肠 考场
kao'dao 考到
kao'dian 考点
kao'gong 考公 考工 考功
kao'gu 考古
kao'guan 考官
kao'guo 考过
kao'he 考核
kao'jin 靠近
kao'le 考了
kao'liang 考量
kao'lv 考虑
kao'ping 考评
kao'pu 靠谱
kao'qian 靠前
kao'shang 考上
kao'sheng 考生
kao'shi 考试
kao'ti 考题
kao'wan 考完
kao'xiang 烤箱
kao'yan 考验 考研
kao'zhe 靠着
kao'zheng 考证
ke'ai 可爱
ke'bei 可悲
ke'ben 课本
ke'bi 可比 科比
ke'bu 可不
ke'chang 客场
ke'che 客车
ke'cheng 课程
ke'da 可达 科大
ke'fou 可否
ke'fu 客服 克服
ke'gong 可供
ke'guan 客观 可观
ke'hu 客户
ke'hua 刻画
ke'huan 科幻
ke'ji 科技
ke'jian 可见 课件
ke'jin 氪金
ke'kao 可靠
ke'ke 可可 苛刻
ke'le 可乐
ke'li 颗粒
ke'lian 可怜
ke'long 克隆
ke'lu 刻录
ke'mu 科目
ke'nan 柯南
ke'neng 可能
ke'pa 可怕
ke'pu 科普
ke'qi 客气
ke'ren 客人
ke'shang 课上
ke'shi 可是 可使 科室
ke'shuo 可说
ke'sou 咳嗽
ke'tang 课堂
ke'ti 课题
ke'ting 客厅
ke'wang 渴望
ke'wei 可为 可谓
ke'wen 课文
ke'wo 可我
ke'wu 可恶
ke'xi 可惜
ke'xiao 可笑
ke'xin 可信
ke'xing 可行
ke'xuan 可选
ke'xue 科学
ke'yan 科研 可言
ke'yi 可以 刻意 可疑
ke'yong 可用
ke'yun 客运
ke'zai 可在
ke'zhang 科长
ke'zhen 可真
ke'zhi 克制 可知
ken'ding 肯定
kong'bai 空白
kong'bu 恐怖
kong'ge 空格
kong'gu 控股
kong'huang 恐慌
kong'jian 空间 控件
kong'ju 恐惧
kong'jun 空军
kong'long 恐龙
kong'pa 恐怕
kong'qi 空气
kong'qian 空前
kong'tiao 空调
kong'xian 空闲
kong'xu 空虚
kong'zhi 控制
kong'zhong 空中
kong'zi 孔子
kou'an 口岸
kou'bei 口碑
kou'chu 扣除
kou'dai 口袋
kou'gan 口感
kou'hao 口号
kou'qi 口气
kou'qiang 口腔
kou'qin 口琴
kou'shui 口水
kou'tou 口头
kou'wei 口味
kou'yin 口音
kou'yu 口语
kou'zhao 口罩
kou'zhong 口中
ku'cun 库存
ku'ku 苦苦
ku'le 哭了
ku'lou 骷髅
ku'nan 苦难
ku'nao 苦恼
ku'qi 哭泣
ku'zao 枯燥
ku'zi 裤子
kua'da 夸大
kua'guo 跨国
kua'jiang 夸奖
kua'jing 跨境
kua'kao 跨考
kua'yue 跨越
kua'zhang 夸张
kuai'can 快餐
kuai'chuan 快船
kuai'dao 快到
kuai'di 快递
kuai'dian 快点
kuai'gan 快感
kuai'ji 会计
kuai'jie 快捷
kuai'kuai 快快
kuai'lai 快来
kuai'le 快乐
kuai'men 快门
kuai'qian 块钱
kuai'qu 快去
kuai'shou 快手
kuai'su 快速
kuai'yao 快要
kuai'zi 筷子
kuan'dai 宽带
kuan'du 宽度
kuan'ping 宽屏
kuan'rong 宽容
kuan'shi 款式
kuan'song 宽松
kuan'xiang 款项
kuang'gong 矿工
kuang'jia 框架
kuang'qie 况且
kuang're 狂热
kui'le 亏了
kui'qian 亏钱
kui'sun 亏损
kun'bang 捆绑
kun'huo 困惑
kun'jing 困境
kun'ming 昆明
kun'nan 困难
kun'rao 困扰
kun'shan 昆山
kuo'chong 扩充
kuo'da 扩大
kuo'rong 扩容
kuo'san 扩散
kuo'zhan 扩展
kuo'zhang 扩张
la'ba 喇叭
la'dao 拉到
la'dong 拉动
la'hei 拉黑
la'ji 垃圾
la'jiao 辣椒
la'kai 拉开
la'la 拉拉
la'sa 拉萨
la'shen 拉伸
la'sheng 拉升
la'xia 拉下
la'zai 拉在
la'zhe 拉着
la'zhu 蜡烛
lai'ba 来吧
lai'dao 来到
lai'de 来的 来得
lai'dian 来电
lai'fang 来访
lai'ge 来个
lai'guo 来过
lai'hui 来回
lai'jiang 来讲
lai'kan 来看
lai'le 来了
lai'lin 来临
lai'shuo 来说
lai'wang 来往
lai'xie 来写
lai'xin 来信
lai'yuan 来源
lai'zhao 来找
lai'zhe 来着
lai'zi 来自
lai'zuo 来做
lan'ban 篮板
lan'chou 蓝筹
lan'de 懒得
lan'jie 拦截
lan'mu 栏目
lan'qiu 篮球
lan'se 蓝色
lan'tian 蓝天
lan'ya 蓝牙
lan'yong 滥用
lan'zhou 兰州
lang'chao 浪潮
lang'du 朗读
lang'fei 浪费
lang'man 浪漫
lang'qin 浪琴
lao'ba 老爸
lao'bai 老白
lao'ban 老板
lao'da 老大
lao'dao 唠叨
lao'die 老爹
lao'dong 劳动
lao'er 老二
lao'ge 老哥
lao'gong 老公
lao'hu 老虎
lao'hua 老化
lao'jia 老家
lao'lao 牢牢 姥姥
lao'le 老了
lao'luo 老罗
lao'ma 老妈
lao'nian 老年 老蔫
lao'niang 老娘
lao'pai 老牌
lao'po 老婆
lao'ren 老人 老任
lao'shi 老是 老师 老实
lao'shu 老鼠
lao'tian 老天
lao'tou 老头
lao'wai 老外
lao'wang 老王
lao'wu 劳务
lao'xiang 老乡
lao'xiong 老兄
lao'ye 老爷
lao'zhang 老张
lao'zi 老子
lao'zong 老总
le'ba 了吧 乐吧
le'ge 了个 乐哥
le'guan 乐观
le'le 乐乐
le'ma 了吗
le'me 了么
le'ne 了呢
le'qu 乐趣
le'ta 了他
le'wo 了我
le'xia 了下
le'xie 了些
le'yi 乐意 了一
le'yuan 乐园
lei'bi 类比
lei'bie 类别
lei'da 雷达
lei'ji 累计 累积
lei'le 累了
lei'mu 泪目
lei'shen 雷神
lei'shui 泪水
lei'si 类似 累死
lei'ting 雷霆
lei'xing 类型
leng'dan 冷淡
leng'jing 冷静
leng'men 冷门
leng'mo 冷漠
leng'que 冷却
leng'shui 冷水
li'an 李安
li'bai 礼拜 李白
li'bian 里边
li'bie 离别
li'cai 理财
li'chang 立场
li'cheng 历程
li'dai 历代
li'de 里的
li'du 力度
li'fa 理发 立法
li'gong 理工
li'hai 厉害
li'hao 利好
li'hui 理会
li'hun 离婚
li'ji 立即
li'jian 利剑
li'jiang 丽江
li'jie 理解
li'jing 历经
li'ju 例句
li'kai 离开
li'ke 立刻 理科
li'kong 利空
li'lai 历来
li'liang 力量
li'lun 理论
li'lv 利率
li'ma 立马
li'mao 礼貌
li'mi 厘米
li'mian 里面
li'ming 黎明
li'nian 理念 历年
li'pei 理赔
li'pin 礼品
li'pu 离谱
li'qi 力气 利器
li'qiu 力求
li'qu 离去
li'ru 例如
li'run 利润
li'shi 历史
li'ti 立体
li'tou 里头
li'wai 例外
li'wo 离我
li'wu 礼物
li'xi 利息
li'xian 离线
li'xiang 理想 立项
li'xing 理性
li'xue 力学
li'yi 利益 礼仪
li'yong 利用
li'you 理由 里有
li'yu 利于
li'zheng 力争
li'zhi 离职 理智
li'zi 例子 栗子 离子 粒子
li'zu 立足
lia'ren 俩人
lian'ai 恋爱
lian'bang 联邦
lian'bu 脸部
lian'de 练的
lian'dong 联动
lian'ge 连个
lian'he 联合
lian'hong 脸红
lian'hua 莲花
lian'ji 练级
lian'jia 廉价
lian'jie 链接 连接
lian'le 练了
lian'lian 连连
lian'luo 联络
lian'mang 连忙
lian'meng 联盟
lian'pi 脸皮
lian'qing 恋情
lian'ren 恋人
lian'sai 联赛
lian'se 脸色
lian'shang 脸上
lian'shou 联手
lian'suo 连锁
lian'tong 联通
lian'wang 联网
lian'xi 联系 练习
lian'xian 连线
lian'xiang 联想
lian'xu 连续
lian'zai 连载
lian'zhe 连着
liang'an 两岸
liang'bei 两杯
liang'ben 两本
liang'bian 两边 两遍
liang'bu 两部
liang'ce 两侧
liang'chan 量产
liang'che 辆车
liang'ci 两次
liang'da 两大
liang'di 两地
liang'dian 亮点 两点
liang'du 亮度
liang'fen 两份
liang'ge 两个
liang'guo 两国
liang'hao 良好
liang'hua 量化 亮化 两化
liang'ji 两级
liang'jia 两家
liang'jian 两件
liang'jie 谅解
liang'ju 两句
liang'kuai 凉快 两块
liang'kuan 两款
liang'lei 两类
liang'ming 两名
liang'nian 两年
liang'nv 靓女
liang'pian 两篇
liang'qian 两千
liang'ren 两人
liang'san 两三
liang'shi 粮食 两市
liang'shou 两手
liang'tai 两台
liang'tao 两套
liang'tian 两天
liang'tiao 两条
liang'wan 两万
liang'wei 两位 两委
liang'xiang 亮相 两项
liang'xin 良心
liang'xing 良性
liang'yang 两样
liang'zhang 两张
liang'zhe 两者
liang'zhi 两只 良知
liang'zhong 两种
liang'zhou 两周
liang'zi 量子
liao'fa 疗法
liao'jie 了解
liao'liao 聊聊
liao'ning 辽宁
liao'tian 聊天
liao'xiao 疗效
lie'biao 列表
lie'che 列车
lie'chu 列出
lie'ju 列举
lie'ren 猎人
lie'ru 列入
lie'shi 烈士
lie'tou 猎头
lie'wei 列为
lin'chuang 临床
lin'jin 临近
lin'ju 邻居
lin'mo 临摹
lin'shi 临时
lin'ye 林业
ling'chen 凌晨
ling'dao 领导
ling'gan 灵感
ling'hui 领会
ling'hun 灵魂
ling'huo 灵活
ling'jian 零件
ling'lei 另类
ling'qu 领取
ling'ren 令人
ling'sheng 铃声
ling'shi 零食
ling'shou 零售
ling'ting 聆听
ling'tu 领土
ling'wai 另外
ling'wo 令我
ling'wu 领悟
ling'xian 领先
ling'xiu 领袖
ling'yi 另一
ling'ying 领英
ling'you 另有
ling'yu 领域
liu'bei 刘备
liu'chan 流产
liu'chang 流畅
liu'cheng 流程
liu'chu 流出
liu'chuan 流传 流川
liu'cun 留存
liu'da 溜达 六大
liu'dian 六点
liu'dong 流动
liu'ge 六个 留个
liu'gei 留给
liu'hai 刘海
liu'ji 六级
liu'lan 浏览
liu'lang 流浪
liu'lei 流泪
liu'lian 留恋
liu'liang 流量
liu'mang 流氓
liu'nian 六年
liu'pai 流派
liu'ru 流入
liu'shi 六十 流失
liu'shui 流水
liu'tang 流淌
liu'tong 流通
liu'xia 留下
liu'xiang 流向 刘翔
liu'xing 流行 流星
liu'xue 留学 流血
liu'yan 留言
liu'yi 六一 留意
liu'yu 流域
liu'yue 六月
liu'zai 留在
liu'zhe 留着
liu'zhu 留住
liu'zhuan 流转
long'duan 垄断
long'tou 龙头
long'zhao 笼罩
long'zhong 隆重
long'zhu 龙珠
lou'chu 露出
lou'dong 漏洞
lou'fang 楼房
lou'pan 楼盘
lou'shang 楼上
lou'shi 楼市
lou'ti 楼梯
lou'xia 楼下
lou'zhu 楼主
lu'bian 路边
lu'cheng 路程
lu'chu 露出
lu'duan 路段
lu'fei 路费
lu'guo 路过
lu'jing 路径
lu'jun 陆军
lu'kou 路口
lu'mian 路面
lu'neng 鲁能
lu'qu 录取
lu'ren 路人
lu'ru 录入
lu'shang 路上
lu'xian 路线
lu'xiang 录像
lu'xu 陆续
lu'xun 鲁迅
lu'yin 录音
lu'yong 录用
lu'you 路由
lu'zhi 录制
lu'zi 路子
luan'ma 乱码
luan'shuo 乱说
lue'you 略有
lun'dao 轮到
lun'dian 论点
lun'dun 伦敦
lun'hui 轮回
lun'ju 论据
lun'kuo 轮廓
lun'li 伦理
lun'liu 轮流
lun'shu 论述
lun'tai 轮胎
lun'tan 论坛
lun'wei 沦为
lun'wen 论文
lun'yu 论语
lun'zheng 论证
luo'bo 萝卜
luo'di 落地
luo'hou 落后
luo'hu 落户
luo'ji 逻辑
luo'lie 罗列
luo'ma 罗马
luo'shi 落实
luo'si 螺丝
luo'suo 啰唆 罗嗦
luo'ti 裸体
luo'xia 落下
luo'yang 洛阳
luo'ye 落叶
luo'zai 落在
lv'cha 绿茶
lv'cheng 旅程
lv'di 绿地
lv'guan 旅馆
lv'hua 绿化
lv'ke 旅客
lv'se 绿色
lv'shi 律师
lv'tu 旅途
lv'xing 旅行 履行
lv'you 旅游
ma'bi 麻痹
ma'ci 马刺
ma'ding 马丁
ma'fan 麻烦
ma'jia 马甲
ma'jiang 麻将
ma'ke 马克
ma'li 马力
ma'lu 马路
ma'ma 妈妈
ma'mu 麻木
ma'nong 码农
ma'ren 骂人
ma'shang 马上
ma'tong 马桶
ma'tou 码头
ma'wo 骂我
ma'yi 蚂蚁
ma'yun 马云
ma'zi 码字
ma'zui 麻醉
mai'cai 买菜
mai'chang 卖场
mai'che 买车
mai'chu 卖出
mai'dan 买单
mai'dao 买到
mai'de 买的 买得 卖的
mai'dian 买点 卖点
mai'diao 卖掉
mai'fang 买房 卖方 买方
mai'ge 买个
mai'gei 卖给
mai'guo 买过
mai'jia 卖家 买家
mai'jin 买进
mai'ke 麦克
mai'lai 买来
mai'le 买了 卖了
mai'mai 买卖
mai'piao 买票
mai'ru 买入
mai'xia 买下
man'bu 漫步
man'chang 漫长
man'fen 满分
man'hao 蛮好
man'hua 漫画
man'le 满了
man'lian 满脸 曼联
man'man 慢慢
man'tou 馒头
man'wei 漫威
man'xing 慢性
man'yan 蔓延
man'yi 满意
man'you 漫游
man'zu 满足
mang'guo 芒果
mang'lu 忙碌
mang'mang 茫茫
mang'mu 盲目
mang'ran 茫然
mang'zhe 忙着
mao'bing 毛病
mao'chong 冒充
mao'chu 冒出
mao'dun 矛盾
mao'jin 毛巾
mao'kong 毛孔
mao'mao 猫猫 毛毛
mao'mi 猫咪
mao'si 貌似
mao'tai 茅台
mao'xian 冒险
mao'yi 毛衣 贸易
mao'zhe 冒着
mao'zi 帽子
me'me 么么
mei'bai 美白
mei'chi 没吃
mei'ci 每次
mei'cuo 没错
mei'dang 每当
mei'dao 每到
mei'de 美的 美德 没得
mei'di 美帝 没底
mei'dian 没电
mei'dui 没对
mei'fa 没法
mei'gan 美感
mei'ge 每个
mei'gong 美工
mei'gu 美股 每股
mei'guan 没关 美观
mei'gui 玫瑰 美规
mei'guo 美国
mei'hao 美好
mei'hua 美化 梅花
mei'jian 没见
mei'jie 没接 媒介
mei'jin 美金 没劲
mei'jing 美景
mei'ju 美剧
mei'jun 美军
mei'kan 没看
mei'kong 没空
mei'kuang 煤矿
mei'lai 没来
mei'le 没了
mei'li 美丽 魅力
mei'mao 眉毛
mei'mei 妹妹 美眉 每每
mei'miao 美妙
mei'neng 没能
mei'nian 每年
mei'nv 美女
mei'qian 没钱
mei'qu 没去
mei'ren 没人 每人 美人
mei'ri 每日
mei'rong 美容
mei'sha 没啥
mei'shi 没事 美食 美式
mei'shu 美术
mei'shuo 没说
mei'tan 煤炭
mei'ti 媒体
mei'tian 每天
mei'tou 眉头
mei'tuan 美团
mei'wan 没完
mei'wei 美味 每位
mei'xi 没戏
mei'xiang 没想
mei'xue 美学
mei'yi 每一
mei'yong 没用
mei'you 没有
mei'yuan 美元
mei'yue 每月
mei'zhong 每种
mei'zhou 每周
mei'zhun 没准
mei'zi 妹子
mei'zu 每组
men'de 闷的 们的
men'dian 门店
men'hu 门户
men'jiang 门将
men'kan 门槛
men'kou 门口
men'pai 门派
men'piao 门票
men'qian 门前
men'wai 门外
men'zhen 门诊
meng'dao 梦到
meng'gu 蒙古
meng'huan 梦幻
meng'jian 梦见
meng'jing 梦境
meng'li 梦里
meng'lie 猛烈
meng'long 朦胧
meng'xiang 梦想
meng'xin 萌新
meng'zhong 梦中
mi'bu 弥补
mi'du 密度
mi'fan 米饭
mi'feng 密封
mi'gong 迷宫
mi'hu 迷糊
mi'huo 迷惑
mi'ji 密集
mi'lan 米兰
mi'lian 迷恋
mi'lu 迷路
mi'ma 密码
mi'man 弥漫
mi'mang 迷茫
mi'mi 秘密 咪咪
mi'ni 迷你
mi'qie 密切
mi'ren 迷人
mi'shi 迷失
mi'shu 秘书
mi'xin 迷信
mian'ban 面板
mian'bao 面包
mian'bu 面部
mian'de 免得
mian'dian 缅甸
mian'dui 面对
mian'fei 免费
mian'fen 面粉
mian'hua 棉花
mian'ji 面积
mian'ju 面具
mian'kong 面孔
mian'liao 面料
mian'lin 面临
mian'mao 面貌
mian'mo 面膜
mian'qian 面前
mian'qiang 勉强
mian'shang 面上
mian'shi 面试
mian'tiao 面条
mian'xiang 面向
mian'yi 免疫
mian'zi 面子
miao'hui 描绘
miao'sha 秒杀
miao'shu 描述
miao'xie 描写
miao'zhong 秒钟
miao'zhun 瞄准
mie'ba 灭霸
mie'jue 灭绝
mie'wang 灭亡
min'fa 民法
min'gan 敏感
min'gong 民工
min'guo 民国
min'hang 民航
min'jian 民间
min'jie 敏捷
min'jing 民警
min'rui 敏锐
min'sheng 民生
min'shi 民事
min'su 民宿
min'yao 民谣
min'yi 民意
min'ying 民营
min'zhong 民众
min'zhu 民主
min'zu 民族
ming'bai 明白
ming'chao 明朝
ming'cheng 名称
ming'ci 名词
ming'dai 明代
ming'dan 名单
ming'e 名额
ming'hao 命好
ming'ji 明基
ming'jiang 名将
ming'jiao 名叫
ming'lang 明朗
ming'liang 明亮
ming'ling 命令
ming'ming 明明 命名
ming'nian 明年
ming'pai 名牌
ming'pian 名片
ming'qi 名气
ming'que 明确
ming'ren 名人 鸣人
ming'ri 明日
ming'sheng 名声
ming'ti 命题
ming'tian 明天
ming'wei 名为
ming'xi 明细
ming'xian 明显
ming'xiang 冥想
ming'xiao 名校
ming'xing 明星
ming'yan 名言
ming'yi 名义
ming'yu 名誉
ming'yue 明月
ming'yun 命运
ming'zao 明早
ming'zhi 明知 明智
ming'zhong 命中
ming'zhu 明珠
ming'zi 名字
mo'ban 模板
mo'ca 摩擦 磨擦
mo'dao 摸到
mo'fa 魔法
mo'fan 模范
mo'fang 模仿
mo'fei 莫非
mo'gu 蘑菇
mo'gui 魔鬼
mo'hu 模糊
mo'jie 魔戒
mo'ju 模具
mo'kuai 模块
mo'li 魔力
mo'luo 没落
mo'ming 莫名
mo'mo 默默 摸摸
mo'ni 模拟
mo'qi 默契
mo'ren 默认
mo'sheng 陌生 默笙
mo'shi 模式
mo'shou 没收 魔兽
mo'shu 魔术
mo'sun 磨损
mo'suo 摸索
mo'te 模特
mo'tuo 摩托
mo'wei 末尾
mo'xing 模型
mo'yang 模样
mo'yu 摸鱼
mou'bao 某宝
mou'ge 某个
mou'mou 某某
mou'ren 某人
mou'tian 某天
mou'wei 某位
mou'xie 某些
mou'yi 某一
mou'zhong 某种
mu'ban 模板
mu'biao 目标
mu'cai 木材
mu'ce 目测
mu'dan 牡丹
mu'di 目的 墓地
mu'guang 目光
mu'hou 幕后
mu'lu 目录
mu'ma 木马
mu'qian 目前
mu'qin 母亲
mu'rong 慕容
mu'shi 牧师
mu'tou 木头
mu'xiao 母校
mu'xing 木星
mu'yang 模样
mu'yu 母语
na'bang 那帮
na'bian 那边
na'chang 那场
na'chu 拿出
na'ci 那次
na'cui 纳粹
na'dao 拿到
na'de 拿的
na'dian 那点
na'duan 那段
na'er 哪儿 那儿
na'fen 那份
na'ge 那个 哪个 拿个
na'guo 拿过
na'hai 那还
na'han 呐喊
na'hao 那好
na'hui 那会
na'jia 那家 哪家
na'jian 那件
na'jiao 那叫
na'jiu 那就
na'ju 那句
na'kuai 那块
na'lai 拿来 哪来
na'le 拿了
na'li 哪里 那里
na'me 那么
na'men 纳闷
na'mi 纳米
na'na 娜娜
na'neng 哪能
na'ni 那你
na'nian 那年
na'pa 哪怕
na'qi 拿起
na'qian 拿钱
na'qu 拿去
na'ren 那人
na'ru 纳入
na'shi 那是 那时
na'shou 那首
na'shuang 那双
na'shui 纳税
na'ta 那他
na'tao 那套
na'tian 那天 哪天
na'tiao 那条
na'wei 那位 哪位
na'wo 那我
na'xia 拿下
na'xie 那些 哪些
na'yang 那样
na'ye 那也
na'yi 那一
na'you 哪有
na'zhang 那张
na'zhe 拿着
na'zhi 那只
na'zhong 那种 哪种
na'zou 拿走
nai'cha 奶茶
nai'fen 奶粉
nai'he 奈何
nai'li 耐力
nai'ma 奶妈
nai'nai 奶奶
nai'niu 奶牛
nai'shi 乃是
nai'xin 耐心
nai'zhi 乃至
nan'bei 南北
nan'bu 南部
nan'chang 南昌
nan'da 南大
nan'dao 难道
nan'de 男的 难得
nan'dian 难点
nan'du 难度
nan'fang 南方 男方
nan'fei 南非
nan'guai 难怪
nan'guo 难过
nan'hai 男孩 南海
nan'hang 南航
nan'jing 南京
nan'kan 难看
nan'lu 南路
nan'mian 难免
nan'ning 南宁
nan'nv 男女
nan'ren 男人
nan'shan 南山
nan'sheng 男生
nan'shi 男士
nan'shou 难受
nan'shuo 难说
nan'song 南宋
nan'ti 难题
nan'ting 难听
nan'tong 南通
nan'wang 难忘
nan'xing 男性
nan'yi 难以
nan'you 男友
nan'zhu 男主
nan'zi 男子
nao'bu 脑补
nao'can 脑残
nao'dai 脑袋
nao'dong 脑洞
nao'hai 脑海
nao'huo 恼火
nao'zhong 闹钟
nao'zi 脑子
ne'ge 呢个
nei'bian 那边
nei'bu 内部
nei'ce 内测
nei'ci 那次
nei'cun 内存
nei'dan 内胆
nei'di 内地
nei'han 内涵
nei'he 内核
nei'jia 那家
nei'juan 内卷
nei'ku 内裤
nei'mu 内幕
nei'rong 内容
nei'shi 内饰
nei'tian 那天
nei'tui 内推
nei'wai 内外
nei'wang 内网
nei'wei 那位
nei'xian 内线
nei'xiang 内向
nei'xin 内心
nei'yi 内衣
nei'zai 内在
nei'zhan 内战
nei'zhang 那张
nei'zhi 内置
nei'zhong 那种
neng'ba 能把
neng'bei 能被
neng'bu 能不
neng'cong 能从
neng'da 能打
neng'fou 能否
neng'gan 能干
neng'gei 能给
neng'gou 能够
neng'hao 能耗
neng'he 能和
neng'li 能力
neng'liang 能量
neng'rang 能让
neng'shi 能使
neng'shuo 能说
neng'wei 能为
neng'yong 能用
neng'you 能有
neng'yuan 能源
neng'zai 能在
neng'zuo 能做
ni'ba 你把
ni'bu 你不
ni'cheng 昵称
ni'de 你的
ni'ding 拟定
ni'dou 你都
ni'dui 你对
ni'ge 你个
ni'hai 你还
ni'hao 你好
ni'he 你和
ni'hui 你会
ni'jia 你家
ni'jiang 你将
ni'jiu 你就
ni'kan 你看
ni'kang 尼康
ni'ke 你可
ni'lai 你来
ni'ma 尼玛 你妈
ni'mei 你没
ni'men 你们
ni'ming 匿名
ni'neng 你能
ni'o 你哦
ni'qu 你去
ni'shi 你是
ni'shuo 你说
ni'suo 你所
ni'tu 泥土
ni'wen 你问
ni'xi 逆袭
ni'xiang 你想
ni'yao 你要 拟邀
ni'ye 你也
ni'yong 你用 拟用
ni'you 你有 你又
ni'zai 你在 你再
ni'zhe 你这
ni'zhen 你真
ni'zhuan 逆转
ni'zuo 你做
nian'ban 年版
nian'bao 年报
nian'chu 年初
nian'dai 年代
nian'de 年的
nian'di 年底
nian'du 年度
nian'fen 年份
nian'hou 年后
nian'hui 年会
nian'ji 年纪 年级
nian'jian 年检 年间
nian'lai 年来
nian'ling 年龄
nian'mo 年末
nian'nei 年内
nian'nian 年年
nian'qian 年前
nian'qing 年轻 年青
nian'shao 年少
nian'tou 年头 念头
nian'xian 年限
nian'xin 年薪
nian'ya 碾压
niao'ren 鸟人
nin'de 您的
nin'dui 您对
nin'hai 您还
nin'hao 您好
nin'shi 您是
nin'you 您有
nin'zai 您在
ning'bo 宁波
ning'jing 宁静
ning'ju 凝聚
ning'ke 宁可
ning'meng 柠檬
ning'xia 宁夏
ning'yuan 宁愿 宁远
niu'bi 牛逼
niu'nai 牛奶
niu'niu 牛牛 妞妞
niu'pai 牛排
niu'qu 扭曲
niu'ren 牛人
niu'rou 牛肉
niu'shi 牛市
niu'yue 纽约
niu'zhuan 扭转
nong'chang 农场
nong'cun 农村
nong'dao 弄到
nong'de 弄得
nong'du 浓度
nong'ge 弄个
nong'hang 农行
nong'hao 弄好
nong'hou 浓厚
nong'hu 农户
nong'ji 农机
nong'li 农历
nong'min 农民
nong'suo 浓缩
nong'yao 农药
nong'ye 农业
nong'yu 浓郁
nu'li 努力 奴隶
nue'dai 虐待
nv'de 女的
nv'er 女儿
nv'fang 女方
nv'hai 女孩
nv'lang 女郎
nv'ren 女人
nv'shen 女神
nv'sheng 女生
nv'shi 女士
nv'wang 女王
nv'xing 女性 女星
nv'you 女友 女优
nv'zi 女子
nv'zu 女足
o'o 哦哦
ou'er 偶尔
ou'guan 欧冠
ou'mei 欧美
ou'men 偶们
ou'meng 欧盟
ou'ran 偶然
ou'tu 呕吐
ou'xiang 偶像
ou'yang 欧阳
ou'yuan 欧元
ou'zhou 欧洲
pa'pa 怕怕
pa'shan 爬山
pa'shang 爬上
pa'shi 怕是
pa'zai 趴在
pai'ban 排版
pai'chi 排斥
pai'chu 排除 排出 派出
pai'de 拍的
pai'du 排毒
pai'dui 排队
pai'fang 排放
pai'gu 排骨
pai'han 排汗
pai'hang 排行
pai'huai 徘徊
pai'le 拍了
pai'lie 排列
pai'mai 拍卖
pai'ming 排名
pai'pai 拍拍
pai'qian 派遣
pai'ren 派人
pai'she 拍摄
pai'xi 拍戏
pai'xia 拍下
pai'xu 排序
pai'zai 排在
pai'zhao 拍照 牌照
pai'zi 牌子 拍子
pan'chu 判处
pan'dian 盘点
pan'ding 判定
pan'duan 判断
pan'jue 判决
pan'sheng 攀升
pan'wang 盼望
pan'zhong 盘中
pan'zi 盘子
pang'bian 旁边
pang'da 庞大
pang'pang 胖胖
pang'xie 螃蟹
pang'zi 胖子
pao'bu 跑步
pao'che 跑车
pao'chu 抛出
pao'dao 跑到
pao'de 跑的
pao'kai 抛开
pao'lai 跑来
pao'le 跑了
pao'lu 跑路
pao'mo 泡沫
pao'niu 泡妞
pao'pao 泡泡 跑跑
pao'qi 抛弃
pao'qu 跑去
pei'ban 陪伴
pei'bei 配备
pei'chang 赔偿
pei'dai 佩戴
pei'fang 配方
pei'fu 佩服 赔付
pei'he 配合
pei'jian 配件
pei'jue 配角
pei'ni 陪你
pei'qian 赔钱
pei'se 配色
pei'shang 配上
pei'song 配送
pei'tao 配套
pei'tong 陪同
pei'wo 陪我
pei'xun 培训
pei'yang 培养
pei'yin 配音
pei'yu 培育
pei'yue 配乐
pei'zhe 陪着
pei'zhi 配置
peng'chang 捧场
peng'dao 碰到
peng'ke 朋克
peng'ren 烹饪
peng'shang 碰上
peng'you 朋友
peng'zhang 膨胀
peng'zhuang 碰撞
pi'bei 疲惫
pi'ci 批次
pi'fa 批发
pi'fu 皮肤 批复
pi'gu 屁股
pi'jiu 啤酒
pi'lao 疲劳
pi'liang 批量
pi'lu 披露
pi'pan 批判
pi'pei 匹配
pi'ping 批评
pi'qi 脾气
pi'ru 譬如
pi'shi 批示
pi'xie 皮鞋
pi'zhun 批准
pian'ai 偏爱
pian'cha 偏差
pian'di 偏低
pian'duan 片段
pian'fu 篇幅
pian'gao 偏高
pian'hao 偏好
pian'jian 偏见
pian'ke 片刻
pian'ni 骗你
pian'pian 偏偏
pian'ren 骗人
pian'xiang 偏向
pian'yi 便宜
pian'zhong 片中
pian'zi 骗子 片子
piao'fang 票房
piao'guo 飘过
piao'jia 票价
piao'ju 票据
piao'liang 漂亮
piao'liu 漂流
piao'piao 飘飘
pin'bo 拼搏
pin'chang 品尝
pin'dao 频道
pin'fan 频繁
pin'jie 拼接
pin'kun 贫困
pin'lei 品类
pin'lv 频率
pin'ming 拼命
pin'pai 品牌
pin'pin 频频
pin'qing 聘请
pin'qiong 贫穷
pin'wei 品味 品位
pin'yin 拼音
pin'zhi 品质
pin'zhong 品种
ping'an 平安
ping'ban 平板
ping'bi 屏蔽
ping'ce 评测
ping'chang 平常
ping'dan 平淡
ping'deng 平等
ping'ding 评定
ping'fan 平凡
ping'fang 平方
ping'fen 评分
ping'gu 评估
ping'guo 苹果
ping'he 平和
ping'heng 平衡
ping'ji 评级
ping'jia 评价
ping'jie 凭借
ping'jing 平静 瓶颈
ping'jun 平均
ping'lun 评论
ping'mi 平米
ping'mian 平面
ping'min 平民
ping'mu 屏幕
ping'pan 评判
ping'ri 平日
ping'shen 评审
ping'shi 平时
ping'tai 平台
ping'wei 评为 评委
ping'wen 平稳
ping'xing 平行
ping'xuan 评选
ping'yong 平庸
ping'yuan 平原
ping'zhe 凭着
ping'zheng 凭证
ping'zi 瓶子
po'chan 破产
po'hai 迫害
po'huai 破坏
po'jie 破解
po'lie 破裂
po'po 婆婆
po'qie 迫切
po'shi 破事 迫使
po'sui 破碎
po'wei 破位 颇为
po'you 颇有
pou'xi 剖析
pu'bian 普遍
pu'bu 瀑布
pu'cha 普查
pu'dian 铺垫
pu'dong 浦东
pu'ji 普及 普吉
pu'jing 普京
pu'sa 菩萨
pu'shi 朴实
pu'su 朴素
pu'tao 葡萄
pu'tong 普通
qi'ba 七八
qi'bing 骑兵
qi'bu 起步
qi'cai 器材
qi'cao 起草
qi'che 汽车 骑车
qi'chu 起初
qi'chuang 起床
qi'ci 其次
qi'dai 期待
qi'dao 起到 祈祷
qi'dian 起点
qi'dong 启动
qi'e 企鹅
qi'er 其二
qi'fa 启发
qi'fei 起飞
qi'fen 气氛 气愤
qi'fu 欺负 起伏
qi'gai 乞丐
qi'ge 七个
qi'guai 奇怪
qi'guan 器官
qi'guo 起锅
qi'hei 漆黑
qi'hou 气候 其后
qi'huo 期货
qi'ji 奇迹 契机
qi'jia 起家
qi'jian 期间 旗舰 其间 器件
qi'kan 期刊
qi'lai 起来
qi'le 起了
qi'liang 凄凉
qi'liu 气流
qi'ma 起码 骑马
qi'miao 奇妙
qi'mo 期末
qi'nian 七年
qi'pa 奇葩
qi'pan 期盼
qi'pian 欺骗
qi'qiu 气球
qi'quan 齐全
qi'rui 奇瑞
qi'shen 起身
qi'shi 其实 歧视 起始 骑士 启示 气势
qi'si 气死
qi'su 起诉
qi'ta 其他 其它
qi'te 奇特
qi'ti 气体
qi'tian 七天
qi'tu 企图
qi'wang 期望
qi'wei 气味
qi'wen 气温
qi'xi 气息 七夕
qi'xia 旗下
qi'xian 期限
qi'xiang 气象
qi'xie 器械
qi'xing 骑行
qi'ye 企业
qi'yi 其一
qi'yong 启用
qi'you 汽油
qi'yu 其余
qi'yuan 起源
qi'yue 七月 契约
qi'zha 欺诈
qi'zhe 骑着
qi'zhi 气质 旗帜
qi'zhong 其中
qi'zi 妻子 棋子
qia'dang 恰当
qia'hao 恰好
qia'qia 恰恰
qia'tan 洽谈
qian'bao 钱包
qian'bei 前辈
qian'chang 前场
qian'de 前的
qian'ding 签订
qian'duan 前端
qian'fang 前方
qian'feng 前锋
qian'gua 牵挂
qian'hou 前后
qian'jin 前进
qian'jing 前景
qian'lai 前来
qian'le 签了
qian'li 潜力 千里
qian'lie 前列
qian'mian 前面
qian'ming 签名
qian'neng 潜能
qian'nian 前年 千年
qian'qi 前期
qian'qu 前去
qian'que 欠缺
qian'ren 前任
qian'san 前三
qian'shen 前身
qian'shi 前十
qian'shou 牵手
qian'shu 签署
qian'shui 潜水
qian'tai 前台
qian'tan 浅谈
qian'ti 前提
qian'tian 前天
qian'ting 潜艇
qian'tou 牵头
qian'tu 前途
qian'wan 千万
qian'wang 前往
qian'wei 前卫
qian'wen 前文
qian'xi 前夕
qian'xian 前线
qian'xing 前行
qian'xu 谦虚
qian'yan 前沿
qian'yi 迁移
qian'yuan 千元
qian'yue 签约
qian'zai 潜在
qian'ze 谴责
qian'zhe 前者 牵着
qian'zheng 签证
qian'zi 签字
qiang'bi 墙壁
qiang'da 强大
qiang'de 强的
qiang'diao 强调
qiang'du 强度
qiang'guo 强国
qiang'han 强悍
qiang'hua 强化
qiang'jian 强奸
qiang'jie 抢劫
qiang'jin 强劲
qiang'jing 强劲
qiang'jiu 抢救
qiang'li 强力
qiang'lie 强烈
qiang'mian 墙面
qiang'po 强迫
qiang'ren 强人
qiang'ruo 强弱
qiang'shang 墙上
qiang'shi 强势
qiang'shou 枪手
qiang'xing 强行
qiang'ying 强硬
qiang'yu 强于
qiang'zhe 抢着
qiang'zhi 强制
qiang'zhuang 强壮
qiao'cui 憔悴
qiao'duan 桥段
qiao'he 巧合
qiao'liang 桥梁
qiao'miao 巧妙
qiao'qiao 悄悄 瞧瞧
qiao'ran 悄然
qie'cheng 切成
qie'chu 切除
qie'ge 切割
qie'huan 切换
qie'ji 切记
qie'ru 切入
qie'shi 切实
qie'yi 惬意
qin'ai 亲爱
qin'fan 侵犯
qin'fen 勤奋
qin'hai 侵害
qin'jin 亲近
qin'jun 秦军 亲军
qin'lao 勤劳
qin'lue 侵略
qin'mi 亲密
qin'qi 亲戚
qin'qie 亲切
qin'qin 亲亲
qin'qing 亲情
qin'quan 侵权
qin'ren 亲人
qin'shan 侵删
qin'shi 寝室
qin'shou 亲手 禽兽
qin'shu 亲属
qin'wen 亲吻
qin'you 亲友
qin'zi 亲自
qing'bao 情报
qing'bei 清北
qing'cai 青菜
qing'chao 清炒 清朝
qing'che 清澈
qing'chen 清晨
qing'chu 清楚 清除
qing'chun 青春 清纯
qing'dai 清代
qing'dan 清单 清淡
qing'dao 请到 青岛
qing'du 轻度
qing'feng 清风
qing'gan 情感
qing'ge 情歌
qing'hai 青海
qing'hua 清华
qing'huai 情怀
qing'jia 请假
qing'jiao 请教
qing'jie 清洁 情节 情结
qing'jing 情景 情境
qing'kan 请看 轻看
qing'ke 请客
qing'kong 清空
qing'kuang 情况
qing'lai 请来 青睐
qing'li 清理
qing'liang 清凉
qing'lv 情侣
qing'ni 请你
qing'nian 青年
qing'nin 请您
qing'qing 轻轻 青青
qing'qiu 请求
qing'qu 情趣
qing'ren 情人
qing'se 情色
qing'shan 青山
qing'shang 情商
qing'shi 请示
qing'shu 情书
qing'shuang 清爽
qing'shui 清水
qing'song 轻松
qing'su 倾诉
qing'suan 清算
qing'ting 倾听
qing'wa 青蛙
qing'wei 轻微
qing'wen 请问
qing'wo 请我
qing'wu 请勿
qing'xi 清晰 清洗
qing'xiang 倾向
qing'xie 倾斜
qing'xin 清新
qing'xing 情形 清醒 庆幸
qing'xu 情绪
qing'yi 轻易
qing'yong 请用
qing'yuan 情愿
qing'zai 请在
qing'zhu 庆祝
qiong'ren 穷人
qiu'chang 球场
qiu'dui 球队
qiu'feng 秋风
qiu'gou 求购
qiu'ji 秋季
qiu'jie 求解
qiu'mi 球迷
qiu'pai 球拍
qiu'tian 秋天
qiu'xing 球星
qiu'yuan 球员
qiu'zhao 秋招
qiu'zhi 求职
qiu'zhu 求助
qu'ba 去吧
qu'bie 区别
qu'chi 去吃
qu'chu 去除 取出
qu'da 去打
qu'dai 取代
qu'dao 渠道 去到
qu'de 取得
qu'diao 去掉
qu'dong 驱动
qu'du 去读
qu'fen 区分
qu'feng 曲风
qu'guo 去过
qu'jian 取件 区间
qu'jue 取决
qu'kan 去看
qu'le 去了
qu'mai 去买
qu'mu 曲目
qu'na 去哪
qu'nei 区内
qu'nian 去年
qu'she 取舍
qu'sheng 取胜
qu'shi 趋势 去世
qu'si 去死
qu'ting 去听
qu'wan 去玩 取完 趣玩
qu'wei 趣味
qu'wen 去问
qu'xian 曲线
qu'xiang 去向
qu'xiao 取消
qu'xue 去学
qu'yu 区域 趋于
qu'zhao 去找
qu'zhe 曲折
qu'zi 曲子
qu'zuo 去做 取作
quan'bu 全部
quan'chang 全场
quan'cheng 全程 全称
quan'dou 全都
quan'dui 全对
quan'guo 全国
quan'heng 权衡
quan'ji 拳击 全集
quan'jia 全家
quan'ju 全局
quan'kao 全靠
quan'li 全力 权利 权力
quan'mei 全没
quan'mian 全面
quan'min 全民
quan'neng 全能
quan'nian 全年
quan'qiu 全球
quan'qu 全区
quan'shang 券商
quan'shen 全身
quan'sheng 全省
quan'shi 全是 全市 诠释
quan'shu 全书
quan'tao 全套
quan'ti 全体
quan'tian 全天
quan'tou 拳头
quan'tui 劝退
quan'wang 全网
quan'wei 权威
quan'wen 全文
quan'xian 权限 全线 全县
quan'xin 全新
quan'yi 权益
quan'zheng 权证
quan'zhi 全职
quan'zhong 权重
quan'zhou 泉州
quan'zi 圈子
que'bao 确保
que'bei 却被
que'bu 却不
que'dian 缺点
que'ding 确定
que'fa 缺乏
que'kou 缺口
que'li 确立
que'neng 却能
que'qie 确切
que'ren 确认
que'shao 缺少
que'shi 确实 缺失 却是 确是
que'xian 缺陷
que'ye 却也
que'you 却又 确有 却有
que'zai 却在
que'zhen 确诊
qun'fa 群发
qun'li 群里 群力
qun'ti 群体
qun'zhong 群众
qun'zi 裙子
ran'er 然而
ran'hou 然后
ran'liao 燃料
ran'qi 燃气
ran'shao 燃烧
ran'you 燃油
rang'ni 让你
rang'nin 让您
rang'qi 让其
rang'ren 让人
rang'ta 让他 让她 让它
rang'wo 让我
re'ai 热爱
re'chao 热潮
re'dian 热点
re'du 热度
re'liang 热量
re'lie 热烈
re'men 热门
re'nao 热闹
re'qing 热情
re'shui 热水
re'sou 热搜
re'xian 热线
re'xin 热心
re'xue 热血
re'zhong 热衷
ren'a 人啊
ren'bu 人不
ren'cai 人才
ren'da 人大
ren'de 人的 认得
ren'ding 认定
ren'dou 人都
ren'duo 人多
ren'ge 人格
ren'gong 人工
ren'gou 认购
ren'he 任何 人和
ren'jia 人家
ren'jian 人间
ren'jiu 人就 任九
ren'jun 人均
ren'ke 认可
ren'kou 人口
ren'lai 人来
ren'lei 人类
ren'li 人力
ren'liu 人流
ren'mai 人脉
ren'men 人们
ren'min 人民
ren'ming 任命
ren'nai 忍耐
ren'ne 人呢
ren'neng 人能
ren'pin 人品
ren'qi 人气
ren'qing 人情
ren'quan 人权
ren'qun 人群
ren'ren 人人
ren'shao 人少
ren'she 人设
ren'shen 妊娠
ren'sheng 人生 人声
ren'shi 认识 人士 人是 人事
ren'shou 忍受 人手
ren'shu 人数
ren'shuo 人说
ren'ti 人体
ren'tong 认同
ren'wei 认为 人为
ren'wen 人文
ren'wu 任务 人物
ren'xiang 人像
ren'xin 人心 忍心
ren'xing 任性 人性
ren'xuan 人选
ren'yao 人妖
ren'ye 人也
ren'yi 任意
ren'yuan 人员
ren'zai 人在
ren'zhen 认真
ren'zheng 认证
ren'zhi 认知 任职
reng'jiang 仍将
reng'jiu 仍旧
reng'le 扔了
reng'ran 仍然
reng'shi 仍是
reng'wei 仍未
reng'you 仍有
reng'zai 仍在
ri'bao 日报
ri'ben 日本
ri'chan 日产
ri'chang 日常
ri'cheng 日程
ri'dian 日电
ri'hou 日后
ri'ji 日记
ri'jian 日渐
ri'ju 日剧
ri'jun 日军
ri'li 日历
ri'nei 日内
ri'qi 日期 日起
ri'qian 日前
ri'qu 日趋
ri'ri 日日
ri'shi 日式
ri'wen 日文
ri'xi 日系
ri'yi 日益
ri'yu 日语
ri'yuan 日元 日圆
ri'zhi 日志
ri'zi 日子
rong'he 融合
rong'huo 荣获
rong'liang 容量
rong'qi 容器
rong'ren 容忍
rong'ru 融入
rong'xing 荣幸
rong'yao 荣耀
rong'ye 溶液
rong'yi 容易
rong'yu 荣誉
rong'zi 融资
rou'he 柔和
rou'lei 肉类
rou'ruan 柔软
rou'ti 肉体
ru'chang 入场
ru'ci 如此
ru'fang 乳房
ru'gu 入股
ru'guo 如果
ru'hang 入行
ru'he 如何
ru'jia 如家 儒家
ru'jin 如今
ru'keng 入坑
ru'kou 入口
ru'ku 入库
ru'le 入了
ru'men 入门
ru'qin 入侵
ru'shi 入市
ru'shou 入手
ru'shui 入睡
ru'tong 如同
ru'tou 乳头
ru'tu 如图
ru'wei 入围
ru'xia 如下
ru'xuan 入选
ru'xue 入学
ru'yi 如意
ru'you 如有
ru'zhi 入职
ru'zhu 入住 入驻
ruan'jian 软件
rui'dian 瑞典
rui'shi 瑞士
rui'xing 瑞星
ruo'dian 弱点
ruo'gan 若干
ruo'hua 弱化
ruo'shi 若是 弱势
ruo'you 若有
ruo'zhi 弱智
sa'huang 撒谎
sa'jiao 撒娇
sa'man 萨满
sai'chang 赛场
sai'che 赛车
sai'dao 赛道
sai'ji 赛季
sai'shi 赛事
san'bai 三百
san'ben 三本
san'bu 散步 散布
san'ceng 三层
san'ci 三次
san'da 三大
san'dai 三代
san'dian 三点 散点
san'fa 散发
san'fen 三分
san'ge 三个
san'guan 三观
san'guo 三国
san'hu 散户
san'ji 三级
san'jia 三家
san'jiao 三角
san'kuan 三款
san'ling 三菱
san'lou 三楼
san'nian 三年
san'qian 三千
san're 散热
san'ren 三人
san'shi 三十 三是
san'si 三四
san'ti 三体
san'tian 三天
san'tiao 三条
san'wei 三位 三维
san'wen 散文
san'xia 三峡
san'xiang 三项
san'xing 三星
san'ya 三亚
san'yue 三月
san'zhe 三者
san'zhong 三种
sang'na 桑拿
sang'shi 丧失 丧尸
sang'yin 嗓音
sang'zi 嗓子
sao'miao 扫描
sao'rao 骚扰
sao'zi 嫂子
se'cai 色彩
se'diao 色调
se'lang 色狼
se'qing 色情
sen'lin 森林
sha'bi 傻逼
sha'che 刹车
sha'de 啥的
sha'diao 杀掉
sha'dou 啥都
sha'du 杀毒
sha'fa 沙发
sha'gua 傻瓜
sha'hai 杀害
sha'le 啥了 杀了
sha'long 沙龙
sha'mo 沙漠
sha'ren 啥人 杀人
sha'shi 啥事
sha'shou 杀手
sha'si 杀死 沙司
sha'tan 沙滩
sha'zi 傻子 沙子 啥子
shai'xuan 筛选
shan'chang 擅长
shan'chu 删除
shan'dian 闪电
shan'diao 删掉
shan'ding 山顶
shan'dong 山东
shan'guang 闪光
shan'le 删了
shan'liang 善良
shan'lu 山路
shan'qu 山区
shan'shang 山上
shan'shui 山水
shan'shuo 闪烁
shan'tou 汕头
shan'xi 山西 陕西
shan'xia 山下
shan'yi 善意
shan'yu 善于
shan'zhai 山寨
shan'zhuang 山庄
shan'zi 擅自
shang'an 上岸
shang'ban 上班
shang'bao 上报
shang'bian 上边
shang'biao 商标
shang'bing 伤病
shang'cai 上菜
shang'ceng 上层
shang'chang 商场 上场
shang'che 上车 赏车
shang'cheng 商城
shang'chuan 上传
shang'chuang 上床
shang'ci 上次
shang'dang 上当
shang'de 上的
shang'di 上帝
shang'dian 商店
shang'du 商都
shang'fang 上方 上访
shang'gan 伤感
shang'ge 上个
shang'guo 上过
shang'hai 上海 伤害
shang'hu 商户
shang'hui 商会
shang'huo 上火
shang'ji 上级 商机
shang'jia 商家 上架
shang'jiang 上讲
shang'jiao 上交
shang'jie 上街
shang'kan 上看
shang'ke 上课 商科
shang'kong 上空
shang'kou 伤口
shang'lai 上来
shang'le 上了
shang'liang 商量
shang'lu 上路
shang'mao 商贸
shang'men 上门
shang'mian 上面
shang'pin 商品
shang'pu 商铺
shang'qian 上前
shang'qu 上去
shang'ren 商人 上任
shang'shan 上山
shang'sheng 上升
shang'shi 上市
shang'shou 上手
shang'shu 上述
shang'shuo 上说
shang'si 上司
shang'su 上诉
shang'tai 上台
shang'tian 上天
shang'tiao 上调
shang'tong 伤痛
shang'tou 上头
shang'tu 上图
shang'wang 上网 伤亡
shang'wei 尚未 上位
shang'wen 上文
shang'wu 上午 商务
shang'xia 上下
shang'xian 上线 上限
shang'xin 伤心
shang'xing 上行
shang'xue 上学
shang'yan 上演
shang'yang 上扬
shang'ye 商业 上也
shang'yi 上衣
shang'ying 上映
shang'yong 商用
shang'you 上有 上游
shang'zhang 上涨
shang'zhou 上周
shao'de 少的
shao'deng 稍等
shao'fu 少妇
shao'hou 稍后
shao'jian 少见
shao'kao 烧烤
shao'le 少了
shao'liang 少量
shao'nian 少年
shao'nv 少女
shao'qian 烧钱
shao'shao 稍稍
shao'shu 少数
shao'wei 稍微
shao'xing 绍兴
shao'xu 少许
shao'ye 少爷
shao'you 少有 稍有
shao'yu 少于
she'bao 社保
she'bei 设备
she'chi 奢侈
she'de 舍得
she'ding 设定
she'hua 奢华
she'hui 社会
she'ji 设计 涉及 射击
she'jiao 社交
she'li 设立
she'men 射门
she'qu 社区
she'qun 社群
she'ru 摄入
she'shi 设施
she'shou 射手
she'tou 舌头
she'tuan 社团
she'xian 涉嫌
she'xiang 设想 摄像
she'ying 摄影
she'you 设有
she'zai 设在
she'zhi 设置
shen'ai 深爱
shen'bao 申报
shen'bian 身边
shen'cai 身材
shen'ceng 深层
shen'cha 审查
shen'chen 深沉
shen'chu 身处 伸出 深处
shen'chuan 身穿
shen'de 深的
shen'du 深度
shen'dun 深蹲
shen'fen 身份
shen'gao 身高
shen'gou 申购
shen'he 审核
shen'hou 身后 深厚
shen'hua 深化 神话 申花
shen'ji 审计
shen'jia 身价
shen'jing 神经
shen'ke 深刻
shen'li 审理
shen'me 什么 甚么
shen'mei 审美
shen'mi 神秘
shen'pan 审判
shen'pang 身旁
shen'pi 审批
shen'qi 神奇
shen'qing 申请 神情 深情
shen'ru 深入
shen'shang 身上
shen'shen 深深
shen'sheng 神圣
shen'shi 甚是 审视 绅士
shen'shou 深受 伸手
shen'su 申诉
shen'ti 身体
shen'tou 渗透
shen'wang 身亡
shen'wei 身为
shen'xian 神仙
shen'xin 身心
shen'yang 沈阳
shen'ye 深夜
shen'yi 审议
shen'yin 呻吟
shen'ying 身影
shen'yuan 深渊 深远
shen'zai 身在
shen'zhen 深圳
shen'zhi 甚至 深知
shen'zhong 慎重
shen'zhou 神舟
shen'zi 身子
shen'zuo 神作
sheng'bing 生病
sheng'chan 生产
sheng'cheng 生成 声称
sheng'ci 生词
sheng'cun 生存
sheng'da 盛大
sheng'dai 声带
sheng'dan 圣诞
sheng'de 生的
sheng'dong 生动
sheng'fen 省份
sheng'fu 胜负
sheng'gao 升高
sheng'hua 升华 生化
sheng'huo 生活
sheng'ji 升级 省级
sheng'jing 圣经
sheng'ka 声卡
sheng'li 胜利 生理
sheng'ming 生命 声明
sheng'nei 省内
sheng'pa 生怕
sheng'qi 生气 升起
sheng'qian 省钱 生前
sheng'ren 胜任 圣人
sheng'ri 生日
sheng'shi 省市 盛世
sheng'si 生死
sheng'tai 生态
sheng'wang 声望
sheng'wei 省委
sheng'wen 升温
sheng'wu 生物
sheng'xia 剩下
sheng'xiao 生效
sheng'xing 盛行
sheng'ya 生涯
sheng'yi 生意
sheng'yin 声音
sheng'yu 剩余 声誉 生育 生于
sheng'yuan 声援
sheng'zhang 生长 省长
sheng'zhi 升值
sheng'zi 绳子
shi'a 是啊
shi'ba 是吧 十八 是把
shi'bai 失败
shi'bei 是被
shi'bi 势必
shi'bie 识别
shi'bing 士兵
shi'bu 是不
shi'cai 食材
shi'cao 实操
shi'ce 实测
shi'cha 视察
shi'chang 市场 时常 时长
shi'ci 诗词
shi'cong 是从
shi'da 十大
shi'dai 时代 十代 试戴
shi'dang 适当
shi'de 使得 似的
shi'di 实地 湿地
shi'dian 十点 试点
shi'du 适度
shi'duan 时段
shi'dui 是对
shi'duo 十多
shi'er 十二 事儿 时而
shi'fa 事发
shi'fan 示范 师范
shi'fang 释放
shi'fei 是非
shi'fen 十分
shi'fou 是否
shi'fu 师傅 师父
shi'ge 是个 诗歌 十个
shi'gei 是给
shi'gong 施工
shi'gu 事故
shi'guan 使馆
shi'guang 时光
shi'guo 试过
shi'he 适合
shi'hen 是很
shi'heng 失衡
shi'hou 时候 事后
shi'hua 实话 石化
shi'hui 实惠 时会
shi'ji 实际 世纪 时机 史记 市级 事迹 十几
shi'jian 时间 事件 实践 是件 世间
shi'jiang 是将
shi'jiao 视角
shi'jie 世界 时节 师姐
shi'jin 使劲
shi'jing 诗经
shi'jiu 时就
shi'juan 试卷
shi'jue 视觉
shi'kao 是靠 实考
shi'ke 时刻
shi'kong 时空 失控
shi'kuang 实况
shi'li 实力 视力 示例 势力 实例
shi'lian 失恋
shi'liang 适量 食量
shi'liao 食疗
shi'liu 十六
shi'luo 失落
shi'ma 是吗
shi'mao 时髦
shi'mian 失眠 市面
shi'min 市民
shi'ming 使命
shi'mu 实木
shi'nei 室内 市内
shi'ni 是你 使你
shi'nian 十年
shi'pei 适配
shi'pin 视频 食品 饰品
shi'qi 时期 使其 十七
shi'qing 事情
shi'qu 失去 市区
shi'ren 诗人 使人 世人
shi'run 湿润
shi'san 十三
shi'sha 是啥
shi'shang 时尚 史上 世上
shi'shei 是谁
shi'sheng 师生
shi'shi 试试 事实 实施 实时 适时 时时
shi'shu 实属
shi'shui 是谁
shi'shuo 是说 时说
shi'si 十四
shi'su 时速 世俗
shi'ta 是他 石塔 使他
shi'tang 食堂
shi'ti 实体 尸体 试题
shi'tian 十天
shi'tou 石头 势头
shi'tu 试图 视图
shi'wai 室外
shi'wan 十万
shi'wang 失望
shi'wei 是为 视为 市委
shi'wen 室温
shi'wo 是我 使我
shi'wu 食物 事物 实物 事务 失误 实务 十五
shi'xi 实习
shi'xian 实现 视线 事先
shi'xiang 是想 事项 是像
shi'xiao 失效
shi'xing 实行 施行
shi'xiong 师兄
shi'ya 是呀
shi'yan 实验 试验 饰演
shi'yao 是要 时要
shi'ye 事业 视野 失业 实业
shi'yi 十一 适宜 是以 事宜 示意 是一
shi'ying 适应
shi'yong 使用 实用 试用 食用 适用 是用
shi'you 是有 石油 是由 室友
shi'yu 食欲 十余
shi'yue 十月
shi'zai 是在 实在
shi'ze 实则
shi'zhan 实战
shi'zhang 市长
shi'zhe 试着 使者
shi'zhen 失真
shi'zheng 市政
shi'zhi 是指 市值 实质 使之
shi'zhong 始终 时钟
shi'zhuang 时装
shi'zi 狮子 十字
shi'zong 失踪
shi'zu 十足
shi'zui 是最
shi'zuo 是做
shou'bi 手臂
shou'biao 手表
shou'bing 手柄
shou'cang 收藏
shou'ce 手册
shou'chi 手持
shou'ci 首次
shou'dao 收到 受到
shou'dong 手动
shou'du 首都
shou'duan 手段
shou'fa 手法 首发
shou'fei 收费
shou'fu 首付
shou'gan 手感 收干
shou'ge 首个
shou'gong 手工
shou'gou 收购
shou'guo 受过
shou'hou 售后
shou'hu 守护
shou'hui 收回 受贿
shou'huo 收获 收货
shou'ji 手机 收集
shou'jia 售价 首家
shou'jiao 手脚
shou'jie 首届
shou'kan 收看
shou'ke 授课
shou'le 瘦了
shou'li 手里 受理
shou'lian 收敛
shou'lu 收录
shou'mai 售卖
shou'ming 寿命
shou'na 收纳
shou'pan 收盘
shou'pi 首批
shou'qian 收钱
shou'qiang 手枪
shou'qu 收取
shou'quan 授权
shou'ru 收入
shou'shang 受伤 手上
shou'shen 瘦身
shou'shi 收拾 收视 首饰
shou'shu 手术
shou'sun 受损
shou'suo 收缩
shou'tao 手套
shou'tou 手头
shou'wan 手腕
shou'wei 首位
shou'xi 首席
shou'xia 收下 手下
shou'xian 首先
shou'xie 手写
shou'xu 手续
shou'xuan 首选
shou'yao 首要
shou'ye 首页
shou'yi 收益 受益
shou'yin 手淫
shou'you 手游
shou'yu 授予
shou'zai 受灾
shou'zhang 首长 手掌
shou'zhi 手指
shou'zhong 手中 受众
shu'bai 数百
shu'bao 书包
shu'ben 书本
shu'biao 鼠标
shu'cai 蔬菜
shu'chu 输出
shu'dan 书单
shu'de 输得
shu'dian 书店
shu'e 数额
shu'fa 书法
shu'fang 书房
shu'fu 舒服 束缚
shu'gei 输给
shu'guang 曙光
shu'han 蜀汉
shu'hou 术后
shu'hui 赎回
shu'ji 书籍 书记
shu'jia 暑假
shu'ju 数据
shu'le 输了
shu'li 梳理 书里 树立
shu'lian 熟练
shu'liang 数量
shu'ma 数码
shu'mian 书面
shu'mu 树木 数目
shu'nv 淑女
shu'qi 暑期
shu'qian 数千
shu'ren 熟人
shu'ru 输入
shu'shang 书上 树上
shu'sheng 书生
shu'shi 舒适 属实 数十 术士
shu'shu 叔叔
shu'song 输送
shu'xi 熟悉
shu'xie 书写
shu'xing 属性
shu'xue 数学
shu'ye 树叶
shu'yu 属于 术语
shu'zhi 数值 熟知 树脂
shu'zhong 书中
shu'zi 数字
shu'zu 数组
shua'dao 刷到
shua'ka 刷卡
shua'le 刷了
shua'ti 刷题
shua'xin 刷新
shua'ya 刷牙
shuai'ge 帅哥
shuai'lao 衰老
shuai'ling 率领
shuai'luo 衰落
shuai'qi 帅气
shuai'xian 率先
shuang'bei 双倍
shuang'chong 双重
shuang'fang 双方
shuang'he 双核
shuang'ji 双击
shuang'pin 双拼
shuang'shou 双手
shuang'shuang 双双
shuang'tui 双腿
shuang'xiang 双向
shuang'yan 双眼
shui'ba 睡吧
shui'dao 水稻
shui'de 谁的 睡的 睡得
shui'dian 水电
shui'dou 谁都
shui'fen 水分
shui'guo 水果
shui'hui 谁会
shui'huo 水货
shui'jiao 睡觉
shui'jing 水晶
shui'jun 水军
shui'ku 水库
shui'lai 谁来
shui'le 睡了
shui'li 水利
shui'lv 税率
shui'mian 睡眠 水面
shui'neng 谁能
shui'ni 水泥
shui'ping 水平
shui'qian 睡前
shui'shang 水上
shui'shi 谁是
shui'shou 税收
shui'shuo 谁说
shui'wu 税务
shui'xing 睡醒
shui'ye 谁也
shui'yi 睡衣
shui'you 谁有
shui'yuan 水源
shui'zhao 睡着
shui'zhi 水质
shui'zhong 水中
shui'zhun 水准
shun'bian 顺便
shun'chang 顺畅
shun'dai 顺带
shun'jian 瞬间
shun'li 顺利
shun'shou 顺手
shun'xu 顺序
shun'ying 顺应
shun'zhe 顺着
shuo'ba 说吧
shuo'chu 说出
shuo'cuo 说错
shuo'dao 说到 说道
shuo'de 说的 说得
shuo'dian 说点
shuo'fa 说法
shuo'fu 说服
shuo'ge 说个
shuo'guo 说过
shuo'hao 说好
shuo'hua 说话
shuo'hui 说回
shuo'ju 说句
shuo'lai 说来
shuo'le 说了
shuo'ming 说明
shuo'ni 说你
shuo'qi 说起
shuo'shi 说是 硕士
shuo'shuo 说说
shuo'ta 说他 说她
shuo'wan 说完
shuo'wo 说我
shuo'xia 说下
shuo'yao 说要
shuo'zhe 说着
si'bi 撕逼
si'chou 丝绸
si'chu 四处
si'chuan 四川
si'ci 四次
si'da 四大
si'de 死的 似的
si'dian 四点
si'diao 死掉
si'fa 司法
si'fang 四方
si'fu 私服
si'ge 四个
si'hao 丝毫
si'hou 死后
si'hu 似乎
si'huo 死活
si'ji 司机 四季 四级 死机
si'kao 思考
si'ke 思科
si'le 死了
si'liao 饲料
si'lu 思路
si'ma 司马
si'mu 私募
si'nian 思念 四年
si'qu 死去
si'ren 私人 死人 四人
si'shen 死神
si'shi 四十 四是
si'suo 思索
si'wa 丝袜
si'wang 死亡
si'wei 思维 四位
si'wu 四五
si'xia 私下
si'xiang 思想
si'xin 私信
si'xing 死刑
si'xu 思绪
si'yang 饲养
si'yu 死于
si'yue 四月
si'zai 死在 似在 四载
si'zhe 死者
si'zhi 四肢
si'zhong 四种
si'zhou 四周
song'chao 宋朝
song'dai 宋代
song'dao 送到
song'de 送的
song'gei 送给
song'huo 送货
song'lai 送来
song'le 送了
song'li 送礼
song'ni 送你
song'qu 送去
song'shang 送上
song'wo 送我
song'xia 松下
sou'dao 搜到
sou'gou 搜狗
sou'hu 搜狐
sou'ji 搜集
sou'suo 搜索
sou'xun 搜寻
su'cai 素材
su'cheng 俗称
su'du 速度
su'lian 苏联
su'liao 塑料
su'lv 速率
su'ning 苏宁
su'qiu 诉求
su'she 宿舍
su'shi 素食
su'shuo 诉说
su'song 诉讼
su'xing 苏醒
su'zao 塑造
su'zhi 素质
su'zhou 苏州
suan'fa 算法
suan'le 算了
suan'nai 酸奶
suan'shang 算上
suan'shi 算是
sui'bi 随笔
sui'bian 随便
sui'dao 隧道
sui'de 岁的
sui'feng 随风
sui'hou 随后
sui'ji 随机 随即
sui'pian 碎片
sui'ran 虽然
sui'shen 随身
sui'shi 随时 虽是
sui'shou 随手
sui'shuo 虽说
sui'yi 随意
sui'yue 岁月
sui'zhe 随着
sui'zhi 随之
sun'hai 损害
sun'hao 损耗
sun'huai 损坏
sun'shang 损伤
sun'shi 损失
sun'zi 孙子
suo'ai 索爱
suo'chu 所处
suo'de 所得
suo'ding 锁定
suo'duan 缩短
suo'neng 所能
suo'ni 索尼
suo'pei 索赔
suo'qu 索取
suo'shi 所示
suo'shu 所属 所述
suo'shui 缩水
suo'shuo 所说
suo'wei 所谓
suo'xiao 缩小
suo'xie 缩写
suo'xing 索性
suo'xu 所需
suo'xue 所学
suo'yan 所言
suo'yao 所要
suo'yi 所以
suo'yin 索引
suo'yong 所用
suo'you 所有
suo'zai 所在
suo'zhan 所占
suo'zhang 所长
suo'zhi 所致 所知
suo'zuo 所做 所作
ta'ba 他把
ta'bu 他不 她不
ta'cong 他从
ta'de 他的 她的 它的
ta'dou 他都
ta'dui 他对 她对
ta'hai 他还 她还 它还
ta'he 他和 她和
ta'hui 他会 她会 它会
ta'jia 他家 她家
ta'jiang 他将
ta'jiu 他就 她就 它就
ta'lia 他俩
ta'ma 他妈
ta'men 他们 它们 她们
ta'neng 他能 它能
ta'que 他却
ta'ren 他人
ta'shang 踏上
ta'shi 他是 她是 踏实 它是
ta'shuo 他说 她说
ta'suo 他所
ta'xiang 他想
ta'yao 他要
ta'ye 他也 她也 它也
ta'yong 他用
ta'you 他有 她有 他又
ta'zai 他在 她在 它在
tai'bei 台北
tai'bu 太不
tai'cha 太差 台茶
tai'chang 太长
tai'ci 台词
tai'da 太大
tai'di 太低
tai'du 态度 台独
tai'duo 太多
tai'er 胎儿
tai'feng 台风
tai'fu 台服
tai'gao 太高
tai'gui 太贵
tai'guo 太过 泰国
tai'hao 太好
tai'hou 太厚
tai'hu 太湖
tai'ji 太极
tai'jian 太监
tai'jie 台阶
tai'jiu 太久
tai'kong 太空
tai'kuai 太快
tai'lei 太累
tai'man 太慢
tai'mang 太忙
tai'nan 太难
tai'ping 太平
tai'qi 抬起
tai'qiang 太强
tai'shan 泰山
tai'shang 台上
tai'shao 太少
tai'shi 态势
tai'tai 太太
tai'tou 抬头
tai'wan 太晚 台湾
tai'xia 台下
tai'xiao 太小
tai'yang 太阳
tai'yuan 太远 太原
tai'zao 太早
tai'zi 太子
tan'bai 坦白
tan'ce 探测
tan'chu 弹出
tan'dao 谈到
tan'guan 贪官
tan'hua 谈话
tan'huan 瘫痪
tan'jiu 探究
tan'ke 坦克
tan'lan 贪婪
tan'lun 谈论
tan'pan 谈判
tan'qi 谈起
tan'ran 坦然
tan'shui 碳水
tan'suo 探索
tan'tan 谈谈
tan'tao 探讨
tan'wu 贪污
tan'xi 叹息
tan'xing 弹性
tan'yan 坦言
tang'chao 唐朝
tang'dai 唐代
tang'guo 糖果
tang'ping 躺平
tang'ruo 倘若
tang'seng 唐僧
tang'shan 唐山
tang'zai 躺在
tang'zhe 躺着
tao'bao 淘宝
tao'bi 逃避
tao'can 套餐
tao'chu 掏出
tao'ci 陶瓷
tao'hao 讨好
tao'hua 桃花
tao'li 逃离 套利
tao'lu 套路
tao'lun 讨论
tao'pao 逃跑
tao'qian 掏钱
tao'tai 淘汰
tao'yan 讨厌
tao'yong 套用
tao'zhuang 套装
tao'zi 桃子
tao'zui 陶醉
te'bie 特别
te'chang 特长
te'da 特大
te'di 特地
te'dian 特点
te'ding 特定
te'jia 特价
te'me 特么
te'qu 特区
te'quan 特权
te'se 特色
te'shu 特殊
te'xiao 特效
te'xie 特写
te'xing 特性
te'yi 特意
te'you 特有
te'zheng 特征
te'zhi 特质
te'zhong 特种
teng'tong 疼痛
teng'xun 腾讯
ti'an 提案
ti'ba 提拔
ti'bu 替补
ti'cai 题材
ti'chang 提倡
ti'cheng 提成
ti'chu 提出
ti'dai 替代
ti'dao 提到
ti'de 提的
ti'gan 体感
ti'gao 提高
ti'gong 提供
ti'huan 替换
ti'hui 体会
ti'ji 体积 提及
ti'jian 体检
ti'jiao 提交
ti'ku 题库
ti'le 提了
ti'li 体力
ti'lian 提炼
ti'liang 体谅
ti'ming 提名
ti'mu 题目
ti'nei 体内
ti'neng 体能
ti'qi 提起
ti'qian 提前
ti'qiu 踢球
ti'qu 提取
ti'sheng 提升
ti'shi 提示
ti'su 提速
ti'tie 体贴
ti'wen 提问 体温
ti'xi 体系
ti'xian 体现 提现
ti'xing 提醒 题型 体型
ti'yan 体验
ti'yi 提议
ti'yu 体育
ti'zhi 体质 体制
ti'zhong 体重
ti'zhu 题主
tian'bu 填补
tian'cai 天才
tian'chong 填充
tian'di 天地
tian'fu 天赋
tian'he 天河
tian'hou 天后
tian'jia 添加
tian'jin 天津
tian'kong 天空
tian'liang 天亮
tian'mao 天猫
tian'mei 甜美
tian'mi 甜蜜
tian'qi 天气
tian'ran 天然
tian'shan 天山
tian'shang 天上
tian'sheng 天生
tian'shi 天使
tian'tang 天堂
tian'ti 天体
tian'tian 天天
tian'wang 天王
tian'xia 天下
tian'xian 天线
tian'xie 填写
tian'xing 天性
tian'ya 天涯
tian'zhen 天真
tian'zi 天子
tiao'cao 跳槽
tiao'chu 挑出 跳出
tiao'dao 调到
tiao'guo 跳过
tiao'ji 调剂
tiao'jian 条件
tiao'jiao 调教
tiao'jie 调节 调解
tiao'kan 调侃
tiao'kong 调控
tiao'kuan 条款
tiao'li 调理 条例
tiao'liao 调料
tiao'lou 跳楼
tiao'pi 调皮
tiao'se 调色
tiao'sheng 跳绳
tiao'shi 调试
tiao'shui 跳水
tiao'ti 挑剔
tiao'wu 跳舞
tiao'xuan 挑选
tiao'yue 跳跃
tiao'zhan 挑战
tiao'zheng 调整
tie'ba 贴吧
tie'he 贴合
tie'jin 贴近
tie'lu 铁路
tie'shang 贴上
tie'tong 铁通
tie'tu 贴图
tie'zai 贴在
tie'zi 帖子 贴子 铁子
ting'chan 停产
ting'che 停车
ting'dao 听到
ting'de 听的 听得
ting'dian 停电
ting'dong 听懂
ting'duo 挺多
ting'ge 听歌
ting'guo 听过
ting'hao 挺好
ting'hua 听话
ting'ji 停机
ting'jian 听见
ting'ke 听课
ting'le 听了
ting'li 听力
ting'liu 停留
ting'ni 听你
ting'pai 停牌
ting'qu 听取
ting'shuo 听说
ting'ting 听听 婷婷
ting'wan 听完
ting'xia 停下
ting'xie 听写
ting'zai 停在
ting'zhang 厅长
ting'zhe 听着
ting'zhi 停止
ting'zhong 听众
tong'ban 同伴
tong'bao 通报 同胞
tong'bi 同比
tong'bu 同步
tong'chang 通常
tong'chou 统筹
tong'dao 通道
tong'deng 同等
tong'dian 痛点
tong'feng 通风
tong'gan 同感
tong'gao 通告
tong'guan 通关
tong'guo 通过
tong'hang 同行
tong'hua 童话 通话
tong'ji 统计 同级 同济
tong'ju 同居
tong'ku 痛苦
tong'kuai 痛快
tong'kuan 同款
tong'lei 同类
tong'li 同理
tong'ming 同名
tong'nian 童年 同年
tong'qi 同期
tong'qing 同情
tong'ren 同人
tong'shi 同时 同事
tong'su 通俗
tong'tong 统统 通通
tong'wang 通往
tong'wei 同为
tong'xiao 通宵
tong'xie 童鞋
tong'xin 通信
tong'xing 通行 同行
tong'xue 同学
tong'xun 通讯
tong'yang 同样
tong'yi 同意 统一 同一
tong'yong 通用
tong'zhang 通胀
tong'zhi 通知 同志 统治
tong'zhuo 同桌
tou'bao 头孢
tou'biao 投标
tou'bu 头部
tou'chan 投产
tou'che 透彻
tou'di 投递
tou'ding 头顶
tou'fa 头发
tou'fang 投放
tou'gao 投稿
tou'guo 透过
tou'ji 投机
tou'kui 头盔
tou'lan 投篮 偷懒
tou'le 投了
tou'lu 透露
tou'ming 透明
tou'nao 头脑
tou'pai 偷拍
tou'pi 头皮
tou'piao 投票
tou'ru 投入
tou'shang 头上
tou'she 投射
tou'shi 透视
tou'su 投诉
tou'teng 头疼
tou'tiao 头条
tou'tong 头痛
tou'tou 偷偷
tou'xian 头衔
tou'xiang 头像 投降
tou'ying 投影
tou'yun 头晕
tou'zhi 透支
tou'zhu 投注
tou'zi 投资
tu'an 图案
tu'biao 图标 图表
tu'bo 土博
tu'bu 徒步
tu'cao 吐槽
tu'ceng 图层 涂层
tu'chu 突出
tu'di 土地 徒弟
tu'dou 土豆
tu'fa 突发
tu'fu 屠夫
tu'hao 土豪
tu'ji 突击
tu'jing 途径
tu'jue 突厥
tu'liao 涂料
tu'mo 涂抹
tu'mu 土木
tu'pian 图片
tu'po 突破
tu'ran 突然
tu'rang 土壤
tu'sha 屠杀
tu'shu 图书
tu'wei 图为
tu'xian 凸显
tu'xiang 图像
tu'xing 图形
tu'xue 吐血
tu'zhi 图纸
tu'zhong 图中 途中
tu'zi 兔子
tuan'dui 团队
tuan'gou 团购
tuan'huo 团伙
tuan'jie 团结
tuan'ti 团体
tuan'zhang 团长
tui'ce 推测
tui'chi 推迟
tui'chong 推崇
tui'chu 退出 推出
tui'dao 推到 推导
tui'dong 推动
tui'duan 推断
tui'fan 推翻
tui'fei 颓废
tui'guang 推广
tui'huan 退还
tui'hui 退回
tui'huo 退货
tui'jian 推荐
tui'jie 推介
tui'jin 推进
tui'kai 推开
tui'kuan 退款
tui'li 推理
tui'song 推送
tui'xiang 推向
tui'xiao 推销
tui'xing 推行
tui'xiu 退休
tui'yi 退役
tun'bu 臀部
tuo'dao 拖到
tuo'fu 托福
tuo'guan 托管
tuo'kuan 拓宽
tuo'li 脱离
tuo'luo 脱落
tuo'qian 拖欠
tuo'tuo 妥妥
tuo'xie 妥协 拖鞋
tuo'yan 拖延
tuo'zhan 拓展
tuo'zhe 拖着
wa'jue 挖掘
wa'wa 娃娃
wa'zi 袜子
wai'bao 外包
wai'bian 外边
wai'biao 外表
wai'bu 外部
wai'chu 外出
wai'di 外地
wai'gua 外挂
wai'guan 外观
wai'guo 外国
wai'hang 外行
wai'hui 外汇
wai'jia 外加
wai'jiao 外交
wai'jie 外界
wai'ke 外科 外壳
wai'lai 外来
wai'mai 外卖
wai'mao 外貌 外贸
wai'mian 外面
wai'po 外婆
wai'qi 外企
wai'ren 外人
wai'shang 外商
wai'tao 外套
wai'wang 外网
wai'wei 外围
wai'xing 外形
wai'yu 外语
wai'zai 外在
wai'zi 外资
wan'an 晚安
wan'bi 完毕 万笔
wan'can 晚餐
wan'cheng 完成
wan'dan 完蛋
wan'dao 玩到
wan'de 玩的 玩得
wan'dian 晚点
wan'dun 万吨
wan'duo 万多
wan'er 玩儿
wan'fa 玩法
wan'fan 晚饭
wan'fen 万分
wan'gong 完工
wan'guo 玩过
wan'hou 完后
wan'hui 晚会 挽回
wan'jia 玩家
wan'jie 完结
wan'jiu 挽救
wan'ju 玩具
wan'ke 万科
wan'le 完了 玩了
wan'li 万里
wan'mei 完美
wan'neng 万能
wan'nian 晚年 万年
wan'qi 晚期
wan'qiang 顽强
wan'qu 弯曲
wan'quan 完全
wan'ren 万人
wan'shan 完善
wan'shang 晚上
wan'shua 玩耍
wan'sui 万岁
wan'wan 万万 玩玩
wan'wu 万物
wan'xiao 玩笑
wan'yi 万一 万亿 玩意
wan'yuan 万元
wan'zheng 完整
wang'ba 网吧
wang'chao 王朝
wang'dao 王道
wang'dian 网点
wang'diao 忘掉
wang'fan 往返
wang'fei 王菲
wang'ge 王哥
wang'gou 网购
wang'guan 网管 网关
wang'guo 王国
wang'hong 网红
wang'hou 往后
wang'ji 忘记 旺季
wang'ka 网卡
wang'ke 网课
wang'lai 往来
wang'le 忘了
wang'ling 亡灵
wang'lu 网路
wang'luo 网络
wang'min 网民
wang'ming 网名
wang'nian 往年
wang'pai 王牌
wang'pan 网盘
wang'qian 往前
wang'qiu 网球
wang'shang 网上 往上
wang'shen 网申
wang'sheng 旺盛
wang'shi 往事
wang'su 网速
wang'tong 网通
wang'wai 往外
wang'wang 往往 旺旺
wang'wen 网文
wang'xia 往下
wang'xian 网线
wang'ye 网页
wang'yi 网易
wang'yin 网银
wang'you 网友 网游
wang'zhan 网站
wang'zhe 王者 望着
wang'zhi 网址
wang'zi 王子
wei'ai 为爱
wei'ba 尾巴
wei'bei 违背
wei'bi 未必
wei'bo 微博
wei'ceng 未曾
wei'chi 维持
wei'ci 为此
wei'da 伟大
wei'dan 微单
wei'dao 味道
wei'du 唯独 维度
wei'fa 违法
wei'fan 违反
wei'guan 围观 微观
wei'gui 违规
wei'guo 未果
wei'hai 危害 威海
wei'he 为何
wei'hu 维护
wei'hun 未婚
wei'ji 危机
wei'jian 未见
wei'jing 未经
wei'ju 位居
wei'kou 胃口
wei'lai 未来
wei'le 为了
wei'li 威力 为例
wei'miao 微妙
wei'nan 为难
wei'neng 未能
wei'ni 为你
wei'nin 为您
wei'qi 为其 为期 围棋
wei'qing 为情
wei'qu 委屈
wei'quan 维权
wei'rao 围绕
wei'ren 为人
wei'ruan 微软
wei'sha 为啥
wei'sheng 卫生
wei'shi 卫视
wei'shou 为首
wei'suo 猥琐 萎缩
wei'ta 为他 维他 为她
wei'tuo 委托
wei'wei 微微
wei'wen 慰问
wei'wo 为我
wei'xian 危险
wei'xiao 微笑
wei'xie 威胁
wei'xin 微信
wei'xing 卫星
wei'xiu 维修
wei'yan 胃炎
wei'yi 唯一 惟一
wei'you 唯有 为由
wei'yu 位于 未予
wei'yuan 委员
wei'yue 违约
wei'zao 伪造
wei'zhang 违章
wei'zhe 围着
wei'zhi 位置 未知 为止 为之
wei'zhu 为主
wei'zhuang 伪装
wei'zhun 为准
wei'zi 位子
wen'an 文案
wen'ben 文本
wen'bi 文笔
wen'bu 稳步
wen'chuan 汶川
wen'da 问答
wen'dang 文档
wen'dao 闻到 问道 问到
wen'de 问的
wen'ding 稳定
wen'du 温度
wen'ge 文革
wen'guo 问过
wen'hao 问好
wen'he 温和 吻合
wen'hou 问候
wen'hua 文化
wen'jian 文件 稳健
wen'juan 问卷
wen'ke 文科
wen'le 问了
wen'li 纹理
wen'ming 文明 闻名
wen'mo 文末
wen'ni 问你
wen'nuan 温暖
wen'ping 文凭
wen'quan 温泉
wen'ren 文人
wen'rou 温柔
wen'shi 问世
wen'shu 文书
wen'ta 问他
wen'ti 问题
wen'wen 问问
wen'wo 问我
wen'wu 文物
wen'xian 文献
wen'xin 温馨
wen'xue 文学
wen'yi 文艺
wen'zhang 文章
wen'zhong 文中 稳重
wen'zhou 温州
wen'zi 文字 蚊子
wo'ai 我爱
wo'ba 我把 握把 我爸
wo'bei 我被
wo'bu 我不
wo'cai 我才 我猜
wo'cao 卧槽
wo'ceng 我曾
wo'cong 我从
wo'dao 我倒
wo'de 我的
wo'die 我爹
wo'dou 我都
wo'dui 我对
wo'fang 我方
wo'gang 我刚
wo'gei 我给
wo'gen 我跟
wo'geng 我更
wo'guo 我国
wo'hai 我还
wo'he 我和
wo'hen 我很
wo'hui 我会
wo'jia 我家
wo'jiang 我将
wo'jiao 我叫
wo'jiu 我就
wo'kan 我看
wo'ke 我可
wo'lai 我来
wo'lia 我俩
wo'ma 我妈
wo'mai 我买
wo'mei 我没
wo'men 我们
wo'neng 我能
wo'niu 蜗牛
wo'pa 我怕
wo'qu 我去 我区
wo'que 我却
wo'sheng 我省
wo'shi 我是 我市 卧室
wo'shou 握手
wo'shuo 我说
wo'suo 我所
wo'ting 我听
wo'tui 我推
wo'wen 我问
wo'xian 我先 我县
wo'xiang 我想
wo'xiao 我校
wo'xie 我写
wo'xin 我心
wo'yao 我要
wo'ye 我也
wo'yi 我一 我已
wo'yong 我用
wo'you 我有 握有 我又
wo'yuan 我院
wo'zai 我在 我再
wo'zhao 我找
wo'zhe 我这
wo'zhen 我真
wo'zhi 我只
wo'zong 我总
wo'zui 我最
wo'zuo 我做
wu'bai 五百
wu'bi 无比 务必
wu'bu 无不
wu'can 午餐
wu'cha 误差
wu'chang 无偿
wu'chi 无耻
wu'chu 无处
wu'da 五大
wu'dao 舞蹈 误导
wu'di 无敌
wu'ding 屋顶
wu'fa 无法
wu'fan 午饭
wu'fei 无非
wu'ge 五个
wu'gong 武功
wu'gu 无辜
wu'guan 无关 五官
wu'gui 乌龟
wu'han 武汉
wu'hou 午后
wu'hui 误会
wu'jia 物价
wu'jiang 武将
wu'jie 误解
wu'jin 无尽
wu'jing 武警
wu'li 物理 无力 屋里 武力
wu'liao 无聊 物料
wu'lin 武林
wu'liu 物流 五六
wu'lun 无论
wu'mei 妩媚
wu'ming 无名
wu'nai 无奈
wu'nao 无脑
wu'neng 无能
wu'nian 五年
wu'pin 物品
wu'qi 武器 屋企
wu'qian 五千
wu'qing 无情
wu'qiong 无穷
wu'qu 误区
wu'ran 污染
wu'ren 无人
wu'ru 侮辱
wu'sheng 无声
wu'shi 五十 无事 无视 务实
wu'shu 无数 武术
wu'shuang 无双
wu'shui 污水
wu'si 无私
wu'tai 舞台
wu'ti 物体
wu'wu 呜呜
wu'xi 无锡 唔系
wu'xia 武侠
wu'xian 无限 无线
wu'xiao 无效
wu'xin 无心
wu'xing 无形
wu'xu 无须 无需
wu'ya 乌鸦
wu'yan 无言
wu'ye 物业 午夜
wu'yi 五一 无疑 无意 无一
wu'yong 无用
wu'yu 无语
wu'yuan 无缘
wu'yue 五月
wu'zhi 无知 物质 唔知
wu'zhong 物种
wu'zhu 无助
wu'zhuang 武装
wu'zi 屋子 物资
wu'zui 无罪
xi'ai 喜爱
xi'an 西安
xi'bai 洗白
xi'bao 细胞
xi'bei 西北 西贝
xi'bu 西部
xi'du 吸毒
xi'fan 稀饭
xi'fang 西方
xi'fen 细分 戏份
xi'fu 媳妇
xi'gai 膝盖
xi'gua 西瓜
xi'guan 习惯
xi'hao 喜好
xi'hu 西湖
xi'hua 细化
xi'huan 喜欢
xi'ji 袭击
xi'jie 细节
xi'jing 洗净
xi'ju 喜剧 戏剧
xi'jun 细菌
xi'la 希腊
xi'lian 洗脸
xi'lie 系列
xi'lu 西路
xi'men 西门
xi'na 吸纳
xi'nan 西南
xi'nao 洗脑
xi'ni 细腻
xi'nong 戏弄
xi'qi 吸气
xi'qu 吸取
xi'ri 昔日
xi'sheng 牺牲
xi'shou 吸收
xi'shu 洗漱 系数
xi'shuo 细说
xi'su 习俗
xi'ti 喜提
xi'tong 系统
xi'wan 洗完
xi'wang 希望
xi'xi 嘻嘻 细细 西西
xi'xin 细心
xi'yan 吸烟
xi'yang 夕阳
xi'yi 洗衣
xi'yin 吸引
xi'yue 喜悦
xi'zang 西藏
xi'zao 洗澡
xi'ze 细则
xi'zhi 细致
xi'zhuang 西装
xia'ba 下巴
xia'ban 下班
xia'chang 下场
xia'che 下车
xia'ci 下次 瑕疵
xia'da 下达
xia'dan 下单
xia'de 下的 吓得
xia'die 下跌
xia'fa 下发
xia'fang 下方
xia'gang 下岗
xia'ge 下个
xia'hua 下滑
xia'ji 夏季
xia'jia 下架
xia'jiang 下降
xia'ke 下课
xia'lai 下来
xia'le 下了
xia'lie 下列
xia'lou 下楼
xia'men 厦门
xia'mi 虾米
xia'mian 下面
xia'qu 下去 辖区
xia'ren 吓人
xia'ri 夏日
xia'shan 下山
xia'shou 下手
xia'shu 下属
xia'shuo 瞎说
xia'si 吓死
xia'tian 夏天
xia'tiao 下调
xia'tu 下图
xia'wen 下文
xia'wu 下午
xia'xian 下线
xia'xing 下行
xia'xun 下旬
xia'yi 下一
xia'you 下游
xia'yu 下雨
xia'yue 下月
xia'zai 下载
xia'zhai 狭窄
xia'zhou 下周
xian'ba 先把
xian'chang 现场
xian'cheng 现成 县城 线程
xian'cong 先从
xian'dai 现代
xian'de 闲的 显得
xian'ding 限定
xian'e 限额
xian'fa 先发 宪法
xian'feng 先锋
xian'gei 献给
xian'hou 先后
xian'hua 鲜花
xian'huo 现货
xian'ji 县级
xian'jian 仙剑
xian'jie 衔接
xian'jin 现金 先进 现今
xian'jing 陷阱
xian'ka 显卡
xian'kan 先看
xian'lai 先来
xian'liang 限量
xian'lu 线路
xian'ming 鲜明
xian'mu 羡慕
xian'qi 嫌弃 掀起
xian'qian 先前
xian'qu 先去
xian'ran 显然
xian'ren 现任
xian'ru 陷入
xian'shang 线上
xian'shen 现身
xian'sheng 先生
xian'shi 显示 现实 先是
xian'shuo 先说
xian'suo 线索
xian'tian 先天
xian'tiao 线条
xian'wei 纤维 县委
xian'xia 线下
xian'xian 显现
xian'xiang 现象
xian'xing 先行 线性 现行
xian'xue 鲜血
xian'yan 鲜艳
xian'yi 嫌疑 现已
xian'yong 先用
xian'you 现有
xian'yu 咸鱼
xian'zai 现在
xian'zhang 县长
xian'zhe 闲着 显着
xian'zhi 限制 闲置
xian'zhu 显著
xian'zhuang 现状
xian'zi 仙子
xiang'ai 相爱
xiang'ba 想把
xiang'ban 相伴
xiang'bei 向北
xiang'bi 相比 想必
xiang'ce 相册
xiang'cha 相差
xiang'chi 想吃
xiang'chu 相处
xiang'cun 乡村
xiang'dang 相当
xiang'dao 想到 向导
xiang'deng 相等
xiang'dui 相对
xiang'fa 想法
xiang'fan 相反
xiang'gang 香港
xiang'ge 像个
xiang'guan 相关
xiang'guo 想过
xiang'hao 想好
xiang'hu 相互
xiang'ji 相机 相继
xiang'jian 相见
xiang'jiao 香蕉 橡胶
xiang'jin 相近 详尽
xiang'kan 想看
xiang'lai 想来 向来
xiang'le 响了
xiang'lian 相连 项链
xiang'liang 向量
xiang'mai 想买
xiang'mao 相貌
xiang'mu 项目
xiang'ni 想你 像你 向你
xiang'nian 想念
xiang'pian 相片
xiang'qi 想起 响起 香气
xiang'qian 向前
xiang'qin 相亲
xiang'qing 详情
xiang'qu 想去
xiang'rang 想让
xiang'shang 向上
xiang'sheng 相声
xiang'shi 像是 相识
xiang'shou 享受
xiang'shui 香水
xiang'shuo 想说
xiang'si 相似 相思
xiang'su 像素
xiang'ta 想他 向他
xiang'tong 相同
xiang'wai 向外
xiang'wang 向往
xiang'wei 香味
xiang'wen 想问
xiang'wo 像我 向我
xiang'xi 详细
xiang'xia 乡下 向下
xiang'xiang 想想 想象 想像
xiang'xin 相信
xiang'xue 想学
xiang'yan 香烟
xiang'yao 想要
xiang'ying 相应 响应
xiang'yong 想用
xiang'you 享有
xiang'yu 相遇
xiang'zai 想在
xiang'zhao 想找
xiang'zhe 想着 向着
xiang'zhen 乡镇
xiang'zheng 象征
xiang'zi 箱子
xiang'zuo 想做
xiao'bai 小白
xiao'bao 小宝
xiao'bian 小编
xiao'che 小车
xiao'chi 小吃
xiao'chou 小丑
xiao'chu 消除
xiao'dao 笑道
xiao'de 小的 笑得 晓得
xiao'di 小弟
xiao'dian 小点 小店
xiao'du 消毒
xiao'er 小儿
xiao'fang 消防
xiao'fei 消费
xiao'fu 小幅
xiao'ge 小哥
xiao'gou 小狗
xiao'gui 小鬼
xiao'guo 效果
xiao'hai 小孩
xiao'hao 消耗 小号
xiao'he 小鹤
xiao'hei 小黑
xiao'hua 笑话 消化
xiao'huo 小伙
xiao'ji 消极
xiao'jie 小姐
xiao'lan 小兰
xiao'le 笑了
xiao'li 小李 效力
xiao'lian 笑脸
xiao'liang 销量
xiao'lu 小路
xiao'luo 小罗
xiao'lv 效率
xiao'ma 小马
xiao'mai 小麦
xiao'mao 小猫
xiao'mei 小妹
xiao'mi 小米
xiao'mie 消灭
xiao'ming 小明
xiao'nei 校内
xiao'neng 效能
xiao'niao 小鸟
xiao'niu 小牛
xiao'pang 小胖
xiao'pin 小品
xiao'qi 小气
xiao'qiang 小强
xiao'qiao 小巧
xiao'qu 小区 校区
xiao'quan 小泉
xiao'ren 小人
xiao'rong 笑容
xiao'sa 潇洒
xiao'sheng 笑声 小声
xiao'shi 小时 消失 小事
xiao'shou 销售
xiao'shuo 小说
xiao'si 笑死
xiao'tou 小偷
xiao'tui 小腿
xiao'wu 小屋
xiao'xi 消息
xiao'xiao 小小 笑笑
xiao'xin 小心
xiao'xing 小型
xiao'xiong 小熊
xiao'xue 小学
xiao'yang 小样
xiao'yao 逍遥
xiao'yi 效益
xiao'ying 效应
xiao'you 校友
xiao'yu 小雨 小于 小鱼
xiao'yuan 校园
xiao'zhang 校长 嚣张
xiao'zhao 校招
xiao'zhe 笑着
xiao'zhen 小镇
xiao'zhong 小众
xiao'zhu 小猪
xiao'zi 小子 小资
xiao'zu 小组
xie'cheng 写成
xie'chu 写出
xie'dai 携带
xie'dao 写到 写道
xie'de 写的 写得
xie'e 邪恶
xie'fa 写法 邪法
xie'ge 写个
xie'gei 写给
xie'guan 协管
xie'guo 写过
xie'hao 写好
xie'he 协和
xie'hui 歇会 协会
xie'le 写了
xie'lou 泄露 泄漏
xie'ru 写入
xie'shang 协商 写上
xie'shou 携手
xie'tang 斜躺
xie'tiao 协调
xie'tong 协同
xie'wan 写完
xie'xia 写下
xie'xie 谢谢
xie'xin 写信
xie'xu 些许
xie'yao 谢邀 泻药
xie'ye 歇业
xie'yi 协议
xie'zai 卸载 写在
xie'zhe 写着
xie'zhen 写真
xie'zhu 协助
xie'zi 鞋子 写字
xie'zuo 写作 协作
xin'ai 心爱
xin'ban 新版
xin'che 新车
xin'cheng 新城
xin'chou 薪酬
xin'cun 新村
xin'dai 信贷
xin'de 新的 心得
xin'di 心底
xin'dong 心动
xin'fang 新房 信访
xin'gao 新高
xin'ge 新歌
xin'gu 新股
xin'guan 新冠
xin'hao 信号
xin'hua 新华
xin'jian 新建 信件
xin'jiang 新疆
xin'jing 心境
xin'ku 辛苦
xin'kuan 新款
xin'lai 信赖
xin'lang 新浪
xin'li 心里 心理
xin'ling 心灵
xin'mu 心目
xin'nian 新年 信念
xin'niang 新娘
xin'pian 芯片
xin'pin 新品
xin'qing 心情
xin'qu 新区
xin'ren 信任 新人
xin'shang 欣赏
xin'sheng 新生 心声
xin'shi 心事
xin'shou 新手
xin'shui 薪水 心水
xin'si 心思
xin'tai 心态 欣泰
xin'teng 心疼
xin'tiao 心跳
xin'tong 心痛
xin'tou 心头
xin'tuo 信托
xin'wei 欣慰
xin'wen 新闻
xin'xi 信息 欣喜
xin'xian 新鲜
xin'xiang 心想 信箱
xin'xin 信心
xin'xing 新型 新兴
xin'xue 心血
xin'yang 信仰
xin'yi 心意
xin'ying 新颖
xin'yong 信用
xin'yu 信誉
xin'yuan 心愿
xin'zang 心脏
xin'zeng 新增
xin'zheng 新政
xin'zhi 心智
xin'zhong 心中
xin'zi 薪资
xin'zuo 新作
xing'ai 性爱
xing'bie 性别
xing'cheng 行程 形成
xing'dong 行动
xing'fa 刑法
xing'fen 兴奋
xing'fu 幸福
xing'gan 性感
xing'ge 性格
xing'guang 星光
xing'hao 幸好 型号
xing'ji 星际
xing'jian 兴建
xing'jiao 性交
xing'kong 星空
xing'kui 幸亏
xing'lai 醒来
xing'li 行李
xing'ma 行吗
xing'ming 姓名 性命
xing'mu 醒目
xing'neng 性能
xing'qi 星期 兴起
xing'qing 性情
xing'qiu 星球
xing'qu 兴趣
xing'ren 行人
xing'rong 形容
xing'shi 形式 行驶 形势 刑事 行使 行事
xing'tai 形态
xing'wei 行为
xing'xi 星系
xing'xiang 形象
xing'xing 星星 猩猩
xing'ye 兴业
xing'yu 性欲
xing'yun 幸运
xing'zheng 行政
xing'zhi 性质
xing'zhuang 形状
xing'zou 行走
xing'zuo 星座
xiong'bu 胸部
xiong'di 兄弟
xiong'hou 雄厚
xiong'ji 胸肌
xiong'kou 胸口
xiong'mao 熊猫
xiong'nu 匈奴
xiong'qian 胸前
xiong'shi 熊市
xiong'shou 凶手
xiu'ding 修订
xiu'fu 修复
xiu'gai 修改
xiu'hao 修好
xiu'jia 休假
xiu'jian 修建
xiu'li 修理
xiu'lian 修炼
xiu'shi 修饰
xiu'xi 休息
xiu'xian 休闲
xiu'xing 修行
xiu'yang 修养
xiu'zheng 修正
xu'duo 许多
xu'gou 虚构
xu'hang 续航
xu'hao 序号
xu'huan 虚幻
xu'jia 虚假
xu'jiu 许久
xu'ke 许可
xu'kong 虚空
xu'lie 序列
xu'ni 虚拟
xu'qiu 需求
xu'ruo 虚弱
xu'shi 叙事
xu'shu 叙述
xu'wei 虚伪
xu'wu 虚无
xu'yao 需要
xu'zhou 徐州
xuan'ba 选拔
xuan'bu 宣布
xuan'cheng 宣称
xuan'chu 选出
xuan'chuan 宣传
xuan'de 选的
xuan'ding 选定
xuan'gao 宣告
xuan'gou 选购
xuan'gua 悬挂
xuan'ju 选举
xuan'ke 选课
xuan'le 选了
xuan'lv 旋律
xuan'min 选民
xuan'nian 悬念
xuan'pin 选聘
xuan'qu 选取
xuan'ran 渲染
xuan'shou 选手
xuan'ti 选题
xuan'xiang 选项
xuan'xiu 选秀
xuan'xue 玄学
xuan'yan 宣言
xuan'yang 宣扬
xuan'yao 炫耀
xuan'yong 选用
xuan'ze 选择
xuan'zhong 选中
xuan'zhuan 旋转
xue'ba 学霸
xue'che 学车
xue'dao 学到
xue'de 学的
xue'fei 学费
xue'fen 学分
xue'guan 血管
xue'guo 学过
xue'hao 学好
xue'hua 雪花
xue'hui 学会
xue'jie 学姐
xue'ke 学科
xue'le 学了
xue'li 学历
xue'pai 学派
xue'qi 学期
xue'qing 血清
xue'ruo 削弱
xue'se 血色
xue'shan 雪山
xue'sheng 学生
xue'shu 学术
xue'shuo 学说
xue'tang 血糖
xue'tong 血统
xue'tou 噱头
xue'wan 学完
xue'wei 学位
xue'wen 学问
xue'xi 学习
xue'xiao 学校
xue'xing 血腥
xue'xue 学学
xue'ya 血压
xue'ye 学业 血液
xue'yuan 学院 学员
xue'zha 学渣
xue'zhang 学长
xue'zhe 学着 学者
xue'zi 靴子 学子
xun'huan 循环
xun'jia 询价
xun'lei 迅雷
xun'lian 训练
xun'luo 巡逻
xun'qiu 寻求
xun'su 迅速
xun'wen 询问
xun'yu 熏鱼
xun'zhao 寻找
ya'chi 牙齿
ya'gao 牙膏
ya'gen 压根
ya'hu 雅虎
ya'jin 押金
ya'li 压力
ya'ling 哑铃
ya'po 压迫
ya'si 雅思
ya'suo 压缩
ya'tai 亚太
ya'ti 押题
ya'tou 丫头
ya'yi 压抑
ya'zha 压榨
ya'zhi 压制
ya'zhou 亚洲
ya'zi 鸭子
yan'an 延安
yan'bian 演变
yan'cao 烟草
yan'chang 演唱 延长
yan'chi 延迟
yan'chu 演出
yan'de 演的
yan'fa 研发
yan'gai 掩盖
yan'ge 严格
yan'guang 眼光
yan'hai 沿海
yan'hu 掩护
yan'hua 烟花
yan'ji 演技
yan'jiang 演讲
yan'jie 眼界
yan'jin 严禁 严谨
yan'jing 眼睛 眼镜
yan'jiu 研究
yan'juan 厌倦
yan'jun 严峻
yan'kan 眼看
yan'lei 眼泪
yan'li 眼里 严厉
yan'lun 言论
yan'mi 严密
yan'mo 淹没
yan'qi 延期
yan'qian 眼前
yan'qiu 眼球
yan'se 颜色
yan'shen 眼神 延伸
yan'sheng 衍生
yan'shi 演示 掩饰 岩石 延时
yan'shou 验收
yan'su 严肃
yan'tai 烟台
yan'tao 研讨
yan'wu 厌恶
yan'xi 演习 演戏
yan'xia 眼下
yan'xian 沿线
yan'xu 延续
yan'yi 演绎 演艺
yan'yong 沿用
yan'yu 言语
yan'yuan 演员
yan'zhe 沿着
yan'zheng 验证 炎症
yan'zhi 颜值 研制
yan'zhong 严重 眼中
yan'zi 燕子
yan'zou 演奏
yang'ben 样本
yang'cheng 养成
yang'guang 阳光
yang'hang 央行
yang'hua 氧化
yang'huo 养活
yang'lao 养老
yang'ling 杨凌
yang'pin 样品
yang'qi 氧气
yang'rou 羊肉
yang'sheng 养生
yang'shi 样式 央视
yang'tai 阳台
yang'xing 阳性
yang'zhi 养殖
yang'zhou 扬州
yang'zi 样子 洋子
yao'ba 要把
yao'bi 要比
yao'bu 要不 腰部
yao'chi 要吃
yao'cong 要从
yao'dai 腰带
yao'dao 要到
yao'de 要得
yao'dian 要点 药店
yao'dui 要对
yao'duo 要多
yao'gao 要搞
yao'gei 要给
yao'guai 妖怪
yao'gun 摇滚
yao'hao 要好
yao'he 要和
yao'jiang 要将
yao'jin 要紧
yao'jing 妖精
yao'kan 要看
yao'kao 要靠
yao'kong 遥控
yao'lai 要来
yao'mai 要买
yao'me 要么
yao'ming 要命 姚明
yao'ni 要你
yao'pin 药品
yao'qian 要钱
yao'qing 邀请
yao'qiu 要求
yao'qu 要去
yao'rang 要让
yao'shi 要是 钥匙
yao'shui 药水
yao'shuo 要说
yao'si 要死
yao'su 要素
yao'tou 摇头
yao'wo 要我
yao'wu 药物
yao'xian 要先
yao'xiang 要想
yao'xue 要学
yao'yan 谣言 耀眼
yao'ye 药业
yao'yi 要以
yao'yong 要用
yao'you 要有
yao'yuan 遥远
yao'zai 要在
yao'zhao 要找
yao'zhui 要追
yao'zou 要走
yao'zuo 要做
ye'ba 也罢
ye'bei 也被
ye'bi 也比
ye'bie 也别
ye'bu 也不
ye'ceng 也曾
ye'cong 也从
ye'de 也得
ye'dei 也得
ye'dou 也都 夜斗
ye'dui 也对 野队
ye'duo 也多
ye'gei 也给
ye'geng 也更
ye'hao 也好
ye'hen 也很
ye'hui 也会
ye'ji 业绩
ye'jian 夜间
ye'jiang 也将
ye'jiao 也叫
ye'jie 业界
ye'jing 液晶
ye'jiu 也就
ye'ke 也可
ye'li 夜里
ye'man 野蛮
ye'mei 也没
ye'mian 页面
ye'nei 业内
ye'neng 也能
ye'rang 也让
ye'se 夜色
ye'sheng 野生
ye'shi 也是
ye'shou 野兽
ye'shuo 也说
ye'su 耶稣
ye'suan 也算
ye'tai 也太
ye'ti 液体
ye'ting 也挺
ye'wai 野外
ye'wan 夜晚
ye'wei 也为
ye'wu 业务
ye'xiang 也想
ye'xin 野心
ye'xing 也行
ye'xu 也许
ye'yao 也要
ye'ye 爷爷
ye'you 也有
ye'yu 业余
ye'zai 也在
ye'zhu 业主
ye'zi 叶子
yi'an 议案
yi'ba 一把
yi'bai 一百
yi'ban 一般 一半 一班
yi'bang 一帮
yi'bao 医保 一包
yi'bei 一杯 已被 一倍
yi'ben 一本
yi'bi 一比 一笔
yi'bian 一边 以便 一遍
yi'biao 仪表
yi'bing 一并
yi'bo 一波
yi'bu 一步 一部
yi'ce 一侧
yi'ceng 一层
yi'chan 遗产
yi'chang 一场 异常
yi'cheng 已成
yi'chu 一出 一处
yi'chuan 一串 遗传
yi'ci 一次 以此 依次 亿次
yi'da 一大 已达
yi'dai 一带 一代
yi'dan 一旦
yi'dang 一档
yi'dao 一到 一道 移到 一刀
yi'di 异地
yi'dian 一点
yi'ding 一定
yi'dong 移动
yi'du 已读 一度
yi'duan 一段
yi'dui 一堆 一对
yi'dun 一顿
yi'duo 一朵
yi'fa 已发 依法
yi'fan 一番
yi'fang 一方 乙方
yi'fen 一份 一分
yi'feng 一封
yi'fu 衣服 一副 依附 一幅
yi'gan 乙肝
yi'ge 一个
yi'gen 一根
yi'gong 一共
yi'gu 一股
yi'guan 一贯
yi'gui 衣柜
yi'han 遗憾
yi'hang 一行
yi'hao 一号
yi'he 一盒
yi'hou 以后
yi'hui 一会 议会 一回
yi'huo 疑惑
yi'ji 以及 一级
yi'jia 一家 一架 溢价 宜家
yi'jian 意见 一件 一键 亿件 一间 一见
yi'jiao 一脚 一角 移交 一觉
yi'jie 一节 一届
yi'jin 一斤
yi'jing 已经 一经 意境
yi'jiu 依旧 已久
yi'ju 一句 依据 一举
yi'kan 一看
yi'kao 依靠
yi'ke 一刻 一颗 一棵
yi'kou 一口
yi'kuai 一块
yi'kuan 一款
yi'lai 依赖 以来 一来
yi'lang 伊朗
yi'lei 一类
yi'li 毅力
yi'lian 一脸
yi'liang 一两 一辆
yi'liao 医疗
yi'liu 一流
yi'lou 一楼
yi'lu 一路
yi'lun 一轮 议论
yi'lv 一律
yi'mei 一枚
yi'men 一门
yi'mian 一面 以免
yi'miao 疫苗 一秒
yi'min 移民
yi'ming 一名
yi'mu 一幕
yi'nei 以内
yi'nian 一年
yi'pai 一排
yi'pan 一盘
yi'pang 一旁
yi'pi 一批
yi'pian 一篇 一片
yi'piao 一票
yi'ping 一瓶
yi'qi 一起 以其 仪器 一期 一齐
yi'qian 以前 一千
yi'qie 一切
yi'qing 疫情
yi'quan 一圈
yi'qun 一群
yi'ran 依然 已然
yi'ren 一人 艺人
yi'ri 一日
yi'shang 以上
yi'shen 一身
yi'sheng 医生 一生 一升 一声
yi'shi 意识 仪式 一是 一时 医师 已是 一事
yi'shou 一首 一手
yi'shu 艺术
yi'shuang 一双
yi'shuo 一说 乙说 异说
yi'si 意思 疑似 一丝
yi'sui 一岁
yi'suo 一所
yi'tai 一台
yi'tang 一趟
yi'tao 一套
yi'ti 一体 议题
yi'tian 一天
yi'tiao 一条 一跳
yi'ting 一听
yi'tong 一同 一桶 一通
yi'tou 一头
yi'tu 意图
yi'tuan 一团
yi'tuo 一坨 依托
yi'wai 意外 以外
yi'wan 一万 一碗 一晚
yi'wang 以往 遗忘
yi'wei 以为 一位 意味 异味 一味
yi'wen 疑问
yi'wo 以我
yi'wu 义务 义乌 衣物
yi'xia 一下 以下
yi'xian 一线
yi'xiang 一项 一向 意向
yi'xiao 一笑 一小
yi'xie 一些
yi'xin 一心
yi'xing 异性 异形
yi'xue 医学
yi'yan 一眼
yi'yang 一样
yi'yao 医药
yi'ye 一夜 一页
yi'yi 意义 一一 异议
yi'you 已有
yi'yu 易于 已于
yi'yuan 医院 一元 亿元 意愿 议员
yi'yue 一月
yi'zai 已在 一再
yi'zao 一早
yi'ze 一则
yi'zhan 一站
yi'zhang 一张 一章
yi'zhao 依照 一招
yi'zhen 一阵
yi'zhi 一直 一只 一致 抑制 已知 移植 一支 意志 遗址 以致 以至
yi'zhong 一种 一众 一中
yi'zhou 一周
yi'zi 椅子
yi'zu 一组 一族
yi'zuo 已做 一座
yin'an 阴暗
yin'bi 隐蔽
yin'cang 隐藏
yin'chu 引出
yin'ci 因此
yin'dang 淫荡
yin'dao 引导 阴道
yin'du 印度
yin'er 因而
yin'fa 引发
yin'fu 音符
yin'guo 因果
yin'hang 银行
yin'he 银河
yin'huan 隐患
yin'hui 淫秽
yin'jie 音节
yin'jin 引进
yin'jing 阴茎
yin'jiu 饮酒
yin'lai 引来
yin'li 引力
yin'liang 音量
yin'liao 饮料
yin'ling 引领
yin'liu 引流
yin'man 隐瞒
yin'mou 阴谋
yin'ni 印尼
yin'nin 因您
yin'pin 音频
yin'qi 引起 因其
yin'qing 引擎
yin'ru 引入
yin'se 银色
yin'shen 隐身
yin'shi 饮食
yin'shua 印刷
yin'shui 饮水
yin'si 隐私
yin'su 因素
yin'wei 因为
yin'xiang 印象 音响 音箱
yin'xiao 音效
yin'xing 隐形
yin'yang 阴阳
yin'yin 隐隐
yin'ying 阴影
yin'yong 引用 饮用
yin'you 印有
yin'yu 阴雨
yin'yue 音乐 隐约
yin'zhi 音质
yin'zi 银子 因子
ying'bang 英镑
ying'bi 硬币
ying'chao 英超
ying'cun 英寸
ying'dang 应当
ying'de 赢得
ying'di 营地
ying'du 硬度
ying'dui 应对
ying'er 婴儿
ying'fu 应付
ying'gai 应该
ying'guo 英国
ying'he 硬核 迎合
ying'hua 樱花
ying'ji 应急
ying'jian 硬件
ying'jie 迎接
ying'jun 英俊
ying'la 赢啦 硬拉 英拉
ying'lai 迎来
ying'le 赢了
ying'li 盈利 赢利
ying'mei 英美
ying'mi 影迷
ying'pan 硬盘
ying'pian 影片
ying'pin 应聘
ying'shang 硬伤
ying'she 映射
ying'shi 影视 应是 应试
ying'shou 应收
ying'tao 樱桃
ying'wei 应为
ying'wen 英文
ying'xiang 影响 影像 映像
ying'xiao 营销
ying'xiong 英雄
ying'yang 营养
ying'yao 硬要
ying'ye 营业
ying'yin 影音
ying'yong 应用
ying'you 应有
ying'yu 英语
ying'yuan 影院
ying'yun 营运
ying'zai 应在
ying'zao 营造
ying'zi 影子
yong'bao 拥抱
yong'bu 永不
yong'chu 用处
yong'ci 用词
yong'dao 用到
yong'de 用的
yong'di 用地
yong'dian 用电
yong'fa 用法
yong'gan 勇敢
yong'gong 用工
yong'guo 用过 用锅
yong'heng 永恒
yong'hu 用户
yong'ji 拥挤
yong'jin 佣金
yong'jiu 永久
yong'lai 用来
yong'le 用了
yong'li 用力
yong'liang 用量
yong'liao 用料
yong'pin 用品
yong'qi 勇气
yong'ren 用人
yong'shi 勇士
yong'shou 用手
yong'shui 用水
yong'ta 用它
yong'tu 用途
yong'wan 用完
yong'xin 用心
yong'yao 用药
yong'yi 用以
yong'you 拥有
yong'yu 用于 勇于
yong'yuan 永远
yong'yue 踊跃
yong'zai 用在
yong'zhe 用着
yong'zuo 用作
you'ba 又把
you'bei 又被
you'bian 右边 邮编
you'bing 有病
you'bu 又不
you'ce 右侧
you'cheng 有成 又称
you'ci 有次 由此
you'dai 有待
you'dao 又到 诱导
you'de 有的
you'dian 有点 优点
you'du 有毒
you'duo 有多
you'er 幼儿
you'fa 诱发
you'fei 邮费
you'ge 有个
you'guan 有关
you'guo 有过
you'hai 有害
you'hao 友好 油耗 有好 又好
you'he 有何
you'hua 优化 油画
you'hui 优惠 又会
you'huo 诱惑 有货
you'ji 有机 邮寄 游记
you'jia 油价
you'jian 邮件 右键
you'jiang 又将
you'ju 邮局
you'ke 游客
you'kong 有空
you'ku 优酷
you'lai 又来
you'lan 游览
you'le 有了
you'li 有力 有利 有理
you'liang 优良
you'ling 幽灵
you'lv 忧虑
you'mei 优美 又没
you'ming 有名
you'mo 幽默
you'neng 又能
you'ni 有你
you'piao 邮票
you'qi 尤其 油漆
you'qian 有钱
you'qing 友情
you'qu 有趣 又去
you'quan 有权
you'ren 有人 诱人 友人
you'ru 犹如
you'sha 有啥
you'shang 忧伤
you'shi 有时 有事 优势 又是
you'shou 右手
you'shui 有谁
you'shuo 又说
you'suo 有所
you'tian 油田
you'wan 游玩
you'wang 有望
you'wei 有位 尤为
you'wen 尤文
you'wu 有误 有无
you'xi 游戏
you'xian 有限 优先 有线 悠闲
you'xiang 邮箱 又想
you'xiao 有效
you'xie 有些
you'xing 有幸 游行
you'xiu 优秀
you'xu 有序
you'ya 优雅
you'yao 又要
you'yi 有一 有益 友谊 有意 又一 优异
you'yong 有用 游泳
you'you 又有 悠悠
you'yu 由于 犹豫 鱿鱼 忧郁
you'yuan 有缘
you'yue 优越
you'zai 又在
you'zhe 有着
you'zheng 邮政
you'zhi 优质 油脂 幼稚
you'zhong 有种
yu'bao 预报
yu'bei 预备
yu'bi 育碧
yu'ce 预测
yu'chun 愚蠢
yu'ci 于此
yu'dao 遇到
yu'di 余地
yu'ding 预订 预定
yu'e 余额
yu'fa 语法 愈发
yu'fang 预防
yu'fou 与否
yu'gao 预告
yu'gu 预估
yu'ji 预计
yu'jia 瑜伽
yu'jian 遇见 预见
yu'jing 预警 语境
yu'ju 语句
yu'kuai 愉快
yu'lan 预览
yu'le 娱乐
yu'liao 预料
yu'liu 预留
yu'lun 舆论
yu'mao 羽毛
yu'men 郁闷
yu'mi 玉米
yu'ming 域名
yu'ni 与你
yu'pan 预判
yu'qi 预期 语气 与其
yu'ren 与人
yu'shang 遇上
yu'she 预设
yu'shi 于是 浴室 预示
yu'shui 雨水
yu'suan 预算
yu'ta 与他
yu'wang 欲望
yu'wei 誉为
yu'wen 语文
yu'wo 与我
yu'xian 预先
yu'yan 语言 预言
yu'yi 语义 予以
yu'yin 语音
yu'yue 预约 愉悦
yu'zhi 与之
yu'zhou 宇宙
yuan'ban 原版
yuan'bao 元宝
yuan'ben 原本
yuan'bi 远比
yuan'chao 远超 元朝
yuan'cheng 远程
yuan'chu 远处
yuan'chuang 原创
yuan'dan 元旦
yuan'di 原地
yuan'fang 远方
yuan'fen 缘分
yuan'gao 原告
yuan'gong 员工
yuan'gu 缘故
yuan'hua 原话 圆滑
yuan'jia 原价
yuan'jian 原件 元件
yuan'lai 原来
yuan'li 原理 远离
yuan'liang 原谅
yuan'liao 原料
yuan'lin 园林
yuan'ma 源码
yuan'man 圆满
yuan'qian 元钱
yuan'qu 园区
yuan'shen 原神
yuan'sheng 原生
yuan'shi 原始 原是 院士
yuan'su 元素 原宿
yuan'tou 源头
yuan'wang 愿望 冤枉
yuan'wen 原文
yuan'xian 原先
yuan'xiao 元宵 院校
yuan'xing 圆形 原型
yuan'yi 愿意
yuan'yin 原因 援引
yuan'you 原有 原油
yuan'yu 源于
yuan'yuan 远远
yuan'ze 原则
yuan'zhang 院长
yuan'zhu 原著 援助
yuan'zhuang 原装
yuan'zi 院子 源自 原子
yuan'zuo 原作
yue'bing 月饼
yue'chu 月初
yue'da 越大 约达
yue'di 月底 越低
yue'ding 约定
yue'du 阅读
yue'dui 乐队
yue'duo 越多
yue'fa 越发
yue'fei 月费
yue'fen 月份 约分
yue'gao 越高
yue'guang 月光
yue'han 约翰
yue'hao 约好 越好
yue'hui 约会
yue'jing 月经
yue'li 阅历
yue'liang 月亮
yue'nan 越南
yue'qi 乐器
yue'qiu 月球
yue'shao 越少
yue'shi 越是
yue'shou 月收
yue'shu 约束
yue'tuan 乐团
yue'wei 约为
yue'xiao 越小
yue'xin 月薪
yue'yu 粤语 越狱
yun'dao 晕倒
yun'dong 运动
yun'fei 运费
yun'fu 孕妇
yun'nan 云南
yun'niang 酝酿
yun'qi 运气
yun'shu 运输
yun'si 晕死
yun'suan 运算
yun'xing 运行
yun'xu 允许
yun'ying 运营
yun'yong 运用
yun'zhuan 运转
yun'zuo 运作
za'ban 咋办
za'ge 咋个
za'le 咋了
za'tan 杂谈
za'yang 咋样
za'zhi 杂志
zai'ba 再把
zai'bu 再不
zai'chang 在场
zai'ci 再次 在此
zai'dao 再到
zai'du 再度 在读
zai'duo 再多
zai'fa 再发
zai'guo 再过
zai'hai 灾害
zai'hao 再好
zai'hu 在乎
zai'jia 在家 再加
zai'jian 再见
zai'jing 在京
zai'kan 在看 再看
zai'lai 再来
zai'ma 在马
zai'na 在哪 在那
zai'nan 灾难
zai'nei 在内
zai'ni 在你
zai'pei 栽培
zai'qi 在其
zai'qian 在前
zai'qu 再去 灾区
zai'sheng 再生
zai'shuo 再说 在说
zai'ta 在他 在她
zai'ti 载体
zai'wai 在外
zai'wo 在我
zai'xian 在线 再现
zai'xiang 在想
zai'xiao 在校
zai'ye 再也
zai'yi 在意
zai'yong 在用 再用
zai'you 再有
zai'yu 在于 在与
zai'zhe 在这 再者
zai'zhi 在职
zai'zuo 在做 在座 再做
zan'cheng 赞成
zan'lia 咱俩
zan'mei 赞美
zan'men 咱们
zan'shang 赞赏
zan'shi 暂时
zan'ting 暂停
zan'tong 赞同
zan'yang 赞扬
zan'zhu 赞助
zao'can 早餐
zao'chen 早晨
zao'cheng 造成
zao'dao 遭到
zao'dian 早点
zao'fan 早饭
zao'gao 糟糕
zao'jia 造假 造价
zao'jiu 早就 造就
zao'nian 早年
zao'qi 早起 早期
zao'ri 早日
zao'shang 早上
zao'sheng 噪声
zao'shou 遭受
zao'wan 早晚
zao'xing 造型
zao'yao 造谣
zao'yi 早已
zao'yin 噪音
zao'yu 遭遇
zao'zai 早在
zao'zao 早早
ze'hui 则会
ze'ling 责令
ze'ren 责任
ze'shi 则是
ze'xiao 择校
zen'me 怎么
zen'neng 怎能
zen'yang 怎样
zeng'da 增大
zeng'duo 增多
zeng'fa 增发
zeng'fu 增幅
zeng'ji 增肌
zeng'jia 增加
zeng'jin 增进
zeng'qiang 增强
zeng'song 赠送
zeng'su 增速
zeng'tian 增添
zeng'zhang 增长
zeng'zhi 增值
zha'dan 炸弹
zha'le 炸了
zha'nan 渣男
zha'pian 诈骗
zha'shi 扎实
zhai'quan 债券 债权
zhai'wu 债务
zhai'yao 摘要
zhan'bi 占比
zhan'chang 战场 站场 展场
zhan'chu 展出
zhan'dao 占到
zhan'de 站的
zhan'dian 站点
zhan'dou 战斗
zhan'dui 战队
zhan'fang 绽放
zhan'guo 战国
zhan'hou 战后
zhan'hui 展会
zhan'ji 战绩 战机
zhan'ju 占据
zhan'kai 展开
zhan'lan 展览
zhan'lang 战狼
zhan'le 占了
zhan'li 站立
zhan'ling 占领
zhan'lue 战略
zhan'nei 站内
zhan'shang 站上
zhan'shen 战神
zhan'sheng 战胜
zhan'shi 展示 战士
zhan'shu 战术
zhan'tie 粘贴
zhan'wang 展望
zhan'xian 展现
zhan'xin 崭新
zhan'yi 战役
zhan'yong 占用
zhan'you 占有 战友
zhan'zai 站在
zhan'zhang 站长
zhan'zhe 站着
zhan'zheng 战争
zhang'ai 障碍
zhang'bei 长辈
zhang'cheng 章程
zhang'da 长大
zhang'dan 账单
zhang'dao 涨到
zhang'de 长得 长的
zhang'fu 丈夫 涨幅
zhang'hao 账号 帐号
zhang'hu 账户 帐户
zhang'ji 掌机
zhang'jia 涨价
zhang'jie 章节
zhang'kai 张开
zhang'kong 掌控
zhang'le 涨了
zhang'li 张力
zhang'peng 帐篷
zhang'san 张三
zhang'sheng 掌声
zhang'ting 涨停
zhang'wang 张望
zhang'wo 掌握
zhang'xiang 长相
zhang'yang 张扬
zhao'biao 招标
zhao'chu 找出
zhao'dai 招待
zhao'dao 找到
zhao'de 找的
zhao'ge 找个
zhao'gu 照顾
zhao'guo 找过
zhao'hang 招行
zhao'hu 招呼
zhao'huan 召唤
zhao'hui 找回 召回
zhao'ji 着急 召集
zhao'kai 召开
zhao'lai 找来
zhao'le 找了
zhao'ming 照明
zhao'mu 招募
zhao'ni 找你
zhao'pai 招牌
zhao'pian 照片
zhao'pin 招聘
zhao'ren 找人 招人
zhao'shang 招商
zhao'sheng 招生
zhao'shi 肇事
zhao'shou 招收
zhao'ta 找他
zhao'wei 赵薇
zhao'wo 找我
zhao'xiang 照相
zhao'yang 照样
zhao'ze 沼泽
zhao'zhao 找找
zhao'zhe 照着
zhe'ba 这把
zhe'ban 这般
zhe'bang 这帮
zhe'ben 这本
zhe'bi 这笔
zhe'bian 这边
zhe'bo 这波
zhe'bu 这不 这部
zhe'cai 这才
zhe'chang 这场
zhe'che 这车
zhe'ci 这次
zhe'da 浙大
zhe'dian 这点
zhe'die 折叠
zhe'dou 这都
zhe'duan 这段
zhe'dui 这对
zhe'er 这儿
zhe'fen 这份
zhe'ge 这个
zhe'gen 这跟
zhe'hang 这行
zhe'hua 这话
zhe'hui 这会 这回
zhe'huo 这货
zhe'jia 这家
zhe'jian 这件
zhe'jiang 浙江 这将
zhe'jiao 这叫
zhe'jiu 这就
zhe'ju 这句
zhe'ke 这可
zhe'kou 折扣
zhe'kuai 这块
zhe'kuan 这款
zhe'lei 这类
zhe'li 这里
zhe'lia 这俩
zhe'liang 这两
zhe'me 这么
zhe'men 这门
zhe'ming 这名
zhe'mo 折磨
zhe'ne 着呢
zhe'pi 这批
zhe'pian 这篇 这片
zhe'qun 这群
zhe'rang 这让
zhe'ren 这人
zhe'shi 这是 这时 这事
zhe'shou 这首
zhe'tai 这台
zhe'tao 这套
zhe'teng 折腾
zhe'tian 这天
zhe'tiao 这条
zhe'wei 这位
zhe'xia 这下
zhe'xiang 这项
zhe'xie 这些
zhe'xue 哲学
zhe'yang 这样
zhe'ye 这也
zhe'yi 这一
zhe'yu 这与
zhe'zai 这在
zhe'zhang 这张
zhe'zhi 这只 这支
zhe'zhong 这种
zhe'zhou 这周
zhe'zuo 这座
zhen'ai 真爱
zhen'bu 真不
zhen'cang 珍藏
zhen'cha 侦查
zhen'cheng 真诚
zhen'dang 震荡
zhen'de 真的
zhen'di 阵地
zhen'dong 震动 振动
zhen'duan 诊断
zhen'dui 针对
zhen'gui 珍贵
zhen'han 震撼
zhen'hao 真好
zhen'hua 真话
zhen'jia 真假
zhen'jing 震惊
zhen'kong 真空
zhen'li 真理
zhen'qing 真情
zhen'ren 真人
zhen'rong 阵容
zhen'shi 真是 真实
zhen'ti 真题
zhen'tou 枕头
zhen'xi 珍惜
zhen'xiang 真想 真相 真像
zhen'xin 真心
zhen'xing 真行 振兴
zhen'yao 真要 针药
zhen'ying 阵营
zhen'you 真有
zhen'zhen 阵阵
zhen'zheng 真正
zhen'zhu 珍珠
zheng'ban 正版
zheng'ce 政策
zheng'chang 正常
zheng'chao 争吵
zheng'dang 正当 政党
zheng'dun 整顿
zheng'duo 争夺
zheng'fu 政府 征服
zheng'gai 整改
zheng'ge 整个
zheng'gui 正规
zheng'hao 正好
zheng'he 整合
zheng'ji 征集 整机
zheng'jian 证件
zheng'jing 正经
zheng'jiu 拯救
zheng'ju 证据
zheng'li 整理
zheng'lun 争论
zheng'mian 正面
zheng'ming 证明
zheng'pin 正品
zheng'qi 整齐 蒸汽 蒸气
zheng'qian 挣钱 整钱
zheng'qiu 征求
zheng'qu 争取
zheng'quan 证券 政权
zheng'que 正确
zheng'rong 整容
zheng'ru 正如
zheng'shi 正是 正式 证实
zheng'shou 征收
zheng'shu 证书
zheng'ti 整体
zheng'tian 整天
zheng'tong 正统
zheng'tu 征途
zheng'wen 正文
zheng'wu 政务
zheng'xiang 正向
zheng'xie 政协
zheng'yi 争议 正义
zheng'zai 正在
zheng'zha 挣扎
zheng'zheng 整整
zheng'zhi 政治 整治 争执
zheng'zhong 郑重
zheng'zhou 郑州
zheng'zhuang 症状
zheng'zong 正宗
zhi'an 治安
zhi'bai 直白
zhi'ban 值班
zhi'bei 制备
zhi'bi 纸币
zhi'biao 指标
zhi'bing 治病
zhi'bo 直播
zhi'cai 制裁
zhi'chang 职场
zhi'cheng 支撑 制成 职称
zhi'chi 支持
zhi'chu 指出 支出 置出 之处 之初
zhi'ci 至此
zhi'da 直达 之大
zhi'dao 知道 指导 直到 之道
zhi'de 值得 只得 指的
zhi'di 质地 之地
zhi'dian 指点 致电
zhi'ding 指定 制定 制订 置顶
zhi'du 制度
zhi'dui 支队
zhi'fa 执法
zhi'fang 脂肪
zhi'fen 之分
zhi'fu 支付 致富 制服
zhi'gan 质感
zhi'gong 职工
zhi'guan 直观
zhi'hang 支行
zhi'hao 只好
zhi'hou 之后 滞后
zhi'hu 知乎
zhi'hui 只会 智慧 指挥
zhi'ji 知己 之际
zhi'jia 指甲 之家 支架
zhi'jian 之间 只见
zhi'jiao 指教
zhi'jie 直接
zhi'jin 至今
zhi'jing 致敬 直径
zhi'jue 直觉
zhi'kan 只看
zhi'kong 指控
zhi'lei 之类
zhi'li 治理 智力 之力 致力
zhi'liang 质量
zhi'liao 治疗
zhi'ling 指令
zhi'lu 之路
zhi'lv 之旅
zhi'ma 芝麻
zhi'mei 之美
zhi'ming 致命 知名
zhi'nan 指南
zhi'nei 之内
zhi'neng 只能 智能 职能
zhi'nian 执念
zhi'pa 只怕
zhi'pei 支配
zhi'pian 制片
zhi'piao 支票
zhi'pin 制品
zhi'qian 之前 值钱
zhi'qing 知情 之情
zhi'ren 只认 之人
zhi'ru 植入
zhi'shang 智商 之上
zhi'shao 至少
zhi'sheng 只剩
zhi'shi 只是 知识 指示 芝士 之时 致使 之事 之势
zhi'shou 之手
zhi'shu 指数
zhi'shuo 只说
zhi'sun 止损
zhi'wai 之外
zhi'wang 指望 知网 之王
zhi'wei 职位 之为 只为
zhi'wen 指纹
zhi'wu 植物 职务
zhi'xi 窒息
zhi'xia 之下
zhi'xian 直线
zhi'xiang 只想 指向
zhi'xiao 直销
zhi'xin 知心 之心
zhi'xing 执行 之星 之行
zhi'xu 只需 秩序
zhi'yao 只要
zhi'ye 职业 置业
zhi'yi 之一 质疑 之意
zhi'yin 只因 指引
zhi'ying 止盈
zhi'yong 只用
zhi'you 只有 知友
zhi'yu 至于 治愈 之余 置于 止于
zhi'yuan 志愿 支援 职员
zhi'yue 制约
zhi'zai 只在 旨在
zhi'zao 制造
zhi'ze 指责 职责
zhi'zhan 只占 之战
zhi'zhang 纸张
zhi'zhe 指着
zhi'zhen 指针
zhi'zheng 指正 执政 之争
zhi'zhi 纸质 直至 制止
zhi'zhong 之中
zhi'zhu 蜘蛛
zhi'zhuo 执着
zhi'zi 侄子 之子
zhi'zu 知足
zhi'zuo 制作 只做 之作
zhong'biao 中标
zhong'bu 中部
zhong'cai 仲裁
zhong'chang 中场
zhong'chao 中超
zhong'cheng 忠诚
zhong'chou 众筹
zhong'da 重大
zhong'de 中的
zhong'deng 中等
zhong'dian 重点 终点
zhong'dong 中东
zhong'du 中毒
zhong'duan 终端 中断
zhong'duo 众多
zhong'er 中二
zhong'fang 中方
zhong'feng 中风
zhong'gong 中共
zhong'guo 中国
zhong'hang 中行
zhong'hua 中华
zhong'ji 终极 中级
zhong'jian 中间
zhong'jiang 中奖
zhong'jie 中介 终结
zhong'jiu 终究
zhong'kao 中考
zhong'lei 种类
zhong'li 中立
zhong'liang 重量
zhong'liu 肿瘤
zhong'lu 中路
zhong'mei 中美
zhong'nian 中年
zhong'qi 中期
zhong'qiu 中秋
zhong'qu 中区 中去
zhong'ren 众人
zhong'ri 中日
zhong'shan 中山
zhong'shen 终身
zhong'sheng 众生 终生
zhong'shi 重视 忠实
zhong'tu 中途
zhong'wai 中外
zhong'wen 中文
zhong'wu 中午
zhong'xian 中线
zhong'xiao 中小
zhong'xin 中心 重心 衷心 中信
zhong'xing 中性 中兴
zhong'xue 中学
zhong'xun 中旬
zhong'yang 中央 种养 中阳
zhong'yao 重要 中药
zhong'yi 中医 中意
zhong'you 中有
zhong'yu 终于
zhong'yuan 中原
zhong'zheng 重症
zhong'zhi 种植 终止 中止
zhong'zhong 种种
zhong'zhuan 中专
zhong'zi 种子
zhong'zu 种族
zhong'zui 中最
zhou'bao 周报
zhou'bian 周边
zhou'cheng 轴承
zhou'er 周二
zhou'kan 周刊
zhou'liu 周六
zhou'mo 周末
zhou'nian 周年
zhou'qi 周期
zhou'ri 周日
zhou'san 周三
zhou'si 周四
zhou'sui 周岁
zhou'wei 周围
zhou'wen 皱纹
zhou'wu 周五
zhou'yi 周一
zhu'ban 主办 主板
zhu'bao 珠宝
zhu'bian 主编
zhu'bo 主播
zhu'bu 逐步
zhu'ce 注册
zhu'chang 主场
zhu'chi 主持
zhu'da 主打
zhu'dao 主导
zhu'de 住的
zhu'ding 注定
zhu'dong 主动
zhu'duo 诸多
zhu'fang 住房
zhu'fu 祝福
zhu'gong 助攻
zhu'guan 主管 主观
zhu'hai 珠海
zhu'he 祝贺
zhu'ji 主机
zhu'jian 逐渐
zhu'jiang 珠江
zhu'jiao 主教
zhu'jue 主角
zhu'le 住了
zhu'li 主力 助理 助力
zhu'liu 主流
zhu'ming 著名 注明
zhu'mu 瞩目
zhu'ni 祝你
zhu'nian 逐年
zhu'quan 主权
zhu'ren 主任 主人
zhu'rou 猪肉
zhu'ru 注入 诸如
zhu'she 注射
zhu'shi 注释 主食 注视
zhu'shou 助手
zhu'shuai 主帅
zhu'su 住宿
zhu'ti 主题 主体
zhu'tou 猪头
zhu'wei 诸位
zhu'xi 主席
zhu'xian 主线 诛仙
zhu'xiao 注销
zhu'yan 主演
zhu'yao 主要
zhu'ye 主页
zhu'yi 注意 主意 主义
zhu'yuan 住院 祝愿
zhu'zai 住在
zhu'zhai 住宅
zhu'zhang 主张
zhu'zhi 住址
zhu'zhong 注重
zhu'zhu 猪猪
zhu'zuo 著作
zhua'hao 抓好
zhua'huo 抓获
zhua'jin 抓紧
zhua'zhu 抓住
zhua'zi 爪子
zhuan'bian 转变
zhuan'dao 转到 赚到
zhuan'de 转的
zhuan'dong 转动
zhuan'er 转而
zhuan'fa 转发
zhuan'fang 专访
zhuan'gui 专柜
zhuan'hang 转行
zhuan'hua 转化
zhuan'huan 转换
zhuan'hui 转会
zhuan'ji 专辑
zhuan'jia 专家
zhuan'ke 专科
zhuan'lan 专栏
zhuan'le 赚了
zhuan'li 专利
zhuan'mai 专卖
zhuan'men 专门
zhuan'qian 赚钱
zhuan'qu 专区
zhuan'rang 转让
zhuan'ren 专人
zhuan'ru 转入
zhuan'shen 转身
zhuan'shu 专属
zhuan'shuo 专硕
zhuan'su 转速
zhuan'ti 专题
zhuan'tie 转贴
zhuan'tou 砖头
zhuan'wei 转为
zhuan'xiang 专项 转向
zhuan'xie 撰写
zhuan'xin 专心
zhuan'xing 转型
zhuan'ye 专业
zhuan'yi 转移
zhuan'yong 专用
zhuan'zai 转载
zhuan'zhai 转债
zhuan'zhang 转账
zhuan'zhe 转折
zhuan'zheng 转正
zhuan'zhi 专职 专制
zhuan'zhu 专注
zhuan'zhuan 转转
zhuang'ban 装扮
zhuang'bei 装备
zhuang'bi 装逼
zhuang'da 壮大
zhuang'de 装的
zhuang'guan 壮观
zhuang'hao 装好
zhuang'ji 撞击 装机
zhuang'jia 庄家
zhuang'kuang 状况
zhuang'le 撞了
zhuang'pei 装配
zhuang'shang 装上
zhuang'shi 装饰
zhuang'tai 状态
zhuang'xiu 装修
zhuang'zhi 装置
zhui'jia 追加
zhui'jiu 追究
zhui'peng 追捧
zhui'qiu 追求
zhui'shu 赘述
zhui'wen 追问
zhui'zhu 追逐
zhui'zong 追踪
zhun'bei 准备
zhun'que 准确
zhun'shi 准时
zhun'ze 准则
zhuo'li 着力
zhuo'mian 桌面
zhuo'mo 捉摸 琢磨
zhuo'shang 桌上
zhuo'shi 着实
zhuo'shou 着手
zhuo'yan 着眼
zhuo'yue 卓越
zhuo'zhong 着重
zhuo'zi 桌子
zi'bei 自卑
zi'ben 资本
zi'chan 资产
zi'cheng 自称
zi'ci 自此
zi'cong 自从
zi'dai 自带
zi'dan 子弹
zi'de 字的
zi'dian 字典
zi'dong 自动
zi'duan 字段
zi'fa 自发
zi'fei 资费
zi'fu 字符 自负
zi'ge 资格
zi'gong 子宫
zi'guang 紫光
zi'hao 自豪
zi'ji 自己
zi'jia 自家
zi'jie 字节
zi'jin 资金
zi'jue 自觉
zi'kao 自考
zi'li 资历
zi'lian 自恋
zi'liao 资料
zi'mu 字母 字幕
zi'nv 子女
zi'pai 自拍
zi'ran 自然
zi'run 滋润
zi'se 紫色
zi'sha 自杀
zi'shen 自身 资深
zi'shi 姿势
zi'shu 字数
zi'si 自私
zi'tai 姿态
zi'ti 字体
zi'wei 滋味 自慰
zi'wo 自我
zi'xi 仔细 自习
zi'xin 自信
zi'xing 自行 字形
zi'xue 自学
zi'xun 咨询 资讯
zi'yan 字眼
zi'yang 字样
zi'yi 自已
zi'you 自由 自有
zi'yuan 资源 自愿
zi'zai 自在
zi'zhi 资质 自制
zi'zhu 自助 自主 资助
zi'zun 自尊
zong'bi 总比
zong'bu 总部
zong'cai 总裁
zong'de 总的
zong'e 总额
zong'fen 总分
zong'gong 总共
zong'guan 总管
zong'gui 总归
zong'he 综合 总和
zong'heng 纵横
zong'hui 总会
zong'ji 总计
zong'jia 总价
zong'jian 总监
zong'jiao 宗教
zong'jie 总结
zong'ju 总局
zong'li 总理
zong'liang 总量
zong'neng 总能
zong'shang 综上
zong'shi 总是
zong'shu 总数 综述
zong'suan 总算
zong'ti 总体
zong'tong 总统
zong'xian 总线
zong'xiang 总想
zong'yao 总要
zong'yi 综艺
zong'you 总有
zong'zhi 总之 宗旨
zong'zi 粽子
zou'ba 走吧
zou'chu 走出
zou'dao 走到
zou'de 走的 走得
zou'fang 走访
zou'gao 走高
zou'guo 走过
zou'jin 走进 走近
zou'kai 走开
zou'lai 走来
zou'lang 走廊
zou'le 走了
zou'lu 走路
zou'qu 走去
zou'ren 走人
zou'shang 走上
zou'shi 走势
zou'si 走私
zou'xiang 走向
zou'zai 走在
zou'zhe 走着
zou'zou 走走
zu'ai 阻碍
zu'cheng 组成
zu'dang 阻挡
zu'de 组的
zu'dui 组队
zu'fang 租房
zu'gou 足够
zu'guo 祖国
zu'he 组合
zu'ji 足迹
zu'jian 组建 组件
zu'jin 租金
zu'li 阻力
zu'lin 租赁
zu'qiu 足球
zu'xian 祖先
zu'xie 足协
zu'yi 足以
zu'yong 租用
zu'zhang 组长
zu'zhi 组织 阻止
zu'zhou 诅咒
zu'zhuang 组装
zuan'shi 钻石
zuan'yan 钻研
zui'ai 最爱
zui'ba 嘴巴
zui'chang 最长
zui'chu 最初
zui'chun 嘴唇
zui'da 最大
zui'di 最低
zui'duo 最多
zui'e 罪恶
zui'fan 最烦 罪犯
zui'gao 最高
zui'hao 最好
zui'hou 最后
zui'jia 最佳
zui'jiao 嘴角
zui'jin 最近
zui'ju 最具
zui'kuai 最快 嘴快
zui'li 嘴里 最里
zui'mei 最美
zui'ming 罪名
zui'nan 最难
zui'neng 最能
zui'pa 最怕
zui'qiang 最强
zui'shang 嘴上 最上
zui'shao 最少
zui'wei 最为
zui'xian 最先
zui'xiao 最小
zui'xin 最新
zui'you 最有
zui'zao 最早
zui'zhong 最终
zun'jing 尊敬
zun'shou 遵守
zun'xun 遵循
zun'yan 尊严
zun'zhong 尊重
zuo'ai 做爱
zuo'an 作案
zuo'bi 作弊
zuo'bian 左边
zuo'biao 坐标 做表
zuo'ce 左侧
zuo'che 坐车
zuo'cheng 做成
zuo'chu 做出 作出
zuo'cuo 做错
zuo'da 做大
zuo'dao 做到 坐到
zuo'de 做的 做得
zuo'dian 做点
zuo'fa 做法
zuo'fan 做饭
zuo'feng 作风
zuo'ge 做个
zuo'gong 做工
zuo'guo 做过
zuo'hao 做好
zuo'jia 作家
zuo'ke 做客
zuo'kong 做空
zuo'le 做了 坐了 作了
zuo'meng 做梦
zuo'mo 琢磨
zuo'pin 作品
zuo'qi 做起
zuo'qu 作曲
zuo'ren 做人
zuo'ri 昨日
zuo'shi 做事
zuo'shou 左手
zuo'si 作死
zuo'ti 做题
zuo'tian 昨天
zuo'wan 昨晚 做完
zuo'wei 作为 座位 做为
zuo'wen 作文
zuo'wu 作物
zuo'xia 坐下
zuo'xie 做些
zuo'ye 作业
zuo'yi 座椅
zuo'yong 作用
zuo'you 左右
zuo'zai 坐在
zuo'zhan 作战
zuo'zhe 作者 坐着 做这 做着
zuo'zhu 做主
zuo'zi 坐姿
zuo'zuo 坐坐 做做
a'a'a 啊啊啊
a'fu'han 阿富汗
a'gen'ting 阿根廷
a'la'bo 阿拉伯
a'li'yun 阿里云
a'sen'na 阿森纳
ai'de'ren 爱的人
ai'er'lan 爱尔兰
ai'hao'zhe 爱好者
ai'qi'yi 爱奇艺
ai'zi'bing 艾滋病
an'gui'ding 按规定
an'hui'sheng 安徽省
an'ji'suan 氨基酸
an'quan'de 安全的
an'quan'gan 安全感
an'quan'xing 安全性
ao'di'li 奥地利
ao'si'ka 奥斯卡
ao'te'man 奥特曼
ao'yun'hui 奥运会
ba'fei'te 巴菲特
ba'suo'you 把所有
ba'ta'men 把他们 把它们
ba'yi'ge 把一个
ba'zhe'ge 把这个
ba'zhe'xie 把这些
ba'zi'ji 把自己
bai'fen'dian 百分点
ban'dao'ti 半导体
ban'ge'yue 半个月
ban'gong'lou 办公楼
ban'gong'shi 办公室
ban'shi'chu 办事处
ban'sui'zhe 伴随着
ban'xiao'shi 半小时
ban'zhu'ren 班主任
bang'bang'mang 帮帮忙
bang'wo'men 帮我们
bang'zhu'ni 帮助你
bao'chi'le 保持了
bao'chi'zai 保持在
bao'chi'zhe 保持着
bao'han'le 包含了
bao'jian'pin 保健品
bao'ke'meng 宝可梦
bao'kuo'le 包括了
bao'liu'le 保留了
bao'shi'jie 保时捷
bao'zheng'jin 保证金
bao'zheng'le 保证了
bei'bie'ren 被别人
bei'cheng'wei 被称为
bei'dan'ci 背单词
bei'fa'xian 被发现
bei'gao'ren 被告人
bei'jing'de 北京的 背景的
bei'jing'ren 北京人
bei'jing'shi 北京市
bei'jing'xia 背景下
bei'shi'wei 被视为
bei'tao'tai 被淘汰
bei'xia'lai 背下来
bei'yu'wei 被誉为
ben'bao'xun 本报讯
ben'di'ren 本地人
ben'gong'si 本公司
ben'jiu'shi 本就是
ben'ke'sheng 本科生
ben'lai'jiu 本来就
ben'lai'shi 本来是
ben'lai'xiang 本来想
ben'lun'tan 本论坛
ben'sai'ji 本赛季
ben'shen'jiu 本身就
ben'wang'zhan 本网站
ben'zhi'shang 本质上
ben'zhi'shi 本质是
ben'zhuan'ye 本专业
bi'bie'ren 比别人
bi'bu'guo 比不过
bi'bu'shang 比不上
bi'fang'shuo 比方说
bi'ji'ben 笔记本
bi'jiao'cha 比较差
bi'jiao'da 比较大
bi'jiao'di 比较低
bi'jiao'duo 比较多
bi'jiao'gao 比较高
bi'jiao'hao 比较好
bi'jiao'nan 比较难
bi'jiao'qiang 比较强
bi'jiao'shao 比较少
bi'jiao'xiao 比较小
bi'jing'shi 毕竟是
bi'li'shi 比利时
bi'mian'le 避免了
bi'qi'lai 比起来
bi'qi'ta 比其他
bi'ran'hui 必然会
bi'ran'shi 必然是
bi'ru'ni 比如你
bi'ru'shuo 比如说
bi'ru'wo 比如我
bi'te'bi 比特币
bi'wo'men 比我们
bi'xu'de 必须的
bi'xu'shi 必须是
bi'xu'yao 必须要
bi'xu'you 必须有
bi'xu'zai 必须在
bi'ya'di 比亚迪
bi'yao'de 必要的
bi'ye'hou 毕业后
bi'ye'le 毕业了
bi'ye'sheng 毕业生
bi'ye'zheng 毕业证
bi'yi'qian 比以前
bian'cheng'le 变成了
bian'de'geng 变得更
bian'fu'xia 蝙蝠侠
bian'ji'qi 编辑器
bian'su'xiang 变速箱
bian'ya'qi 变压器
biao'da'de 表达的
biao'da'le 表达了
biao'mian'shang 表面上
biao'qing'bao 表情包
biao'xian'chu 表现出
biao'xian'de 表现的 表现得
biao'xian'wei 表现为
biao'zhun'hua 标准化
bie'ren'de 别人的
bie'wang'le 别忘了
bing'bu'da 并不大
bing'bu'duo 并不多
bing'bu'gao 并不高
bing'bu'hao 并不好
bing'bu'hui 并不会
bing'bu'nan 并不难
bing'bu'neng 并不能
bing'bu'shi 并不是
bing'bu'suan 并不算
bing'fei'shi 并非是
bing'mei'you 并没有
bing'qi'lin 冰淇淋
bing'qie'zai 并且在
bing'tong'guo 并通过
bo'fang'qi 播放器
bo'lan'hui 博览会
bo'shi'sheng 博士生
bo'wu'guan 博物馆
bu'bao'kuo 不包括
bu'chao'guo 不超过
bu'chu'lai 不出来
bu'cun'zai 不存在
bu'cuo'a 不错啊
bu'da'suan 不打算
bu'dai'biao 不代表
bu'de'bu 不得不
bu'deng'yu 不等于
bu'di'yu 不低于
bu'dong'de 不懂得
bu'duan'de 不断地
bu'duo'shuo 不多说
bu'fang'ai 不妨碍
bu'fang'bian 不方便
bu'fen'de 部分的
bu'fu'he 不符合
bu'gan'shuo 不敢说
bu'gan'xin 不甘心
bu'gong'ping 不公平
bu'gou'hao 不够好
bu'guan'ni 不管你
bu'guan'shi 不管是
bu'guang'shi 不光是
bu'guo'shi 不过是
bu'guo'wo 不过我
bu'hao'kan 不好看
bu'hao'shuo 不好说
bu'he'ge 不合格
bu'he'li 不合理
bu'he'shi 不合适
bu'hui'ba 不会吧
bu'hui'bei 不会被
bu'hui'xiang 不会像 不回乡
bu'hui'you 不会有
bu'hui'zai 不会再
bu'ji'de 不记得
bu'jian'de 不见得
bu'jian'yi 不建议
bu'jie'shou 不接受
bu'jin'jin 不仅仅
bu'jin'shi 不仅是
bu'jin'yao 不仅要
bu'jin'you 不仅有
bu'jing'yi 不经意
bu'jiu'qian 不久前
bu'jiu'shi 不就是
bu'ju'bei 不具备
bu'jue'de 不觉得
bu'kai'xin 不开心
bu'kao'pu 不靠谱
bu'ke'neng 不可能
bu'ke'yi 不可以
bu'li'jie 不理解
bu'li'wo 不理我
bu'li'yu 不利于
bu'liao'jie 不了解
bu'lu'si 布鲁斯
bu'lun'shi 不论是
bu'man'yi 不满意
bu'ming'bai 不明白
bu'na'me 不那么
bu'neng'shuo 不能说
bu'neng'yong 不能用
bu'nu'li 不努力
bu'pai'chu 不排除
bu'ping'heng 不平衡
bu'qing'chu 不清楚
bu'que'ding 不确定
bu'rong'yi 不容易
bu'shao'ren 不少人
bu'shi'he 不适合
bu'shi'hen 不是很
bu'shi'ma 不是吗
bu'shi'ni 不是你
bu'shi'shuo 不是说
bu'shi'wo 不是我
bu'shi'ying 不适应
bu'shi'zai 不是在
bu'shu'fu 不舒服
bu'shu'yu 不属于
bu'shuo'le 不说了
bu'tai'hao 不太好
bu'ting'de 不停地 不停的
bu'tong'de 不同的
bu'tong'yi 不同意
bu'tong'yu 不同于
bu'tui'jian 不推荐
bu'wen'ding 不稳定
bu'xi'huan 不喜欢
bu'xi'wang 不希望
bu'xiang'xin 不相信
bu'xiao'de 不晓得 不小的
bu'xiao'xin 不小心
bu'xing'de 不行的
bu'xing'le 不行了
bu'xiu'gang 不锈钢
bu'xu'yao 不需要
bu'ya'yu 不亚于
bu'yao'ba 不要把
bu'yao'bei 不要被
bu'yao'jin 不要紧
bu'yao'lian 不要脸
bu'yao'qu 不要去
bu'yao'rang 不要让
bu'yao'shuo 不要说
bu'yao'tai 不要太
bu'yao'yong 不要用
bu'yao'zai 不要在 不要再
bu'yi'ding 不一定
bu'yi'yang 不一样
bu'yi'zhi 不一致
bu'ying'gai 不应该
bu'ying'xiang 不影响
bu'yong'zai 不用再
bu'you'de 不由得
bu'yuan'yi 不愿意
bu'yun'xu 不允许
bu'zai'hu 不在乎
bu'zai'shi 不再是
bu'zai'yu 不在于
bu'zen'me 不怎么
bu'zheng'chang 不正常
bu'zhi'chi 不支持
bu'zhi'dao 不知道
bu'zhi'de 不值得
bu'zhi'shi 不只是 不知是
bu'zhi'yu 不至于
bu'zhong'yao 不重要
bu'zhuan'qian 不赚钱
bu'zhun'que 不准确
bu'zu'yi 不足以
cai'bu'hui 才不会
cai'fa'xian 才发现
cai'hui'you 才会有
cai'kai'shi 才开始
cai'ke'yi 才可以
cai'neng'gou 才能够
cai'shi'zui 才是最
cai'yong'le 采用了
cai'you'le 才有了
cai'zheng'bu 财政部
cai'zhi'dao 才知道
can'ji'ren 残疾人
can'jia'guo 参加过
can'jia'le 参加了
can'kao'shu 参考书
can'yu'dao 参与到
can'yu'le 参与了
can'yu'zhe 参与者
ceng'jing'shi 曾经是
ceng'jing'zai 曾经在
cha'bu'duo 差不多
cha'yi'dian 差一点
chan'pin'xian 产品线
chan'sheng'le 产生了
chan'ye'hua 产业化
chan'ye'lian 产业链
chang'bi'sai 场比赛
chang'chang'de 长长的
chang'jian'de 常见的
chang'nan'ju 长难句
chang'shi'jian 长时间
chao'guo'le 超过了
chao'neng'li 超能力
chao'yang'qu 朝阳区
chao'yue'le 超越了
che'di'de 彻底的
chen'jin'zai 沉浸在
chen'shui'bian 陈水扁
cheng'de'shang 称得上
cheng'du'shi 成都市
cheng'gong'de 成功的
cheng'gong'le 成功了
cheng'gong'lv 成功率
cheng'jiao'liang 成交量
cheng'jiu'gan 成就感
cheng'li'le 成立了
cheng'li'yu 成立于
cheng'nian'ren 成年人
cheng'shi'de 城市的
cheng'wei'le 成为了
cheng'xian'chu 呈现出
cheng'xu'yuan 程序员
cheng'zheng'bi 成正比
cheng'zhi'wei 称之为
chi'dong'xi 吃东西
chi'qi'lai 吃起来
chi'shen'me 吃什么
chi'wan'fan 吃完饭
chong'chi'zhe 充斥着
chong'dian'qi 充电器
chong'fen'de 充分的
chong'man'le 充满了
chong'qing'shi 重庆市
chong'zu'de 充足的
chu'ban'she 出版社
chu'fa'dian 出发点
chu'fei'ni 除非你
chu'fei'shi 除非是
chu'lai'de 出来的
chu'lai'le 出来了
chu'li'de 处理的
chu'li'qi 处理器
chu'qu'wan 出去玩
chu'shi'hua 初始化
chu'wen'ti 出问题
chu'xian'guo 出现过
chu'xian'le 出现了
chu'xian'zai 出现在
chu'xue'zhe 初学者
chu'yi'ge 出一个
chu'zu'che 出租车
chuan'gan'qi 传感器
chuan'ran'bing 传染病
chuan'song'men 传送门
chuang'shi'ren 创始人
chuang'ye'zhe 创业者
chuang'zao'chu 创造出
chuang'zao'le 创造了
chuang'zao'li 创造力
chuang'zao'xing 创造性
chuang'zuo'zhe 创作者
chun'cui'shi 纯粹是
ci'hui'liang 词汇量
ci'hui'yi 次会议
cong'lai'bu 从来不
cong'lai'mei 从来没
cong'ming'de 聪明的
cong'xiao'jiu 从小就
cong'ye'zhe 从业者
cong'zhe'li 从这里
cun'zai'gan 存在感
cun'zai'yu 存在于
cun'zai'zhe 存在着
cuo'guo'le 错过了
cuo'wu'de 错误的
da'an'shi 答案是
da'bu'dao 达不到
da'bu'fen 大部分
da'bu'guo 打不过
da'bu'kai 打不开
da'bu'liao 大不了
da'cheng'shi 大城市
da'da'de 大大的
da'dao'le 达到了
da'dian'hua 打电话
da'duo'shi 大多是
da'duo'shu 大多数
da'fu'du 大幅度
da'gai'shi 大概是
da'gai'you 大概有
da'gai'zai 大概在
da'gong'ren 打工人
da'gong'si 大公司
da'gu'dong 大股东
da'guang'gao 打广告
da'gui'mo 大规模
da'huan'jing 大环境
da'jia'dou 大家都
da'jia'dui 大家对
da'jia'hao 大家好
da'jia'ye 大家也
da'jiao'dao 打交道
da'jiu'dian 大酒店
da'kai'le 打开了
da'lao'men 大佬们
da'le'ge 打了个
da'liang'de 大量的
da'mian'ji 大面积
da'pin'pai 大品牌
da'po'le 打破了
da'qi'ye 大企业
da'shu'ju 大数据
da'wen'ti 大问题
da'xue'li 大学里
da'xue'sheng 大学生
da'yin'ji 打印机
da'you'xi 打游戏
da'yue'shi 大约是
da'zhao'hu 打招呼
da'zhi'hui 大智慧
da'zi'ran 大自然
dai'biao'le 代表了
dai'biao'tuan 代表团
dai'biao'xing 代表性
dai'biao'zhe 代表着
dai'biao'zuo 代表作
dai'lai'le 带来了
dai'li'ren 代理人
dai'li'shang 代理商
dai'yan'ren 代言人
dan'bai'zhi 蛋白质
dan'bu'neng 但不能
dan'bu'shi 但不是
dan'dan'de 淡淡的
dan'du'de 单独的
dan'dui'yu 但对于
dan'hai'shi 但还是
dan'jiu'shi 但就是
dan'mei'you 但没有
dan'pian'ji 单片机
dan'qi'shi 但其实
dan'ru'guo 但如果
dan'sheng'le 诞生了
dan'shi'cong 但是从
dan'shi'ni 但是你
dan'shi'ta 但是他 但是她 但是它
dan'shi'wo 但是我
dan'shi'yao 但是要
dan'shi'you 但是有
dan'shi'zai 但是在
dan'ta'men 但他们
dan'tong'shi 但同时
dan'wo'men 但我们
dan'xian'zai 但现在
dan'ye'shi 但也是
dan'ye'you 但也有
dan'yin'wei 但因为
dan'you'yu 但由于
dan'zhe'zhong 但这种
dan'zhi'shao 但至少
dan'zhi'yao 但只要
dang'di'ren 当地人
dang'ran'le 当然了
dang'ran'shi 当然是
dang'ran'ye 当然也
dang'shi'ren 当事人
dang'shi'shi 当时是
dang'shi'wo 当时我
dang'wo'men 当我们
dang'yi'ge 当一个
dang'zhi'bu 党支部
dang'zhong'yang 党中央
dang'zu'zhi 党组织
dao'di'shi 到底是
dao'lu'shang 道路上
dao'shi'hou 到时候
dao'xian'zai 到现在
dao'yi'ge 到一个
dao'zhe'li 到这里
dao'zhi'le 导致了
dao'zui'hou 到最后
de'bo'ke 的博客
de'bu'dao 得不到
de'dao'le 得到了
de'guo'de 德国的
de'guo'ren 德国人
de'hen'hao 得很好
de'ren'le 的人了
de'yi'yu 得益于
de'yi'zhi 德意志
de'yi'zhong 的一种
deng'fang'mian 等方面
deng'gong'neng 等功能
deng'tong'yu 等同于
deng'wen'ti 等问题
deng'xiao'ping 邓小平
di'cheng'ben 低成本
di'er'bian 第二遍
di'er'bu 第二步 第二部
di'er'ci 第二次
di'er'dian 第二点
di'er'ge 第二个
di'er'ji 第二季
di'er'jie 第二届
di'er'nian 第二年
di'er'shi 第二十
di'er'tian 第二天
di'er'zhang 第二章
di'er'zhong 第二种
di'qiu'shang 地球上
di'que'shi 的确是
di'san'bu 第三步
di'san'ci 第三次
di'san'fang 第三方
di'san'ge 第三个
di'san'jie 第三届
di'san'tian 第三天
di'san'zhe 第三者
di'shi'ni 迪士尼
di'tu'shang 地图上
di'yi'bian 第一遍
di'yi'bu 第一步 第一部
di'yi'ci 第一次
di'yi'dai 第一代
di'yi'dian 低一点
di'yi'duan 第一段
di'yi'fen 第一份
di'yi'ge 第一个
di'yi'ji 第一季
di'yi'jia 第一家
di'yi'lun 第一轮
di'yi'ming 第一名
di'yi'nian 第一年
di'yi'pi 第一批
di'yi'shi 第一是
di'yi'tian 第一天
di'yi'tiao 第一条
di'yi'wei 第一位
di'yi'zhang 第一章
di'yi'zhong 第一种
dian'ci'bo 电磁波
dian'dian'tou 点点头
dian'dong'che 电动车
dian'fan'bao 电饭煲
dian'ge'zan 点个赞
dian'hua'li 电话里
dian'jin'qu 点进去
dian'nao'shang 电脑上
dian'shi'ji 电视机
dian'shi'ju 电视剧
dian'shi'tai 电视台
dian'xing'de 典型的
dian'ying'li 电影里
dian'ying'yuan 电影院
dian'ying'zhong 电影中
dian'zi'shu 电子书
ding'yi'wei 定义为
ding'yi'xia 顶一下
dong'bu'dong 动不动
dong'hua'pian 动画片
dong'nan'ya 东南亚
dong'shi'hui 董事会
dong'shi'zhang 董事长
dong'wu'yuan 动物园
dou'bi'jiao 都比较
dou'bi'xu 都必须
dou'bu'cuo 都不错
dou'bu'gan 都不敢
dou'bu'hui 都不会
dou'bu'neng 都不能
dou'bu'ru 都不如
dou'bu'shi 都不是
dou'bu'xing 都不行
dou'bu'yao 都不要
dou'bu'yong 都不用
dou'hen'hao 都很好
dou'hen'nan 都很难
dou'hui'bei 都会被
dou'hui'you 都会有
dou'jue'de 都觉得
dou'kai'shi 都开始
dou'ke'neng 都可能
dou'ke'yi 都可以
dou'mei'you 都没有
dou'neng'gou 都能够
dou'ren'wei 都认为
dou'shi'wo 都是我
dou'shi'yao 都是要
dou'shi'yi 都是以
dou'shu'yu 都属于
dou'wu'fa 都无法
dou'xi'huan 都喜欢
dou'xu'yao 都需要
dou'yi'jing 都已经
dou'yi'yang 都一样
dou'ying'gai 都应该
dou'you'le 都有了
dou'you'zhe 都有着
dou'zhi'dao 都知道
dou'zhi'shi 都只是
du'ka'qi 读卡器
duan'qi'nei 短期内
duan'shi'jian 短时间 段时间
duan'shi'pin 短视频
duan'xiao'xi 短消息
dui'bu'dui 对不对
dui'bu'qi 对不起
dui'da'jia 对大家
dui'hua'kuang 对话框
dui'ta'men 对他们
dui'wo'men 对我们
dui'wo'shuo 对我说
dui'xue'sheng 对学生
dui'zhe'ge 对这个
dui'zhong'guo 对中国
duo'fang'mian 多方面
duo'gong'neng 多功能
duo'mei'ti 多媒体
duo'nian'lai 多年来
duo'nian'qian 多年前
duo'pu'da 多普达
duo'shao'ci 多少次
duo'shao'qian 多少钱
duo'shao'ren 多少人
duo'shu'ren 多数人
duo'xiao'shi 多小时
duo'yang'hua 多样化
duo'yang'xing 多样性
duo'yi'dian 多一点
duo'yi'xie 多一些
duo'yu'de 多余的
duo'yuan'hua 多元化
e'luo'si 俄罗斯
er'bu'shi 而不是
er'chan'sheng 而产生
er'ci'yuan 二次元
er'dui'yu 而对于
er'mei'you 而没有
er'qie'hai 而且还
er'qie'shi 而且是
er'qie'ye 而且也
er'qie'zai 而且在
er'shi'nian 二十年
er'shi'yao 而是要
er'shi'zai 而是在
er'shou'fang 二手房
er'wei'ma 二维码
er'wo'men 而我们
er'xian'zai 而现在
er'zhe'xie 而这些
fa'biao'le 发飙了
fa'bu'hui 发布会
fa'bu'le 发布了
fa'chu'lai 发出来
fa'dong'ji 发动机
fa'duan'xin 发短信
fa'gai'wei 发改委
fa'gei'ni 发给你
fa'guo'ren 法国人
fa'la'li 法拉利
fa'lun'gong 法轮功
fa'sheng'de 发生的
fa'sheng'guo 发生过
fa'sheng'le 发生了
fa'sheng'zai 发生在
fa'xian'le 发现了
fa'xue'yuan 法学院
fa'yan'quan 发言权
fa'yan'ren 发言人
fa'you'jian 发邮件
fa'zhan'dao 发展到
fan'bing'bing 范冰冰
fan'dao'shi 反倒是
fan'er'hui 反而会
fan'er'shi 反而是
fan'guo'lai 反过来
fan'wei'nei 范围内
fan'yi'cheng 翻译成
fan'ying'chu 反映出
fan'ying'le 反映了
fan'zheng'wo 反正我
fang'bian'de 方便的
fang'bian'mian 方便面
fang'chu'lai 放出来
fang'di'chan 房地产
fang'fa'lun 方法论
fang'fa'shi 方法是
fang'huo'qiang 防火墙
fang'jian'li 房间里
fang'qi'le 放弃了
fang'xiang'pan 方向盘
fang'zai'le 放在了
fang'zhi'pin 纺织品
fei'chang'da 非常大
fei'chang'de 非常地
fei'chang'di 非常低
fei'chang'duo 非常多
fei'chang'gao 非常高
fei'chang'hao 非常好
fei'li'pu 飞利浦
fei'lv'bin 菲律宾
fei'xing'yuan 飞行员
fen'bian'lv 分辨率
fen'bie'shi 分别是
fen'bie'wei 分别为
fen'bu'qing 分不清
fen'bu'shi 分布式
fen'fen'zhong 分分钟
fen'ge'xian 分割线
fen'gong'si 分公司
fen'shu'xian 分数线
fen'xi'le 分析了
fen'xi'shi 分析师
fen'yi'shang 分以上
fu'dao'yuan 辅导员
fu'er'dai 富二代
fu'jian'sheng 福建省
fu'ke'si 福克斯
fu'wu'qi 服务器
fu'wu'shang 服务商
fu'wu'ye 服务业
fu'wu'yu 服务于
fu'wu'yuan 服务员
fu'yin'jian 复印件
fu'za'du 复杂度
fu'ze'de 负责的
fu'ze'ren 负责人
fu'zuo'yong 副作用
gai'bian'le 改变了
gai'cheng'le 改成了
gai'gong'si 该公司
gai'ru'he 该如何
gai'xiang'mu 该项目
gai'you'de 该有的
gai'zen'me 该怎么
gan'jue'dao 感觉到
gan'jue'shi 感觉是
gan'shen'me 干什么
gan'shou'dao 感受到
gan'su'sheng 甘肃省
gan'xing'qu 感兴趣
gang'bi'ye 刚毕业
gang'kai'shi 刚开始
gang'tie'xia 钢铁侠
gao'bu'dong 搞不懂
gao'bu'hao 搞不好
gao'da'shang 高大上
gao'er'fu 高尔夫
gao'ke'ji 高科技
gao'pin'zhi 高品质
gao'qiang'du 高强度
gao'qing'chu 搞清楚
gao'shui'ping 高水平
gao'su'ni 告诉你
gao'su'ta 告诉他 告诉她
gao'su'wo 告诉我
gao'xiao'de 搞笑的
gao'xing'neng 高性能
gao'xue'ya 高血压
gao'yi'dian 高一点
gao'yi'xie 搞一些
gao'zhi'liang 高质量
gao'zhong'sheng 高中生
ge'fang'mian 各方面
ge'shi'hua 格式化
ge'xing'hua 个性化
ge'zi'de 各自的
gei'bie'ren 给别人
gei'chu'le 给出了
gei'da'jia 给大家
gei'hai'zi 给孩子
gei'le'wo 给了我
gei'ni'men 给你们
gei'ta'men 给他们
gei'wo'men 给我们
gei'xue'sheng 给学生
gei'yi'ge 给一个
gei'zi'ji 给自己
gen'ben'bu 根本不
gen'ben'jiu 根本就
gen'ben'mei 根本没
gen'bu'shang 跟不上
gen'da'jia 跟大家
gen'ju'ni 根据你
gen'ni'shuo 跟你说
gen'ta'men 跟他们
gen'wo'men 跟我们
gen'wo'shuo 跟我说
gen'zi'ji 跟自己
geng'bie'shuo 更别说
geng'bie'ti 更别提
geng'da'de 更大的
geng'duo'de 更多的
geng'duo'ren 更多人
geng'duo'shi 更多是
geng'fang'bian 更方便
geng'fu'za 更复杂
geng'gao'de 更高的
geng'hao'de 更好地 更好的
geng'hao'di 更好地
geng'he'kuang 更何况
geng'jian'dan 更简单
geng'jie'jin 更接近
geng'rong'yi 更容易
geng'shi'he 更适合
geng'xi'huan 更喜欢
geng'xin'de 更新的
geng'xin'le 更新了
geng'xu'yao 更需要
geng'ying'gai 更应该
geng'yuan'yi 更愿意
geng'zhong'yao 更重要
gong'an'bu 公安部
gong'an'ju 公安局
gong'chan'dang 共产党
gong'cheng'shi 工程师
gong'he'guo 共和国
gong'ji'jin 公积金
gong'jiao'che 公交车
gong'kai'ke 公开课
gong'neng'xing 功能性
gong'ren'de 公认的
gong'shang'ju 工商局
gong'tong'dian 共同点
gong'wu'yuan 公务员
gong'xi'ni 恭喜你
gong'ye'hua 工业化
gong'ye'qu 工业区
gong'ying'lian 供应链
gong'ying'shang 供应商
gong'yuan'qian 公园前
gong'zhong'hao 公众号
gong'zuo'le 工作了
gong'zuo'liang 工作量
gong'zuo'ri 工作日
gong'zuo'shi 工作室
gong'zuo'zhe 工作者
gong'zuo'zhong 工作中
gong'zuo'zu 工作组
gou'cheng'le 构成了
gou'fang'zhe 购房者
gou'mai'le 购买了
gu'ding'de 固定的
gu'du'de 孤独的
gu'ji'shi 估计是
gu'shi'chang 股市场
gu'shi'li 故事里
gu'shi'zhong 故事中
gu'zi'li 骨子里
guai'bu'de 怪不得
guan'cha'dao 观察到
guan'jian'ci 关键词
guan'jian'dian 关键点
guan'jian'shi 关键是
guan'jian'zi 关键字
guan'li'ceng 管理层
guan'li'ju 管理局
guan'li'qi 管理器
guan'li'yuan 管理员
guan'li'zhe 管理者
guan'wang'shang 官网上
guan'xin'de 关心的
guan'zhu'du 关注度
guan'zhu'wo 关注我
guang'dong'sheng 广东省
guang'fan'de 广泛的
guang'gao'zhu 广告主
guang'zhou'shi 广州市
gui'fan'hua 规范化
gui'gong'si 贵公司
guo'bu'qu 过不去
guo'cheng'zhong 过程中
guo'de'gang 郭德纲
guo'duo'de 过多的
guo'ji'hua 国际化
guo'ji'tian 过几天
guo'jia'dui 国家队
guo'jia'ji 国家级
guo'lai'ren 过来人
guo'liang'tian 过两天
guo'min'dang 国民党
guo'nei'wai 国内外
guo'qu'de 过去的
guo'qu'le 过去了
guo'ran'shi 果然是
guo'ri'zi 过日子
guo'sheng'ri 过生日
guo'wu'yuan 国务院
guo'zi'wei 国资委
ha'er'bin 哈尔滨
ha'ha'ha 哈哈哈
hai'bao'kuo 还包括
hai'bu'cuo 还不错
hai'bu'gou 还不够
hai'bu'neng 还不能
hai'bu'ru 还不如
hai'bu'shi 还不是
hai'dian'qu 海淀区
hai'hui'you 还会有
hai'ji'de 还记得
hai'ke'neng 还可能
hai'ke'yi 还可以
hai'mei'you 还没有
hai'nei'wai 海内外
hai'shi'ge 还是个
hai'shi'hen 还是很
hai'shi'hui 还是会
hai'shi'neng 还是能
hai'shi'yao 还是要
hai'shi'you 还是有
hai'shi'zai 还是在
hai'xu'yao 还需要
hai'yi'wei 还以为
hai'you'dian 还有点
hai'you'ge 还有个
hai'you'ren 还有人
hai'you'xie 还有些
hai'zhen'shi 还真是
hai'zi'men 孩子们
han'gai'le 涵盖了
han'guo'ren 韩国人
han'jin'liang 含金量
hang'ye'de 行业的
hang'ye'nei 行业内
hang'zhou'shi 杭州市
hao'bu'hao 好不好
hao'chi'de 好吃的
hao'chu'shi 好处是
hao'di'fang 好地方
hao'dong'xi 好东西
hao'duo'le 好多了
hao'duo'ren 好多人
hao'hai'zi 好孩子
hao'hao'de 好好的
hao'hen'duo 好很多
hao'ji'ci 好几次
hao'ji'ge 好几个
hao'ji'nian 好几年
hao'ji'tian 好几天
hao'jia'huo 好家伙
hao'lai'wu 好莱坞
hao'nan'ren 好男人
hao'peng'you 好朋友
hao'qi'xin 好奇心
hao'wan'de 好玩的
hao'xiang'shi 好像是 好象是
hao'xiao'xi 好消息
hao'yi'dian 好一点
hao'yi'si 好意思
hao'yi'xie 好一些
hao'yong'de 好用的
he'bei'sheng 河北省
he'bie'ren 和别人
he'di'fang 何地方
he'he'he 呵呵呵
he'huo'ren 合伙人
he'ka'fei 喝咖啡
he'li'de 合理的
he'li'xing 合理性
he'nan'sheng 河南省
he'qu'bie 何区别
he'shi'de 合适的
he'ta'men 和他们
he'wo'men 和我们
he'wo'shuo 和我说
he'xian'zai 和现在
he'xin'de 核心的
he'xin'shi 核心是
he'xue'xi 和学习
hei'ke'ji 黑科技
hei'long'jiang 黑龙江
hei'ming'dan 黑名单
hei'she'hui 黑社会
hen'bu'cuo 很不错
hen'bu'de 恨不得
hen'chang'jian 很常见
hen'da'de 很大的
hen'duo'ci 很多次
hen'duo'le 很多了
hen'duo'nian 很多年
hen'duo'ren 很多人
hen'fang'bian 很方便
hen'fu'za 很复杂
hen'gan'ga 很尴尬
hen'gao'xing 很高兴
hen'hao'de 很好的 很好地
hen'hao'kan 很好看
hen'jian'dan 很简单
hen'kai'xin 很开心
hen'ke'ai 很可爱
hen'ke'neng 很可能
hen'kuai'jiu 很快就
hen'kun'nan 很困难
hen'li'hai 很厉害
hen'ma'fan 很麻烦
hen'ming'que 很明确
hen'ming'xian 很明显
hen'nan'shou 很难受
hen'nan'shuo 很难说
hen'pian'yi 很便宜
hen'piao'liang 很漂亮
hen'qi'guai 很奇怪
hen'qing'chu 很清楚
hen'qing'song 很轻松
hen'qing'xi 很清晰
hen'rong'yi 很容易
hen'shao'you 很少有
hen'shi'he 很适合
hen'shu'fu 很舒服
hen'tong'ku 很痛苦
hen'xi'huan 很喜欢
hen'xian'ran 很显然
hen'xiang'xi 很详细
hen'yan'zhong 很严重
hen'yi'han 很遗憾
hen'you'qu 很有趣
hen'you'yong 很有用
hen'zao'jiu 很早就
hen'zheng'chang 很正常
hen'zhong'yao 很重要
hong'lou'meng 红楼梦
hou'xuan'ren 候选人
hu'bei'sheng 湖北省
hu'jin'tao 胡锦涛
hu'lian'wang 互联网
hu'nan'sheng 湖南省
hua'er'jie 华尔街
hua'he'wu 化合物
hua'qian'mai 花钱买
hua'sheng'dun 华盛顿
hua'shi'jian 花时间
hua'yu'quan 话语权
hua'zhong'dian 划重点
hua'zhuang'pin 化妆品
huan'cheng'le 换成了
huan'jing'xia 环境下
huan'yan'zhi 换言之
huan'yi'ge 换一个
huang'jian'xiang 黄健翔
huang'jin'zhou 黄金周
hui'bian'de 会变得
hui'bu'hui 会不会
hui'chan'sheng 会产生
hui'cheng'wei 会成为
hui'chu'xian 会出现
hui'da'shuo 回答说
hui'dai'lai 会带来
hui'dao'jia 回到家
hui'dao'le 回到了
hui'dao'zhi 会导致
hui'fa'sheng 会发生
hui'fu'le 回复了
hui'gei'ni 会给你
hui'geng'hao 会更好
hui'jue'de 会觉得
hui'lai'le 回来了
hui'rang'ni 会让你
hui'rang'ren 会让人
hui'yi'shi 会议室
hui'yin'qi 会引起
hui'yin'wei 会因为
hui'ying'xiang 会影响
hui'you'ren 会有人
hui'zao'cheng 会造成
hui'zhi'jie 会直接
hui'zi'dong 会自动
hun'ning'tu 混凝土
huo'che'piao 火车票
huo'che'zhan 火车站
huo'de'le 获得了
huo'qi'ta 或其他
huo'xia'qu 活下去
huo'xu'shi 或许是
huo'zhe'shi 或者是
huo'zhe'shuo 或者说
ji'bai'nian 几百年
ji'bai'wan 几百万
ji'ben'dou 基本都
ji'ben'gong 基本功
ji'ben'mian 基本面
ji'ben'shang 基本上
ji'ben'shi 基本是
ji'bi'ji 记笔记
ji'bian'shi 即便是
ji'bing'de 疾病的
ji'bu'zhu 记不住
ji'cheng'le 继承了
ji'chu'shang 基础上
ji'da'de 极大的
ji'dong'che 机动车
ji'du'jiao 基督教
ji'fen'zhong 几分钟
ji'gao'de 极高的
ji'ge'ren 几个人
ji'ge'yue 几个月
ji'hou'sai 季后赛
ji'hu'shi 几乎是
ji'ji'de 积极的
ji'ji'xing 积极性
ji'jin'hui 基金会
ji'ju'hua 几句话
ji'ke'yi 既可以
ji'lei'le 积累了
ji'lin'sheng 吉林省
ji'lu'de 记录的
ji'lu'pian 纪录片
ji'nian'qian 几年前
ji'qi'ren 机器人
ji'ran'shi 既然是
ji'shao'shu 极少数
ji'shi'ge 几十个
ji'shi'ni 即使你
ji'shi'nian 几十年
ji'shi'shi 即使是
ji'shi'wan 几十万
ji'shu'he 技术和
ji'shu'shang 技术上
ji'suan'ji 计算机
ji'yi'de 记忆的
ji'yi'shang 及以上
ji'zhong'zai 集中在
ji'zhu'le 记住了
ji'zhuang'xiang 集装箱
jia'gou'shi 架构师
jia'gu'wen 甲骨文
jia'le'fu 家乐福
jia'li'ren 家里人
jia'li'you 家里有
jia'na'da 加拿大
jia'qi'lai 加起来
jia'qi'ye 家企业
jia'ru'le 加入了
jia'ru'ni 假如你
jia'shi'yuan 驾驶员
jia'su'du 加速度
jia'you'zhan 加油站
jia'zhi'guan 价值观
jian'cha'yuan 检察院
jian'dan'de 简单的 简单地
jian'dan'shuo 简单说
jian'dao'le 见到了
jian'li'le 建立了
jian'li'qi 建立起
jian'li'zai 建立在
jian'rong'xing 兼容性
jian'shao'le 减少了
jian'she'bu 建设部
jian'shen'fang 健身房
jian'yi'ni 建议你
jian'yi'nin 建议您
jian'yi'shi 建议是
jian'zhi'shi 简直是
jian'zhu'shi 建筑师
jian'zhu'wu 建筑物
jiang'cheng'wei 将成为
jiang'da'dao 将达到
jiang'dao'li 讲道理
jiang'de'shi 讲的是
jiang'di'le 降低了
jiang'gu'shi 讲故事
jiang'jie'shi 蒋介石
jiang'shu'le 讲述了
jiang'su'sheng 江苏省
jiang'xi'sheng 江西省
jiang'xue'jin 奖学金
jiang'yi'xia 讲一下
jiang'zhe'xie 将这些
jiang'zi'ji 将自己
jiao'da'de 较大的
jiao'du'kan 角度看
jiao'duo'de 较多的
jiao'gao'de 较高的
jiao'hao'de 较好的
jiao'huan'ji 交换机
jiao'ke'shu 教科书
jiao'shen'me 叫什么
jiao'yi'ri 交易日
jiao'yi'suo 交易所
jiao'yi'yuan 交易员
jiao'yi'zhe 交易者
jiao'yu'bu 教育部
jiao'yu'ju 教育局
jie'chu'dao 接触到
jie'chu'de 接触的
jie'chu'guo 接触过
jie'dian'hua 接电话
jie'duan'de 阶段的
jie'duan'xing 阶段性
jie'fang'jun 解放军
jie'guo'shi 结果是
jie'jue'de 解决的
jie'jue'le 解决了
jie'kuan'ren 借款人
jie'mu'zu 节目组
jie'shao'de 介绍的
jie'shao'le 介绍了
jie'shi'le 解释了
jie'shou'le 接受了
jie'shu'hou 结束后
jie'shu'le 结束了
jie'xia'lai 接下来
jin'bu'qu 进不去
jin'chu'kou 进出口
jin'ci'yu 仅次于
jin'dai'biao 仅代表
jin'ji'nian 近几年
jin'jie'zhe 紧接着
jin'jin'shi 仅仅是
jin'ke'neng 尽可能
jin'liang'nian 近两年
jin'nian'lai 近年来
jin'qu'le 进去了
jin'rong'xue 金融学
jin'ru'dao 进入到
jin'ru'le 进入了
jin'ti'gong 仅提供
jin'tian'de 今天的
jin'tian'shi 今天是
jin'xian'yu 仅限于
jin'xie'nian 近些年
jin'xing'le 进行了
jin'yi'bu 进一步
jin'zi'ta 金字塔
jing'chang'hui 经常会
jing'chang'you 经常有
jing'guo'le 经过了
jing'ji'chang 竞技场
jing'ji'fa 经济法
jing'ji'ren 经纪人
jing'ji'xue 经济学
jing'jing'de 静静的
jing'li'guo 经历过
jing'li'le 经历了
jing'li'run 净利润
jing'ran'shi 竟然是
jing'ren'de 惊人的
jing'xiao'shang 经销商
jing'ying'zhe 经营者
jing'zheng'li 竞争力
jiu'bi'jiao 就比较
jiu'bi'ru 就比如
jiu'bi'xu 就必须
jiu'bian'cheng 就变成
jiu'bu'duo 就不多
jiu'bu'hui 就不会
jiu'bu'neng 就不能
jiu'bu'shi 就不是
jiu'bu'yao 就不要
jiu'bu'yong 就不用
jiu'cheng'le 就成了
jiu'deng'yu 就等于
jiu'fei'chang 就非常
jiu'gan'jue 就感觉
jiu'gou'le 就够了
jiu'hao'bi 就好比
jiu'hao'le 就好了
jiu'hao'xiang 就好像
jiu'hen'nan 就很难
jiu'hui'you 就会有
jiu'jing'shi 究竟是
jiu'jue'de 就觉得
jiu'kai'shi 就开始
jiu'ke'neng 就可能
jiu'ke'yi 就可以
jiu'lai'le 就来了
jiu'mei'le 就没了
jiu'mei'you 就没有
jiu'mu'qian 就目前
jiu'neng'gou 就能够
jiu'rong'yi 就容易
jiu'ru'tong 就如同
jiu'shi'cong 就是从
jiu'shi'ge 就是个
jiu'shi'le 就是了
jiu'shi'ni 就是你
jiu'shi'shuo 就是说
jiu'shi'ta 就是他
jiu'shi'wo 就是我
jiu'shi'xiang 就是想
jiu'shi'yao 就是要
jiu'shi'yong 就是用
jiu'shi'zai 就是在
jiu'shi'zhi 就是指
jiu'suan'le 就算了
jiu'suan'ni 就算你
jiu'suan'shi 就算是
jiu'wan'le 就完了
jiu'wu'fa 就无法
jiu'xi'huan 就喜欢
jiu'xian'de 就显得
jiu'xiang'shi 就像是
jiu'xing'le 就行了
jiu'xu'yao 就需要
jiu'yi'ding 就一定
jiu'yi'ge 就一个
jiu'yi'jing 就已经
jiu'yi'zhi 就一直
jiu'yin'wei 就因为
jiu'ying'gai 就应该
jiu'you'dian 就有点
jiu'you'le 就有了
jiu'zai'yu 就在于
jiu'zhe'me 就这么
jiu'zhe'yang 就这样
jiu'zhi'dao 就知道
jiu'zhi'jie 就直接
jiu'zhi'neng 就只能
jiu'zhi'you 就只有
ju'chang'ban 剧场版
ju'da'de 巨大的
ju'ju'zhang 局局长
ju'jue'le 拒绝了
ju'le'bu 俱乐部
ju'ran'hai 居然还
ju'ran'shi 居然是
ju'shuo'shi 据说是
ju'xian'xing 局限性
ju'xian'yu 局限于
ju'yu'wang 局域网
jue'bu'hui 绝不会
jue'bu'shi 绝不是
jue'de'hen 觉得很
jue'de'ni 觉得你
jue'de'ta 觉得他
jue'de'wo 觉得我
jue'ding'le 决定了
jue'dui'shi 绝对是
ka'fei'dou 咖啡豆
ka'fei'guan 咖啡馆
ka'fei'yin 咖啡因
kai'fa'qu 开发区
kai'fa'shang 开发商
kai'fa'zhe 开发者
kai'mu'shi 开幕式
kai'qi'le 开启了
kai'shi'jiu 开始就
kai'shi'le 开始了
kai'shi'zuo 开始做
kai'wan'xiao 开玩笑
kan'bu'chu 看不出
kan'bu'dao 看不到
kan'bu'dong 看不懂
kan'bu'jian 看不见
kan'bu'qi 看不起
kan'bu'qing 看不清
kan'bu'shang 看不上
kan'chu'lai 看出来
kan'dao'guo 看到过
kan'dao'le 看到了
kan'dao'ni 看到你
kan'dao'ta 看到他
kan'dao'wo 看到我
kan'dian'shi 看电视
kan'dian'ying 看电影
kan'jian'le 看见了
kan'kan'ba 看看吧
kan'le'kan 看了看
kan'le'xia 看了下
kan'qi'lai 看起来
kan'qing'chu 看清楚
kan'shang'qu 看上去
kan'shi'pin 看视频
kan'wan'le 看完了
kan'yang'zi 看样子
kan'yi'bian 看一遍
kan'yi'kan 看一看
kan'yi'xia 看一下
kan'zhe'ge 看这个
kan'zhe'ta 看着他
kan'zhe'wo 看着我
kan'zi'ji 看自己
kang'sheng'su 抗生素
kao'bu'shang 考不上
kao'shang'le 考上了
kao'zi'ji 靠自己
ke'bu'shi 可不是
ke'can'kao 可参考
ke'gen'ju 可根据
ke'guan'de 客观的
ke'hu'duan 客户端
ke'kao'xing 可靠性
ke'lu'ji 刻录机
ke'neng'hui 可能会
ke'neng'jiu 可能就
ke'neng'shi 可能是
ke'neng'xing 可能性
ke'neng'yao 可能要
ke'neng'ye 可能也
ke'neng'you 可能有
ke'neng'zai 可能在
ke'shi'hua 可视化
ke'shi'wo 可是我
ke'tang'shang 课堂上
ke'wei'shi 可谓是
ke'xing'xing 可行性
ke'xue'jia 科学家
ke'yi'bei 可以被
ke'yi'cong 可以从
ke'yi'jiang 可以将
ke'yi'kan 可以看
ke'yi'ma 可以吗
ke'yi'mai 可以买
ke'yi'qu 可以去
ke'yi'rang 可以让
ke'yi'shi 可以是
ke'yi'shuo 可以说
ke'yi'wei 可以为
ke'yi'xian 可以先
ke'yi'yong 可以用
ke'yi'you 可以有
ke'yi'zai 可以在
ke'zhuan'zhai 可转债
ken'de'ji 肯德基
ken'ding'de 肯定的
ken'ding'hui 肯定会
ken'ding'shi 肯定是
ken'ding'yao 肯定要
ken'ding'you 肯定有
kong'bu'de 恐怖的
kong'qi'zhong 空气中
kong'zhi'de 控制的
kong'zhi'qi 控制器
kong'zhi'zai 控制在
kua'zhang'de 夸张的
kuai'jie'jian 快捷键
kuai'qian'de 块钱的
kuai'su'de 快速的
lai'bu'ji 来不及
lai'dao'le 来到了
lai'de'ji 来得及
lai'fang'zhe 来访者
lai'jie'shi 来解释
lai'jin'xing 来进行
lai'jue'ding 来决定
lai'kan'kan 来看看
lai'pan'duan 来判断
lai'shi'xian 来实现
lai'shuo'shuo 来说说
lai'wan'cheng 来完成
lai'xing'rong 来形容
lai'yuan'yu 来源于
lai'zhe'li 来这里
lai'zi'yu 来自于
lan'chou'gu 蓝筹股
lang'fei'le 浪费了
lao'bai'xing 老百姓
lao'ban'niang 老板娘
lao'dong'li 劳动力
lao'dong'zhe 劳动者
lao'nian'ren 老年人
lao'peng'you 老朋友
lao'ren'jia 老人家
lao'shi'de 老师的
lao'shi'men 老师们
lao'shi'shuo 老是说 老师说
lao'si'ji 老司机
lao'tai'tai 老太太
lao'wan'jia 老玩家
lao'ye'zi 老爷子
le'xin'de 了新的
le'yi'chang 了一场
le'yi'ge 了一个
lei'si'de 类似的
lei'si'yu 类似于
li'bu'kai 离不开
li'gong'ke 理工科
li'hai'de 厉害的
li'jie'cheng 理解成
li'jie'le 理解了
li'jie'wei 理解为
li'kai'le 离开了
li'lun'shang 理论上
li'mian'you 里面有
li'shi'de 历史的
li'shi'shang 历史上
li'wu'pu 利物浦
li'xiang'de 理想的
li'xiao'long 李小龙
li'you'shi 理由是
li'yu'chun 李宇春
lian'he'guo 联合国
lian'he'hui 联合会
lian'xi'ren 联系人
lian'xiang'dao 联想到
lian'xu'ju 连续剧
liang'ben'shu 两本书
liang'chao'wei 梁朝伟
liang'fang'mian 两方面
liang'ge'ren 两个人
liang'ge'yue 两个月
liang'ge'zi 两个字
liang'hao'de 良好的
liang'nian'qian 两年前
liang'san'nian 两三年
liao'bu'qi 了不起
liao'jie'dao 了解到
liao'jie'de 了解的
liao'jie'le 了解了
liao'ning'sheng 辽宁省
liao'tian'shi 聊天室
ling'bu'jian 零部件
ling'dao'ren 领导人
ling'dao'zhe 领导者
ling'huo'xing 灵活性
ling'ji'chu 零基础
ling'yi'bian 另一边
ling'yi'ge 另一个
ling'yi'wei 另一位
ling'yi'zhong 另一种
liu'de'hua 刘德华
liu'dong'xing 流动性
liu'he'cai 六合彩
liu'lan'qi 浏览器
liu'shui'xian 流水线
liu'xia'lai 留下来
liu'xia'le 留下了
liu'xue'sheng 留学生
lu'you'qi 路由器
luo'ji'shang 逻辑上
luo'shan'ji 洛杉矶
lv'xing'she 旅行社
lv'you'ye 旅游业
ma'ke'si 马克思
ma'shang'jiu 马上就
ma'ying'jiu 马英九
mai'bao'xian 买保险
mai'bu'dao 买不到
mai'bu'qi 买不起
mai'dang'lao 麦当劳
mai'dong'xi 买东西
mai'fang'zi 买房子
mai'hui'lai 买回来
mai'ke'er 迈克尔
mai'ke'feng 麦克风
mai'yi'ge 买一个
man'man'de 慢慢的 满满的 慢慢地
man'man'lai 慢慢来
man'yi'de 满意的
man'zu'le 满足了
mao'ze'dong 毛泽东
mao'zhu'xi 毛主席
mei'ban'fa 没办法
mei'bi'yao 没必要
mei'ci'dou 每次都
mei'duo'jiu 没多久
mei'ge'ren 每个人
mei'ge'yue 每个月
mei'guan'xi 没关系
mei'guo'ren 美国人
mei'jian'guo 没见过
mei'kan'dao 没看到
mei'kan'guo 没看过
mei'mao'bing 没毛病
mei'na'me 没那么
mei'shen'me 没什么
mei'shi'er 没事儿
mei'shi'jian 没时间
mei'tian'dou 每天都
mei'wen'ti 没问题
mei'xiang'dao 没想到
mei'yi'bu 每一步
mei'yi'ci 每一次
mei'yi'ge 每一个
mei'yi'si 没意思
mei'yi'tian 每一天
mei'yi'wei 每一位
mei'yong'de 没用的
mei'yong'guo 没用过
mei'you'bei 没有被
mei'you'le 没有了
mei'you'qian 没有钱
mei'you'ren 没有人
mei'you'yong 没有用
mei'zen'me 没怎么
mei'zhao'dao 没找到
mi'shu'zhang 秘书长
mian'dui'mian 面对面
mian'fei'de 免费的
mian'lin'zhe 面临着
mian'shi'guan 面试官
miao'shu'de 描述的
min'jin'dang 民进党
ming'bai'le 明白了
ming'ming'shi 明明是
ming'que'de 明确的
ming'xian'de 明显的
ming'xian'shi 明显是
ming'zi'jiao 名字叫
mo'guo'yu 莫过于
mo'ni'qi 模拟器
mo'ni'ti 模拟题
mo'sheng'ren 陌生人
mo'shi'xia 模式下
mo'si'ke 莫斯科
mo'tuo'che 摩托车
mo'xi'ge 墨西哥
mou'xie'ren 某些人
mou'yi'ge 某一个
mu'biao'shi 目标是
mu'di'di 目的地
mu'di'shi 目的是
mu'lu'xia 目录下
mu'qian'de 目前的
mu'qian'zai 目前在
na'bu'dao 拿不到
na'bu'fen 那部分
na'bu'shi 那不是
na'chu'lai 拿出来
na'dao'le 拿到了
na'dou'shi 那都是
na'ge'ren 哪个人 那个人
na'hui'er 那会儿
na'ji'ge 哪几个 那几个
na'jiu'shi 那就是
na'ju'hua 哪句话 那句话
na'me'da 那么大
na'me'duo 那么多
na'me'gao 那么高
na'me'hao 那么好
na'me'jiu 那么久
na'ni'jiu 那你就
na'pa'shi 哪怕是
na'shi'hou 那时候
na'shui'ren 纳税人
na'wo'jiu 那我就
na'wo'men 那我们
na'xie'ren 哪些人 那些人
na'xie'shi 哪些是
na'yang'de 那样的
na'ye'shi 那也是
na'yi'ge 哪一个
na'yi'ke 那一刻
na'yi'nian 那一年
na'yi'tian 哪一天 那一天
nan'hai'zi 男孩子
nan'jing'shi 南京市
nan'peng'you 男朋友
nan'zhu'jue 男主角
nao'can'fen 脑残粉
nao'hai'li 脑海里
nao'hai'zhong 脑海中
nao'zi'li 脑子里
nei'meng'gu 内蒙古
nei'rong'jun 内容均
nei'rong'shi 内容是
nei'shi'hou 那时候
nei'xin'de 内心的
neng'bang'zhu 能帮助
neng'bu'neng 能不能
neng'cheng'wei 能成为
neng'da'dao 能达到
neng'de'dao 能得到
neng'gou'zai 能够在
neng'huo'de 能获得
neng'jie'jue 能解决
neng'jie'shou 能接受
neng'kan'dao 能看到
neng'kan'dong 能看懂
neng'li'jie 能理解
neng'li'qiang 能力强
neng'man'zu 能满足
neng'na'dao 能拿到
neng'zhao'dao 能找到
neng'zuo'dao 能做到
ni'bi'xu 你必须
ni'bu'hui 你不会
ni'bu'neng 你不能
ni'bu'shi 你不是
ni'dong'de 你懂的
ni'hai'shi 你还是
ni'jiu'hui 你就会
ni'jiu'shi 你就是
ni'jue'de 你觉得
ni'kan'dao 你看到
ni'kan'kan 你看看
ni'ke'neng 你可能
ni'ke'yi 你可以
ni'mei'you 你没有
ni'men'de 你们的
ni'ren'wei 你认为
ni'ru'guo 你如果
ni'shi'fou 你是否
ni'shuo'de 你说的
ni'shuo'ni 你说你
ni'xi'huan 你喜欢
ni'xian'zai 你现在
ni'xiang'xiang 你想想
ni'xiang'yao 你想要
ni'xu'yao 你需要
ni'yao'shi 你要是
ni'yi'ge 你一个
ni'yi'jing 你已经
ni'yi'wei 你以为
ni'ying'gai 你应该
ni'zen'me 你怎么
ni'zhe'ge 你这个
ni'zhi'dao 你知道
ni'zhi'neng 你只能
ni'zhi'yao 你只要
ni'zi'ji 你自己
nian'qing'ren 年轻人
nian'qing'shi 年轻时
nian'shou'ru 年收入
nian'yi'lai 年以来
nian'zhi'qian 年之前
nian'zhong'jiang 年终奖
nin'ke'yi 您可以
nin'xu'yao 您需要
niu'zai'ku 牛仔裤
nong'chan'pin 农产品
nong'min'gong 农民工
nong'qing'chu 弄清楚
nong'ye'bu 农业部
nu'li'de 努力的
nuo'ji'ya 诺基亚
nv'hai'zi 女孩子
nv'peng'you 女朋友
nv'zhu'jue 女主角
ou'zhou'ren 欧洲人
pai'chu'lai 拍出来
pai'chu'suo 派出所
pai'hang'bang 排行榜
pang'da'de 庞大的
pao'bu'ji 跑步机
pei'xun'ban 培训班
peng'you'men 朋友们
peng'you'quan 朋友圈
peng'you'shuo 朋友说
pian'wen'zhang 篇文章
pian'xiang'yu 偏向于
pian'yi'de 便宜的
pin'duo'duo 拼多多
ping'fang'mi 平方米
ping'lun'qu 评论区
ping'mu'shang 屏幕上
ping'pang'qiu 乒乓球
ping'shen'me 凭什么
ping'tai'shang 平台上
pu'lu'shi 铺路石
pu'tao'jiu 葡萄酒
pu'tao'ya 葡萄牙
pu'tong'hua 普通话
pu'tong'ren 普通人
qi'bu'shi 岂不是
qi'ci'shi 其次是
qi'dao'le 起到了
qi'guai'de 奇怪的
qi'guan'dian 其观点
qi'lai'de 起来的
qi'lai'le 起来了
qi'shi'shi 其实是
qi'shi'wo 其实我
qi'shi'ye 其实也
qi'shi'zai 其实在
qi'ta'de 其他的
qi'ta'ren 其他人
qi'xia'de 旗下的
qi'ye'jia 企业家
qi'yuan'yu 起源于
qi'zhong'you 其中有
qia'qia'shi 恰恰是
qian'bu'jiu 前不久
qian'ji'nian 前几年
qian'ji'tian 前几天
qian'liang'nian 前两年
qian'liang'tian 前两天
qian'ru'shi 嵌入式
qian'ti'shi 前提是
qian'ti'xia 前提下
qian'wan'bie 千万别
qian'yi'tian 前一天
qiang'po'zheng 强迫症
qiang'you'li 强有力
qiao'ke'li 巧克力
qie'bu'shuo 且不说
qie'er'xi 切尔西
qin'liu'gan 禽流感
qing'bu'yao 请不要
qing'da'jia 请大家
qing'deng'dai 请等待
qing'ge'wei 请各位
qing'kuang'xia 情况下
qing'ren'jie 情人节
qing'shao'nian 青少年
qing'shu'ru 请输入
qing'song'de 轻松的
qing'xi'de 清晰的
qing'xiang'yu 倾向于
qing'zhu'yi 请注意
qiu'zhi'zhe 求职者
qu'can'jia 去参加
qu'chang'shi 去尝试
qu'de'le 取得了
qu'jue'yu 取决于
qu'kan'kan 去看看
qu'liao'jie 去了解
qu'na'li 去哪里
qu'xiao'le 取消了
qu'yi'yuan 去医院
quan'dou'shi 全都是
quan'fang'wei 全方位
quan'li'ren 权利人
quan'qiu'hua 全球化
quan'shi'jie 全世界
quan'ye'cha 犬夜叉
quan'zi'li 圈子里
que'dian'shi 缺点是
que'ding'le 确定了
que'fa'xian 却发现
que'mei'you 却没有
que'shi'shi 确实是
que'shi'you 确实有
ran'hou'ba 然后把
ran'hou'jiu 然后就
ran'hou'ni 然后你
ran'hou'wo 然后我
ran'hou'you 然后又
ran'hou'zai 然后再 然后在
rang'bie'ren 让别人
rang'da'jia 让大家
rang'hai'zi 让孩子
rang'ni'men 让你们
rang'ta'men 让他们
rang'wan'jia 让玩家
rang'wo'men 让我们
rang'xue'sheng 让学生
rang'yong'hu 让用户
rang'zi'ji 让自己
re'shui'qi 热水器
ren'bu'zhu 忍不住
ren'he'ren 任何人
ren'ke'de 认可的
ren'ke'du 认可度
ren'lai'shuo 人来说
ren'min'bi 人民币
ren'min'wang 人民网
ren'qun'zhong 人群中
ren'shi'dao 认识到
ren'shi'de 认识的
ren'shi'le 认识了
ren'tian'tang 任天堂
ren'wei'shi 认为是
ren'xing'hua 人性化
ren'yu'ren 人与人
ren'zhen'de 认真的
reng'ran'shi 仍然是
ri'ben'ren 日本人
ri'zi'li 日子里
ru'guo'ba 如果把
ru'guo'bu 如果不
ru'guo'neng 如果能
ru'guo'ni 如果你
ru'guo'shi 如果是
ru'guo'shuo 如果说
ru'guo'yao 如果要
ru'guo'you 如果有
ru'guo'zai 如果在
ru'he'qu 如何去
ru'men'ji 入门级
ru'xia'tu 如下图
sa'da'mu 萨达姆
sai'er'da 塞尔达
san'bu'qu 三部曲
san'ge'ren 三个人
san'ge'yue 三个月
san'guo'sha 三国杀
san'guo'zhi 三国志
san'jiao'xing 三角形
san'shi'nian 三十年
sha'shi'hou 啥时候
sha'yi'si 啥意思
shan'dong'sheng 山东省
shan'liang'de 善良的
shan'xi'sheng 山西省 陕西省
shang'ban'chang 上半场
shang'ban'nian 上半年
shang'ban'zu 上班族
shang'bu'qu 上不去
shang'ce'suo 上厕所
shang'da'xue 上大学
shang'ge'yue 上个月
shang'hai'de 上海的
shang'hai'ren 上海人
shang'hai'shi 上海市
shang'lai'shuo 上来说
shang'mian'shuo 上面说
shang'pin'fang 商品房
shang'qu'le 上去了
shang'sheng'dao 上升到
shang'shi'ji 上世纪
shang'wu'bu 商务部
shang'xue'yuan 商学院
shang'ye'hua 商业化
shang'yi'ci 上一次
shang'yi'ge 上一个
shao'bu'fen 少部分
shao'bu'liao 少不了
she'bu'de 舍不得
she'chi'pin 奢侈品
she'hui'de 社会的
she'hui'shang 社会上
she'hui'xue 社会学
she'ji'dao 涉及到
she'ji'de 设计的 涉及的
she'ji'shi 设计师
she'ji'yuan 设计院
she'xiang'ji 摄像机
she'xiang'tou 摄像头
she'ying'shi 摄影师
she'zhi'de 设置的
she'zhi'le 设置了
shen'fen'zheng 身份证
shen'jing'bing 神经病
shen'jing'yuan 神经元
shen'ke'de 深刻的
shen'me'a 什么啊
shen'me'de 什么的
shen'me'dou 什么都
shen'me'hao 什么好
shen'me'jiao 什么叫
shen'me'ne 什么呢
shen'me'ren 什么人
shen'me'shi 什么是 什么事
shen'me'yang 什么样
shen'qi'de 神奇的
shen'qing'ren 申请人
shen'qing'zhe 申请者
shen'shen'de 深深的
shen'zhen'shi 深圳市
shen'zhi'bi 甚至比
shen'zhi'hai 甚至还
shen'zhi'hui 甚至会
shen'zhi'lian 甚至连
shen'zhi'shi 甚至是
shen'zhi'you 甚至有
shen'zhi'yu 甚至于
shen'zhi'zai 甚至在
sheng'chan'li 生产力
sheng'chan'shang 生产商
sheng'chan'xian 生产线
sheng'dan'jie 圣诞节
sheng'hai'zi 生孩子
sheng'huo'de 生活的
sheng'huo'fei 生活费
sheng'huo'zai 生活在
sheng'huo'zhong 生活中
sheng'ming'li 生命力
sheng'wu'xue 生物学
sheng'xia'de 剩下的
sheng'zheng'fu 省政府
shi'an'zhao 是按照
shi'bai'de 失败的
shi'bai'le 失败了
shi'bi'ran 是必然
shi'bu'hui 是不会
shi'bu'neng 是不能
shi'bu'shi 是不是 时不时
shi'chang'bu 市场部
shi'chang'hua 市场化
shi'chang'shang 市场上
shi'cuo'de 是错的
shi'dang'de 适当的
shi'duo'me 是多么
shi'duo'nian 十多年
shi'duo'shao 是多少
shi'fei'chang 是非常
shi'fen'zhong 十分钟
shi'fou'hui 是否会
shi'fou'neng 是否能
shi'fou'shi 是否是
shi'fou'you 是否有
shi'guo'nei 是国内
shi'hao'shi 是好事
shi'he'de 适合的
shi'he'ni 适合你
shi'ji'ge 十几个
shi'ji'nian 十几年
shi'ji'shang 实际上
shi'ji'yu 是基于
shi'jia'de 是假的
shi'jia'zhuang 石家庄
shi'jian'chang 时间长
shi'jian'dian 时间点
shi'jian'duan 时间段
shi'jian'lai 时间来
shi'jian'li 时间里
shi'jian'nei 时间内
shi'jian'qu 时间去
shi'jian'shi 时间是
shi'jian'xian 时间线
shi'jie'bei 世界杯
shi'jie'guan 世界观
shi'jie'li 世界里
shi'jie'shang 世界上
shi'jin'sai 世锦赛
shi'jue'shang 视觉上
shi'ke'yi 是可以
shi'mei'you 是没有
shi'mian'shang 市面上
shi'mu'qian 是目前
shi'na'zhong 是那种
shi'nian'qian 十年前
shi'qi'da 十七大
shi'qu'le 失去了
shi'ren'lei 是人类
shi'ru'ci 是如此
shi'shen'me 是什么
shi'shi'kan 试试看
shi'shi'shang 事实上
shi'suo'you 是所有
shi'ta'men 是他们
shi'ti'dian 实体店
shi'wei'le 是为了
shi'wei'yi 是唯一
shi'wo'de 是我的
shi'wo'men 是我们
shi'wu'suo 事务所
shi'xi'sheng 实习生
shi'xian'le 实现了
shi'yan'shi 实验室
shi'ye'bu 事业部
shi'yi'bu 是一部
shi'yi'ge 是一个
shi'yi'jia 是一家
shi'yi'jian 是一件
shi'yi'kuan 是一款
shi'yi'men 是一门
shi'yi'ming 是一名
shi'yi'wei 是一位
shi'yi'xiang 是一项
shi'yi'zhong 是一种
shi'yin'wei 是因为
shi'ying'lv 市盈率
shi'yong'de 使用的 实用的
shi'yong'lai 是用来
shi'yong'le 使用了
shi'yong'qi 试用期
shi'yong'xing 实用性
shi'yong'yu 适用于
shi'yong'zhe 使用者
shi'you'xian 是有限
shi'you'yu 是由于
shi'zai'shi 实在是
shi'zai'tai 实在太
shi'zen'me 是怎么
shi'zhe'ge 是这个
shi'zhe'yang 是这样
shi'zhen'de 是真的
shi'zheng'fu 市政府
shi'zhi'shang 实质上
shi'zhi'xing 实质性
shi'zhong'guo 是中国
shi'zhong'shi 始终是
shi'zhong'xin 市中心
shi'zi'ji 是自己
shou'bu'liao 受不了
shou'dao'le 收到了 受到了
shou'hai'zhe 受害者
shou'huan'ying 受欢迎
shou'huo'le 收获了
shou'ji'shang 手机上
shou'li'de 手里的
shou'shi'lv 收视率
shou'xian'shi 首先是
shou'xian'yao 首先要
shou'xu'fei 手续费
shou'yi'lv 收益率
shou'yin'ji 收音机
shu'bu'zhi 殊不知
shu'ju'ji 数据集
shu'ju'ku 数据库
shu'ju'xian 数据线
shu'ru'fa 输入法
shu'ru'kuang 输入框
shu'zi'hua 数字化
shuang'fang'dou 双方都
shuang'shi'yi 双十一
shuang'yan'pi 双眼皮
shui'bu'zhao 睡不着
shui'ye'bu 谁也不
shui'zhi'dao 谁知道
shui'zi'yuan 水资源
shuo'bai'le 说白了
shuo'bu'chu 说不出
shuo'bu'ding 说不定
shuo'chu'lai 说出来
shuo'dao'di 说到底
shuo'de'hua 说的话
shuo'de'shi 说得是
shuo'fa'shi 说法是
shuo'ming'le 说明了
shuo'ming'ni 说明你
shuo'ming'shu 说明书
shuo'qi'lai 说起来
shuo'qing'chu 说清楚
shuo'shen'me 说什么
shuo'shi'hua 说实话
shuo'yi'ge 说一个
shuo'yi'ju 说一句
shuo'yi'shuo 说一说
shuo'yi'xia 说一下
shuo'zhe'ge 说这个
shuo'zhen'de 说真的
si'chuan'sheng 四川省
si'ge'ren 四个人
si'hao'bu 丝毫不
si'hu'shi 似乎是
si'liu'ji 四六级
si'xin'wo 私信我
su'du'kuai 速度快
su'hua'shuo 俗话说
suan'bu'shang 算不上
suan'bu'suan 算不算
suan'xia'lai 算下来
sui'ran'shi 虽然是
sui'ran'shuo 虽然说
sui'ran'you 虽然有
sui'ran'zai 虽然在
suo'de'shui 所得税
suo'wei'de 所谓的
suo'xu'yao 所需要
suo'yi'cai 所以才
suo'yi'jiu 所以就
suo'yi'ni 所以你
suo'yi'shuo 所以说
suo'yi'wo 所以我
suo'yi'yao 所以要
suo'yi'zai 所以在
suo'you'de 所有的
suo'you'quan 所有权
suo'you'ren 所有人
ta'ben'ren 他本人
ta'bu'shi 他不是
ta'jiu'shi 他就是 她就是
ta'jue'de 他觉得
ta'ke'yi 他可以 它可以
ta'ma'de 他妈的
ta'mei'you 他没有
ta'men'de 他们的 它们的 她们的
ta'men'dou 他们都
ta'men'dui 他们对
ta'men'jia 他们家
ta'men'jiu 他们就
ta'men'shi 他们是
ta'men'shuo 他们说
ta'men'you 他们有
ta'ren'wei 他认为
ta'shi'ge 他是个
ta'xian'zai 他现在
ta'ye'shi 他也是
ta'yi'jing 他已经
ta'zhi'dao 他知道
ta'zhi'shi 他只是
ta'zi'ji 他自己 她自己
tai'da'le 太大了
tai'duo'de 太多的
tai'duo'le 太多了
tai'guo'yu 太过于
tai'hao'le 太好了
tai'nan'le 太难了
tai'ping'yang 太平洋
tai'qi'tou 抬起头
tai'shao'le 太少了
tai'shi'ji 台式机
tai'wan'ren 台湾人
tai'yang'neng 太阳能
tai'yang'xi 太阳系
tan'bu'shang 谈不上
tan'ce'qi 探测器
tan'lian'ai 谈恋爱
tang'niao'bing 糖尿病
te'bie'da 特别大
te'bie'de 特别的
te'bie'duo 特别多
te'bie'hao 特别好
te'bie'shi 特别是
te'dian'shi 特点是
te'si'la 特斯拉
ti'chu'lai 提出来
ti'chu'le 提出了
ti'dao'guo 提到过
ti'dao'le 提到了
ti'gao'le 提高了
ti'gong'le 提供了
ti'gong'shang 提供商
ti'hui'dao 体会到
ti'sheng'le 提升了
ti'wai'hua 题外话
ti'wen'zhe 提问者
ti'xian'chu 体现出
ti'xian'le 体现了
ti'xian'zai 体现在
ti'yi'xia 提一下
ti'yu'chang 体育场
ti'yu'guan 体育馆
ti'zhi'nei 体制内
tian'hua'ban 天花板
tian'jin'shi 天津市
tian'ran'qi 天然气
tiao'chu'lai 挑出来
tiao'jian'xia 条件下
ting'bu'dao 听不到
ting'bu'dong 听不懂
ting'che'chang 停车场
ting'da'de 挺大的
ting'dao'le 听到了
ting'duo'de 挺多的
ting'hao'de 挺好的
ting'liu'zai 停留在
ting'qi'lai 听起来
ting'shuo'guo 听说过
ting'xia'lai 停下来
tong'chang'hui 通常会
tong'chang'shi 通常是
tong'guo'le 通过了
tong'ji'xue 统计学
tong'ku'de 痛苦的
tong'ling'ren 同龄人
tong'shi'ye 同时也
tong'shi'you 同时又
tong'shi'zai 同时在
tong'xing'lian 同性恋
tong'xue'men 同学们
tong'xun'lu 通讯录
tong'xun'yuan 通讯员
tong'yang'shi 同样是
tong'yi'de 同意的
tong'yi'ge 同一个
tong'zhi'shu 通知书
tou'ying'ji 投影机
tou'zi'ren 投资人
tou'zi'zhe 投资者
tu'er'qi 土耳其
tu'shu'guan 图书馆
tui'chu'le 推出了
tui'jian'de 推荐的
tui'jian'xin 推荐信
tuo'li'le 脱离了
tuo'ma'si 托马斯
tuo'yuan'ji 椭圆机
wa'ha'ha 娃哈哈
wai'di'ren 外地人
wai'guo'ren 外国人
wai'jiao'bu 外交部
wai'xing'ren 外星人
wan'cheng'hou 完成后
wan'cheng'le 完成了
wan'jia'men 玩家们
wan'mei'de 完美的
wan'mei'yuan 万美元
wan'quan'bu 完全不
wan'quan'shi 完全是
wan'shou'ji 玩手机
wan'you'xi 玩游戏
wan'zheng'xing 完整性
wan'zhi'hou 完之后
wan'zuo'you 万左右
wang'ji'le 忘记了
wang'luo'shang 网络上
wang'wang'hui 往往会
wang'wang'shi 往往是
wang'yi'yun 网易云
wang'yuan'jing 望远镜
wang'zhan'shang 网站上
wei'bo'lu 微波炉
wei'bo'shang 微博上
wei'cheng'nian 未成年
wei'da'de 伟大的
wei'da'jia 为大家
wei'he'xin 为核心
wei'ji'chu 为基础
wei'ji'fen 微积分
wei'lai'de 未来的
wei'le'rang 为了让
wei'mu'di 为目的
wei'rao'zhe 围绕着
wei'shen'me 为什么
wei'sheng'bu 卫生部
wei'sheng'jian 卫生间
wei'sheng'su 维生素
wei'sheng'wu 微生物
wei'shi'ji 威士忌
wei'ta'men 为他们
wei'wo'men 为我们
wei'xian'de 危险的
wei'xin'qun 微信群
wei'yi'de 唯一的
wei'yi'ge 为一个
wei'yi'neng 唯一能
wei'yuan'hui 委员会
wei'zhi'de 位置的
wei'zhi'shang 位置上
wei'zi'ji 为自己
wen'de'shi 问的是
wen'ding'de 稳定的
wen'ding'xing 稳定性
wen'jia'bao 温家宝
wen'jian'jia 文件夹
wen'jian'ming 文件名
wen'rou'de 温柔的
wen'ti'shi 问题是
wen'yi'xia 问一下
wo'ai'ni 我爱你
wo'ba'ma 我爸妈
wo'bang'ni 我帮你
wo'ben'ren 我本人
wo'bu'hui 我不会
wo'bu'neng 我不能
wo'bu'shi 我不是
wo'bu'xiang 我不想
wo'ceng'jing 我曾经
wo'da'gai 我大概
wo'dang'chu 我当初
wo'dang'shi 我当时
wo'de'shou 我的手
wo'de'xin 我的心
wo'dou'hui 我都会
wo'dou'shi 我都是
wo'er'ma 沃尔玛
wo'fa'xian 我发现
wo'fei'chang 我非常
wo'gan'jue 我感觉
wo'ge'ren 我个人
wo'gei'ni 我给你
wo'gu'ji 我估计
wo'hai'shi 我还是
wo'hai'zai 我还在
wo'ji'de 我记得
wo'jian'guo 我见过
wo'jian'yi 我建议
wo'jin'tian 我今天
wo'jing'chang 我经常
wo'jiu'bu 我就不
wo'jiu'hui 我就会
wo'jiu'shi 我就是
wo'jue'de 我觉得
wo'jue'ding 我决定
wo'kan'dao 我看到
wo'kan'guo 我看过
wo'kan'kan 我看看
wo'kan'le 我看了
wo'kan'zhe 我看着
wo'ke'neng 我可能
wo'ke'yi 我可以
wo'lai'shuo 我来说
wo'lao'gong 我老公
wo'lao'po 我老婆
wo'li'jie 我理解
wo'ma'ma 我妈妈
wo'mei'tian 我每天
wo'mei'you 我没有
wo'men'ba 我们把
wo'men'ban 我们班
wo'men'cong 我们从
wo'men'de 我们的
wo'men'dou 我们都
wo'men'dui 我们对
wo'men'hui 我们会
wo'men'jia 我们家
wo'men'jiang 我们将
wo'men'jiu 我们就
wo'men'neng 我们能
wo'men'shi 我们是
wo'men'xian 我们先
wo'men'yao 我们要
wo'men'ye 我们也
wo'men'you 我们有
wo'men'zai 我们在 我们再
wo'peng'you 我朋友
wo'ping'shi 我平时
wo'ren'shi 我认识
wo'ren'wei 我认为
wo'shen'bian 我身边
wo'shi'ge 我是个
wo'shi'zai 我是在
wo'tui'jian 我推荐
wo'xi'huan 我喜欢
wo'xi'wang 我希望
wo'xian'zai 我现在
wo'xiang'shuo 我想说
wo'xiang'wo 我想我
wo'xiang'xin 我相信
wo'xiang'yao 我想要
wo'xin'li 我心里
wo'xu'yao 我需要
wo'yao'shi 我要是
wo'ye'bu 我也不
wo'ye'hui 我也会
wo'ye'mei 我也没
wo'ye'shi 我也是
wo'ye'xiang 我也想
wo'ye'yao 我也要
wo'yi'ge 我一个
wo'yi'jing 我已经
wo'yi'qian 我以前
wo'yi'ran 我依然
wo'yi'wei 我以为
wo'yi'zhi 我一直
wo'zen'me 我怎么
wo'zhe'ge 我这个
wo'zhe'li 我这里
wo'zhi'dao 我知道
wo'zhi'neng 我只能
wo'zhi'qian 我之前
wo'zhi'shi 我只是
wo'zhi'xiang 我只想
wo'zhong'yu 我终于
wo'zi'ji 我自己
wo'zui'jin 我最近
wu'fei'shi 无非是
wu'fen'zhong 五分钟
wu'han'shi 武汉市
wu'ke'lan 乌克兰
wu'li'xue 物理学
wu'lian'wang 物联网
wu'lun'ni 无论你
wu'lun'shi 无论是
wu'ren'ji 无人机
wu'shu'ci 无数次
wu'shu'de 无数的
wu'shu'ge 无数个
wu'suo'wei 无所谓
wu'tai'shang 舞台上
wu'xian'de 无限的
wu'yi'shi 无疑是
wu'yi'yi 无意义
wu'yue'tian 五月天
wu'zhi'de 物质的
xi'an'shi 西安市
xi'ban'ya 西班牙
xi'fa'shui 洗发水
xi'guan'jie 膝关节
xi'guan'le 习惯了
xi'guan'xing 习惯性
xi'hong'shi 西红柿
xi'huan'chi 喜欢吃
xi'huan'de 喜欢的
xi'huan'kan 喜欢看
xi'huan'ni 喜欢你
xi'huan'shang 喜欢上
xi'men'zi 西门子
xi'shou'jian 洗手间
xi'tong'xing 系统性
xi'tong'zhong 系统中
xi'wang'neng 希望能
xi'wang'ni 希望你
xi'yi'fu 洗衣服
xi'yi'ji 洗衣机
xi'yin'le 吸引了
xi'yin'li 吸引力
xi'yin'ren 吸引人
xia'ban'chang 下半场
xia'ban'nian 下半年
xia'ge'yue 下个月
xia'lai'le 下来了
xia'mian'shi 下面是
xia'yi'bu 下一步
xia'yi'ci 下一次
xia'yi'dai 下一代
xia'yi'ge 下一个
xia'yi'shi 下意识
xia'zhou'yi 下周一
xian'bu'shuo 先不说
xian'cheng'de 现成的
xian'dai'hua 现代化
xian'dai'ren 现代人
xian'jie'duan 现阶段
xian'jin'liu 现金流
xian'kan'kan 先看看
xian'ran'shi 显然是
xian'ru'jin 现如今
xian'ru'le 陷入了
xian'shi'chu 显示出
xian'shi'de 显示的
xian'shi'ping 显示屏
xian'shi'qi 显示器
xian'shi'zhong 现实中
xian'shuo'shuo 先说说
xian'yi'ren 嫌疑人
xian'zai'hai 现在还
xian'zai'shi 现在是
xian'zai'wo 现在我
xian'zai'ye 现在也
xian'zai'zai 现在在
xian'zheng'fu 县政府
xian'zhi'le 限制了
xiang'ban'fa 想办法
xiang'bi'jiao 相比较
xiang'bi'yu 相比于
xiang'bu'dao 想不到
xiang'dang'yu 相当于
xiang'dao'le 想到了
xiang'dui'yu 相对于
xiang'fan'de 相反的
xiang'guan'de 相关的
xiang'guan'xing 相关性
xiang'jiao'yu 相较于
xiang'jie'he 相结合
xiang'le'xiang 想了想
xiang'liao'jie 想了解
xiang'mu'zhong 项目中
xiang'mu'zu 项目组
xiang'qi'lai 想起来
xiang'qi'le 想起了
xiang'qing'chu 想清楚
xiang'shou'dao 享受到
xiang'si'de 相似的
xiang'tong'guo 想通过
xiang'xi'de 详细的
xiang'xiang'de 香香的
xiang'xiang'li 想象力
xiang'xiang'zhong 想象中
xiang'xin'ni 相信你
xiang'xin'wo 相信我
xiang'yao'de 想要的
xiang'yi'ge 像一个
xiang'yi'xiang 想一想
xiang'zhi'dao 想知道
xiao'cheng'shi 小城市
xiao'cheng'xu 小程序
xiao'fei'pin 消费品
xiao'fei'zhe 消费者
xiao'gong'si 小公司
xiao'gu'niang 小姑娘
xiao'hai'zi 小孩子
xiao'hong'shu 小红书
xiao'huo'ban 小伙伴
xiao'huo'zi 小伙子
xiao'ji'qiao 小技巧
xiao'jia'huo 小家伙
xiao'jie'jie 小姐姐
xiao'le'xiao 笑了笑
xiao'ling'tong 小灵通
xiao'nan'hai 小男孩
xiao'nv'hai 小女孩
xiao'peng'you 小朋友
xiao'ri'ben 小日本
xiao'shi'hou 小时候
xiao'shi'le 消失了
xiao'shou'e 销售额
xiao'ti'qin 小提琴
xiao'xi'jie 小细节
xiao'xiao'de 小小的
xiao'xue'sheng 小学生
xiao'you'xi 小游戏
xiao'zhe'shuo 笑着说
xie'chu'lai 写出来
xie'dai'ma 写代码
xie'de'shi 写的是
xie'lun'wen 写论文
xie'shen'me 写什么 些什么
xie'ting'feng 谢霆锋
xie'wen'zhang 写文章
xie'xie'le 谢谢了
xie'yi'ge 写一个
xie'zi'lou 写字楼
xin'dong'fang 新东方
xin'gai'nian 新概念
xin'hua'she 新华社
xin'hua'wang 新华网
xin'ji'shu 新技术
xin'jia'po 新加坡
xin'lang'wang 新浪网
xin'li'shang 心理上
xin'li'xue 心理学
xin'mei'ti 新媒体
xin'mu'zhong 心目中
xin'neng'yuan 新能源
xin'pian'zu 芯片组
xin'sheng'er 新生儿
xin'shi'dai 新时代
xin'xi'hua 信息化
xin'xi'lan 新西兰
xin'yi'dai 新一代
xin'yi'de 心仪的
xin'yi'lun 新一轮
xin'yong'ka 信用卡
xin'zang'bing 心脏病
xing'ba'ke 星巴克
xing'bu'xing 行不行
xing'cheng'le 形成了
xing'jia'bi 性价比
xing'qi'liu 星期六
xing'qi'tian 星期天
xing'qi'wu 星期五
xing'qi'yi 星期一
xing'rong'ci 形容词
xing'sheng'huo 性生活
xing'shi'de 形式的
xing'yun'de 幸运的
xiong'di'men 兄弟们
xu'duo'ren 许多人
xu'jing'lei 徐静蕾
xu'ke'zheng 许可证
xu'lie'hao 序列号
xu'ni'ji 虚拟机
xu'yao'dui 需要对
xu'yao'ni 需要你
xu'yao'yong 需要用
xu'yao'you 需要有
xu'yao'zai 需要在
xu'yao'zuo 需要做
xuan'shang'fen 悬赏分
xuan'yi'ge 选一个
xuan'ze'le 选择了
xuan'ze'ti 选择题
xuan'ze'xing 选择性
xue'hui'le 学会了
xue'sheng'dang 学生党
xue'sheng'hui 学生会
xue'sheng'men 学生们
xue'shu'jie 学术界
xue'xi'le 学习了
xue'xi'zhe 学习者
xue'xi'zhong 学习中
xue'xiao'li 学校里
xue'ying'yu 学英语
xun'lian'ying 训练营
ya'li'da 压力大
ya'ma'xun 亚马逊
yan'chang'hui 演唱会
yan'ge'de 严格的
yan'jiu'le 研究了
yan'jiu'sheng 研究生
yan'jiu'suo 研究所
yan'jiu'yuan 研究员 研究院
yan'jiu'zhe 研究者
yan'tao'hui 研讨会
yan'zheng'ma 验证码
yan'zhong'de 严重的
yang'lao'jin 养老金
yao'bu'ran 要不然
yao'bu'shi 要不是
yao'bu'yao 要不要
yao'gen'ju 要根据
yao'gun'yue 摇滚乐
yao'kong'qi 遥控器
yao'me'shi 要么是
yao'ming'bai 要明白
yao'qiu'de 要求的
yao'qiu'shi 要求是
yao'xue'hui 要学会
yao'zen'me 要怎么
yao'zhi'dao 要知道
yao'zhu'yi 要注意
yao'zuo'dao 要做到
yao'zuo'hao 要做好
ye'bao'kuo 也包括
ye'bi'jiao 也比较
ye'bing'bu 也并不
ye'bu'cuo 也不错
ye'bu'da 也不大
ye'bu'duo 也不多
ye'bu'gan 也不敢
ye'bu'hao 也不好
ye'bu'hui 也不会
ye'bu'neng 也不能
ye'bu'shao 也不少
ye'bu'shi 也不是
ye'bu'suan 也不算
ye'bu'tong 也不同
ye'bu'xiang 也不想
ye'bu'xing 也不行
ye'bu'yao 也不要
ye'bu'yong 也不用
ye'cun'zai 也存在
ye'dou'shi 也都是
ye'fei'chang 也非常
ye'hai'shi 也还是
ye'hen'duo 也很多
ye'hen'hao 也很好
ye'hen'nan 也很难
ye'hui'you 也会有
ye'jing'chang 也经常
ye'jiu'shi 也就是
ye'jue'de 也觉得
ye'kai'shi 也开始
ye'ke'neng 也可能
ye'ke'yi 也可以
ye'mei'sha 也没啥
ye'mei'yong 也没用
ye'mei'you 也没有
ye'neng'gou 也能够
ye'shi'ge 也是个
ye'shi'you 也是有
ye'shi'zai 也是在
ye'shuo'le 也说了
ye'suan'shi 也算是
ye'wu'fa 也无法
ye'wu'yuan 业务员
ye'xi'huan 也喜欢
ye'xi'wang 也希望
ye'xu'hui 也许会
ye'xu'shi 也许是
ye'xu'yao 也需要
ye'yi'jing 也已经
ye'yi'yang 也一样
ye'yi'zhi 也一直
ye'yin'wei 也因为
ye'ying'gai 也应该
ye'you'le 也有了
ye'you'ren 也有人
ye'zheng'shi 也正是
ye'zhi'dao 也知道
ye'zhi'neng 也只能
ye'zhi'shi 也只是
ye'zhi'you 也只有
yi'ban'de 一般的 一半的
yi'ban'dou 一般都
yi'ban'ren 一般人
yi'ban'shi 一般是
yi'ban'zai 一般在
yi'bei'zi 一辈子
yi'ben'shu 一本书
yi'bu'bu 一步步
yi'bu'fen 一部分
yi'ci'ci 一次次
yi'ci'lai 以此来
yi'ci'xing 一次性
yi'da'dui 一大堆
yi'da'li 意大利
yi'da'pi 一大批
yi'da'zao 一大早
yi'dao'su 胰岛素
yi'deng'jiang 一等奖
yi'dian'dian 一点点
yi'dian'er 一点儿
yi'ding'hui 一定会
yi'ding'neng 一定能
yi'ding'shi 一定是
yi'ding'yao 一定要
yi'ding'you 一定有
yi'dong'duan 移动端
yi'duan'hua 一段话
yi'dui'yi 一对一
yi'fang'mian 一方面
yi'fen'qian 一分钱
yi'fen'zhong 一分钟
yi'ge'ci 一个词
yi'ge'da 一个大
yi'ge'dian 一个点
yi'ge'ge 一个个
yi'ge'ren 一个人
yi'ge'shi 一个是
yi'ge'yue 一个月
yi'ge'zi 一个字
yi'gong'you 一共有
yi'hou'zai 以后再
yi'hui'er 一会儿
yi'hui'shi 一回事
yi'ji'du 一季度
yi'jia'ren 一家人
yi'jian'shi 一件事
yi'jing'ba 已经把
yi'jing'bei 已经被
yi'jing'hen 已经很
yi'jing'you 已经有
yi'jing'zai 已经在
yi'jiu'shi 依旧是
yi'ju'hua 一句话
yi'kai'shi 一开始
yi'kou'qi 一口气
yi'la'ke 伊拉克
yi'lai'yu 依赖于
yi'liang'ge 一两个
yi'liang'nian 一两年
yi'lu'shang 一路上
yi'mei'yuan 一美元
yi'nian'de 一年的
yi'nian'duo 一年多
yi'nian'hou 一年后
yi'qi'qu 一起去
yi'qian'de 以前的
yi'qian'shi 以前是
yi'qie'dou 一切都
yi'qun'ren 一群人
yi'ran'shi 依然是
yi'se'lie 以色列
yi'shang'lai 一上来
yi'shang'shi 以上是
yi'sheng'de 医生的
yi'shi'dao 意识到
yi'shi'jian 一时间
yi'shou'ge 一首歌
yi'shu'de 艺术的
yi'shu'jia 艺术家
yi'shu'pin 艺术品
yi'shun'jian 一瞬间
yi'si'shi 意思是
yi'ti'hua 一体化
yi'tiao'lu 一条路
yi'wai'de 以外的
yi'wan'shang 一晚上
yi'wei'shi 以为是
yi'wei'zhe 意味着
yi'xi'lie 一系列
yi'xia'ba 一下吧
yi'xia'de 以下的
yi'xia'jiu 一下就
yi'xia'shi 以下是
yi'xia'zi 一下子
yi'xiao'shi 一小时
yi'xie'ren 一些人
yi'xue'yuan 医学院
yi'ye'qing 一夜情
yi'yi'de 意义的
yi'yi'ge 以一个
yi'yi'shang 意义上
yi'yi'zhong 以一种
yi'yu'zheng 抑郁症
yi'yuan'de 医院的
yi'zhang'tu 一张图
yi'zhen'zi 一阵子
yi'zheng'tian 一整天
yi'zhi'dao 一直到
yi'zhi'dou 一直都
yi'zhi'shi 一直是
yi'zhi'shou 一只手
yi'zhi'xing 一致性
yi'zhi'yu 以至于
yi'zhi'zai 一直在
yi'zhong'shi 一种是
yin'ci'zai 因此在
yin'fa'le 引发了
yin'hang'ka 银行卡
yin'hang'ye 银行业
yin'hua'shui 印花税
yin'qi'le 引起了
yin'ru'le 引入了
yin'wei'ni 因为你
yin'wei'shi 因为是
yin'wei'ta 因为他 因为它 因为她
yin'wei'wo 因为我
yin'wei'you 因为有
yin'xiang'zhong 印象中
yin'yue'hui 音乐会
yin'yue'jie 音乐节
yin'yue'ren 音乐人
ying'gai'hui 应该会
ying'gai'shi 应该是
ying'gai'shuo 应该说
ying'gai'ye 应该也
ying'gai'you 应该有
ying'gai'zai 应该在
ying'ge'lan 英格兰
ying'guo'ren 英国人
ying'jie'sheng 应届生
ying'lai'le 迎来了
ying'shi'ju 影视剧
ying'te'er 英特尔
ying'wen'ban 英文版
ying'xiang'dao 影响到
ying'xiang'le 影响了
ying'xiang'li 影响力
ying'xiao'hao 营销号
ying'ye'bu 营业部
ying'ye'ting 营业厅
ying'yong'de 应用的
ying'yong'yu 应用于
ying'zhu'yi 应注意
yong'bu'zhao 用不着
yong'de'shi 用的是
yong'hu'ming 用户名
yong'qi'lai 用起来
yong'shen'me 用什么
yong'shou'ji 用手机
yong'yi'ge 用一个
yong'you'de 拥有的
yong'you'le 拥有了
yong'yuan'shi 永远是
you'bang'zhu 有帮助
you'bi'yao 有必要
you'bu'neng 又不能
you'bu'shao 有不少
you'bu'shi 又不是
you'bu'tong 有不同
you'da'liang 有大量
you'de'ren 有的人
you'de'shi 有的是
you'dian'er 有点儿
you'dian'shi 有点事
you'dian'xiang 有点像
you'dian'xiao 有点小
you'duo'da 有多大
you'duo'me 有多么
you'duo'shao 有多少
you'er'yuan 幼儿园
you'ge'zhong 有各种
you'geng'duo 有更多
you'guan'xi 有关系
you'hen'da 有很大
you'hen'duo 有很多
you'hui'quan 优惠券
you'ji'ge 有几个
you'ji'hui 有机会
you'kai'shi 又开始
you'ke'neng 有可能
you'ke'yi 又可以
you'li'yu 有利于
you'liang'ge 有两个
you'liang'zhong 有两种
you'mei'you 有没有 又没有
you'ming'de 有名的
you'ming'xian 有明显
you'na'xie 有哪些
you'neng'li 有能力
you'peng'you 有朋友
you'qi'shi 尤其是
you'qi'ta 有其他
you'qi'zai 尤其在
you'qian'ren 有钱人
you'qu'de 有趣的
you'que'dian 优缺点
you'ren'he 有任何
you'ren'hui 有人会
you'ren'shuo 有人说
you'ren'wen 有人问
you'ren'zai 有人在
you'ru'he 又如何
you'san'ge 有三个
you'shen'me 有什么
you'shi'hou 有时候
you'shi'hui 有时会
you'shi'jian 有时间
you'tai'duo 有太多
you'tai'ren 犹太人
you'tiao'jian 有条件
you'wen'ti 有问题
you'xi'ji 游戏机
you'xi'li 游戏里
you'xi'zhong 游戏中
you'xian'de 有限的
you'xian'ji 优先级
you'xiao'de 有效的 有效地
you'xiao'qi 有效期
you'xiao'xing 有效性
you'xie'ren 有些人
you'xing'qu 有兴趣
you'xu'duo 有许多
you'yi'ci 有一次 又一次
you'yi'dian 有一点
you'yi'ding 有一定
you'yi'ge 有一个
you'yi'si 有意思
you'yi'tian 有一天
you'yi'wei 有一位
you'yi'xia 有以下
you'yi'xie 有一些
you'yi'yi 有意义
you'yi'zhong 有一种
you'you'shi 又有事
you'yue'gan 优越感
you'zhe'ge 有这个
you'zhe'me 有这么
you'zhe'yang 有这样
you'zhe'zhong 有这种
you'zhi'de 优质的
you'zhu'yu 有助于
you'zhuan'men 有专门
you'zi'ge 有资格
you'zi'ji 有自己
you'zu'gou 有足够
yu'dao'guo 遇到过
yu'dao'le 遇到了
yu'gao'pian 预告片
yu'hang'yuan 宇航员
yu'le'quan 娱乐圈
yu'mao'qiu 羽毛球
yu'qi'ta 与其他
yu'shi'hu 于是乎
yu'shi'jiu 于是就
yu'wo'men 与我们
yu'zi'ji 与自己
yuan'bu'ru 远不如
yuan'cai'liao 原材料
yuan'dai'ma 源代码
yuan'gao'yu 远高于
yuan'lai'shi 原来是
yuan'yin'shi 原因是
yuan'yu'zhou 元宇宙
yuan'ze'shang 原则上
yuan'zi'he 原子核
yuan'zuo'you 元左右
yuan'zuo'zhe 原作者
yue'du'qi 阅读器
yue'lai'yue 越来越
yue'zhong'xun 月中旬
yun'dong'hui 运动会
yun'dong'yuan 运动员
yun'ji'suan 云计算
yun'nan'sheng 云南省
yun'qi'hao 运气好
yun'ying'shang 运营商
zai'bei'jing 在北京
zai'bi'ru 再比如
zai'bu'duan 在不断
zai'bu'tong 在不同
zai'chuang'shang 在床上
zai'da'xue 在大学
zai'dang'di 在当地
zai'dang'shi 在当时
zai'di'shang 在地上
zai'ge'zhong 在各种
zai'gong'si 在公司
zai'guo'nei 在国内
zai'guo'qu 在过去
zai'guo'wai 在国外
zai'hen'duo 在很多
zai'hou'lai 再后来
zai'hou'mian 在后面
zai'jia'li 在家里
zai'jia'shang 再加上
zai'jin'nian 在今年
zai'jin'tian 在今天
zai'jin'xing 在进行 再进行
zai'kan'kan 再看看
zai'lai'kan 再来看
zai'li'mian 在里面
zai'lu'shang 在路上
zai'mei'guo 在美国
zai'mei'you 在没有
zai'mian'dui 在面对
zai'mian'shi 在面试
zai'mou'ge 在某个
zai'mou'xie 在某些
zai'na'ge 在哪个
zai'na'li 在哪里 在那里
zai'ou'zhou 在欧洲
zai'pang'bian 在旁边
zai'qi'ta 在其他
zai'qi'zhong 在其中
zai'quan'qiu 在全球
zai'ri'ben 在日本
zai'ru'zhong 载入中
zai'shang'hai 在上海
zai'shang'mian 在上面
zai'shen'zhen 在深圳
zai'shi'ji 在实际
zai'shi'yong 在使用
zai'ta'de 在他的
zai'ta'men 在他们
zai'wai'mian 在外面
zai'wang'shang 在网上
zai'wei'lai 在未来
zai'wo'guo 在我国
zai'xiang'gang 在香港
zai'xuan'ze 在选择
zai'xue'xiao 在学校
zai'yi'ci 再一次
zai'yi'ge 在一个
zai'yi'qi 在一起
zai'yi'xie 在一些
zai'yi'yuan 在医院
zai'ying'guo 在英国
zai'you'xi 在游戏
zai'zen'me 再怎么
zai'zhe'ge 在这个
zai'zhe'li 在这里
zai'zhe'xie 在这些
zai'zhe'yi 在这一
zai'zhe'zhong 在这种
zai'zheng'ge 在整个
zai'zhong'guo 在中国
zai'zi'ji 在自己
zai'zui'hou 在最后
zao'cheng'le 造成了
zao'jiu'le 造就了
zao'zhi'dao 早知道
ze'ke'yi 则可以
ze'ren'gan 责任感
ze'ren'ren 责任人
ze'ren'zhi 责任制
ze'xu'yao 则需要
zen'me'ban 怎么办
zen'me'hui 怎么会
zen'me'jiu 怎么就
zen'me'kan 怎么看
zen'me'la 怎么啦
zen'me'le 怎么了
zen'me'neng 怎么能
zen'me'qu 怎么去
zen'me'shuo 怎么说
zen'me'xie 怎么写
zen'me'xuan 怎么选
zen'me'yang 怎么样
zen'me'yong 怎么用
zen'me'zuo 怎么做
zeng'jia'le 增加了
zeng'zhang'lv 增长率
zeng'zhi'shui 增值税
zhan'chu'lai 站出来
zhan'dou'ji 战斗机
zhan'dou'li 战斗力
zhan'ju'le 占据了
zhan'kai'le 展开了
zhan'lan'hui 展览会
zhan'qi'lai 站起来
zhan'shi'le 展示了
zhan'xian'chu 展现出
zhan'xian'le 展现了
zhang'bai'zhi 张柏芝
zhang'da'de 长大的
zhang'da'le 长大了
zhang'guo'rong 张国荣
zhang'liang'ying 张靓颖
zhang'wo'le 掌握了
zhang'xue'you 张学友
zhang'yi'mou 张艺谋
zhang'zi'yi 章子怡
zhao'ben'shan 赵本山
zhao'bu'dao 找不到
zhao'dao'le 找到了
zhao'gong'zuo 找工作
zhao'yi'ge 找一个
zhao'yi'xie 找一些
zhe'bei'zi 这辈子
zhe'ben'shu 这本书
zhe'bi'qian 这笔钱
zhe'bu'fen 这部分
zhe'bu'ju 这部剧
zhe'bu'shi 这不是
zhe'cai'shi 这才是
zhe'dao'ti 这道题
zhe'dong'xi 这东西
zhe'dou'shi 这都是
zhe'duan'hua 这段话
zhe'dui'yu 这对于
zhe'fang'mian 这方面
zhe'ge'ci 这个词
zhe'ge'ren 这个人
zhe'ge'shi 这个是 这个事
zhe'ge'yue 这个月
zhe'hai'shi 这还是
zhe'ji'ge 这几个
zhe'ji'nian 这几年
zhe'ji'tian 这几天
zhe'jia'dian 这家店
zhe'jia'huo 这家伙
zhe'jian'shi 这件事
zhe'jiang'sheng 浙江省
zhe'jiu'shi 这就是
zhe'ju'hua 这句话
zhe'ke'neng 这可能
zhe'ke'shi 这可是
zhe'li'jiu 这里就
zhe'li'mian 这里面
zhe'li'shi 这里是
zhe'li'you 这里有
zhe'liang'dian 这两点
zhe'liang'ge 这两个
zhe'liang'nian 这两年
zhe'liang'tian 这两天
zhe'liang'wei 这两位
zhe'liang'zhe 这两者
zhe'liang'zhong 这两种
zhe'me'da 这么大
zhe'me'duo 这么多
zhe'me'gan 这么干
zhe'me'gao 这么搞
zhe'me'ge 这么个
zhe'me'hao 这么好
zhe'me'jiu 这么久
zhe'me'shuo 这么说
zhe'me'zuo 这么做
zhe'men'ke 这门课
zhe'qi'jian 这期间
zhe'qi'zhong 这其中
zhe'san'ge 这三个
zhe'shi'de 这使得
zhe'shi'er 这事儿
zhe'shi'ge 这是个
zhe'shi'hou 这时候
zhe'shi'ta 这是他
zhe'shi'wo 这是我
zhe'shi'zai 这是在
zhe'shou'ge 这首歌
zhe'shuo'ming 这说明
zhe'si'ge 这四个
zhe'tiao'lu 这条路
zhe'wan'yi 这玩意
zhe'wen'ti 这问题
zhe'xie'dou 这些都
zhe'xie'nian 这些年
zhe'xie'ren 这些人
zhe'xie'shi 这些是
zhe'xue'jia 哲学家
zhe'yang'de 这样的
zhe'yang'jiu 这样就
zhe'yang'shuo 这样说
zhe'yang'zi 这样子
zhe'yang'zuo 这样做
zhe'ye'shi 这也是
zhe'yi'bu 这一步
zhe'yi'ci 这一次
zhe'yi'dai 这一代
zhe'yi'dian 这一点
zhe'yi'duan 这一段
zhe'yi'ge 这一个
zhe'yi'kuai 这一块
zhe'yi'lei 这一类
zhe'yi'nian 这一年
zhe'yi'qie 这一切
zhe'yi'tao 这一套
zhe'yi'tian 这一天
zhe'you'xi 这游戏
zhe'zhang'tu 这张图
zhe'zheng'shi 这正是
zhe'zhi'shi 这只是
zhe'zhong'ren 这种人
zhe'zhong'shi 这种事
zhen'de'hen 真的很
zhen'de'shi 真的是
zhen'de'yao 真的要
zhen'de'you 真的有
zhen'dui'xing 针对性
zhen'shi'de 真实的
zhen'shi'xing 真实性
zhen'zheng'de 真正的
zheng'chang'ren 正常人
zheng'chu'yu 正处于
zheng'ge'ren 整个人
zheng'hao'shi 正好是
zheng'jian'hui 证监会
zheng'li'de 整理的
zheng'li'le 整理了
zheng'ming'le 证明了
zheng'neng'liang 正能量
zheng'que'de 正确的
zheng'shi'ban 正式版
zheng'ti'shang 整体上
zheng'yin'wei 正因为
zhi'bo'jian 直播间
zhi'bu'guo 只不过
zhi'chi'de 支持的
zhi'dao'le 知道了
zhi'dao'ma 知道吗
zhi'dao'ni 知道你
zhi'de'shi 指的是
zhi'fu'bao 支付宝
zhi'hu'shang 知乎上
zhi'hui'bu 指挥部
zhi'jie'ba 直接把
zhi'jie'jiu 直接就
zhi'jie'qu 直接去
zhi'jie'shuo 直接说
zhi'jie'yong 直接用
zhi'li'yu 致力于
zhi'min'di 殖民地
zhi'ming'de 致命的
zhi'ming'du 知名度
zhi'neng'kao 只能靠
zhi'neng'shi 只能是
zhi'neng'shuo 只能说
zhi'neng'yong 只能用
zhi'neng'zai 只能在
zhi'pian'ren 制片人
zhi'qian'de 之前的
zhi'qian'zai 之前在
zhi'ri'qi 之日起
zhi'shao'shi 至少是
zhi'shao'you 至少有
zhi'shao'zai 至少在
zhi'sheng'ji 直升机
zhi'sheng'xia 只剩下
zhi'shi'de 知识的
zhi'shi'dian 知识点
zhi'shi'ge 只是个
zhi'shi'xiang 只是想
zhi'shi'zai 只是在
zhi'suo'yi 之所以
zhi'tong'che 直通车
zhi'xing'li 执行力
zhi'xu'yao 只需要
zhi'yao'bu 只要不
zhi'yao'neng 只要能
zhi'yao'ni 只要你
zhi'yao'shi 只要是
zhi'yao'you 只要有
zhi'you'zai 只有在
zhi'yu'shuo 至于说
zhi'yuan'zhe 志愿者
zhi'zao'shang 制造商
zhi'zao'ye 制造业
zhi'zhi'dao 只知道
zhi'zhu'xia 蜘蛛侠
zhi'zuo'de 制作的
zhi'zuo'ren 制作人
zhong'dian'shi 重点是
zhong'guan'cun 中关村
zhong'guo'dui 中国队
zhong'guo'ren 中国人
zhong'ji'xian 重疾险
zhong'jiu'shi 终究是
zhong'ke'yuan 中科院
zhong'qiu'jie 中秋节
zhong'shi'hua 中石化
zhong'shi'ji 中世纪
zhong'wen'ban 中文版
zhong'xiao'xue 中小学
zhong'xue'sheng 中学生
zhong'yao'de 重要的
zhong'yao'xing 重要性
zhong'yi'yao 中医药
zhong'yu'zai 终于在
zhou'en'lai 周恩来
zhou'jie'lun 周杰伦
zhou'wei'de 周围的
zhou'xing'chi 周星驰
zhu'ban'fang 主办方
zhu'ce'biao 注册表
zhu'ce'ma 注册码
zhu'chi'ren 主持人
zhu'da'jia 祝大家
zhu'ge'liang 诸葛亮
zhu'guan'ti 主观题
zhu'jiao'lian 主教练
zhu'ming'de 著名的
zhu'ren'gong 主人公
zhu'san'jiao 珠三角
zhu'ti'qu 主题曲
zhu'yao'kan 主要看
zhu'yao'shi 主要是
zhu'yao'yi 主要以
zhu'yao'you 主要有
zhu'yi'dao 注意到
zhu'yi'li 注意力
zhu'zuo'quan 著作权
zhua'zhu'le 抓住了
zhuan'dao'qian 赚到钱
zhuan'hua'cheng 转化成
zhuan'hua'wei 转化为
zhuan'huan'cheng 转换成
zhuan'huan'wei 转换为
zhuan'ji'yin 转基因
zhuan'mai'dian 专卖店
zhuan'qian'de 赚钱的
zhuan'ye'hua 专业化
zhuan'ye'ke 专业课
zhuan'ye'xing 专业性
zhuan'yi'dao 转移到
zhuan'zhu'yu 专注于
zhuan'zhuan'ye 转专业
zhuang'tai'xia 状态下
zhun'bei'de 准备的
zhun'bei'hao 准备好
zhun'bei'le 准备了
zhun'que'xing 准确性
zhuo'zi'shang 桌子上
zi'ben'jia 资本家
zi'bi'zheng 自闭症
zi'ding'yi 自定义
zi'dong'hua 自动化
zi'fu'chuan 字符串
zi'gong'si 子公司
zi'ji'de 自己的
zi'ji'jia 自己家
zi'ji'qu 自己去
zi'ji'shi 自己是
zi'ji'xie 自己写
zi'ji'ye 自己也
zi'ji'zai 自己在
zi'ji'zuo 自己做
zi'jia'de 自家的
zi'lai'shui 自来水
zi'liao'pian 资料片
zi'mei'ti 自媒体
zi'mu'zu 字幕组
zi'ran'de 自然地
zi'ran'hui 自然会
zi'ran'jie 自然界
zi'ran'ma 自然码
zi'ran'shi 自然是
zi'ren'wei 自认为
zi'shen'de 自身的
zi'xi'kan 仔细看
zi'xing'che 自行车
zi'xun'shi 咨询师
zi'yi'wei 自以为
zi'you'de 自由的
zi'you'du 自由度
zi'zhi'qu 自治区
zong'bu'neng 总不能
zong'gan'jue 总感觉
zong'gong'si 总公司
zong'he'xing 综合性
zong'he'zheng 综合征
zong'hui'you 总会有
zong'jie'chu 总结出
zong'jie'le 总结了
zong'jing'li 总经理
zong'jue'de 总觉得
zong'jue'sai 总决赛
zong'shi'hui 总是会
zong'ti'shang 总体上
zong'you'ren 总有人
zou'chu'lai 走出来
zou'guo'lai 走过来
zu'gou'le 足够了
zu'wei'hui 组委会
zui'chang'jian 最常见
zui'chang'yong 最常用
zui'da'de 最大的
zui'da'hua 最大化
zui'duo'de 最多的
zui'hao'de 最好的
zui'hao'shi 最好是
zui'he'shi 最合适
zui'hou'de 最后的
zui'hou'shi 最后是
zui'hou'zai 最后再
zui'ji'ben 最基本
zui'jian'dan 最简单
zui'jin'de 最近的
zui'jing'dian 最经典
zui'kai'shi 最开始
zui'kuai'de 最快的
zui'qi'ma 最起码
zui'rong'yi 最容易
zui'shi'he 最适合
zui'xi'huan 最喜欢
zui'xiao'de 最小的
zui'zao'de 最早的
zui'zhi'jie 最直接
zui'zhong'de 最终的
zui'zhong'yao 最重要
zui'zhu'ming 最著名
zuo'bi'ji 做笔记
zuo'bu'dao 做不到
zuo'bu'hao 做不好
zuo'bu'liao 做不了
zuo'chu'lai 做出来
zuo'chu'le 做出了
zuo'dao'le 做到了
zuo'de'hao 做得好
zuo'de'shi 做的事 做的是
zuo'hao'le 做好了
zuo'le'ge 做了个
zuo'pin'ji 作品集
zuo'qi'lai 做起来
zuo'qu'jia 作曲家
zuo'shen'me 做什么
zuo'sheng'yi 做生意
zuo'shi'yan 做实验
zuo'shou'shu 做手术
zuo'tan'hui 座谈会
zuo'yi'ge 做一个
zuo'yi'xie 做一些
zuo'you'de 左右的
zuo'you'xi 做游戏
zuo'zhe'ge 做这个
zuo'zhun'bei 做准备
a'a'a'a 啊啊啊啊
a'li'ba'ba 阿里巴巴
ai'yi'ge'ren 爱一个人
an'quan'sheng'chan 安全生产
ao'da'li'ya 澳大利亚
ao'lin'pi'ke 奥林匹克
ba'ba'ma'ma 爸爸妈妈
ba'ji'si'tan 巴基斯坦
ba'zi'ji'de 把自己的
bai'du'bai'ke 百度百科
ban'ge'xiao'shi 半个小时
ban'quan'suo'you 版权所有
bang'zhu'da'jia 帮助大家
bao'hu'tiao'li 保护条例
bao'hu'zi'ji 保护自己
bao'xian'gong'si 保险公司
bei'jing'da'xue 北京大学
bei'jing'shi'jian 北京时间
bei'ren'wei'shi 被认为是
ben'bao'ji'zhe 本报记者
ben'ke'bi'ye 本科毕业
ben'lai'jiu'shi 本来就是
ben'shen'jiu'shi 本身就是
bi'bu'ke'shao 必不可少
bi'jiao'fu'za 比较复杂
bi'jiao'gao'de 比较高的
bi'jiao'jian'dan 比较简单
bi'jiao'ming'xian 比较明显
bi'jiao'rong'yi 比较容易
bi'jiao'shi'he 比较适合
bi'jiao'xi'huan 比较喜欢
bi'li'bi'li 哔哩哔哩
bian'cheng'yi'ge 变成一个
bian'cheng'yu'yan 编程语言
bian'de'geng'jia 变得更加
bian'xing'jin'gang 变形金刚
biao'xian'chu'lai 表现出来
bing'bu'dai'biao 并不代表
bing'bu'xu'yao 并不需要
bing'bu'yi'ding 并不一定
bing'bu'zhi'dao 并不知道
bu'bi'yao'de 不必要的
bu'de'bu'shuo 不得不说
bu'duan'ti'gao 不断提高
bu'fen'nei'rong 部分内容
bu'fu'ze'ren 不负责任
bu'guo'xian'zai 不过现在
bu'guo'zhe'ge 不过这个
bu'hao'yi'si 不好意思
bu'he'li'de 不合理的
bu'hui'chu'xian 不会出现
bu'hui'yin'wei 不会因为
bu'jin'jin'shi 不仅仅是
bu'jin'ru'ci 不仅如此
bu'ke'bi'mian 不可避免
bu'ke'fou'ren 不可否认
bu'ke'si'yi 不可思议
bu'neng'jie'shou 不能接受
bu'qing'zi'lai 不请自来
bu'que'ding'xing 不确定性
bu'shi'hen'hao 不是很好
bu'shi'shen'me 不是什么
bu'shi'suo'you 不是所有
bu'shi'wei'le 不是为了
bu'shi'yi'ge 不是一个
bu'shi'yin'wei 不是因为
bu'tai'ke'neng 不太可能
bu'tai'yi'yang 不太一样
bu'tong'cheng'du 不同程度
bu'tong'de'ren 不同的人
bu'tong'de'shi 不同的是
bu'yao'jue'de 不要觉得
bu'yao'yin'wei 不要因为
bu'yi'ding'neng 不一定能
bu'yong'dan'xin 不用担心
bu'yong'duo'shuo 不用多说
bu'yong'shuo'le 不用说了
bu'zen'me'yang 不怎么样
bu'zhi'bu'jue 不知不觉
bu'zhi'dao'shi 不知道是
cai'shi'zhen'zheng 才是真正
cai'you'ke'neng 才有可能
can'kao'jia'zhi 参考价值
can'kao'wen'xian 参考文献
can'kao'zi'liao 参考资料
cao'zuo'xi'tong 操作系统
ceng'chu'bu'qiong 层出不穷
cha'bu'duo'le 差不多了
chan'pin'jing'li 产品经理
chan'pin'she'ji 产品设计
chan'pin'zhi'liang 产品质量
chan'ye'fa'zhan 产业发展
chang'qi'yi'lai 长期以来
chang'shi'jian'de 长时间的
chang'shi'yi'xia 尝试一下
chao'ji'ying'xiong 超级英雄
cheng'shi'jian'she 城市建设
cheng'wei'yi'ge 成为一个
cheng'wei'yi'ming 成为一名
cheng'wei'yi'zhong 成为一种
cheng'wei'zhong'guo 成为中国
chi'xu'geng'xin 持续更新
chong'fen'fa'hui 充分发挥
chong'fen'li'yong 充分利用
chong'xin'qi'dong 重新启动
chu'ci'zhi'wai 除此之外
chu'le'wen'ti 出了问题
chu'xian'wen'ti 出现问题
chuan'shuo'zhong'de 传说中的
chuan'tong'wen'hua 传统文化
chuang'ye'gong'si 创业公司
cong'gen'ben'shang 从根本上
cong'lai'dou'shi 从来都是
cong'lai'mei'you 从来没有
cong'tou'dao'wei 从头到尾
cong'xiao'dao'da 从小到大
cong'ye'ren'yuan 从业人员
cong'yi'kai'shi 从一开始
cun'chu'kong'jian 存储空间
da'bu'fen'de 大部分的
da'bu'fen'shi 大部分是
da'da'xiao'xiao 大大小小
da'duo'shu'de 大多数的
da'duo'shu'ren 大多数人
da'ge'bi'fang 打个比方
da'gui'mo'de 大规模的
da'jia'dou'zai 大家都在
da'jia'fen'xiang 大家分享
da'jia'ke'yi 大家可以
da'jia'yi'qi 大家一起
da'li'fa'zhan 大力发展
da'li'zhi'chi 大力支持
da'ming'ding'ding 大名鼎鼎
da'xue'bi'ye 大学毕业
dan'shi'mei'you 但是没有
dan'shi'shi'shang 但事实上
dan'shi'ta'men 但是他们
dan'shi'xian'zai 但是现在
dan'shi'zhe'ge 但是这个
dan'wo'jue'de 但我觉得
dang'ran'bu'shi 当然不是
dang'ran'ke'yi 当然可以
dang'ran'ye'you 当然也有
dang'wei'shu'ji 党委书记
dang'yuan'gan'bu 党员干部
dao'chu'dou'shi 到处都是
dao'na'li'qu 到哪里去
de'ji'chu'shang 的基础上
deng'deng'deng'deng 等等等等
deng'yi'xi'lie 等一系列
di'fang'zheng'fu 地方政府
di'li'wei'zhi 地理位置
di'yi'bu'fen 第一部分
di'yi'fan'ying 第一反应
di'yi'jie'duan 第一阶段
di'yi'shi'jian 第一时间
dian'dong'ya'shua 电动牙刷
dian'hua'hao'ma 电话号码
dian'ji'cha'kan 点击查看
dian'ji'zhe'li 点击这里
dian'shang'ping'tai 电商平台
dian'shi'jie'mu 电视节目
dian'zi'chan'pin 电子产品
dian'zi'shang'wu 电子商务
dian'zi'you'jian 电子邮件
ding'ding'ding'ding 顶顶顶顶
dong'bu'dong'jiu 动不动就
dou'ban'ping'fen 豆瓣评分
dou'bu'yi'yang 都不一样
dou'bu'zhi'dao 都不知道
dou'cha'bu'duo 都差不多
dou'shi'ke'yi 都是可以
dou'shi'wei'le 都是为了
dou'shi'yi'ge 都是一个
dou'shi'zhe'yang 都是这样
dou'you'ke'neng 都有可能
dou'you'zi'ji 都有自己
du'li'you'xi 独立游戏
du'yi'wu'er 独一无二
duan'shi'jian'nei 短时间内
dui'bi'yi'xia 对比一下
dui'wai'kai'fang 对外开放
dui'wo'lai'shuo 对我来说
dui'yu'yi'ge 对于一个
dui'zi'ji'de 对自己的
duo'chang'shi'jian 多长时间
duo'duo'shao'shao 多多少少
er'ji'shi'chang 二级市场
er'qie'hai'shi 而且还是
er'qie'zhe'ge 而且这个
er'shi'yin'wei 而是因为
er'yang'hua'tan 二氧化碳
fa'biao'ping'lun 发表评论
fa'biao'yan'lun 发表言论
fa'da'guo'jia 发达国家
fa'lv'fa'gui 法律法规
fa'lv'gui'ding 法律规定
fa'lv'ze'ren 法律责任
fa'sheng'bian'hua 发生变化
fa'xian'zi'ji 发现自己
fa'zhan'fang'xiang 发展方向
fa'zhan'qu'shi 发展趋势
fa'zhan'zhan'lue 发展战略
fang'di'chan'ye 房地产业
fang'wo'chu'qu 放我出去
fang'zai'yi'qi 放在一起
fei'chang'bu'cuo 非常不错
fei'chang'da'de 非常大的
fei'chang'duo'de 非常多的
fei'chang'fang'bian 非常方便
fei'chang'fei'chang 非常非常
fei'chang'gan'xie 非常感谢
fei'chang'hao'de 非常好的
fei'chang'rong'yi 非常容易
fei'chang'shi'he 非常适合
fei'chang'xi'huan 非常喜欢
fei'chang'zhong'yao 非常重要
fen'xi'yi'xia 分析一下
fen'xiang'yi'xia 分享一下
feng'xian'tou'zi 风险投资
fu'mian'qing'xu 负面情绪
fu'mian'ying'xiang 负面影响
fu'wu'dui'xiang 服务对象
fu'wu'zhong'xin 服务中心
gai'ge'kai'fang 改革开放
gai'zen'me'ban 该怎么办
gan'jue'zi'ji 感觉自己
gan'shou'dao'le 感受到了
gan'shou'yi'xia 感受一下
gan'xie'da'jia 感谢大家
gan'xing'qu'de 感兴趣的
gao'deng'jiao'yu 高等教育
gao'du'zhong'shi 高度重视
gao'su'da'jia 告诉大家
gao'su'gong'lu 高速公路
gao'su'ji'zhe 告诉记者
gao'su'wo'men 告诉我们
gao'su'zi'ji 告诉自己
gao'xing'jia'bi 高性价比
gao'zhi'liang'de 高质量的
ge'hang'ge'ye 各行各业
ge'ji'zheng'fu 各级政府
ge'ren'gan'jue 个人感觉
ge'ren'guan'dian 个人观点
ge'ren'jue'de 个人觉得
ge'ren'kong'jian 个人空间
ge'ren'neng'li 个人能力
ge'ren'ren'wei 个人认为
ge'ren'yi'jian 个人意见
ge'ren'zi'liao 个人资料
ge'xiang'gong'zuo 各项工作
ge'zhong'ge'yang 各种各样
gei'ni'dai'lai 给你带来
gei'ren'yi'zhong 给人一种
gen'ben'bu'hui 根本不会
gen'ben'bu'shi 根本不是
gen'ben'jiu'bu 根本就不
gen'ben'mei'you 根本没有
gen'ben'wu'fa 根本无法
gen'ben'yuan'yin 根本原因
geng'bu'yong'shuo 更不用说
geng'duo'de'ren 更多的人
geng'duo'de'shi 更多的是
geng'duo'xin'xi 更多信息
geng'jin'yi'bu 更进一步
geng'xin'yi'xia 更新一下
gong'an'ji'guan 公安机关
gong'chan'zhu'yi 共产主义
gong'cheng'jian'she 工程建设
gong'gong'fu'wu 公共服务
gong'shang'yin'hang 工商银行
gong'zuo'hui'yi 工作会议
gong'zuo'jing'li 工作经历
gong'zuo'jing'yan 工作经验
gong'zuo'nei'rong 工作内容
gong'zuo'ren'yuan 工作人员
gong'zuo'shi'jian 工作时间
gou'jian'he'xie 构建和谐
gu'dian'yin'yue 古典音乐
gu'ding'zi'chan 固定资产
gu'dong'da'hui 股东大会
gu'ming'si'yi 顾名思义
gu'zhi'qi'huo 股指期货
guan'che'luo'shi 贯彻落实
guan'fang'wang'zhan 官方网站
guan'jian'shi'ke 关键时刻
guan'jian'zai'yu 关键在于
guan'li'ban'fa 管理办法
guan'li'bu'men 管理部门
guan'li'gong'zuo 管理工作
guan'li'ren'yuan 管理人员
guan'li'xi'tong 管理系统
guan'li'zhi'du 管理制度
guan'zhu'yi'xia 关注一下
guang'gao'tou'fang 广告投放
gui'gen'jie'di 归根结底
guo'cheng'zhong'de 过程中的
guo'ji'mao'yi 国际贸易
guo'ji'she'hui 国际社会
guo'ji'shi'chang 国际市场
guo'jia'an'quan 国家安全
guo'min'jing'ji 国民经济
guo'nei'shi'chang 国内市场
guo'you'qi'ye 国有企业
guo'you'zi'chan 国有资产
ha'ha'ha'ha 哈哈哈哈
ha'li'bo'te 哈利波特
hai'bu'zhi'dao 还不知道
hai'shi'bi'jiao 还是比较
hai'shi'ke'yi 还是可以
hai'shi'mei'you 还是没有
hai'shi'yi'ge 还是一个
hai'shi'yin'wei 还是因为
hai'shi'you'dian 还是有点
hai'you'hen'duo 还有很多
hai'you'mei'you 还有没有
hai'you'qi'ta 还有其他
hai'you'shen'me 还有什么
hai'you'yi'ge 还有一个
hai'you'yi'xie 还有一些
hang'kong'gong'si 航空公司
hang'tian'fei'ji 航天飞机
hang'ye'xie'hui 行业协会
hao'bu'rong'yi 好不容易
hao'hao'xue'xi 好好学习
hao'wu'yi'wen 毫无疑问
hao'wu'yi'yi 毫无意义
he'fa'quan'yi 合法权益
he'wo'yi'yang 和我一样
he'xie'she'hui 和谐社会
he'zuo'huo'ban 合作伙伴
hei'long'jiang'sheng 黑龙江省
hen'chang'shi'jian 很长时间
hen'duo'di'fang 很多地方
hen'duo'dong'xi 很多东西
hen'duo'hen'duo 很多很多
hen'duo'peng'you 很多朋友
hen'duo'ren'dou 很多人都
hen'duo'shi'hou 很多时候
hen'duo'shi'qing 很多事情
hen'duo'wen'ti 很多问题
hen'ke'neng'hui 很可能会
hen'ke'neng'shi 很可能是
hen'you'bang'zhu 很有帮助
hen'you'bi'yao 很有必要
hen'you'ke'neng 很有可能
hen'you'yi'si 很有意思
hong'guan'tiao'kong 宏观调控
hou'lai'fa'xian 后来发现
hua'li'hu'shao 花里胡哨
hua'shuo'hui'lai 话说回来
huan'jing'bao'hu 环境保护
huan'ju'hua'shuo 换句话说
huan'ying'da'jia 欢迎大家
hui'da'wen'ti 回答问题
hui'da'yi'xia 回答一下
hui'fu'ri'qi 回复日期
hui'gao'su'ni 会告诉你
hui'you'yi'xie 会有一些
huo'bi'ji'jin 货币基金
huo'bi'zheng'ce 货币政策
huo'duo'huo'shao 或多或少
huo'zhe'qi'ta 或者其他
ji'ben'dou'shi 基本都是
ji'ben'jiu'shi 基本就是
ji'ben'ke'yi 基本可以
ji'ben'shang'shi 基本上是
ji'bian'ru'ci 即便如此
ji'chu'she'shi 基础设施
ji'chu'zhi'shi 基础知识
ji'ge'wen'ti 几个问题
ji'ge'xiao'shi 几个小时
ji'hu'dou'shi 几乎都是
ji'hu'mei'you 几乎没有
ji'hu'suo'you 几乎所有
ji'hua'sheng'yu 计划生育
ji'ji'can'yu 积极参与
ji'jin'gong'si 基金公司
ji'jin'jing'li 基金经理
ji'lu'xia'lai 记录下来
ji'qi'xue'xi 机器学习
ji'shu'chuang'xin 技术创新
ji'shu'fen'xi 技术分析
ji'shu'ren'yuan 技术人员
ji'shu'zhi'chi 技术支持
ji'tuan'gong'si 集团公司
ji'zhe'cai'fang 记者采访
jia'ge'shang'zhang 价格上涨
jian'chi'xia'qu 坚持下去
jian'dan'lai'shuo 简单来说
jian'du'guan'li 监督管理
jian'er'yan'zhi 简而言之
jian'kang'fa'zhan 健康发展
jian'li'jian'quan 建立健全
jian'li'yi'ge 建立一个
jian'she'xiang'mu 建设项目
jian'yi'da'jia 建议大家
jian'zhi'jiu'shi 简直就是
jian'zhu'mian'ji 建筑面积
jiao'du'lai'kan 角度来看
jiao'du'lai'shuo 角度来说
jiao'hu'she'ji 交互设计
jiao'liu'ping'tai 交流平台
jiao'tong'shi'gu 交通事故
jiao'yi'xi'tong 交易系统
jie'he'qi'lai 结合起来
jie'jue'ban'fa 解决办法
jie'jue'fang'an 解决方案
jie'jue'fang'fa 解决方法
jie'jue'wen'ti 解决问题
jie'ran'bu'tong 截然不同
jie'shao'yi'xia 介绍一下
jie'shi'yi'xia 解释一下
jie'shou'cai'fang 接受采访
jin'ci'er'yi 仅此而已
jin'gong'can'kao 仅供参考
jin'nian'yi'lai 今年以来
jin'rong'hang'ye 金融行业
jin'rong'ji'gou 金融机构
jin'rong'shi'chang 金融市场
jin'rong'wei'ji 金融危机
jin'shang'tian'hua 锦上添花
jin'tian'wo'men 今天我们
jin'xing'fen'xi 进行分析
jin'yi'bu'de 进一步的
jing'ji'fa'zhan 经济发展
jing'ji'jian'she 经济建设
jing'ji'she'hui 经济社会
jing'ji'wei'ji 经济危机
jing'ji'xiao'yi 经济效益
jing'ji'xue'jia 经济学家
jing'ji'zeng'zhang 经济增长
jing'yan'feng'fu 经验丰富
jing'ying'guan'li 经营管理
jing'zheng'dui'shou 竞争对手
jiu'bian'cheng'le 就变成了
jiu'er'jiu'zhi 久而久之
jiu'hen'rong'yi 就很容易
jiu'hui'chu'xian 就会出现
jiu'jie'shu'le 就结束了
jiu'ke'yi'le 就可以了
jiu'ming'bai'le 就明白了
jiu'shi'mei'you 就是没有
jiu'shi'na'ge 就是那个
jiu'shi'wei'le 就是为了
jiu'shi'yi'ge 就是一个
jiu'shi'yin'wei 就是因为
jiu'shi'zhe'ge 就是这个
jiu'shi'zhe'me 就是这么
jiu'shi'zhe'yang 就是这样
jiu'wan'shi'le 就完事了
jiu'xiang'dang'yu 就相当于
jiu'xiang'yi'ge 就像一个
jiu'yi'wei'zhe 就意味着
jiu'zhi'dao'le 就知道了
jiu'zu'gou'le 就足够了
ju'bao'dian'hua 举报电话
ju'fu'ju'zhang 局副局长
ju'ge'li'zi 举个例子
ju'ti'qing'kuang 具体情况
ju'wo'suo'zhi 据我所知
ju'you'yi'ding 具有一定
jue'da'bu'fen 绝大部分
jue'da'duo'shu 绝大多数
jue'de'zi'ji 觉得自己
jue'dui'bu'hui 绝对不会
jue'dui'bu'shi 绝对不是
ka'ba'si'ji 卡巴斯基
kai'fa'ren'yuan 开发人员
kai'shi'xue'xi 开始学习
kan'bu'chu'lai 看不出来
kan'dao'yi'ge 看到一个
kan'dao'zhe'ge 看到这个
kan'dao'zhe'li 看到这里
kan'le'yi'xia 看了一下
kao'yan'ying'yu 考研英语
kao'yan'zheng'zhi 考研政治
ke'bu'ke'yi 可不可以
ke'hu'jing'li 客户经理
ke'hu'ti'gong 客户提供
ke'ji'chuang'xin 科技创新
ke'neng'chu'xian 可能出现
ke'neng'cun'zai 可能存在
ke'neng'dao'zhi 可能导致
ke'neng'jiu'shi 可能就是
ke'neng'yin'wei 可能因为
ke'xi'de'shi 可惜的是
ke'xiang'er'zhi 可想而知
ke'xue'fa'zhan 科学发展
ke'xue'ji'shu 科学技术
ke'yi'bang'zhu 可以帮助
ke'yi'can'kao 可以参考
ke'yi'chang'shi 可以尝试
ke'yi'da'dao 可以达到
ke'yi'de'dao 可以得到
ke'yi'fa'xian 可以发现
ke'yi'fen'wei 可以分为
ke'yi'gen'ju 可以根据
ke'yi'huo'de 可以获得
ke'yi'jie'shou 可以接受
ke'yi'jin'xing 可以进行
ke'yi'kan'chu 可以看出
ke'yi'kan'dao 可以看到
ke'yi'kan'kan 可以看看
ke'yi'kao'lv 可以考虑
ke'yi'li'jie 可以理解
ke'yi'li'yong 可以利用
ke'yi'man'zu 可以满足
ke'yi'shi'shi 可以试试
ke'yi'shi'xian 可以实现
ke'yi'shi'yong 可以使用
ke'yi'shuo'shi 可以说是
ke'yi'sui'shi 可以随时
ke'yi'tong'guo 可以通过
ke'yi'xiang'xiang 可以想象
ke'yi'xuan'ze 可以选择
ke'yi'yong'lai 可以用来
ke'yi'zhao'dao 可以找到
ke'yi'zhi'jie 可以直接
ke'yi'zuo'dao 可以做到
ke'yi'zuo'wei 可以作为
ken'ding'bu'shi 肯定不是
kong'qi'zha'guo 空气炸锅
kong'zhi'xi'tong 控制系统
kua'guo'gong'si 跨国公司
kua'jing'dian'shang 跨境电商
kuai'su'fa'zhan 快速发展
kuai'su'zeng'zhang 快速增长
lang'fei'shi'jian 浪费时间
lao'dong'bao'zhang 劳动保障
lao'dong'he'tong 劳动合同
lao'lao'shi'shi 老老实实
li'cai'chan'pin 理财产品
li'liang'xun'lian 力量训练
li'suo'dang'ran 理所当然
lian'xi'dian'hua 联系电话
lian'xi'fang'shi 联系方式
liang'ge'fang'mian 两个方面
liang'ge'xiao'shi 两个小时
liang'zi'li'xue 量子力学
liao'jie'yi'xia 了解一下
ling'dao'ban'zi 领导班子
ling'dao'gan'bu 领导干部
ling'dao'xiao'zu 领导小组
ling'wai'jiu'shi 另外就是
ling'wai'yi'ge 另外一个
ling'yi'fang'mian 另一方面
ling'yi'ge'shi 另一个是
liu'lang'di'qiu 流浪地球
liu'xing'yin'yue 流行音乐
long'tou'qi'ye 龙头企业
luan'qi'ba'zao 乱七八糟
ma'lai'xi'ya 马来西亚
mei'ge'ren'dou 每个人都
mei'guo'zheng'fu 美国政府
mei'ti'bao'dao 媒体报道
mei'tian'wan'shang 每天晚上
mei'yi'ge'ren 每一个人
mei'you'ban'fa 没有办法
mei'you'bi'yao 没有必要
mei'you'guan'xi 没有关系
mei'you'na'me 没有那么
mei'you'qi'ta 没有其他
mei'you'ren'he 没有任何
mei'you'ren'hui 没有人会
mei'you'shen'me 没有什么
mei'you'shi'jian 没有时间
mei'you'tai'duo 没有太多
mei'you'wen'ti 没有问题
mei'you'xiang'dao 没有想到
mei'you'yi'ge 没有一个
mei'you'yi'yi 没有意义
mei'you'zhao'dao 没有找到
mei'you'zhi'yi 没有之一
mei'you'zu'gou 没有足够
men'hu'wang'zhan 门户网站
mian'yi'xi'tong 免疫系统
min'ying'qi'ye 民营企业
mo'ming'qi'miao 莫名其妙
mo'shou'shi'jie 魔兽世界
mo'tuo'luo'la 摩托罗拉
mu'di'jiu'shi 目的就是
mu'qian'guo'nei 目前国内
mu'qian'shi'chang 目前市场
mu'qian'wei'zhi 目前为止
mu'qian'yi'jing 目前已经
na'duan'shi'jian 那段时间
na'ge'nian'dai 那个年代
na'ge'shi'dai 那个时代
na'ge'shi'hou 那个时候
na'me'duo'ren 那么多人
na'me'jian'dan 那么简单
na'me'wo'men 那么我们
na'shi'yin'wei 那是因为
na'wei'shen'me 那为什么
na'zhong'gan'jue 那种感觉
nan'dao'bu'shi 难道不是
ni'bu'zhi'dao 你不知道
ni'de'wen'ti 你的问题
ni'hai'ke'yi 你还可以
ni'hui'fa'xian 你会发现
ni'jiu'ke'yi 你就可以
ni'jiu'zhi'dao 你就知道
ni'ke'yi'zai 你可以在
ni'shi'bu'shi 你是不是
ni'wei'shen'me 你为什么
ni'xiang'yao'de 你想要的
ni'yao'zhi'dao 你要知道
ni'ye'ke'yi 你也可以
ni'zhi'xu'yao 你只需要
pai'ming'di'yi 排名第一
pei'xun'ji'gou 培训机构
ping'fang'gong'li 平方公里
qi'shi'bu'shi 其实不是
qi'shi'dou'shi 其实都是
qi'shi'jiu'shi 其实就是
qi'shi'wo'men 其实我们
qi'shi'ye'shi 其实也是
qi'shi'yi'jing 其实已经
qi'ta'di'fang 其他地方
qi'ta'fang'mian 其他方面
qi'ta'guo'jia 其他国家
qi'ye'wen'hua 企业文化
qi'zhong'yi'ge 其中一个
qia'dao'hao'chu 恰到好处
qian'duan'shi'jian 前段时间
qian'suo'wei'you 前所未有
qian'wan'bu'yao 千万不要
qiang'lie'jian'yi 强烈建议
qiang'lie'tui'jian 强烈推荐
qiang'lie'yao'qiu 强烈要求
qin'shen'jing'li 亲身经历
qing'hua'da'xue 清华大学
qu'dong'cheng'xu 驱动程序
qu'nian'tong'qi 去年同期
quan'bu'dou'shi 全部都是
quan'guo'ge'di 全国各地
quan'guo'ren'min 全国人民
quan'shi'jie'de 全世界的
ran'hou'jiu'shi 然后就是
ran'hou'wo'jiu 然后我就
rang'ren'jue'de 让人觉得
rang'wo'jue'de 让我觉得
ren'da'dai'biao 人大代表
ren'dou'zhi'dao 人都知道
ren'gong'zhi'neng 人工智能
ren'he'yi'ge 任何一个
ren'ji'guan'xi 人际关系
ren'lei'she'hui 人类社会
ren'li'zi'yuan 人力资源
ren'min'fa'yuan 人民法院
ren'min'qun'zhong 人民群众
ren'min'zheng'fu 人民政府
ren'ren'zhen'zhen 认认真真
ren'wei'zi'ji 认为自己
ri'chang'sheng'huo 日常生活
rou'yan'ke'jian 肉眼可见
ru'guo'bu'shi 如果不是
ru'guo'da'jia 如果大家
ru'guo'mei'you 如果没有
ru'guo'ni'shi 如果你是
ru'guo'ni'xiang 如果你想
ru'guo'xiang'yao 如果想要
ru'guo'xu'yao 如果需要
ru'guo'you'ren 如果有人
ru'guo'zhe'ge 如果这个
ru'guo'zhen'de 如果真的
ru'guo'zhi'shi 如果只是
ru'he'kan'dai 如何看待
ru'he'ping'jia 如何评价
ru'he'xuan'ze 如何选择
ruan'jian'ce'shi 软件测试
sai'bo'peng'ke 赛博朋克
san'fen'zhi'yi 三分之一
sha'du'ruan'jian 杀毒软件
shang'mian'ti'dao 上面提到
shang'shi'gong'si 上市公司
shang'ye'mo'shi 商业模式
shang'ye'yin'hang 商业银行
shao'shu'min'zu 少数民族
she'hui'bao'zhang 社会保障
she'hui'fa'zhan 社会发展
she'hui'ge'jie 社会各界
she'hui'zhu'yi 社会主义
she'jiao'mei'ti 社交媒体
shen'du'xue'xi 深度学习
shen'jing'wang'luo 神经网络
shen'me'di'fang 什么地方
shen'me'dong'xi 什么东西
shen'me'gai'nian 什么概念
shen'me'guan'xi 什么关系
shen'me'qing'kuang 什么情况
shen'me'shi'hou 什么时候
shen'me'shi'qing 什么事情
shen'me'wen'ti 什么问题
shen'me'yang'de 什么样的
shen'me'yang'zi 什么样子
shen'me'yi'si 什么意思
shen'me'yuan'yin 什么原因
shen'ru'liao'jie 深入了解
shen'ti'jian'kang 身体健康
shen'ti'su'zhi 身体素质
shen'zhi'hai'you 甚至还有
shen'zhi'ke'yi 甚至可以
sheng'chan'ji'di 生产基地
sheng'chan'jing'ying 生产经营
sheng'chan'neng'li 生产能力
sheng'chan'qi'ye 生产企业
sheng'huo'fang'shi 生活方式
sheng'huo'zhong'de 生活中的
sheng'ri'kuai'le 生日快乐
sheng'tai'huan'jing 生态环境
shi'ban'gong'bei 事半功倍
shi'bu'ke'neng 是不可能
shi'bu'tong'de 是不同的
shi'chang'fen'e 市场份额
shi'chang'jia'ge 市场价格
shi'chang'jing'ji 市场经济
shi'chang'jing'zheng 市场竞争
shi'chang'xu'qiu 市场需求
shi'chang'ying'xiao 市场营销
shi'fan'da'xue 师范大学
shi'he'zi'ji 适合自己
shi'ji'qing'kuang 实际情况
shi'ji'shang'shi 实际上是
shi'jian'chang'le 时间长了
shi'jie'di'yi 世界第一
shi'jie'ge'di 世界各地
shi'jie'ge'guo 世界各国
shi'jie'shang'zui 世界上最
shi'pin'an'quan 食品安全
shi'shen'me'ne 是什么呢
shi'shi'qiu'shi 实事求是
shi'shi'zai'zai 实实在在
shi'shi'zheng'ming 事实证明
shi'wei'shu'ji 市委书记
shi'ye'dan'wei 事业单位
shi'yi'yang'de 是一样的
shi'yong'chang'jing 使用场景
shi'yong'ti'yan 使用体验
shi'yong'zuo'pin 使用作品
shi'zai'bu'xing 实在不行
shi'zhe'yang'de 是这样的
shi'zui'hao'de 是最好的
shou'hou'fu'wu 售后服务
shu'ju'fen'xi 数据分析
shu'ju'jie'gou 数据结构
shu'ju'xian'shi 数据显示
shu'ma'xiang'ji 数码相机
shu'yu'zi'ji 属于自己
shu'zi'dian'shi 数字电视
shuo'dao'zhe'li 说到这里
shuo'zi'ji'shi 说自己是
si'ji'ying'bei 死记硬背
si'wei'dao'tu 思维导图
si'wei'fang'shi 思维方式
sou'hu'bo'ke 搜狐博客
sou'suo'yin'qing 搜索引擎
sui'ran'bu'shi 虽然不是
sui'ran'mei'you 虽然没有
sui'shi'sui'di 随时随地
suo'dai'lai'de 所带来的
suo'xu'yao'de 所需要的
suo'yi'wo'men 所以我们
suo'yi'xian'zai 所以现在
suo'you'ren'de 所有人的
suo'you'ren'dou 所有人都
ta'men'zi'ji 他们自己
ta'shi'yi'ge 他是一个
ta'ta'shi'shi 踏踏实实
tang'zai'chuang'shang 躺在床上
te'bie'shi'zai 特别是在
te'bie'xi'huan 特别喜欢
ti'gao'zi'ji 提高自己
ti'gong'yi'ge 提供一个
ti'sheng'zi'ji 提升自己
ti'yan'yi'xia 体验一下
ti'zhi'gai'ge 体制改革
tong'bi'zeng'zhang 同比增长
tong'huo'peng'zhang 通货膨胀
tu'pian'lai'yuan 图片来源
tui'jian'yi'ge 推荐一个
tuo'ying'er'chu 脱颖而出
wan'quan'bu'tong 完全不同
wan'quan'jiu'shi 完全就是
wan'quan'ke'yi 完全可以
wan'quan'mei'you 完全没有
wan'wan'quan'quan 完完全全
wang'luo'chuan'bo 网络传播
wang'luo'ying'xiao 网络营销
wang'luo'you'xi 网络游戏
wei'fa'xing'wei 违法行为
wei'ji'bai'ke 维基百科
wei'le'bao'zheng 为了保证
wei'le'bi'mian 为了避免
wei'le'fang'bian 为了方便
wei'le'fang'zhi 为了防止
wei'le'zi'ji 为了自己
wei'shen'me'bu 为什么不
wei'shen'me'hui 为什么会
wei'shen'me'ne 为什么呢
wei'shen'me'shi 为什么是
wei'shen'me'shuo 为什么说
wei'shen'me'yao 为什么要
wei'shu'bu'duo 为数不多
wen'ming'yong'yu 文明用语
wen'ti'bu'da 问题不大
wen'ti'zai'yu 问题在于
wen'xin'ti'shi 温馨提示
wen'xue'zuo'pin 文学作品
wo'bing'mei'you 我并没有
wo'bu'xi'huan 我不喜欢
wo'bu'zhi'dao 我不知道
wo'de'kan'fa 我的看法
wo'di'yi'ci 我第一次
wo'hen'xi'huan 我很喜欢
wo'jian'yi'ni 我建议你
wo'men'bi'xu 我们必须
wo'men'dou'shi 我们都是
wo'men'fa'xian 我们发现
wo'men'gong'si 我们公司
wo'men'guo'jia 我们国家
wo'men'hai'shi 我们还是
wo'men'ke'yi 我们可以
wo'men'xue'xiao 我们学校
wo'men'ying'gai 我们应该
wo'men'zhe'xie 我们这些
wo'men'zhi'dao 我们知道
wo'men'zi'ji 我们自己
wo'shi'yi'ge 我是一个
wo'xiao'shi'hou 我小时候
wo'yi'ge'ren 我一个人
wo'yi'kai'shi 我一开始
wo'zai'zhe'li 我在这里
wo'zhi'dao'ni 我知道你
wu'fa'shi'yong 无法使用
wu'fei'jiu'shi 无非就是
wu'ke'hou'fei 无可厚非
wu'li'xue'jia 物理学家
wu'lu'mu'qi 乌鲁木齐
wu'lun'ru'he 无论如何
wu'neng'wei'li 无能为力
wu'xian'yi'jin 五险一金
wu'ye'guan'li 物业管理
xi'huan'de'ren 喜欢的人
xi'lie'chan'pin 系列产品
xi'wang'da'jia 希望大家
xi'wang'ke'yi 希望可以
xi'wang'neng'gou 希望能够
xi'wang'zi'ji 希望自己
xi'xi'xiang'guan 息息相关
xia'ding'jue'xin 下定决心
xia'mian'zhe'ge 下面这个
xia'zai'di'zhi 下载地址
xian'dai'she'hui 现代社会
xian'er'yi'jian 显而易见
xian'shi'sheng'huo 现实生活
xian'shi'shi'jie 现实世界
xian'shi'zhong'de 现实中的
xian'xing'dai'shu 线性代数
xian'zai'kan'lai 现在看来
xian'zai'yi'jing 现在已经
xian'zai'zhe'ge 现在这个
xiang'bi'zhi'xia 相比之下
xiang'dui'er'yan 相对而言
xiang'dui'lai'shuo 相对来说
xiang'guan'bu'men 相关部门
xiang'guan'gui'ding 相关规定
xiang'guan'zhi'shi 相关知识
xiang'guan'zhuan'ye 相关专业
xiang'hu'zuo'yong 相互作用
xiang'jie'he'de 相结合的
xiang'mu'guan'li 项目管理
xiang'mu'jing'li 项目经理
xiang'wo'yi'yang 像我一样
xiang'xi'jie'shao 详细介绍
xiang'xiang'yi'xia 想象一下
xiang'xiang'zhong'de 想象中的
xiang'xin'zi'ji 相信自己
xiao'huo'ban'men 小伙伴们
xiao'shou'ren'yuan 销售人员
xiao'shou'shou'ru 销售收入
xiao'xin'yi'yi 小心翼翼
xie'tiao'fa'zhan 协调发展
xie'xie'da'jia 谢谢大家
xin'chen'dai'xie 新陈代谢
xin'li'zi'xun 心理咨询
xin'tuo'gong'si 信托公司
xin'wen'mei'ti 新闻媒体
xin'xi'fu'wu 信息服务
xin'xi'ji'shu 信息技术
xin'xi'xi'tong 信息系统
xin'xi'zhong'xin 信息中心
xin'xin'ku'ku 辛辛苦苦
xing'cheng'yi'ge 形成一个
xing'jia'bi'gao 性价比高
xing'qu'ai'hao 兴趣爱好
xing'zheng'bu'men 行政部门
xing'zheng'guan'li 行政管理
xing'zheng'zhi'fa 行政执法
xiong'di'jie'mei 兄弟姐妹
xu'yao'yi'ge 需要一个
xu'yao'zhu'yi 需要注意
xue'di'xue'mei 学弟学妹
xue'xi'fang'fa 学习方法
xue'xi'neng'li 学习能力
xue'xi'zi'liao 学习资料
xue'ye'xun'huan 血液循环
xue'zhang'xue'jie 学长学姐
xun'xu'jian'jin 循序渐进
yan'jiu'bao'gao 研究报告
yan'jiu'fang'xiang 研究方向
yan'jiu'jin'zhan 研究进展
yan'jiu'ren'yuan 研究人员
yan'jiu'zhong'xin 研究中心
yan'zhong'ying'xiang 严重影响
yao'me'jiu'shi 要么就是
ye'bu'guo'shi 也不过是
ye'bu'ke'neng 也不可能
ye'bu'li'wai 也不例外
ye'bu'yi'ding 也不一定
ye'bu'zhi'dao 也不知道
ye'bu'zhi'yu 也不至于
ye'cha'bu'duo 也差不多
ye'hen'zhong'yao 也很重要
ye'jing'dian'shi 液晶电视
ye'jiu'shi'shuo 也就是说
ye'ke'yi'yong 也可以用
ye'mei'guan'xi 也没关系
ye'mei'shen'me 也没什么
ye'nei'ren'shi 业内人士
ye'shi'ru'ci 也是如此
ye'shi'wei'le 也是为了
ye'shi'yi'yang 也是一样
ye'shi'yi'zhong 也是一种
ye'shi'yin'wei 也是因为
ye'shi'zhe'yang 也是这样
ye'you'bu'shao 也有不少
ye'you'ke'neng 也有可能
yi'ban'bu'hui 一般不会
yi'ban'dou'hui 一般都会
yi'ban'dou'shi 一般都是
yi'ban'er'yan 一般而言
yi'ban'lai'shuo 一般来说
yi'bu'dian'ying 一部电影
yi'bu'xiao'xin 一不小心
yi'bu'yi'bu 一步一步
yi'dian'dou'bu 一点都不
yi'dian'ye'bu 一点也不
yi'dian'yi'dian 一点一点
yi'ding'bu'yao 一定不要
yi'ding'cheng'du 一定程度
yi'dong'ying'pan 移动硬盘
yi'duan'shi'jian 一段时间
yi'fang'mian'shi 一方面是
yi'ge'dao'li 一个道理
yi'ge'di'fang 一个地方
yi'ge'duo'yue 一个多月
yi'ge'guo'jia 一个国家
yi'ge'hao'de 一个好的
yi'ge'peng'you 一个朋友
yi'ge'pu'tong 一个普通
yi'ge'ren'de 一个人的
yi'ge'wen'ti 一个问题
yi'ge'xiao'shi 一个小时
yi'ge'xin'de 一个新的
yi'ge'xing'qi 一个星期
yi'ge'yi'ge 一个一个
yi'han'de'shi 遗憾的是
yi'ji'qi'ta 以及其他
yi'jian'shi'qing 一件事情
yi'jing'bu'shi 已经不是
yi'jing'cheng'wei 已经成为
yi'jing'dao'le 已经到了
yi'jing'kai'shi 已经开始
yi'jing'mei'you 已经没有
yi'jing'wan'quan 已经完全
yi'jing'you'le 已经有了
yi'kou'yi'kou 一口一口
yi'liao'ji'gou 医疗机构
yi'mo'yi'yang 一模一样
yi'mu'liao'ran 一目了然
yi'mu'yi'yang 一模一样
yi'pian'wen'zhang 一篇文章
yi'qie'dou'shi 一切都是
yi'ren'wei'ben 以人为本
yi'ru'ji'wang 一如既往
yi'shi'xing'tai 意识形态
yi'si'jiu'shi 意思就是
yi'ta'hu'tu 一塌糊涂
yi'wei'zi'ji 以为自己
yi'wu'suo'zhi 一无所知
yi'xi'lie'de 一系列的
yi'xia'ji'dian 以下几点
yi'xia'ji'ge 以下几个
yi'xia'jian'cheng 以下简称
yi'xia'nei'rong 以下内容
yi'xia'zi'jiu 一下子就
yi'xian'cheng'shi 一线城市
yi'xiao'bu'fen 一小部分
yi'xie'dong'xi 一些东西
yi'xie'wen'ti 一些问题
yi'zhi'dou'shi 一直都是
yi'zhi'mei'you 一直没有
yi'zhi'yi'lai 一直以来
yin'ren'er'yi 因人而异
yin'ti'xiang'shang 引体向上
yin'wei'dang'shi 因为当时
yin'wei'mei'you 因为没有
yin'wei'xian'zai 因为现在
yin'wei'zhe'shi 因为这是
yin'wei'zhe'xie 因为这些
yin'wei'zi'ji 因为自己
yin'xiang'bi'ji 印象笔记
yin'xiang'shen'ke 印象深刻
yin'yue'xue'yuan 音乐学院
ying'gai'bu'hui 应该不会
ying'gai'jiu'shi 应该就是
ying'gai'zen'me 应该怎么
ying'gai'zhi'dao 应该知道
ying'yong'chang'jing 应用场景
ying'yong'cheng'xu 应用程序
yong'hu'ti'gong 用户提供
yong'hu'ti'yan 用户体验
yong'ren'dan'wei 用人单位
yong'yuan'bu'hui 永远不会
you'ci'ke'jian 由此可见
you'da'liang'de 有大量的
you'de'shi'hou 有的时候
you'duo'shao'ren 有多少人
you'geng'duo'de 有更多的
you'geng'hao'de 有更好的
you'guan'bu'men 有关部门
you'guan'fa'lv 有关法律
you'guan'gui'ding 有关规定
you'hen'duo'de 有很多的
you'hen'duo'ren 有很多人
you'hen'duo'zhong 有很多种
you'hui'zheng'ce 优惠政策
you'jia'zhi'de 有价值的
you'jing'yan'de 有经验的
you'na'me'duo 有那么多
you'qi'shi'zai 尤其是在
you'shen'me'yong 有什么用
you'shi'hou'hui 有时候会
you'suo'bang'zhu 有所帮助
you'suo'bu'tong 有所不同
you'wen'ti'de 有问题的
you'xi'gong'si 游戏公司
you'xi'hang'ye 游戏行业
you'xian'gong'si 有限公司
you'xie'di'fang 有些地方
you'xie'shi'hou 有些时候
you'yi'bu'fen 有一部分
you'yi'dian'dian 有一点点
you'yi'ding'de 有一定的
you'yi'ge'ren 有一个人
you'yi'si'de 有意思的
you'yi'yi'de 有意义的
you'zhe'me'duo 有这么多
you'zhen'dui'xing 有针对性
yu'ci'tong'shi 与此同时
yu'shi'ju'jin 与时俱进
yu'yan'wen'ming 语言文明
yu'zhong'bu'tong 与众不同
yuan'ren'min'bi 元人民币
yuan'yin'zhi'yi 原因之一
yuan'yuan'chao'guo 远远超过
yue'du'li'jie 阅读理解
yue'lai'yue'da 越来越大
yue'lai'yue'duo 越来越多
yue'lai'yue'gao 越来越高
yue'lai'yue'hao 越来越好
yue'lai'yue'shao 越来越少
zai'ci'zhi'qian 在此之前
zai'gong'zuo'zhong 在工作中
zai'sheng'huo'zhong 在生活中
zai'tong'yi'ge 在同一个
zai'wang'luo'shang 在网络上
zai'wo'kan'lai 在我看来
zai'xian'shi'zhong 在现实中
zai'ye'mei'you 再也没有
zai'you'xi'zhong 在游戏中
zai'zhe'fang'mian 在这方面
zai'zhe'yang'de 在这样的
zen'me'ban'ne 怎么办呢
zen'me'hui'shi 怎么回事
zen'me'ke'neng 怎么可能
zen'me'shuo'ne 怎么说呢
zen'me'zhe'me 怎么这么
zeng'zhang'su'du 增长速度
zhao'shang'yin'hang 招商银行
zhao'shang'yin'zi 招商引资
zhe'bing'bu'shi 这并不是
zhe'bu'dian'ying 这部电影
zhe'duan'shi'jian 这段时间
zhe'fang'mian'de 这方面的
zhe'fen'gong'zuo 这份工作
zhe'ge'chan'pin 这个产品
zhe'ge'cheng'shi 这个城市
zhe'ge'dao'li 这个道理
zhe'ge'di'fang 这个地方
zhe'ge'dong'xi 这个东西
zhe'ge'fang'fa 这个方法
zhe'ge'fang'xiang 这个方向
zhe'ge'gai'nian 这个概念
zhe'ge'gong'neng 这个功能
zhe'ge'gu'shi 这个故事
zhe'ge'guo'cheng 这个过程
zhe'ge'guo'jia 这个国家
zhe'ge'hua'ti 这个话题
zhe'ge'jia'huo 这个家伙
zhe'ge'jiao'du 这个角度
zhe'ge'jie'duan 这个阶段
zhe'ge'jue'se 这个角色
zhe'ge'ming'zi 这个名字
zhe'ge'ping'tai 这个平台
zhe'ge'qing'kuang 这个情况
zhe'ge'ruan'jian 这个软件
zhe'ge'shi'chang 这个市场
zhe'ge'shi'dai 这个时代
zhe'ge'shi'hou 这个时候
zhe'ge'shi'jie 这个世界
zhe'ge'shi'qing 这个事情
zhe'ge'shu'zi 这个数字
zhe'ge'shuo'fa 这个说法
zhe'ge'wang'zhan 这个网站
zhe'ge'wen'ti 这个问题
zhe'ge'xiang'fa 这个想法
zhe'ge'xue'xiao 这个学校
zhe'ge'yang'zi 这个样子
zhe'ge'you'xi 这个游戏
zhe'ge'yuan'yin 这个原因
zhe'jian'shi'qing 这件事情
zhe'jiu'shi'wo 这就是我
zhe'me'da'de 这么大的
zhe'me'duo'de 这么多的
zhe'me'duo'nian 这么多年
zhe'me'duo'ren 这么多人
zhe'me'hao'de 这么好的
zhe'me'jian'dan 这么简单
zhe'me'shuo'ba 这么说吧
zhe'me'yi'ge 这么一个
zhe'pian'wen'zhang 这篇文章
zhe'qi'shi'shi 这其实是
zhe'shi'shen'me 这是什么
zhe'shi'yi'ge 这是一个
zhe'shi'yi'zhong 这是一种
zhe'shi'yin'wei 这是因为
zhe'wan'yi'er 这玩意儿
zhe'xie'dong'xi 这些东西
zhe'xie'dou'shi 这些都是
zhe'xie'shi'qing 这些事情
zhe'xie'wen'ti 这些问题
zhe'xie'xin'xi 这些信息
zhe'yang'cai'neng 这样才能
zhe'yang'de'hua 这样的话
zhe'yang'de'ren 这样的人
zhe'yang'ke'yi 这样可以
zhe'yang'yi'ge 这样一个
zhe'yang'yi'lai 这样一来
zhe'ye'jiu'shi 这也就是
zhe'yi'qie'dou 这一切都
zhe'yi'wei'zhe 这意味着
zhe'zhang'zhuan'ji 这张专辑
zhe'zhong'dong'xi 这种东西
zhe'zhong'fang'fa 这种方法
zhe'zhong'fang'shi 这种方式
zhe'zhong'gan'jue 这种感觉
zhe'zhong'qing'kuang 这种情况
zhe'zhong'shi'qing 这种事情
zhe'zhong'wen'ti 这种问题
zhe'zhong'xing'wei 这种行为
zhen'bu'zhi'dao 真不知道
zhen'de'bu'shi 真的不是
zhen'de'hen'nan 真的很难
zhen'zheng'yi'yi 真正意义
zheng'er'ba'jing 正儿八经
zheng'fu'bu'men 政府部门
zheng'fu'cai'gou 政府采购
zheng'ge'guo'cheng 整个过程
zheng'ge'shi'jie 整个世界
zheng'quan'gong'si 证券公司
zheng'quan'shi'chang 证券市场
zheng'shi'yin'wei 正是因为
zheng'xie'wei'yuan 政协委员
zheng'zai'jin'xing 正在进行
zheng'zhi'zheng'que 政治正确
zheng'zhong'sheng'ming 郑重声明
zhi'bu'guo'shi 只不过是
zhi'dao'xian'zai 直到现在
zhi'dao'zi'ji 知道自己
zhi'fa'ren'yuan 执法人员
zhi'guan'zhong'yao 至关重要
zhi'hu'zhuan'lan 知乎专栏
zhi'jie'ying'xiang 直接影响
zhi'liang'wen'ti 质量问题
zhi'neng'shou'ji 智能手机
zhi'neng'tong'guo 只能通过
zhi'shi'chan'quan 知识产权
zhi'shi'fen'zi 知识分子
zhi'shi'ti'xi 知识体系
zhi'shi'wei'le 只是为了
zhi'shi'yi'ge 只是一个
zhi'shi'yin'wei 只是因为
zhi'shu'ji'jin 指数基金
zhi'ye'fa'zhan 职业发展
zhi'ye'gui'hua 职业规划
zhi'ye'sheng'ya 职业生涯
zhi'you'yi'ge 只有一个
zhong'gong'zhong'yang 中共中央
zhong'gui'zhong'ju 中规中矩
zhong'guo'da'lu 中国大陆
zhong'guo'dian'xin 中国电信
zhong'guo'gu'dai 中国古代
zhong'guo'gu'shi 中国股市
zhong'guo'jing'ji 中国经济
zhong'guo'lian'tong 中国联通
zhong'guo'qi'ye 中国企业
zhong'guo'ren'de 中国人的
zhong'guo'ren'min 中国人民
zhong'guo'shi'chang 中国市场
zhong'guo'te'se 中国特色
zhong'guo'wen'hua 中国文化
zhong'guo'xue'sheng 中国学生
zhong'guo'yi'dong 中国移动
zhong'guo'yin'hang 中国银行
zhong'guo'zheng'fu 中国政府
zhong'guo'zu'qiu 中国足球
zhong'hua'min'zu 中华民族
zhong'suo'zhou'zhi 众所周知
zhong'xiao'qi'ye 中小企业
zhong'yao'de'shi 重要的是
zhong'yao'yuan'yin 重要原因
zhong'yao'zuo'yong 重要作用
zhu'guan'bu'men 主管部门
zhu'yao'bao'kuo 主要包括
zhu'yao'hai'shi 主要还是
zhu'yao'jiu'shi 主要就是
zhu'yao'nei'rong 主要内容
zhu'yao'yuan'yin 主要原因
zhu'yi'shi'xiang 注意事项
zhuan'ye'ren'shi 专业人士
zhuan'ye'zhi'shi 专业知识
zhun'bei'gong'zuo 准备工作
zi'ben'shi'chang 资本市场
zi'ben'zhu'yi 资本主义
zi'dong'jia'shi 自动驾驶
zi'ji'xi'huan 自己喜欢
zi'ran'er'ran 自然而然
zi'wo'jie'shao 自我介绍
zi'zhu'chuang'xin 自主创新
zi'zhu'pin'pai 自主品牌
zong'de'lai'shuo 总的来说
zong'er'yan'zhi 总而言之
zong'shang'suo'shu 综上所述
zong'ti'lai'shuo 总体来说
zong'zhi'jiu'shi 总之就是
zu'cheng'bu'fen 组成部分
zui'da'xian'du 最大限度
zui'guan'jian'de 最关键的
zui'hao'bu'yao 最好不要
zui'hou'geng'xin 最后更新
zui'hou'hai'shi 最后还是
zui'hou'yi'ci 最后一次
zui'hou'yi'ge 最后一个
zui'jian'dan'de 最简单的
zui'jin'ji'nian 最近几年
zui'pian'yi'de 最便宜的
zui'xi'huan'de 最喜欢的
zui'you'xiu'de 最优秀的
zui'zhong'hai'shi 最终还是
zui'zhong'yao'de 最重要的
zui'zhu'yao'de 最主要的
zun'ji'shou'fa 遵纪守法
zun'zhong'wang'shang 尊重网上
zuo'chu'lai'de 做出来的
zuo'de'shi'qing 做的事情
zuo'pin'nei'rong 作品内容
zuo'wei'yi'ge 作为一个
zuo'wei'yi'ming 作为一名
`,E={zh:"v",ch:"i",sh:"u"},C={ai:"l",ei:"z",ao:"k",ou:"b",an:"j",en:"f",ang:"h",eng:"g",ia:"w",ie:"x",iao:"c",iu:"q",ian:"m",in:"n",iang:"d",ing:"y",ua:"w",uo:"o",uai:"y",ui:"v",uan:"r",un:"p",uang:"d",ue:"t",ve:"t",ong:"s",iong:"s"},O={flypy:{initials:E,zero:"vowel",finals:{...C,ai:"d",ei:"w",ao:"c",ou:"z",ia:"x",ie:"p",iao:"n",in:"b",iang:"l",ing:"k",ua:"x",uai:"k",un:"y",uang:"l"}},ziranma:{initials:E,zero:"both",finals:C},sogou:{initials:E,zero:"both",finals:{...C,v:"y",er:"r",ing:";"}},ziguang:{initials:{zh:"u",ch:"a",sh:"i"},zero:"o",finals:{ai:"p",ei:"k",ao:"q",ou:"z",an:"r",en:"w",ang:"s",eng:"t",er:"j",ia:"x",ie:"d",iao:"b",iu:"j",ian:"f",in:"y",iang:"g",ing:";",ua:"x",uo:"o",uai:"y",ui:"n",uan:"l",un:"m",uang:"g",ue:"n",ve:"n",ong:"h",iong:"h"}}};function K(q,{initials:n,finals:i,zero:a},e){if(/^[aoe]/.test(q)){const h=i[q]||(q.length===1?q:null),z=[];return a!=="vowel"&&h&&z.push("o"+h),a!=="o"&&(h&&z.push(q[0]+h),q.length===2&&(e!=="sogou"||q==="ou")&&z.push(q)),[...new Set(z)]}const[,u,g]=/^(zh|ch|sh|.)(.*)$/.exec(q),s=n[u]||u;if(/^[jqxy]$/.test(u)&&g==="u")return[s+"u",s+(i.v||"v")];const o=i[g]||g;return o.length===1?[s+o]:[]}function N(q,n,i){return q.map(a=>(n.has(a)||n.set(a,K(a,O[i],i)),n.get(a)))}function D(q,n){let i=0;for(const a of q)if(!(a==="'"&&n[i]!=="'")&&a!==n[i++])return!1;return i===n.length}function G(q){let n,i,a,e;const u=[];function*g(){for(const o of q.split(`
`))o&&!o.startsWith("#")&&(yield o.split(" "))}function s(o,h,z=!1){const t=new Map,c=new Map;let j=0;for(const[d,...y]of h){const r=d.split("'"),l=(b,x,f=null)=>{t.has(b)||t.set(b,[]),t.get(b).push({spelling:d,reading:x,words:y,learned:z,codes:f})};if(o==="pinyin"){l(r.join(""),d);const b=d.replace(/(^|')([ln])ue(?='|$)/g,"$1$2ve");b!==d&&l(b.replaceAll("'",""),b)}else{const b=N(r,c,o);if(z)for(const x of b[0])l(x,d,b);else{const x=b.reduce((f,w)=>f.flatMap(m=>w.map(p=>m+p)),[""]);for(const f of x)l(f,d)}}j=Math.max(j,o==="pinyin"?d.length:r.length*3-1)}return{wordsByCode:t,longest:j}}return(o,h,z=u)=>{if(!h)return[];o!==n&&(i=s(o,g()),n=o,a=null),z!==a&&(e=s(o,z.map(({spelling:l,text:b})=>[l,b]),!0),a=z);const t=Math.max(i.longest,e.longest),c=[],j=new Set,d=(l,b,x,f=!1,w=!1)=>{const m=`${b}:${l}`;j.has(m)||(j.add(m),c.push({text:l,end:b,spelling:x,learned:f,composed:w}))},y=Array(h.length+1);y[h.length]={text:"",parts:0,spelling:""};const r=[];for(let l=h.length-1;l>=0;l--)if(h[l]!=="'")for(let b=Math.min(l+t,h.length);b>l;b--){if(h[b-1]==="'")continue;const x=h.slice(l,b),f=x.replaceAll("'",""),w=i.wordsByCode.get(f),m=o==="pinyin"?e.wordsByCode.get(f):e.wordsByCode.get(f.slice(0,2))?.filter(({codes:v})=>f.length===v.length*2&&v.every((L,B)=>L.includes(f.slice(B*2,B*2+2))));if(!w&&!m?.length)continue;let p=m?.length?m.concat(w||[]):w;if(o==="pinyin"&&x.includes("'"))p=p.filter(({reading:v})=>D(v,x));else if(o!=="pinyin"&&x.includes("'")&&x.split("'").some(v=>v.length%2))continue;if(!p.length)continue;const k=h[b]==="'"?b+1:b,_=y[k];if(_&&(!y[l]||_.parts+1<y[l].parts)){const{words:v,spelling:L}=p[0];y[l]={text:v[0]+_.text,spelling:_.spelling?`${L}'${_.spelling}`:L,parts:_.parts+1}}l===0&&r.push({matches:p,next:k})}y[0]?.parts>1&&d(y[0].text,h.length,y[0].spelling,!1,!0);for(const{matches:l,next:b}of r){let x=b===h.length?1/0:12;for(const{words:f,spelling:w,learned:m}of l){for(const p of f.slice(0,x))d(p,b,w,m);if(x-=f.length,x<=0)break}}return c}}const F={pinyin:"kb_input_pinyin",shuangpin:"kb_input_shuangpin"},T={flypy:"kb_input_flypy",ziranma:"kb_input_ziranma",sogou:"kb_input_sogou",ziguang:"kb_input_ziguang"},U={qwerty:"En",pinyin:"全",shuangpin:"双",azerty:"Fr","qwerty-fr":"Fr",cyrillic:"Ru",kana:"Jp",dvorak:"Dv"},P=30,M=16384,A=["qwerty","pinyin","shuangpin","system"];class Y{constructor(n,i=null){this.host=n,this._lookupPinyin=i,this.modifiers={ctrl:!1,alt:!1,shift:!1,fn:!1,caps:!1},this._swiping=!1,this._popup=null,this._touchOrigin=null,this._lpFired=!1,this._lpConsumed=!1,this._hintTimer=null,this._lastShiftTap=null,this._flickBadgeTimer=null,this._layoutMenuDismissInstalled=!1,this._snipDragInstalled=!1,this._snipDragging=!1,this._editingSnippetId=null,typeof I<"u"&&this.loadLayoutConfig(I,{rerender:!1})}LAYOUTS={qwerty:{label:"kb_layout_qwerty",rows:["qwertyuiop",{keys:"asdfghjkl",indent:!0},{keys:"zxcvbnm",shift:!0,bksp:!0}],alts:{q:"1",w:"2",e:"3",r:"4",t:"5",y:"6",u:"7",i:"8",o:"9",p:"0",a:"-",s:"/",d:":",f:";",g:"(",h:")",j:"~",k:"'",l:'"',z:"@",x:"_",c:"#",v:"&",b:"?",n:"!",m:"$",".":","}},azerty:{label:"kb_layout_azerty",rows:["azertyuiop",{keys:"qsdfghjklm",indent:!0},{keys:"wxcvbn",shift:!0,bksp:!0}],alts:{a:"1",z:"2",r:"4",t:"5",y:"6",e:{c:["3","é","è","ê","ë"],up:"3",down:"é"},u:{c:["7","ù","û","ü"],up:"7",down:"ù"},i:{c:["8","î","ï"],up:"8",down:"î"},o:{c:["9","œ","ô","ö"],up:"9",down:"ô"},q:"-",s:"/",d:":",f:";",g:"(",h:")",j:"~",k:"'",l:'"',w:"é",x:"è",v:"à",b:"ù",n:"ô",c:{c:["ç","Ç"],up:"ç",down:"Ç"},".":","}},"qwerty-fr":{label:"kb_layout_qwerty_fr",rows:["qwertyuiop",{keys:"asdfghjkl",indent:!0},{keys:"zxcvbnm",shift:!0,bksp:!0}],alts:{q:"1",w:"2",r:"4",t:"5",y:"6",e:{c:["3","é","è","ê","ë"],up:"3",down:"é"},u:{c:["7","ù","û","ü"],up:"7",down:"ù"},i:{c:["8","î","ï"],up:"8",down:"î"},o:{c:["9","œ","ô","ö"],up:"9",down:"ô"},a:{c:["à","â","ä"],up:"à",down:"â"},s:"è",d:"ê",f:"ë",g:"à",h:"â",j:"ç",k:"ù",l:"û",z:"î",x:"ï",c:{c:["#","ç","Ç"],up:"#",down:"ç"},v:"ö",b:"œ",n:"É",m:"Ç",".":","}},cyrillic:{label:"kb_layout_cyrillic",rows:["йцукенгшщзхъ",{keys:"фывапролджэ",indent:!0},{keys:"ячсмитьбю",shift:!0,bksp:!0}],alts:{й:"1",ц:"2",у:"3",к:"4",е:"5",н:"6",г:"7",ш:"8",щ:"9",з:"0",ф:"-",ы:"/",в:":",а:";",п:"(",р:")",о:"~",л:'"',д:"э",я:"@",ч:"_",с:"#",м:"&",и:"?",т:"!",ь:".",".":","}},kana:{label:"kb_layout_kana",rows:["あいうえおかきくけこ","さしすせそたちつてと","なにぬねのはひふへほ","まみむめもやゆよら",{keys:"るれろわをんー、。",bksp:!0}],alts:{".":","}}};SYM_TABS=[{id:"common",t:"sym_tab_common"},{id:"recent",t:"sym_tab_recent"},{id:"url",t:"sym_tab_url"},{id:"script",t:"sym_tab_script"},{id:"vim",t:"sym_tab_vim"},{id:"terminal",t:"sym_tab_terminal"},{id:"quotes",t:"sym_tab_quotes"},{id:"currency",t:"sym_tab_currency"},{id:"math",t:"sym_tab_math"},{id:"special",t:"sym_tab_special"},{id:"box",t:"sym_tab_box"},{id:"directions",t:"sym_tab_directions"},{id:"numbers",t:"sym_tab_numbers"},{id:"pinyin",t:"sym_tab_pinyin"},{id:"hiragana",t:"sym_tab_hiragana"},{id:"katakana",t:"sym_tab_katakana"},{id:"greek",t:"sym_tab_greek"}];CTRL_COMBO_GRID=[[{t:"^U",ch:""},{t:"^L",ch:"\f"},{t:"^K",ch:"\v"}],[{t:"^A",ch:""},{t:"^C",ch:""},{t:"^E",ch:""}],[{t:"^W",ch:""},{t:"^D",ch:""},{t:"^Z",ch:""}]];ALT_COMBO_GRID=[[{t:"M-⌫",ch:"\x1B"},{t:"M-u",ch:"\x1Bu"},{t:"M-d",ch:"\x1Bd"}],[{t:"M-b",ch:"\x1Bb"},{t:"M-.",ch:"\x1B."},{t:"M-f",ch:"\x1Bf"}],[{t:"M-l",ch:"\x1Bl"},{t:"M-c",ch:"\x1Bc"},{t:"M-t",ch:"\x1Bt"}]];TAB_COMBO_GRID=[[{t:"Ctrl+Tab",ch:"\x1B[27;5;9~"},{t:"Ctrl+Shift+Tab",ch:"\x1B[27;6;9~"}],[{t:"Shift+Tab",ch:"\x1B[Z"},{t:"Win+Tab",ch:"\x1B[9;9u"}]];SYM_LAYOUTS={common:[["1","2","3","4","5","6","7","8","9","0"],["-","/",":",";","[","]","|","<",">","="],["{","}","&","^","`","*","\\","+","$","%"],[",",".","(",")","?","!","'",'"',"@","#"],["_","~"]],"common-zh":[["1","2","3","4","5","6","7","8","9","0"],["－","／","：","；","［","］","｜","＜","＞","＝"],["｛","｝","＆","＾","｀","＊","＼","＋","＄","％"],["，","。","（","）","？","！","‘","’","“","”"],["＠","＃","＿","～","、","…","—","·","￥"]],quotes:[["「","」","『","』","《","》","〈","〉","【","】"],["“","”","‘","’","〔","〕","〖","〗","«","»"],["(",")","[","]","{","}","<",">",'"',"'"],["`","〝","〞","‹","›","„","‟","‚","‛"]],currency:[["$","¥","€","£","￥","¢","₩","₹","₽","₿"],["฿","₫","₱","₪","₺","₴","₦","₲","₡","₭"],["₮","₵","₸","₾","₼","₢","₣","₤","₥","₧"],["₨","₳","₠","₯","৳","﷼","ƒ","¤"]],math:[["+","-","×","÷","=","≠","≈","≤","≥","±"],["∞","√","∛","∑","∏","∫","∂","∇","∆","∈"],["∉","⊂","⊃","⊆","⊇","∩","∪","∅","∧","∨"],["∀","∃","¬","≡","≅","∝","∠","⊥","⊕","⊗"],["⊙","∴","∵","°","′","″","‰","‱","−","∓"],["⋅","∗","⌈","⌉","⌊","⌋","≪","≫","∥","∣"],["µ","℃","℉"]],special:[["★","☆","✓","✗","✦","✧","✔","✘","☐","☑"],["○","●","□","■","◇","◆","◎","◈","▲","▼"],["◀","▶","◢","◣","◤","◥","♠","♥","♦","♣"],["♤","♡","♢","♧","♩","♪","♫","♬","☒","✩"],["♔","♕","♖","♗","♘","♙","♚","♛","♜","♝"],["♞","♟","▢","▣","▤","▥","▦","▧","▨","▩"],["◐","◑","◒","◓","©","®","™","§","¶","†"],["‡","•","ª","º","¨","¦","–","々"]],box:[["─","│","┌","┐","└","┘","├","┤","┬","┴"],["┼","╭","╮","╯","╰","═","║","╔","╗","╚"],["╝","╠","╣","╦","╩","╬","━","┃","┄","┅"],["┆","┇","┈","┉","┊","┋","┍","┎","┏","┑"],["┒","┓","┕","┖","┗","┙","┚","┛","┝","┞"],["┟","┠","┡","┢","┣","┥","┦","┧","┨","┩"],["┪","┫","┭","┮","┯","┰","┱","┲","┳","┵"],["┶","┷","┸","┹","┺","┻","┽","┾","┿","╀"],["╁","╂","╃","╄","╅","╆","╇","╈","╉","╊"],["╋","╌","╍","╎","╏","╒","╓","╕","╖","╘"],["╙","╛","╜","╞","╟","╡","╢","╤","╥","╧"],["╨","╪","╫","╱","╲","╳","╴","╵","╶","╷"],["╸","╹","╺","╻","╼","╽","╾","╿"]],directions:[["←","↑","→","↓","↔","↕","↖","↗","↘","↙"],["⇐","⇑","⇒","⇓","⇔","⇕","↩","↪","↰","↱"],["⇦","⇧","⇨","⇩","↲","↳","⇠","⇡","⇢","⇣"]],numbers:[["①","②","③","④","⑤","⑥","⑦","⑧","⑨","⑩"],["⑪","⑫","⑬","⑭","⑮","⑯","⑰","⑱","⑲","⑳"],["⓪","㉑","㉒","㉓","㉔","㉕","㉖","㉗","㉘","㉙"],["㉚","㉛","㉜","㉝","㉞","㉟","㊱","㊲","㊳","㊴"],["㊵","㊶","㊷","㊸","㊹","㊺","㊻","㊼","㊽","㊾"],["㊿","⑴","⑵","⑶","⑷","⑸","⑹","⑺","⑻","⑼"],["⑽","⑾","⑿","⒀","⒁","⒂","⒃","⒄","⒅","⒆"],["⒇","⒈","⒉","⒊","⒋","⒌","⒍","⒎","⒏","⒐"],["⒑","⒒","⒓","⒔","⒕","⒖","⒗","⒘","⒙","⒚"],["⒛","Ⅰ","Ⅱ","Ⅲ","Ⅳ","Ⅴ","Ⅵ","Ⅶ","Ⅷ","Ⅸ"],["Ⅹ","Ⅺ","Ⅻ","Ⅼ","Ⅽ","Ⅾ","Ⅿ","ⅰ","ⅱ","ⅲ"],["ⅳ","ⅴ","ⅵ","ⅶ","ⅷ","ⅸ","ⅹ","ⅺ","ⅻ","㈠"],["㈡","㈢","㈣","㈤","㈥","㈦","㈧","㈨","㈩","㊀"],["㊁","㊂","㊃","㊄","㊅","㊆","㊇","㊈","㊉","〇"],["№"]],pinyin:[["ā","á","ǎ","à","ō","ó","ǒ","ò","ē","é"],["ě","è","ī","í","ǐ","ì","ū","ú","ǔ","ù"],["ǖ","ǘ","ǚ","ǜ","ü","ê","ń","ň","ǹ","Ā"],["Á","Ǎ","À","Ō","Ó","Ǒ","Ò","Ē","É","Ě"],["È","Ī","Í","Ǐ","Ì","Ū","Ú","Ǔ","Ù","Ǖ"],["Ǘ","Ǚ","Ǜ","Ü","Ê","Ń","Ň","Ǹ","â","ä"],["ë","î","ï","ô","ö","û","ç","œ","æ","ÿ"],["ø","å","ñ","ã","õ","ý","č","š","ž","¿"],["¡","ř","ź"]],hiragana:[["あ","い","う","え","お","か","き","く","け","こ"],["さ","し","す","せ","そ","た","ち","つ","て","と"],["な","に","ぬ","ね","の","は","ひ","ふ","へ","ほ"],["ま","み","む","め","も","や","ゆ","よ","ら","り"],["る","れ","ろ","わ","を","ん","ゐ","ゑ"],["ぁ","ぃ","ぅ","ぇ","ぉ","ゃ","ゅ","ょ","っ","ゎ"],["が","ぎ","ぐ","げ","ご","ざ","じ","ず","ぜ","ぞ"],["だ","ぢ","づ","で","ど","ば","び","ぶ","べ","ぼ"],["ぱ","ぴ","ぷ","ぺ","ぽ","ゔ"],["ー","゛","゜","ゝ","ゞ","・"]],katakana:[["ア","イ","ウ","エ","オ","カ","キ","ク","ケ","コ"],["サ","シ","ス","セ","ソ","タ","チ","ツ","テ","ト"],["ナ","ニ","ヌ","ネ","ノ","ハ","ヒ","フ","ヘ","ホ"],["マ","ミ","ム","メ","モ","ヤ","ユ","ヨ","ラ","リ"],["ル","レ","ロ","ワ","ヲ","ン","ヰ","ヱ"],["ァ","ィ","ゥ","ェ","ォ","ャ","ュ","ョ","ッ","ヮ"],["ガ","ギ","グ","ゲ","ゴ","ザ","ジ","ズ","ゼ","ゾ"],["ダ","ヂ","ヅ","デ","ド","バ","ビ","ブ","ベ","ボ"],["パ","ピ","プ","ペ","ポ","ヴ","ヷ","ヸ","ヹ","ヺ"],["ー","゛","゜","ヽ","ヾ","・"]],greek:[["Α","Β","Γ","Δ","Ε","Ζ","Η","Θ","Ι","Κ"],["Λ","Μ","Ν","Ξ","Ο","Π","Ρ","Σ","Τ","Υ"],["Φ","Χ","Ψ","Ω","α","β","γ","δ","ε","ζ"],["η","θ","ι","κ","λ","μ","ν","ξ","ο","π"],["ρ","ς","σ","τ","υ","φ","χ","ψ","ω","Ά"],["Έ","Ή","Ί","Ό","Ύ","Ώ","ά","έ","ή","ί"],["ό","ύ","ώ","Ϊ","Ϋ","ϊ","ϋ","ΐ","ΰ"]],terminal:[["~/","./","../","|",">",">>","&&","||"],["$","${}","$()","'",'"',"`",";","#"],["*","?","[ ]","<","=","2>&1","\\","!"]],script:[["if","then","elif","else","fi","esac"],["for","in","do","done","while","until"],["case","function","local","exit","echo","printf"]],vim:[[{t:"ggVGy",seq:"\x1BggVGy"},{t:"ggdG",seq:"\x1BggdG"},{t:"%y",seq:"\x1B:%y\r"},{t:"ciw",seq:"\x1Bciw"},{t:'ci"',seq:'\x1Bci"'},{t:"ci(",seq:"\x1Bci("}],[{t:"vim_hl_off",seq:"\x1B:noh\r"},{t:"vim_wrap_on",seq:"\x1B:set wrap\r"},{t:"vim_wrap_off",seq:"\x1B:set nowrap\r"},{t:"vim_syn_on",seq:"\x1B:syntax on\r"},{t:"vim_syn_off",seq:"\x1B:syntax off\r"},{t:"vim_num_toggle",seq:"\x1B:set number!\r"}],[{t:"vim_utf8",seq:"\x1B:e! ++enc=utf-8\r"},{t:"vim_sudo_w",seq:"\x1B:w !sudo tee % >/dev/null\r"},{t:"e!",seq:"\x1B:e!\r"},{t:"wq",seq:"\x1B:wq\r"},{t:"q!",seq:"\x1B:q!\r"},{t:"vim_sort",seq:"\x1B:%sort\r"}]],url:[["http://","https://","www.",".com",".cn"],["git","sudo","ssh","curl","wget"],["{ }","[ ]","( )","< >","2>&1"]]};_layout="qwerty";_defaultLayout="qwerty";_switchLayout="pinyin";_keyboardList=[];_shuangpinScheme="flypy";_pinyinInput="";_pinyinCandidates=[];_pinyinParts=[];_userPinyinPhrases=[];_symLayout="common";_fullWidthSymbols=!1;_sortMode=!1;_flickEnabled=!0;_scrubGain=3;_slopGain=1;_lpDelay=350;_haptic=!0;_expandNative=!1;_activeHolds=new Set;_holdGen=0;setup({floating:n=!1}={}){const i=this.host.isMobile();if(this._setupDone||!i&&!n)return;this._setupDone=!0;const a=localStorage.getItem("terminal_kb_layout"),e=localStorage.getItem("terminal_kb_switch_layout"),u=[localStorage.getItem("terminal_kb_shuangpin"),a,e].find(h=>Object.hasOwn(T,h));this._shuangpinScheme=u||"flypy";const g=h=>Object.hasOwn(T,h)?"shuangpin":h;if(this._restoreKeyboardList([g(a),g(e)]),this._setLayoutPair(g(a),g(e)),this._layout=this._defaultLayout,this._userPinyinPhrases=this._readUserPinyinPhrases(),localStorage.getItem("terminal_kb_flick")==="0"){this._flickEnabled=!1;const h=document.getElementById("setFlick");h&&(h.checked=!1)}this._restoreTunables(),this._syncSegUi(),this.renderQwerty(),this.renderSymTabs(),this.renderSymGrid();const s=document.getElementById("symTabs");s.addEventListener("wheel",h=>{if(h.ctrlKey||h.shiftKey||h.deltaX||s.scrollWidth<=s.clientWidth)return;const z=h.deltaMode===1?40:h.deltaMode===2?s.clientWidth:1;s.scrollLeft+=h.deltaY*z,h.preventDefault()},{passive:!1});const o=document.getElementById("kbIme");if(o&&(o.addEventListener("mousedown",h=>h.preventDefault()),document.getElementById("kbImeClear").addEventListener("click",()=>this.cancelAllHolds()),document.getElementById("kbImeExpand").addEventListener("click",()=>{const h=document.getElementById("kbFull").dataset.kbSurface==="ime-expanded";this._pinyinInput&&this._setKeyboardSurface(h?"ime":"ime-expanded")})),i&&(document.getElementById("softKeyboard").style.display="block"),this._swiping=!1,this._bindSoftKeyboardKeys(document.querySelectorAll("#softKeyboard .kb-key:not(.kb-ime-actions button), #softKeyboard .sym-tab")),this._setupSwipeGestures(document.getElementById("softKeyboard")),this._setupClipboard(),i&&window.visualViewport){const h=()=>{if(this.syncLibraryEditorViewport()||this.host.syncNativeViewport?.())return;const z=window.__OMT_SHELL__||null;if(z&&z.mobile_shell===!0&&z.platform==="ios"){const c=document.getElementById("app");c&&c.style.height&&(c.style.height="");return}const t=window.visualViewport.height;document.getElementById("app").style.height=t+"px",this.host.syncGeometry?.(),this.host.requestFit("visual-viewport")};window.visualViewport.addEventListener("resize",h),window.visualViewport.addEventListener("scroll",h),h()}document.addEventListener("visibilitychange",()=>{document.hidden&&this.cancelAllHolds()}),window.addEventListener("storage",h=>{h.key!==null&&h.key!=="terminal_kb_user_phrases"||(this._userPinyinPhrases=this._readUserPinyinPhrases(),this._pinyinInput&&this._setComposition(this._pinyinInput))})}cancelAllHolds(){this._cancelKeyHolds(),this._clearComposition(),document.getElementById("layoutMenu")?.classList.remove("open"),this._closeLibraryPanel()}_cancelKeyHolds(){this._holdGen++,this._lastShiftTap=null;const n=[...this._activeHolds];this._activeHolds.clear(),n.forEach(i=>i())}_bindKeyTouch(n){if(n._kbBound||n.closest(".kb-numpad-symbols, .kb-symbol-tabs")||!n.dataset.lp&&n.closest(".kb-symbol-scroll"))return;n._kbBound=!0,n.setAttribute("tabindex","-1");const i=n.dataset.lp;i==="layouts"&&n.addEventListener("contextmenu",s=>{s.preventDefault(),s.pointerType!=="touch"&&this.toggleLayoutMenu(n)});let a=null,e=null,u=null;const g=()=>{a&&(clearTimeout(a),a=null),e&&(clearInterval(e),e=null),this._activeHolds.delete(g)};if(i==="snippets"){let s=!1;n.addEventListener("pointerdown",o=>{s=!1,!(o.pointerType==="touch"||o.button!==0)&&(this._activeHolds.add(g),a=setTimeout(()=>{s=!0,this.toggleSnippetPanel()},this._lpDelay))});for(const o of["pointerup","pointerleave","pointercancel"])n.addEventListener(o,h=>{h.pointerType!=="touch"&&g()});n.addEventListener("click",o=>{s&&o.detail&&o.stopPropagation()}),n.addEventListener("contextmenu",o=>o.preventDefault())}n.addEventListener("touchstart",s=>{s.preventDefault(),n.id!=="skShift"&&(this._lastShiftTap=null),u=this._holdGen,n.classList.add("active-touch"),this._lpFired=!1,this.hideHint();const o=document.getElementById("layoutMenu");if(i!=="layouts"&&o?.classList.remove("open"),this._touchOrigin={x:s.touches[0].clientX,y:s.touches[0].clientY},i){const h=this._holdGen;this._activeHolds.add(g);const z=()=>h!==this._holdGen;i==="repeat"?a=setTimeout(()=>{a=null,!(z()||this._swiping)&&(this._lpConsumed=!0,this._vibrate(10),e=setInterval(()=>{if(z()){clearInterval(e),e=null;return}!this._swiping&&!this._popup&&n.click()},80))},this._lpDelay+50):i==="popup"?a=setTimeout(()=>{a=null,!(z()||this._swiping)&&(this._lpConsumed=!0,this._vibrate(15),this.openPopup(n))},this._lpDelay):i==="lock"?a=setTimeout(()=>{a=null,!(z()||this._swiping)&&(this._lpConsumed=!0,this._lpFired=!0,this._vibrate(20),this.lockShift())},this._lpDelay):i==="hint"?a=setTimeout(()=>{a=null,!(z()||this._swiping)&&(this._lpConsumed=!0,this._lpFired=!0,this._vibrate(15),this.showHint(n))},this._lpDelay+150):i==="layouts"||i==="snippets"?a=setTimeout(()=>{a=null,!(z()||this._swiping)&&(this._lpConsumed=!0,this._lpFired=!0,this._vibrate(15),i==="layouts"?this.toggleLayoutMenu(n):this.toggleSnippetPanel())},this._lpDelay):i==="combos"&&(a=setTimeout(()=>{a=null,!(z()||this._swiping)&&(this._lpConsumed=!0,this._vibrate(15),this.openComboPopup(n))},this._lpDelay))}},{passive:!1}),n.addEventListener("touchend",s=>{s.preventDefault(),n.classList.remove("active-touch"),g();const o=u!==null&&u!==this._holdGen;if(u=null,o){this._lpFired=!1,this._popup&&this.closePopup(!0);return}if(this._popup){this.closePopup();return}if(this._lpFired){this._lpFired=!1;return}this._swiping||n.click()},{passive:!1}),n.addEventListener("touchcancel",()=>{n.classList.remove("active-touch"),g(),u=null,this._popup&&this.closePopup(!0)},{passive:!0}),n.addEventListener("touchmove",s=>{const o=s.touches[0],h=document.elementFromPoint(o.clientX,o.clientY);h!==n&&!n.contains(h)&&g()},{passive:!0})}_bindSoftKeyboardKeys(n){(typeof n=="string"?document.querySelectorAll(n):n).forEach(i=>this._bindKeyTouch(i))}_vibrate(n){if(this._haptic)try{S.vibrate&&S.vibrate(n)}catch{}}_setupSwipeGestures(n){let i,a,e,u,g=0,s=0,o=0,h=0;const z=40,t=40,c=14,j=y=>{let l=Math.trunc((y-o)/g)-s;l!==0&&(l=Math.max(-t,Math.min(t,l)),s+=l,this._sendLiteral(l>0?"\x1B[C".repeat(l):"\x1B[D".repeat(-l)))},d=()=>{this._swiping=!0,i=a=null,n.querySelectorAll(".active-touch").forEach(y=>y.classList.remove("active-touch"))};n.addEventListener("touchstart",y=>{if(y.target.closest("#kbLibraryPanel, .kb-library-editor, #kbSettingsPanel, #layoutMenu, .kb-ime, .kb-numpad-symbols, .kb-symbol-tabs, .kb-symbol-scroll")){i=null;return}const r=y.touches[0];i=r.clientX,a=r.clientY,h=performance.now(),this._lpConsumed=!1;const l=y.target.closest(".kb-key[data-key]");e=l?l.dataset.key:null,u=l||null,this._swiping=!1},{passive:!0,capture:!0}),n.addEventListener("touchmove",y=>{if(this._popup){y.preventDefault(),this._popupMove(y.touches[0]);return}if(this._lpConsumed||i==null)return;const r=y.touches[0];if(this._swiping)j(r.clientX);else{const l=r.clientX-i,b=r.clientY-a,x=z*this._slopGain,f=c*this._slopGain;if(!(h>0&&performance.now()-h>=this._lpDelay-30&&Math.abs(l)>f&&Math.abs(l)>Math.abs(b))&&Math.sqrt(l*l+b*b)<x)return;if(this._swiping=!0,this.hideHint(),n.querySelectorAll(".active-touch").forEach(m=>m.classList.remove("active-touch")),b<=-x&&Math.abs(b)>=Math.abs(l)){const m=e?this._altCfg(e):null,p=m?m.up:null;if(p){this._vibrate(10),this._sendAlternate(p),this.clearModifiers(),u&&this._showFlickBadge(u,"up",p),d();return}d();return}if(b>=x&&Math.abs(b)>=Math.abs(l)){const m=e?this._downChar(e):null;if(m){this._vibrate(10),m===e.toUpperCase()?this.sendSoftKey(m):(this._sendLiteral(m),this.clearModifiers()),u&&this._showFlickBadge(u,"down",m),d();return}d();return}g=this._cursorCellWidth()*this._scrubGain,o=r.clientX-(l>0?1:-1)*g,s=0,j(r.clientX)}},{capture:!0}),n.addEventListener("touchend",()=>{i=a=null,s=0,h=0,this._lpConsumed=!1,setTimeout(()=>{this._swiping=!1},0)},{passive:!0,capture:!0}),n.addEventListener("touchcancel",()=>{i=a=null,s=0,h=0,this._lpConsumed=!1,setTimeout(()=>{this._swiping=!1},0)},{passive:!0,capture:!0})}_cursorCellWidth(){const n=this.host.cursorCellWidth?.();return typeof n=="number"&&n>0?n:22}_showFlickBadge(n,i,a){if(!this._flickEnabled)return;const e=document.getElementById("flickBadge");if(!e)return;e.style.transition="none",e.textContent=a,e.classList.remove("fade","up","down"),e.classList.add("open"),e.classList.toggle("up",i==="up"),e.classList.toggle("down",i==="down");const u=n.getBoundingClientRect(),g=e.offsetWidth,s=e.offsetHeight;let o=u.left+u.width/2-g/2;o=Math.max(6,Math.min(o,window.innerWidth-g-6));let h;i==="up"?(h=u.top-s-6,h<44&&(h=u.bottom+6)):(h=u.bottom+6,h+s>window.innerHeight-4&&(h=u.top-s-6)),e.style.left=o+"px",e.style.top=h+"px",e.offsetWidth,e.style.transition="",clearTimeout(this._flickBadgeTimer),this._flickBadgeTimer=setTimeout(()=>{e.classList.add("fade"),this._flickBadgeTimer=setTimeout(()=>e.classList.remove("open","fade"),220)},200)}toggleSettingsPanel(){this.cancelAllHolds(),this._closeLayoutPicker?.();const n=document.getElementById("kbSettingsPanel");if(n.classList.toggle("open")){const i=n.querySelector('[data-act="set-normal-floating-keyboard"]'),a=this.host.normalFloatingKeyboardMode?.();i&&(i.closest("label").hidden=typeof a!="boolean",i.checked=a===!0),this.renderLayoutSettings(n.querySelector(".kb-input-layouts"),n.querySelector(".st-body"))}}setFlickGesture(n){this._flickEnabled=n,localStorage.setItem("terminal_kb_flick",n?"1":"0")}_TUNABLES={terminal_kb_haptic:{pick:n=>n===null?null:n==="1",field:"_haptic",dft:!0},terminal_kb_expand_native:{pick:n=>n===null?null:n==="1",field:"_expandNative",dft:!1},terminal_kb_lp_delay:{pick:n=>["250","350","500"].includes(n)?Number(n):null,field:"_lpDelay",dft:350},terminal_kb_scrub_gain:{pick:n=>["1","2","3","4","5"].includes(n)?Number(n):null,field:"_scrubGain",dft:3},terminal_kb_slop_gain:{pick:n=>["0.7","1","1.5"].includes(n)?Number(n):null,field:"_slopGain",dft:1}};_restoreTunables(){for(const[n,i]of Object.entries(this._TUNABLES))try{const a=i.pick(localStorage.getItem(n));this[i.field]=a===null?i.dft:a}catch{}}setHaptic(n){this._haptic=n,localStorage.setItem("terminal_kb_haptic",n?"1":"0")}setExpandNative(n){this._expandNative=n,localStorage.setItem("terminal_kb_expand_native",n?"1":"0"),this._syncSegUi()}setLpDelay(n){[250,350,500].includes(n)&&(this._lpDelay=n,localStorage.setItem("terminal_kb_lp_delay",String(n)),this._syncSegUi())}setScrubGain(n){[1,2,3,4,5].includes(n)&&(this._scrubGain=n,localStorage.setItem("terminal_kb_scrub_gain",String(n)),this._syncSegUi())}setSlopGain(n){[.7,1,1.5].includes(n)&&(this._slopGain=n,localStorage.setItem("terminal_kb_slop_gain",String(n)),this._syncSegUi())}_syncSegUi(){const n={"lp-delay":this._lpDelay,"scrub-speed":this._scrubGain,"scrub-slop":this._slopGain};document.querySelectorAll("#kbSettingsPanel .st-seg").forEach(e=>{const u=n[e.dataset.seg];u!==void 0&&e.querySelectorAll("button").forEach(g=>{const s=Number(g.dataset.argMs??g.dataset.argScale??g.dataset.argGain);g.classList.toggle("active",s===Number(u))})});const i=document.getElementById("setHaptic");i&&(i.checked=this._haptic);const a=document.getElementById("setExpandNative");a&&(a.checked=this._expandNative)}_alts(){return this._letterLayout().alts||{}}_altCfg(n){const i=this._alts()[n];return i===void 0?null:typeof i=="string"?{c:[i],up:i,down:null}:i}_downChar(n){const i=this._altCfg(n);return i&&i.down!==void 0&&i.down!==null?i.down:n!==n.toUpperCase()?n.toUpperCase():null}renderQwerty(){const n=document.getElementById("qwertyLayer");n.innerHTML=(globalThis.__omtTrustedHtml||(t=>t))("");const i=this._pinyinMode(),a=t=>{const c=document.createElement("div");return c.className="kb-row kb-letters"+(t?" kb-indent":""),n.appendChild(c),c},e=t=>{const c=document.createElement("button");c.className="kb-key kb-letter",c.setAttribute("data-key",t);const j=this._altCfg(t);return j&&c.setAttribute("data-lp","popup"),c.innerHTML=(globalThis.__omtTrustedHtml||(d=>d))('<span class="kb-alt"></span><span class="kb-main"></span>'),c.querySelector(".kb-alt").textContent=j?j.up:"",c.addEventListener("click",()=>this.sendSoftKey(t)),this._bindKeyTouch(c),c},u=(t,c,j)=>{const d=document.createElement("button");return d.className="kb-key kb-special"+(j&&j.cls?" "+j.cls:""),d.innerHTML=(globalThis.__omtTrustedHtml||(y=>y))(t),j&&j.lp&&d.setAttribute("data-lp",j.lp),c&&d.addEventListener("click",c),this._bindKeyTouch(d),d};for(const t of this._letterLayout().rows){const c=typeof t=="string"?{keys:t}:t,j=(i==="sogou"||i==="ziguang")&&c.keys==="asdfghjkl",d=a(c.indent&&!j);if(c.shift&&c.bksp&&c.keys.length===7&&d.classList.add("kb-aligned-row"),c.shift){const y=document.createElement("button");y.className="kb-key kb-wide-1_5 kb-mod kb-icon kb-shift",y.id="skShift",y.setAttribute("data-lp","lock"),y.setAttribute("data-i18n-title","softkey_shift"),y.title=this._keyboardT("softkey_shift"),y.setAttribute("aria-label",y.title),y.innerHTML=(globalThis.__omtTrustedHtml||(r=>r))('<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 4 L20 13.5 H15.5 V19 H8.5 V13.5 H4 Z"/><line class="lockline" x1="7" y1="21.5" x2="17" y2="21.5"/></svg>'),y.addEventListener("click",()=>this.toggleShiftOneShot()),this._bindKeyTouch(y),d.appendChild(y)}for(const y of c.keys)d.appendChild(e(y));j&&d.appendChild(e(";")),c.bksp&&d.appendChild(u("&#x232B;",()=>this.sendSoftKey("Backspace"),{cls:"kb-icon kb-wide-1_5",lp:"repeat"}))}const g=a(!1);g.classList.add("kb-aligned-row"),g.appendChild(u(this._keyboardTHtml("softkey_symbols"),()=>this.toggleSymbolLayer(),{cls:"kb-symbol-toggle"}));const s=u("123",()=>this.showNumberPad());s.title=this._keyboardT("softkey_number_pad"),g.appendChild(s),g.appendChild(e("."));const o=u("",()=>this.sendSoftKey(" "),{cls:"kb-space"});o.dataset.i18n="softkey_space",o.textContent=this._keyboardT("softkey_space"),g.appendChild(o);const h=u("",()=>this.switchLayout(),{cls:"kb-mod kb-wide-1_5",lp:"layouts"});h.id="skGlobe",h.textContent=U[this._layout]||this._layout.slice(0,2),h.title=this._keyboardT("kb_input_switch");const z=this._availableLayouts().find(({id:t})=>t===this._layout);h.setAttribute("aria-label",this._keyboardT(z.label)+" · "+h.title),g.appendChild(h),g.appendChild(u('<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M17 5.5 V13 H8"/><path d="M11.5 9.5 L8 13 L11.5 16.5"/></svg>',()=>this.sendSoftKey("Enter"),{cls:"kb-icon kb-wide-1_5 kb-enter",lp:"repeat"})),this.updateKeyLabels()}setLayout(n){n===this._layout||!this._availableLayouts().some(({id:i})=>i===n)||(this.cancelAllHolds(),this._layout=n,this.modifiers.caps=!1,this.modifiers.fn=!1,this.clearModifiers(),this.renderQwerty(),document.getElementById("symGrid")&&this.renderSymGrid(),this._refitAfterKeyboardChange())}_baseLayout(){return Object.hasOwn(this.LAYOUTS,"qwerty")?"qwerty":Object.keys(this.LAYOUTS)[0]}_pinyinMode(){return this._lookupPinyin?this._layout==="shuangpin"?this._shuangpinScheme:this._layout==="pinyin"?"pinyin":null:null}_letterLayout(){return this.LAYOUTS[this._pinyinMode()?this._baseLayout():this._layout]}_availableLayouts(){const n=this._baseLayout();return[{id:n,label:n==="qwerty"?"kb_input_english":this.LAYOUTS[n].label},...Object.entries(this._lookupPinyin&&n==="qwerty"?F:{}).map(([i,a])=>({id:i,label:a})),...Object.entries(this.LAYOUTS).filter(([i])=>i!==n).map(([i,{label:a}])=>({id:i,label:a}))]}_setLayoutPair(n,i){const a=this._keyboardListEntries().filter(u=>u.visible&&u.id!=="system").map(({id:u})=>u);this._defaultLayout=a.includes(n)?n:this._baseLayout();const e=a.filter(u=>u!==this._defaultLayout);this._switchLayout=e.includes(i)?i:e[0]||this._defaultLayout}_keyboardListEntries(){const n=new Map(this._availableLayouts().map(e=>[e.id,e]));this.host.isMobile()&&this.host.switchToNativeKeyboard&&n.set("system",{id:"system",label:"softkey_kb_native"});const i=new Map(this._keyboardList.map(({id:e,visible:u})=>[e,u]));return[...new Set([...i.keys(),...A,...n.keys()])].filter(e=>n.has(e)).map(e=>({...n.get(e),visible:e===this._baseLayout()||(i.get(e)??(A.includes(e)||!this._lookupPinyin))}))}_restoreKeyboardList(n){this._keyboardList=[];try{const i=JSON.parse(localStorage.getItem("terminal_kb_layout_list")||"null");if(Array.isArray(i)){this._keyboardList=i.filter(a=>typeof a?.id=="string"&&typeof a.visible=="boolean");return}}catch{}this._keyboardList=this._keyboardListEntries().map(({id:i,visible:a})=>({id:i,visible:a||n.includes(i)}))}_saveLayoutPair(){localStorage.setItem("terminal_kb_layout",this._defaultLayout),localStorage.setItem("terminal_kb_switch_layout",this._switchLayout)}renderLayoutSettings(n,i=n){if(!n)return;this._closeLayoutPicker?.(),i.classList.remove("kb-list-page-open"),i.querySelector(":scope > .kb-list-page")?.remove();const a=this._keyboardListEntries(),e=a.filter(o=>o.visible&&o.id!=="system"),u=[],g=(o,h,z,t,c)=>{const j=document.createElement("div");j.className="kb-layout-picker";const d=document.createElement("span");d.dataset.i18n=h,d.textContent=this._keyboardT(h);const y=document.createElement("div");y.className="kb-layout-picker-control";const r=document.createElement("button");r.type="button",r.className="kb-layout-picker-trigger",r.dataset.kbLayout=o,r.setAttribute("aria-expanded","false"),r.disabled=t.length<2;const l=document.createElement("div");l.className="kb-layout-choices",l.hidden=!0;const b=m=>{y.contains(m.target)||x()},x=()=>{l.hidden=!0,r.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",b,!0),this._closeLayoutPicker=null},f=t.map(({id:m,label:p})=>{const k=document.createElement("button");return k.type="button",k.dataset.kbValue=m,k.dataset.i18n=p,k.textContent=this._keyboardT(p),k.addEventListener("click",()=>{c(m),u.forEach(_=>_()),x(),r.focus({preventScroll:!0})}),k});l.append(...f);const w=()=>{const{id:m,label:p}=t.find(({id:k})=>k===this[z]);r.dataset.kbValue=m,r.dataset.i18n=p,r.textContent=this._keyboardT(p),f.forEach(k=>k.setAttribute("aria-pressed",String(k.dataset.kbValue===m)))};return r.addEventListener("click",()=>{const m=!l.hidden;if(this._closeLayoutPicker?.(),m)return;l.hidden=!1;const p=i.closest("#kbSettingsPanel .st-body, #settingsView")?.getBoundingClientRect(),k=r.getBoundingClientRect(),_=Math.max(0,Math.min(window.innerHeight,p?.bottom??window.innerHeight)-k.bottom-4),v=Math.max(0,k.top-Math.max(0,p?.top??0)-4),L=_<Math.min(280,l.scrollHeight+2)&&v>_;l.classList.toggle("kb-layout-choices-above",L),l.style.setProperty("--kb-layout-menu-space",`${L?v:_}px`),r.setAttribute("aria-expanded","true"),this._closeLayoutPicker=x,document.addEventListener("pointerdown",b,!0)}),j.addEventListener("keydown",m=>{m.key==="Escape"&&!l.hidden&&(m.stopPropagation(),x(),r.focus({preventScroll:!0}))}),u.push(w),w(),y.append(r,l),j.append(d,y),j};if(n.replaceChildren(g("default","kb_input_default","_defaultLayout",e,o=>{this._setLayoutPair(o,o===this._switchLayout?this._defaultLayout:this._switchLayout),this._saveLayoutPair()}),g("switch","kb_input_alternate","_switchLayout",e,o=>{this._setLayoutPair(o===this._defaultLayout?this._switchLayout:this._defaultLayout,o),this._saveLayoutPair()})),a.some(({id:o})=>o==="shuangpin")){const o=Object.entries(T).map(([h,z])=>({id:h,label:z}));n.appendChild(g("scheme","kb_input_shuangpin_scheme","_shuangpinScheme",o,h=>{h!==this._shuangpinScheme&&(this.cancelAllHolds(),this._shuangpinScheme=h,localStorage.setItem("terminal_kb_shuangpin",h),this._layout==="shuangpin"&&this.renderQwerty())}))}const s=document.createElement("button");s.type="button",s.className="kb-layout-list-link",s.dataset.i18n="kb_input_keyboard_list",s.textContent=this._keyboardT("kb_input_keyboard_list"),s.addEventListener("click",()=>{this._closeLayoutPicker?.();const o=this._renderKeyboardListPage(()=>{this.renderLayoutSettings(n,i),n.querySelector(".kb-layout-list-link")?.focus({preventScroll:!0})});i.appendChild(o),i.classList.add("kb-list-page-open"),i.scrollTop=0,o.querySelector("button").focus({preventScroll:!0})}),n.appendChild(s)}_renderKeyboardListPage(n){const i=document.createElement("section");i.className="kb-list-page";const a=document.createElement("div");a.className="kb-list-heading";const e=document.createElement("button");e.type="button",e.dataset.i18n="back",e.textContent=this._keyboardT("back"),e.addEventListener("click",n);const u=document.createElement("strong");u.dataset.i18n="kb_input_keyboard_list",u.textContent=this._keyboardT("kb_input_keyboard_list"),a.append(e,u);const g=document.createElement("ul");g.className="kb-layout-list";const s=()=>{this._keyboardList=[...g.children].map(o=>({id:o.dataset.kbListId,visible:o.querySelector("input").checked})),localStorage.setItem("terminal_kb_layout_list",JSON.stringify(this._keyboardList)),this._setLayoutPair(this._defaultLayout,this._switchLayout),this._saveLayoutPair(),this._keyboardList.some(o=>o.id===this._layout&&o.visible)||this.setLayout(this._defaultLayout)};for(const{id:o,label:h,visible:z}of this._keyboardListEntries()){const t=document.createElement("li");t.dataset.kbListId=o;const c=document.createElement("label"),j=document.createElement("input");j.type="checkbox",j.className="kb-check",j.checked=z,j.disabled=o===this._baseLayout(),j.addEventListener("change",s);const d=document.createElement("span");d.dataset.i18n=h,d.textContent=this._keyboardT(h),c.append(j,d);const y=document.createElement("button");y.type="button",y.className="kb-list-handle",y.textContent="☰",y.title=this._keyboardT("kb_input_drag_layout",{keyboard:d.textContent}),y.setAttribute("aria-label",y.title),y.addEventListener("keydown",r=>{const l=r.key==="ArrowUp"?t.previousElementSibling:r.key==="ArrowDown"?t.nextElementSibling:null;l&&(r.preventDefault(),r.key==="ArrowUp"?l.before(t):l.after(t),s(),y.focus({preventScroll:!0}))}),t.append(c,y),g.appendChild(t)}return this._bindKeyboardListDrag(g,s),i.append(a,g),i}_bindKeyboardListDrag(n,i){let a;n.addEventListener("pointerdown",u=>{const g=u.target.closest(".kb-list-handle");if(a||!g||u.button!==0)return;u.preventDefault();const s=g.parentElement;a={row:s,pointer:u.pointerId,order:[...n.children]},s.classList.add("kb-list-dragging"),n.setPointerCapture(u.pointerId)}),n.addEventListener("pointermove",u=>{if(a?.pointer!==u.pointerId)return;const g=[...n.children].find(s=>{if(s===a.row)return!1;const o=s.getBoundingClientRect();return u.clientY<o.top+o.height/2});(g||null)!==a.row.nextElementSibling&&n.insertBefore(a.row,g||null)});const e=u=>{a?.pointer===u.pointerId&&(a.row.classList.remove("kb-list-dragging"),u.type==="pointerup"?i():n.append(...a.order),a=null)};for(const u of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(u,e)}switchLayout(){this.setLayout(this._layout===this._defaultLayout?this._switchLayout:this._defaultLayout)}_validateLayoutConfig(n){if(!n||typeof n!="object"||Array.isArray(n))return!1;if(n.layouts!==void 0){if(!n.layouts||typeof n.layouts!="object"||Array.isArray(n.layouts)||!Object.keys(n.layouts).length)return!1;for(const i of Object.values(n.layouts))if(!i||typeof i.label!="string"||!Array.isArray(i.rows))return!1}if(n.symTabs!==void 0&&!Array.isArray(n.symTabs))return!1;if(n.symLayouts!==void 0){if(!n.symLayouts||typeof n.symLayouts!="object"||Array.isArray(n.symLayouts))return!1;for(const i of Object.values(n.symLayouts))if(!Array.isArray(i))return!1}return!(n.ctrlComboGrid!==void 0&&(!Array.isArray(n.ctrlComboGrid)||n.ctrlComboGrid.length!==3||n.ctrlComboGrid.some(i=>!Array.isArray(i)||i.length!==3))||n.altComboGrid!==void 0&&(!Array.isArray(n.altComboGrid)||n.altComboGrid.length!==3||n.altComboGrid.some(i=>!Array.isArray(i)||i.length!==3)))}loadLayoutConfig(n,i={}){return this._validateLayoutConfig(n)?(n.layouts&&(this.LAYOUTS=n.layouts),n.symTabs&&(this.SYM_TABS=n.symTabs),n.symLayouts&&(this.SYM_LAYOUTS=n.symLayouts),n.ctrlComboGrid&&(this.CTRL_COMBO_GRID=n.ctrlComboGrid),n.altComboGrid&&(this.ALT_COMBO_GRID=n.altComboGrid),this._setLayoutPair(this._defaultLayout,this._switchLayout),this._availableLayouts().some(({id:a})=>a===this._layout)||(this._layout=this._defaultLayout),this._symLayout!=="recent"&&!this.SYM_LAYOUTS[this._symLayout]&&(this._symLayout="common"in this.SYM_LAYOUTS?"common":Object.keys(this.SYM_LAYOUTS)[0]),i.rerender!==!1&&document.getElementById("qwertyLayer")&&(this.cancelAllHolds(),this.renderQwerty(),this.renderSymTabs(),this.renderSymGrid()),!0):!1}toggleLayoutMenu(n){const i=document.getElementById("layoutMenu");if(i.classList.contains("open")){i.classList.remove("open");return}if(!this._layoutMenuDismissInstalled){this._layoutMenuDismissInstalled=!0;const b=x=>{x.target.closest('#layoutMenu, [data-lp="layouts"]')||document.getElementById("layoutMenu").classList.remove("open")};document.addEventListener("touchstart",b,{capture:!0,passive:!0}),document.addEventListener("mousedown",b,{capture:!0})}i.innerHTML=(globalThis.__omtTrustedHtml||(b=>b))("");const a=(b,x,f=!1)=>{const w=document.createElement("button");return w.type="button",w.className="lm-item"+(f?" active":""),w.textContent=this._keyboardT(b),w.addEventListener("click",()=>{i.classList.remove("open"),x()}),i.appendChild(w),w},e=this.host.normalFloatingKeyboardMode?.();if(typeof e=="boolean"){const b=a("kb_floating_mode",()=>this.host.toggleNormalFloatingKeyboard(),e);b.setAttribute("aria-pressed",String(e));const x=document.createElement("span");x.className="lm-check",x.setAttribute("aria-hidden","true"),x.textContent=e?"✓":"",b.prepend(x);const f=document.createElement("hr");f.className="lm-separator",i.append(f)}const u=n.dataset.act==="expand-soft-keyboard";this._keyboardListEntries().filter(b=>b.visible).forEach(({id:b,label:x})=>{a(x,()=>{b==="system"?this.host.switchToNativeKeyboard():u?this.expandSoftKeyboard(b):this.setLayout(b)},b===this._layout)}),i.classList.add("open"),i.style.maxHeight="";const g=n.getBoundingClientRect(),s=i.offsetWidth,o=i.offsetHeight;let h=g.left+g.width-s;h=Math.max(6,Math.min(h,window.innerWidth-s-6));const z=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--omt-safe-top"))||0,t=window.visualViewport,c=Math.max(z,t?.offsetTop||0)+6,j=(t?.offsetTop||0)+(t?.height||window.innerHeight)-6,d=g.top-8-c,y=j-g.bottom-8,r=d>=o||d>=y,l=Math.max(0,Math.min(o,r?d:y));l<o&&(i.style.maxHeight=l+"px"),i.style.left=h+"px",i.style.top=(r?g.top-l-8:g.bottom+8)+"px"}_showKeyLayer(n){for(const i of["qwertyLayer","symbolLayer","numPadLayer"]){const a=document.getElementById(i);a&&(a.style.display=i===n?"block":"none")}this.cancelAllHolds(),this._refitAfterKeyboardChange()}toggleSymbolLayer(){const n=document.getElementById("symbolLayer");this._showKeyLayer(n.style.display==="none"?"symbolLayer":"qwertyLayer")}showNumberPad(){const n=document.getElementById("numPadLayer");if(!n)return;const i=document.createElement("div");i.className="kb-numpad";const a=document.getElementById("qwertyLayer").offsetHeight;a&&(i.style.height=a+"px");const e=(h,z,{special:t=!1,repeat:c=!1,title:j=""}={})=>{const d=document.createElement("button");return d.type="button",d.className=t?"kb-key kb-special":"kb-key kb-number",d.textContent=h,c&&(d.dataset.lp="repeat"),j&&(d.title=this._keyboardT(j)),d.addEventListener("click",z),d},u=document.createElement("div");u.className="kb-numpad-symbols";for(const h of["+","/","*","%","(",")","@","#","$","&","_","=",":",";"])u.append(e(h,()=>this.sendSoftKey(h),{special:!0}));const g=e("←",()=>this._showKeyLayer("qwertyLayer"),{special:!0,title:"softkey_letters"});g.classList.add("kb-numpad-back"),g.setAttribute("aria-label",g.title),i.append(u,g);const s=e("",()=>this.sendSoftKey("Enter"),{special:!0,repeat:!0,title:"softkey_enter"});s.classList.add("kb-enter"),s.setAttribute("aria-label",s.title),s.append(document.querySelector("#kbCollapsed .kb-enter svg").cloneNode(!0));const o=[["1","2","3",e("−",()=>this.sendSoftKey("-"),{special:!0})],["4","5","6",e(this._keyboardT("softkey_space"),()=>this.sendSoftKey(" "),{special:!0})],["7","8","9",e("⌫",()=>this.sendSoftKey("Backspace"),{special:!0,repeat:!0,title:"softkey_backspace"})],[e(this._keyboardT("softkey_symbols"),()=>this._showKeyLayer("symbolLayer"),{special:!0}),"0",".",s]];for(const h of o.flat())i.append(typeof h=="string"?e(h,()=>this.sendSoftKey(h)):h);n.replaceChildren(i),this._bindSoftKeyboardKeys(i.querySelectorAll(".kb-key")),this._showKeyLayer("numPadLayer")}setSymLayout(n){n==="common"&&this._symLayout===n&&this.SYM_LAYOUTS["common-zh"]&&(this._fullWidthSymbols=!this._fullWidthSymbols),this._symLayout=n,document.querySelectorAll("#symbolLayer .sym-tab").forEach(i=>{const a=i.dataset.sym===n;i.classList.toggle("active",a),i.setAttribute("aria-pressed",String(a));const e=i.querySelector(".sym-width");e&&(e.textContent=this._keyboardT(this._fullWidthSymbols?"sym_full_width":"sym_half_width"))}),this.renderSymGrid()}renderSymTabs(){const n=document.getElementById("symTabs");n.replaceChildren();for(const i of this.SYM_TABS){const a=document.createElement("button"),e=i.id===this._symLayout;if(a.type="button",a.className="sym-tab"+(e?" active":""),a.dataset.sym=i.id,a.tabIndex=-1,a.setAttribute("aria-pressed",String(e)),a.textContent=this._keyboardT(i.t),i.id==="common"&&this.SYM_LAYOUTS["common-zh"]){const u=document.createElement("span");u.className="sym-width",u.textContent=this._keyboardT(this._fullWidthSymbols?"sym_full_width":"sym_half_width"),a.append(u)}a.addEventListener("click",()=>this.setSymLayout(i.id)),n.append(a)}}renderSymGrid(){const n=document.getElementById("symGrid");n.innerHTML=(globalThis.__omtTrustedHtml||(g=>g))("");const i=Math.max(3,this._letterLayout().rows.length);n.style.setProperty("--kb-symbol-rows",i),n.scrollTop=0;const a=this._symLayout==="recent";n.classList.toggle("kb-symbol-recent",a);let e,u=null;if(a){const g=this._loadRecent();e=[g],g.length===0&&(u=document.createElement("div"),u.className="sym-empty",u.innerHTML=(globalThis.__omtTrustedHtml||(s=>s))(this._keyboardTHtml("sym_recent_empty")))}else e=[...(this._symLayout==="common"&&this._fullWidthSymbols?this.SYM_LAYOUTS["common-zh"]:null)||this.SYM_LAYOUTS[this._symLayout]||[]];if(n.classList.toggle("kb-symbol-scroll",e.length>i),!a)for(;e.length<i;)e.push([]);e.forEach((g,s)=>{const o=document.createElement("div");o.className="kb-row kb-letters",n.appendChild(o),g.forEach(h=>{const z=typeof h=="string"?{t:h,seq:h}:h,t=document.createElement("button");t.tabIndex=-1;const c=this._keyboardT(z.t);t.className="kb-key"+(c.length>2?" sym-multi":""),a&&[...c].length>1&&t.classList.add("sym-recent-wide"),t.textContent=c,typeof h!="string"&&(t.dataset.hint=this._seqReadable(z.seq),t.dataset.lp="hint"),t.addEventListener("click",()=>this.sendSymKey(z.t,z.seq)),o.appendChild(t),this._bindKeyTouch(t)}),s===0&&u&&o.appendChild(u)})}_recentExcludedSymbols(){const n=(this.SYM_LAYOUTS.common??[]).slice(0,3).flat();return new Set(n.filter(i=>typeof i=="string"&&/^[\x20-\x7e]$/.test(i)))}_loadRecent(n=this._recentExcludedSymbols()){try{const i=localStorage.getItem("terminal_kb_recent");if(i)return JSON.parse(i).map(a=>typeof a=="string"?{t:a,seq:a}:a).filter(a=>typeof a?.t=="string"&&typeof a.seq=="string"&&(a.t!==a.seq||!n.has(a.t))).slice(0,15)}catch{}return[]}_pushRecent(n,i){const a=this._recentExcludedSymbols();if(n===i&&a.has(n))return;let e=this._loadRecent(a).filter(u=>u.t!==n);e.unshift({t:n,seq:i}),e.length>15&&(e=e.slice(0,15));try{localStorage.setItem("terminal_kb_recent",JSON.stringify(e))}catch{}}sendSymKey(n,i){this.host.canSend()&&(this._pushRecent(n,i),this._sendLiteral(i),this.clearModifiers(),this._symLayout==="recent"&&document.getElementById("symbolLayer").style.display!=="none"&&this.renderSymGrid())}openPopup(n){if(this._swiping)return;const i=n.dataset.key,a=this._altCfg(i);if(!a)return;const e=document.getElementById("keyPopup"),u=document.getElementById("keyPopupInner");u.innerHTML=(globalThis.__omtTrustedHtml||(d=>d))(""),u.style.transform="",u.style.opacity="",e.classList.remove("kp-cancel");const g=a.c.slice(),s=i.toUpperCase();s!==i&&g.push(s),g.push(i);const o=[];g.forEach((d,y)=>{const r=document.createElement("div");r.className="kp-item"+(y===0?" kp-alt":""),r.textContent=d,u.appendChild(r),o.push({el:r,ch:d})}),e.classList.add("open");const h=n.getBoundingClientRect(),z=e.offsetWidth,t=e.offsetHeight;let c=h.left+h.width/2-z/2;c=Math.max(6,Math.min(c,window.innerWidth-z-6));let j=h.top-t-10;j<44&&(j=44),e.style.left=c+"px",e.style.top=j+"px",o.forEach(d=>{const y=d.el.getBoundingClientRect();d.cx=y.left+y.width/2}),this._popup={key:i,cells:o,sel:null},this._setPopupSel(o[o.length-(s!==i?2:1)].el)}_setPopupSel(n){!this._popup||!n||n===this._popup.sel||(this._popup.sel=n,this._popup.cells.forEach(i=>i?.el.classList.toggle("sel",i.el===n)))}openComboPopup(n){if(this._swiping)return;const i=document.getElementById("keyPopup"),a=document.getElementById("keyPopupInner");a.innerHTML=(globalThis.__omtTrustedHtml||(c=>c))(""),a.style.transform="",a.style.opacity="",i.classList.remove("kp-cancel");const e=n.dataset.grid==="tab",u=e?this.TAB_COMBO_GRID:n.dataset.grid==="alt"?this.ALT_COMBO_GRID:this.CTRL_COMBO_GRID,g=[];u.forEach(c=>c.forEach(j=>{const d=document.createElement("div");d.className="kp-item",d.textContent=j.t,a.appendChild(d),g.push({el:d,ch:j.ch})})),i.classList.add("open","kp-grid"),i.classList.toggle("kp-tab-grid",e);const s=n.getBoundingClientRect(),o=i.offsetWidth,h=i.offsetHeight;let z=s.left+s.width/2-o/2;z=Math.max(6,Math.min(z,window.innerWidth-o-6));let t=s.top-h-10;t<44&&(t=44),i.style.left=z+"px",i.style.top=t+"px",this._popup={key:null,cells:g,sel:null,grid:e?"tab":!0},this._setPopupSel(g[e?2:4].el)}POPUP_SHRINK_START=80;POPUP_GONE_RADIUS=170;_gridDirSelect(n){const i=this._popup,a=this._touchOrigin||{x:n.clientX,y:n.clientY},e=n.clientX-a.x,u=n.clientY-a.y;if(i.grid==="tab"){const h=i.cells[(u<=-20?0:2)+(e>=20?1:0)];h.el!==i.sel&&(this._vibrate(8),this._setPopupSel(h.el));return}let g=1,s=1;if(Math.hypot(e,u)>=20){const h=(Math.round(Math.atan2(-u,e)/(Math.PI/4))%8+8)%8;[g,s]=[[1,2],[0,2],[0,1],[0,0],[1,0],[2,0],[2,1],[2,2]][h]}const o=i.cells[g*3+s];o.el!==i.sel&&(this._vibrate(8),this._setPopupSel(o.el))}_popupMove(n){if(!this._popup)return;const i=this._touchOrigin,a=i?Math.hypot(n.clientX-i.x,n.clientY-i.y):0,e=Math.max(0,Math.min(1,(a-this.POPUP_SHRINK_START)/(this.POPUP_GONE_RADIUS-this.POPUP_SHRINK_START))),u=document.getElementById("keyPopupInner");u.style.transform=e>0?"scale("+(1-e).toFixed(3)+")":"",u.style.opacity=e>0?(1-.9*e).toFixed(3):"";const g=document.getElementById("keyPopup");if(a>=this.POPUP_SHRINK_START){this._popup.cancelled||(this._popup.cancelled=!0,this._popup.sel=null,this._popup.cells.forEach(h=>h?.el.classList.remove("sel")),g.classList.add("kp-cancel"),this._vibrate(15));return}if(this._popup.cancelled&&(this._popup.cancelled=!1,g.classList.remove("kp-cancel")),this._popup.grid){this._gridDirSelect(n);return}if(this._touchOrigin&&this._touchOrigin.y-n.clientY>36){this._setPopupSel(this._popup.cells[0].el);return}let s=null,o=1/0;for(const h of this._popup.cells){const z=Math.abs(n.clientX-h.cx);z<o&&(o=z,s=h.el)}this._setPopupSel(s)}closePopup(n){const i=this._popup;if(!i)return;this._popup=null;const a=document.getElementById("keyPopup");a.classList.remove("open","kp-grid","kp-tab-grid","kp-cancel");const e=document.getElementById("keyPopupInner");if(e&&(e.style.transform="",e.style.opacity=""),a.querySelectorAll(".kp-item").forEach(g=>g.classList.remove("sel")),n||i.cancelled)return;const u=i.cells.find(g=>g?.el===i.sel);u&&u.ch!==void 0&&u.ch!==i.key?(this._sendAlternate(u.ch),this.clearModifiers()):i.key!=null&&this.sendSoftKey(i.key)}_seqReadable(n){let i="";for(const a of n)a==="\x1B"?i+="<Esc>":a==="\r"?i+="<CR>":a==="	"?i+="<Tab>":a===`
`?i+="<LF>":i+=a;return i}showHint(n){const i=document.getElementById("keyHint");i.querySelector(".kh-title").textContent=n.textContent,i.querySelector(".kh-body").textContent=this._keyboardT("softkey_hint_sends")+n.dataset.hint,i.classList.add("open");const a=n.getBoundingClientRect(),e=i.offsetWidth,u=i.offsetHeight;let g=a.left+a.width/2-e/2;g=Math.max(6,Math.min(g,window.innerWidth-e-6));let s=a.top-u-8;s<44&&(s=a.bottom+8),i.style.left=g+"px",i.style.top=s+"px",clearTimeout(this._hintTimer),this._hintTimer=setTimeout(()=>this.hideHint(),1800)}hideHint(){clearTimeout(this._hintTimer),this._hintTimer=null;const n=document.getElementById("keyHint");n&&n.classList.remove("open")}toggleModifier(n){this._lastShiftTap=null,this.modifiers[n]=!this.modifiers[n],({ctrl:["skCtrl","skCtrl2"],alt:["skAlt","skAlt2"],shift:["skShift"]}[n]||[]).forEach(a=>{const e=document.getElementById(a);e&&e.classList.toggle("active",this.modifiers[n])}),(n==="shift"||n==="caps")&&this.updateKeyLabels()}toggleShiftOneShot(){if(this.modifiers.caps){this.unlockShift();return}const n=performance.now();if(this._lastShiftTap!==null&&n-this._lastShiftTap<=500){this.lockShift();return}this._lastShiftTap=n,this.modifiers.shift=!this.modifiers.shift,document.getElementById("skShift").classList.toggle("active",this.modifiers.shift),this.updateKeyLabels()}lockShift(){this._lastShiftTap=null,this.modifiers.caps=!0,this.modifiers.shift=!1;const n=document.getElementById("skShift");n.classList.remove("active"),n.classList.add("locked"),this.updateKeyLabels()}unlockShift(){this._lastShiftTap=null,this.modifiers.caps=!1,document.getElementById("skShift").classList.remove("locked"),this.updateKeyLabels()}updateKeyLabels(){document.querySelectorAll("#softKeyboard .kb-key[data-key] .kb-main").forEach(n=>{const i=n.closest(".kb-key").getAttribute("data-key");!i||i.length!==1||(n.textContent=i.toUpperCase())})}clearModifiers(){this._lastShiftTap=null,this.modifiers.ctrl=!1,this.modifiers.alt=!1,this.modifiers.shift=!1,["skCtrl","skCtrl2","skAlt","skAlt2","skShift"].forEach(n=>{const i=document.getElementById(n);i&&i.classList.remove("active")}),this.updateKeyLabels()}_terminalSoftInputSuppressed(){return!!this.host.inputSuppressed()}_syncInputMode(n){if(!n)return;const i=this.host.inputSuppressed();if(i){this._pinyinInput&&this.cancelAllHolds();const g=document.activeElement===n;if(i==="selection"){const s=document.documentElement&&document.documentElement.dataset&&document.documentElement.dataset.omtImeVisible==="1",o=window.__OMT_SHELL__||null,h=!!(o&&o.mobile_shell===!0&&o.platform==="ios");if(g&&(s||h))return;g&&n.blur()}n.getAttribute("inputmode")!=="none"&&n.setAttribute("inputmode","none"),n.readOnly||(n.readOnly=!0),document.activeElement===n&&n.blur();return}n.readOnly&&(n.readOnly=!1);const a=document.getElementById("kbFull"),u=a&&a.style.display!=="none"&&a.closest("#softKeyboard")?.style.display!=="none"?"none":"";n.getAttribute("inputmode")!==u&&n.setAttribute("inputmode",u)}_syncAllInputModes(){this.host.isMobile()&&this.host.forEachTextarea(n=>this._syncInputMode(n))}toggleSoftKeyboard(){document.getElementById("kbFull")?.style.display==="none"?this.expandSoftKeyboard():this.collapseSoftKeyboard()}expandKeyAction(){this.host.isMobile()&&this._expandNative?this.host.switchToNativeKeyboard?.():this.expandSoftKeyboard()}collapseSoftKeyboard(){const n=document.getElementById("kbFull");if(n&&n.style.display!=="none"){const i=document.activeElement;this.host.forEachTextarea(e=>{e===i&&e.blur()}),n.style.display="none";const a=document.getElementById("kbCollapsed");a&&(a.style.display="block"),this.cancelAllHolds(),this._syncAllInputModes(),this._refitAfterKeyboardChange(),this.host.keyboardExpansionChanged?.(!1)}}expandSoftKeyboard(n=this._defaultLayout){const i=document.getElementById("kbFull");if(!i||i.style.display!=="none")return;i.style.display="block",document.getElementById("qwertyLayer").style.display="",document.getElementById("symbolLayer").style.display="none",document.getElementById("numPadLayer").style.display="none";const a=document.getElementById("kbCollapsed");a&&(a.style.display="none"),this._layout!==n?this.setLayout(n):(this.cancelAllHolds(),this._refitAfterKeyboardChange()),this._syncAllInputModes(),this.host.keyboardExpansionChanged?.(!0)}_refitAfterKeyboardChange(){setTimeout(()=>{this.host.requestFit("soft-keyboard")},50)}sendCtrlKey(n){if(!this.host.canSend())return;const i=n.toUpperCase().charCodeAt(0)-64;this._sendLiteral(String.fromCharCode(i)),this.host.focusTerminal?.()}_sendLiteral(n){this._clearComposition(),!(this._pinyinMode()&&this.host.inputSuppressed())&&this.host.send(n)}_sendAlternate(n){n==="'"&&this._pinyinInput?this.sendSoftKey(n):this._sendLiteral(n)}_setComposition(n){this._pinyinInput=n,this._pinyinCandidates=n?this._lookupPinyin(this._pinyinMode(),n,this._userPinyinPhrases):[],n||(this._pinyinParts=[]),this._renderComposition()}_clearComposition(){this._pinyinInput&&this._setComposition("")}_readUserPinyinPhrases(){try{const n=JSON.parse(localStorage.getItem("terminal_kb_user_phrases")||"[]");if(Array.isArray(n))return n.filter(i=>typeof i?.text=="string"&&/^[\p{Script=Han}]{2,32}$/u.test(i.text)&&typeof i.spelling=="string"&&/^[a-z]{1,6}(?:'[a-z]{1,6}){1,31}$/.test(i.spelling))}catch{}return[]}_saveUserPinyinPhrases(n){this._userPinyinPhrases=n;try{localStorage.setItem("terminal_kb_user_phrases",JSON.stringify(n))}catch{}}_rememberPinyinPhrase(n){const i=n.map(u=>u.text).join("");if(!/^[\p{Script=Han}]{2,32}$/u.test(i))return;const a=n.map(u=>u.spelling).join("'"),e=this._readUserPinyinPhrases().filter(u=>u.text!==i||u.spelling!==a);this._saveUserPinyinPhrases([{text:i,spelling:a},...e])}async _deleteUserPinyinPhrase({text:n,spelling:i}){if(!await this.host.confirmDeletePinyinPhrase?.(n))return;const e=this._readUserPinyinPhrases().filter(u=>u.text!==n||u.spelling!==i);this._saveUserPinyinPhrases(e),this._pinyinInput&&this._setComposition(this._pinyinInput)}_bindPinyinCandidate(n,i){let a=!1;const e=()=>{this._pinyinCandidates.includes(i)&&this._deleteUserPinyinPhrase(i)};if(i.learned&&n.classList.add("kb-ime-learned"),i.learned&&this.host.confirmDeletePinyinPhrase){n.title=this._keyboardT("kb_ime_delete_hold");let u;const g=()=>u&&performance.now()-u.time>=this._lpDelay,s=()=>{u=null,this._activeHolds.delete(s)};n.addEventListener("pointerdown",o=>{o.button!==0||!o.isPrimary||(a=!1,u={x:o.clientX,y:o.clientY,time:performance.now()},this._activeHolds.add(s))}),n.addEventListener("pointermove",o=>{u&&Math.hypot(o.clientX-u.x,o.clientY-u.y)>10&&s()}),n.addEventListener("pointerup",()=>{a=!!g(),s()}),n.addEventListener("pointercancel",s),n.addEventListener("pointerleave",s),n.addEventListener("touchend",o=>{!a&&!g()||(o.preventDefault(),a=!1,s(),e())},{passive:!1}),n.addEventListener("contextmenu",o=>o.preventDefault())}n.addEventListener("click",()=>{if(a){a=!1,e();return}this._pinyinCandidates.includes(i)&&this._commitPinyin(i)})}_setKeyboardSurface(n){const i=document.getElementById("kbFull");if(n===i.dataset.kbSurface)return;n!=="controls"&&this._cancelKeyHolds();const a=n==="ime-expanded";a&&i.style.setProperty("--kb-ime-height",`${i.offsetHeight}px`),i.dataset.kbSurface=n;const e=document.getElementById("kbImeExpand"),u=a?"kb_ime_collapse":"kb_ime_expand";e.dataset.i18nTitle=u,e.dataset.i18nAriaLabel=u,e.title=this._keyboardT(u),e.setAttribute("aria-label",e.title),e.setAttribute("aria-expanded",String(a)),e.querySelector("path").setAttribute("d",a?"m5 3 4 4 4-4m-8 12 4-4 4 4":"m5 6 4-4 4 4m-8 6 4 4 4-4")}_renderComposition(){const n=document.getElementById("kbIme");if(!n)return;const i=document.getElementById("kbFull").dataset.kbSurface;this._setKeyboardSurface(this._pinyinInput?i==="ime-expanded"?i:"ime":"controls"),n.querySelector(".kb-ime-input").textContent=this._pinyinInput;const a=n.querySelector(".kb-ime-candidates");a.replaceChildren(...this._pinyinCandidates.map(e=>{const u=document.createElement("button");return u.type="button",u.tabIndex=-1,u.textContent=e.text,this._bindPinyinCandidate(u,e),u})),a.scrollLeft=0,a.scrollTop=0}_commitPinyin(n,i=""){if(!this.host.canSend()||this.host.inputSuppressed())return;const{text:a,end:e,spelling:u,composed:g}=n,s=this._pinyinInput.slice(e);u&&(this._pinyinParts.push({text:a,spelling:u}),!s&&(g||this._pinyinParts.length>1)&&this._rememberPinyinPhrase(this._pinyinParts)),this._setComposition(s),s||this.cancelAllHolds(),this.host.send(a+i)}_handlePinyinKey(n,i){if(this.host.inputSuppressed())return this._pinyinInput&&this.cancelAllHolds(),!0;const a=this._pinyinInput,{ctrl:e,alt:u,shift:g,caps:s,fn:o}=this.modifiers;if(e||u||g||s||o)return this._clearComposition(),!1;const h=n==="'"&&a,z=n===";"&&(i==="sogou"||i==="ziguang")&&/^[a-z]$/.test(a.slice(-1))&&a.slice(a.lastIndexOf("'")+1).length%2===1;if(/^[a-z]$/.test(n)||h||z)return a.length<64&&!(h&&a.endsWith("'"))&&this._setComposition(a+n),!0;if(!a)return!1;const t={text:a,end:a.length};if(n==="Backspace")this._setComposition(a.slice(0,-1)),this._pinyinInput||this.cancelAllHolds();else if(n==="Escape")this.cancelAllHolds();else if(n==="Enter")this._commitPinyin(t);else if(n===" ")this._commitPinyin(this._pinyinCandidates[0]||t);else if(n.length===1)this._commitPinyin(this._pinyinCandidates.find(c=>c.end===a.length)||t,n);else return this._clearComposition(),!1;return!0}sendSoftKey(n){if(!this.host.canSend())return;const i=this._pinyinMode();if(i&&this._handlePinyinKey(n,i))return;const a=this.modifiers.caps,e=this.modifiers.shift,u=this.modifiers.ctrl,g=this.modifiers.alt,s={1:"F1",2:"F2",3:"F3",4:"F4",5:"F5",6:"F6",7:"F7",8:"F8",9:"F9",0:"F10","-":"F11","=":"F12"};this.modifiers.fn&&s[n]&&(n=s[n]);let o="";const h={"`":"~",1:"!",2:"@",3:"#",4:"$",5:"%",6:"^",7:"&",8:"*",9:"(",0:")","-":"_","=":"+","[":"{","]":"}","\\":"|",";":":","'":'"',",":"<",".":">","/":"?"},z={Escape:"\x1B",Tab:"	",Enter:"\r",Backspace:"",Delete:"\x1B[3~",Insert:"\x1B[2~",Home:"\x1B[H",End:"\x1B[F",PageUp:"\x1B[5~",PageDown:"\x1B[6~",ArrowUp:"\x1B[A",ArrowDown:"\x1B[B",ArrowRight:"\x1B[C",ArrowLeft:"\x1B[D"};if(z[n]){if(o=z[n],e||u||g){let t=1;if(e&&(t+=1),g&&(t+=2),u&&(t+=4),n==="Tab")e&&!u&&!g?o="\x1B[Z":o="\x1B[27;"+t+";9~";else if(n==="Escape")g&&(o="\x1B"+o);else if(n==="Enter")u&&(o=`
`),g&&(o="\x1B\r");else if(n==="Backspace")u&&(o="\b"),g&&(o="\x1B");else if(n.startsWith("Arrow")){const c=o.slice(-1);o="\x1B[1;"+t+c}else n==="Home"?o="\x1B[1;"+t+"H":n==="End"?o="\x1B[1;"+t+"F":n==="Insert"?o="\x1B[2;"+t+"~":n==="Delete"?o="\x1B[3;"+t+"~":n==="PageUp"?o="\x1B[5;"+t+"~":n==="PageDown"?o="\x1B[6;"+t+"~":g&&(o="\x1B"+o)}}else if(n===" ")u?o="\0":o=" ",g&&(o="\x1B"+o);else if(n.length===1){let t=n;(e||a)&&t!==t.toUpperCase()?t=t.toUpperCase():e&&!a&&h[t]?t=h[t]:a&&e&&h[t.toLowerCase()]&&(t=h[t.toLowerCase()]),u&&t.toLowerCase()>="a"&&t.toLowerCase()<="z"?o=String.fromCharCode(t.toUpperCase().charCodeAt(0)-64):o=t,g&&(o="\x1B"+o)}o&&this.host.send(o),this.clearModifiers()}_defaultSnippets(){return[{id:1,label:"List files",content:`ls -la
`},{id:2,label:"Clear screen",content:`clear
`},{id:3,label:"Disk usage",content:`df -h
`},{id:4,label:"Processes",content:`ps aux
`},{id:5,label:"Git status",content:`git status
`},{id:6,label:"Vim select all",content:"\x1BggVG"},{id:7,label:"Vim save & quit",content:`\x1B:wq
`}]}_loadSnippets(){try{const i=localStorage.getItem("terminal_snippets");if(i){const a=JSON.parse(i);if(Array.isArray(a))return a.filter(e=>e&&typeof e=="object"&&typeof e.id=="number"&&Number.isFinite(e.id)&&typeof e.label=="string"&&typeof e.content=="string")}}catch{}const n=this._defaultSnippets();return this._saveSnippets(n),n}_saveSnippets(n){localStorage.setItem("terminal_snippets",JSON.stringify(n))}_keyboardT(n,i={}){const a=globalThis.__omtI18n;return a?a.omtModuleT(this.host,n,i):n}_keyboardTHtml(n,i={}){const a=globalThis.__omtI18n;return a?a.omtModuleTHtml(this.host,n,i):n}_setupClipboard(){if(!document.getElementById("kbLibraryPanel"))return;document.addEventListener("paste",u=>{u.isTrusted&&u.target.closest(".xterm-helper-textarea")&&this.rememberClipboardText(u.clipboardData?.getData("text/plain"))},!0),document.getElementById("kbClipboardTab").addEventListener("click",()=>this._showLibraryPanel("clipboard")),document.getElementById("kbSnippetTab").addEventListener("click",()=>this._showLibraryPanel("snippets")),document.getElementById("kbLibraryClose").addEventListener("click",()=>this._closeLibraryPanel()),document.getElementById("kbClipboardClear").addEventListener("click",async()=>{const u=this._keyboardT("kb_clipboard_clear_title");if(this.host.confirmClearClipboard?await this.host.confirmClearClipboard():window.confirm(u)){try{localStorage.removeItem("terminal_kb_clipboard")}catch{}this._renderClipboardHistory()}});const i=document.getElementById("kbClipboardEdit"),a=i.querySelector("textarea");i.querySelector('button[type="button"]').addEventListener("click",()=>i.close()),i.addEventListener("submit",u=>{u.preventDefault(),this._pasteClipboardItem(a.value,this._clipboardEditorTarget)&&i.close()}),i.addEventListener("close",()=>{a.value="",this._clipboardEditorTarget=null}),document.getElementById("spForm").addEventListener("close",()=>{this._editingSnippetId=null}),window.visualViewport?.addEventListener("resize",()=>this.syncLibraryEditorViewport()),window.visualViewport?.addEventListener("scroll",()=>this.syncLibraryEditorViewport()),window.addEventListener("storage",u=>{(u.key==="terminal_kb_clipboard"||u.key===null)&&this._renderClipboardHistory()}),(async()=>{let u;try{u=await S.permissions?.query({name:"clipboard-read"})}catch{return}if(!u)return;let g;const s=()=>{clearInterval(g),!(u.state!=="granted"||document.hidden||!document.hasFocus())&&(this._readClipboardText(),g=setInterval(()=>{this._readClipboardText()},1e3))};u.addEventListener("change",s),window.addEventListener("focus",s),window.addEventListener("blur",s),document.addEventListener("visibilitychange",s),s()})()}_readClipboardHistory(){try{const n=JSON.parse(localStorage.getItem("terminal_kb_clipboard"));return Array.isArray(n)?n.filter(i=>typeof i?.text=="string"&&i.text.length>0&&i.text.length<=M&&Number.isFinite(i.at)&&Math.abs(i.at)<=864e13).sort((i,a)=>a.at-i.at).slice(0,P):[]}catch{return[]}}rememberClipboardText(n){if(typeof n!="string"||!n||n.length>M)return;this._lastClipboardText=n;const i=this._readClipboardHistory();if(i[0]?.text===n)return;const a=[{text:n,at:Date.now()},...i.filter(e=>e.text!==n)];try{localStorage.setItem("terminal_kb_clipboard",JSON.stringify(a.slice(0,P)))}catch{return}this._renderClipboardHistory()}async _readClipboardText({explicit:n=!1}={}){if(!n&&(this._clipboardRead||document.hidden||!document.hasFocus()))return;const i={};this._clipboardRead=i;try{const a=n?this.host.readClipboardText?.():void 0,e=a===void 0?void 0:await a,u=e===void 0?await S.clipboard.readText():e;if(this._clipboardRead!==i||document.hidden||!n&&!document.hasFocus())return;typeof u=="string"&&u!==this._lastClipboardText&&(this._lastClipboardText=u,this.rememberClipboardText(u))}catch{}finally{this._clipboardRead===i&&(this._clipboardRead=null)}}toggleClipboardPanel(){this._toggleLibraryPanel("clipboard")}toggleSnippetPanel(){this._toggleLibraryPanel("snippets")}_toggleLibraryPanel(n){const i=this._libraryTab===n;this.cancelAllHolds(),i||this._showLibraryPanel(n)}_showLibraryPanel(n){this.host.isFloatingKeyboard?.()&&this.expandSoftKeyboard();const i=document.getElementById("kbLibraryPanel"),a=n==="clipboard",e=document.getElementById("snippetPanel");a&&this._sortMode&&this.toggleSortMode(),this._libraryTab=n,i.hidden=!1,document.getElementById("kbClipboardPanel").hidden=!a,document.getElementById("kbClipboardClear").hidden=!a,e.hidden=a,e.classList.toggle("open",!a);for(const u of i.querySelectorAll("[data-kb-snippet-action]"))u.hidden=a;document.getElementById("kbClipboardTab").setAttribute("aria-selected",String(a)),document.getElementById("kbSnippetTab").setAttribute("aria-selected",String(!a)),this._libraryEscape||=this.host.registerPopupEscape?.(i,()=>this._closeLibraryPanel()),a?(this._renderClipboardHistory(),this._readClipboardText({explicit:!0})):this._renderSnippets()}_closeLibraryPanel(){this._libraryTab&&(this._libraryTab=null,document.getElementById("kbLibraryPanel").hidden=!0,document.getElementById("snippetPanel").classList.remove("open"),this._sortMode&&this.toggleSortMode(),this._libraryEscape?.(),this._libraryEscape=null)}_openLibraryEditor(n){if(n.open)return;const i=document.getElementById("app");if(i){const e=document.documentElement;e.style.setProperty("--kb-overlay-app-height",i.getBoundingClientRect().height+"px"),e.dataset.kbOverlayIme="1"}this._libraryEditor=n,this._libraryImeInsets=null,this._libraryViewportHeight=window.visualViewport?.height??window.innerHeight,this._libraryViewportWidth=window.innerWidth,n.showModal();const a=this.host.registerPopupEscape?.(n,()=>n.close());n.addEventListener("close",()=>{a?.(),this.syncLibraryEditorViewport()},{once:!0}),this.syncLibraryEditorViewport()}syncLibraryEditorViewport(n){const i=this._libraryEditor;if(!i)return!1;n&&(this._libraryImeInsets=n);const a=window.visualViewport,e=a?.height??window.innerHeight,u=this._libraryImeInsets?.imeVisible?this._libraryImeInsets.imeBottom:0;if(!i.open)return u>0||this._libraryViewportWidth===window.innerWidth&&this._libraryViewportHeight-e>80?!0:(delete document.documentElement.dataset.kbOverlayIme,document.documentElement.style.removeProperty("--kb-overlay-app-height"),this._libraryEditor=null,!1);const g=a?.width??window.innerWidth,s=Math.min(e,window.innerHeight-(u||0));return i.style.setProperty("--kb-editor-x",(a?.offsetLeft??0)+g/2+"px"),i.style.setProperty("--kb-editor-y",(a?.offsetTop??0)+s/2+"px"),i.style.setProperty("--kb-editor-width",Math.max(0,g-16)+"px"),i.style.setProperty("--kb-editor-height",Math.max(0,s-16)+"px"),!0}_pasteClipboardItem(n,i){if(!n||!this.host.canSend()||this.host.inputSuppressed())return!1;if(i){if(!i(n))return!1}else this._sendLiteral(n);return this._closeLibraryPanel(),!0}_renderClipboardHistory(){const n=document.getElementById("kbClipboardPanel");if(this._libraryTab!=="clipboard")return;const i=n.querySelector(".sp-list"),a=this._readClipboardHistory();if(document.getElementById("kbClipboardClear").disabled=!a.length,i.replaceChildren(),!a.length){const u=document.createElement("div");u.className="sp-empty",u.textContent=this._keyboardT("kb_clipboard_empty"),i.append(u);return}const e=new Intl.DateTimeFormat(document.documentElement.lang||void 0,{dateStyle:"short",timeStyle:"short"});for(const{text:u,at:g}of a){const s=document.createElement("div");s.className="kb-clipboard-item";const o=document.createElement("button");o.type="button";const h=document.createElement("span");h.textContent=u.slice(0,160).replace(/\r?\n/g," ↵ ");const z=document.createElement("time");z.textContent=e.format(g),o.append(h,z),o.addEventListener("click",()=>this._pasteClipboardItem(u,this.host.clipboardPasteTarget?.()));const t=document.createElement("button");t.type="button",t.className="kb-clipboard-edit",t.title=this._keyboardT("kb_clipboard_edit"),t.setAttribute("aria-label",t.title),t.textContent="✎",t.addEventListener("click",()=>{const c=document.getElementById("kbClipboardEdit");this._clipboardEditorTarget=this.host.clipboardPasteTarget?.(),c.querySelector("textarea").value=u,this._openLibraryEditor(c)}),s.append(o,t),i.append(s)}}toggleSortMode(){this._sortMode=!this._sortMode;const n=document.getElementById("spSortBtn");n.textContent=this._keyboardT(this._sortMode?"snippets_done":"snippets_sort"),document.getElementById("snippetPanel").classList.toggle("sorting",this._sortMode),this._sortMode&&(this.cancelSnippetForm(),this._setupSnippetDrag()),this._renderSnippets()}pinSnippet(n){const i=this._loadSnippets(),a=i.findIndex(u=>u.id===n);if(a<=0)return;const[e]=i.splice(a,1);i.unshift(e),this._saveSnippets(i),this._renderSnippets()}_setupSnippetDrag(){if(this._snipDragInstalled)return;this._snipDragInstalled=!0;const n=document.getElementById("spList");let i=null,a=null,e=0,u=0,g=0,s=null;const o=()=>{n.querySelectorAll(".drag-over-before, .drag-over-after").forEach(d=>d.classList.remove("drag-over-before","drag-over-after"))},h=(d,y)=>{for(const r of document.elementsFromPoint(d,y)){const l=r.closest(".sp-item");if(l&&l!==a)return l}return null},z=(d,y)=>{const r=d.getBoundingClientRect();return y>=r.top+r.height/2?"after":"before"},t=(d,y)=>{o(),d&&d.classList.add(z(d,y)==="after"?"drag-over-after":"drag-over-before")},c=d=>{clearInterval(s),s=null;const y=n.getBoundingClientRect();let r=0;d<y.top+40?r=-8:d>y.bottom-40&&(r=8),r!==0&&(s=setInterval(()=>{n.scrollTop+=r},16))},j=()=>{clearInterval(s),s=null,a&&(this._snipDragging=!1,a.classList.remove("dragging"),a.style.transform="",o(),a=null,this._renderSnippets())};n.addEventListener("touchstart",d=>{if(d.touches.length!==1)return;const y=d.target.closest(".sp-handle");if(!y)return;const r=y.closest(".sp-item");if(!r)return;const l=d.touches[0];g=l.clientY,i=setTimeout(()=>{i=null,a=r,this._snipDragging=!0,a.classList.add("dragging"),e=l.clientY,u=n.scrollTop;try{S.vibrate&&S.vibrate(15)}catch{}},250)},{capture:!0,passive:!0}),n.addEventListener("touchmove",d=>{if(i&&Math.abs(d.touches[0].clientY-g)>8){clearTimeout(i),i=null;return}if(!a)return;const y=d.touches[0],r=y.clientY-e+(n.scrollTop-u);a.style.transform="translateY("+r+"px)",t(h(y.clientX,y.clientY),y.clientY),c(y.clientY),d.preventDefault()},{capture:!0,passive:!1}),n.addEventListener("touchend",d=>{if(i&&(clearTimeout(i),i=null),!a)return;const y=d.changedTouches[0],r=h(y.clientX,y.clientY);r&&(z(r,y.clientY)==="after"?r.after(a):r.before(a),this._saveSnippetsOrderFromDom()),j()},{capture:!0,passive:!0}),n.addEventListener("touchcancel",()=>{i&&(clearTimeout(i),i=null),j()},{capture:!0,passive:!0})}_saveSnippetsOrderFromDom(){const n=this._loadSnippets(),i=new Map(n.map(e=>[e.id,e])),a=Array.from(document.getElementById("spList").querySelectorAll(".sp-item")).map(e=>i.get(Number(e.dataset.id))).filter(Boolean);a.length===n.length&&this._saveSnippets(a)}_snipEscape(n){return n.replace(/\x1b/g,"\\e").replace(/\t/g,"\\t").replace(/\n/g,"\\n")}_snipUnescape(n){return n.replace(/\\e/g,"\x1B").replace(/\\t/g,"	").replace(/\\n/g,`
`)}insertSnippetChar(n){const i=document.getElementById("spContent"),a=i.selectionStart,e=i.selectionEnd;i.value=i.value.slice(0,a)+n+i.value.slice(e),i.selectionStart=i.selectionEnd=a+n.length,i.focus()}_renderSnippets(){if(this._snipDragging)return;const n=document.getElementById("spList"),i=this._loadSnippets();if(i.length===0){n.innerHTML=(globalThis.__omtTrustedHtml||(a=>a))('<div class="sp-empty">'+this._keyboardTHtml("snippets_empty")+"</div>");return}n.innerHTML=(globalThis.__omtTrustedHtml||(a=>a))(i.map(a=>{const e=this._escHtml(String(Number(a.id))),u=this._sortMode?"":` data-act="snippet-send" data-arg-id="${e}"`,g=this._sortMode?`<button class="sp-pin" data-act="snippet-pin" data-arg-id="${e}" title="${this._keyboardTHtml("snippets_pin")}">&#x2B06;</button>
                   <button class="sp-handle" data-act="snippet-handle" title="${this._keyboardTHtml("snippets_drag")}">👋</button>`:`<button class="sp-edit" data-act="snippet-edit" data-arg-id="${e}" title="${this._keyboardTHtml("files_edit")}">✎</button>
                   <button class="sp-del" data-act="snippet-delete" data-arg-id="${e}" title="${this._keyboardTHtml("delete")}">×</button>`;return`
            <div class="sp-item" data-id="${e}">
                <div class="sp-info"${u}>
                    <div class="sp-label">${this._escHtml(a.label)}</div>
                    <div class="sp-preview">${this._escHtml(a.content.replace(/\n/g,"↵ "))}</div>
                </div>
                ${g}
            </div>
        `}).join(""))}_escHtml(n){const i=document.createElement("div");return i.textContent=n,i.innerHTML}sendSnippet(n){const a=this._loadSnippets().find(e=>e.id===n);!a||!this.host.canSend()||(this._sendLiteral(a.content),this.toggleSnippetPanel())}startAddSnippet(){this._editingSnippetId=null,document.getElementById("spLabel").value="",document.getElementById("spContent").value="",this._openLibraryEditor(document.getElementById("spForm"))}startEditSnippet(n){const a=this._loadSnippets().find(e=>e.id===n);a&&(this._editingSnippetId=n,document.getElementById("spLabel").value=a.label,document.getElementById("spContent").value=this._snipEscape(a.content),this._openLibraryEditor(document.getElementById("spForm")))}saveSnippet(){const n=document.getElementById("spLabel").value.trim(),i=this._snipUnescape(document.getElementById("spContent").value);if(!n||!i)return;let a=this._loadSnippets();if(this._editingSnippetId){const e=a.findIndex(u=>u.id===this._editingSnippetId);e>=0&&(a[e].label=n,a[e].content=i)}else{const e=a.reduce((u,g)=>Math.max(u,g.id),0);a.push({id:e+1,label:n,content:i})}this._saveSnippets(a),this.cancelSnippetForm(),this._renderSnippets()}cancelSnippetForm(){this._editingSnippetId=null;const n=document.getElementById("spForm");n.open&&n.close()}deleteSnippet(n){let i=this._loadSnippets();i=i.filter(a=>a.id!==n),this._saveSnippets(i),this._renderSnippets()}}window.__omtSoftKeyboard={SoftKeyboard:Y,lookupPinyin:G(H)}})();
