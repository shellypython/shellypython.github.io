/* ============================================================
   华疆印记 · 数据层
   四位作家、足迹、城市坐标、作品与影像数据
   说明：历史影像为 AI 生成的示意图像，文本为项目展示用整理稿
   ============================================================ */

const IMG = 'assets/img/';

const CITIES = {
  '北平':      { coord:[116.40,39.90], en:'Peiping' },
  '上海':      { coord:[121.47,31.23], en:'Shanghai' },
  '南京':      { coord:[118.78,32.04], en:'Nanking' },
  '武汉':      { coord:[114.30,30.59], en:'Wuhan' },
  '长沙':      { coord:[112.94,28.23], en:'Changsha' },
  '重庆':      { coord:[106.55,29.56], en:'Chungking' },
  '昆明':      { coord:[102.83,24.88], en:'Kunming' },
  '西安':      { coord:[108.94,34.34], en:'Sian' },
  '延安':      { coord:[109.49,36.60], en:'Yenan' },
  '中国香港':  { coord:[114.17,22.32], en:'Hong Kong, China' }
};

const WRITERS = [
  {
    id:'auden', name:'W.H. 奥登', en:'W. H. Auden', life:'1907 — 1973',
    role:'英国诗人、剧作家', nationality:'英国', cnTime:'1938年2月 — 6月',
    color:'#B23A2E', portrait:IMG+'portrait-auden.jpg',
    quote:'「战争把诗从书斋里赶出来，逼它走上中国的尘土。」',
    tagline:'以《战地行纪》记录一个民族在轰炸中的从容',
    summary:'1938 年与衣修伍德受约来华，自中国香港入境，经上海、武汉、西安抵重庆，四个月间写成《战地行纪》，被誉为一部关于中国抗战的英语文学见证。',
    works:[
      { title:'战地行纪', en:'Journey to a War', year:'1939', cover:'cover-1',
        intro:'与衣修伍德合著的战地纪行，融合旅行笔记、报道与组诗，记录 1938 年中国战时的城市、人物与空袭日常。',
        core:'「他们把警报当成天气，把日子照样过完。」',
        value:'英语世界中较早以文学形式正面书写中国抗战的作品，为海外理解中国战场提供了重要文本。' },
      { title:'战时在中国', en:'Sonnets from China', year:'1939', cover:'cover-2',
        intro:'《战地行纪》中收录的二十七首十四行诗，以凝练形式回望战争、文明与个体的命运。',
        core:'「被战争选中并被遗忘的，是那些没有留下名字的人。」',
        value:'将中国战场的经验转化为英语诗歌的现代主义表达，进入多部战时文学选本。' }
    ],
    timeline:[
      { year:'1938.01', title:'自伦敦启程，抵达中国香港', desc:'与衣修伍德受出版人之邀赴远东，原拟写一本关于东方旅行的书，落地时战争改变了全部计划。', city:'中国香港' },
      { year:'1938.02', title:'上海：第一次看见战后的城市', desc:'淞沪会战结束数月后抵达，走访租界、难民营与残破街区，写下最初的中国印象。', city:'上海' },
      { year:'1938.04', title:'武汉：警报声中的交谈', desc:'在战时首都与文化界人士会面，记录空袭下依然持续的出版、演剧与诗会。', city:'武汉' },
      { year:'1938.05', title:'西安：未能抵达的前线', desc:'北上试图转赴前线未果，转而写下对中国西北与后方动员的观察。', city:'西安' },
      { year:'1938.06', title:'重庆：完成中国部分的采写', desc:'在陪都整理笔记与诗稿，随后取道西南离境；次年《战地行纪》出版。', city:'重庆' }
    ],
    gallery:[
      { src:IMG+'scene-shanghai.jpg', cap:'上海战时街景（示意影像）' },
      { src:IMG+'scene-chongqing.jpg', cap:'战时陪都重庆（示意影像）' },
      { src:IMG+'scene-beiping.jpg', cap:'1930 年代北平城门（示意影像）' },
      { src:IMG+'scene-kunming.jpg', cap:'西南联大校园（示意影像）' }
    ]
  },
  {
    id:'payne', name:'罗伯特·白英', en:'Robert Payne', life:'1911 — 1984',
    role:'英国作家、历史学家、战地记者', nationality:'英国', cnTime:'1938 — 1945',
    color:'#16324F', portrait:IMG+'portrait-payne.jpg',
    quote:'「一座城市可以失去屋顶，却仍然保留早晨。」',
    tagline:'在废墟与书斋之间，为中国抗战留下长时段的旁观记录',
    summary:'抗战期间长期在华，先以记者身份往来上海、南京、武汉与重庆，后任教于昆明西南联大，持续记录战时中国的政治、文化与学术生活。',
    works:[
      { title:'中国之黎明', en:'Daybreak in China', year:'1947', cover:'cover-2',
        intro:'基于抗战时期在华观察写成的纪实作品，追述战时中国社会与知识分子的日常。',
        core:'「中国的抵抗不总在战报里，更多时候在清晨重新开门的铺子里。」',
        value:'为研究战时大后方社会心态提供外来观察者的连续记录。' },
      { title:'毛泽东：中国共产党的崛起', en:'Mao Tse-tung: Ruler of Red China', year:'1950', cover:'cover-1',
        intro:'战后成书的政治人物传记，材料基础来自其在华期间对中共领导人与敌后根据地的采访积累。',
        core:'「理解一场革命，先要理解它生长的土地。」',
        value:'二十世纪英语世界较早系统介绍中共领导人的传记之一，具有跨文化传播史意义。' }
    ],
    timeline:[
      { year:'1938.03', title:'自上海进入战区', desc:'以记者身份来华，开始系统搜集中国抗战的现场材料与口述。', city:'上海' },
      { year:'1938.05', title:'南京：记录战争创伤', desc:'访问大屠杀之后的南京，记录废墟中重新开始的日常生活。', city:'南京' },
      { year:'1938.06', title:'武汉：战时政治与文化动员', desc:'接触大批外来记者与中国文化界人士，形成对持久战的最初判断。', city:'武汉' },
      { year:'1939—1942', title:'长驻重庆', desc:'多次往返战时陪都，记录大轰炸下的出版、教育与文化坚守。', city:'重庆' },
      { year:'1943—1945', title:'任教西南联大（昆明）', desc:'在昆明讲授英国文学，与联大师生共同经历空袭、迁徙与胜利。', city:'昆明' },
      { year:'1945.09', title:'重庆：见证胜利', desc:'战后赴重庆参加文化界集会，为八年的中国观察写下句点。', city:'重庆' }
    ],
    gallery:[
      { src:IMG+'scene-beiping.jpg', cap:'战前华北城市（示意影像）' },
      { src:IMG+'scene-chongqing.jpg', cap:'陪都重庆山城（示意影像）' },
      { src:IMG+'scene-kunming.jpg', cap:'西南联大校舍（示意影像）' },
      { src:IMG+'scene-shanghai.jpg', cap:'上海街头（示意影像）' }
    ]
  },
  {
    id:'empson', name:'威廉·燕卜荪', en:'William Empson', life:'1906 — 1984',
    role:'英国诗人、文学批评家', nationality:'英国', cnTime:'1937 — 1939',
    color:'#C9A227', portrait:IMG+'portrait-empson.jpg',
    quote:'「离开北平那天下着雨，城门在身后合上，像合上一本读完的书。」',
    tagline:'把莎士比亚带进防空洞，把中国古典诗带回英语世界',
    summary:'1937 年受聘北京大学，七七事变后随校南迁，先后在长沙临时大学与西南联大任教，在空袭警报下讲授英国诗歌，并开始中国古典诗的翻译与研究。',
    works:[
      { title:'复义七型', en:'Seven Types of Ambiguity', year:'1930', cover:'cover-3',
        intro:'来华前已成名的批评著作，其细读方法被他带进西南联大的课堂，影响了一批中国青年诗人与学者。',
        core:'「诗的意义不在答案里，在词语彼此摩擦的地方。」',
        value:'新批评学派的代表性文本，也是中英现代诗学交流的关键媒介。' },
      { title:'中国诗学笔记', en:'Notes on Chinese Poetry', year:'1940s', cover:'cover-4',
        intro:'在华期间形成的中国古典诗译注与研究笔记，尝试以英语细读法解读唐诗与《诗经》。',
        core:'「翻译不是搬动词语，是重新安排一次呼吸。」',
        value:'促成英语世界对中国诗歌格律与意象的重新认识，后收入多种比较文学论集。' }
    ],
    timeline:[
      { year:'1937.08', title:'受聘北京大学，居北平', desc:'抵达北平任教未久即逢七七事变，在炮声中结束北平的教书生活。', city:'北平' },
      { year:'1937.11', title:'南迁长沙临时大学', desc:'随校辗转至长沙，在衡山脚下继续讲授莎士比亚与玄学派诗歌。', city:'长沙' },
      { year:'1938.02', title:'再迁昆明西南联大', desc:'随师生长途跋涉抵昆，在空袭警报下备课、译诗、与学生谈诗。', city:'昆明' },
      { year:'1939.07', title:'取道中国香港返英', desc:'携带未完成的中国诗学笔记离境，此后多年持续研究中国古典诗歌。', city:'中国香港' },
      { year:'1947', title:'重返北大（延伸阅读）', desc:'战后再次来华任教于北京大学，延续与中国的学术因缘。', city:'北平' }
    ],
    gallery:[
      { src:IMG+'scene-beiping.jpg', cap:'北平城门（示意影像）' },
      { src:IMG+'scene-kunming.jpg', cap:'联大师生与校舍（示意影像）' },
      { src:IMG+'scene-chongqing.jpg', cap:'战时大后方（示意影像）' },
      { src:IMG+'scene-shanghai.jpg', cap:'1930 年代城市（示意影像）' }
    ]
  },
  {
    id:'bertram', name:'詹姆斯·贝特兰', en:'James Bertram', life:'1910 — 1994',
    role:'英国记者、作家', nationality:'英国（生于新西兰）', cnTime:'1937 — 1938',
    color:'#2E7D74', portrait:IMG+'portrait-bertram.jpg',
    quote:'「窑洞里的油灯亮到深夜，地图上画的是一个国家的另一条战线。」',
    tagline:'深入华北敌后，向英语世界报道八路军的真实状况',
    summary:'1937 年淞沪会战期间来华采访，随后北上西安、延安，访问八路军总部并采访中共领导人，写成《华北的战争》，记录中国敌后战场的真实状况。',
    works:[
      { title:'华北的战争', en:'North China Front', year:'1939', cover:'cover-4',
        intro:'基于 1937—1938 年华北之行的战地报道，记述八路军敌后作战、民众动员与战时西北见闻。',
        core:'「在这里，前线不是一条线，而是一片被组织起来的村庄。」',
        value:'英语世界较早正面报道中共敌后抗战的纪实作品，具有国际传播史价值。' },
      { title:'中国的危机', en:'The Crisis in China', year:'1937', cover:'cover-1',
        intro:'淞沪会战前后的现场报道合集，记录战争爆发初期上海与华北的社会图景。',
        core:'「炮火把外滩的霓虹撕成碎片，黄浦江上漂着无法辨认的木屑。」',
        value:'为海外读者提供了 1937 年战事爆发的第一手城市观察。' }
    ],
    timeline:[
      { year:'1937.08', title:'上海：采访淞沪会战', desc:'作为特约记者赶赴上海，记录闸北火线与难民潮，写下战争爆发初期的城市图景。', city:'上海' },
      { year:'1937.11', title:'西安：转赴陕北', desc:'经西安北上，沿途记录战时西北交通、物资运输与民众动员。', city:'西安' },
      { year:'1937.12', title:'延安：访问八路军总部', desc:'采访毛泽东等中共领导人，随后随军赴山西前线，形成对敌后战场的判断。', city:'延安' },
      { year:'1938.01', title:'武汉：向外界报道华北', desc:'南下武汉，整理并发布关于八路军敌后战场的报道材料。', city:'武汉' },
      { year:'1938.02', title:'取道中国香港返英，成书', desc:'完成《华北的战争》书稿，次年出版。', city:'中国香港' }
    ],
    gallery:[
      { src:IMG+'scene-shanghai.jpg', cap:'淞沪会战后的上海（示意影像）' },
      { src:IMG+'scene-beiping.jpg', cap:'华北城市与城门（示意影像）' },
      { src:IMG+'scene-kunming.jpg', cap:'战时民众动员（示意影像）' },
      { src:IMG+'scene-chongqing.jpg', cap:'战时后方城市（示意影像）' }
    ]
  }
];

/* 足迹数据：months 决定标记大小；photos 为点击详情中的 1—2 张历史影像 */
const FOOTPRINTS = [
  { id:'f01', city:'上海', writer:'bertram', year:1937, period:'1937年8月 — 10月', months:2,
    event:'淞沪会战爆发后自北平赶赴上海，作为特约记者采访战事，连续记录闸北火线与难民潮，写下战争爆发初期最直接的现场报道。',
    excerpt:'「炮火把外滩的霓虹撕成碎片，黄浦江上漂浮着无法辨认的木屑。」',
    cityText:'「上海是一座被两种时间撕开的城市：租界的下午茶与闸北的焦土，只隔着一条苏州河。」',
    photos:['scene-shanghai.jpg','scene-beiping.jpg'] },
  { id:'f02', city:'西安', writer:'bertram', year:1937, period:'1937年11月', months:1,
    event:'经西安转赴陕北，沿途记录战时西北交通、物资运输与民众动员，为随后的华北之行做准备。',
    excerpt:'「向西走，城墙一寸寸矮下去，消息却一寸寸多起来。」',
    cityText:'「西安的尘土有一种古旧的耐心，把每一支过路的队伍都慢慢收进怀里。」',
    photos:['scene-beiping.jpg','scene-kunming.jpg'] },
  { id:'f03', city:'延安', writer:'bertram', year:1937, period:'1937年11月 — 12月', months:2,
    event:'访问八路军总部，采访毛泽东等中共领导人，随后随军赴山西前线，形成对敌后战场的完整判断。',
    excerpt:'「窑洞里的油灯亮到深夜，地图上用红蓝铅笔画出的，是一个国家的另一条战线。」',
    cityText:'「延安没有街灯，却有最多的光——从每一个窑洞的窗纸里透出来。」',
    photos:['scene-kunming.jpg','scene-beiping.jpg'] },
  { id:'f04', city:'北平', writer:'empson', year:1937, period:'1937年8月 — 11月', months:4,
    event:'受聘北京大学英国文学教授，抵校未久即逢七七事变，随校南迁，在炮声中结束北平的教书生活。',
    excerpt:'「离开北平那天下着雨，城门在身后合上，像合上一本读完的书。」',
    cityText:'「北平的灰瓦把黄昏收进去，放出的是一整座城市的安静。」',
    photos:['scene-beiping.jpg','scene-kunming.jpg'] },
  { id:'f05', city:'长沙', writer:'empson', year:1937, period:'1937年11月 — 1938年1月', months:3,
    event:'随长沙临时大学南迁，在衡山脚下继续讲授莎士比亚与玄学派诗歌，把细读法带进流亡中的课堂。',
    excerpt:'「课桌是木板搭的，诗句却仍旧站得住。」',
    cityText:'「长沙的冬天湿而冷，朗读声从临时教室的窗缝里漏出去，和湘江的雾混在一起。」',
    photos:['scene-kunming.jpg','scene-chongqing.jpg'] },

  { id:'f06', city:'中国香港', writer:'auden', year:1938, period:'1938年1月', months:0.6,
    event:'与衣修伍德自伦敦启程，经海路抵达中国香港，由此进入战时的中国；原定的东方旅行被战争彻底改写。',
    excerpt:'「我们从海上来，带着一本尚未写成的书和一整箱不合时宜的形容词。」',
    cityText:'「中国香港是航线上的一个逗点：向南是海，向北是正在燃烧的国土。」',
    photos:['scene-shanghai.jpg','scene-chongqing.jpg'] },
  { id:'f07', city:'上海', writer:'auden', year:1938, period:'1938年2月 — 3月', months:1.2,
    event:'由中国香港北上抵沪，目睹淞沪会战后的租界与难民营，写下《战地行纪》最初的中国印象。',
    excerpt:'「在这里，死亡是一件公开的、不加遮盖的事。」',
    cityText:'「上海把战争摆在最显眼的橱窗里，让人无法假装没看见。」',
    photos:['scene-shanghai.jpg','scene-beiping.jpg'] },
  { id:'f08', city:'武汉', writer:'auden', year:1938, period:'1938年3月 — 4月', months:1.6,
    event:'抵达战时首都，会见文化界人士，记录大轰炸下依然持续的出版、演剧与诗会。',
    excerpt:'「警报响起时，茶馆里的人先把茶喝完，再慢慢起身。」',
    cityText:'「武汉的春天被警报切成一段一段，中间仍长出诗与交谈。」',
    photos:['scene-chongqing.jpg','scene-shanghai.jpg'] },
  { id:'f09', city:'西安', writer:'auden', year:1938, period:'1938年5月', months:0.6,
    event:'北上至西安，尝试转赴前线未能成行，转而写下关于中国西北与后方动员的观察。',
    excerpt:'「我们没有看见前线，却看见了前线赖以存在的后方。」',
    cityText:'「西安把风留在城外，把等待留在城里。」',
    photos:['scene-beiping.jpg','scene-kunming.jpg'] },
  { id:'f10', city:'重庆', writer:'auden', year:1938, period:'1938年5月 — 6月', months:1.2,
    event:'抵达战时陪都，完成《战地行纪》中国部分的采写，随后取道西南离境；次年出版。',
    excerpt:'「山城把雾借给轰炸机，也把雾借给躲警报的人。」',
    cityText:'「重庆的台阶向上生长，房子像挂在雾里的抽屉。」',
    photos:['scene-chongqing.jpg','scene-kunming.jpg'] },
  { id:'f11', city:'上海', writer:'payne', year:1938, period:'1938年3月 — 5月', months:2,
    event:'以记者身份来华，自上海进入战区，开始系统搜集中国抗战的现场材料与口述。',
    excerpt:'「要理解一场战争，先要数清清晨重新开门的铺子。」',
    cityText:'「上海把惊惧与生意并排摆在一条街上，谁也不肯先关门。」',
    photos:['scene-shanghai.jpg','scene-chongqing.jpg'] },
  { id:'f12', city:'南京', writer:'payne', year:1938, period:'1938年5月', months:1,
    event:'访问南京，记录大屠杀之后的城市创伤与废墟中缓慢恢复的日常生活。',
    excerpt:'「一座城市可以失去屋顶，却仍然保留早晨。」',
    cityText:'「南京的城墙比任何证词都沉默，也比任何证词都长久。」',
    photos:['scene-beiping.jpg','scene-shanghai.jpg'] },
  { id:'f13', city:'武汉', writer:'payne', year:1938, period:'1938年6月 — 7月', months:1.5,
    event:'在武汉报道战时政治与文化动员，接触到大量外来记者与中国知识分子，形成对持久战的最初判断。',
    excerpt:'「所有的谈话都在警报之间完成，因此每一句都格外短。」',
    cityText:'「武汉把全国的口音装进一条街，又让它们在同一个警报声里安静下来。」',
    photos:['scene-chongqing.jpg','scene-kunming.jpg'] },
  { id:'f14', city:'昆明', writer:'empson', year:1938, period:'1938年2月 — 1939年6月', months:16,
    event:'随西南联大迁至昆明（蒙自），在空袭警报下讲授英国诗歌，着手翻译与研究中国古典诗歌，影响了一批青年诗人。',
    excerpt:'「防空洞里讲玄学派，学生们记笔记的手比我的声音更稳。」',
    cityText:'「昆明的天蓝得几乎不近人情，警报一响，蓝天下便空无一人。」',
    photos:['scene-kunming.jpg','scene-chongqing.jpg'] },
  { id:'f15', city:'武汉', writer:'bertram', year:1938, period:'1938年1月', months:1,
    event:'结束华北之行后南下武汉，向外界发布关于八路军敌后战场的报道材料。',
    excerpt:'「我把华北的村庄写进电稿，希望它们不至于被地图省略。」',
    cityText:'「武汉的江面宽得足以让所有消息放慢脚步，再重新出发。」',
    photos:['scene-shanghai.jpg','scene-chongqing.jpg'] },
  { id:'f16', city:'中国香港', writer:'bertram', year:1938, period:'1938年2月', months:0.6,
    event:'取道中国香港返英，在航程中完成《华北的战争》书稿。',
    excerpt:'「书稿在船舱里写完，海浪替它翻了最后一页。」',
    cityText:'「离岸时回望，山与港都退成一句尚未说完的话。」',
    photos:['scene-shanghai.jpg','scene-beiping.jpg'] },

  { id:'f17', city:'重庆', writer:'payne', year:1939, period:'1939年3月 — 11月', months:9,
    event:'长驻战时陪都，采访政界与学界人士，积累后来为其人物传记与战时中国社会研究所需的材料。',
    excerpt:'「陪都的夜很长，长到足够把一个问题问上三遍。」',
    cityText:'「重庆把整座城市折进雾里，只留下台阶与灯火供人辨认。」',
    photos:['scene-chongqing.jpg','scene-kunming.jpg'] },
  { id:'f18', city:'中国香港', writer:'empson', year:1939, period:'1939年7月', months:0.6,
    event:'自昆明取道中国香港返英，行李中带着未完成的中国诗学笔记。',
    excerpt:'「带走的不是结论，是一叠还没来得及读懂的注释。」',
    cityText:'「港口把远行的人交还给海，也把海交还给记忆。」',
    photos:['scene-shanghai.jpg','scene-kunming.jpg'] },

  { id:'f19', city:'重庆', writer:'payne', year:1940, period:'1940年4月 — 9月', months:6,
    event:'再度回到重庆，持续记录大轰炸时期陪都的出版活动与文化坚守。',
    excerpt:'「印刷厂搬到山洞里，书仍旧按月出来。」',
    cityText:'「雾季一到，城市像被轻轻合上，纸页却在里面继续翻动。」',
    photos:['scene-chongqing.jpg','scene-beiping.jpg'] },
  { id:'f20', city:'重庆', writer:'payne', year:1941, period:'1941年2月 — 8月', months:6,
    event:'往返大后方与陪都，记录战时教育迁移、物资供应与知识分子的日常生活。',
    excerpt:'「迁徙成了常态，书桌却总能在新地方重新支起来。」',
    cityText:'「重庆的坡道把每个行人分成两段：一段喘气，一段说话。」',
    photos:['scene-chongqing.jpg','scene-kunming.jpg'] },
  { id:'f21', city:'重庆', writer:'payne', year:1942, period:'1942年3月 — 10月', months:7,
    event:'继续在陪都采集口述材料，关注战时中国与外部世界之间的信息通道。',
    excerpt:'「一条消息要翻过多少座山，才能变成另一洲的标题。」',
    cityText:'「山城把远方压得很近，近到可以听见纸上的雷声。」',
    photos:['scene-chongqing.jpg','scene-shanghai.jpg'] },

  { id:'f22', city:'昆明', writer:'payne', year:1943, period:'1943年8月 — 1944年7月', months:12,
    event:'受聘西南联大，讲授英国文学，同时记录联大师生在空袭、通货膨胀与迁徙中的学术生活。',
    excerpt:'「他们讨论一首十四行诗时，屋顶正落着灰。」',
    cityText:'「昆明的雨季漫长，联大的窗子却总是亮到最晚。」',
    photos:['scene-kunming.jpg','scene-beiping.jpg'] },
  { id:'f23', city:'昆明', writer:'payne', year:1944, period:'1944年8月 — 12月', months:5,
    event:'继续在联大授课与写作，参与战时文化活动，记录大后方知识界对局势的讨论。',
    excerpt:'「课堂上的争论没有胜负，只有越来越清楚的问题。」',
    cityText:'「蓝花楹开过之后，校园里的脚步声比往常更急。」',
    photos:['scene-kunming.jpg','scene-chongqing.jpg'] },
  { id:'f24', city:'昆明', writer:'payne', year:1945, period:'1945年1月 — 8月', months:8,
    event:'在昆明迎来抗战胜利，整理八年间积累的战时中国观察笔记。',
    excerpt:'「胜利那天没有礼炮，只有一群人把书从箱子里重新搬出来。」',
    cityText:'「八月的昆明忽然很安静，安静得能听见远处有人在念英文诗。」',
    photos:['scene-kunming.jpg','scene-shanghai.jpg'] },
  { id:'f25', city:'重庆', writer:'payne', year:1945, period:'1945年9月', months:0.6,
    event:'战后赴重庆参加文化界集会，见证胜利时刻的山城，为八年观察写下句点。',
    excerpt:'「所有的地图都要重画，而记忆不必。」',
    cityText:'「重庆的灯终于不必再躲进雾里。」',
    photos:['scene-chongqing.jpg','scene-beiping.jpg'] }
];
