// 1問の形: [番号, 問題, 答え, [4択のまちがい3つ](書く問題は null), 解説, 読みがな, 図, 読み上げる英文]
// 番号は学習記録と結びつくので、あとから変えない。追加は新しい番号で末尾に。
addUnit({ test: "2027-01", id: "eng1", subject: "英語", name: "疑問詞で始まる疑問文", items: [
[1, "(   ) is your birthday? — It's May 5.", "When", ["Where", "Who", "What"], "日付を答えているので「いつ」=When。What is your birthday? とは言わない。"],
[2, "(   ) do you live? — I live in Sendai.", "Where", ["When", "What", "Who"], "場所を答えているので「どこに」=Where。"],
[3, "(   ) is that man? — He is Mr. Sato, our new teacher.", "Who", ["Whose", "Where", "When"], "「だれ」=Who。Whose は「だれの」。"],
[4, "(   ) bag is this? — It's mine.", "Whose", ["Who", "Where", "How"], "「だれのかばん」=Whose bag。「私のもの」と持ち主を答えている。"],
[5, "How (   ) books do you have? — I have twenty.", "many", ["much", "old", "long"], "数をたずねるときは How many+名詞の複数形。"],
[6, "How (   ) is this pen? — It's 200 yen.", "much", ["many", "long", "old"], "値段をたずねるときは How much。"],
[7, "(   ) do you go to school? — By bus.", "How", ["Where", "When", "What"], "By bus(バスで)と手段を答えているので「どうやって」=How。"],
[8, "What (   ) do you get up? — At six thirty.", "time", ["day", "many", "date"], "時刻をたずねるときは What time。"],
[9, "(   ) do you like better, dogs or cats? — I like cats better.", "Which", ["Who", "When", "Whose"], "「どちら」=Which。A or B があれば Which を考える。"],
[10, "「あなたは何のスポーツが好きですか」を英語で書くと?", "What sport do you like?", null, "What sports do you like? でも正しい。「何のスポーツ」は離さずに What sport と並べる。What do you like sport? はまちがい。"],
[11, "【並べかえ】「あなたは兄弟が何人いますか」\n( have / how / you / brothers / do / many )?", "How many brothers do you have?", null, "How many のすぐあとに名詞の複数形を置き、そのあとは do you have の順。"],
[12, "下線部が答えになる疑問文を書くと?\nTom plays tennis [in the park].([ ]が下線部)", "Where does Tom play tennis?", null, "場所なので Where。主語が Tom なので does を使い、動詞は play にもどす。"],
[13, "Who plays the piano in your class? に「由美です」と答えると?", "Yumi does.", ["Yumi is.", "Yes, Yumi does.", "Yumi do."], "Who が主語の一般動詞の文には「人+do / does.」で答える。疑問詞の疑問文には Yes / No で答えない。"],
[14, "What day is it today? の答えとして正しいのは?", "It's Friday.", ["It's January 8.", "It's ten o'clock.", "It's sunny."], "What day は曜日。日付をたずねるときは What's the date today?"]
]});

addUnit({ test: "2027-01", id: "eng2", subject: "英語", name: "三単現(Miki plays 〜. の文)", items: [
[1, "Miki (   ) tennis every day.", "plays", ["play", "is play", "do play"], "主語が I と you 以外の単数(三人称単数)で現在の文なら、動詞に s をつける。"],
[2, "My brother and I (   ) soccer after school.", "play", ["plays", "does play", "is play"], "「兄と私」は2人なので複数。s はつかない。"],
[3, "study の三単現の形は?", "studies", ["studys", "studyes", "studis"], "「子音字+y」で終わる語は、y を i に変えて es。play は「母音字+y」なので plays。"],
[4, "go の三単現の形は?", "goes", ["gos", "gose", "goies"], "o, s, x, ch, sh で終わる語は es をつける。"],
[5, "have の三単現の形は?", "has", ["haves", "hases", "haz"], "不規則に変わる。"],
[6, "watch の三単現の形は?", "watches", ["watchs", "watchies", "watchis"], "ch で終わるので es。発音は「ウォッチィズ」のようになる。"],
[7, "(   ) your sister like music? — Yes, she does.", "Does", ["Do", "Is", "Are"], "主語が三人称単数の一般動詞の疑問文は Does で始め、動詞は原形(like)。"],
[8, "Ken (   ) eat natto. He doesn't like it.", "doesn't", ["don't", "isn't", "aren't"], "否定文は doesn't+動詞の原形。"],
[9, "疑問文に書きかえると?\nShe has a dog.", "Does she have a dog?", null, "has を原形 have にもどす。Does she has 〜? はまちがい。"],
[10, "否定文に書きかえると?\nMy father drinks coffee.", "My father doesn't drink coffee.", null, "doesn't のあとは原形なので、drinks の s をとる。does not でもよい。"],
[11, "「私の母は毎朝6時に起きます」を英語で書くと?", "My mother gets up at six every morning.", null, "get に s がつき gets up。時刻の前は at。"],
[12, "まちがいを直すと?\nDoes Tom plays the guitar?", "Does Tom play the guitar?", null, "Does を使ったら、動詞は原形。s は1つの文に1か所だけ、と考えるとよい。"],
[13, "Emi (   ) speak French.(エミはフランス語を話せる)", "can", ["cans", "does can", "is can"], "can は主語が何でも形が変わらず、あとの動詞も原形。speaks にしない。"]
]});

addUnit({ test: "2027-01", id: "eng3", subject: "英語", name: "代名詞の使い方", items: [
[1, "This is Mr. Brown. I like (   ).", "him", ["he", "his", "her"], "動詞のあとは「〜を」の形(目的格)。he - his - him - his。"],
[2, "That is Ms. Green. Do you know (   )?", "her", ["she", "hers", "him"], "she - her - her - hers。「彼女の」と「彼女を」が同じ形。"],
[3, "I have two cats. I love (   ).", "them", ["they", "their", "it"], "2ひきなので複数。they - their - them - theirs。"],
[4, "Ken and I are friends. (   ) play soccer together.", "We", ["They", "Us", "Our"], "「ケンと私」=「私たち」。主語なので We。"],
[5, "Please come with (   ).", "me", ["I", "my", "mine"], "with などの前置詞のあとは目的格。"],
[6, "This isn't your pen. It's (   ).(それは私のものです)", "mine", ["my", "me", "I"], "「私のもの」=mine。my のあとには必ず名詞がくる(my pen)。"],
[7, "The dog is cute. (   ) name is Pochi.", "Its", ["It's", "It", "He's"], "「それの」=Its。It's は It is の短縮形。"],
[8, "Do you and Mike like music? — Yes, (   ) do.", "we", ["they", "you", "he"], "「あなたとマイク」とたずねられたら、答えは「私たち」=we。"],
[9, "Is this bike your sister's? — Yes, it's (   ).", "hers", ["her", "she", "his"], "「彼女のもの」=hers。"],
[10, "we の変化を「〜は・〜の・〜を・〜のもの」の順に書くと?", "we - our - us - ours", null, "声に出しながら書いて覚えよう。"],
[11, "they の変化を「〜は・〜の・〜を・〜のもの」の順に書くと?", "they - their - them - theirs", null, "their のつづりに注意(there は「そこに」)。"],
[12, "「私は彼らをよく知っています」を英語で書くと?", "I know them well.", null, "「彼らを」=them。「よく」=well は文の終わりに置く。"]
]});

addUnit({ test: "2027-01", id: "eng4", subject: "英語", name: "連語・慣用的表現", items: [
[1, "I (   ) up at seven every morning.(起きる)", "get", ["go", "take", "look"], "get up=起きる。go to bed=ねる。"],
[2, "Look (   ) this picture.(この写真を見て)", "at", ["to", "in", "for"], "look at 〜=〜を見る。"],
[3, "I listen (   ) music at home.", "to", ["at", "for", "in"], "listen to 〜=〜を聞く。"],
[4, "I'm good (   ) swimming.(得意だ)", "at", ["in", "for", "to"], "be good at 〜=〜が得意だ。あとに動詞がくるときは〜ing形。"],
[5, "I'm (   ) in Japanese history.(興味がある)", "interested", ["interest", "like", "favorite"], "be interested in 〜=〜に興味がある。"],
[6, "Miki comes (   ) Hokkaido.(出身だ)", "from", ["to", "at", "in"], "come from 〜=〜の出身だ。be from 〜 も同じ意味。"],
[7, "I want (   ) glass of water.(コップ1ぱいの水)", "a", ["an", "the", "two"], "a glass of 〜=コップ1ぱいの〜。温かい飲み物は a cup of 〜。"],
[8, "「〜の世話をする」を英語で書くと?", "take care of 〜", null, "例:I take care of my dog."],
[9, "「たくさんの本」を、a を使って3語+books で書くと?", "a lot of books", null, "a lot of は、数えられる名詞にも数えられない名詞(water など)にも使える。"],
[10, "Thank you very much. への返事として正しいのは?", "You're welcome.", ["That's too bad.", "Here you are.", "Excuse me."], "That's too bad.=お気の毒に。Here you are.=はい、どうぞ。"],
[11, "I have a cold. と言う相手への返事として正しいのは?", "That's too bad.", ["You're welcome.", "Sounds good.", "Here you are."], "have a cold=かぜをひいている。"],
[12, "「テニスをしましょう」を英語で書くと?", "Let's play tennis.", null, "Let's+動詞の原形。答え方は Yes, let's. / No, let's not. など。"],
[13, "(   ) about playing soccer? — Sounds good!(〜するのはどう)", "How", ["Who", "When", "Where"], "How about 〜ing?=〜するのはどうですか。What about 〜? も同じように使える。"]
]});

addUnit({ test: "2027-01", id: "eng5", subject: "英語", name: "リスニング", items: [
[1, "英文を聞いて答えよう。ケンが起きる時刻は?", "6時30分", ["6時13分", "7時30分", "6時"], "gets up at six thirty。thirty(30)と thirteen(13)の聞き分けに注意。", "", "", "Ken gets up at six thirty every morning. He has breakfast at seven."],
[2, "英文を聞いて答えよう。ユミが土曜日にすることは?", "ピアノをひく", ["テニスをする", "本を読む", "料理をする"], "テニスは日曜日。曜日をメモしながら聞こう。", "", "", "Yumi plays the piano on Saturdays. On Sundays, she plays tennis with her brother."],
[3, "英文を聞いて答えよう。トムが学校へ行く方法は?", "自転車", ["バス", "電車", "徒歩"], "バスで行くのはお姉さん(妹さん)。だれの話かを聞き分ける。", "", "", "Tom goes to school by bike. His sister goes to school by bus."],
[4, "質問を聞いて、正しい答えを選ぼう。", "It's under the desk.", ["It's mine.", "It's Monday.", "It's 500 yen."], "最初の疑問詞 Where を聞き取る。", "", "", "Where is your bag?"],
[5, "質問を聞いて、正しい答えを選ぼう。", "It's my father's.", ["He's my father.", "It's by the door.", "It's new."], "Whose(だれの)なので持ち主を答える。Who's との区別に注意。", "", "", "Whose car is this?"],
[6, "質問を聞いて、正しい答えを選ぼう。", "Yes, he does.", ["Yes, he is.", "Yes, I do.", "No, she doesn't."], "Does で聞かれたら does で答える。your brother は he。", "", "", "Does your brother like baseball?"],
[7, "英文を聞いて答えよう。リサが飼っている動物は?", "犬1ぴきとねこ2ひき", ["犬2ひきとねこ1ぴき", "犬2ひきとねこ2ひき", "ねこ2ひきだけ"], "a dog and two cats。数と動物を組にして聞き取る。", "", "", "Lisa has a dog and two cats. She takes care of them every day."],
[8, "英文を聞いて答えよう。ブラウン先生について正しいのは?", "カナダ出身で、英語を教えている", ["カナダ出身で、理科を教えている", "オーストラリア出身で、英語を教えている", "オーストラリア出身で、理科を教えている"], "comes from Canada と teaches English を聞き取る。", "", "", "Mr. Brown comes from Canada. He teaches English at our school. He is interested in Japanese food."]
]});
