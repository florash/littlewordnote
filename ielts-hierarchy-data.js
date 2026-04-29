(function () {
  const ALL_WORDS = globalThis.ALL_WORDS;
  if (!ALL_WORDS || !Array.isArray(ALL_WORDS.ielts)) return;

  const SKILL_META = {
    listening: { icon: '🎧', title: 'Listening', titleCn: '听力词汇', desc: '听力场景词、同义替换、关键词识别' },
    speaking: { icon: '🗣', title: 'Speaking', titleCn: '口语词汇', desc: '话题表达、描述词、观点表达和流利连接' },
    reading: { icon: '📖', title: 'Reading', titleCn: '阅读词汇', desc: '学术主题词、同义替换和阅读定位词' },
    writing: { icon: '✍️', title: 'Writing', titleCn: '写作词汇', desc: 'Task 1 图表表达、Task 2 观点表达和高分连接词' }
  };

  const SECTION_DEFS = [
    {
      id: 'ielts-listening-part1',
      skill: 'listening',
      title: 'Listening Part 1',
      titleCn: '日常社交对话',
      desc: 'travel arrangements, booking, address, phone number, time, date, price 等生活信息词汇',
      expressionTypes: ['Daily Information', 'Booking & Registration', 'Numbers, Dates & Prices', 'Places & Directions', 'Common Paraphrases'],
      pool: [
        ['postcode', '邮编', 'noun'], ['surname', '姓氏', 'noun'], ['residence', '住处', 'noun'], ['contact number', '联系电话', 'noun'],
        ['reservation', '预订', 'noun'], ['availability', '可预订情况', 'noun'], ['confirmation', '确认信息', 'noun'], ['registration form', '登记表', 'noun'],
        ['discounted fare', '折扣票价', 'noun'], ['departure date', '出发日期', 'noun'], ['monthly fee', '月费', 'noun'], ['balance due', '待付款余额', 'noun'],
        ['intersection', '十字路口', 'noun'], ['opposite', '在对面', 'preposition'], ['pedestrian crossing', '人行横道', 'noun'], ['landmark', '地标', 'noun'],
        ['complimentary', '免费的；赠送的', 'adjective'], ['vacancy', '空位；空房', 'noun'], ['adjacent', '邻近的', 'adjective'], ['itinerary', '行程安排', 'noun']
      ]
    },
    {
      id: 'ielts-listening-part2',
      skill: 'listening',
      title: 'Listening Part 2',
      titleCn: '日常独白',
      desc: 'local facilities, public announcements, community events, maps and directions',
      expressionTypes: ['Public Places', 'Facilities & Services', 'Events & Activities', 'Map & Direction Words', 'Announcement Keywords'],
      pool: [
        ['auditorium', '礼堂', 'noun'], ['heritage centre', '文化遗产中心', 'noun'], ['reception desk', '接待台', 'noun'], ['exhibition hall', '展厅', 'noun'],
        ['cloakroom', '寄存处', 'noun'], ['refreshment stall', '茶点摊位', 'noun'], ['guided tour', '导览', 'noun'], ['wheelchair access', '轮椅通道', 'noun'],
        ['workshop session', '工作坊场次', 'noun'], ['opening ceremony', '开幕式', 'noun'], ['networking event', '交流活动', 'noun'], ['fundraising fair', '募捐市集', 'noun'],
        ['corridor', '走廊', 'noun'], ['adjacent to', '与……相邻', 'preposition'], ['upper floor', '楼上', 'noun'], ['rear entrance', '后门入口', 'noun'],
        ['postponed', '延期的', 'adjective'], ['admission', '入场', 'noun'], ['allocate', '分配', 'verb'], ['mandatory', '强制的', 'adjective']
      ]
    },
    {
      id: 'ielts-listening-part3',
      skill: 'listening',
      title: 'Listening Part 3',
      titleCn: '教育 / 培训讨论',
      desc: 'students with a tutor, assignment, research, feedback, group discussion',
      expressionTypes: ['Study & Assignment', 'Research & Method', 'Feedback & Evaluation', 'Group Discussion', 'Academic Paraphrases'],
      pool: [
        ['coursework', '课程作业', 'noun'], ['submission deadline', '提交截止时间', 'noun'], ['reading list', '阅读书单', 'noun'], ['draft outline', '草拟提纲', 'noun'],
        ['questionnaire', '问卷', 'noun'], ['sample size', '样本量', 'noun'], ['fieldwork', '实地调查', 'noun'], ['data analysis', '数据分析', 'noun'],
        ['assessment criteria', '评分标准', 'noun'], ['constructive feedback', '建设性反馈', 'noun'], ['revise accordingly', '据此修改', 'verb'], ['preliminary mark', '初评分数', 'noun'],
        ['collaborative task', '合作任务', 'noun'], ['divide responsibilities', '分配任务', 'verb'], ['reach consensus', '达成共识', 'verb'], ['time slot', '时间段', 'noun'],
        ['feasible', '可行的', 'adjective'], ['validity', '有效性', 'noun'], ['relevant', '相关的', 'adjective'], ['clarify', '澄清', 'verb']
      ]
    },
    {
      id: 'ielts-listening-part4',
      skill: 'listening',
      title: 'Listening Part 4',
      titleCn: '学术讲座',
      desc: 'lecture, main ideas, academic topic vocabulary, note-taking keywords',
      expressionTypes: ['Lecture Signposting', 'Main Ideas & Details', 'Cause & Effect', 'Process & Change', 'Academic Topic Words'],
      pool: [
        ['to begin with', '首先', 'phrase'], ['moving on to', '接着讲到', 'phrase'], ['in summary', '总结来说', 'phrase'], ['the key point is', '关键点在于', 'phrase'],
        ['central argument', '核心论点', 'noun'], ['supporting detail', '支持性细节', 'noun'], ['illustrative example', '说明性例子', 'noun'], ['significant feature', '显著特征', 'noun'],
        ['trigger', '引发', 'verb'], ['consequence', '后果', 'noun'], ['stem from', '源于', 'verb'], ['thereby', '从而', 'adverb'],
        ['phase', '阶段', 'noun'], ['undergo', '经历；经受', 'verb'], ['shift', '转变', 'noun'], ['fluctuation', '波动', 'noun'],
        ['biodiversity', '生物多样性', 'noun'], ['infrastructure', '基础设施', 'noun'], ['urbanisation', '城市化', 'noun'], ['demographic', '人口统计的', 'adjective']
      ]
    },
    {
      id: 'ielts-speaking-part1',
      skill: 'speaking',
      title: 'Speaking Part 1',
      titleCn: '熟悉话题',
      desc: 'home, work, study, hobbies, daily routine, food, travel',
      expressionTypes: ['Personal Background', 'Daily Routine', 'Likes & Dislikes', 'Simple Reasons', 'Natural Short Answers'],
      pool: [
        ['hometown', '家乡', 'noun'], ['suburb', '郊区', 'noun'], ['occupation', '职业', 'noun'], ['undergraduate', '本科生', 'noun'],
        ['timetable', '时间安排', 'noun'], ['commute', '通勤', 'verb'], ['pastime', '消遣', 'noun'], ['unwind', '放松', 'verb'],
        ['preference', '偏好', 'noun'], ['be keen on', '热衷于', 'phrase'], ['because of', '因为', 'phrase'], ['from time to time', '时不时', 'phrase'],
        ['to be honest', '说实话', 'phrase'], ['fairly often', '相当经常', 'phrase'], ['I would say', '我会说', 'phrase'], ['neighbourhood', '社区', 'noun'],
        ['workload', '工作量', 'noun'], ['convenient', '方便的', 'adjective'], ['memorable', '难忘的', 'adjective'], ['occasionally', '偶尔', 'adverb']
      ]
    },
    {
      id: 'ielts-speaking-part2',
      skill: 'speaking',
      title: 'Speaking Part 2',
      titleCn: '个人陈述 / Long Turn',
      desc: 'describe a person, place, object, event, experience',
      expressionTypes: ['Describing People', 'Describing Places', 'Describing Objects', 'Describing Events', 'Story Sequence', 'Feelings & Impressions'],
      pool: [
        ['charismatic', '有魅力的', 'adjective'], ['considerate', '体贴的', 'adjective'], ['outgoing', '外向的', 'adjective'], ['scenic', '风景优美的', 'adjective'],
        ['spacious', '宽敞的', 'adjective'], ['souvenir', '纪念品', 'noun'], ['handcrafted', '手工制作的', 'adjective'], ['milestone', '里程碑事件', 'noun'],
        ['festival', '节庆活动', 'noun'], ['hectic', '忙乱的', 'adjective'], ['afterwards', '之后', 'adverb'], ['eventually', '最终', 'adverb'],
        ['remarkable', '非凡的', 'adjective'], ['touching', '令人感动的', 'adjective'], ['impression', '印象', 'noun'], ['narrative', '叙述', 'noun'],
        ['recollection', '回忆', 'noun'], ['atmosphere', '氛围', 'noun'], ['gesture', '举动', 'noun'], ['unforgettable', '难忘的', 'adjective']
      ]
    },
    {
      id: 'ielts-speaking-part3',
      skill: 'speaking',
      title: 'Speaking Part 3',
      titleCn: '深度讨论',
      desc: 'abstract questions, opinions, social issues, comparison and prediction',
      expressionTypes: ['Giving Opinions', 'Comparing & Contrasting', 'Causes & Consequences', 'Advantages & Disadvantages', 'Future Trends', 'Abstract Topic Vocabulary'],
      pool: [
        ['perspective', '观点；角度', 'noun'], ['contend', '主张', 'verb'], ['arguably', '可以说', 'adverb'], ['whereas', '然而；而', 'conjunction'],
        ['by comparison', '相比之下', 'phrase'], ['consequence', '后果', 'noun'], ['trigger', '引发', 'verb'], ['drawback', '缺点', 'noun'],
        ['merit', '优点', 'noun'], ['foreseeable', '可预见的', 'adjective'], ['increasingly', '日益地', 'adverb'], ['controversial', '有争议的', 'adjective'],
        ['consensus', '共识', 'noun'], ['implication', '影响；含义', 'noun'], ['substantial', '重大的', 'adjective'], ['in the long run', '从长远来看', 'phrase'],
        ['formulate', '阐述；制定', 'verb'], ['justify', '论证；证明合理', 'verb'], ['social norm', '社会规范', 'noun'], ['phenomenon', '现象', 'noun']
      ]
    },
    {
      id: 'ielts-reading-education',
      skill: 'reading',
      title: 'Education',
      titleCn: '教育',
      desc: 'learning, teaching, school systems and academic assessment',
      expressionTypes: ['Learning & Teaching', 'Students & Schools', 'Skills & Training', 'Assessment & Performance', 'Academic Paraphrases'],
      pool: [
        ['curriculum', '课程体系', 'noun'], ['pedagogy', '教学法', 'noun'], ['literacy', '读写能力', 'noun'], ['mentor', '指导者', 'noun'],
        ['enrolment', '入学人数', 'noun'], ['tuition fee', '学费', 'noun'], ['dropout rate', '辍学率', 'noun'], ['campus facility', '校园设施', 'noun'],
        ['vocational training', '职业培训', 'noun'], ['competency', '能力', 'noun'], ['apprenticeship', '学徒制', 'noun'], ['upskill', '提升技能', 'verb'],
        ['benchmark', '基准；标准', 'noun'], ['attainment', '成就水平', 'noun'], ['grading criterion', '评分标准', 'noun'], ['underperform', '表现不佳', 'verb'],
        ['scholarly', '学术的', 'adjective'], ['rigorous', '严谨的', 'adjective'], ['cognitive', '认知的', 'adjective'], ['retain', '保留；记住', 'verb']
      ]
    },
    {
      id: 'ielts-reading-environment',
      skill: 'reading',
      title: 'Environment',
      titleCn: '环境',
      desc: 'climate, pollution, conservation and sustainability',
      expressionTypes: ['Climate & Weather', 'Pollution & Waste', 'Wildlife & Conservation', 'Energy & Resources', 'Cause & Impact'],
      pool: [
        ['greenhouse gas', '温室气体', 'noun'], ['drought', '干旱', 'noun'], ['extreme weather', '极端天气', 'noun'], ['precipitation', '降水量', 'noun'],
        ['emission', '排放', 'noun'], ['landfill', '垃圾填埋场', 'noun'], ['microplastic', '微塑料', 'noun'], ['contaminate', '污染', 'verb'],
        ['endangered species', '濒危物种', 'noun'], ['habitat loss', '栖息地丧失', 'noun'], ['poaching', '偷猎', 'noun'], ['ecosystem', '生态系统', 'noun'],
        ['renewable energy', '可再生能源', 'noun'], ['fossil fuel', '化石燃料', 'noun'], ['scarcity', '短缺', 'noun'], ['resource depletion', '资源枯竭', 'noun'],
        ['deterioration', '恶化', 'noun'], ['mitigate', '缓解', 'verb'], ['far-reaching', '深远的', 'adjective'], ['environmental footprint', '环境足迹', 'noun']
      ]
    },
    {
      id: 'ielts-reading-technology',
      skill: 'reading',
      title: 'Technology',
      titleCn: '科技',
      desc: 'digital tools, innovation, communication and risk',
      expressionTypes: ['Digital Devices', 'Internet & Communication', 'Innovation & Research', 'Benefits & Risks', 'Technology Paraphrases'],
      pool: [
        ['wearable device', '可穿戴设备', 'noun'], ['processor', '处理器', 'noun'], ['interface', '界面', 'noun'], ['automation', '自动化', 'noun'],
        ['bandwidth', '带宽', 'noun'], ['cybersecurity', '网络安全', 'noun'], ['connectivity', '连通性', 'noun'], ['data privacy', '数据隐私', 'noun'],
        ['prototype', '原型', 'noun'], ['breakthrough', '突破', 'noun'], ['algorithm', '算法', 'noun'], ['iterate', '迭代优化', 'verb'],
        ['efficiency gain', '效率提升', 'noun'], ['dependency', '依赖', 'noun'], ['disruptive', '颠覆性的', 'adjective'], ['ethical concern', '伦理担忧', 'noun'],
        ['streamline', '简化流程', 'verb'], ['state-of-the-art', '最先进的', 'adjective'], ['ubiquitous', '无处不在的', 'adjective'], ['technological adoption', '技术采纳', 'noun']
      ]
    },
    {
      id: 'ielts-reading-health',
      skill: 'reading',
      title: 'Health',
      titleCn: '健康',
      desc: 'physical health, mental wellbeing and medical systems',
      expressionTypes: ['Body & Symptoms', 'Lifestyle & Diet', 'Mental Health', 'Medical Research', 'Public Health'],
      pool: [
        ['chronic illness', '慢性疾病', 'noun'], ['fatigue', '疲劳', 'noun'], ['inflammation', '炎症', 'noun'], ['symptom', '症状', 'noun'],
        ['nutrient intake', '营养摄入', 'noun'], ['sedentary lifestyle', '久坐生活方式', 'noun'], ['balanced diet', '均衡饮食', 'noun'], ['metabolism', '新陈代谢', 'noun'],
        ['anxiety', '焦虑', 'noun'], ['burnout', '倦怠', 'noun'], ['resilience', '心理韧性', 'noun'], ['wellbeing', '身心健康', 'noun'],
        ['clinical trial', '临床试验', 'noun'], ['evidence-based', '循证的', 'adjective'], ['intervention', '干预措施', 'noun'], ['sample population', '样本人群', 'noun'],
        ['vaccination', '疫苗接种', 'noun'], ['preventive care', '预防护理', 'noun'], ['healthcare access', '医疗可及性', 'noun'], ['outbreak', '疫情暴发', 'noun']
      ]
    },
    {
      id: 'ielts-reading-society',
      skill: 'reading',
      title: 'Society',
      titleCn: '社会',
      desc: 'employment, community, crime, policy and social change',
      expressionTypes: ['Work & Employment', 'Culture & Community', 'Crime & Safety', 'Government & Policy', 'Social Change'],
      pool: [
        ['labour market', '劳动力市场', 'noun'], ['job security', '工作稳定性', 'noun'], ['workforce', '劳动力', 'noun'], ['unemployment', '失业', 'noun'],
        ['social cohesion', '社会凝聚力', 'noun'], ['multicultural', '多元文化的', 'adjective'], ['civic engagement', '公民参与', 'noun'], ['community network', '社区网络', 'noun'],
        ['deterrent', '威慑因素', 'noun'], ['law enforcement', '执法', 'noun'], ['juvenile crime', '青少年犯罪', 'noun'], ['surveillance', '监控', 'noun'],
        ['legislation', '立法', 'noun'], ['regulation', '规章', 'noun'], ['public expenditure', '公共支出', 'noun'], ['welfare scheme', '福利计划', 'noun'],
        ['urban migration', '城市迁移', 'noun'], ['demographic shift', '人口结构变化', 'noun'], ['social mobility', '社会流动性', 'noun'], ['inequality', '不平等', 'noun']
      ]
    },
    {
      id: 'ielts-writing-task1',
      skill: 'writing',
      title: 'Task 1',
      titleCn: '图表与流程',
      desc: 'charts, comparisons, trends and process descriptions',
      expressionTypes: ['Increase & Decrease', 'Comparison', 'Proportion & Percentage', 'Peak & Low Point', 'Overall Summary'],
      pool: [
        ['rise sharply', '急剧上升', 'phrase'], ['decline steadily', '稳步下降', 'phrase'], ['fluctuate', '波动', 'verb'], ['remain stable', '保持稳定', 'phrase'],
        ['higher than', '高于', 'phrase'], ['lower than', '低于', 'phrase'], ['similar to', '与……相似', 'phrase'], ['outnumber', '数量超过', 'verb'],
        ['account for', '占据', 'verb'], ['constitute', '构成', 'verb'], ['a minority of', '少数', 'phrase'], ['the majority of', '大多数', 'phrase'],
        ['reach a peak', '达到峰值', 'phrase'], ['hit a low', '降到最低点', 'phrase'], ['bottom out', '触底', 'verb'], ['surpass', '超过', 'verb'],
        ['overall', '总体来看', 'adverb'], ['it is evident that', '很明显', 'phrase'], ['a general upward trend', '总体上升趋势', 'noun'], ['by contrast', '相比之下', 'phrase']
      ]
    },
    {
      id: 'ielts-writing-task2',
      skill: 'writing',
      title: 'Task 2',
      titleCn: '观点与论证',
      desc: 'opinion essays, discussions, arguments and conclusions',
      expressionTypes: ['Giving Opinions', 'Supporting Arguments', 'Counterarguments', 'Examples & Evidence', 'Conclusion Expressions'],
      pool: [
        ['from my perspective', '在我看来', 'phrase'], ['I would argue that', '我认为', 'phrase'], ['it seems to me that', '在我看来', 'phrase'], ['personally speaking', '就我个人而言', 'phrase'],
        ['a compelling reason', '有说服力的理由', 'noun'], ['reinforce', '强化；支持', 'verb'], ['substantiate', '证实；支持', 'verb'], ['be attributed to', '归因于', 'phrase'],
        ['admittedly', '诚然', 'adverb'], ['opponents may claim', '反对者可能会认为', 'phrase'], ['nevertheless', '尽管如此', 'adverb'], ['despite this', '尽管如此', 'phrase'],
        ['for instance', '例如', 'phrase'], ['empirical evidence', '实证证据', 'noun'], ['case study', '案例研究', 'noun'], ['statistics indicate', '统计显示', 'phrase'],
        ['to conclude', '总之', 'phrase'], ['in summary', '总而言之', 'phrase'], ['all things considered', '综合来看', 'phrase'], ['it is therefore reasonable to conclude', '因此可以合理得出结论', 'phrase']
      ]
    },
    {
      id: 'ielts-writing-linking-words',
      skill: 'writing',
      title: 'Linking Words',
      titleCn: '连接与衔接',
      desc: 'addition, contrast, cause, result and emphasis',
      expressionTypes: ['Addition', 'Contrast', 'Cause & Effect', 'Result', 'Emphasis'],
      pool: [
        ['moreover', '此外', 'adverb'], ['furthermore', '而且', 'adverb'], ['in addition', '另外', 'phrase'], ['what is more', '更重要的是', 'phrase'],
        ['however', '然而', 'adverb'], ['by contrast', '相比之下', 'phrase'], ['conversely', '相反地', 'adverb'], ['on the other hand', '另一方面', 'phrase'],
        ['owing to', '由于', 'phrase'], ['as a consequence', '因此', 'phrase'], ['thereby', '从而', 'adverb'], ['resulting in', '导致', 'phrase'],
        ['therefore', '因此', 'adverb'], ['thus', '因此', 'adverb'], ['consequently', '结果', 'adverb'], ['hence', '因此', 'adverb'],
        ['notably', '尤其值得注意的是', 'adverb'], ['in particular', '尤其', 'phrase'], ['significantly', '显著地', 'adverb'], ['it is worth noting that', '值得注意的是', 'phrase']
      ]
    },
    {
      id: 'ielts-writing-academic-vocabulary',
      skill: 'writing',
      title: 'Academic Vocabulary',
      titleCn: '学术主题词',
      desc: 'education, environment, technology, health, society and work economy',
      expressionTypes: ['Education', 'Environment', 'Technology', 'Health', 'Society', 'Work & Economy'],
      pool: [
        ['academic attainment', '学业成就', 'noun'], ['environmental degradation', '环境恶化', 'noun'], ['technological advancement', '技术进步', 'noun'], ['public wellbeing', '公共福祉', 'noun'],
        ['social stability', '社会稳定', 'noun'], ['economic productivity', '经济生产力', 'noun'], ['curriculum reform', '课程改革', 'noun'], ['carbon footprint', '碳足迹', 'noun'],
        ['digital divide', '数字鸿沟', 'noun'], ['preventive care', '预防护理', 'noun'], ['community welfare', '社区福祉', 'noun'], ['employment prospects', '就业前景', 'noun'],
        ['skill shortage', '技能短缺', 'noun'], ['renewable source', '可再生资源', 'noun'], ['automation risk', '自动化风险', 'noun'], ['health disparity', '健康差距', 'noun'],
        ['cultural diversity', '文化多样性', 'noun'], ['financial burden', '经济负担', 'noun'], ['learning outcome', '学习成果', 'noun'], ['ecological balance', '生态平衡', 'noun']
      ]
    }
  ];

  function normalizeId(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function pseudoPhonetic(word) {
    const base = String(word || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
    return `/${base || 'word'}/`;
  }

  function rotateTake(items, start, count) {
    const out = [];
    for (let i = 0; i < count; i += 1) {
      out.push(items[(start + i) % items.length]);
    }
    return out;
  }

  function makeExample(section, expressionType, word, meaningCn) {
    if (section.skill === 'listening') {
      return {
        example: `During ${section.title}, the speaker mentioned ${word} while discussing a key point.`,
        exampleCn: `在 ${section.titleCn} 中，说话者在说明关键内容时提到了“${meaningCn}”。`
      };
    }
    if (section.skill === 'speaking') {
      return {
        example: `In my answer, I can use ${word} to express this idea more naturally.`,
        exampleCn: `在回答中，我可以用“${meaningCn}”让表达更自然。`
      };
    }
    if (section.skill === 'reading') {
      return {
        example: `The passage uses ${word} when explaining the main argument in this section.`,
        exampleCn: `文章在解释这一部分的主要论点时使用了“${meaningCn}”。`
      };
    }
    return {
      example: `This paragraph can use ${word} to present ${meaningCn} more clearly.`,
      exampleCn: `这一段可以用“${meaningCn}”来更清楚地表达观点。`
    };
  }

  function buildOptions(correctWord, expressionWords, seed) {
    const distractors = expressionWords
      .filter((item) => item.word !== correctWord.word)
      .slice(seed % expressionWords.length)
      .concat(expressionWords.filter((item) => item.word !== correctWord.word).slice(0, seed % expressionWords.length))
      .slice(0, 3)
      .map((item) => item.word);
    const options = [correctWord.word, ...distractors];
    const rotateBy = seed % options.length;
    return options.slice(rotateBy).concat(options.slice(0, rotateBy));
  }

  function buildQuestion(word, expressionWords, seed) {
    const typeIndex = seed % 3;
    const options = buildOptions(word, expressionWords, seed + 1);
    const blankSentence = String(word.example || '').replace(new RegExp(String(word.word || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '______');
    if (typeIndex === 0) {
      return {
        type: 'multiple_choice',
        prompt: '选择与中文意思匹配的英文表达',
        stem: word.meaningCn,
        answer: word.word,
        options
      };
    }
    if (typeIndex === 1) {
      return {
        type: 'fill_in_blank',
        prompt: '根据句子语境选择正确单词',
        sentence: blankSentence,
        sentenceCn: word.exampleCn,
        answer: word.word,
        options
      };
    }
    return {
      type: 'listening_choice',
      prompt: '听发音，选择正确单词',
      audioText: word.word,
      answer: word.word,
      options
    };
  }

  function createExpressionWord(section, expressionType, expressionId, tuple, index) {
    const [word, meaningCn, partOfSpeech] = tuple;
    const examplePair = makeExample(section, expressionType, word, meaningCn);
    return {
      id: `ielts-path-${normalizeId(expressionId)}-${index + 1}`,
      word,
      phonetic: pseudoPhonetic(word),
      meaning: meaningCn,
      meaningCn,
      partOfSpeech,
      example: examplePair.example,
      exampleCn: examplePair.exampleCn,
      module: 'ielts',
      category: 'ielts',
      skill: section.skill,
      section: section.title,
      sectionId: section.id,
      expressionType,
      trackId: expressionId,
      level: 'ielts-path',
      isLearned: false,
      mistakeCount: 0,
      lastPracticedAt: '',
      tags: [section.title, expressionType]
    };
  }

  const expressionScenes = [];
  const generatedWords = [];

  SECTION_DEFS.forEach((section) => {
    section.expressionTypes.forEach((expressionType, expressionIndex) => {
      const expressionId = `${section.id}-${normalizeId(expressionType)}`;
      const rotatedPool = rotateTake(section.pool, expressionIndex * 3, 20);
      const words = rotatedPool.map((tuple, index) => createExpressionWord(section, expressionType, expressionId, tuple, index));
      words.forEach((word, index) => {
        const question = buildQuestion(word, words, expressionIndex + index);
        word.question = question;
        word.quiz = [question.answer].concat(question.options.filter((item) => item !== question.answer));
      });
      generatedWords.push(...words);
      expressionScenes.push({
        id: expressionId,
        skill: section.skill,
        sectionId: section.id,
        title: expressionType,
        subtitle: section.title,
        titleCn: section.titleCn,
        desc: `${section.titleCn} · ${expressionType}`,
        icon: SKILL_META[section.skill].icon,
        totalWords: words.length,
        wordIds: words.map((word) => word.id)
      });
    });
  });

  const skillScenes = Object.entries(SKILL_META).map(([skill, meta]) => {
    const sections = SECTION_DEFS.filter((section) => section.skill === skill);
    return {
      id: `ielts-skill-${skill}`,
      skill,
      title: meta.titleCn,
      subtitle: meta.title,
      desc: meta.desc,
      icon: meta.icon,
      totalWords: sections.reduce((sum, section) => sum + (section.expressionTypes.length * 20), 0)
    };
  });

  const sectionScenes = SECTION_DEFS.map((section) => ({
    id: section.id,
    skill: section.skill,
    title: section.title,
    titleCn: section.titleCn,
    desc: section.desc,
    expressionTypes: section.expressionTypes,
    icon: SKILL_META[section.skill].icon,
    totalWords: section.expressionTypes.length * 20
  }));

  const legacyWords = ALL_WORDS.ielts.filter((item) => !String(item?.id || '').startsWith('ielts-path-'));
  ALL_WORDS.ielts = [...legacyWords, ...generatedWords];

  if (typeof globalThis.LEVEL_LABEL === 'object') {
    globalThis.LEVEL_LABEL['ielts-path'] = 'Level';
  }
  if (Array.isArray(globalThis.LEVELS) && !globalThis.LEVELS.includes('ielts-path')) {
    globalThis.LEVELS.push('ielts-path');
  }

  globalThis.ALL_WORDS = ALL_WORDS;
  globalThis.IELTS_SKILL_SCENES = skillScenes;
  globalThis.IELTS_SECTION_SCENES = sectionScenes;
  globalThis.IELTS_EXPRESSION_SCENES = expressionScenes;
})();
