(function () {
  const ALL_WORDS = globalThis.ALL_WORDS;
  const CATEGORY_LABEL = globalThis.CATEGORY_LABEL;
  const LEVEL_LABEL = globalThis.LEVEL_LABEL;
  const LEVELS = globalThis.LEVELS;

  if (!ALL_WORDS || !CATEGORY_LABEL || !LEVEL_LABEL || !LEVELS) return;

  const CORE_CATEGORY_DEFS = {
    verbs: {
      id: 'core-verbs',
      icon: '🔧',
      title: '高频动词',
      subtitle: 'High Frequency Verbs',
      desc: '从最常用动作词开始，覆盖日常表达到更正式的书面表达。',
      items: [
        ['basic','make','/meɪk/','制作；使得','verb','Make a short list before class.','上课前列一个简短清单。'],
        ['basic','take','/teɪk/','拿；带；花费','verb','Take your notebook with you.','把你的笔记本带上。'],
        ['basic','get','/ɡet/','得到；变得','verb','I get useful ideas from reading.','我从阅读中获得有用的想法。'],
        ['basic','give','/ɡɪv/','给；提供','verb','Please give me a clear answer.','请给我一个明确的回答。'],
        ['basic','use','/juːz/','使用','verb','We use simple words in daily talk.','我们在日常交流中使用简单词语。'],
        ['basic','find','/faɪnd/','找到；发现','verb','You can find the key on the desk.','你可以在桌上找到钥匙。'],
        ['basic','need','/niːd/','需要','verb','I need more time to finish this task.','我需要更多时间完成这个任务。'],
        ['basic','want','/wɒnt/','想要','verb','They want to improve their English.','他们想提高英语。'],
        ['basic','help','/help/','帮助','verb','Good examples help students remember words.','好的例句能帮助学生记单词。'],
        ['basic','try','/traɪ/','尝试','verb','Try to speak English every day.','试着每天说英语。'],
        ['basic','keep','/kiːp/','保持；保存','verb','Keep your notes in one folder.','把你的笔记放在一个文件夹里。'],
        ['basic','call','/kɔːl/','打电话；称呼','verb','I will call you after class.','我下课后会打给你。'],
        ['basic','move','/muːv/','移动；搬动','verb','Move the chair closer to the table.','把椅子移近桌子。'],
        ['basic','play','/pleɪ/','玩；播放','verb','Children play outside after school.','孩子们放学后在外面玩。'],
        ['basic','work','/wɜːk/','工作；起作用','verb','This method works for many learners.','这个方法对很多学习者有用。'],
        ['basic','open','/ˈəʊ.pən/','打开','verb','Open the book to page ten.','把书翻到第十页。'],
        ['basic','close','/kləʊz/','关闭','verb','Please close the window quietly.','请轻轻把窗户关上。'],
        ['basic','turn','/tɜːn/','转动；转变','verb','Turn the page when you finish reading.','读完后翻页。'],
        ['basic','start','/stɑːt/','开始','verb','We start the lesson at nine.','我们九点开始上课。'],
        ['basic','stop','/stɒp/','停止','verb','Stop and check your spelling first.','先停下来检查拼写。'],
        ['basic','bring','/brɪŋ/','带来','verb','Bring your ID to the office.','把你的证件带到办公室。'],
        ['basic','carry','/ˈkær.i/','搬；携带','verb','She carries a small dictionary every day.','她每天都带一本小词典。'],
        ['basic','show','/ʃəʊ/','展示；说明','verb','The chart shows a clear change.','图表显示出明显变化。'],
        ['basic','learn','/lɜːn/','学习','verb','We learn five new words in each group.','我们每组学习五个新单词。'],
        ['basic','change','/tʃeɪndʒ/','改变','verb','Small habits can change your results.','小习惯可以改变你的结果。'],

        ['standard','choose','/tʃuːz/','选择','verb','Choose the best answer from the list.','从列表中选出最佳答案。'],
        ['standard','return','/rɪˈtɜːn/','返回；归还','verb','Please return the book next week.','请下周归还这本书。'],
        ['standard','create','/kriˈeɪt/','创造；创建','verb','Students create their own example sentences.','学生自己造例句。'],
        ['standard','follow','/ˈfɒl.əʊ/','跟随；遵循','verb','Follow the instructions step by step.','按步骤遵循说明。'],
        ['standard','improve','/ɪmˈpruːv/','提高；改善','verb','Daily review can improve memory.','每日复习可以提高记忆。'],
        ['standard','explain','/ɪkˈspleɪn/','解释','verb','Can you explain this word in Chinese?','你能用中文解释这个词吗？'],
        ['standard','share','/ʃeə(r)/','分享','verb','We share useful notes after class.','我们课后分享有用笔记。'],
        ['standard','build','/bɪld/','建立；培养','verb','Reading helps build strong vocabulary.','阅读有助于建立扎实词汇。'],
        ['standard','reach','/riːtʃ/','达到','verb','She hopes to reach a higher score.','她希望达到更高分数。'],
        ['standard','check','/tʃek/','检查','verb','Check your answer before you submit it.','提交前检查你的答案。'],
        ['standard','include','/ɪnˈkluːd/','包括','verb','The report should include one example.','报告应该包含一个例子。'],
        ['standard','offer','/ˈɒf.ə(r)/','提供','verb','The teacher offered extra practice today.','老师今天提供了额外练习。'],
        ['standard','develop','/dɪˈvel.əp/','发展；培养','verb','Good habits develop over time.','好习惯会随着时间形成。'],
        ['standard','remember','/rɪˈmem.bə(r)/','记得','verb','I remember this phrase from class.','我记得课堂上的这个短语。'],
        ['standard','decide','/dɪˈsaɪd/','决定','verb','We decided to review the hard words first.','我们决定先复习难词。'],
        ['standard','prepare','/prɪˈpeə(r)/','准备','verb','Prepare your ideas before writing.','写作前先准备好想法。'],
        ['standard','support','/səˈpɔːt/','支持','verb','These facts support the main point.','这些事实支持主要观点。'],
        ['standard','compare','/kəmˈpeə(r)/','比较','verb','Compare the two answers carefully.','仔细比较这两个答案。'],
        ['standard','manage','/ˈmæn.ɪdʒ/','管理；设法做到','verb','He managed to finish on time.','他设法按时完成了。'],
        ['standard','replace','/rɪˈpleɪs/','替换','verb','Replace weak words with better ones.','用更好的词替换弱表达。'],
        ['standard','solve','/sɒlv/','解决','verb','Practice helps solve common mistakes.','练习有助于解决常见错误。'],
        ['standard','reduce','/rɪˈdjuːs/','减少','verb','Clear notes reduce revision time.','清晰笔记能减少复习时间。'],
        ['standard','increase','/ɪnˈkriːs/','增加','verb','Reading can increase your word bank.','阅读可以增加你的词汇量。'],
        ['standard','report','/rɪˈpɔːt/','报告；汇报','verb','Please report the result in one sentence.','请用一句话汇报结果。'],
        ['standard','continue','/kənˈtɪn.juː/','继续','verb','Continue until all five words are clear.','继续学，直到五个词都清楚。'],

        ['advanced','acquire','/əˈkwaɪə(r)/','获得','verb','Learners acquire language through regular use.','学习者通过持续使用获得语言能力。'],
        ['advanced','adjust','/əˈdʒʌst/','调整','verb','You may need to adjust your study plan.','你可能需要调整学习计划。'],
        ['advanced','assume','/əˈsjuːm/','假设；认为','verb','Do not assume every similar word has the same meaning.','不要假设每个相似词意思都一样。'],
        ['advanced','contribute','/kənˈtrɪb.juːt/','促成；贡献','verb','Clear examples contribute to better understanding.','清晰例句有助于更好理解。'],
        ['advanced','demonstrate','/ˈdem.ən.streɪt/','展示；证明','verb','Use one example to demonstrate your point.','用一个例子来展示你的观点。'],
        ['advanced','enhance','/ɪnˈhɑːns/','提升；增强','verb','Regular revision can enhance long-term memory.','定期复习能增强长期记忆。'],
        ['advanced','establish','/ɪˈstæb.lɪʃ/','建立','verb','The writer establishes a clear argument early.','作者很早就建立了清晰论点。'],
        ['advanced','expand','/ɪkˈspænd/','扩大；扩展','verb','Reading widely expands your active vocabulary.','广泛阅读会扩展你的主动词汇。'],
        ['advanced','generate','/ˈdʒen.ə.reɪt/','产生','verb','Discussion can generate fresh ideas.','讨论可以产生新的想法。'],
        ['advanced','indicate','/ˈɪn.dɪ.keɪt/','表明','verb','The graph indicates a steady rise.','图表表明持续上升。'],
        ['advanced','maintain','/meɪnˈteɪn/','维持','verb','It is hard to maintain focus for long hours.','长时间保持专注并不容易。'],
        ['advanced','negotiate','/nɪˈɡəʊ.ʃi.eɪt/','协商','verb','Teams negotiate different ideas before deciding.','团队在决定前会协商不同想法。'],
        ['advanced','observe','/əbˈzɜːv/','观察','verb','Observe how the phrase is used in context.','观察这个短语在语境中的用法。'],
        ['advanced','persuade','/pəˈsweɪd/','说服','verb','Strong reasons can persuade the reader.','有力理由可以说服读者。'],
        ['advanced','propose','/prəˈpəʊz/','提出','verb','The article proposes a practical solution.','文章提出了一个实际的解决办法。'],
        ['advanced','reflect','/rɪˈflekt/','反映；思考','verb','Good writing reflects careful thinking.','好的写作反映了细致思考。'],
        ['advanced','respond','/rɪˈspɒnd/','回应','verb','You should respond directly to the question.','你应该直接回应问题。'],
        ['advanced','retain','/rɪˈteɪn/','保留；记住','verb','Short reviews help retain new words.','简短复习有助于记住新词。'],
        ['advanced','transform','/trænsˈfɔːm/','改变；转变','verb','Practice can transform passive words into active use.','练习能把被动词汇变成主动运用。'],
        ['advanced','undertake','/ˌʌn.dəˈteɪk/','承担；着手','verb','She undertook a careful review of the data.','她认真地审阅了数据。'],
        ['advanced','validate','/ˈvæl.ɪ.deɪt/','证实','verb','More evidence is needed to validate the claim.','需要更多证据来证实这一说法。'],
        ['advanced','justify','/ˈdʒʌs.tɪ.faɪ/','证明合理','verb','You must justify your answer with evidence.','你必须用证据证明答案合理。'],
        ['advanced','facilitate','/fəˈsɪl.ɪ.teɪt/','促进；使便利','verb','Clear visuals facilitate quick understanding.','清晰图示能促进快速理解。'],
        ['advanced','interpret','/ɪnˈtɜː.prɪt/','解释；解读','verb','Students learn to interpret charts accurately.','学生学会准确解读图表。'],
        ['advanced','sustain','/səˈsteɪn/','维持；支撑','verb','It is difficult to sustain progress without review.','没有复习就很难保持进步。']
      ]
    },
    nouns: {
      id: 'core-nouns',
      icon: '🎯',
      title: '常用名词',
      subtitle: 'Common Nouns',
      desc: '覆盖日常表达、学习交流和学术基础中最常见的核心名词。',
      items: [
        ['basic','time','/taɪm/','时间','noun','Time goes quickly when you study with focus.','专注学习时，时间过得很快。'],
        ['basic','day','/deɪ/','一天；白天','noun','I learn a few new words every day.','我每天学几个新单词。'],
        ['basic','way','/weɪ/','方式；道路','noun','This is a simple way to remember the word.','这是记住这个词的简单方法。'],
        ['basic','people','/ˈpiː.pəl/','人们','noun','People often learn faster in small groups.','人们在小组中常常学得更快。'],
        ['basic','place','/pleɪs/','地方','noun','This place is quiet enough for reading.','这个地方够安静，适合阅读。'],
        ['basic','thing','/θɪŋ/','事情；东西','noun','One useful thing is to review every night.','一件有用的事是每晚复习。'],
        ['basic','life','/laɪf/','生活','noun','English is part of daily life for many people.','英语是许多人日常生活的一部分。'],
        ['basic','world','/wɜːld/','世界','noun','The world feels smaller when you know more words.','当你知道更多词时，世界会显得更小。'],
        ['basic','school','/skuːl/','学校','noun','School starts at eight thirty.','学校八点半开始上课。'],
        ['basic','home','/həʊm/','家','noun','Home is a good place for quiet study.','家是安静学习的好地方。'],
        ['basic','water','/ˈwɔː.tə(r)/','水','noun','Drink some water before the lesson.','上课前喝点水。'],
        ['basic','food','/fuːd/','食物','noun','Healthy food helps you stay focused.','健康食物有助于保持专注。'],
        ['basic','book','/bʊk/','书','noun','This book has many useful examples.','这本书有很多有用例句。'],
        ['basic','room','/ruːm/','房间；空间','noun','There is enough room on the page for notes.','这一页有足够空间记笔记。'],
        ['basic','hand','/hænd/','手','noun','Raise your hand if you know the answer.','如果你知道答案就举手。'],
        ['basic','job','/dʒɒb/','工作','noun','My job requires clear communication.','我的工作需要清晰沟通。'],
        ['basic','friend','/frend/','朋友','noun','A friend can make study more enjoyable.','朋友能让学习更有趣。'],
        ['basic','idea','/aɪˈdɪə/','想法','noun','That is a strong idea for your paragraph.','那是你段落里的好观点。'],
        ['basic','story','/ˈstɔː.ri/','故事','noun','The teacher used a short story in class.','老师在课上用了一个小故事。'],
        ['basic','question','/ˈkwes.tʃən/','问题','noun','Write one question for each new word.','给每个新词写一个问题。'],
        ['basic','problem','/ˈprɒb.ləm/','问题；难题','noun','Spelling is a common problem for beginners.','拼写是初学者的常见问题。'],
        ['basic','word','/wɜːd/','单词','noun','This word appears in many examples.','这个词出现在很多例句里。'],
        ['basic','family','/ˈfæm.əl.i/','家庭；家人','noun','Her family supports her learning goals.','她的家人支持她的学习目标。'],
        ['basic','money','/ˈmʌn.i/','钱','noun','Free apps can save students money.','免费应用可以帮学生省钱。'],
        ['basic','group','/ɡruːp/','组；群体','noun','Each group has five words to review.','每一组有五个词要复习。'],

        ['standard','result','/rɪˈzʌlt/','结果','noun','The result improved after one week of review.','复习一周后结果提升了。'],
        ['standard','reason','/ˈriː.zən/','原因','noun','Give one reason for your choice.','给出你选择的一个原因。'],
        ['standard','system','/ˈsɪs.təm/','系统','noun','A simple system helps you study regularly.','简单的系统能帮助你规律学习。'],
        ['standard','service','/ˈsɜː.vɪs/','服务','noun','The library offers a helpful online service.','图书馆提供有用的在线服务。'],
        ['standard','example','/ɪɡˈzɑːm.pəl/','例子','noun','A clear example makes the meaning easier.','清晰例子会让意思更容易懂。'],
        ['standard','experience','/ɪkˈspɪə.ri.əns/','经验；经历','noun','Teaching abroad was a valuable experience.','海外教学是一段宝贵经历。'],
        ['standard','plan','/plæn/','计划','noun','My study plan is simple but effective.','我的学习计划简单但有效。'],
        ['standard','process','/ˈprəʊ.ses/','过程','noun','Learning is a gradual process.','学习是一个渐进过程。'],
        ['standard','information','/ˌɪn.fəˈmeɪ.ʃən/','信息','noun','The chart gives useful information.','这张图表提供了有用信息。'],
        ['standard','community','/kəˈmjuː.nə.ti/','社区；群体','noun','The local community supports new students.','当地社区支持新学生。'],
        ['standard','history','/ˈhɪs.tər.i/','历史','noun','History helps us understand change.','历史帮助我们理解变化。'],
        ['standard','language','/ˈlæŋ.ɡwɪdʒ/','语言','noun','Language grows through real use.','语言通过真实使用而发展。'],
        ['standard','project','/ˈprɒdʒ.ekt/','项目','noun','We finished the project as a team.','我们作为团队完成了项目。'],
        ['standard','meeting','/ˈmiː.tɪŋ/','会议','noun','The meeting starts at two o’clock.','会议两点开始。'],
        ['standard','program','/ˈprəʊ.ɡræm/','项目；程序','noun','This program gives learners daily practice.','这个项目为学习者提供每日练习。'],
        ['standard','research','/rɪˈsɜːtʃ/','研究','noun','The report is based on recent research.','这份报告基于最近研究。'],
        ['standard','opinion','/əˈpɪn.jən/','观点','noun','Please support your opinion with reasons.','请用理由支持你的观点。'],
        ['standard','effort','/ˈef.ət/','努力','noun','Your effort will show in your writing.','你的努力会体现在写作里。'],
        ['standard','education','/ˌedʒ.uˈkeɪ.ʃən/','教育','noun','Education opens more opportunities.','教育会带来更多机会。'],
        ['standard','health','/helθ/','健康','noun','Good sleep is important for health.','良好睡眠对健康很重要。'],
        ['standard','technology','/tekˈnɒl.ə.dʒi/','科技','noun','Technology changes how people learn.','科技改变了人们学习的方式。'],
        ['standard','relationship','/rɪˈleɪ.ʃən.ʃɪp/','关系','noun','There is a strong relationship between practice and progress.','练习和进步之间有很强关系。'],
        ['standard','activity','/ækˈtɪv.ə.ti/','活动','noun','This activity helps students speak more.','这个活动帮助学生说得更多。'],
        ['standard','environment','/ɪnˈvaɪ.rən.mənt/','环境','noun','A quiet environment helps concentration.','安静环境有助于专注。'],

        ['advanced','analysis','/əˈnæl.ə.sɪs/','分析','noun','Good analysis goes beyond simple description.','好的分析不止于简单描述。'],
        ['advanced','approach','/əˈprəʊtʃ/','方法；途径','noun','This approach works well for revision.','这种方法很适合复习。'],
        ['advanced','concept','/ˈkɒn.sept/','概念','noun','Students need to grasp the main concept first.','学生需要先掌握主要概念。'],
        ['advanced','context','/ˈkɒn.tekst/','语境；背景','noun','Context helps you understand new vocabulary.','语境帮助你理解新词。'],
        ['advanced','criterion','/kraɪˈtɪə.ri.ən/','标准','noun','Accuracy is one important scoring criterion.','准确性是一个重要评分标准。'],
        ['advanced','distribution','/ˌdɪs.trɪˈbjuː.ʃən/','分布','noun','The graph shows the distribution of ages.','图表展示了年龄分布。'],
        ['advanced','evidence','/ˈev.ɪ.dəns/','证据','noun','Strong evidence supports the conclusion.','有力证据支持结论。'],
        ['advanced','factor','/ˈfæk.tə(r)/','因素','noun','Cost is not the only factor here.','成本不是这里唯一的因素。'],
        ['advanced','framework','/ˈfreɪm.wɜːk/','框架','noun','The essay follows a clear logical framework.','这篇文章遵循清晰的逻辑框架。'],
        ['advanced','function','/ˈfʌŋk.ʃən/','功能；作用','noun','This sentence has a linking function.','这个句子起连接作用。'],
        ['advanced','impact','/ˈɪm.pækt/','影响','noun','The policy had a major impact on schools.','这项政策对学校有重大影响。'],
        ['advanced','insight','/ˈɪn.saɪt/','深刻见解','noun','Her comment offered useful insight.','她的评论提供了有用见解。'],
        ['advanced','issue','/ˈɪʃ.uː/','议题；问题','noun','This issue is discussed in many articles.','这个议题在很多文章中被讨论。'],
        ['advanced','method','/ˈmeθ.əd/','方法','noun','The method is simple but powerful.','这个方法简单但有效。'],
        ['advanced','perspective','/pəˈspek.tɪv/','视角','noun','Try to see the problem from another perspective.','试着从另一个视角看问题。'],
        ['advanced','policy','/ˈpɒl.ə.si/','政策','noun','The new policy affects international students.','新政策影响国际学生。'],
        ['advanced','principle','/ˈprɪn.sə.pəl/','原则','noun','The argument is based on a clear principle.','这个论点建立在清晰原则上。'],
        ['advanced','resource','/rɪˈzɔːs/','资源','noun','Online dictionaries are a useful resource.','在线词典是有用资源。'],
        ['advanced','strategy','/ˈstræt.ə.dʒi/','策略','noun','Choose a strategy that fits your pace.','选择适合你节奏的策略。'],
        ['advanced','structure','/ˈstrʌk.tʃə(r)/','结构','noun','The paragraph structure is easy to follow.','段落结构很容易跟随。'],
        ['advanced','tendency','/ˈten.dən.si/','趋势；倾向','noun','There is a tendency to overuse simple words.','人们倾向于过度使用简单词。'],
        ['advanced','theory','/ˈθɪə.ri/','理论','noun','The theory sounds good in practice too.','这个理论在实践中也很好用。'],
        ['advanced','trend','/trend/','趋势','noun','The chart shows an upward trend.','图表显示上升趋势。'],
        ['advanced','variable','/ˈveə.ri.ə.bəl/','变量','noun','Time is one variable in the experiment.','时间是实验中的一个变量。'],
        ['advanced','volume','/ˈvɒl.juːm/','数量；体积','noun','The volume of data grew quickly.','数据量增长得很快。']
      ]
    },
    adjectives: {
      id: 'core-adjectives',
      icon: '🎨',
      title: '常用形容词',
      subtitle: 'Common Adjectives',
      desc: '覆盖日常交流、描述表达和更正式写作中最常见的形容词。',
      items: [
        ['basic','good','/ɡʊd/','好的','adjective','That is a good example for beginners.','那是一个适合初学者的好例子。'],
        ['basic','bad','/bæd/','坏的；糟糕的','adjective','A bad habit can slow your progress.','坏习惯会拖慢你的进步。'],
        ['basic','big','/bɪɡ/','大的','adjective','There is a big difference between the two answers.','这两个答案之间有很大差别。'],
        ['basic','small','/smɔːl/','小的','adjective','Take small steps and keep going.','一步一步来并继续坚持。'],
        ['basic','new','/njuː/','新的','adjective','I learned five new words today.','我今天学了五个新词。'],
        ['basic','old','/əʊld/','旧的；老的','adjective','Review old words before learning more.','学更多之前先复习旧词。'],
        ['basic','hot','/hɒt/','热的','adjective','The tea is too hot to drink now.','这茶现在太烫了，不能喝。'],
        ['basic','cold','/kəʊld/','冷的','adjective','It is cold outside this morning.','今天早上外面很冷。'],
        ['basic','fast','/fɑːst/','快的','adjective','She is a fast reader.','她读书很快。'],
        ['basic','slow','/sləʊ/','慢的','adjective','Slow learning can still be strong learning.','学得慢也可以学得扎实。'],
        ['basic','easy','/ˈiː.zi/','容易的','adjective','This level is easy to begin with.','这个等级很适合开始。'],
        ['basic','hard','/hɑːd/','难的','adjective','Some words look hard at first.','有些词一开始看起来很难。'],
        ['basic','high','/haɪ/','高的','adjective','The shelf is too high for me.','这个架子对我来说太高了。'],
        ['basic','low','/ləʊ/','低的','adjective','The price is still low this week.','这周价格仍然很低。'],
        ['basic','early','/ˈɜː.li/','早的','adjective','An early review helps memory.','早点复习有助于记忆。'],
        ['basic','late','/leɪt/','晚的；迟的','adjective','It is too late to start from zero.','从零开始现在也不算太晚。'],
        ['basic','busy','/ˈbɪz.i/','忙的','adjective','Even busy learners can review five words.','即使很忙的学习者也能复习五个词。'],
        ['basic','free','/friː/','空闲的；免费的','adjective','Are you free after dinner?','你晚饭后有空吗？'],
        ['basic','kind','/kaɪnd/','友善的','adjective','Our teacher is kind and patient.','我们的老师很友善也很有耐心。'],
        ['basic','full','/fʊl/','满的','adjective','My notebook is full of new phrases.','我的笔记本写满了新短语。'],
        ['basic','short','/ʃɔːt/','短的','adjective','Write one short sentence for each word.','给每个词写一句短句。'],
        ['basic','long','/lɒŋ/','长的','adjective','A long answer is not always better.','长答案并不总是更好。'],
        ['basic','strong','/strɒŋ/','强的；有力的','adjective','Use one strong reason in your answer.','在答案中使用一个有力理由。'],
        ['basic','clear','/klɪə(r)/','清楚的','adjective','Your meaning is clear in this sentence.','你这句话的意思很清楚。'],
        ['basic','ready','/ˈred.i/','准备好的','adjective','I am ready for the next level.','我准备好进入下一关了。'],

        ['standard','important','/ɪmˈpɔː.tənt/','重要的','adjective','Vocabulary is important for every skill.','词汇对每项技能都很重要。'],
        ['standard','useful','/ˈjuːs.fəl/','有用的','adjective','This phrase is useful in daily speaking.','这个短语在日常口语里很有用。'],
        ['standard','common','/ˈkɒm.ən/','常见的','adjective','It is a common mistake among beginners.','这是初学者常见错误。'],
        ['standard','similar','/ˈsɪm.ə.lə(r)/','相似的','adjective','These two words look similar.','这两个词看起来很相似。'],
        ['standard','different','/ˈdɪf.ər.ənt/','不同的','adjective','The two answers are quite different.','这两个答案很不一样。'],
        ['standard','simple','/ˈsɪm.pəl/','简单的','adjective','Use simple language to explain the idea.','用简单语言解释这个观点。'],
        ['standard','careful','/ˈkeə.fəl/','小心的；仔细的','adjective','Be careful with spelling and tense.','注意拼写和时态。'],
        ['standard','helpful','/ˈhelp.fəl/','有帮助的','adjective','Peer feedback can be very helpful.','同伴反馈会很有帮助。'],
        ['standard','healthy','/ˈhel.θi/','健康的','adjective','A healthy routine supports good study.','健康作息支持良好学习。'],
        ['standard','local','/ˈləʊ.kəl/','本地的','adjective','The report focuses on local problems.','这份报告聚焦本地问题。'],
        ['standard','global','/ˈɡləʊ.bəl/','全球的','adjective','Climate change is a global concern.','气候变化是全球关注的问题。'],
        ['standard','active','/ˈæk.tɪv/','积极的；活跃的','adjective','Active review is better than passive reading.','主动复习比被动阅读更有效。'],
        ['standard','quiet','/ˈkwaɪət/','安静的','adjective','A quiet room helps me concentrate.','安静房间有助于我集中注意力。'],
        ['standard','serious','/ˈsɪə.ri.əs/','严重的；认真的','adjective','This is a serious issue in education.','这是教育中的一个严重问题。'],
        ['standard','possible','/ˈpɒs.ə.bəl/','可能的','adjective','It is possible to improve quickly with review.','通过复习，快速提升是可能的。'],
        ['standard','necessary','/ˈnes.ə.ser.i/','必要的','adjective','Practice is necessary for real progress.','练习对真正进步是必要的。'],
        ['standard','available','/əˈveɪ.lə.bəl/','可获得的；有空的','adjective','Extra support is available online.','额外支持在线上可以获得。'],
        ['standard','interesting','/ˈɪn.trəs.tɪŋ/','有趣的','adjective','The article is interesting and easy to read.','这篇文章有趣且容易读。'],
        ['standard','comfortable','/ˈkʌm.fə.tə.bəl/','舒适的','adjective','A comfortable seat helps long study sessions.','舒适座位有助于长时间学习。'],
        ['standard','popular','/ˈpɒp.jə.lə(r)/','受欢迎的','adjective','This expression is popular in spoken English.','这个表达在口语英语中很常见。'],
        ['standard','correct','/kəˈrekt/','正确的','adjective','Only one answer is fully correct.','只有一个答案完全正确。'],
        ['standard','likely','/ˈlaɪk.li/','可能的','adjective','It is likely to appear in writing tasks.','它很可能出现在写作任务中。'],
        ['standard','formal','/ˈfɔː.məl/','正式的','adjective','Use a more formal tone in the essay.','在作文中使用更正式的语气。'],
        ['standard','normal','/ˈnɔː.məl/','正常的','adjective','It is normal to forget some words.','忘掉一些单词是正常的。'],
        ['standard','recent','/ˈriː.sənt/','最近的','adjective','Recent examples make your answer stronger.','最近的例子会让答案更有力。'],

        ['advanced','accurate','/ˈæk.jə.rət/','准确的','adjective','Accurate word choice improves clarity.','准确选词能提升清晰度。'],
        ['advanced','adequate','/ˈæd.ɪ.kwət/','足够的','adjective','One reason is not always adequate.','一个理由并不总是足够。'],
        ['advanced','appropriate','/əˈprəʊ.pri.ət/','合适的','adjective','Choose the most appropriate expression.','选择最合适的表达。'],
        ['advanced','complex','/ˈkɒm.pleks/','复杂的','adjective','The issue is more complex than it seems.','这个问题比看上去更复杂。'],
        ['advanced','consistent','/kənˈsɪs.tənt/','一致的','adjective','Consistent review leads to stable growth.','持续复习会带来稳定增长。'],
        ['advanced','crucial','/ˈkruː.ʃəl/','关键的','adjective','Vocabulary is crucial in speaking and writing.','词汇在口语和写作中都很关键。'],
        ['advanced','efficient','/ɪˈfɪʃ.ənt/','高效的','adjective','A short review can still be efficient.','短时间复习也可以很高效。'],
        ['advanced','effective','/ɪˈfek.tɪv/','有效的','adjective','This is an effective way to revise.','这是一个有效的复习方式。'],
        ['advanced','essential','/ɪˈsen.ʃəl/','必不可少的','adjective','Examples are essential for deep learning.','例句对深入学习必不可少。'],
        ['advanced','flexible','/ˈflek.sə.bəl/','灵活的','adjective','A flexible plan is easier to keep.','灵活计划更容易坚持。'],
        ['advanced','fundamental','/ˌfʌn.dəˈmen.təl/','基础的；根本的','adjective','Word order is fundamental in English.','语序在英语中是基础性的。'],
        ['advanced','independent','/ˌɪn.dɪˈpen.dənt/','独立的','adjective','Independent learning takes discipline.','自主学习需要自律。'],
        ['advanced','innovative','/ˈɪn.ə.və.tɪv/','创新的','adjective','The team proposed an innovative idea.','团队提出了一个创新想法。'],
        ['advanced','positive','/ˈpɒz.ə.tɪv/','积极的；正面的','adjective','A positive attitude supports long-term study.','积极态度支持长期学习。'],
        ['advanced','negative','/ˈneɡ.ə.tɪv/','消极的；负面的','adjective','Negative feedback can still be useful.','负面反馈也可能有用。'],
        ['advanced','practical','/ˈpræk.tɪ.kəl/','实际的','adjective','The writer offers practical advice.','作者给出了实际建议。'],
        ['advanced','professional','/prəˈfeʃ.ən.əl/','专业的','adjective','Use professional language in formal emails.','正式邮件里使用专业语言。'],
        ['advanced','relevant','/ˈrel.ə.vənt/','相关的','adjective','Choose evidence that is relevant to the topic.','选择与主题相关的证据。'],
        ['advanced','reliable','/rɪˈlaɪə.bəl/','可靠的','adjective','This source is reliable and clear.','这个来源可靠且清楚。'],
        ['advanced','responsible','/rɪˈspɒn.sə.bəl/','负责的','adjective','Responsible learners review on time.','负责的学习者会按时复习。'],
        ['advanced','significant','/sɪɡˈnɪf.ɪ.kənt/','显著的；重要的','adjective','The graph shows a significant increase.','图表显示显著增长。'],
        ['advanced','stable','/ˈsteɪ.bəl/','稳定的','adjective','Her scores stayed stable this month.','她这个月的分数保持稳定。'],
        ['advanced','sufficient','/səˈfɪʃ.ənt/','足够的','adjective','One paragraph is not sufficient here.','这里一段话还不够。'],
        ['advanced','sustainable','/səˈsteɪ.nə.bəl/','可持续的','adjective','Small habits create sustainable progress.','小习惯会带来可持续进步。'],
        ['advanced','valuable','/ˈvæl.jə.bəl/','有价值的','adjective','Mistakes are valuable learning signals.','错误是有价值的学习信号。']
      ]
    },
    linking_words: {
      id: 'core-linking-words',
      icon: '🔗',
      title: '连接词',
      subtitle: 'Linking Words',
      desc: '从最基础的连接词到正式写作常用衔接表达，帮助句子更顺更清楚。',
      items: [
        ['basic','and','/ænd/','和；并且','conjunction','I read and take notes at the same time.','我一边阅读一边做笔记。'],
        ['basic','but','/bʌt/','但是','conjunction','The idea is simple but effective.','这个想法简单但有效。'],
        ['basic','so','/səʊ/','所以','conjunction','It was late, so we went home.','时间晚了，所以我们回家了。'],
        ['basic','because','/bɪˈkɒz/','因为','conjunction','I stayed in because it was raining.','因为下雨，我待在家里。'],
        ['basic','then','/ðen/','然后','adverb','Read the sentence and then choose the answer.','先读句子，然后选择答案。'],
        ['basic','also','/ˈɔːl.səʊ/','也；而且','adverb','She studies hard and also reviews daily.','她学习很努力，也每天复习。'],
        ['basic','or','/ɔː(r)/','或者','conjunction','You can write or speak first.','你可以先写或先说。'],
        ['basic','if','/ɪf/','如果','conjunction','If you forget a word, check the example.','如果你忘了单词，就看例句。'],
        ['basic','when','/wen/','当……时','conjunction','When you finish, move to the next group.','完成后就进入下一组。'],
        ['basic','before','/bɪˈfɔː(r)/','在……之前','conjunction','Review the old words before sleep.','睡前复习旧词。'],
        ['basic','after','/ˈɑːf.tə(r)/','在……之后','conjunction','Read the notes after class.','下课后读笔记。'],
        ['basic','as','/æz/','当……时；作为','conjunction','Use this phrase as an example.','把这个短语作为例子。'],
        ['basic','like','/laɪk/','像；例如','conjunction','Words like these are easy to remember.','像这样的词很容易记。'],
        ['basic','again','/əˈɡen/','再次','adverb','Say the sentence again more slowly.','把这个句子再慢一点说一遍。'],
        ['basic','still','/stɪl/','仍然','adverb','I still remember that phrase.','我仍然记得那个短语。'],
        ['basic','well','/wel/','好地；那么','adverb','The point is explained well here.','这里把这个点解释得很好。'],
        ['basic','first','/fɜːst/','首先','adverb','First, read the question carefully.','首先，仔细读题。'],
        ['basic','next','/nekst/','接下来','adverb','Next, write one short answer.','接下来，写一个简短答案。'],
        ['basic','last','/lɑːst/','最后的；上一次的','adverb','Last, check your spelling.','最后，检查拼写。'],
        ['basic','too','/tuː/','也；太','adverb','This example is useful too.','这个例子也很有用。'],
        ['basic','now','/naʊ/','现在','adverb','Now, let us begin the review.','现在，我们开始复习吧。'],
        ['basic','later','/ˈleɪ.tə(r)/','稍后','adverb','We can discuss the details later.','我们可以稍后讨论细节。'],
        ['basic','here','/hɪə(r)/','这里','adverb','Here is a better way to say it.','这里有一种更好的说法。'],
        ['basic','there','/ðeə(r)/','那里；在那点上','adverb','There is one key difference.','那里有一个关键差别。'],
        ['basic','else','/els/','别的；其他','adverb','Do you need anything else?','你还需要别的吗？'],

        ['standard','however','/haʊˈev.ə(r)/','然而','adverb','The task looks easy; however, it needs careful thought.','这个任务看起来简单，然而它需要仔细思考。'],
        ['standard','therefore','/ˈðeə.fɔː(r)/','因此','adverb','The evidence was weak; therefore, the point failed.','证据很弱，因此这个观点没成立。'],
        ['standard','although','/ɔːlˈðəʊ/','虽然','conjunction','Although he was tired, he kept studying.','虽然他很累，但他继续学习。'],
        ['standard','while','/waɪl/','然而；当……时','conjunction','While some answers were correct, others were unclear.','有些答案是对的，而另一些不够清楚。'],
        ['standard','instead','/ɪnˈsted/','而不是；反而','adverb','Use a clear example instead of a vague one.','用清楚例子代替模糊例子。'],
        ['standard','besides','/bɪˈsaɪdz/','此外','adverb','Besides grammar, vocabulary matters too.','除了语法，词汇也很重要。'],
        ['standard','otherwise','/ˈʌð.ə.waɪz/','否则','adverb','Check the tense, otherwise the meaning may change.','检查时态，否则意思可能会变。'],
        ['standard','meanwhile','/ˈmiːn.waɪl/','与此同时','adverb','She revised speaking; meanwhile, her friend practised writing.','她在复习口语，与此同时她朋友在练写作。'],
        ['standard','for example','/fɔː(r) ɪɡˈzɑːm.pəl/','例如','phrase','For example, one short story can teach many words.','例如，一个短故事可以教会很多词。'],
        ['standard','in fact','/ɪn fækt/','事实上','phrase','In fact, short reviews often work best.','事实上，短复习往往效果最好。'],
        ['standard','at first','/ət fɜːst/','起初','phrase','At first, the structure looked confusing.','起初，这个结构看起来很令人困惑。'],
        ['standard','as a result','/æz ə rɪˈzʌlt/','结果','phrase','He reviewed daily; as a result, his score rose.','他每天复习，结果分数提高了。'],
        ['standard','on the other hand','/ɒn ði ˈʌð.ə hænd/','另一方面','phrase','On the other hand, long answers can waste time.','另一方面，长答案可能浪费时间。'],
        ['standard','for instance','/fɔː(r) ˈɪn.stəns/','例如','phrase','For instance, one chart can support your point.','例如，一张图表就能支持你的观点。'],
        ['standard','in addition','/ɪn əˈdɪʃ.ən/','另外','phrase','In addition, the article gives two examples.','另外，这篇文章还给出了两个例子。'],
        ['standard','by the way','/baɪ ðə weɪ/','顺便说一句','phrase','By the way, your opening sentence is strong.','顺便说一句，你的开头句很有力。'],
        ['standard','even though','/ˈiː.vən ðəʊ/','即使；尽管','conjunction','Even though it was brief, the answer was clear.','即使答案很短，它也很清楚。'],
        ['standard','so that','/səʊ ðæt/','以便','conjunction','Write neatly so that others can read it.','写整齐一点，以便别人能看懂。'],
        ['standard','after that','/ˈɑːf.tə ðæt/','在那之后','phrase','After that, move on to the next level.','在那之后，进入下一等级。'],
        ['standard','before that','/bɪˈfɔː(r) ðæt/','在那之前','phrase','Before that, review the main words once more.','在那之前，再复习一遍重点词。'],
        ['standard','in general','/ɪn ˈdʒen.ər.əl/','总体来说','phrase','In general, shorter sentences are easier to control.','总体来说，短句更容易掌控。'],
        ['standard','for now','/fɔː(r) naʊ/','目前；暂时','phrase','For now, focus on the key ideas only.','目前，只专注于关键观点。'],
        ['standard','at last','/ət lɑːst/','终于；最后','phrase','At last, the pattern became clear to me.','终于，我看清了这个规律。'],
        ['standard','at least','/ət liːst/','至少','phrase','Write at least one supporting example.','至少写一个支持例子。'],
        ['standard','in the end','/ɪn ði end/','最后','phrase','In the end, practice matters most.','最后，练习最重要。'],

        ['advanced','moreover','/mɔːˈrəʊ.və(r)/','此外；而且','adverb','Moreover, the second reason is more convincing.','此外，第二个理由更有说服力。'],
        ['advanced','nevertheless','/ˌnev.ə.ðəˈles/','尽管如此','adverb','The task was hard; nevertheless, she finished it well.','任务很难，尽管如此她还是完成得很好。'],
        ['advanced','consequently','/ˈkɒn.sɪ.kwənt.li/','因此；结果','adverb','The sample lacked evidence; consequently, it sounded weak.','这份范文缺少证据，因此显得薄弱。'],
        ['advanced','furthermore','/ˌfɜː.ðəˈmɔː(r)/','此外','adverb','Furthermore, the writer adds a clear comparison.','此外，作者还加入了清晰比较。'],
        ['advanced','likewise','/ˈlaɪk.waɪz/','同样地','adverb','Likewise, speaking improves through repeated use.','同样地，口语通过反复使用而提升。'],
        ['advanced','nonetheless','/ˌnʌn.ðəˈles/','尽管如此','adverb','The paragraph is short; nonetheless, it is effective.','这段话很短，尽管如此仍然有效。'],
        ['advanced','similarly','/ˈsɪm.ə.lə.li/','类似地','adverb','Similarly, both charts show steady growth.','类似地，两张图都显示稳定增长。'],
        ['advanced','in contrast','/ɪn ˈkɒn.trɑːst/','相比之下','phrase','In contrast, the second view is more practical.','相比之下，第二种观点更实际。'],
        ['advanced','in particular','/ɪn pəˈtɪk.jə.lə(r)/','尤其；特别','phrase','In particular, students need active vocabulary.','尤其是，学生需要主动词汇。'],
        ['advanced','for this reason','/fɔː(r) ðɪs ˈriː.zən/','基于这个原因','phrase','For this reason, daily revision is recommended.','基于这个原因，建议每日复习。'],
        ['advanced','by contrast','/baɪ ˈkɒn.trɑːst/','相对而言','phrase','By contrast, the old method was inefficient.','相对而言，旧方法效率较低。'],
        ['advanced','to some extent','/tə sʌm ɪkˈstent/','在某种程度上','phrase','To some extent, both answers are acceptable.','在某种程度上，这两个答案都可以接受。'],
        ['advanced','in other words','/ɪn ˈʌð.ə wɜːdz/','换句话说','phrase','In other words, the writer wants a clearer point.','换句话说，作者想要更清楚的观点。'],
        ['advanced','as a consequence','/æz ə ˈkɒn.sɪ.kwəns/','结果','phrase','As a consequence, learners lose confidence quickly.','结果，学习者会很快失去信心。'],
        ['advanced','as a matter of fact','/æz ə ˈmæt.ə(r) əv fækt/','事实上','phrase','As a matter of fact, short notes are often enough.','事实上，简短笔记通常就够了。'],
        ['advanced','on the contrary','/ɒn ðə ˈkɒn.trə.ri/','恰恰相反','phrase','On the contrary, simple wording can be more effective.','恰恰相反，简单措辞可能更有效。'],
        ['advanced','in the meantime','/ɪn ðə ˈmiːn.taɪm/','与此同时','phrase','In the meantime, keep reviewing the basics.','与此同时，继续复习基础内容。'],
        ['advanced','as well as','/æz wel æz/','以及；也','phrase','The task tests grammar as well as vocabulary.','这个任务既考查语法也考查词汇。'],
        ['advanced','even so','/ˈiː.vən səʊ/','即便如此','phrase','The topic was familiar; even so, the answer lacked detail.','这个主题很熟悉，即便如此答案还是缺少细节。'],
        ['advanced','by comparison','/baɪ kəmˈpær.ɪ.sən/','比较起来','phrase','By comparison, the new version sounds clearer.','比较起来，新版本听起来更清楚。'],
        ['advanced','overall','/ˌəʊ.vəˈrɔːl/','总体上','adverb','Overall, the response is well organised.','总体上，这个回答组织得很好。'],
        ['advanced','namely','/ˈneɪm.li/','即；也就是','adverb','The report mentions one key issue, namely cost.','报告提到了一个关键问题，也就是成本。'],
        ['advanced','accordingly','/əˈkɔː.dɪŋ.li/','相应地；因此','adverb','The schedule changed, and we adjusted accordingly.','时间安排变了，所以我们相应调整了。'],
        ['advanced','ultimately','/ˈʌl.tɪ.mət.li/','最终','adverb','Ultimately, clear thinking shapes clear writing.','最终，清晰思考塑造清晰写作。'],
        ['advanced','whereas','/weərˈæz/','然而；反之','conjunction','The first chart rose, whereas the second remained stable.','第一张图上升了，而第二张保持稳定。']
      ]
    }
  };

  const ADDITIONAL_CORE_WORD_ROWS = `verbs|basic|ask|询问；请求|verb
verbs|basic|tell|告诉|verb
verbs|basic|say|说|verb
verbs|basic|speak|说话|verb
verbs|basic|read|阅读|verb
verbs|basic|write|写|verb
verbs|basic|listen|听|verb
verbs|basic|watch|观看|verb
verbs|basic|meet|遇见；会面|verb
verbs|basic|leave|离开；留下|verb
verbs|basic|stay|停留|verb
verbs|basic|live|居住；生活|verb
verbs|basic|wait|等待|verb
verbs|basic|pay|支付|verb
verbs|basic|buy|购买|verb
verbs|basic|sell|出售|verb
verbs|basic|send|发送|verb
verbs|basic|receive|收到|verb
verbs|basic|forget|忘记|verb
verbs|basic|finish|完成|verb
verbs|standard|accept|接受|verb
verbs|standard|avoid|避免|verb
verbs|standard|allow|允许|verb
verbs|standard|apply|申请；应用|verb
verbs|standard|attend|参加，出席|verb
verbs|standard|believe|相信|verb
verbs|standard|collect|收集|verb
verbs|standard|connect|连接|verb
verbs|standard|control|控制|verb
verbs|standard|deliver|递送；发表|verb
verbs|standard|describe|描述|verb
verbs|standard|design|设计|verb
verbs|standard|divide|分开；划分|verb
verbs|standard|encourage|鼓励|verb
verbs|standard|expect|期待；预计|verb
verbs|standard|focus|集中注意力|verb
verbs|standard|identify|识别；确认|verb
verbs|standard|introduce|介绍|verb
verbs|standard|invite|邀请|verb
verbs|standard|organize|组织；整理|verb
verbs|standard|plan|计划|verb
verbs|standard|prefer|更喜欢|verb
verbs|standard|prevent|防止|verb
verbs|standard|protect|保护|verb
verbs|standard|provide|提供|verb
verbs|standard|realize|意识到；实现|verb
verbs|standard|recommend|推荐|verb
verbs|standard|reflect|反映；思考|verb
verbs|standard|require|需要；要求|verb
verbs|standard|respond|回应|verb
verbs|standard|review|复习；评论|verb
verbs|standard|select|选择|verb
verbs|standard|separate|分开|verb
verbs|standard|serve|服务|verb
verbs|standard|suggest|建议|verb
verbs|advanced|analyse|分析|verb
verbs|advanced|anticipate|预期|verb
verbs|advanced|assess|评估|verb
verbs|advanced|clarify|澄清|verb
verbs|advanced|conclude|总结；得出结论|verb
verbs|advanced|confirm|确认|verb
verbs|advanced|construct|构建|verb
verbs|advanced|define|定义|verb
verbs|advanced|derive|获得；源于|verb
verbs|advanced|emphasise|强调|verb
verbs|advanced|enable|使能够|verb
verbs|advanced|ensure|确保|verb
verbs|advanced|examine|检查；研究|verb
verbs|advanced|justify|证明合理|verb
verbs|advanced|interpret|解释|verb
verbs|advanced|investigate|调查|verb
verbs|advanced|modify|修改|verb
verbs|advanced|obtain|获得|verb
verbs|advanced|prioritise|优先处理|verb
verbs|advanced|resolve|解决|verb
verbs|advanced|summarise|概括|verb
verbs|advanced|transform|转变|verb
nouns|basic|person|人|noun
nouns|basic|people|人们|noun
nouns|basic|place|地方|noun
nouns|basic|thing|东西；事情|noun
nouns|basic|day|一天|noun
nouns|basic|week|一周|noun
nouns|basic|month|月份|noun
nouns|basic|year|年份|noun
nouns|basic|number|数字；数量|noun
nouns|basic|name|名字|noun
nouns|basic|point|观点；点|noun
nouns|basic|line|线；一行|noun
nouns|basic|page|页|noun
nouns|basic|group|小组|noun
nouns|basic|question|问题|noun
nouns|basic|answer|答案|noun
nouns|basic|idea|想法|noun
nouns|basic|reason|原因|noun
nouns|basic|problem|问题|noun
nouns|basic|result|结果|noun
nouns|standard|ability|能力|noun
nouns|standard|advice|建议|noun
nouns|standard|agreement|协议；同意|noun
nouns|standard|analysis|分析|noun
nouns|standard|approach|方法|noun
nouns|standard|argument|论点；争论|noun
nouns|standard|attention|注意力|noun
nouns|standard|attitude|态度|noun
nouns|standard|background|背景|noun
nouns|standard|choice|选择|noun
nouns|standard|condition|条件；状况|noun
nouns|standard|connection|联系|noun
nouns|standard|context|背景；语境|noun
nouns|standard|difference|差异|noun
nouns|standard|education|教育|noun
nouns|standard|evidence|证据|noun
nouns|standard|function|功能|noun
nouns|standard|growth|增长|noun
nouns|standard|knowledge|知识|noun
nouns|standard|language|语言|noun
nouns|standard|memory|记忆|noun
nouns|standard|pattern|模式|noun
nouns|standard|process|过程|noun
nouns|standard|purpose|目的|noun
nouns|standard|solution|解决方案|noun
nouns|standard|structure|结构|noun
nouns|standard|system|系统|noun
nouns|standard|value|价值|noun
nouns|advanced|accuracy|准确性|noun
nouns|advanced|assessment|评估|noun
nouns|advanced|capacity|能力；容量|noun
nouns|advanced|complexity|复杂性|noun
nouns|advanced|consistency|一致性|noun
nouns|advanced|constraint|限制|noun
nouns|advanced|criteria|标准|noun
nouns|advanced|emphasis|强调|noun
nouns|advanced|framework|框架|noun
nouns|advanced|hypothesis|假设|noun
nouns|advanced|insight|洞见|noun
nouns|advanced|interaction|互动|noun
nouns|advanced|interpretation|解释|noun
nouns|advanced|limitation|限制|noun
nouns|advanced|objective|目标|noun
nouns|advanced|outcome|结果|noun
nouns|advanced|principle|原则|noun
nouns|advanced|strategy|策略|noun
nouns|advanced|validity|有效性|noun
adjectives|basic|able|能够的|adjective
adjectives|basic|bad|坏的|adjective
adjectives|basic|big|大的|adjective
adjectives|basic|small|小的|adjective
adjectives|basic|long|长的|adjective
adjectives|basic|short|短的|adjective
adjectives|basic|new|新的|adjective
adjectives|basic|old|旧的；年老的|adjective
adjectives|basic|young|年轻的|adjective
adjectives|basic|early|早的|adjective
adjectives|basic|late|晚的|adjective
adjectives|basic|easy|容易的|adjective
adjectives|basic|hard|困难的|adjective
adjectives|basic|full|满的|adjective
adjectives|basic|right|正确的；右边的|adjective
adjectives|basic|wrong|错误的|adjective
adjectives|standard|active|积极的；活跃的|adjective
adjectives|standard|actual|实际的|adjective
adjectives|standard|available|可获得的；有空的|adjective
adjectives|standard|common|常见的|adjective
adjectives|standard|complete|完整的|adjective
adjectives|standard|effective|有效的|adjective
adjectives|standard|familiar|熟悉的|adjective
adjectives|standard|general|一般的|adjective
adjectives|standard|important|重要的|adjective
adjectives|standard|individual|个人的；单独的|adjective
adjectives|standard|local|本地的|adjective
adjectives|standard|major|主要的|adjective
adjectives|standard|natural|自然的|adjective
adjectives|standard|normal|正常的|adjective
adjectives|standard|personal|个人的|adjective
adjectives|standard|practical|实际的|adjective
adjectives|standard|public|公共的|adjective
adjectives|standard|regular|规律的；定期的|adjective
adjectives|standard|similar|相似的|adjective
adjectives|standard|specific|具体的|adjective
adjectives|advanced|accurate|准确的|adjective
adjectives|advanced|appropriate|合适的|adjective
adjectives|advanced|consistent|一致的|adjective
adjectives|advanced|critical|关键的；批判性的|adjective
adjectives|advanced|efficient|高效的|adjective
adjectives|advanced|essential|必要的|adjective
adjectives|advanced|flexible|灵活的|adjective
adjectives|advanced|logical|合逻辑的|adjective
adjectives|advanced|reliable|可靠的|adjective
adjectives|advanced|relevant|相关的|adjective
adjectives|advanced|substantial|大量的；实质的|adjective
adjectives|advanced|valid|有效的|adjective
linking|basic|again|再次|adverb
linking|basic|always|总是|adverb
linking|basic|never|从不|adverb
linking|basic|often|经常|adverb
linking|basic|sometimes|有时|adverb
linking|basic|usually|通常|adverb
linking|basic|because|因为|conjunction
linking|basic|before|在……之前|conjunction
linking|basic|after|在……之后|conjunction
linking|basic|when|当……时|conjunction
linking|basic|while|当……时；然而|conjunction
linking|standard|therefore|因此|adverb
linking|standard|however|然而|adverb
linking|standard|moreover|此外|adverb
linking|standard|meanwhile|与此同时|adverb
linking|standard|finally|最后|adverb
linking|standard|especially|尤其|adverb
linking|standard|clearly|清楚地|adverb
linking|standard|mainly|主要地|adverb
linking|standard|rather|相当；而是|adverb
linking|standard|unless|除非|conjunction
linking|advanced|nevertheless|然而，不过|adverb
linking|advanced|furthermore|此外，而且|adverb
linking|advanced|consequently|因此|adverb
linking|advanced|specifically|具体地|adverb
linking|advanced|notably|尤其，显著地|adverb
linking|advanced|comparatively|相对地|adverb
linking|advanced|subsequently|随后|adverb
linking|advanced|whereby|凭借；由此|conjunction
verbs|standard|adapt|适应；调整|verb
verbs|standard|combine|结合|verb
verbs|standard|compare|比较|verb
verbs|standard|complete|完成|verb
verbs|standard|consider|考虑|verb
verbs|standard|contain|包含|verb
verbs|standard|depend|依赖；取决于|verb
verbs|standard|discuss|讨论|verb
verbs|standard|explain|解释|verb
verbs|standard|express|表达|verb
verbs|standard|imagine|想象|verb
verbs|standard|measure|测量|verb
verbs|standard|mention|提到|verb
verbs|standard|notice|注意到|verb
verbs|standard|perform|执行；表现|verb
verbs|standard|produce|生产；产生|verb
verbs|standard|recognise|认出；认可|verb
verbs|standard|relate|联系；有关|verb
verbs|standard|represent|代表|verb
verbs|standard|search|搜索；寻找|verb
verbs|advanced|allocate|分配|verb
verbs|advanced|collaborate|合作|verb
verbs|advanced|compile|汇编；整理|verb
verbs|advanced|differentiate|区分|verb
verbs|advanced|eliminate|消除|verb
verbs|advanced|facilitate|促进；使便利|verb
verbs|advanced|formulate|制定；表达|verb
verbs|advanced|integrate|整合|verb
verbs|advanced|optimise|优化|verb
verbs|advanced|reinforce|加强|verb
nouns|standard|access|入口；使用权|noun
nouns|standard|benefit|好处|noun
nouns|standard|challenge|挑战|noun
nouns|standard|community|社区|noun
nouns|standard|concept|概念|noun
nouns|standard|culture|文化|noun
nouns|standard|detail|细节|noun
nouns|standard|factor|因素|noun
nouns|standard|feature|特点；功能|noun
nouns|standard|impact|影响|noun
nouns|standard|material|材料；资料|noun
nouns|standard|method|方法|noun
nouns|standard|option|选项|noun
nouns|standard|progress|进步；进展|noun
nouns|standard|resource|资源|noun
nouns|standard|role|角色；作用|noun
nouns|standard|skill|技能|noun
nouns|standard|source|来源|noun
nouns|standard|topic|主题|noun
nouns|standard|version|版本|noun
nouns|advanced|correlation|相关性|noun
nouns|advanced|distribution|分布；分配|noun
nouns|advanced|efficiency|效率|noun
nouns|advanced|exposure|接触；暴露|noun
nouns|advanced|incentive|激励|noun
nouns|advanced|indicator|指标|noun
nouns|advanced|phenomenon|现象|noun
nouns|advanced|proportion|比例|noun
nouns|advanced|scenario|场景；情境|noun
nouns|advanced|transition|转变；过渡|noun
adjectives|standard|brief|简短的|adjective
adjectives|standard|central|中心的；主要的|adjective
adjectives|standard|direct|直接的|adjective
adjectives|standard|equal|平等的；相等的|adjective
adjectives|standard|likely|可能的|adjective
adjectives|standard|modern|现代的|adjective
adjectives|standard|necessary|必要的|adjective
adjectives|standard|simple|简单的|adjective
adjectives|standard|traditional|传统的|adjective
adjectives|standard|typical|典型的|adjective
adjectives|advanced|abstract|抽象的|adjective
adjectives|advanced|comprehensive|全面的|adjective
adjectives|advanced|controversial|有争议的|adjective
adjectives|advanced|implicit|含蓄的；隐含的|adjective
adjectives|advanced|precise|精确的|adjective
adjectives|advanced|preliminary|初步的|adjective
adjectives|advanced|robust|强健的；可靠的|adjective
adjectives|advanced|sustainable|可持续的|adjective
linking|standard|additionally|此外|adverb
linking|standard|approximately|大约|adverb
linking|standard|directly|直接地|adverb
linking|standard|generally|通常；总体上|adverb
linking|standard|initially|起初|adverb
linking|standard|previously|以前|adverb
linking|standard|recently|最近|adverb
linking|standard|similarly|同样地|adverb
linking|advanced|alternatively|或者；另一种选择是|adverb
linking|advanced|explicitly|明确地|adverb
linking|advanced|predominantly|主要地|adverb
linking|advanced|simultaneously|同时地|adverb
verbs|advanced|synthesise|综合；合成|verb
verbs|advanced|validate|验证|verb
nouns|advanced|benchmark|基准|noun
nouns|advanced|clarity|清晰度|noun
nouns|advanced|dimension|维度|noun
nouns|advanced|precedent|先例|noun
adjectives|advanced|marginal|边缘的；微小的|adjective
adjectives|advanced|measurable|可衡量的|adjective
linking|advanced|conversely|相反地|adverb
linking|advanced|hence|因此|adverb
`;

  function buildAdditionalCoreExample(word, meaning, partOfSpeech) {
    if (partOfSpeech === 'verb') {
      return { example: 'Learners can ' + word + ' this idea during practice.', exampleCn: '学习者可以在练习中“' + meaning + '”这个想法。' };
    }
    if (partOfSpeech === 'adjective') {
      return { example: 'A ' + word + ' answer is easier to understand.', exampleCn: '一个“' + meaning + '”的回答更容易理解。' };
    }
    if (partOfSpeech === 'adverb' || partOfSpeech === 'conjunction') {
      return { example: 'Use ' + word + ' to connect ideas clearly.', exampleCn: '使用“' + meaning + '”来清楚连接观点。' };
    }
    return { example: 'This ' + word + ' appears in many study examples.', exampleCn: '这个“' + meaning + '”会出现在很多学习例句中。' };
  }

  (function addMoreCoreWordsToTarget() {
    const targetCount = 500;
    const existing = new Set(Object.values(CORE_CATEGORY_DEFS).flatMap((def) => def.items.map((item) => item[1])));
    ADDITIONAL_CORE_WORD_ROWS.trim().split('\n').forEach((line) => {
      const [categoryKey, difficulty, word, meaning, partOfSpeech] = line.split('|');
      const def = CORE_CATEGORY_DEFS[categoryKey];
      if (!def || !word || existing.has(word) || existing.size >= targetCount) return;
      existing.add(word);
      const example = buildAdditionalCoreExample(word, meaning, partOfSpeech);
      def.items.push([difficulty, word, '', meaning, partOfSpeech, example.example, example.exampleCn]);
    });
  })();


  function buildQuizOptions(words, index) {
    const current = words[index];
    const pool = words.filter((item) => item.word !== current.word).slice(index, index + 3);
    const extras = words.filter((item) => item.word !== current.word && !pool.find((candidate) => candidate.word === item.word)).slice(0, Math.max(0, 3 - pool.length));
    const options = [current.word, ...pool.map((item) => item.word), ...extras.map((item) => item.word)].slice(0, 4);
    return options.sort((a, b) => a.localeCompare(b));
  }

  function buildCoreSceneWords(def) {
    const rawWords = def.items.map(([difficulty, word, phonetic, meaning, partOfSpeech, example, exampleCn]) => ({
      level: difficulty,
      difficulty,
      word,
      phonetic,
      meaning,
      partOfSpeech,
      example,
      exampleCn,
      category: def.categoryKey
    }));
    return rawWords.map((item, index, words) => ({
      ...item,
      quiz: buildQuizOptions(words, index)
    }));
  }

  const CORE_SCENES = Object.entries(CORE_CATEGORY_DEFS).map(([categoryKey, def]) => {
    def.categoryKey = categoryKey;
    const words = buildCoreSceneWords(def);
    def.wordsBuilt = words;
    return {
      id: def.id,
      title: def.title,
      subtitle: def.subtitle,
      desc: def.desc,
      icon: def.icon,
      categoryKey,
      words: words.map((item) => item.word)
    };
  });

  ALL_WORDS.core = CORE_SCENES.flatMap((scene) => {
    const definition = CORE_CATEGORY_DEFS[scene.categoryKey];
    return definition.wordsBuilt;
  });

  LEVEL_LABEL.basic = '基础';
  LEVEL_LABEL.standard = '常用';
  LEVEL_LABEL.advanced = '进阶';
  if (!LEVELS.includes('basic')) LEVELS.push('basic');
  if (!LEVELS.includes('standard')) LEVELS.push('standard');
  if (!LEVELS.includes('advanced')) LEVELS.push('advanced');
  CATEGORY_LABEL.core = '核心词汇';

  globalThis.CORE_SCENES = CORE_SCENES;
  globalThis.ALL_WORDS = ALL_WORDS;
  globalThis.CATEGORY_LABEL = CATEGORY_LABEL;
  globalThis.LEVEL_LABEL = LEVEL_LABEL;
  globalThis.LEVELS = LEVELS;
})();
