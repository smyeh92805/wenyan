/* 三版本六冊課次表。格式：「課次|課名|已完成單元代號（沒有代表製作中）」
   來源：各版 115 上／114 下命題光碟與補救教學卷的課次檔名。 */
const BOOKS=["第一冊（七上）","第二冊（七下）","第三冊（八上）","第四冊（八下）","第五冊（九上）","第六冊（九下）"];
const VERS=["南一","翰林","康軒"];
const MAP={
"翰林":[
["一|夏夜|xiaye","二|無心的錯誤|wuxin","三|母親的教誨|muqin","語一|標點符號使用法|biaodian","四|論語選|lunyu","五|背影|beiying","六|心囚|xinqiu","語二|閱讀導航：策略運用與資訊檢索|yuedu","七|兒時記趣|ershi","八|朋友相交|pengyou","九|音樂家與職籃巨星|yinyuejia","十|玫瑰淚|meiguilei","自學|古代神話與寓言選|shenhua","自學|貪睡的長頸鹿|changjinglu","自學|行動的水滴才能匯流成大河|shuidi"],
["一|聲音鐘|shengyinzhong","二|孩子的鐘塔|zhongta","三|紙船印象|zhichuan","語一|漢字的結構|liushu","四|小詩選：跳水、風箏|xiaoshi","五|近體詩選|jinti","六|石虎是我們的龍貓|shihu","語二|漢字的流變與書法欣賞|shufa","七|五柳先生傳|wuliu","八|摩登土產鳳梨酥|fenglisu","九|謝天|xietian","十|貓的天堂|maotiantang","自學|六朝志怪小說選|zhiguai","自學|放天燈是傳統，還是為山林製造更多垃圾？|tiandeng","自學|越南安妮：新移民的歌仔戲人生|anni"],
["一|田園之秋選|tianyuan","二|古詩選|gushi","三|下雨天，真好|xiayutian","語一|語法（上）詞類|cilei","四|愛蓮說|ailian","五|生命中的碎珠|suizhu","六|鳥|niao","語二|語法（下）句子|juxing","七|張釋之執法|zhang","八|找尋失落的水源|shuiyuan","九|一棵開花的樹|kaihua","十|畫的哀傷|huaai","自學|世說新語選：坦腹東床、王藍田食雞子|wanglan","自學|一團人生|yituan","自學|安藤忠雄：孤獨，也要讓夢想開花|anteng"],
["一|運動家的風度|yundongjia","二|木蘭詩|mulan","三|管好舌頭|shetou","語一|應用文：書信、便條|shuxin","四|我所知道的康橋|kangqiao","五|陋室銘|loushi","六|森林最優美的一天|senlin","語二|應用文：題辭、柬帖|tici","七|飛魚|feiyu","八|空城計|kongcheng","九|汨羅江神|miluo","十|科幻極短篇選：深藍的憂鬱、替代死刑|kehuan","自學|唐宋筆記選|biji","自學|面對假訊息，其實我可以這麼做！|jiaxunxi","自學|進軍葛萊美的華人設計師：蕭青陽|xiaoqingyang"],
["一|土|tu","二|詞選：虞美人、南鄉子|cixuan2","三|與921說再見：20年的生命練習題|jiueryi","語文|應用文：對聯|duilian","四|與宋元思書|yusong","五|一家手語餐廳的誕生|shouyu","六|生於憂患死於安樂|youhuan","七|蘇東坡突圍|sudongpo","八|我們的饕餮時代|taotie","九|射鵰英雄傳：智鬥書生|shediao","自學|大明湖|daminghu","自學|有關氣候變遷的難題|qihou","自學|活著，只為病人而生的醫師：范鳳龍|fanfenglong"],
["一|元曲選|qu","二|石滬|shihu2","三|人不可以無癖|wupi","四|鄒忌諷齊王納諫|zouji","五|賈伯斯的人生三堂課|jobs","六|羅密歐與茱麗葉樓臺會|loutaihui","自學|歷代小品文賞讀|xiaopin","自學|來自西方的舶來品：博物館|bowuguan","自學|捍衛性別平權的鬥士：金斯伯格|jinsiboge"]],
"康軒":[
["一|夏夜|xiaye","二|生之歌選|shengzhige","三|吃冰的滋味|chibing","四|差不多先生傳|chabuduo","五|論語選|lunyu","六|那默默的一群|momo","七|兒時記趣|ershi","八|紙船印象|zhichuan","九|下雨天，真好|xiayutian","十|鬧元宵|yuanxiao","語一|標點符號使用法|biaodian","語二|閱讀策略與資料檢索|yuedu"],
["一|傘|san","二|近體詩選|jinti2","三|四種讀書的方法|dushu","四|背影|beiying","五|聲音鐘|shengyinzhong","六|今夜看螢去|kanying","七|記承天夜遊|chengtian","八|音樂家與職籃巨星|yinyuejia","九|謝天|xietian","十|另一個春天|chuntian","語一|文字構造介紹|liushu","語二|字體演變與書法欣賞|shufa"],
["一|小詩選|xiaoshi","二|古體詩選|guti2","三|土芭樂的生存之道|tubale","四|五柳先生傳|wuliu","五|田園之秋選|tianyuan","六|不要放棄你的夢想|mengxiang","七|愛蓮說|ailian","八|鳥|niao","九|我在圖書館的一天|tushuguan","十|拆牆|chaiqiang","語一|語法（上）詞類介紹|cilei","語二|語法（下）句型介紹|juxing"],
["一|一棵開花的樹|kaihua","二|樂府詩選：木蘭詩|mulan","三|情緒是生命的指引|qingxu","四|張釋之執法|zhang","五|我所知道的康橋|kangqiao","六|迷途羔羊：弗氏海豚|haitun","七|陋室銘|loushi","八|成功是失敗之母|chenggong","九|罐頭由來|guantou","十|項鍊|xianglian","語一|書信、便條|shuxin","語二|題辭、柬帖|tici"],
["一|戲李白|xilibai","二|詞選|cixuan3","三|人間好時節|haoshijie","四|生於憂患死於安樂|youhuan","五|以粥養生|zhou","六|獵人|lieren","七|與宋元思書|yusong","八|畫說湖心亭看雪|huxin","九|喂──出來！|wei","語文|對聯|duilian"],
["一|臺灣竹枝詞選|zhuzhici","二|曲選|qu","三|二十年後|ershinian","四|火車與熱氣球|huoche","五|螢火蟲之墓|yinghuo","六|后羿射月|houyi"]],
"南一":[
["一|夏夜|xiaye","二|老師的十二樣見面禮|jianmianli","三|鮭魚產卵，力爭上游|guiyu","四|吃冰的滋味|chibing","五|絕句選|jueju","六|飛翔的舞者|wuzhe","七|牛背上的呀喝|niubei","八|論語選|lunyu","九|紙船印象|zhichuan","閱讀|故鄉的桂花雨|guihua","自學|暑假作業|shujia","自學|茶葉的分類|chaye","自學|值得記憶的小事：日記|riji","語一|標點符號使用法|biaodian","語二|資料檢索與閱讀策略|yuedu"],
["一|視力與偏見|shili","二|背影|beiying","三|土芭樂的生存之道|tubale","四|溪頭的竹子|xitou","五|律詩選|lushi","六|劉墉寓言作品選|liuyong","七|負荷|fuhe","八|兒時記趣|ershi","九|謝天|xietian","閱讀|示愛|shiai","自學|賣油翁|maiyou","自學|食蔥有時|shicong","自學|跨時空的對望：淺談文言文翻譯|fanyi","語一|認識漢字的造字法則|liushu","語二|漢字演變與書法欣賞|shufa"],
["一|新詩選|xinshi","二|五柳先生傳|wuliu","三|生之歌選：一顆珍珠、手的故事|shengzhige","四|我所知道的康橋|kangqiao","五|張釋之執法|zhang","六|蜜蜂的讚美|mifeng","七|差不多先生傳|chabuduo","八|愛蓮說|ailian","九|聲音鐘|shengyinzhong","十|油桐花編織的祕徑|youtong","自學|王藍田食雞子|wanglan","自學|王冕的少年時代|wangmian","自學|指尖上的故事：簡報|jianbao","語一|語法（上）詞類|cilei","語二|語法（下）句型|juxing"],
["一|田園之秋選|tianyuan","二|古詩選|gushi","三|朋友相交|pengyou","四|歲月跟著|suiyue","五|木蘭詩|mulan","六|運動家的風度|yundongjia","七|深藍的憂鬱|shenlan","八|陋室銘|loushi","九|鳥|niao","閱讀|秋之味|qiuzhiwei","自學|為學一首示子姪|weixue","自學|空城計|kongcheng","自學|舌尖上的思路：演講|yanjiang","語一|書信與便條|shuxin","語二|題辭與柬帖|tici"],
["一|臺北‧淡水|taibei","二|詞選|cixuan","三|在錯誤中學習|cuowu","四|黑與白──虎鯨|hujing","五|與宋元思書|yusong","六|人生逆境|nijing","七|余光中詩選|yuguangzhong","八|生於憂患死於安樂|youhuan","九|我的太魯閣|tailuge","自學|定伯賣鬼|dingbo","自學|大明湖|daminghu","自學|知識與表達的盛宴：專題報告|zhuanti","語文|對聯|duilian"],
["一|一棵開花的樹|kaihua","二|曲選|qu","三|人間情分|renjian","四|項鍊|xianglian","五|水神的指引|shuishen","六|常保好奇心|haoqi","自學|湖心亭看雪|huxin","自學|玫瑰樹根|meigui","自學|勤訓|qinxun"]]
};
