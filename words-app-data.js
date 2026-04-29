  const ALL_WORDS = {
    daily: [
      { level:"very-easy", word:"apple", phonetic:"/ˈæp.əl/", meaning:"苹果", example:"I eat an apple every morning.", exampleCn:"我每天早上吃一个苹果。", quiz:["apple","orange","bread","water"] },
      { level:"very-easy", word:"book", phonetic:"/bʊk/", meaning:"书", example:"This book is very interesting.", exampleCn:"这本书很有趣。", quiz:["pen","book","bag","table"] },
      { level:"very-easy", word:"chair", phonetic:"/tʃeə(r)/", meaning:"椅子", example:"Please sit on the chair.", exampleCn:"请坐在椅子上。", quiz:["window","chair","shoe","phone"] },
      { level:"very-easy", word:"dog", phonetic:"/dɒɡ/", meaning:"狗", example:"The dog is sleeping near the door.", exampleCn:"那只狗正在门边睡觉。", quiz:["cat","dog","bird","fish"] },
      { level:"very-easy", word:"egg", phonetic:"/eɡ/", meaning:"鸡蛋", example:"She cooked an egg for breakfast.", exampleCn:"她早餐煮了一个鸡蛋。", quiz:["rice","egg","tea","soup"] },
      { level:"very-easy", word:"family", phonetic:"/ˈfæm.əl.i/", meaning:"家庭，家人", example:"My family lives in Canberra.", exampleCn:"我的家人住在堪培拉。", quiz:["family","office","garden","hotel"] },
      { level:"very-easy", word:"green", phonetic:"/ɡriːn/", meaning:"绿色的", example:"The tree leaves are green in spring.", exampleCn:"春天树叶是绿色的。", quiz:["green","short","happy","quick"] },
      { level:"very-easy", word:"house", phonetic:"/haʊs/", meaning:"房子", example:"Their house is close to the park.", exampleCn:"他们的房子离公园很近。", quiz:["house","street","shop","class"] },
      { level:"very-easy", word:"milk", phonetic:"/mɪlk/", meaning:"牛奶", example:"He drinks milk before bed.", exampleCn:"他睡前喝牛奶。", quiz:["milk","juice","cake","salt"] },
      { level:"very-easy", word:"school", phonetic:"/skuːl/", meaning:"学校", example:"The children walk to school together.", exampleCn:"孩子们一起走路去学校。", quiz:["library","school","market","station"] },
      { level:"very-easy", word:"table", phonetic:"/ˈteɪ.bəl/", meaning:"桌子", example:"Your keys are on the table.", exampleCn:"你的钥匙在桌子上。", quiz:["plate","table","floor","wall"] },
      { level:"very-easy", word:"water", phonetic:"/ˈwɔː.tə(r)/", meaning:"水", example:"Please drink more water in summer.", exampleCn:"夏天请多喝水。", quiz:["coffee","water","sugar","bread"] },
      { level:"very-easy", word:"friend", phonetic:"/frend/", meaning:"朋友", example:"My friend helped me with my homework.", exampleCn:"我的朋友帮我做作业。", quiz:["friend","doctor","driver","farmer"] },
      { level:"very-easy", word:"happy", phonetic:"/ˈhæp.i/", meaning:"开心的", example:"She looks happy today.", exampleCn:"她今天看起来很开心。", quiz:["hungry","happy","noisy","late"] },
      { level:"very-easy", word:"phone", phonetic:"/fəʊn/", meaning:"电话，手机", example:"I left my phone in the car.", exampleCn:"我把手机落在车里了。", quiz:["phone","watch","ticket","bottle"] },
      { level:"very-easy", word:"sun", phonetic:"/sʌn/", meaning:"太阳", example:"The sun is bright this afternoon.", exampleCn:"今天下午阳光很明亮。", quiz:["moon","sun","rain","cloud"] },
      { level:"very-easy", word:"teacher", phonetic:"/ˈtiː.tʃə(r)/", meaning:"老师", example:"Our teacher is kind and patient.", exampleCn:"我们的老师很亲切也很有耐心。", quiz:["teacher","pilot","cook","nurse"] },
      { level:"very-easy", word:"window", phonetic:"/ˈwɪn.dəʊ/", meaning:"窗户", example:"Please open the window.", exampleCn:"请把窗户打开。", quiz:["door","window","mirror","drawer"] },
      { level:"very-easy", word:"bread", phonetic:"/bred/", meaning:"面包", example:"We bought fresh bread this morning.", exampleCn:"我们今天早上买了新鲜面包。", quiz:["bread","apple","cheese","tea"] },
      { level:"very-easy", word:"morning", phonetic:"/ˈmɔː.nɪŋ/", meaning:"早晨", example:"I go for a walk every morning.", exampleCn:"我每天早晨都去散步。", quiz:["evening","morning","night","weekend"] },
      { level:"very-easy", word:"bathroom", phonetic:"/ˈbɑːθ.ruːm/", meaning:"浴室，卫生间", example:"The bathroom light is still on.", exampleCn:"浴室的灯还亮着。", quiz:["kitchen","bathroom","garden","office"] },
      { level:"very-easy", word:"bus", phonetic:"/bʌs/", meaning:"公交车", example:"I take the bus to work every day.", exampleCn:"我每天坐公交车去上班。", quiz:["taxi","train","bus","bike"] },
      { level:"very-easy", word:"coffee", phonetic:"/ˈkɒf.i/", meaning:"咖啡", example:"He makes coffee before starting work.", exampleCn:"他开始工作前会先煮咖啡。", quiz:["coffee","soup","juice","rice"] },
      { level:"very-easy", word:"dinner", phonetic:"/ˈdɪn.ə(r)/", meaning:"晚餐", example:"We usually have dinner at seven.", exampleCn:"我们通常七点吃晚饭。", quiz:["breakfast","dinner","dessert","snack"] },
      { level:"very-easy", word:"door", phonetic:"/dɔː(r)/", meaning:"门", example:"Please close the door quietly.", exampleCn:"请轻轻把门关上。", quiz:["wall","floor","door","roof"] },
      { level:"very-easy", word:"doctor", phonetic:"/ˈdɒk.tə(r)/", meaning:"医生", example:"The doctor asked me to rest for two days.", exampleCn:"医生让我休息两天。", quiz:["doctor","teacher","driver","waiter"] },
      { level:"very-easy", word:"fever", phonetic:"/ˈfiː.və(r)/", meaning:"发烧", example:"She stayed home because she had a fever.", exampleCn:"她因为发烧待在家里。", quiz:["fever","tooth","sleep","break"] },
      { level:"very-easy", word:"shop", phonetic:"/ʃɒp/", meaning:"商店", example:"There is a small shop near my home.", exampleCn:"我家附近有一家小商店。", quiz:["shop","bank","school","hotel"] },
      { level:"very-easy", word:"tired", phonetic:"/taɪəd/", meaning:"疲惫的", example:"I feel tired after a long day.", exampleCn:"忙了一整天后我觉得很累。", quiz:["tired","hungry","angry","ready"] },
      { level:"very-easy", word:"umbrella", phonetic:"/ʌmˈbrel.ə/", meaning:"雨伞", example:"Take an umbrella because it might rain.", exampleCn:"带把伞吧，因为可能会下雨。", quiz:["umbrella","wallet","towel","ticket"] },

      { level:"easy", word:"appointment", phonetic:"/əˈpɔɪnt.mənt/", meaning:"预约", example:"I have a dentist appointment at three.", exampleCn:"我三点有个牙医预约。", quiz:["appointment","celebration","accident","meeting"] },
      { level:"easy", word:"borrow", phonetic:"/ˈbɒr.əʊ/", meaning:"借入", example:"Can I borrow your umbrella today?", exampleCn:"我今天可以借一下你的雨伞吗？", quiz:["borrow","break","return","clean"] },
      { level:"easy", word:"traffic", phonetic:"/ˈtræf.ɪk/", meaning:"交通，车流", example:"Traffic is always heavy after work.", exampleCn:"下班后交通总是很拥堵。", quiz:["traffic","service","weather","business"] },
      { level:"easy", word:"market", phonetic:"/ˈmɑː.kɪt/", meaning:"市场", example:"We bought vegetables at the market.", exampleCn:"我们在市场买了蔬菜。", quiz:["museum","market","bridge","campus"] },
      { level:"easy", word:"travel", phonetic:"/ˈtræv.əl/", meaning:"旅行", example:"They love to travel during holidays.", exampleCn:"他们喜欢在假期旅行。", quiz:["travel","argue","borrow","invite"] },
      { level:"easy", word:"clean", phonetic:"/kliːn/", meaning:"打扫；干净的", example:"Please clean your room before dinner.", exampleCn:"晚饭前请打扫你的房间。", quiz:["clean","visit","order","guess"] },
      { level:"easy", word:"busy", phonetic:"/ˈbɪz.i/", meaning:"忙碌的", example:"I am busy this week because of work.", exampleCn:"我这周因为工作很忙。", quiz:["busy","empty","cheap","quiet"] },
      { level:"easy", word:"ticket", phonetic:"/ˈtɪk.ɪt/", meaning:"票", example:"Did you book the train ticket online?", exampleCn:"你在网上订火车票了吗？", quiz:["wallet","ticket","poster","camera"] },
      { level:"easy", word:"holiday", phonetic:"/ˈhɒl.ə.deɪ/", meaning:"假期", example:"We are planning a holiday by the sea.", exampleCn:"我们正在计划一个海边假期。", quiz:["holiday","meeting","lesson","problem"] },
      { level:"easy", word:"message", phonetic:"/ˈmes.ɪdʒ/", meaning:"信息，消息", example:"She sent me a message last night.", exampleCn:"她昨晚给我发了一条消息。", quiz:["message","medicine","garage","package"] },
      { level:"easy", word:"kitchen", phonetic:"/ˈkɪtʃ.ɪn/", meaning:"厨房", example:"My mother is cooking in the kitchen.", exampleCn:"我妈妈正在厨房做饭。", quiz:["garden","kitchen","balcony","office"] },
      { level:"easy", word:"invite", phonetic:"/ɪnˈvaɪt/", meaning:"邀请", example:"We would like to invite you to dinner.", exampleCn:"我们想邀请你一起吃晚饭。", quiz:["invite","explain","repair","collect"] },
      { level:"easy", word:"station", phonetic:"/ˈsteɪ.ʃən/", meaning:"车站", example:"Let us meet at the bus station.", exampleCn:"我们在公交车站见吧。", quiz:["station","village","airport","garden"] },
      { level:"easy", word:"practice", phonetic:"/ˈpræk.tɪs/", meaning:"练习", example:"You need more practice to improve speaking.", exampleCn:"你需要更多练习来提高口语。", quiz:["practice","silence","support","culture"] },
      { level:"easy", word:"answer", phonetic:"/ˈɑːn.sə(r)/", meaning:"回答；答案", example:"He knew the answer immediately.", exampleCn:"他立刻就知道答案了。", quiz:["answer","effort","chance","corner"] },
      { level:"easy", word:"breakfast", phonetic:"/ˈbrek.fəst/", meaning:"早餐", example:"She usually has toast for breakfast.", exampleCn:"她早餐通常吃吐司。", quiz:["breakfast","lunch","snack","supper"] },
      { level:"easy", word:"healthy", phonetic:"/ˈhel.θi/", meaning:"健康的", example:"Walking every day is a healthy habit.", exampleCn:"每天走路是个健康习惯。", quiz:["healthy","sleepy","angry","lonely"] },
      { level:"easy", word:"weekend", phonetic:"/ˌwiːkˈend/", meaning:"周末", example:"We often visit friends on the weekend.", exampleCn:"我们经常在周末拜访朋友。", quiz:["month","season","weekend","holiday"] },
      { level:"easy", word:"office", phonetic:"/ˈɒf.ɪs/", meaning:"办公室", example:"Her office is on the second floor.", exampleCn:"她的办公室在二楼。", quiz:["office","museum","bakery","theatre"] },
      { level:"easy", word:"delicious", phonetic:"/dɪˈlɪʃ.əs/", meaning:"美味的", example:"The soup smells delicious.", exampleCn:"这汤闻起来很香。", quiz:["delicious","dangerous","serious","famous"] },
      { level:"easy", word:"grocery", phonetic:"/ˈɡrəʊ.sər.i/", meaning:"食品杂货", example:"I need to buy some groceries after work.", exampleCn:"我下班后需要买些日用品和食物。", quiz:["grocery","garage","luggage","traffic"] },
      { level:"easy", word:"laundry", phonetic:"/ˈlɔːn.dri/", meaning:"要洗的衣物；洗衣", example:"I do the laundry every Sunday evening.", exampleCn:"我每周日晚上洗衣服。", quiz:["laundry","journey","battery","country"] },
      { level:"easy", word:"medicine", phonetic:"/ˈmed.ɪ.sɪn/", meaning:"药", example:"Take your medicine after dinner.", exampleCn:"晚饭后吃药。", quiz:["medicine","message","manager","meeting"] },
      { level:"easy", word:"neighbor", phonetic:"/ˈneɪ.bə(r)/", meaning:"邻居", example:"Our neighbor gave us some fresh oranges.", exampleCn:"我们的邻居送了我们一些新鲜橙子。", quiz:["neighbor","manager","passenger","customer"] },
      { level:"easy", word:"pharmacy", phonetic:"/ˈfɑː.mə.si/", meaning:"药店", example:"The pharmacy is open until nine tonight.", exampleCn:"这家药店今晚营业到九点。", quiz:["pharmacy","factory","gallery","library"] },
      { level:"easy", word:"receipt", phonetic:"/rɪˈsiːt/", meaning:"收据，小票", example:"Please keep the receipt in case you need a refund.", exampleCn:"请保留小票，以防你需要退款。", quiz:["receipt","request","respect","result"] },
      { level:"easy", word:"schedule", phonetic:"/ˈʃed.juːl/", meaning:"日程安排", example:"My schedule is full this afternoon.", exampleCn:"我今天下午的安排很满。", quiz:["schedule","signal","sandwich","service"] },
      { level:"easy", word:"shower", phonetic:"/ˈʃaʊ.ə(r)/", meaning:"淋浴；洗澡", example:"She takes a quick shower before bed.", exampleCn:"她睡前会快速洗个澡。", quiz:["shower","drawer","flower","pillow"] },
      { level:"easy", word:"wallet", phonetic:"/ˈwɒl.ɪt/", meaning:"钱包", example:"I cannot find my wallet in my bag.", exampleCn:"我在包里找不到我的钱包。", quiz:["wallet","bucket","blanket","packet"] },
      { level:"easy", word:"change", phonetic:"/tʃeɪndʒ/", meaning:"零钱；改变", example:"Do you have any small change for the bus?", exampleCn:"你有坐公交用的零钱吗？", quiz:["change","charge","chance","choice"] },

      { level:"medium", word:"decision", phonetic:"/dɪˈsɪʒ.ən/", meaning:"决定", example:"It was a difficult decision to make.", exampleCn:"那是一个很难做出的决定。", quiz:["decision","direction","discussion","difference"] },
      { level:"medium", word:"improve", phonetic:"/ɪmˈpruːv/", meaning:"提高，改善", example:"Reading daily can improve your vocabulary.", exampleCn:"每天阅读可以提高你的词汇量。", quiz:["improve","include","imagine","invent"] },
      { level:"medium", word:"environment", phonetic:"/ɪnˈvaɪ.rən.mənt/", meaning:"环境", example:"We should protect the natural environment.", exampleCn:"我们应该保护自然环境。", quiz:["environment","equipment","encouragement","entertainment"] },
      { level:"medium", word:"experience", phonetic:"/ɪkˈspɪə.ri.əns/", meaning:"经验；经历", example:"Working abroad was a valuable experience.", exampleCn:"在国外工作是一段宝贵的经历。", quiz:["experience","attention","technology","condition"] },
      { level:"medium", word:"comfortable", phonetic:"/ˈkʌm.fə.tə.bəl/", meaning:"舒适的", example:"These shoes are comfortable for walking.", exampleCn:"这双鞋走路很舒服。", quiz:["comfortable","available","beautiful","dangerous"] },
      { level:"medium", word:"arrange", phonetic:"/əˈreɪndʒ/", meaning:"安排", example:"We need to arrange a meeting with the client.", exampleCn:"我们需要安排一次和客户的会议。", quiz:["arrange","compare","examine","protect"] },
      { level:"medium", word:"quality", phonetic:"/ˈkwɒl.ə.ti/", meaning:"质量", example:"This shop is known for good quality products.", exampleCn:"这家店以高质量产品闻名。", quiz:["quality","quantity","activity","ability"] },
      { level:"medium", word:"available", phonetic:"/əˈveɪ.lə.bəl/", meaning:"有空的；可获得的", example:"The manager is not available this afternoon.", exampleCn:"经理今天下午没空。", quiz:["available","acceptable","comfortable","responsible"] },
      { level:"medium", word:"support", phonetic:"/səˈpɔːt/", meaning:"支持", example:"My parents always support my choices.", exampleCn:"我父母总是支持我的选择。", quiz:["support","supply","survive","suggest"] },
      { level:"medium", word:"suggest", phonetic:"/səˈdʒest/", meaning:"建议", example:"She suggested taking the earlier train.", exampleCn:"她建议坐更早那班火车。", quiz:["suggest","suffer","supply","separate"] },
      { level:"medium", word:"include", phonetic:"/ɪnˈkluːd/", meaning:"包括", example:"The price includes breakfast and dinner.", exampleCn:"这个价格包含早餐和晚餐。", quiz:["include","increase","improve","inform"] },
      { level:"medium", word:"prepare", phonetic:"/prɪˈpeə(r)/", meaning:"准备", example:"She is preparing for an important interview.", exampleCn:"她正在为一次重要面试做准备。", quiz:["prepare","prevent","provide","perform"] },
      { level:"medium", word:"community", phonetic:"/kəˈmjuː.nə.ti/", meaning:"社区", example:"The new library benefits the whole community.", exampleCn:"这座新图书馆让整个社区受益。", quiz:["community","company","committee","communication"] },
      { level:"medium", word:"discover", phonetic:"/dɪˈskʌv.ə(r)/", meaning:"发现", example:"Tourists come here to discover local culture.", exampleCn:"游客来这里发现本地文化。", quiz:["discover","deliver","describe","develop"] },
      { level:"medium", word:"balance", phonetic:"/ˈbæl.əns/", meaning:"平衡", example:"It is hard to balance work and study.", exampleCn:"平衡工作和学习并不容易。", quiz:["balance","border","benefit","budget"] },
      { level:"medium", word:"patient", phonetic:"/ˈpeɪ.ʃənt/", meaning:"有耐心的", example:"You need to be patient with children.", exampleCn:"你需要对孩子有耐心。", quiz:["patient","pleasant","powerful","popular"] },
      { level:"medium", word:"immediately", phonetic:"/ɪˈmiː.di.ət.li/", meaning:"立刻", example:"Please call me immediately if there is a problem.", exampleCn:"如果有问题请立刻打给我。", quiz:["immediately","gradually","finally","recently"] },
      { level:"medium", word:"opportunity", phonetic:"/ˌɒp.əˈtʃuː.nə.ti/", meaning:"机会", example:"Studying abroad gave her a great opportunity.", exampleCn:"出国学习给了她一个很好的机会。", quiz:["opportunity","difficulty","responsibility","possibility"] },
      { level:"medium", word:"although", phonetic:"/ɔːlˈðəʊ/", meaning:"虽然", example:"Although it was raining, we still went out.", exampleCn:"虽然下雨了，我们还是出门了。", quiz:["although","because","unless","therefore"] },
      { level:"medium", word:"reduce", phonetic:"/rɪˈdjuːs/", meaning:"减少", example:"We should reduce food waste at home.", exampleCn:"我们应该减少家里的食物浪费。", quiz:["reduce","return","repeat","relax"] },
      { level:"medium", word:"commute", phonetic:"/kəˈmjuːt/", meaning:"通勤", example:"My daily commute takes about forty minutes.", exampleCn:"我每天通勤大约要四十分钟。", quiz:["commute","collect","compare","complain"] },
      { level:"medium", word:"delivery", phonetic:"/dɪˈlɪv.ər.i/", meaning:"配送，外送", example:"The grocery delivery arrived before noon.", exampleCn:"杂货配送在中午前送到了。", quiz:["delivery","decision","discovery","direction"] },
      { level:"medium", word:"organize", phonetic:"/ˈɔː.ɡə.naɪz/", meaning:"整理；安排", example:"I need to organize my desk before the meeting.", exampleCn:"开会前我得整理一下桌面。", quiz:["organize","observe","operate","obtain"] },
      { level:"medium", word:"payment", phonetic:"/ˈpeɪ.mənt/", meaning:"付款", example:"You can make the payment by card or cash.", exampleCn:"你可以刷卡或现金付款。", quiz:["payment","promise","package","project"] },
      { level:"medium", word:"prefer", phonetic:"/prɪˈfɜː(r)/", meaning:"更喜欢", example:"I prefer tea when the weather is cold.", exampleCn:"天气冷的时候我更喜欢喝茶。", quiz:["prefer","prevent","pretend","predict"] },
      { level:"medium", word:"remind", phonetic:"/rɪˈmaɪnd/", meaning:"提醒", example:"Please remind me to call Mum tonight.", exampleCn:"请提醒我今晚给妈妈打电话。", quiz:["remind","return","repair","replace"] },
      { level:"medium", word:"replace", phonetic:"/rɪˈpleɪs/", meaning:"更换，替换", example:"It is time to replace the old batteries.", exampleCn:"该换掉旧电池了。", quiz:["replace","reduce","receive","respect"] },
      { level:"medium", word:"routine", phonetic:"/ruːˈtiːn/", meaning:"日常惯例", example:"Exercise is part of her morning routine.", exampleCn:"锻炼是她晨间日常的一部分。", quiz:["routine","receipt","review","reason"] },

      { level:"hard", word:"efficient", phonetic:"/ɪˈfɪʃ.ənt/", meaning:"高效的", example:"A good system makes the team more efficient.", exampleCn:"一个好的系统让团队更高效。", quiz:["efficient","different","intelligent","important"] },
      { level:"hard", word:"encourage", phonetic:"/ɪnˈkʌr.ɪdʒ/", meaning:"鼓励", example:"Teachers should encourage students to ask questions.", exampleCn:"老师应该鼓励学生提问。", quiz:["encourage","educate","examine","employ"] },
      { level:"hard", word:"flexible", phonetic:"/ˈflek.sə.bəl/", meaning:"灵活的", example:"Remote work offers a more flexible schedule.", exampleCn:"远程工作提供了更灵活的时间安排。", quiz:["flexible","possible","suitable","valuable"] },
      { level:"hard", word:"essential", phonetic:"/ɪˈsen.ʃəl/", meaning:"必要的，关键的", example:"Sleep is essential for good health.", exampleCn:"睡眠对健康至关重要。", quiz:["essential","traditional","additional","chemical"] },
      { level:"hard", word:"maintain", phonetic:"/meɪnˈteɪn/", meaning:"维持，保持", example:"It is important to maintain a healthy lifestyle.", exampleCn:"保持健康的生活方式很重要。", quiz:["maintain","measure","mention","manage"] },
      { level:"hard", word:"participate", phonetic:"/pɑːˈtɪs.ɪ.peɪt/", meaning:"参加", example:"Many students participated in the science fair.", exampleCn:"很多学生参加了科学展。", quiz:["participate","communicate","concentrate","celebrate"] },
      { level:"hard", word:"particular", phonetic:"/pəˈtɪk.jə.lə(r)/", meaning:"特定的，特别的", example:"Is there any particular reason for the change?", exampleCn:"这次改变有什么特别的原因吗？", quiz:["particular","practical","personal","popular"] },
      { level:"hard", word:"recommend", phonetic:"/ˌrek.əˈmend/", meaning:"推荐", example:"Can you recommend a good restaurant nearby?", exampleCn:"你能推荐一家附近不错的餐厅吗？", quiz:["recommend","remember","recognize","record"] },
      { level:"hard", word:"responsible", phonetic:"/rɪˈspɒn.sə.bəl/", meaning:"负责的", example:"She is responsible for managing the project.", exampleCn:"她负责管理这个项目。", quiz:["responsible","reasonable","available","sensitive"] },
      { level:"hard", word:"convenient", phonetic:"/kənˈviː.ni.ənt/", meaning:"方便的", example:"Online payment is convenient for many people.", exampleCn:"在线支付对很多人来说很方便。", quiz:["convenient","confident","important","different"] },
      { level:"hard", word:"independent", phonetic:"/ˌɪn.dɪˈpen.dənt/", meaning:"独立的", example:"Young adults want to be financially independent.", exampleCn:"年轻人想实现经济独立。", quiz:["independent","interesting","impatient","immediate"] },
      { level:"hard", word:"communication", phonetic:"/kəˌmjuː.nɪˈkeɪ.ʃən/", meaning:"沟通", example:"Good communication improves teamwork.", exampleCn:"良好的沟通会提升团队合作。", quiz:["communication","competition","conversation","celebration"] },
      { level:"hard", word:"confident", phonetic:"/ˈkɒn.fɪ.dənt/", meaning:"自信的", example:"She felt confident before the presentation.", exampleCn:"她在演讲前感到很自信。", quiz:["confident","careful","curious","correct"] },
      { level:"hard", word:"challenge", phonetic:"/ˈtʃæl.ɪndʒ/", meaning:"挑战", example:"Learning a new language is a rewarding challenge.", exampleCn:"学习一门新语言是一项有收获的挑战。", quiz:["challenge","change","chance","chapter"] },
      { level:"hard", word:"develop", phonetic:"/dɪˈvel.əp/", meaning:"发展；培养", example:"Reading helps children develop imagination.", exampleCn:"阅读帮助孩子发展想象力。", quiz:["develop","deliver","depend","design"] },
      { level:"hard", word:"impressive", phonetic:"/ɪmˈpres.ɪv/", meaning:"令人印象深刻的", example:"Her portfolio is really impressive.", exampleCn:"她的作品集真的很令人印象深刻。", quiz:["impressive","expensive","effective","creative"] },
      { level:"hard", word:"familiar", phonetic:"/fəˈmɪl.i.ə(r)/", meaning:"熟悉的", example:"The song sounds familiar to me.", exampleCn:"这首歌听起来很熟悉。", quiz:["familiar","formal","popular","regular"] },
      { level:"hard", word:"consider", phonetic:"/kənˈsɪd.ə(r)/", meaning:"考虑", example:"We need to consider all the options carefully.", exampleCn:"我们需要仔细考虑所有选项。", quiz:["consider","compare","collect","connect"] },
      { level:"hard", word:"achieve", phonetic:"/əˈtʃiːv/", meaning:"实现，达到", example:"You can achieve your goals with steady effort.", exampleCn:"只要持续努力，你就能实现目标。", quiz:["achieve","attempt","announce","arrive"] },
      { level:"hard", word:"professional", phonetic:"/prəˈfeʃ.ən.əl/", meaning:"专业的；职业的", example:"She gave a professional response to the client.", exampleCn:"她给客户做出了专业的回应。", quiz:["professional","personal","practical","powerful"] },
      { level:"hard", word:"dependable", phonetic:"/dɪˈpen.də.bəl/", meaning:"可靠的", example:"She is dependable, so everyone trusts her with keys.", exampleCn:"她很可靠，所以大家都放心把钥匙交给她。", quiz:["dependable","desirable","detectable","defendable"] },
      { level:"hard", word:"frustrated", phonetic:"/frʌˈstreɪ.tɪd/", meaning:"沮丧的，懊恼的", example:"He felt frustrated when the app stopped working.", exampleCn:"当应用突然不能用时，他感到很沮丧。", quiz:["frustrated","fascinated","fortunate","featured"] },
      { level:"hard", word:"hesitate", phonetic:"/ˈhez.ɪ.teɪt/", meaning:"犹豫", example:"Do not hesitate to ask for help at the counter.", exampleCn:"在柜台需要帮助时不要犹豫开口。", quiz:["hesitate","imitate","indicate","illustrate"] },
      { level:"hard", word:"necessary", phonetic:"/ˈnes.ə.ser.i/", meaning:"必要的", example:"It is necessary to carry an ID when you travel.", exampleCn:"出行时带身份证件是有必要的。", quiz:["necessary","temporary","ordinary","secondary"] },
      { level:"hard", word:"responsive", phonetic:"/rɪˈspɒn.sɪv/", meaning:"反应迅速的；响应积极的", example:"The support team was responsive when I reported the problem.", exampleCn:"我反馈问题时，客服团队响应很快。", quiz:["responsive","responsible","respective","reflective"] },
      { level:"hard", word:"suitable", phonetic:"/ˈsuː.tə.bəl/", meaning:"合适的", example:"These shoes are suitable for rainy weather.", exampleCn:"这双鞋适合雨天穿。", quiz:["suitable","valuable","comfortable","possible"] },
      { level:"hard", word:"temporary", phonetic:"/ˈtem.pər.ər.i/", meaning:"临时的", example:"This card gives you temporary access to the building.", exampleCn:"这张卡给你临时进入大楼的权限。", quiz:["temporary","traditional","territorial","technical"] },
      { level:"hard", word:"urgent", phonetic:"/ˈɜː.dʒənt/", meaning:"紧急的", example:"I need to reply to this urgent email before lunch.", exampleCn:"我得在午饭前回复这封紧急邮件。", quiz:["urgent","regular","formal","pleasant"] },
      { level:"very-easy", word:"hello", phonetic:"/həˈləʊ/", meaning:"你好", example:"Hello, this is Anna speaking.", exampleCn:"你好，我是 Anna。", quiz:["hello","window","water","family"] },
      { level:"very-easy", word:"sorry", phonetic:"/ˈsɒr.i/", meaning:"抱歉", example:"Sorry, I cannot hear you clearly.", exampleCn:"抱歉，我听不太清楚。", quiz:["sorry","happy","school","bread"] },
      { level:"very-easy", word:"okay", phonetic:"/əʊˈkeɪ/", meaning:"好的；可以", example:"Okay, I will meet you outside.", exampleCn:"好的，我会在外面见你。", quiz:["okay","apple","green","chair"] },
      { level:"very-easy", word:"today", phonetic:"/təˈdeɪ/", meaning:"今天", example:"I am busy today but free tomorrow.", exampleCn:"我今天很忙，但明天有空。", quiz:["today","doctor","coffee","window"] },
      { level:"very-easy", word:"tomorrow", phonetic:"/təˈmɒr.əʊ/", meaning:"明天", example:"We have an appointment tomorrow morning.", exampleCn:"我们明天早上有个预约。", quiz:["tomorrow","family","table","teacher"] },
      { level:"very-easy", word:"now", phonetic:"/naʊ/", meaning:"现在", example:"Please come here now.", exampleCn:"请现在过来。", quiz:["now","milk","phone","bread"] },
      { level:"very-easy", word:"help", phonetic:"/help/", meaning:"帮助", example:"I need help with this form.", exampleCn:"我需要帮忙填写这张表。", quiz:["help","friend","apple","water"] },
      { level:"very-easy", word:"sad", phonetic:"/sæd/", meaning:"难过的", example:"She felt sad after the call.", exampleCn:"打完电话后她很难过。", quiz:["sad","sun","book","door"] },
      { level:"very-easy", word:"angry", phonetic:"/ˈæŋ.ɡri/", meaning:"生气的", example:"He sounded angry on the phone.", exampleCn:"他在电话里听起来很生气。", quiz:["angry","house","school","water"] },
      { level:"very-easy", word:"early", phonetic:"/ˈɜː.li/", meaning:"早的；提前", example:"I got to the station early.", exampleCn:"我提早到了车站。", quiz:["early","teacher","window","bread"] },
      { level:"very-easy", word:"Hey", phonetic:"/heɪ/", meaning:"嘿；嗨", example:"Hey, are you free after work today?", exampleCn:"嘿，你今天下班后有空吗？", quiz:["Hey","Wait","Fine","Soon"] },
      { level:"easy", word:"Long time no see", phonetic:"/lɒŋ taɪm nəʊ siː/", meaning:"好久不见", example:"Long time no see, how have you been?", exampleCn:"好久不见，你最近怎么样？", quiz:["Long time no see","Take your time","No worries","See you soon"] },
      { level:"easy", word:"I agree", phonetic:"/aɪ əˈɡriː/", meaning:"我同意", example:"I agree with your idea about taking the earlier train.", exampleCn:"我同意你关于坐更早那班火车的想法。", quiz:["I agree","I forgot","I promise","I wonder"] },
      { level:"medium", word:"That makes sense", phonetic:"/ðæt meɪks sens/", meaning:"这有道理", example:"That makes sense, so let us try it your way.", exampleCn:"这有道理，那我们就按你的方式试试。", quiz:["That makes sense","That is enough","That feels cold","That looks busy"] },
      { level:"medium", word:"I'd rather not", phonetic:"/aɪd ˈrɑː.ðə nɒt/", meaning:"我还是不想", example:"I'd rather not go out tonight because I am tired.", exampleCn:"我今晚还是不想出门，因为我累了。", quiz:["I'd rather not","I will be there","I do not know","I have no idea"] },
      { level:"easy", word:"Let's catch up", phonetic:"/lets kætʃ ʌp/", meaning:"我们找时间聚一聚", example:"Let us catch up over coffee this weekend.", exampleCn:"这个周末我们一起喝咖啡聊聊吧。", quiz:["Let's catch up","Let's slow down","Let's turn back","Let's wait here"] },
      { level:"easy", word:"How's it going?", phonetic:"/haʊz ɪt ˈɡəʊ.ɪŋ/", meaning:"最近怎么样？", example:"How's it going? I have not seen you all week.", exampleCn:"最近怎么样？我一整周都没见到你。", quiz:["How's it going?","What is your name?","Where is the bus?","Why are you here?"] },
      { level:"easy", word:"Nice to meet you", phonetic:"/naɪs tə miːt juː/", meaning:"很高兴认识你", example:"Nice to meet you, I am Emma from the design team.", exampleCn:"很高兴认识你，我是设计团队的 Emma。", quiz:["Nice to meet you","Good luck to you","Take care of it","Try to be calm"] },
      { level:"very-easy", word:"excited", phonetic:"/ɪkˈsaɪ.tɪd/", meaning:"兴奋的", example:"I am excited about our trip next month.", exampleCn:"我对我们下个月的旅行很期待。", quiz:["excited","sleepy","quiet","hungry"] },
      { level:"medium", word:"disappointed", phonetic:"/ˌdɪs.əˈpɔɪn.tɪd/", meaning:"失望的", example:"She felt disappointed when the shop was closed.", exampleCn:"当商店关门时，她感到很失望。", quiz:["disappointed","delighted","prepared","surprised"] },
      { level:"easy", word:"nervous", phonetic:"/ˈnɜː.vəs/", meaning:"紧张的", example:"I always get nervous before a phone interview.", exampleCn:"我每次电话面试前都会紧张。", quiz:["nervous","careless","famous","honest"] },
      { level:"easy", word:"relaxed", phonetic:"/rɪˈlækst/", meaning:"放松的", example:"I feel relaxed after a hot shower.", exampleCn:"洗完热水澡后我觉得很放松。", quiz:["relaxed","required","repeated","repaired"] },
      { level:"easy", word:"annoying", phonetic:"/əˈnɔɪ.ɪŋ/", meaning:"烦人的", example:"This constant noise is really annoying.", exampleCn:"这种持续不断的噪音真的很烦人。", quiz:["annoying","amazing","active","available"] },
      { level:"medium", word:"Literally", phonetic:"/ˈlɪt.ər.əl.i/", meaning:"真的；简直", example:"I literally missed the bus by ten seconds.", exampleCn:"我真的就差十秒没赶上公交。", quiz:["Literally","Usually","Probably","Mostly"] },
      { level:"easy", word:"Seriously", phonetic:"/ˈsɪə.ri.əs.li/", meaning:"说真的；真的", example:"Seriously, you should get some rest tonight.", exampleCn:"说真的，你今晚该好好休息。", quiz:["Seriously","Suddenly","Softly","Safely"] },
      { level:"medium", word:"stressed", phonetic:"/strest/", meaning:"压力大的", example:"He has been stressed since the deadline changed.", exampleCn:"自从截止日期变了以后，他一直压力很大。", quiz:["stressed","amused","invited","surprised"] },
      { level:"medium", word:"Are you free tomorrow?", phonetic:"/ɑː juː friː təˈmɒr.əʊ/", meaning:"你明天有空吗？", example:"Are you free tomorrow? We need to talk about the plan.", exampleCn:"你明天有空吗？我们得聊聊这个计划。", quiz:["Are you free tomorrow?","What are you doing?","Do you live nearby?","Can I sit here?"] },
      { level:"medium", word:"Can we reschedule?", phonetic:"/kæn wiː ˌriːˈskedʒ.uːl/", meaning:"我们可以改时间吗？", example:"Can we reschedule? I am still at the office.", exampleCn:"我们可以改时间吗？我还在办公室。", quiz:["Can we reschedule?","Can you repeat that?","Can I borrow this?","Can we walk there?"] },
      { level:"easy", word:"I'm running late", phonetic:"/aɪm ˈrʌn.ɪŋ leɪt/", meaning:"我要迟到了", example:"I am running late, so please order first.", exampleCn:"我要迟到了，所以你先点单吧。", quiz:["I'm running late","I'm feeling cold","I'm almost done","I'm back home"] },
      { level:"easy", word:"once a week", phonetic:"/wʌns ə wiːk/", meaning:"每周一次", example:"We clean the office kitchen once a week.", exampleCn:"我们每周打扫一次办公室厨房。", quiz:["once a week","all day long","right on time","after a while"] },
      { level:"easy", word:"recently", phonetic:"/ˈriː.sənt.li/", meaning:"最近", example:"Have you spoken to Lisa recently?", exampleCn:"你最近和 Lisa 说过话吗？", quiz:["recently","carefully","quietly","politely"] },
      { level:"easy", word:"on time", phonetic:"/ɒn taɪm/", meaning:"准时", example:"Please arrive on time for the meeting tomorrow.", exampleCn:"请明天准时参加会议。", quiz:["on time","at home","by chance","for sure"] },
      { level:"medium", word:"this weekend", phonetic:"/ðɪs ˌwiːkˈend/", meaning:"这个周末", example:"Are you doing anything special this weekend?", exampleCn:"这个周末你有什么特别安排吗？", quiz:["this weekend","that morning","next station","last season"] },
      { level:"medium", word:"right away", phonetic:"/raɪt əˈweɪ/", meaning:"马上", example:"I will send you the file right away.", exampleCn:"我马上把文件发给你。", quiz:["right away","all around","far away","after all"] },
      { level:"medium", word:"Hi, I'm calling about...", phonetic:"/haɪ aɪm ˈkɔː.lɪŋ əˌbaʊt/", meaning:"你好，我打电话是想问……", example:"Hi, I am calling about my appointment for tomorrow.", exampleCn:"你好，我打电话是想问一下我明天的预约。", quiz:["Hi, I'm calling about...","Can you hear me?","What happened there?","I need some water"] },
      { level:"medium", word:"Sorry, you cut out", phonetic:"/ˈsɒr.i juː kʌt aʊt/", meaning:"抱歉，你刚才断断续续", example:"Sorry, you cut out, could you say that again?", exampleCn:"抱歉，你刚才断断续续的，你能再说一次吗？", quiz:["Sorry, you cut out","Sorry, I am early","Sorry, I forgot it","Sorry, we are closed"] },
      { level:"hard", word:"I'll put you through", phonetic:"/aɪl pʊt juː θruː/", meaning:"我帮你转接", example:"I will put you through to the front desk now.", exampleCn:"我现在帮你转接到前台。", quiz:["I'll put you through","I'll call you back","I'll be right there","I'll write it down"] },
      { level:"hard", word:"overwhelmed", phonetic:"/ˌəʊ.vəˈwelmd/", meaning:"不堪重负的", example:"I felt overwhelmed by all the tasks today.", exampleCn:"今天这么多任务让我有点不堪重负。", quiz:["overwhelmed","overlooked","overpaid","overused"] },
      { level:"hard", word:"embarrassed", phonetic:"/ɪmˈbær.əst/", meaning:"尴尬的", example:"She was embarrassed after saying the wrong name.", exampleCn:"叫错名字后她很尴尬。", quiz:["embarrassed","encouraged","entertained","excited"] },
      { level:"hard", word:"relieved", phonetic:"/rɪˈliːvd/", meaning:"如释重负的", example:"I felt relieved when the doctor said I was fine.", exampleCn:"医生说我没事时，我松了一口气。", quiz:["relieved","repeated","replaced","required"] },
      { level:"medium", word:"Can I leave a message?", phonetic:"/kæn aɪ liːv ə ˈmes.ɪdʒ/", meaning:"我可以留言吗？", example:"Can I leave a message for the manager, please?", exampleCn:"请问我可以给经理留个言吗？", quiz:["Can I leave a message?","Can I open the window?","Can I use your pen?","Can I pay by cash?"] },
      { level:"easy", word:"hold on", phonetic:"/həʊld ɒn/", meaning:"稍等一下", example:"Hold on for a second while I check your order.", exampleCn:"请稍等一下，我查一下你的订单。", quiz:["hold on","come in","sit down","wake up"] },
      { level:"easy", word:"pick up", phonetic:"/pɪk ʌp/", meaning:"接电话；拿起", example:"She did not pick up because she was in a meeting.", exampleCn:"她没接电话，因为她在开会。", quiz:["pick up","look for","turn off","give back"] },
      { level:"medium", word:"send me the link", phonetic:"/send miː ðə lɪŋk/", meaning:"把链接发给我", example:"Please send me the link after the call.", exampleCn:"通话结束后请把链接发给我。", quiz:["send me the link","show me the way","bring me the box","give me the key"] },
      { level:"medium", word:"speakerphone", phonetic:"/ˈspiː.kə.fəʊn/", meaning:"免提", example:"I put the call on speakerphone so everyone could hear.", exampleCn:"我开了免提，这样大家都能听到。", quiz:["speakerphone","telephone","microphone","headphone"] },
      { level:"easy", word:"Can you help me?", phonetic:"/kæn juː help miː/", meaning:"你能帮帮我吗？", example:"Can you help me? I cannot open this file.", exampleCn:"你能帮帮我吗？我打不开这个文件。", quiz:["Can you help me?","Can you come here?","Can you see that?","Can you hear me?"] },
      { level:"easy", word:"It's not working", phonetic:"/ɪts nɒt ˈwɜː.kɪŋ/", meaning:"它坏了；不能用了", example:"It is not working, even after I restarted it.", exampleCn:"它还是不能用，即使我已经重启了。", quiz:["It's not working","It's too expensive","It's a nice day","It's almost ready"] },
      { level:"easy", word:"I lost my...", phonetic:"/aɪ lɒst maɪ/", meaning:"我把……弄丢了", example:"I lost my wallet on the bus this morning.", exampleCn:"我今天早上把钱包落在公交车上了。", quiz:["I lost my...","I found your...","I fixed the...","I cleaned the..."] },
      { level:"hard", word:"Call an ambulance", phonetic:"/kɔːl æn ˈæm.bjə.ləns/", meaning:"叫救护车", example:"Call an ambulance, he cannot stand up.", exampleCn:"叫救护车，他站不起来了。", quiz:["Call an ambulance","Open the window","Wait in the car","Turn on the light"] },
      { level:"medium", word:"emergency", phonetic:"/ɪˈmɜː.dʒən.si/", meaning:"紧急情况", example:"Use this number only in an emergency.", exampleCn:"这个号码只在紧急情况下使用。", quiz:["emergency","appointment","community","direction"] },
      { level:"easy", word:"broken", phonetic:"/ˈbrəʊ.kən/", meaning:"坏了的", example:"My phone screen is broken again.", exampleCn:"我的手机屏幕又坏了。", quiz:["broken","borrowed","hidden","modern"] },
      { level:"easy", word:"calm down", phonetic:"/kɑːm daʊn/", meaning:"冷静下来", example:"Please calm down and tell me what happened.", exampleCn:"请先冷静下来，然后告诉我发生了什么。", quiz:["calm down","slow down","sit back","turn around"] },
      { level:"easy", word:"What happened?", phonetic:"/wɒt ˈhæp.ənd/", meaning:"发生什么了？", example:"What happened? You look really worried.", exampleCn:"发生什么了？你看起来很担心。", quiz:["What happened?","Where are you?","How are things?","Who is calling?"] },

      { level:"very-easy", word:"rent", phonetic:"/rent/", meaning:"租金；租", example:"I pay rent on the first of every month.", exampleCn:"我每个月一号交租金。", quiz:["rent","bill","bond","tax"] },
      { level:"very-easy", word:"flat", phonetic:"/flæt/", meaning:"公寓", example:"I found a nice two-bedroom flat near the city.", exampleCn:"我在市区附近找到了一套两居室公寓。", quiz:["flat","farm","floor","firm"] },
      { level:"very-easy", word:"key", phonetic:"/kiː/", meaning:"钥匙", example:"Please return the key when you move out.", exampleCn:"搬出去时请归还钥匙。", quiz:["key","card","code","clip"] },
      { level:"very-easy", word:"lock", phonetic:"/lɒk/", meaning:"锁；上锁", example:"Always lock the front door before you leave.", exampleCn:"出门前记得锁好前门。", quiz:["lock","look","lack","block"] },
      { level:"very-easy", word:"gas", phonetic:"/ɡæs/", meaning:"煤气；天然气", example:"The flat uses gas for cooking and heating.", exampleCn:"这套公寓用煤气做饭和供暖。", quiz:["gas","tap","wire","fuse"] },
      { level:"very-easy", word:"fix", phonetic:"/fɪks/", meaning:"修理", example:"The landlord came to fix the leaking tap.", exampleCn:"房东来修了漏水的水龙头。", quiz:["fix","fill","find","flip"] },
      { level:"very-easy", word:"tap", phonetic:"/tæp/", meaning:"水龙头", example:"The tap in the kitchen is dripping again.", exampleCn:"厨房的水龙头又在滴水了。", quiz:["tap","top","tip","cup"] },
      { level:"very-easy", word:"leak", phonetic:"/liːk/", meaning:"漏水；渗漏", example:"There is a leak under the sink.", exampleCn:"水槽下面有漏水。", quiz:["leak","lead","leaf","lean"] },

      { level:"easy", word:"landlord", phonetic:"/ˈlænd.lɔːd/", meaning:"房东", example:"My landlord replied quickly when the heater broke.", exampleCn:"暖气坏掉后，我的房东很快回复了。", quiz:["landlord","caretaker","neighbour","manager"] },
      { level:"easy", word:"tenant", phonetic:"/ˈten.ənt/", meaning:"租客", example:"As a tenant, you must keep the property clean.", exampleCn:"作为租客，你必须保持房屋整洁。", quiz:["tenant","tourist","trader","owner"] },
      { level:"easy", word:"deposit", phonetic:"/dɪˈpɒz.ɪt/", meaning:"押金", example:"We paid a four-week deposit before moving in.", exampleCn:"搬进去之前我们交了四周的押金。", quiz:["deposit","payment","refund","charge"] },
      { level:"easy", word:"furnished", phonetic:"/ˈfɜː.nɪʃt/", meaning:"带家具的", example:"The room is fully furnished with a bed and desk.", exampleCn:"这个房间带有齐全的家具，有床和书桌。", quiz:["furnished","finished","featured","rented"] },
      { level:"easy", word:"utilities", phonetic:"/juːˈtɪl.ɪ.tiz/", meaning:"水电费；基础设施费", example:"The rent includes utilities such as water and electricity.", exampleCn:"租金包含水和电等基础费用。", quiz:["utilities","activities","facilities","abilities"] },
      { level:"easy", word:"inspection", phonetic:"/ɪnˈspek.ʃən/", meaning:"检查；验房", example:"The landlord scheduled a routine inspection for next Tuesday.", exampleCn:"房东安排了下周二的例行验房。", quiz:["inspection","invitation","instruction","connection"] },
      { level:"easy", word:"move in", phonetic:"/muːv ɪn/", meaning:"搬进去", example:"We can move in on the first of next month.", exampleCn:"我们可以在下个月一号搬进去。", quiz:["move in","move on","give up","set off"] },
      { level:"easy", word:"move out", phonetic:"/muːv aʊt/", meaning:"搬出去", example:"She needs to move out before the end of the month.", exampleCn:"她需要在月底前搬出去。", quiz:["move out","move up","check in","sign off"] },
      { level:"easy", word:"appliance", phonetic:"/əˈplaɪ.əns/", meaning:"家电", example:"The fridge and washing machine are included as appliances.", exampleCn:"冰箱和洗衣机作为家电包含在内。", quiz:["appliance","alliance","ambulance","insurance"] },
      { level:"easy", word:"notice", phonetic:"/ˈnəʊ.tɪs/", meaning:"通知；提前告知期", example:"You must give four weeks notice before moving out.", exampleCn:"搬出去之前必须提前四周通知。", quiz:["notice","practice","service","promise"] },
      { level:"easy", word:"renew", phonetic:"/rɪˈnjuː/", meaning:"续约；续签", example:"We decided to renew the lease for another year.", exampleCn:"我们决定续签一年的租约。", quiz:["renew","review","remove","return"] },
      { level:"easy", word:"real estate agent", phonetic:"/rɪəl ɪˈsteɪt ˈeɪ.dʒənt/", meaning:"房产中介", example:"The real estate agent showed us three flats today.", exampleCn:"房产中介今天带我们看了三套公寓。", quiz:["real estate agent","travel agent","insurance agent","booking agent"] },
      { level:"easy", word:"viewings", phonetic:"/ˈvjuː.ɪŋz/", meaning:"看房", example:"We attended three viewings before choosing this flat.", exampleCn:"我们看了三次房才选了这套公寓。", quiz:["viewings","bookings","ratings","listings"] },
      { level:"easy", word:"electricity bill", phonetic:"/ɪˌlek.trɪs.ɪ.ti bɪl/", meaning:"电费账单", example:"The electricity bill was higher than usual this winter.", exampleCn:"这个冬天的电费账单比平时高。", quiz:["electricity bill","council rates","phone bill","gas meter"] },

      { level:"medium", word:"lease", phonetic:"/liːs/", meaning:"租约；租赁合同", example:"Please read the lease carefully before you sign it.", exampleCn:"签名之前请仔细阅读租约。", quiz:["lease","bond","permit","contract"] },
      { level:"medium", word:"bond", phonetic:"/bɒnd/", meaning:"押金（澳洲用语）", example:"The bond will be refunded after the final inspection.", exampleCn:"最终验房后押金会退还。", quiz:["bond","rent","fee","fine"] },
      { level:"medium", word:"overdue", phonetic:"/ˌəʊ.vəˈdjuː/", meaning:"逾期的；过期的", example:"The rent payment is now three days overdue.", exampleCn:"租金已经逾期三天了。", quiz:["overdue","overtime","overseas","overrun"] },
      { level:"medium", word:"property", phonetic:"/ˈprɒp.ə.ti/", meaning:"房产；物业", example:"The property includes a small garden and a parking space.", exampleCn:"这套房产包含一个小花园和一个停车位。", quiz:["property","poverty","priority","privacy"] },
      { level:"medium", word:"reference", phonetic:"/ˈref.ər.əns/", meaning:"推荐证明；推荐人", example:"Landlords usually ask for two references from previous tenants.", exampleCn:"房东通常会要求提供两份来自前租客的推荐证明。", quiz:["reference","residence","resource","response"] },
      { level:"medium", word:"condition report", phonetic:"/kənˈdɪʃ.ən rɪˈpɔːt/", meaning:"房屋状况报告", example:"Fill in the condition report on the day you move in.", exampleCn:"在搬入当天填写房屋状况报告。", quiz:["condition report","progress report","weather report","income report"] },
      { level:"medium", word:"maintenance request", phonetic:"/ˈmeɪn.tɪ.nəns rɪˈkwest/", meaning:"维修申请", example:"Submit a maintenance request and the agent will follow up.", exampleCn:"提交维修申请，中介会跟进处理。", quiz:["maintenance request","rental agreement","inspection notice","payment receipt"] },
      { level:"medium", word:"meter reading", phonetic:"/ˈmiː.tər ˈriː.dɪŋ/", meaning:"仪表读数；抄表", example:"Take a meter reading on the day you move in.", exampleCn:"搬入当天记录仪表读数。", quiz:["meter reading","health check","room service","final notice"] },
      { level:"medium", word:"suburb", phonetic:"/ˈsʌb.ɜːb/", meaning:"郊区；城郊", example:"Renting in the suburbs is cheaper than in the city centre.", exampleCn:"在郊区租房比在市中心便宜。", quiz:["suburb","submit","surface","subject"] },
      { level:"medium", word:"strata fees", phonetic:"/ˈstrɑː.tə fiːz/", meaning:"物业管理费", example:"Strata fees cover building maintenance and shared areas.", exampleCn:"物业管理费涵盖楼宇维护和公共区域。", quiz:["strata fees","council rates","stamp duty","land tax"] },

      { level:"hard", word:"tenancy", phonetic:"/ˈten.ən.si/", meaning:"租住期；租约关系", example:"Our tenancy ends in March and we plan to renew.", exampleCn:"我们的租住期三月到期，我们打算续约。", quiz:["tenancy","tendency","currency","urgency"] },
      { level:"hard", word:"sublease", phonetic:"/ˌsʌbˈliːs/", meaning:"转租", example:"You must get written permission before you sublease the room.", exampleCn:"转租房间之前必须获得书面许可。", quiz:["sublease","release","increase","decrease"] },
      { level:"hard", word:"evict", phonetic:"/ɪˈvɪkt/", meaning:"驱逐；强制迁出", example:"A landlord cannot evict a tenant without proper legal notice.", exampleCn:"房东不能在没有正式法律通知的情况下驱逐租客。", quiz:["evict","convict","predict","restrict"] },
      { level:"hard", word:"deduct", phonetic:"/dɪˈdʌkt/", meaning:"扣除；从中减去", example:"The landlord may deduct cleaning costs from your bond.", exampleCn:"房东可能会从押金中扣除清洁费用。", quiz:["deduct","conduct","instruct","construct"] },
      { level:"hard", word:"dispute", phonetic:"/dɪˈspjuːt/", meaning:"纠纷；争议", example:"They had a dispute over damage to the carpet.", exampleCn:"他们就地毯损坏问题发生了纠纷。", quiz:["dispute","compute","institute","contribute"] },
      { level:"hard", word:"fair wear and tear", phonetic:"/feə weər ənd teə(r)/", meaning:"正常损耗", example:"Small scuffs on the walls are considered fair wear and tear.", exampleCn:"墙上的小划痕被视为正常损耗。", quiz:["fair wear and tear","damage and repair","check and balance","lock and key"] },
      { level:"hard", word:"outgoings", phonetic:"/ˈaʊt.ɡəʊ.ɪŋz/", meaning:"附加费用；额外支出", example:"Ask whether outgoings are included in the weekly rent.", exampleCn:"询问每周租金是否已包含附加费用。", quiz:["outgoings","outskirts","outcomes","outbursts"] },
      { level:"hard", word:"penalty clause", phonetic:"/ˈpen.əl.ti klɔːz/", meaning:"违约条款", example:"Breaking the lease early may trigger a penalty clause.", exampleCn:"提前终止租约可能会触发违约条款。", quiz:["penalty clause","privacy policy","safety notice","payment plan"] }
    ],

    ielts: [
      { level:"very-easy", word:"topic", phonetic:"/ˈtɒp.ɪk/", meaning:"话题，主题", example:"The topic of today's essay is the environment.", exampleCn:"今天作文的主题是环境。", quiz:["topic","table","title","ticket"] },
      { level:"very-easy", word:"data", phonetic:"/ˈdeɪ.tə/", meaning:"数据", example:"The data shows a rise in temperatures.", exampleCn:"数据显示气温上升了。", quiz:["data","date","detail","design"] },
      { level:"very-easy", word:"source", phonetic:"/sɔːs/", meaning:"来源", example:"Water is a vital source of life.", exampleCn:"水是生命的重要来源。", quiz:["source","surface","survey","system"] },
      { level:"very-easy", word:"level", phonetic:"/ˈlev.əl/", meaning:"水平，程度", example:"The water level in the lake is rising.", exampleCn:"湖里的水位正在上升。", quiz:["level","label","local","legal"] },
      { level:"very-easy", word:"area", phonetic:"/ˈeə.ri.ə/", meaning:"地区；领域", example:"This area has a high population density.", exampleCn:"这个地区的人口密度很高。", quiz:["area","arena","age","aim"] },
      { level:"very-easy", word:"problem", phonetic:"/ˈprɒb.ləm/", meaning:"问题", example:"Pollution is a serious problem in many cities.", exampleCn:"污染是许多城市面临的严重问题。", quiz:["problem","program","process","product"] },
      { level:"very-easy", word:"result", phonetic:"/rɪˈzʌlt/", meaning:"结果", example:"The result of the experiment was surprising.", exampleCn:"实验结果出乎意料。", quiz:["result","reason","report","review"] },
      { level:"very-easy", word:"rate", phonetic:"/reɪt/", meaning:"比率，速率", example:"The birth rate has declined in recent years.", exampleCn:"近年来出生率有所下降。", quiz:["rate","race","role","rule"] },
      { level:"very-easy", word:"cause", phonetic:"/kɔːz/", meaning:"原因；导致", example:"Smoking can cause serious health problems.", exampleCn:"吸烟会导致严重的健康问题。", quiz:["cause","choice","claim","cost"] },
      { level:"very-easy", word:"effect", phonetic:"/ɪˈfekt/", meaning:"影响，效果", example:"Exercise has a positive effect on your mood.", exampleCn:"锻炼对情绪有积极影响。", quiz:["effect","effort","event","extent"] },
      { level:"very-easy", word:"society", phonetic:"/səˈsaɪ.ə.ti/", meaning:"社会", example:"Education is important for any society.", exampleCn:"教育对任何社会都很重要。", quiz:["society","security","summary","survey"] },
      { level:"very-easy", word:"global", phonetic:"/ˈɡləʊ.bəl/", meaning:"全球的", example:"Climate change is a global issue.", exampleCn:"气候变化是一个全球性问题。", quiz:["global","gradual","general","government"] },
      { level:"very-easy", word:"culture", phonetic:"/ˈkʌl.tʃə(r)/", meaning:"文化", example:"Every country has its own unique culture.", exampleCn:"每个国家都有自己独特的文化。", quiz:["culture","current","course","concern"] },
      { level:"very-easy", word:"increase", phonetic:"/ɪnˈkriːs/", meaning:"增加", example:"The demand for energy continues to increase.", exampleCn:"对能源的需求持续增加。", quiz:["increase","involve","improve","include"] },
      { level:"very-easy", word:"method", phonetic:"/ˈmeθ.əd/", meaning:"方法", example:"Scientists use a different method to test this.", exampleCn:"科学家用不同的方法来测试这个。", quiz:["method","model","manner","measure"] },
      { level:"very-easy", word:"policy", phonetic:"/ˈpɒl.ə.si/", meaning:"政策", example:"The government introduced a new energy policy.", exampleCn:"政府推出了新的能源政策。", quiz:["policy","poverty","pattern","process"] },
      { level:"very-easy", word:"factor", phonetic:"/ˈfæk.tə(r)/", meaning:"因素", example:"Diet is an important factor in good health.", exampleCn:"饮食是健康的重要因素。", quiz:["factor","future","figure","feature"] },
      { level:"very-easy", word:"benefit", phonetic:"/ˈben.ɪ.fɪt/", meaning:"好处，利益", example:"Regular exercise has many health benefits.", exampleCn:"定期锻炼有很多健康益处。", quiz:["benefit","budget","barrier","burden"] },
      { level:"very-easy", word:"sector", phonetic:"/ˈsek.tə(r)/", meaning:"部门，行业", example:"The public sector employs many workers.", exampleCn:"公共部门雇用了很多工人。", quiz:["sector","system","source","series"] },
      { level:"very-easy", word:"issue", phonetic:"/ˈɪʃ.uː/", meaning:"问题，议题", example:"Traffic congestion is a major issue in cities.", exampleCn:"交通拥堵是城市的主要问题。", quiz:["issue","image","impact","income"] },

      { level:"easy", word:"significant", phonetic:"/sɪɡˈnɪf.ɪ.kənt/", meaning:"显著的，重要的", example:"There has been a significant drop in crime rates.", exampleCn:"犯罪率出现了显著下降。", quiz:["significant","sufficient","subsequent","substantial"] },
      { level:"easy", word:"abandon", phonetic:"/əˈbæn.dən/", meaning:"放弃，抛弃", example:"The government decided to abandon the old policy.", exampleCn:"政府决定放弃旧政策。", quiz:["abandon","absorb","achieve","adapt"] },
      { level:"easy", word:"access", phonetic:"/ˈæk.ses/", meaning:"获取；进入", example:"Not everyone has access to clean water.", exampleCn:"并非所有人都能获得干净的水。", quiz:["access","affect","assess","accept"] },
      { level:"easy", word:"decline", phonetic:"/dɪˈklaɪn/", meaning:"下降；减少", example:"The report shows a decline in air pollution.", exampleCn:"报告显示空气污染有所下降。", quiz:["decline","define","deliver","depend"] },
      { level:"easy", word:"promote", phonetic:"/prəˈməʊt/", meaning:"促进；推广", example:"Schools should promote healthy eating habits.", exampleCn:"学校应该推广健康饮食习惯。", quiz:["promote","produce","protect","provide"] },
      { level:"easy", word:"challenge", phonetic:"/ˈtʃæl.ɪndʒ/", meaning:"挑战", example:"Urbanisation presents many challenges for governments.", exampleCn:"城镇化给政府带来了许多挑战。", quiz:["challenge","channel","chapter","change"] },
      { level:"easy", word:"contribute", phonetic:"/kənˈtrɪb.juːt/", meaning:"贡献，促成", example:"Technology can contribute to economic growth.", exampleCn:"技术可以促进经济增长。", quiz:["contribute","construct","contrast","consider"] },
      { level:"easy", word:"consume", phonetic:"/kənˈsjuːm/", meaning:"消耗，消费", example:"Developed countries consume more energy per person.", exampleCn:"发达国家人均能源消耗更多。", quiz:["consume","confirm","connect","control"] },
      { level:"easy", word:"impact", phonetic:"/ˈɪm.pækt/", meaning:"影响，冲击", example:"Social media has a huge impact on young people.", exampleCn:"社交媒体对年轻人有很大的影响。", quiz:["impact","income","index","input"] },
      { level:"easy", word:"trend", phonetic:"/trend/", meaning:"趋势，潮流", example:"There is a growing trend of working from home.", exampleCn:"居家办公的趋势日益增长。", quiz:["trend","theme","trace","trade"] },
      { level:"easy", word:"economy", phonetic:"/ɪˈkɒn.ə.mi/", meaning:"经济", example:"Tourism is important for the local economy.", exampleCn:"旅游业对当地经济很重要。", quiz:["economy","energy","equality","element"] },
      { level:"easy", word:"poverty", phonetic:"/ˈpɒv.ə.ti/", meaning:"贫困", example:"Many charities work to reduce poverty.", exampleCn:"许多慈善机构致力于减少贫困。", quiz:["poverty","policy","pattern","pressure"] },
      { level:"easy", word:"urban", phonetic:"/ˈɜː.bən/", meaning:"城市的", example:"Urban areas are growing faster than rural ones.", exampleCn:"城市地区的增长速度快于农村地区。", quiz:["urban","unique","useful","uniform"] },
      { level:"easy", word:"research", phonetic:"/rɪˈsɜːtʃ/", meaning:"研究", example:"Scientists are doing research on renewable energy.", exampleCn:"科学家们正在研究可再生能源。", quiz:["research","resource","response","revenue"] },
      { level:"easy", word:"pollution", phonetic:"/pəˈluː.ʃən/", meaning:"污染", example:"Air pollution is linked to respiratory diseases.", exampleCn:"空气污染与呼吸道疾病有关。", quiz:["pollution","population","position","potential"] },
      { level:"easy", word:"resource", phonetic:"/rɪˈzɔːs/", meaning:"资源", example:"Fresh water is a limited natural resource.", exampleCn:"淡水是有限的自然资源。", quiz:["resource","research","revenue","result"] },
      { level:"easy", word:"agriculture", phonetic:"/ˈæɡ.rɪ.kʌl.tʃə(r)/", meaning:"农业", example:"Agriculture employs a large part of the population.", exampleCn:"农业雇用了大量人口。", quiz:["agriculture","atmosphere","architecture","alternative"] },
      { level:"easy", word:"generation", phonetic:"/ˌdʒen.əˈreɪ.ʃən/", meaning:"一代人；产生", example:"Each generation faces different challenges.", exampleCn:"每一代人都面临不同的挑战。", quiz:["generation","government","geography","graduation"] },
      { level:"easy", word:"inequality", phonetic:"/ˌɪn.ɪˈkwɒl.ə.ti/", meaning:"不平等", example:"Income inequality is rising in many countries.", exampleCn:"收入不平等在许多国家日益加剧。", quiz:["inequality","instability","inability","insecurity"] },
      { level:"easy", word:"statistic", phonetic:"/stəˈtɪs.tɪk/", meaning:"统计数据", example:"The statistics show that life expectancy is increasing.", exampleCn:"统计数据显示预期寿命在提高。", quiz:["statistic","strategy","structure","standard"] },

      { level:"medium", word:"abundant", phonetic:"/əˈbʌn.dənt/", meaning:"大量的，丰富的", example:"The country has abundant natural resources.", exampleCn:"这个国家拥有丰富的自然资源。", quiz:["abundant","absolute","abstract","accurate"] },
      { level:"medium", word:"accelerate", phonetic:"/əkˈsel.ə.reɪt/", meaning:"加速", example:"Technology has accelerated the pace of change.", exampleCn:"技术加速了变革的步伐。", quiz:["accelerate","accommodate","accumulate","anticipate"] },
      { level:"medium", word:"consequence", phonetic:"/ˈkɒn.sɪ.kwəns/", meaning:"后果，结果", example:"Deforestation has serious consequences for wildlife.", exampleCn:"森林砍伐对野生动物有严重后果。", quiz:["consequence","conference","convenience","competence"] },
      { level:"medium", word:"sustainable", phonetic:"/səˈsteɪ.nə.bəl/", meaning:"可持续的", example:"We need to find sustainable solutions to energy use.", exampleCn:"我们需要找到可持续的能源利用方案。", quiz:["sustainable","substantial","subjective","successive"] },
      { level:"medium", word:"demonstrate", phonetic:"/ˈdem.ən.streɪt/", meaning:"证明；展示", example:"The study demonstrates a link between diet and health.", exampleCn:"该研究证明了饮食与健康之间的联系。", quiz:["demonstrate","deteriorate","differentiate","discriminate"] },
      { level:"medium", word:"fundamental", phonetic:"/ˌfʌn.dəˈmen.təl/", meaning:"基本的，根本的", example:"Education is fundamental to social development.", exampleCn:"教育是社会发展的根本。", quiz:["fundamental","functional","financial","factual"] },
      { level:"medium", word:"infrastructure", phonetic:"/ˈɪn.frə.strʌk.tʃə(r)/", meaning:"基础设施", example:"Good infrastructure is essential for economic growth.", exampleCn:"良好的基础设施对经济增长至关重要。", quiz:["infrastructure","introduction","interpretation","investigation"] },
      { level:"medium", word:"migration", phonetic:"/maɪˈɡreɪ.ʃən/", meaning:"迁移，移民", example:"Migration from rural to urban areas is increasing.", exampleCn:"从农村到城市的迁移正在增加。", quiz:["migration","motivation","medication","moderation"] },
      { level:"medium", word:"priority", phonetic:"/praɪˈɒr.ə.ti/", meaning:"优先事项", example:"Reducing carbon emissions should be a priority.", exampleCn:"减少碳排放应该是优先事项。", quiz:["priority","property","prosperity","probability"] },
      { level:"medium", word:"adequate", phonetic:"/ˈæd.ɪ.kwət/", meaning:"足够的，适当的", example:"Many people lack adequate access to healthcare.", exampleCn:"很多人缺乏足够的医疗资源。", quiz:["adequate","accurate","absolute","apparent"] },
      { level:"medium", word:"bias", phonetic:"/ˈbaɪ.əs/", meaning:"偏见，偏差", example:"Researchers must avoid bias in their studies.", exampleCn:"研究人员必须避免研究中的偏差。", quiz:["bias","basis","brand","brief"] },
      { level:"medium", word:"fluctuate", phonetic:"/ˈflʌk.tʃu.eɪt/", meaning:"波动，起伏", example:"Oil prices fluctuate depending on global demand.", exampleCn:"油价随全球需求变化而波动。", quiz:["fluctuate","formulate","facilitate","evaluate"] },
      { level:"medium", word:"diverse", phonetic:"/daɪˈvɜːs/", meaning:"多样的", example:"Cities are becoming increasingly diverse.", exampleCn:"城市正变得越来越多元化。", quiz:["diverse","decisive","defensive","distinctive"] },
      { level:"medium", word:"exploit", phonetic:"/ɪkˈsplɔɪt/", meaning:"开发；剥削", example:"Companies often exploit natural resources unsustainably.", exampleCn:"企业常常以不可持续的方式开发自然资源。", quiz:["exploit","explore","expose","export"] },
      { level:"medium", word:"inevitable", phonetic:"/ɪnˈev.ɪ.tə.bəl/", meaning:"不可避免的", example:"Change is inevitable in a growing economy.", exampleCn:"在一个增长的经济体中，变化是不可避免的。", quiz:["inevitable","incredible","indefinite","independent"] },
      { level:"medium", word:"controversial", phonetic:"/ˌkɒn.trəˈvɜː.ʃəl/", meaning:"有争议的", example:"Nuclear energy remains a controversial topic.", exampleCn:"核能仍然是一个有争议的话题。", quiz:["controversial","conventional","conditional","consecutive"] },
      { level:"medium", word:"phenomenon", phonetic:"/fɪˈnɒm.ɪ.nən/", meaning:"现象", example:"Global warming is a well-documented phenomenon.", exampleCn:"全球变暖是一个有充分记录的现象。", quiz:["phenomenon","philosophy","photosynthesis","perspective"] },
      { level:"medium", word:"implement", phonetic:"/ˈɪm.plɪ.ment/", meaning:"实施，执行", example:"The government plans to implement new tax laws.", exampleCn:"政府计划实施新的税法。", quiz:["implement","imply","improve","indicate"] },
      { level:"medium", word:"evaluate", phonetic:"/ɪˈvæl.ju.eɪt/", meaning:"评估，评价", example:"Teachers evaluate students through exams and assignments.", exampleCn:"教师通过考试和作业来评估学生。", quiz:["evaluate","eliminate","elaborate","emphasise"] },
      { level:"medium", word:"assumption", phonetic:"/əˈsʌmp.ʃən/", meaning:"假设，假定", example:"The argument is based on a false assumption.", exampleCn:"这个论点是基于一个错误的假设。", quiz:["assumption","assertion","association","assessment"] },
      { level:"medium", word:"criteria", phonetic:"/kraɪˈtɪə.ri.ə/", partOfSpeech:"noun", meaning:"标准，准则", example:"Candidates are assessed according to clear academic criteria.", exampleCn:"考生会根据明确的学术标准进行评估。", quiz:["criteria","cafeteria","criterion","category"] },
      { level:"medium", word:"derive", phonetic:"/dɪˈraɪv/", partOfSpeech:"verb", meaning:"源于；获得", example:"Many research questions derive from gaps in earlier studies.", exampleCn:"许多研究问题源于早期研究中的空白。", quiz:["derive","deprive","demand","debate"] },
      { level:"medium", word:"depict", phonetic:"/dɪˈpɪkt/", partOfSpeech:"verb", meaning:"描绘，描述", example:"The bar chart depicts changes in household spending over time.", exampleCn:"这张柱状图描绘了家庭支出随时间变化的情况。", quiz:["depict","detect","deduct","depart"] },
      { level:"medium", word:"consistent", phonetic:"/kənˈsɪs.tənt/", partOfSpeech:"adjective", meaning:"一致的；持续的", example:"A band 7 essay usually maintains a consistent line of argument.", exampleCn:"一篇 7 分作文通常会保持一致的论证脉络。", quiz:["consistent","convenient","competent","controversial"] },
      { level:"medium", word:"constitute", phonetic:"/ˈkɒn.stɪ.tjuːt/", partOfSpeech:"verb", meaning:"构成；组成", example:"These findings constitute strong evidence in favour of reform.", exampleCn:"这些发现构成了支持改革的有力证据。", quiz:["constitute","consult","construct","consume"] },
      { level:"medium", word:"credible", phonetic:"/ˈkred.ə.bəl/", partOfSpeech:"adjective", meaning:"可信的，可靠的", example:"Your main points need support from credible sources.", exampleCn:"你的核心观点需要可信来源的支持。", quiz:["credible","critical","creative","creditable"] },
      { level:"medium", word:"concise", phonetic:"/kənˈsaɪs/", partOfSpeech:"adjective", meaning:"简明的，简洁的", example:"Task 1 introductions should be concise rather than repetitive.", exampleCn:"Task 1 的开头应该简洁，而不是重复啰嗦。", quiz:["concise","conscious","concrete","complex"] },
      { level:"medium", word:"dimension", phonetic:"/daɪˈmen.ʃən/", partOfSpeech:"noun", meaning:"方面；维度", example:"The problem has social, economic, and environmental dimensions.", exampleCn:"这个问题具有社会、经济和环境多个层面。", quiz:["dimension","direction","distinction","distribution"] },
      { level:"medium", word:"anticipate", phonetic:"/ænˈtɪs.ɪ.peɪt/", partOfSpeech:"verb", meaning:"预期，预料", example:"Researchers anticipate further growth in renewable energy use.", exampleCn:"研究人员预计可再生能源的使用还会进一步增长。", quiz:["anticipate","participate","allocate","accelerate"] },
      { level:"medium", word:"cumulative", phonetic:"/ˈkjuː.mjə.lə.tɪv/", partOfSpeech:"adjective", meaning:"累积的，渐增的", example:"The cumulative effect of small policy changes can be substantial.", exampleCn:"一系列小政策调整的累积效应可能非常显著。", quiz:["cumulative","comparative","creative","cooperative"] },
      { level:"medium", word:"clarify", phonetic:"/ˈklær.ə.faɪ/", partOfSpeech:"verb", meaning:"澄清，阐明", example:"The lecturer paused to clarify a complex concept for the class.", exampleCn:"讲师停下来为全班澄清一个复杂概念。", quiz:["clarify","classify","calculate","criticise"] },
      { level:"medium", word:"compile", phonetic:"/kəmˈpaɪl/", partOfSpeech:"verb", meaning:"汇编；整理", example:"The report compiles data from several regional surveys.", exampleCn:"这份报告汇编了几项地区调查的数据。", quiz:["compile","comply","compare","compose"] },
      { level:"medium", word:"context", phonetic:"/ˈkɒn.tekst/", partOfSpeech:"noun", meaning:"语境；背景", example:"Words can change meaning depending on the context.", exampleCn:"词语会根据语境改变含义。", quiz:["context","contact","contest","contract"] },
      { level:"medium", word:"framework", phonetic:"/ˈfreɪm.wɜːk/", partOfSpeech:"noun", meaning:"框架，体系", example:"The essay uses a simple framework to compare both viewpoints.", exampleCn:"这篇文章用一个简洁框架来比较两种观点。", quiz:["framework","firework","fieldwork","footwork"] },
      { level:"medium", word:"interpret", phonetic:"/ɪnˈtɜː.prɪt/", partOfSpeech:"verb", meaning:"解读；理解", example:"Candidates must interpret the graph rather than copy every figure.", exampleCn:"考生必须解读图表，而不是照搬每一个数字。", quiz:["interpret","interrupt","integrate","introduce"] },
      { level:"medium", word:"justify", phonetic:"/ˈdʒʌs.tɪ.faɪ/", partOfSpeech:"verb", meaning:"证明…有理；论证", example:"You need to justify your opinion with relevant evidence.", exampleCn:"你需要用相关证据来论证你的观点。", quiz:["justify","identify","intensify","modify"] },
      { level:"medium", word:"relevant", phonetic:"/ˈrel.ə.vənt/", partOfSpeech:"adjective", meaning:"相关的，切题的", example:"Only include relevant examples that strengthen your argument.", exampleCn:"只加入能加强论点的相关例子。", quiz:["relevant","reliable","reluctant","resident"] },
      { level:"medium", word:"sector", phonetic:"/ˈsek.tə(r)/", partOfSpeech:"noun", meaning:"领域；部门；行业", example:"The technology sector has expanded rapidly in recent years.", exampleCn:"科技行业近年来迅速扩张。", quiz:["sector","section","sectional","structure"] },
      { level:"medium", word:"shift", phonetic:"/ʃɪft/", partOfSpeech:"noun", meaning:"转变，变化", example:"The chart shows a noticeable shift in consumer behaviour.", exampleCn:"图表显示了消费者行为的明显转变。", quiz:["shift","shaft","shelter","signal"] },
      { level:"medium", word:"stability", phonetic:"/stəˈbɪl.ə.ti/", partOfSpeech:"noun", meaning:"稳定性", example:"Economic stability is often linked to effective public policy.", exampleCn:"经济稳定通常与有效的公共政策有关。", quiz:["stability","statistic","strategy","severity"] },
      { level:"medium", word:"transform", phonetic:"/trænsˈfɔːm/", partOfSpeech:"verb", meaning:"彻底改变，转变", example:"Digital tools have transformed the way students conduct research.", exampleCn:"数字工具彻底改变了学生开展研究的方式。", quiz:["transform","transfer","translate","transmit"] },

      { level:"hard", word:"alleviate", phonetic:"/əˈliː.vi.eɪt/", meaning:"减轻，缓和", example:"Aid organisations work to alleviate suffering.", exampleCn:"援助组织致力于减轻苦难。", quiz:["alleviate","alienate","allocate","alternate"] },
      { level:"hard", word:"proliferate", phonetic:"/prəˈlɪf.ə.reɪt/", meaning:"激增，扩散", example:"Social media platforms continue to proliferate.", exampleCn:"社交媒体平台持续激增。", quiz:["proliferate","deteriorate","collaborate","incorporate"] },
      { level:"hard", word:"detrimental", phonetic:"/ˌdet.rɪˈmen.təl/", meaning:"有害的", example:"Excessive screen time can be detrimental to children.", exampleCn:"过多的屏幕时间可能对孩子有害。", quiz:["detrimental","developmental","departmental","fundamental"] },
      { level:"hard", word:"culminate", phonetic:"/ˈkʌl.mɪ.neɪt/", meaning:"达到顶点，以...告终", example:"Years of research culminated in a major discovery.", exampleCn:"多年的研究最终以一项重大发现告终。", quiz:["culminate","circulate","calculate","compensate"] },
      { level:"hard", word:"deteriorate", phonetic:"/dɪˈtɪə.ri.ə.reɪt/", meaning:"恶化，变差", example:"Air quality in the region continues to deteriorate.", exampleCn:"该地区的空气质量持续恶化。", quiz:["deteriorate","demonstrate","differentiate","discriminate"] },
      { level:"hard", word:"coherent", phonetic:"/kəʊˈhɪə.rənt/", meaning:"连贯的，有条理的", example:"A good essay needs a coherent argument.", exampleCn:"一篇好的文章需要有条理的论证。", quiz:["coherent","consistent","competent","confident"] },
      { level:"hard", word:"exacerbate", phonetic:"/ɪɡˈzæs.ə.beɪt/", meaning:"加剧，恶化", example:"Poor planning can exacerbate traffic problems.", exampleCn:"糟糕的规划会加剧交通问题。", quiz:["exacerbate","elaborate","exaggerate","evaluate"] },
      { level:"hard", word:"mitigate", phonetic:"/ˈmɪt.ɪ.ɡeɪt/", meaning:"缓解，减轻", example:"Trees can help mitigate the effects of pollution.", exampleCn:"树木可以帮助缓解污染的影响。", quiz:["mitigate","motivate","meditate","navigate"] },
      { level:"hard", word:"paradigm", phonetic:"/ˈpær.ə.daɪm/", meaning:"范式，典范", example:"The internet created a new paradigm for communication.", exampleCn:"互联网为通信创造了一种新的范式。", quiz:["paradigm","parameter","parallel","paradox"] },
      { level:"hard", word:"unprecedented", phonetic:"/ʌnˈpres.ɪ.den.tɪd/", meaning:"前所未有的", example:"The pandemic caused unprecedented disruption worldwide.", exampleCn:"这场疫情在全球造成了前所未有的破坏。", quiz:["unprecedented","unconventional","underestimated","unsubstantiated"] },
      { level:"hard", word:"inherent", phonetic:"/ɪnˈhɪə.rənt/", meaning:"内在的，固有的", example:"There are inherent risks in every investment.", exampleCn:"每项投资都有固有的风险。", quiz:["inherent","apparent","coherent","different"] },
      { level:"hard", word:"scrutinise", phonetic:"/ˈskruː.tɪ.naɪz/", meaning:"仔细检查，审视", example:"Journalists scrutinise government policies closely.", exampleCn:"记者们仔细审视政府政策。", quiz:["scrutinise","summarise","specialise","sympathise"] },
      { level:"hard", word:"ambiguous", phonetic:"/æmˈbɪɡ.ju.əs/", meaning:"模糊的，不明确的", example:"The results of the study were ambiguous.", exampleCn:"该研究的结果是模糊的。", quiz:["ambiguous","ambitious","analogous","anonymous"] },
      { level:"hard", word:"legislation", phonetic:"/ˌledʒ.ɪˈsleɪ.ʃən/", meaning:"立法，法规", example:"New legislation was introduced to protect workers.", exampleCn:"新法规的出台是为了保护工人权益。", quiz:["legislation","limitation","liberation","legitimation"] },
      { level:"hard", word:"corroborate", phonetic:"/kəˈrɒb.ə.reɪt/", meaning:"证实，支持", example:"The new findings corroborate the original theory.", exampleCn:"新的发现证实了原来的理论。", quiz:["corroborate","collaborate","commemorate","exaggerate"] },
      { level:"hard", word:"complacent", phonetic:"/kəmˈpleɪ.sənt/", meaning:"自满的", example:"We cannot be complacent about climate change.", exampleCn:"我们不能对气候变化感到自满。", quiz:["complacent","compliant","competent","consistent"] },
      { level:"hard", word:"holistic", phonetic:"/həˈlɪs.tɪk/", meaning:"整体的，全面的", example:"A holistic approach considers all aspects of the problem.", exampleCn:"整体方法考虑问题的所有方面。", quiz:["holistic","realistic","optimistic","futuristic"] },
      { level:"hard", word:"empirical", phonetic:"/ɪmˈpɪr.ɪ.kəl/", meaning:"经验的，实证的", example:"The theory is supported by empirical evidence.", exampleCn:"这个理论有实证证据支持。", quiz:["empirical","identical","chemical","historical"] },
      { level:"hard", word:"trajectory", phonetic:"/trəˈdʒek.tər.i/", meaning:"轨迹，发展路径", example:"The country is on a positive economic trajectory.", exampleCn:"这个国家正处于积极的经济发展轨道上。", quiz:["trajectory","technology","territory","transparency"] },
      { level:"hard", word:"catalyst", phonetic:"/ˈkæt.ə.lɪst/", meaning:"催化剂；推动因素", example:"The crisis acted as a catalyst for reform.", exampleCn:"这场危机成为了改革的催化剂。", quiz:["catalyst","casualty","capacity","category"] },
      { level:"hard", word:"correlate", phonetic:"/ˈkɒr.ə.leɪt/", partOfSpeech:"verb", meaning:"显示关联；相关联", example:"Higher literacy rates often correlate with better health outcomes.", exampleCn:"更高的识字率往往与更好的健康结果相关。", quiz:["correlate","calculate","collaborate","cultivate"] },
      { level:"hard", word:"deduce", phonetic:"/dɪˈdjuːs/", partOfSpeech:"verb", meaning:"推断，推知", example:"Candidates must deduce the writer's viewpoint from limited clues.", exampleCn:"考生必须从有限线索中推断作者的观点。", quiz:["deduce","debate","deliver","design"] },
      { level:"hard", word:"differentiate", phonetic:"/ˌdɪf.əˈren.ʃi.eɪt/", partOfSpeech:"verb", meaning:"区分，辨别", example:"Strong answers differentiate between short-term and long-term effects.", exampleCn:"高分答案会区分短期影响和长期影响。", quiz:["differentiate","deteriorate","demonstrate","duplicate"] },
      { level:"hard", word:"contradict", phonetic:"/ˌkɒn.trəˈdɪkt/", partOfSpeech:"verb", meaning:"与…矛盾；反驳", example:"The second graph appears to contradict the earlier conclusion.", exampleCn:"第二张图似乎与先前的结论相矛盾。", quiz:["contradict","contribute","construct","conclude"] },
      { level:"hard", word:"critique", phonetic:"/krɪˈtiːk/", partOfSpeech:"noun", meaning:"评论；评析", example:"A sophisticated response includes a critique of the proposed solution.", exampleCn:"高阶回答通常会包含对所提方案的评析。", quiz:["critique","criteria","crisis","crystal"] },
      { level:"hard", word:"devise", phonetic:"/dɪˈvaɪz/", partOfSpeech:"verb", meaning:"设计，构想", example:"Governments need to devise policies that balance growth and equity.", exampleCn:"政府需要设计兼顾增长与公平的政策。", quiz:["devise","derive","divide","debate"] },
      { level:"hard", word:"convey", phonetic:"/kənˈveɪ/", partOfSpeech:"verb", meaning:"传达，表达", example:"Your topic sentence should convey the paragraph's main focus immediately.", exampleCn:"你的主题句应立刻传达该段的核心重点。", quiz:["convey","convert","convince","compose"] },
      { level:"hard", word:"concrete", phonetic:"/ˈkɒŋ.kriːt/", partOfSpeech:"adjective", meaning:"具体的，明确的", example:"Examiners reward arguments supported by concrete examples.", exampleCn:"考官会给有具体例子支撑的论点更高评价。", quiz:["concrete","confident","constant","conventional"] },
      { level:"hard", word:"attribute", phonetic:"/əˈtrɪb.juːt/", partOfSpeech:"verb", meaning:"把…归因于", example:"Some scholars attribute the decline to changes in public funding.", exampleCn:"一些学者把这种下降归因于公共资金的变化。", quiz:["attribute","allocate","alternate","accumulate"] },
      { level:"hard", word:"disparity", phonetic:"/dɪˈspær.ə.ti/", partOfSpeech:"noun", meaning:"差异，不平等", example:"The report highlights the disparity between urban and rural education.", exampleCn:"报告强调了城乡教育之间的差距。", quiz:["disparity","prosperity","similarity","severity"] },
      { level:"hard", word:"feasible", phonetic:"/ˈfiː.zə.bəl/", partOfSpeech:"adjective", meaning:"可行的", example:"The proposal sounds ideal, but it may not be financially feasible.", exampleCn:"这个提议听起来很理想，但在财务上未必可行。", quiz:["feasible","flexible","favourable","functional"] },
      { level:"hard", word:"implicit", phonetic:"/ɪmˈplɪs.ɪt/", partOfSpeech:"adjective", meaning:"含蓄的；隐含的", example:"The writer's criticism is implicit rather than openly stated.", exampleCn:"作者的批评是隐含的，而不是直接说出来的。", quiz:["implicit","empirical","explicit","important"] },
      { level:"hard", word:"notion", phonetic:"/ˈnəʊ.ʃən/", partOfSpeech:"noun", meaning:"观念；看法", example:"The article challenges the notion that technology always improves learning.", exampleCn:"这篇文章质疑了“技术总会改善学习”的观念。", quiz:["notion","nation","motion","option"] },
      { level:"hard", word:"preliminary", phonetic:"/prɪˈlɪm.ɪ.nər.i/", partOfSpeech:"adjective", meaning:"初步的，预备的", example:"The preliminary findings suggest a need for further investigation.", exampleCn:"初步发现表明还需要进一步调查。", quiz:["preliminary","primary","predictable","practical"] },
      { level:"hard", word:"substantiate", phonetic:"/səbˈstæn.ʃi.eɪt/", partOfSpeech:"verb", meaning:"证实，提供依据", example:"You must substantiate broad claims with specific evidence.", exampleCn:"你必须用具体证据来证实宽泛的论断。", quiz:["substantiate","substitute","summarise","sustain"] },
      { level:"hard", word:"undermine", phonetic:"/ˌʌn.dəˈmaɪn/", partOfSpeech:"verb", meaning:"削弱，损害", example:"Poor data selection can undermine the credibility of an argument.", exampleCn:"糟糕的数据选择会削弱论证的可信度。", quiz:["undermine","undergo","underestimate","underlie"] },
      { level:"very-easy", word:"task", phonetic:"/tɑːsk/", meaning:"任务，题目", example:"Read the task carefully before you start writing.", exampleCn:"开始写作前请仔细阅读题目。", quiz:["task","talk","text","time"] },
      { level:"very-easy", word:"speaker", phonetic:"/ˈspiː.kə(r)/", meaning:"说话者", example:"Listen carefully to the speaker in Part 2.", exampleCn:"请认真听第二部分的说话者。", quiz:["speaker","student","station","sentence"] },
      { level:"very-easy", word:"paragraph", phonetic:"/ˈpær.ə.ɡrɑːf/", meaning:"段落", example:"Each paragraph should focus on one main idea.", exampleCn:"每一段都应该集中表达一个中心思想。", quiz:["paragraph","platform","particle","programme"] },
      { level:"very-easy", word:"chart", phonetic:"/tʃɑːt/", meaning:"图表", example:"The chart shows changes over a ten-year period.", exampleCn:"这张图表显示了十年间的变化。", quiz:["chart","choice","course","cause"] },
      { level:"very-easy", word:"table", phonetic:"/ˈteɪ.bəl/", meaning:"表格", example:"The table compares the figures for four countries.", exampleCn:"这张表格比较了四个国家的数据。", quiz:["table","title","topic","test"] },
      { level:"easy", word:"opinion", phonetic:"/əˈpɪn.jən/", meaning:"观点，看法", example:"You need to explain your opinion clearly in Task 2.", exampleCn:"你需要在写作 Task 2 中清楚表达你的观点。", quiz:["opinion","option","operation","occasion"] },
      { level:"easy", word:"heading", phonetic:"/ˈhed.ɪŋ/", meaning:"标题，小标题", example:"Choose the correct heading for each paragraph.", exampleCn:"为每个段落选出正确的小标题。", quiz:["heading","hearing","housing","helping"] },
      { level:"easy", word:"summary", phonetic:"/ˈsʌm.ər.i/", meaning:"总结，摘要", example:"Complete the summary using words from the passage.", exampleCn:"用文章中的词完成摘要。", quiz:["summary","survey","section","subject"] },
      { level:"easy", word:"facility", phonetic:"/fəˈsɪl.ə.ti/", meaning:"设施", example:"The listening talk describes the sports facilities on campus.", exampleCn:"听力材料描述了校园里的体育设施。", quiz:["facility","festival","formula","feature"] },
      { level:"easy", word:"overview", phonetic:"/ˈəʊ.və.vjuː/", meaning:"概述", example:"A good Task 1 answer includes a clear overview.", exampleCn:"一篇好的 Task 1 答案应包含清晰的概述。", quiz:["overview","outlook","outline","outcome"] },
      { level:"medium", word:"perspective", phonetic:"/pəˈspek.tɪv/", meaning:"观点，视角", example:"The passage presents two different perspectives on the issue.", exampleCn:"这篇文章展示了关于该问题的两种不同视角。", quiz:["perspective","performance","preference","procedure"] },
      { level:"medium", word:"illustrate", phonetic:"/ˈɪl.ə.streɪt/", meaning:"说明，阐明", example:"Use examples to illustrate your main point.", exampleCn:"用例子来说明你的主要观点。", quiz:["illustrate","integrate","imitate","indicate"] },
      { level:"medium", word:"contrast", phonetic:"/ˈkɒn.trɑːst/", meaning:"对比，形成对照", example:"The essay should contrast the advantages and disadvantages.", exampleCn:"这篇文章应对比优点和缺点。", quiz:["contrast","contact","context","contract"] },
      { level:"medium", word:"paraphrase", phonetic:"/ˈpær.ə.freɪz/", meaning:"改写，换一种说法", example:"In Speaking, you should paraphrase the question naturally.", exampleCn:"在口语中，你应该自然地改写问题。", quiz:["paraphrase","paragraph","parameter","paradigm"] },
      { level:"medium", word:"orientation", phonetic:"/ˌɔː.ri.enˈteɪ.ʃən/", meaning:"迎新说明；方向定位", example:"The listening section mentions an orientation session for new students.", exampleCn:"听力部分提到了新生迎新说明会。", quiz:["orientation","organisation","obligation","operation"] },
      { level:"hard", word:"articulate", phonetic:"/ɑːˈtɪk.jə.lət/", meaning:"清晰表达", example:"Strong candidates articulate complex ideas with confidence.", exampleCn:"高分考生能够自信地清晰表达复杂观点。", quiz:["articulate","alternate","accumulate","appreciate"] },
      { level:"hard", word:"cohesion", phonetic:"/kəʊˈhiː.ʒən/", meaning:"衔接，连贯性", example:"Linking words improve cohesion in your essay.", exampleCn:"连接词能提升文章的衔接性。", quiz:["cohesion","collision","commission","conclusion"] },
      { level:"hard", word:"justification", phonetic:"/ˌdʒʌs.tɪ.fɪˈkeɪ.ʃən/", meaning:"论证，理由说明", example:"Your argument needs clear justification and relevant examples.", exampleCn:"你的论点需要清晰的论证和相关例子。", quiz:["justification","clarification","qualification","identification"] },
      { level:"hard", word:"infer", phonetic:"/ɪnˈfɜː(r)/", meaning:"推断", example:"Some reading questions require you to infer the writer's attitude.", exampleCn:"有些阅读题需要你推断作者的态度。", quiz:["infer","inform","inject","invest"] },
      { level:"hard", word:"salient", phonetic:"/ˈseɪ.li.ənt/", meaning:"最重要的，显著的", example:"Focus on the most salient features in the graph.", exampleCn:"重点写图表中最显著的特征。", quiz:["salient","silent","similar","steady"] },
      { level:"hard", word:"implication", phonetic:"/ˌɪm.plɪˈkeɪ.ʃən/", meaning:"影响，含义", example:"You should explain the implications of the trend in your essay.", exampleCn:"你应该在文章中解释这一趋势所带来的影响。", quiz:["implication","application","qualification","obligation"] }
    ]
  };

  const DAILY_SCENES = [
    {
      id: "home",
      title: "家里",
      desc: "房间、三餐、起居这些每天都会遇到的词。",
      words: ["house","bathroom","window","door","table","kitchen","clean","laundry","shower","breakfast","comfortable","prepare","organize","replace","routine","essential","maintain","convenient","responsible","suitable"]
    },
    {
      id: "going-out",
      title: "出门",
      desc: "交通、天气、出行安排和外出沟通。",
      words: ["bus","umbrella","phone","morning","today","traffic","ticket","travel","station","wallet","commute","available","arrange","remind","right away","flexible","independent","confident","temporary","necessary"]
    },
    {
      id: "shopping",
      title: "购物",
      desc: "买菜、付款、拿小票这些真实场景常用词。",
      words: ["shop","coffee","bread","apple","water","market","grocery","breakfast","receipt","change","payment","delivery","quality","available","prefer","convenient","recommend","responsible","particular","suitable"]
    },
    {
      id: "work",
      title: "工作",
      desc: "办公室、回复消息、安排工作时最常见的表达。",
      words: ["coffee","phone","book","chair","table","office","message","busy","practice","answer","organize","arrange","support","suggest","prepare","professional","responsible","efficient","communication","confident"]
    },
    {
      id: "doctor",
      title: "看病",
      desc: "预约、看医生、买药和描述身体状态。",
      words: ["doctor","fever","tired","water","help","appointment","medicine","pharmacy","healthy","What happened?","patient","immediately","support","remind","emergency","necessary","urgent","responsive","hesitate","Call an ambulance"]
    },
    {
      id: "social",
      title: "社交 / 人际",
      desc: "打招呼、表达同意、委婉拒绝和维系关系的高频口语。",
      words: ["Hey","friend","family","hello","okay","Long time no see","I agree","Let's catch up","How's it going?","Nice to meet you","That makes sense","I'd rather not","prefer","available","Are you free tomorrow?","confident","communication","encourage","familiar","consider"]
    },
    {
      id: "emotions",
      title: "情绪表达",
      desc: "开心、失望、紧张、吐槽和强调语气都放在这里。",
      words: ["happy","excited","sad","angry","tired","nervous","relaxed","annoying","Seriously","calm down","disappointed","Literally","stressed","balance","patient","frustrated","overwhelmed","embarrassed","relieved","encourage"]
    },
    {
      id: "time",
      title: "时间 / 安排",
      desc: "约时间、改时间、迟到、频率和临时安排的常用表达。",
      words: ["today","tomorrow","now","morning","early","I'm running late","once a week","recently","on time","weekend","Are you free tomorrow?","Can we reschedule?","immediately","this weekend","right away","urgent","temporary","necessary","flexible","particular"]
    },
    {
      id: "phone-online",
      title: "电话 / 线上沟通",
      desc: "打电话开场、听不清、转接、留言和发链接这些都会用到。",
      words: ["phone","hello","sorry","okay","help","message","hold on","pick up","Can you help me?","It's not working","Hi, I'm calling about...","Sorry, you cut out","Can I leave a message?","send me the link","speakerphone","I'll put you through","responsive","professional","communication","urgent"]
    },
    {
      id: "emergency",
      title: "紧急 / 问题处理",
      desc: "求助、描述东西坏了、丢东西和紧急情况处理。",
      words: ["doctor","phone","help","now","sorry","Can you help me?","It's not working","I lost my...","broken","What happened?","emergency","immediately","support","available","right away","Call an ambulance","urgent","responsive","necessary","hesitate"]
    },
    {
      id: "renting",
      title: "租房 / 搬家",
      desc: "看房、签合同、水电账单和跟房东沟通。",
      words: ["rent","flat","key","lock","tap","move in","move out","landlord","tenant","deposit","furnished","utilities","inspection","notice","appliance","renew","viewings","electricity bill","lease","bond","overdue","property","reference","condition report","maintenance request","meter reading","suburb","strata fees","tenancy","dispute","evict","deduct","sublease","outgoings","penalty clause"]
    }
  ];
  const IELTS_SCENES = [
    {
      id: "listening-part1",
      title: "Listening Part 1",
      desc: "官方说明里的日常社交对话，例如 travel arrangements。",
      words: ["task","speaker","topic","table","result","facility","heading","summary","access","research","orientation","paraphrase","perspective","priority","evaluate","infer","articulate","ambiguous","salient","trajectory"]
    },
    {
      id: "listening-part2",
      title: "Listening Part 2",
      desc: "官方说明里的日常独白，例如 local facilities。",
      words: ["speaker","task","area","chart","table","facility","overview","trend","decline","statistic","orientation","illustrate","contrast","priority","evaluate","cohesion","coherent","salient","implication","trajectory"]
    },
    {
      id: "listening-part3",
      title: "Listening Part 3",
      desc: "官方说明里的教育讨论，例如 students with a tutor。",
      words: ["topic","task","area","method","issue","opinion","challenge","research","resource","significant","perspective","paraphrase","contrast","assumption","priority","criteria","derive","credible","articulate","coherent","justification","infer","scrutinise"]
    },
    {
      id: "listening-part4",
      title: "Listening Part 4",
      desc: "官方说明里的学术独白，重在笔记和主旨信息。",
      words: ["speaker","topic","source","data","result","heading","research","significant","resource","facility","perspective","phenomenon","implement","evaluate","priority","dimension","anticipate","deduce","empirical","corroborate","ambiguous","holistic","trajectory"]
    },
    {
      id: "speaking-part1",
      title: "Speaking Part 1",
      desc: "官方说明里的 familiar topics，如 home, family, work, studies。",
      words: ["topic","area","culture","benefit","task","opinion","challenge","impact","trend","access","perspective","paraphrase","illustrate","contrast","evaluate","articulate","coherent","infer","holistic","scrutinise"]
    },
    {
      id: "speaking-part2",
      title: "Speaking Part 2",
      desc: "官方说明里的 long turn task card 与 1 分钟准备。",
      words: ["task","topic","area","culture","benefit","summary","overview","trend","challenge","impact","perspective","illustrate","contrast","paraphrase","priority","articulate","coherent","justification","salient","holistic"]
    },
    {
      id: "speaking-part3",
      title: "Speaking Part 3",
      desc: "官方说明里的 abstract discussion，强调 analyse / discuss / speculate。",
      words: ["topic","issue","problem","area","benefit","opinion","challenge","impact","trend","access","controversial","perspective","contrast","evaluate","assumption","relevant","justify","articulate","coherent","justification","scrutinise","implication","notion"]
    },
    {
      id: "reading-headings",
      title: "Reading Headings",
      desc: "官方 Reading 题型里的 matching headings 与 main idea。",
      words: ["paragraph","topic","source","method","issue","heading","summary","research","resource","significant","perspective","contrast","phenomenon","assumption","implement","depict","differentiate","infer","empirical","corroborate","scrutinise","ambiguous"]
    },
    {
      id: "reading-summary-views",
      title: "Reading Summary / Views",
      desc: "官方 Reading 题型里的 summary completion 与 writer views/claims。",
      words: ["task","source","result","factor","issue","summary","access","research","resource","statistic","perspective","contrast","phenomenon","assumption","clarify","context","implicit","evaluate","infer","empirical","coherent","corroborate","implication"]
    },
    {
      id: "writing-task1",
      title: "Writing Task 1",
      desc: "官方说明里的 graph, table, chart, diagram, process, map。",
      words: ["chart","table","task","data","result","overview","trend","decline","statistic","significant","illustrate","contrast","evaluate","depict","consistent","cumulative","sector","shift","stability","implement","assumption","cohesion","coherent","salient","trajectory","implication"]
    },
    {
      id: "writing-task2",
      title: "Writing Task 2",
      desc: "官方说明里的 opinion, argument, problem, discussion essays。",
      words: ["topic","task","issue","opinion","problem","benefit","challenge","impact","resource","significant","perspective","contrast","evaluate","assumption","priority","framework","transform","constitute","critique","devise","convey","concrete","attribute","disparity","feasible","substantiate","undermine","cohesion","justification","coherent","mitigate","holistic"]
    }
  ];

  const LEVEL_LABEL = { "very-easy":"非常简单", "easy":"简单", "medium":"中等", "hard":"难" };
  const LEVELS = ["very-easy","easy","medium","hard"];
  const CATEGORY_LABEL = { daily:"日常用词", ielts:"雅思词汇", mywords:"我的单词" };
  const GROUP_SIZE = 5;

  const EXTRA_DAILY_WORDS = [
    { level:"easy", word:"bedroom", phonetic:"/ˈbed.ruːm/", meaning:"卧室", example:"The bedroom is quiet and bright in the morning.", exampleCn:"这个卧室早上很安静也很明亮。", quiz:["kitchen","bedroom","garage","office"] },
    { level:"easy", word:"fridge", phonetic:"/frɪdʒ/", meaning:"冰箱", example:"There is some juice in the fridge.", exampleCn:"冰箱里有一些果汁。", quiz:["fridge","drawer","mirror","shelf"] },
    { level:"medium", word:"vacuum", phonetic:"/ˈvæk.juːm/", meaning:"用吸尘器打扫；吸尘器", example:"I need to vacuum the living room before guests arrive.", exampleCn:"客人来之前我得把客厅吸一下。", quiz:["vacuum","repair","decorate","deliver"] },
    { level:"easy", word:"subway", phonetic:"/ˈsʌb.weɪ/", meaning:"地铁", example:"We usually take the subway into the city.", exampleCn:"我们通常坐地铁进城。", quiz:["subway","ferry","bridge","platform"] },
    { level:"medium", word:"delay", phonetic:"/dɪˈleɪ/", meaning:"延误；推迟", example:"The flight was delayed because of the weather.", exampleCn:"航班因为天气原因延误了。", quiz:["delay","direction","detail","design"] },
    { level:"easy", word:"map", phonetic:"/mæp/", meaning:"地图", example:"Open the map and check the fastest route.", exampleCn:"打开地图看一下最快路线。", quiz:["map","card","glass","screen"] },
    { level:"easy", word:"refund", phonetic:"/ˈriː.fʌnd/", meaning:"退款", example:"You can ask for a refund if the item is faulty.", exampleCn:"如果商品有问题，你可以申请退款。", quiz:["refund","reward","review","receipt"] },
    { level:"easy", word:"discount", phonetic:"/ˈdɪs.kaʊnt/", meaning:"折扣", example:"These shoes are on discount this weekend.", exampleCn:"这双鞋这个周末在打折。", quiz:["discount","distance","display","document"] },
    { level:"easy", word:"size", phonetic:"/saɪz/", meaning:"尺寸，尺码", example:"Do you have this jacket in a smaller size?", exampleCn:"这件夹克有更小的尺码吗？", quiz:["size","shape","space","scene"] },
    { level:"easy", word:"meeting", phonetic:"/ˈmiː.tɪŋ/", meaning:"会议", example:"I have a team meeting after lunch.", exampleCn:"午饭后我有个团队会议。", quiz:["meeting","message","manager","method"] },
    { level:"easy", word:"deadline", phonetic:"/ˈded.laɪn/", meaning:"截止日期", example:"The deadline for the report is Friday afternoon.", exampleCn:"这份报告的截止日期是周五下午。", quiz:["deadline","headline","guideline","airline"] },
    { level:"easy", word:"colleague", phonetic:"/ˈkɒl.iːɡ/", meaning:"同事", example:"My colleague helped me finish the task on time.", exampleCn:"我的同事帮我按时完成了任务。", quiz:["colleague","customer","neighbor","passenger"] },
    { level:"easy", word:"cough", phonetic:"/kɒf/", meaning:"咳嗽", example:"He has a bad cough and needs to rest.", exampleCn:"他咳得很厉害，需要休息。", quiz:["cough","fever","bruise","check"] },
    { level:"medium", word:"allergy", phonetic:"/ˈæl.ə.dʒi/", meaning:"过敏", example:"Please tell the doctor if you have any allergy.", exampleCn:"如果你有过敏情况，请告诉医生。", quiz:["allergy","energy","injury","therapy"] },
    { level:"medium", word:"symptom", phonetic:"/ˈsɪmp.təm/", meaning:"症状", example:"A sore throat can be a common symptom of a cold.", exampleCn:"喉咙痛可能是感冒的常见症状。", quiz:["symptom","system","signal","season"] },
    { level:"easy", word:"reply", phonetic:"/rɪˈplaɪ/", meaning:"回复", example:"Please reply to my message when you are free.", exampleCn:"你有空的时候请回复我的消息。", quiz:["reply","repeat","return","remove"] },
    { level:"medium", word:"introduce", phonetic:"/ˌɪn.trəˈdjuːs/", meaning:"介绍，引见", example:"Let me introduce you to my friend from work.", exampleCn:"让我把你介绍给我工作上的朋友。", quiz:["introduce","interrupt","influence","imagine"] },
    { level:"easy", word:"polite", phonetic:"/pəˈlaɪt/", meaning:"礼貌的", example:"It is polite to thank people for their help.", exampleCn:"对别人的帮助表示感谢是很礼貌的。", quiz:["polite","private","simple","honest"] },
    { level:"easy", word:"worried", phonetic:"/ˈwʌr.id/", meaning:"担心的", example:"She felt worried when her son came home late.", exampleCn:"她儿子晚回家时，她很担心。", quiz:["worried","excited","careful","bored"] },
    { level:"easy", word:"proud", phonetic:"/praʊd/", meaning:"自豪的", example:"Her parents are proud of her progress.", exampleCn:"她的父母为她的进步感到自豪。", quiz:["proud","patient","quiet","gentle"] },
    { level:"easy", word:"awkward", phonetic:"/ˈɔːk.wəd/", meaning:"尴尬的", example:"There was an awkward silence after the joke.", exampleCn:"那个玩笑后出现了一阵尴尬的沉默。", quiz:["awkward","active","friendly","similar"] },
    { level:"medium", word:"calendar", phonetic:"/ˈkæl.ən.də(r)/", meaning:"日历；日程表", example:"Check the calendar before you confirm the meeting time.", exampleCn:"确认会议时间前先看一下日程表。", quiz:["calendar","computer","counter","cabinet"] },
    { level:"medium", word:"postpone", phonetic:"/pəʊstˈpəʊn/", meaning:"推迟，延期", example:"We may need to postpone the trip because of the rain.", exampleCn:"因为下雨，我们可能需要推迟这次出行。", quiz:["postpone","prevent","prepare","protect"] },
    { level:"medium", word:"signal", phonetic:"/ˈsɪɡ.nəl/", meaning:"信号", example:"The phone signal is weak in this building.", exampleCn:"这栋楼里的手机信号很弱。", quiz:["signal","screen","speech","switch"] },
    { level:"easy", word:"mute", phonetic:"/mjuːt/", meaning:"静音", example:"Please mute your microphone during the online meeting.", exampleCn:"线上会议期间请把麦克风静音。", quiz:["mute","move","mix","mark"] },
    { level:"medium", word:"voicemail", phonetic:"/ˈvɔɪs.meɪl/", meaning:"语音留言", example:"I left a voicemail because no one answered the call.", exampleCn:"因为没人接电话，我留了语音留言。", quiz:["voicemail","video","voice","volume"] },
    { level:"easy", word:"accident", phonetic:"/ˈæk.sɪ.dənt/", meaning:"事故，意外", example:"There was a small accident near the station this morning.", exampleCn:"今天早上车站附近发生了一起小事故。", quiz:["accident","activity","argument","arrival"] },
    { level:"easy", word:"missing", phonetic:"/ˈmɪs.ɪŋ/", meaning:"丢失的；不见的", example:"My wallet is missing, and I cannot find it anywhere.", exampleCn:"我的钱包不见了，到处都找不到。", quiz:["missing","moving","modern","minor"] },
    { level:"easy", word:"damaged", phonetic:"/ˈdæm.ɪdʒd/", meaning:"损坏的", example:"The box arrived damaged, so I took photos first.", exampleCn:"箱子送到时已经坏了，所以我先拍了照片。", quiz:["damaged","delayed","different","discounted"] },
    { level:"easy", word:"charger", phonetic:"/ˈtʃɑː.dʒə(r)/", meaning:"充电器", example:"I forgot to bring my phone charger today.", exampleCn:"我今天忘记带手机充电器了。", quiz:["charger","speaker","blanket","notebook"] },
    { level:"easy", word:"blanket", phonetic:"/ˈblæŋ.kɪt/", meaning:"毯子", example:"There is an extra blanket in the bedroom closet.", exampleCn:"卧室衣柜里还有一条备用毯子。", quiz:["blanket","pillow","mirror","drawer"] },
    { level:"easy", word:"leftover", phonetic:"/ˈleftˌəʊ.və(r)/", meaning:"剩菜；剩下的食物", example:"We can keep the leftover soup for tomorrow.", exampleCn:"我们可以把剩下的汤留到明天。", quiz:["leftover","delivery","dessert","laundry"] },
    { level:"easy", word:"platform", phonetic:"/ˈplæt.fɔːm/", meaning:"站台", example:"The train to the airport leaves from platform three.", exampleCn:"去机场的火车从三号站台出发。", quiz:["platform","tunnel","traffic","ticket"] },
    { level:"easy", word:"fare", phonetic:"/feə(r)/", meaning:"车费，票价", example:"The bus fare is cheaper if you use a card.", exampleCn:"如果刷卡，公交车费会更便宜。", quiz:["fare","file","form","floor"] },
    { level:"medium", word:"reschedule", phonetic:"/ˌriːˈʃed.juːl/", meaning:"改期，重新安排", example:"Can we reschedule the appointment for next week?", exampleCn:"我们可以把预约改到下周吗？", quiz:["reschedule","replace","remember","respond"] },
    { level:"medium", word:"transfer", phonetic:"/trænsˈfɜː(r)/", meaning:"转车；转账；转移", example:"You need to transfer at Central Station.", exampleCn:"你需要在中央车站换乘。", quiz:["transfer","traffic","transit","translate"] },
    { level:"easy", word:"out of stock", phonetic:"/ˌaʊt əv ˈstɒk/", meaning:"缺货", example:"Sorry, this size is out of stock right now.", exampleCn:"抱歉，这个尺码现在缺货。", quiz:["out of stock","on sale","brand new","in cash"] },
    { level:"easy", word:"cashier", phonetic:"/kæʃˈɪə(r)/", meaning:"收银员", example:"The cashier asked whether I needed a bag.", exampleCn:"收银员问我需不需要袋子。", quiz:["cashier","customer","manager","driver"] },
    { level:"easy", word:"checkout", phonetic:"/ˈtʃek.aʊt/", meaning:"结账台；结账", example:"The checkout line is quite long this evening.", exampleCn:"今晚结账队伍挺长。", quiz:["checkout","discount","closet","counter"] },
    { level:"easy", word:"takeout", phonetic:"/ˈteɪk.aʊt/", meaning:"外卖，打包带走", example:"We ordered takeout because nobody wanted to cook.", exampleCn:"因为没人想做饭，我们点了外卖。", quiz:["takeout","breakfast","payment","message"] },
    { level:"easy", word:"sore throat", phonetic:"/ˌsɔː ˈθrəʊt/", meaning:"喉咙痛", example:"I have a sore throat, so I do not want iced drinks.", exampleCn:"我喉咙痛，所以不想喝冰饮。", quiz:["sore throat","stomachache","back pain","headache"] },
    { level:"medium", word:"prescription", phonetic:"/prɪˈskrɪp.ʃən/", meaning:"处方", example:"The doctor wrote a prescription for the medicine.", exampleCn:"医生给这个药开了处方。", quiz:["prescription","description","preparation","permission"] },
    { level:"easy", word:"sick leave", phonetic:"/ˌsɪk ˈliːv/", meaning:"病假", example:"She took sick leave and stayed home for two days.", exampleCn:"她请了病假，在家休息了两天。", quiz:["sick leave","annual leave","late fee","office hour"] },
    { level:"easy", word:"update", phonetic:"/ʌpˈdeɪt/", meaning:"更新；最新消息", example:"Please send me an update before the meeting.", exampleCn:"开会前请给我一个最新进展。", quiz:["update","upload","invite","outlook"] },
    { level:"easy", word:"follow up", phonetic:"/ˌfɒl.əʊ ˈʌp/", meaning:"跟进", example:"I will follow up with the client tomorrow morning.", exampleCn:"我明天早上会继续跟进这位客户。", quiz:["follow up","look after","pick up","turn down"] },
    { level:"easy", word:"log in", phonetic:"/ˌlɒɡ ˈɪn/", meaning:"登录", example:"I cannot log in to my account on the website.", exampleCn:"我没法登录网站上的账号。", quiz:["log in","sign off","fill out","shut down"] },
    { level:"medium", word:"attachment", phonetic:"/əˈtætʃ.mənt/", meaning:"附件", example:"I added the file as an attachment in the email.", exampleCn:"我把文件作为附件加在邮件里了。", quiz:["attachment","agreement","arrangement","announcement"] },
    { level:"easy", word:"hang up", phonetic:"/ˌhæŋ ˈʌp/", meaning:"挂电话", example:"Wait, do not hang up yet.", exampleCn:"等一下，先别挂电话。", quiz:["hang up","hold on","pick up","call back"] },
    { level:"easy", word:"call back", phonetic:"/ˌkɔːl ˈbæk/", meaning:"回电话，回拨", example:"I was in a meeting, so I will call back later.", exampleCn:"我刚才在开会，所以晚点会回电话。", quiz:["call back","sign in","check out","show up"] },
    { level:"easy", word:"password", phonetic:"/ˈpɑːs.wɜːd/", meaning:"密码", example:"I changed my password last night.", exampleCn:"我昨晚改了密码。", quiz:["password","postcard","platform","payment"] },
    { level:"easy", word:"lost and found", phonetic:"/ˌlɒst ən ˈfaʊnd/", meaning:"失物招领处", example:"You should ask the lost and found desk first.", exampleCn:"你应该先去问问失物招领处。", quiz:["lost and found","customer service","waiting room","ticket office"] },
    { level:"medium", word:"report", phonetic:"/rɪˈpɔːt/", meaning:"报告；报失；报告情况", example:"I need to report that my card was stolen.", exampleCn:"我需要报告一下我的卡被偷了。", quiz:["report","repeat","replace","refund"] },
    { level:"easy", word:"hanger", phonetic:"/ˈhæŋ.ə(r)/", partOfSpeech:"noun", meaning:"衣架", example:"There are two empty hangers in the closet.", exampleCn:"衣柜里有两个空衣架。", quiz:["hanger","drawer","pillow","blanket"] },
    { level:"easy", word:"shelf", phonetic:"/ʃelf/", partOfSpeech:"noun", meaning:"架子，搁板", example:"The cups are on the top shelf.", exampleCn:"杯子在最上面的架子上。", quiz:["shelf","mirror","carpet","curtain"] },
    { level:"easy", word:"drawer", phonetic:"/drɔː(r)/", partOfSpeech:"noun", meaning:"抽屉", example:"I keep my keys in the top drawer.", exampleCn:"我把钥匙放在最上面的抽屉里。", quiz:["drawer","window","basket","sticker"] },
    { level:"easy", word:"mirror", phonetic:"/ˈmɪr.ə(r)/", partOfSpeech:"noun", meaning:"镜子", example:"She checked her hair in the mirror.", exampleCn:"她对着镜子整理了一下头发。", quiz:["mirror","ladder","heater","wallet"] },
    { level:"easy", word:"towel", phonetic:"/ˈtaʊ.əl/", partOfSpeech:"noun", meaning:"毛巾", example:"Please bring a clean towel for the guest.", exampleCn:"请给客人拿一条干净的毛巾。", quiz:["towel","ticket","pillow","charger"] },
    { level:"easy", word:"crosswalk", phonetic:"/ˈkrɒs.wɔːk/", partOfSpeech:"noun", meaning:"人行横道", example:"Wait at the crosswalk until the light turns green.", exampleCn:"在红绿灯变绿之前请在人行横道前等候。", quiz:["crosswalk","platform","highway","tunnel"] },
    { level:"easy", word:"helmet", phonetic:"/ˈhel.mɪt/", partOfSpeech:"noun", meaning:"头盔", example:"Always wear a helmet when riding a bike.", exampleCn:"骑自行车时一定要戴头盔。", quiz:["helmet","wallet","uniform","receipt"] },
    { level:"easy", word:"route", phonetic:"/ruːt/", partOfSpeech:"noun", meaning:"路线", example:"This bus route goes straight to the station.", exampleCn:"这条公交线路直达车站。", quiz:["route","reason","report","result"] },
    { level:"easy", word:"sidewalk", phonetic:"/ˈsaɪd.wɔːk/", partOfSpeech:"noun", meaning:"人行道", example:"Please keep to the sidewalk near the main road.", exampleCn:"在主路附近请走人行道。", quiz:["sidewalk","hallway","checkout","bookmark"] },
    { level:"easy", word:"seat", phonetic:"/siːt/", partOfSpeech:"noun", meaning:"座位", example:"Is this seat taken?", exampleCn:"这个座位有人吗？", quiz:["seat","screen","plate","signal"] },
    { level:"easy", word:"coupon", phonetic:"/ˈkuː.pɒn/", partOfSpeech:"noun", meaning:"优惠券", example:"I used a coupon and saved five dollars.", exampleCn:"我用了优惠券，省了五块钱。", quiz:["coupon","counter","receipt","outlet"] },
    { level:"easy", word:"ingredient", phonetic:"/ɪnˈɡriː.di.ənt/", partOfSpeech:"noun", meaning:"食材，配料", example:"Check the ingredient list before you buy it.", exampleCn:"买之前先看一下配料表。", quiz:["ingredient","equipment","discount","department"] },
    { level:"easy", word:"flavor", phonetic:"/ˈfleɪ.və(r)/", partOfSpeech:"noun", meaning:"味道，口味", example:"This yogurt comes in three flavors.", exampleCn:"这种酸奶有三种口味。", quiz:["flavor","flower","market","menu"] },
    { level:"easy", word:"spicy", phonetic:"/ˈspaɪ.si/", partOfSpeech:"adjective", meaning:"辣的", example:"I like spicy noodles, but my sister does not.", exampleCn:"我喜欢吃辣面，但我妹妹不喜欢。", quiz:["spicy","sweet","quiet","broken"] },
    { level:"easy", word:"cart", phonetic:"/kɑːt/", partOfSpeech:"noun", meaning:"购物车", example:"The cart is full, so we can go to checkout now.", exampleCn:"购物车已经满了，我们现在可以去结账了。", quiz:["cart","cash","shelf","gate"] },
    { level:"easy", word:"printer", phonetic:"/ˈprɪn.tə(r)/", partOfSpeech:"noun", meaning:"打印机", example:"The printer is out of paper again.", exampleCn:"打印机又没纸了。", quiz:["printer","charger","router","speaker"] },
    { level:"easy", word:"document", phonetic:"/ˈdɒk.jə.mənt/", partOfSpeech:"noun", meaning:"文件，文档", example:"Please attach the document to your email.", exampleCn:"请把文件附在邮件里。", quiz:["document","discount","calendar","projector"] },
    { level:"easy", word:"folder", phonetic:"/ˈfəʊl.də(r)/", partOfSpeech:"noun", meaning:"文件夹", example:"I saved the photo in the wrong folder.", exampleCn:"我把照片存进了错误的文件夹。", quiz:["folder","window","receipt","cabinet"] },
    { level:"easy", word:"notice", phonetic:"/ˈnəʊ.tɪs/", partOfSpeech:"noun", meaning:"通知，公告", example:"Did you read the notice from the office?", exampleCn:"你看办公室发的通知了吗？", quiz:["notice","number","answer","station"] },
    { level:"easy", word:"submit", phonetic:"/səbˈmɪt/", partOfSpeech:"verb", meaning:"提交", example:"You need to submit the form before noon.", exampleCn:"你需要在中午前提交这张表。", quiz:["submit","collect","replace","travel"] },
    { level:"easy", word:"dizzy", phonetic:"/ˈdɪz.i/", partOfSpeech:"adjective", meaning:"头晕的", example:"I felt dizzy after standing up too quickly.", exampleCn:"我起身太快后觉得有点头晕。", quiz:["dizzy","hungry","healthy","careful"] },
    { level:"easy", word:"clinic", phonetic:"/ˈklɪn.ɪk/", partOfSpeech:"noun", meaning:"诊所", example:"The clinic opens at eight in the morning.", exampleCn:"这家诊所早上八点开门。", quiz:["clinic","market","garage","hostel"] },
    { level:"easy", word:"bandage", phonetic:"/ˈbæn.dɪdʒ/", partOfSpeech:"noun", meaning:"绷带，创可贴", example:"The nurse put a bandage on my finger.", exampleCn:"护士给我的手指贴了创可贴。", quiz:["bandage","battery","blanket","balance"] },
    { level:"easy", word:"painkiller", phonetic:"/ˈpeɪnˌkɪl.ə(r)/", partOfSpeech:"noun", meaning:"止痛药", example:"The doctor gave me a painkiller for my headache.", exampleCn:"医生给了我止痛药来缓解头痛。", quiz:["painkiller","prescription","vitamin","symptom"] },
    { level:"easy", word:"sick", phonetic:"/sɪk/", partOfSpeech:"adjective", meaning:"生病的，不舒服的", example:"He stayed home because he felt sick.", exampleCn:"他觉得不舒服，所以待在家里。", quiz:["sick","calm","ready","polite"] },
    { level:"easy", word:"battery", phonetic:"/ˈbæt.ər.i/", partOfSpeech:"noun", meaning:"电池，电量", example:"My phone battery is almost dead.", exampleCn:"我手机快没电了。", quiz:["battery","blanket","receipt","station"] },
    { level:"easy", word:"screen", phonetic:"/skriːn/", partOfSpeech:"noun", meaning:"屏幕", example:"The screen is too dark to read.", exampleCn:"这个屏幕太暗了，看不清。", quiz:["screen","system","signal","sticker"] },
    { level:"easy", word:"download", phonetic:"/ˌdaʊnˈləʊd/", partOfSpeech:"verb", meaning:"下载", example:"I need to download the file before the meeting.", exampleCn:"我得在开会前把文件下载下来。", quiz:["download","delete","deliver","discover"] },
    { level:"easy", word:"upload", phonetic:"/ˌʌpˈləʊd/", partOfSpeech:"verb", meaning:"上传", example:"Please upload the photo to the shared folder.", exampleCn:"请把照片上传到共享文件夹。", quiz:["upload","update","unlock","underline"] },
    { level:"easy", word:"pillow", phonetic:"/ˈpɪl.əʊ/", partOfSpeech:"noun", meaning:"枕头", example:"This pillow is soft and comfortable.", exampleCn:"这个枕头很软，也很舒服。", quiz:["pillow","blanket","ladder","receipt"] },
    { level:"easy", word:"closet", phonetic:"/ˈklɒz.ɪt/", partOfSpeech:"noun", meaning:"壁橱，衣柜", example:"My winter coats are in the closet.", exampleCn:"我的冬天外套都放在衣柜里。", quiz:["closet","kitchen","screen","ticket"] },
    { level:"easy", word:"lamp", phonetic:"/læmp/", partOfSpeech:"noun", meaning:"台灯，灯", example:"Please turn on the lamp by the bed.", exampleCn:"请把床边的灯打开。", quiz:["lamp","chair","mirror","wallet"] },
    { level:"easy", word:"sink", phonetic:"/sɪŋk/", partOfSpeech:"noun", meaning:"水槽", example:"There are still some dishes in the sink.", exampleCn:"水槽里还有一些盘子。", quiz:["sink","shelf","pocket","gate"] },
    { level:"easy", word:"intersection", phonetic:"/ˌɪn.təˈsek.ʃən/", partOfSpeech:"noun", meaning:"十字路口", example:"Turn left at the next intersection.", exampleCn:"在下一个路口左转。", quiz:["intersection","platform","checklist","balcony"] },
    { level:"easy", word:"backpack", phonetic:"/ˈbæk.pæk/", partOfSpeech:"noun", meaning:"背包", example:"I keep my umbrella in my backpack.", exampleCn:"我把雨伞放在背包里。", quiz:["backpack","helmet","coupon","drawer"] },
    { level:"easy", word:"shortcut", phonetic:"/ˈʃɔːt.kʌt/", partOfSpeech:"noun", meaning:"捷径，近路", example:"This shortcut saves us ten minutes.", exampleCn:"这条近路能帮我们省下十分钟。", quiz:["shortcut","schedule","receipt","station"] },
    { level:"easy", word:"basket", phonetic:"/ˈbɑː.skɪt/", partOfSpeech:"noun", meaning:"篮子，购物篮", example:"Take a basket if you only need a few things.", exampleCn:"如果只买几样东西，就拿个购物篮吧。", quiz:["basket","coupon","receipt","blanket"] },
    { level:"easy", word:"label", phonetic:"/ˈleɪ.bəl/", partOfSpeech:"noun", meaning:"标签", example:"Read the label before you buy the sauce.", exampleCn:"买这瓶酱之前先看看标签。", quiz:["label","ladder","letter","wallet"] },
    { level:"easy", word:"fresh", phonetic:"/freʃ/", partOfSpeech:"adjective", meaning:"新鲜的", example:"These strawberries look fresh.", exampleCn:"这些草莓看起来很新鲜。", quiz:["fresh","cheap","broken","noisy"] },
    { level:"easy", word:"task", phonetic:"/tɑːsk/", partOfSpeech:"noun", meaning:"任务", example:"I need to finish one more task before lunch.", exampleCn:"午饭前我还得完成一个任务。", quiz:["task","ticket","folder","mirror"] },
    { level:"easy", word:"draft", phonetic:"/drɑːft/", partOfSpeech:"noun", meaning:"草稿，初稿", example:"I sent my draft to the team this morning.", exampleCn:"我今天早上把初稿发给团队了。", quiz:["draft","drawer","doctor","driver"] },
    { level:"easy", word:"approve", phonetic:"/əˈpruːv/", partOfSpeech:"verb", meaning:"批准，通过", example:"The manager needs to approve this request first.", exampleCn:"经理需要先批准这个申请。", quiz:["approve","improve","arrive","remove"] },
    { level:"easy", word:"stomachache", phonetic:"/ˈstʌm.ək.eɪk/", partOfSpeech:"noun", meaning:"胃痛，肚子痛", example:"I stayed home because I had a stomachache.", exampleCn:"我因为肚子痛待在家里。", quiz:["stomachache","headlight","medicine","backpack"] },
    { level:"easy", word:"swollen", phonetic:"/ˈswəʊ.lən/", partOfSpeech:"adjective", meaning:"肿了的", example:"My ankle is swollen after the fall.", exampleCn:"摔倒后我的脚踝肿了。", quiz:["swollen","careful","broken","sleepy"] },
    { level:"easy", word:"rest", phonetic:"/rest/", partOfSpeech:"verb", meaning:"休息", example:"The doctor told me to rest for two days.", exampleCn:"医生让我休息两天。", quiz:["rest","reply","record","return"] },
    { level:"easy", word:"checkup", phonetic:"/ˈtʃek.ʌp/", partOfSpeech:"noun", meaning:"体检，检查", example:"I booked a health checkup for next Monday.", exampleCn:"我预约了下周一的体检。", quiz:["checkup","checkout","calendar","cabinet"] },
    { level:"easy", word:"chat", phonetic:"/tʃæt/", partOfSpeech:"verb", meaning:"聊天", example:"We had a quick chat after class.", exampleCn:"我们下课后聊了几句。", quiz:["chat","check","choose","carry"] },
    { level:"easy", word:"greet", phonetic:"/ɡriːt/", partOfSpeech:"verb", meaning:"打招呼，问候", example:"She always greets everyone with a smile.", exampleCn:"她总是笑着跟大家打招呼。", quiz:["greet","forget","invite","borrow"] },
    { level:"easy", word:"grateful", phonetic:"/ˈɡreɪt.fəl/", partOfSpeech:"adjective", meaning:"感激的", example:"I am grateful for your help today.", exampleCn:"我很感谢你今天的帮助。", quiz:["grateful","careless","difficult","awkward"] },
    { level:"easy", word:"upset", phonetic:"/ʌpˈset/", partOfSpeech:"adjective", meaning:"难过的，心烦的", example:"She looked upset after reading the message.", exampleCn:"她看完消息后看起来有点难过。", quiz:["upset","active","quiet","patient"] },
    { level:"easy", word:"notification", phonetic:"/ˌnəʊ.tɪ.fɪˈkeɪ.ʃən/", partOfSpeech:"noun", meaning:"通知，提醒消息", example:"I got a notification from the app just now.", exampleCn:"我刚刚收到 app 的一条通知。", quiz:["notification","invitation","location","conversation"] },
    { level:"easy", word:"Wi-Fi", phonetic:"/ˈwaɪ.faɪ/", partOfSpeech:"noun", meaning:"无线网络", example:"The cafe Wi-Fi is pretty fast today.", exampleCn:"这家咖啡店今天的无线网挺快。", quiz:["Wi-Fi","battery","window","drawer"] },
    { level:"easy", word:"offline", phonetic:"/ˌɒfˈlaɪn/", partOfSpeech:"adjective", meaning:"离线的，不在线的", example:"My phone was offline for an hour.", exampleCn:"我的手机有一个小时不在线。", quiz:["offline","careful","spicy","polite"] },
    { level:"easy", word:"link", phonetic:"/lɪŋk/", partOfSpeech:"noun", meaning:"链接", example:"Can you send me the meeting link again?", exampleCn:"你可以再把会议链接发我一次吗？", quiz:["link","label","lamp","line"] }
  ];

  const SCENE_WORD_ADDITIONS = {
    home: ["bedroom","fridge","vacuum","charger","blanket","leftover","hanger","shelf","drawer","mirror","towel","pillow","closet","lamp","sink"],
    "going-out": ["subway","delay","map","platform","fare","reschedule","transfer","crosswalk","helmet","route","sidewalk","seat","intersection","backpack","shortcut"],
    shopping: ["refund","discount","size","out of stock","cashier","checkout","takeout","coupon","ingredient","flavor","spicy","cart","basket","label","fresh"],
    work: ["meeting","deadline","colleague","update","follow up","attachment","sick leave","printer","document","folder","notice","submit","task","draft","approve"],
    doctor: ["cough","allergy","symptom","sore throat","prescription","sick leave","dizzy","clinic","bandage","painkiller","sick","stomachache","swollen","rest","checkup"],
    social: ["reply","introduce","polite","chat","greet"],
    emotions: ["worried","proud","awkward","grateful","upset"],
    time: ["calendar","postpone","deadline","reschedule","follow up"],
    "phone-online": ["signal","mute","voicemail","log in","password","hang up","call back","battery","screen","download","upload","notification","Wi-Fi","offline","link"],
    emergency: ["accident","missing","damaged","lost and found","report"]
  };

  const ADDITIONAL_DAILY_WORD_ROWS = `home|easy|sofa|沙发|noun
home|easy|carpet|地毯|noun
home|easy|curtain|窗帘|noun
home|easy|stove|炉灶|noun
home|easy|oven|烤箱|noun
home|easy|microwave|微波炉|noun
home|easy|bowl|碗|noun
home|easy|plate|盘子|noun
home|easy|spoon|勺子|noun
home|easy|fork|叉子|noun
home|easy|knife|刀|noun
home|easy|cup|杯子|noun
home|easy|glass|玻璃杯|noun
home|easy|soap|肥皂|noun
home|easy|detergent|洗涤剂|noun
home|easy|balcony|阳台|noun
home|easy|garage|车库|noun
home|easy|broom|扫帚|noun
home|easy|mop|拖把|noun
home|easy|trash|垃圾|noun
home|easy|recycling|回收物|noun
home|easy|bin|垃圾桶|noun
home|easy|remote|遥控器|noun
home|easy|heater|暖气，取暖器|noun
home|easy|air conditioner|空调|noun
going-out|easy|pedestrian|行人|noun
going-out|easy|traffic light|红绿灯|noun
going-out|easy|bus stop|公交站|noun
going-out|easy|taxi stand|出租车站|noun
going-out|easy|roundabout|环岛|noun
going-out|easy|highway|高速公路|noun
going-out|easy|exit|出口|noun
going-out|easy|entrance|入口|noun
going-out|easy|elevator|电梯|noun
going-out|easy|escalator|自动扶梯|noun
going-out|easy|luggage|行李|noun
going-out|easy|suitcase|行李箱|noun
going-out|easy|boarding pass|登机牌|noun
going-out|easy|passport|护照|noun
going-out|easy|gate|登机口；门口|noun
going-out|easy|terminal|航站楼|noun
going-out|easy|ferry|渡轮|noun
going-out|easy|timetable|时刻表|noun
going-out|easy|commute|通勤|verb
going-out|easy|destination|目的地|noun
shopping|easy|aisle|过道，货架通道|noun
shopping|easy|brand|品牌|noun
shopping|easy|price tag|价格标签|noun
shopping|easy|barcode|条形码|noun
shopping|easy|package|包裹；包装|noun
shopping|easy|trolley|购物车|noun
shopping|easy|fitting room|试衣间|noun
shopping|easy|return|退货；归还|verb
shopping|easy|exchange|换货；交换|verb
shopping|easy|warranty|保修|noun
shopping|easy|customer|顾客|noun
shopping|easy|service desk|服务台|noun
shopping|easy|stock|库存|noun
shopping|easy|item|商品；物品|noun
shopping|easy|total|总数；总价|noun
shopping|easy|cash|现金|noun
shopping|easy|card|卡片；银行卡|noun
shopping|easy|contactless|非接触式的|adjective
shopping|easy|membership|会员资格|noun
shopping|easy|queue|队伍；排队|noun
work|easy|email|电子邮件|noun
work|easy|inbox|收件箱|noun
work|easy|subject|主题；邮件标题|noun
work|easy|signature|签名|noun
work|easy|memo|备忘录|noun
work|easy|minutes|会议纪要|noun
work|easy|agenda|议程|noun
work|easy|project|项目|noun
work|easy|client|客户|noun
work|easy|manager|经理|noun
work|easy|spreadsheet|电子表格|noun
work|easy|presentation|演示，汇报|noun
work|easy|conference|会议，大会|noun
work|easy|interview|面试；采访|noun
work|easy|training|培训|noun
work|easy|shift|班次|noun
work|easy|overtime|加班|noun
work|easy|salary|工资|noun
work|easy|pay slip|工资单|noun
work|easy|workload|工作量|noun
doctor|easy|headache|头痛|noun
doctor|easy|toothache|牙痛|noun
doctor|easy|backache|背痛|noun
doctor|easy|rash|皮疹|noun
doctor|easy|blood pressure|血压|noun
doctor|easy|nurse|护士|noun
doctor|easy|dentist|牙医|noun
doctor|easy|injection|注射|noun
doctor|easy|vaccine|疫苗|noun
doctor|easy|vitamin|维生素|noun
doctor|easy|tablet|药片|noun
doctor|easy|capsule|胶囊|noun
doctor|easy|dose|剂量|noun
doctor|easy|X-ray|X 光|noun
doctor|easy|scan|扫描检查|noun
doctor|easy|insurance|保险|noun
doctor|easy|emergency room|急诊室|noun
doctor|easy|waiting room|候诊室|noun
doctor|easy|treatment|治疗|noun
doctor|easy|recover|恢复|verb
social|easy|cheerful|开朗的，愉快的|adjective
social|easy|lonely|孤独的|adjective
social|easy|calm|冷静的|adjective
social|easy|curious|好奇的|adjective
social|easy|confused|困惑的|adjective
social|easy|surprised|惊讶的|adjective
social|easy|bored|无聊的|adjective
social|easy|hopeful|充满希望的|adjective
social|easy|honest|诚实的|adjective
social|easy|friendly|友好的|adjective
social|easy|rude|粗鲁的|adjective
social|easy|kind|善良的|adjective
social|easy|generous|慷慨的|adjective
social|easy|shy|害羞的|adjective
social|easy|brave|勇敢的|adjective
social|easy|jealous|嫉妒的|adjective
social|easy|apologize|道歉|verb
social|easy|compliment|称赞|noun
social|easy|promise|承诺|noun
social|easy|trust|信任|verb
time|easy|yesterday|昨天|adverb
time|easy|tonight|今晚|adverb
time|easy|noon|中午|noun
time|easy|midnight|午夜|noun
time|easy|weekday|工作日|noun
time|easy|fortnight|两周|noun
time|easy|monthly|每月的|adjective
time|easy|yearly|每年的|adjective
time|easy|reminder|提醒|noun
time|easy|alarm|闹钟；警报|noun
time|easy|timer|计时器|noun
time|easy|period|一段时间；时期|noun
time|easy|moment|片刻|noun
time|easy|later|稍后|adverb
time|easy|soon|很快|adverb
time|easy|already|已经|adverb
time|easy|still|仍然|adverb
time|easy|yet|还；尚|adverb
time|easy|meanwhile|与此同时|adverb
time|easy|daily|每日的|adjective
phone-online|easy|app|应用程序|noun
phone-online|easy|browser|浏览器|noun
phone-online|easy|tab|标签页|noun
phone-online|easy|keyboard|键盘|noun
phone-online|easy|mouse|鼠标|noun
phone-online|easy|touchscreen|触摸屏|noun
phone-online|easy|cable|电缆，线|noun
phone-online|easy|adapter|转接头，适配器|noun
phone-online|easy|Bluetooth|蓝牙|noun
phone-online|easy|username|用户名|noun
phone-online|easy|account|账号|noun
phone-online|easy|profile|个人资料|noun
phone-online|easy|settings|设置|noun
phone-online|easy|privacy|隐私|noun
phone-online|easy|permission|权限|noun
phone-online|easy|backup|备份|noun
phone-online|easy|cloud|云端|noun
phone-online|easy|storage|存储空间|noun
phone-online|easy|virus|病毒|noun
phone-online|easy|restart|重启|verb
emergency|easy|danger|危险|noun
emergency|easy|warning|警告|noun
emergency|easy|fire alarm|火警警报|noun
emergency|easy|ambulance|救护车|noun
emergency|easy|police|警察|noun
emergency|easy|firefighter|消防员|noun
emergency|easy|first aid|急救|noun
emergency|easy|injury|受伤；伤害|noun
emergency|easy|wound|伤口|noun
emergency|easy|flood|洪水|noun
emergency|easy|storm|暴风雨|noun
emergency|easy|blackout|停电|noun
emergency|easy|power cut|停电|noun
emergency|easy|evacuation|疏散|noun
emergency|easy|shelter|避难处|noun
emergency|easy|help desk|服务台；帮助台|noun
emergency|easy|security|安全；保安|noun
emergency|easy|theft|盗窃|noun
emergency|easy|stolen|被偷的|adjective
emergency|easy|safe|安全的|adjective
shopping|easy|cereal|麦片|noun
shopping|easy|toast|吐司|noun
shopping|easy|sandwich|三明治|noun
shopping|easy|salad|沙拉|noun
shopping|easy|noodle|面条|noun
shopping|easy|pasta|意大利面|noun
shopping|easy|beef|牛肉|noun
shopping|easy|chicken|鸡肉|noun
shopping|easy|pork|猪肉|noun
shopping|easy|potato|土豆|noun
shopping|easy|tomato|番茄|noun
shopping|easy|onion|洋葱|noun
shopping|easy|carrot|胡萝卜|noun
shopping|easy|broccoli|西兰花|noun
shopping|easy|dessert|甜点|noun
shopping|easy|snack|零食|noun
shopping|easy|sauce|酱汁|noun
shopping|easy|sweet|甜的|adjective
shopping|easy|sour|酸的|adjective
shopping|easy|salty|咸的|adjective`;

  function buildAdditionalDailyExample(word, meaning, partOfSpeech, sceneId) {
    const sceneLabel = {
      home: 'at home',
      'going-out': 'when I go out',
      shopping: 'when I shop',
      work: 'at work',
      doctor: 'at the clinic',
      social: 'with friends',
      time: 'in my schedule',
      'phone-online': 'on my phone',
      emergency: 'in an emergency'
    }[sceneId] || 'in daily life';
    if (partOfSpeech === 'verb') {
      return { example: 'I need to ' + word + ' ' + sceneLabel + '.', exampleCn: '我在日常场景中需要“' + meaning + '”。' };
    }
    if (partOfSpeech === 'adjective') {
      return { example: 'This feels ' + word + ' ' + sceneLabel + '.', exampleCn: '这个在日常场景中感觉是“' + meaning + '”。' };
    }
    return { example: 'I often use the word ' + word + ' ' + sceneLabel + '.', exampleCn: '我经常在日常场景中用到“' + meaning + '”。' };
  }

  function buildAdditionalDailyQuiz(word, sceneWords) {
    const options = [word, ...sceneWords.filter((item) => item !== word)].slice(0, 4);
    return options.length >= 4 ? options : [word, 'home', 'work', 'time'].filter((item, index, arr) => arr.indexOf(item) === index).slice(0, 4);
  }

  (function addMoreDailyWordsToTarget() {
    const targetCount = 500;
    const existing = new Set([...ALL_WORDS.daily, ...EXTRA_DAILY_WORDS].map((item) => item.word));
    const rowsByScene = new Map();
    ADDITIONAL_DAILY_WORD_ROWS.trim().split('\n').forEach((line) => {
      const [sceneId, level, word, meaning, partOfSpeech] = line.split('|');
      if (!sceneId || !word || existing.has(word) || existing.size >= targetCount) return;
      existing.add(word);
      if (!rowsByScene.has(sceneId)) rowsByScene.set(sceneId, []);
      rowsByScene.get(sceneId).push({ sceneId, level, word, meaning, partOfSpeech });
    });
    rowsByScene.forEach((items, sceneId) => {
      const sceneWords = items.map((item) => item.word);
      items.forEach((item) => {
        const example = buildAdditionalDailyExample(item.word, item.meaning, item.partOfSpeech, sceneId);
        EXTRA_DAILY_WORDS.push({ level: item.level, word: item.word, phonetic: '', partOfSpeech: item.partOfSpeech, meaning: item.meaning, example: example.example, exampleCn: example.exampleCn, quiz: buildAdditionalDailyQuiz(item.word, sceneWords) });
      });
      SCENE_WORD_ADDITIONS[sceneId] = [...(SCENE_WORD_ADDITIONS[sceneId] || []), ...sceneWords];
    });
  })();


  const WORD_ENRICHMENTS = {
    house: { partOfSpeech:"noun", synonyms:["home","residence"] },
    bathroom: { partOfSpeech:"noun", synonyms:["restroom","washroom"] },
    window: { partOfSpeech:"noun", synonyms:["opening","pane"] },
    door: { partOfSpeech:"noun", synonyms:["entrance","doorway"] },
    table: { partOfSpeech:"noun", synonyms:["desk","surface"] },
    kitchen: { partOfSpeech:"noun", synonyms:["cookhouse","cooking area"] },
    clean: { partOfSpeech:"verb", synonyms:["wash","tidy"] },
    laundry: { partOfSpeech:"noun", synonyms:["washing","clothes"] },
    shower: { partOfSpeech:"noun", synonyms:["bath","rinse"] },
    breakfast: { partOfSpeech:"noun", synonyms:["morning meal","first meal"] },
    comfortable: { partOfSpeech:"adjective", synonyms:["cozy","pleasant"] },
    prepare: { partOfSpeech:"verb", synonyms:["get ready","arrange"] },
    organize: { partOfSpeech:"verb", synonyms:["arrange","sort"] },
    replace: { partOfSpeech:"verb", synonyms:["swap","change"] },
    routine: { partOfSpeech:"noun", synonyms:["habit","schedule"] },
    essential: { partOfSpeech:"adjective", synonyms:["necessary","important"] },
    maintain: { partOfSpeech:"verb", synonyms:["keep","preserve"] },
    convenient: { partOfSpeech:"adjective", synonyms:["handy","practical"] },
    responsible: { partOfSpeech:"adjective", synonyms:["reliable","dependable"] },
    suitable: { partOfSpeech:"adjective", synonyms:["appropriate","fitting"] },
    bus: { partOfSpeech:"noun", synonyms:["coach","public transport"] },
    umbrella: { partOfSpeech:"noun", synonyms:["rainshade","brolly"] },
    phone: { partOfSpeech:"noun", synonyms:["mobile","telephone"] },
    morning: { partOfSpeech:"noun", synonyms:["daybreak","early hours"] },
    today: { partOfSpeech:"adverb", synonyms:["this day","nowadays"] },
    traffic: { partOfSpeech:"noun", synonyms:["vehicles","road flow"] },
    ticket: { partOfSpeech:"noun", synonyms:["pass","fare"] },
    travel: { partOfSpeech:"verb", synonyms:["journey","go"] },
    station: { partOfSpeech:"noun", synonyms:["stop","terminal"] },
    wallet: { partOfSpeech:"noun", synonyms:["billfold","purse"] },
    commute: { partOfSpeech:"verb", synonyms:["travel","journey"] },
    arrange: { partOfSpeech:"verb", synonyms:["plan","schedule"] },
    remind: { partOfSpeech:"verb", synonyms:["prompt","jog"] },
    "right away": { partOfSpeech:"adverb", synonyms:["immediately","at once"] },
    flexible: { partOfSpeech:"adjective", synonyms:["adaptable","adjustable"] },
    independent: { partOfSpeech:"adjective", synonyms:["self-reliant","autonomous"] },
    confident: { partOfSpeech:"adjective", synonyms:["sure","self-assured"] },
    temporary: { partOfSpeech:"adjective", synonyms:["short-term","brief"] },
    necessary: { partOfSpeech:"adjective", synonyms:["needed","required"] },
    shop: { partOfSpeech:"noun", synonyms:["store","market"] },
    market: { partOfSpeech:"noun", synonyms:["bazaar","store"] },
    grocery: { partOfSpeech:"noun", synonyms:["food supplies","provisions"] },
    receipt: { partOfSpeech:"noun", synonyms:["bill","proof of purchase"] },
    change: { partOfSpeech:"noun", synonyms:["coins","small money"] },
    payment: { partOfSpeech:"noun", synonyms:["fee","transaction"] },
    delivery: { partOfSpeech:"noun", synonyms:["drop-off","shipment"] },
    quality: { partOfSpeech:"noun", synonyms:["standard","grade"] },
    prefer: { partOfSpeech:"verb", synonyms:["like better","favor"] },
    recommend: { partOfSpeech:"verb", synonyms:["suggest","advise"] },
    particular: { partOfSpeech:"adjective", synonyms:["specific","certain"] },
    office: { partOfSpeech:"noun", synonyms:["workplace","department"] },
    message: { partOfSpeech:"noun", synonyms:["note","text"] },
    busy: { partOfSpeech:"adjective", synonyms:["occupied","swamped"] },
    practice: { partOfSpeech:"noun", synonyms:["training","exercise"] },
    answer: { partOfSpeech:"noun", synonyms:["reply","response"] },
    support: { partOfSpeech:"verb", synonyms:["help","back"] },
    suggest: { partOfSpeech:"verb", synonyms:["propose","recommend"] },
    professional: { partOfSpeech:"adjective", synonyms:["skilled","businesslike"] },
    efficient: { partOfSpeech:"adjective", synonyms:["effective","productive"] },
    communication: { partOfSpeech:"noun", synonyms:["contact","exchange"] },
    doctor: { partOfSpeech:"noun", synonyms:["physician","GP"] },
    fever: { partOfSpeech:"noun", synonyms:["temperature","high fever"] },
    appointment: { partOfSpeech:"noun", synonyms:["booking","meeting"] },
    medicine: { partOfSpeech:"noun", synonyms:["medication","drug"] },
    pharmacy: { partOfSpeech:"noun", synonyms:["chemist","drugstore"] },
    healthy: { partOfSpeech:"adjective", synonyms:["fit","well"] },
    patient: { partOfSpeech:"adjective", synonyms:["calm","tolerant"] },
    immediately: { partOfSpeech:"adverb", synonyms:["at once","straight away"] },
    emergency: { partOfSpeech:"noun", synonyms:["crisis","urgent situation"] },
    urgent: { partOfSpeech:"adjective", synonyms:["pressing","critical"] },
    responsive: { partOfSpeech:"adjective", synonyms:["quick","reactive"] },
    hesitate: { partOfSpeech:"verb", synonyms:["pause","delay"] },
    friend: { partOfSpeech:"noun", synonyms:["mate","companion"] },
    family: { partOfSpeech:"noun", synonyms:["relatives","household"] },
    reply: { partOfSpeech:"verb", synonyms:["answer","respond"] },
    introduce: { partOfSpeech:"verb", synonyms:["present","bring in"] },
    polite: { partOfSpeech:"adjective", synonyms:["courteous","respectful"] },
    happy: { partOfSpeech:"adjective", synonyms:["glad","cheerful"] },
    excited: { partOfSpeech:"adjective", synonyms:["thrilled","eager"] },
    sad: { partOfSpeech:"adjective", synonyms:["unhappy","down"] },
    angry: { partOfSpeech:"adjective", synonyms:["mad","upset"] },
    tired: { partOfSpeech:"adjective", synonyms:["sleepy","exhausted"] },
    nervous: { partOfSpeech:"adjective", synonyms:["anxious","tense"] },
    relaxed: { partOfSpeech:"adjective", synonyms:["calm","rested"] },
    disappointed: { partOfSpeech:"adjective", synonyms:["let down","upset"] },
    stressed: { partOfSpeech:"adjective", synonyms:["pressured","tense"] },
    balance: { partOfSpeech:"noun", synonyms:["stability","equilibrium"] },
    frustrated: { partOfSpeech:"adjective", synonyms:["annoyed","discouraged"] },
    overwhelmed: { partOfSpeech:"adjective", synonyms:["swamped","overloaded"] },
    embarrassed: { partOfSpeech:"adjective", synonyms:["awkward","self-conscious"] },
    relieved: { partOfSpeech:"adjective", synonyms:["reassured","less worried"] },
    encourage: { partOfSpeech:"verb", synonyms:["support","motivate"] },
    tomorrow: { partOfSpeech:"adverb", synonyms:["the next day","soon"] },
    now: { partOfSpeech:"adverb", synonyms:["right now","at present"] },
    early: { partOfSpeech:"adjective", synonyms:["ahead of time","prompt"] },
    recently: { partOfSpeech:"adverb", synonyms:["lately","not long ago"] },
    "on time": { partOfSpeech:"adverb", synonyms:["punctually","promptly"] },
    weekend: { partOfSpeech:"noun", synonyms:["days off","Saturday and Sunday"] },
    calendar: { partOfSpeech:"noun", synonyms:["planner","schedule"] },
    postpone: { partOfSpeech:"verb", synonyms:["delay","put off"] },
    "hold on": { partOfSpeech:"phrase", synonyms:["wait","hang on"] },
    "pick up": { partOfSpeech:"phrase", synonyms:["answer","collect"] },
    speakerphone: { partOfSpeech:"noun", synonyms:["loudspeaker mode","hands-free"] },
    signal: { partOfSpeech:"noun", synonyms:["reception","connection"] },
    mute: { partOfSpeech:"verb", synonyms:["silence","turn off sound"] },
    voicemail: { partOfSpeech:"noun", synonyms:["voice message","recorded message"] },
    broken: { partOfSpeech:"adjective", synonyms:["damaged","not working"] },
    accident: { partOfSpeech:"noun", synonyms:["crash","mishap"] },
    missing: { partOfSpeech:"adjective", synonyms:["lost","gone"] },
    damaged: { partOfSpeech:"adjective", synonyms:["broken","faulty"] },
    bedroom: { partOfSpeech:"noun", synonyms:["sleeping room","room"] },
    fridge: { partOfSpeech:"noun", synonyms:["refrigerator","cooler"] },
    vacuum: { partOfSpeech:"verb", synonyms:["hoover","clean"] },
    subway: { partOfSpeech:"noun", synonyms:["metro","underground"] },
    delay: { partOfSpeech:"noun", synonyms:["hold-up","postponement"] },
    map: { partOfSpeech:"noun", synonyms:["guide","plan"] },
    refund: { partOfSpeech:"noun", synonyms:["repayment","money back"] },
    discount: { partOfSpeech:"noun", synonyms:["price cut","reduction"] },
    size: { partOfSpeech:"noun", synonyms:["measurement","fit"] },
    meeting: { partOfSpeech:"noun", synonyms:["discussion","session"] },
    deadline: { partOfSpeech:"noun", synonyms:["due date","time limit"] },
    colleague: { partOfSpeech:"noun", synonyms:["coworker","teammate"] },
    cough: { partOfSpeech:"noun", synonyms:["hack","throat cough"] },
    allergy: { partOfSpeech:"noun", synonyms:["sensitivity","reaction"] },
    symptom: { partOfSpeech:"noun", synonyms:["sign","indication"] },
    charger: { partOfSpeech:"noun", synonyms:["adapter","power cable"] },
    blanket: { partOfSpeech:"noun", synonyms:["cover","throw"] },
    leftover: { partOfSpeech:"noun", synonyms:["remaining food","extra food"] },
    platform: { partOfSpeech:"noun", synonyms:["station platform","trackside"] },
    fare: { partOfSpeech:"noun", synonyms:["ticket price","fee"] },
    reschedule: { partOfSpeech:"verb", synonyms:["rearrange","move"] },
    transfer: { partOfSpeech:"verb", synonyms:["change","switch"] },
    "out of stock": { partOfSpeech:"phrase", synonyms:["sold out","unavailable"] },
    cashier: { partOfSpeech:"noun", synonyms:["checkout clerk","teller"] },
    checkout: { partOfSpeech:"noun", synonyms:["counter","payment desk"] },
    takeout: { partOfSpeech:"noun", synonyms:["takeaway","to-go order"] },
    "sore throat": { partOfSpeech:"noun", synonyms:["throat pain","throat irritation"] },
    prescription: { partOfSpeech:"noun", synonyms:["doctor's order","script"] },
    "sick leave": { partOfSpeech:"noun", synonyms:["medical leave","leave"] },
    update: { partOfSpeech:"noun", synonyms:["latest news","progress report"] },
    "follow up": { partOfSpeech:"phrase", synonyms:["check back","continue"] },
    "log in": { partOfSpeech:"phrase", synonyms:["sign in","access account"] },
    attachment: { partOfSpeech:"noun", synonyms:["enclosure","file"] },
    "hang up": { partOfSpeech:"phrase", synonyms:["end the call","disconnect"] },
    "call back": { partOfSpeech:"phrase", synonyms:["return the call","ring again"] },
    password: { partOfSpeech:"noun", synonyms:["passcode","login code"] },
    "lost and found": { partOfSpeech:"noun", synonyms:["property office","found items desk"] },
    report: { partOfSpeech:"verb", synonyms:["inform","notify"] },
    access: { partOfSpeech:"noun", synonyms:["entry","availability"] },
    research: { partOfSpeech:"noun", synonyms:["study","investigation"] },
    significant: { partOfSpeech:"adjective", synonyms:["important","notable"] },
    resource: { partOfSpeech:"noun", synonyms:["supply","asset"] },
    issue: { partOfSpeech:"noun", synonyms:["problem","topic"] },
    trend: { partOfSpeech:"noun", synonyms:["pattern","tendency"] },
    evaluate: { partOfSpeech:"verb", synonyms:["assess","judge"] },
    priority: { partOfSpeech:"noun", synonyms:["main concern","focus"] },
    perspective: { partOfSpeech:"noun", synonyms:["viewpoint","angle"] },
    implement: { partOfSpeech:"verb", synonyms:["carry out","apply"] },
    coherent: { partOfSpeech:"adjective", synonyms:["clear","logical"] },
    empirical: { partOfSpeech:"adjective", synonyms:["evidence-based","observed"] },
    implication: { partOfSpeech:"noun", synonyms:["meaning","effect"] }
  };

  const LEGACY_PARTS_OF_SPEECH = {
    "Are you free tomorrow?": "phrase",
    "Call an ambulance": "phrase",
    "Can I leave a message?": "phrase",
    "Can we reschedule?": "phrase",
    "Can you help me?": "phrase",
    "Hey": "interjection",
    "Hi, I'm calling about...": "phrase",
    "How's it going?": "phrase",
    "I agree": "phrase",
    "I lost my...": "phrase",
    "I'd rather not": "phrase",
    "I'll put you through": "phrase",
    "I'm running late": "phrase",
    "It's not working": "phrase",
    "Let's catch up": "phrase",
    "Literally": "adverb",
    "Long time no see": "phrase",
    "Nice to meet you": "phrase",
    "Seriously": "adverb",
    "Sorry, you cut out": "phrase",
    "That makes sense": "phrase",
    "What happened?": "phrase",
    abandon: "verb",
    abundant: "adjective",
    accelerate: "verb",
    achieve: "verb",
    adequate: "adjective",
    agriculture: "noun",
    alleviate: "verb",
    although: "conjunction",
    ambiguous: "adjective",
    annoying: "adjective",
    apple: "noun",
    area: "noun",
    articulate: "verb",
    assumption: "noun",
    available: "adjective",
    benefit: "noun",
    bias: "noun",
    book: "noun",
    borrow: "verb",
    bread: "noun",
    "calm down": "phrase",
    catalyst: "noun",
    cause: "noun",
    chair: "noun",
    challenge: "noun",
    chart: "noun",
    coffee: "noun",
    cohesion: "noun",
    community: "noun",
    complacent: "adjective",
    consequence: "noun",
    consider: "verb",
    consume: "verb",
    contrast: "noun",
    contribute: "verb",
    controversial: "adjective",
    corroborate: "verb",
    culminate: "verb",
    culture: "noun",
    data: "noun",
    decision: "noun",
    decline: "noun",
    delicious: "adjective",
    demonstrate: "verb",
    dependable: "adjective",
    deteriorate: "verb",
    detrimental: "adjective",
    develop: "verb",
    dinner: "noun",
    discover: "verb",
    diverse: "adjective",
    dog: "noun",
    economy: "noun",
    effect: "noun",
    egg: "noun",
    environment: "noun",
    exacerbate: "verb",
    experience: "noun",
    exploit: "verb",
    facility: "noun",
    factor: "noun",
    familiar: "adjective",
    fluctuate: "verb",
    fundamental: "adjective",
    generation: "noun",
    global: "adjective",
    green: "adjective",
    heading: "noun",
    hello: "interjection",
    help: "verb",
    holiday: "noun",
    holistic: "adjective",
    illustrate: "verb",
    impact: "noun",
    impressive: "adjective",
    improve: "verb",
    include: "verb",
    increase: "verb",
    inequality: "noun",
    inevitable: "adjective",
    infer: "verb",
    infrastructure: "noun",
    inherent: "adjective",
    invite: "verb",
    justification: "noun",
    legislation: "noun",
    level: "noun",
    method: "noun",
    migration: "noun",
    milk: "noun",
    mitigate: "verb",
    neighbor: "noun",
    okay: "interjection",
    "once a week": "adverb",
    opinion: "noun",
    opportunity: "noun",
    orientation: "noun",
    overview: "noun",
    paradigm: "noun",
    paragraph: "noun",
    paraphrase: "verb",
    participate: "verb",
    phenomenon: "noun",
    policy: "noun",
    pollution: "noun",
    poverty: "noun",
    problem: "noun",
    proliferate: "verb",
    promote: "verb",
    rate: "noun",
    reduce: "verb",
    result: "noun",
    salient: "adjective",
    schedule: "noun",
    school: "noun",
    scrutinise: "verb",
    sector: "noun",
    "send me the link": "phrase",
    society: "noun",
    sorry: "interjection",
    source: "noun",
    speaker: "noun",
    statistic: "noun",
    summary: "noun",
    sun: "noun",
    sustainable: "adjective",
    task: "noun",
    teacher: "noun",
    "this weekend": "adverb",
    topic: "noun",
    trajectory: "noun",
    unprecedented: "adjective",
    urban: "adjective",
    water: "noun"
  };

  function inferPartOfSpeechFromMeaning(meaning) {
    const text = String(meaning || '');
    if (!text) return 'noun';
    if (/^(提高|改善|安排|支持|建议|包括|准备|发现|减少|提醒|更换|维持|参加|推荐|考虑|实现|放弃|促进|贡献|消耗|实施|评估|推迟|回复|介绍|鼓励|整理|清理|通勤|旅行|借入|邀请)/.test(text)) return 'verb';
    if (/^(立刻|最近|现在|今天|明天|马上|准时|直接|暂时)/.test(text)) return 'adverb';
    if (/的$|的，|的、/.test(text)) return 'adjective';
    return 'noun';
  }

  function enrichWordEntry(entry) {
    const meta = WORD_ENRICHMENTS[entry.word] || {};
    return {
      ...entry,
      partOfSpeech: entry.partOfSpeech || meta.partOfSpeech || LEGACY_PARTS_OF_SPEECH[entry.word] || inferPartOfSpeechFromMeaning(entry.meaning),
      synonyms: Array.isArray(entry.synonyms) && entry.synonyms.length
        ? entry.synonyms
        : (Array.isArray(meta.synonyms) ? meta.synonyms : [])
    };
  }

  const existingDailyWords = new Set(ALL_WORDS.daily.map((item) => item.word));
  EXTRA_DAILY_WORDS.forEach((item) => {
    if (!existingDailyWords.has(item.word)) {
      ALL_WORDS.daily.push(item);
      existingDailyWords.add(item.word);
    }
  });

  Object.entries(SCENE_WORD_ADDITIONS).forEach(([sceneId, words]) => {
    const scene = DAILY_SCENES.find((item) => item.id === sceneId);
    if (!scene) return;
    const existing = new Set(scene.words);
    words.forEach((word) => {
      if (!existing.has(word)) {
        scene.words.push(word);
        existing.add(word);
      }
    });
  });

  ALL_WORDS.daily = ALL_WORDS.daily.map(enrichWordEntry);
  ALL_WORDS.ielts = ALL_WORDS.ielts.map(enrichWordEntry);

  if (typeof window !== 'undefined') {
    window.ALL_WORDS = ALL_WORDS;
    window.DAILY_SCENES = DAILY_SCENES;
    window.IELTS_SCENES = IELTS_SCENES;
    window.LEVEL_LABEL = LEVEL_LABEL;
    window.LEVELS = LEVELS;
    window.CATEGORY_LABEL = CATEGORY_LABEL;
    window.GROUP_SIZE = GROUP_SIZE;
  }
