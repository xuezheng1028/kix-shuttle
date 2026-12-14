(function(){
  /* ---- 連絡先（ここだけ変えれば全ページに反映されます） ---- */
  var CONTACT = { email: "xuezheng1028@gmail.com" };

  /* ---- 空港送迎ページの行き先ボード ---- */
  var ROUTES = [
    { ja:"大阪市内（難波・梅田）",       en:"Osaka City (Namba / Umeda)",   zh:"大阪市内（难波・梅田）", t:"50–60", f:"14,000" },
    { ja:"神戸（三宮・元町）",           en:"Kobe (Sannomiya / Motomachi)", zh:"神户（三宫・元町）",     t:"60–70", f:"24,000–30,000" },
    { ja:"京都（京都駅・祇園）",         en:"Kyoto (Station / Gion)",       zh:"京都（京都站・祇园）",   t:"80–100", f:"24,000–30,000" },
    { ja:"奈良（東大寺・近鉄奈良）",     en:"Nara (Todai-ji / Kintetsu)",   zh:"奈良（东大寺・近铁奈良）", t:"70–90", f:"20,000–25,000" },
    { ja:"和歌山・白浜",                 en:"Wakayama / Shirahama",         zh:"和歌山・白滨",           t:"40–110", f:"30,000–35,000" },
    { ja:"大阪府下（堺・吹田・豊中・高槻）", en:"Greater Osaka (Sakai / Suita / Toyonaka / Takatsuki)", zh:"大阪府内（堺・吹田・丰中・高槻）", t:"30–60", f:"18,000–20,000" }
  ];

  /* ---- ページごとのタイトルと説明 ---- */
  var META = {
    home: {
      ja:{ t:"淳睦株式会社｜関西空港の送迎・レンタカー（泉佐野）", d:"関西国際空港の送迎とレンタカー。泉佐野を拠点に、24時間ご予約を受け付けています。" },
      en:{ t:"Junboku Co., Ltd. | Kansai Airport Transfer & Car Rental (Izumisano)", d:"Airport transfers and car rental for Kansai International Airport, based in Izumisano. Open 24 hours." },
      zh:{ t:"淳睦株式会社｜关西机场接送与租车（泉佐野）", d:"关西国际机场接送与租车服务，以泉佐野为据点，24小时受理预约。" }
    },
    transfer: {
      ja:{ t:"関西空港 送迎・観光チャーター｜淳睦株式会社", d:"関西国際空港から大阪・神戸・京都・奈良・和歌山へ。フライト追跡、遅延でも追加料金なし。24時間受付。" },
      en:{ t:"Kansai Airport Transfer & Sightseeing Charter | Junboku", d:"Transfers from Kansai International Airport to Osaka, Kobe, Kyoto, Nara and Wakayama. Flight tracking, no extra charge for delays. Open 24 hours." },
      zh:{ t:"关西机场接送与观光包车｜淳睦株式会社", d:"关西国际机场至大阪、神户、京都、奈良、和歌山的接送服务。追踪航班，延误不额外收费，24小时受理。" }
    },
    osaka: {
      ja:{ t:"関西空港 → 大阪市内 専用車送迎 ¥14,000｜淳睦株式会社", d:"関西国際空港から大阪市内のホテル・ご自宅まで、1台貸切の送迎。1台14,000円（税込）、高速料金込み。フライト追跡、着陸後90分まで待機無料。" },
      en:{ t:"Kansai Airport → Osaka City Private Transfer ¥14,000 | Junboku", d:"Private car from Kansai International Airport to your hotel or home in Osaka City. ¥14,000 per car, tax included, expressway tolls included. Flight tracking and free waiting for up to 90 minutes after landing." },
      zh:{ t:"关西机场 → 大阪市内 包车接送 ¥14,000｜淳睦株式会社", d:"关西国际机场到大阪市内酒店或住处的整车接送，每车 ¥14,000（含税，含高速费）。跟踪航班，航班落地后90分钟内免费等待。" }
    },
    rental: {
      ja:{ t:"レンタカー（泉佐野・関西空港周辺）｜淳睦株式会社", d:"泉佐野のレンタカー。24時間4,980円から、走行距離は無制限。ご予約は電話・LINE・WhatsAppで。" },
      en:{ t:"Car Rental near Kansai Airport (Izumisano) | Junboku", d:"Car rental in Izumisano, near Kansai Airport. From ¥4,980 per 24 hours, unlimited mileage. Book by phone, LINE or WhatsApp." },
      zh:{ t:"租车（泉佐野・关西机场周边）｜淳睦株式会社", d:"泉佐野租车服务，靠近关西机场。24小时4,980日元起，不限里程。可通过电话、LINE、WhatsApp 预约。" }
    }
  };

  /* ---- 英語・中国語の文言（日本語は各ページのHTMLから自動取得） ---- */
  var T = {
    en: {
      "nav.transfer":"Airport transfer","nav.rental":"Car rental","nav.company":"Company","nav.contact":"Contact","hd.call":"Call to book",
      "home.h1":"Kansai Airport transfers<br>and car rental.",
      "home.sub":"Based in Izumisano, taking bookings 24 hours a day. Choose what you need below.",
      "door1.h2":"Airport transfer","door1.p":"From Kansai Airport to Osaka, Kobe, Kyoto, Nara and Wakayama. We track your flight, and a delay costs you nothing extra.","door1.cta":"Go to airport transfer",
      "door2.h2":"Car rental","door2.p":"For travelers who would rather drive themselves around Kansai. From compact cars to minivans and a Tesla, from ¥4,980 per 24 hours.","door2.cta":"Go to car rental",
      "hero.f1":"Open 24/7","hero.f2":"Japanese, English and Chinese","hero.f3":"Corporate billing and receipts",
      "hero.h1":"From Kansai Airport,<br>straight to where you're going.",
      "tr.sub":"From the arrivals gate to your hotel or front door. Bookings are open 24 hours a day.",
      "hero.cta1":"Call to book","hero.cta2":"Chat on LINE",
      "board.title":"Departing Kansai Airport","board.dest":"Destination","board.time":"Travel time","board.fare":"Fare, one way",
      "board.note":"Guide for 1–4 passengers. Fares include expressway tolls. Select a destination to add it to your inquiry.",
      "tr.h2":"What the service includes",
      "tr.p":"We meet you at the arrivals gate and take you to your hotel or door. We track your flight, and a delay costs you nothing extra.",
      "pd.tag":"Airport transfer · private car","pd.h2":"Kansai Airport → Osaka City","pd.p":"We meet you in the arrivals hall and take you to your hotel or home in Osaka City. The car is yours alone: no other passengers.","pd.unit":"per car, one way, tax included","pd.l1":"Private car (1–4 passengers as a guide)","pd.l2":"Meet in the arrivals hall, luggage loaded for you","pd.l3":"Flight tracking and free waiting for up to 90 minutes after landing","pd.l4":"Expressway tolls included","pd.l5":"Receipts and corporate billing available","pd.sell":"Seller","pd.cta":"Book this transfer","pd.note":"Tell us your date, number of passengers and flight number. We will reply to confirm.","pd.msg":"Product: Kansai Airport → Osaka City private transfer ¥14,000",
      "pp.cx":"Free cancellation up to 48 hours before departure. For later cancellations, please contact us first.","pp.stat":"{n} airport transfers completed in {m} {y}","pp.more":"View details","pp.sold":"{n} completed trips","pp.rec":"Completed bookings (anonymous)","pp.rc1":"Date","pp.rc2":"Route","pp.rc3":"Amount","pp.crumb":"Airport transfer","pp.new":"New","pp.title":"Kansai Airport → Osaka City: private car transfer (hotel or home)","pp.t1":"Private car","pp.t2":"Arrivals hall pickup","pp.t3":"Flight tracking","pp.t4":"Receipts available","pp.tab1":"Details","pp.tab2":"Reviews","pp.tab3":"Seller","pp.h1":"What you get","pp.in":"Included","pp.out":"Not included","pp.in1":"One private car for your group","pp.in2":"Meeting in the arrivals hall","pp.in3":"Luggage loading","pp.in4":"Flight tracking and free waiting for up to 90 minutes after landing","pp.in5":"Expressway tolls included","pp.out1":"Expressway tolls (charged at cost)","pp.out2":"Anything not listed on this page: please ask first","pp.h2":"At a glance","pp.k1":"Route","pp.v1":"Kansai International Airport → Osaka City (Namba / Umeda area)","pp.k2":"Travel time","pp.v2":"About 50–60 minutes","pp.k3":"Vehicle","pp.v3":"Toyota Alphard (up to 6) or Tesla Model Y (up to 5)","pp.k4":"Price","pp.v4":"¥14,000 per car, one way, tax included","pp.h3":"How it works","pp.s1":"Send your date, passengers and flight number","pp.s1p":"By phone, LINE, WhatsApp or the form below.","pp.s2":"We confirm","pp.s2p":"We reply to confirm your booking and the meeting point.","pp.s3":"We meet you at the airport","pp.s3p":"Your driver meets you in the arrivals hall and loads your luggage.","pp.s4":"Arrive at your hotel or home","pp.s4p":"Expressway tolls are included in the ¥14,000.","pp.h4":"Customer reviews","pp.empty":"No reviews yet. Reviews from customers who have completed a trip will appear here.","pp.h5":"Seller information","pp.call":"Call","pp.book":"Book now",
      "tr.l1":"Arrival pickup, with a name board","tr.l2":"Departure drop-off, door to door","tr.l3":"Families and groups, up to 6","tr.l4":"Corporate billing and receipts","tr.l5":"Kansai sightseeing charter, half or full day",
      "fl.h2":"Transfer vehicles","fl.p":"For airport transfers, you can choose between these two cars.",
      "al.name":"Toyota Alphard","al.l1":"Up to 6 passengers","al.l2":"Room for large suitcases","al.l3":"Onboard Wi-Fi and USB charging",
      "ts.name":"Tesla Model Y","ts.l1":"Up to 5 passengers","ts.l2":"Fully electric, with a very quiet cabin","ts.l3":"Spacious trunk",
      "rental.h1":"Explore Kansai<br>at your own pace.",
      "rental.sub":"Car rental in Izumisano, near Kansai Airport. From compact cars to minivans and a Tesla, from ¥4,980 per 24 hours.","rental.f3":"Unlimited mileage",
      "rp.title":"What to bring","rp.l1":"A Japanese driver's license, or an International Driving Permit","rp.l2":"Your passport, if you are a foreign national","rp.l3":"Your dates, number of people and preferred car",
      "rp.warn":"A mainland China license cannot be used to drive in Japan.",
      "rd.veh":"Cars and prices","rd.calc":"Estimate your fare","rd.p":"Prices are per 24 hours. We tell you the pickup location when you book.",
      "rd.c1":"Car","rd.c3":"Price per 24 hours","rd.v1":"Toyota Aqua / Nissan Note (5 seats)","rd.v2":"Nissan Serena (8 seats)","rd.v3":"Toyota Alphard, 3rd generation (8 seats)","rd.v4":"Toyota Alphard / Vellfire, 3rd generation (airline-style seats)","rd.v5":"Tesla Model Y (2026 model)","rd.v6":"Toyota HiAce (10 seats)","pk.1":"Unlimited mileage","pk.2":"One-way rental, returning the car at a different location, is available","pk.3":"We tell you every extra charge in advance",
      "rd.how":"How renting works",
      "rd.s1t":"Tell us the date and car","rd.s1p":"By phone, LINE or WhatsApp, send your dates, number of people and preferred car.",
      "rd.s2t":"Check your license and go","rd.s2p":"We check your driving license and passport, then inspect the car together.",
      "rd.s3t":"Return and pay","rd.s3p":"Bring the car back by the agreed time and settle the fee.",
      "rd.lic":"<strong>About driving licenses:</strong> You need a Japanese license, or an International Driving Permit under the 1949 Geneva Convention. A mainland China license cannot be used to drive in Japan.",
      "fq.h2":"Frequently asked questions",
      "fq.q1":"What if my flight is delayed?","fq.a1":"We track your flight. Waiting time caused by a delay costs you nothing extra.",
      "fq.q2":"Are expressway tolls included?","fq.a2":"Yes. Expressway tolls are included in the fares shown. There is no extra toll charge.",
      "fq.q3":"How do I book?","fq.a3":"By phone, LINE, WhatsApp or email, 24 hours a day. Please tell us the date, number of people and destination (or flight number).",
      "fq.q4":"Can I get a receipt or corporate billing?","fq.a4":"Yes. We offer corporate billing, monthly settlement and receipts.",
      "fq.q5":"What do I need to rent a car?","fq.a5":"A Japanese license or an International Driving Permit, plus your passport if you are a foreign national. A mainland China license cannot be used to drive in Japan.",
      "fq.q6":"How do I book a rental?","fq.a6":"By phone, LINE, WhatsApp or email, 24 hours a day. Please tell us your dates, number of people and preferred car.",
      "fq.q7":"Can I rent a car if I'm not Japanese?","fq.a7":"If you have a Japanese license or an International Driving Permit, and your passport, please get in touch and we will help.",
      "co.h2":"Company","co.l1":"Company","co.l2":"Address","co.v2":"4-1-25 Nakamachi, Izumisano, Osaka, Japan","co.l3":"Representative","co.l4":"Corporate number","co.l5":"Business","co.v5":"Airport transfer, car rental, sightseeing charter","co.l6":"Licenses","co.l7":"Hours","co.v7":"Open 24 hours, every day",
      "ct.h2":"Book or ask a question","ct.p":"Tell us the date, number of people and destination (or the car you want). We take inquiries 24 hours a day.",
      "ct.mail":"Email","ct.addr":"Address","ct.map":"Open map",
      "f.service":"Service","f.o1":"Airport transfer","f.o2":"Car rental","f.o3":"Sightseeing charter","f.o4":"Other",
      "f.date":"Preferred date","f.name":"Your name","f.msg":"Details (destination, passengers, flight number)","f.send":"Send by email",
      "f.note":"Pressing the button opens your email app. If it's urgent, please call or use LINE.",
      "f.route":"Destination",
      "map.title":"Where Kansai Airport is, and where we go (schematic, not to scale)","map.sea":"Osaka Bay","map.osaka":"Osaka","map.kobe":"Kobe","map.kyoto":"Kyoto","map.nara":"Nara","map.waka":"Wakayama","map.kix":"Kansai Airport",
      "ab.h2":"About Junboku","ab.p1":"Junboku Co., Ltd. is based in Izumisano, the city where Kansai International Airport stands. We run airport transfers and car rental from right next to the airport.","ab.p2":"You can have a driver take you to your destination, or take a car of your own for the trip. Either way, you can start right after you land.","ab.p3":"We can help in Japanese, English and Chinese.",
      "alt.al":"Photo of the Toyota Alphard","alt.ts":"Photo of the Tesla Model Y","alt.rt":"Photo of a rental car",
      "us.h2":"When people use our transfer","us.t1":"Your first trip to Japan","us.p1":"Go from the arrivals hall to your hotel without changing trains, even with large suitcases.","us.t2":"Families and groups","us.p2":"The Alphard seats up to 6, with room for the luggage too.","us.t3":"Early or late flights","us.p3":"We take bookings 24 hours a day, so early departures and late arrivals are fine.","us.t4":"Business and corporate guests","us.p4":"We offer corporate billing, monthly settlement and receipts.",
      "tp.h2":"How it works","tp.s1t":"Book","tp.s1p":"By phone, LINE or WhatsApp, tell us the date, number of people and destination (or flight number).","tp.s2t":"Meet at the airport","tp.s2p":"We tell you where to meet and how to reach us when you book.","tp.s3t":"Go to your destination","tp.s3p":"We take you and your luggage to your hotel or home.",
      "rin.h2":"Set out from right next to the airport","rin.p1":"With a car, you can reach places that are hard to get to by train or bus, on your own schedule. Use us as your base in Izumisano for drives around Kansai.","rin.p2":"Prices for each car are in the table below. Tell us your dates and group size.",
      "dr.h2":"Tips for renting a car in Japan","dr.t1":"Drive on the left","dr.p1":"Japan drives on the left. If you are unsure, please talk to us before you set out.","dr.t2":"Tolls and parking","dr.p2":"Expressway tolls and parking fees are charged for what you use. Ask us when you book about ETC.","dr.t3":"Where to go","dr.p3":"We are happy to talk through destinations, such as day trips to Kyoto and Nara, or a drive to Wakayama and Shirahama.","dr.t4":"Returning the car","dr.p4":"We explain the return time and fuel conditions when you book.",
      "pv.h":"Privacy","pv.p":"We use the personal information you give us only to handle your booking and contact you. We do not share it with third parties except where the law requires."
    },
    zh: {
      "nav.transfer":"机场接送","nav.rental":"租车","nav.company":"公司概况","nav.contact":"联系我们","hd.call":"电话预约",
      "home.h1":"关西机场接送<br>与租车。",
      "home.sub":"以泉佐野为据点，24小时受理预约。请选择您需要的服务。",
      "door1.h2":"机场接送","door1.p":"从关西机场前往大阪、神户、京都、奈良、和歌山。我们会追踪航班，延误不会额外收费。","door1.cta":"进入机场接送",
      "door2.h2":"租车","door2.p":"适合想按自己节奏游览关西的旅客。从小型车、商务车到特斯拉，24小时4,980日元起。","door2.cta":"进入租车",
      "hero.f1":"24小时全年无休","hero.f2":"支持日语、英语、中文","hero.f3":"可开具发票与收据，支持对公结算",
      "hero.h1":"从关西机场，<br>直达您的目的地。",
      "tr.sub":"从到达口接机，直接送到酒店或住所。24小时受理预约。",
      "hero.cta1":"电话预约","hero.cta2":"LINE 咨询",
      "board.title":"关西国际机场出发","board.dest":"目的地","board.time":"所需时间","board.fare":"单程费用",
      "board.note":"以上为1–4人的参考价格，已含高速费。点击目的地，会自动填入咨询表单。",
      "tr.h2":"服务内容",
      "tr.p":"我们在到达口迎接您，直接送到酒店或住所。我们会追踪航班，航班延误不会额外收费。",
      "pd.tag":"机场接送 · 包车","pd.h2":"关西机场 → 大阪市内","pd.p":"在到达大厅接您，送到大阪市内的酒店或住处。整车只为您一家服务，不与其他乘客拼车。","pd.unit":"每车 · 单程 · 含税","pd.l1":"整车包车（参考 1–4 位乘客）","pd.l2":"到达大厅接机，帮您装行李","pd.l3":"跟踪航班，航班落地后90分钟内免费等待","pd.l4":"含高速公路费","pd.l5":"可开具收据，支持对公结算","pd.sell":"销售方","pd.cta":"预约这个行程","pd.note":"请告知日期、人数和航班号，我们会回复确认。","pd.msg":"商品：关西机场 → 大阪市内 包车接送 ¥14,000",
      "pp.cx":"出发前48小时可免费取消。48小时内取消，请提前与我们联系。","pp.stat":"{y}年{m}月 完成机场接送 {n} 单","pp.more":"查看商品详情","pp.sold":"已成交 {n} 单","pp.rec":"成交记录（匿名）","pp.rc1":"日期","pp.rc2":"线路","pp.rc3":"金额","pp.crumb":"机场接送","pp.new":"新上架","pp.title":"关西机场 → 大阪市内 包车接送（送到酒店或住处）","pp.t1":"整车包车","pp.t2":"到达大厅接机","pp.t3":"跟踪航班","pp.t4":"可开收据","pp.tab1":"商品详情","pp.tab2":"用户评价","pp.tab3":"商家信息","pp.h1":"服务内容","pp.in":"包含","pp.out":"不含","pp.in1":"整车只为您的团队服务","pp.in2":"到达大厅接机","pp.in3":"协助装行李","pp.in4":"跟踪航班，航班落地后90分钟内免费等待","pp.in5":"含高速公路费","pp.out1":"高速公路费（按实际费用收取）","pp.out2":"本页未列出的项目：请先咨询","pp.h2":"一目了然","pp.k1":"线路","pp.v1":"关西国际机场 → 大阪市内（难波・梅田一带）","pp.k2":"行驶时间","pp.v2":"约 50–60 分钟","pp.k3":"车型","pp.v3":"丰田 Alphard（最多 6 人）或 特斯拉 Model Y（最多 5 人）","pp.k4":"价格","pp.v4":"每车 ¥14,000，单程，含税","pp.h3":"预订流程","pp.s1":"告知日期、人数和航班号","pp.s1p":"电话、LINE、WhatsApp 或下方表单均可。","pp.s2":"我们确认","pp.s2p":"回复确认预订和集合地点。","pp.s3":"机场接机","pp.s3p":"司机在到达大厅接您，并协助装行李。","pp.s4":"送达酒店或住处","pp.s4p":"高速公路费已包含在 ¥14,000 内。","pp.h4":"用户评价","pp.empty":"暂无评价。完成行程的客人的评价会显示在这里。","pp.h5":"商家信息","pp.call":"电话","pp.book":"立即预约",
      "tr.l1":"到达口举牌接机","tr.l2":"出发送机，门到门服务","tr.l3":"家庭与团体，最多6人","tr.l4":"对公结算，可开具收据","tr.l5":"关西观光包车（半天至一天）",
      "fl.h2":"接送车辆","fl.p":"机场接送可在以下两款车型中选择。",
      "al.name":"丰田 埃尔法（Alphard）","al.l1":"最多6人","al.l2":"可放置大号行李箱","al.l3":"车内 Wi-Fi、USB 充电",
      "ts.name":"特斯拉 Model Y","ts.l1":"最多5人","ts.l2":"纯电动车，车内非常安静","ts.l3":"宽敞的后备箱",
      "rental.h1":"自己驾车，<br>随心游览关西。",
      "rental.sub":"位于泉佐野、靠近关西机场的租车服务。从小型车、商务车到特斯拉，24小时4,980日元起。","rental.f3":"不限里程",
      "rp.title":"租车所需物品","rp.l1":"日本驾照，或国际驾照","rp.l2":"护照（外国游客）","rp.l3":"用车日期、人数和想要的车型",
      "rp.warn":"中国大陆驾照不能在日本驾驶。",
      "rd.veh":"车辆与价格","rd.calc":"计算费用","rd.p":"价格为每24小时的费用。取车地点会在预约时告知。",
      "rd.c1":"车型","rd.c3":"每24小时价格","rd.v1":"丰田 AQUA / 日产 NOTE（5座）","rd.v2":"日产 Serena（8座）","rd.v3":"丰田三代埃尔法（8座）","rd.v4":"丰田三代埃尔法 / 威尔法（航空座椅）","rd.v5":"特斯拉 Model Y（2026款）","rd.v6":"丰田海狮（10座）","pk.1":"不限里程","pk.2":"支持异地取还车（在其他地点还车）","pk.3":"所有额外费用，都会提前告知",
      "rd.how":"租车流程",
      "rd.s1t":"告知日期与车型","rd.s1p":"通过电话、LINE 或 WhatsApp，告诉我们用车日期、人数和想要的车型。",
      "rd.s2t":"确认驾照后出发","rd.s2p":"我们会核对驾照与护照，并和您一起检查车辆状况。",
      "rd.s3t":"还车与结算","rd.s3p":"请在约定时间前还车，并结清费用。",
      "rd.lic":"<strong>关于驾照：</strong>需持日本驾照，或符合1949年日内瓦公约的国际驾照。中国大陆驾照不能在日本驾驶。",
      "fq.h2":"常见问题",
      "fq.q1":"航班延误怎么办？","fq.a1":"我们会追踪您的航班。因延误产生的等待时间，不会额外收费。",
      "fq.q2":"价格包含高速费吗？","fq.a2":"包含。以上价格已含高速费，不会另收高速费。",
      "fq.q3":"如何预约？","fq.a3":"可通过电话、LINE、WhatsApp 或邮件预约，24小时受理。请告知日期、人数和目的地（或航班号）。",
      "fq.q4":"可以开收据或对公结算吗？","fq.a4":"可以。我们支持对公结算、月结，并可开具收据。",
      "fq.q5":"租车需要什么？","fq.a5":"需要日本驾照或国际驾照；外国人还需出示护照。中国大陆驾照不能在日本驾驶。",
      "fq.q6":"如何预约租车？","fq.a6":"可通过电话、LINE、WhatsApp 或邮件预约，24小时受理。请告知用车日期、人数和想要的车型。",
      "fq.q7":"外国人可以租车吗？","fq.a7":"如果您持有日本驾照或国际驾照，并带有护照，请先与我们联系，我们会为您说明。",
      "co.h2":"公司概况","co.l1":"公司名称","co.l2":"所在地","co.v2":"日本大阪府泉佐野市中町4-1-25","co.l3":"代表人","co.l4":"法人番号","co.l5":"业务内容","co.v5":"机场接送、租车、观光包车","co.l6":"许可","co.l7":"营业时间","co.v7":"24小时全年无休",
      "ct.h2":"预约与咨询","ct.p":"请告知日期、人数和目的地（或想要的车型）。我们24小时受理咨询。",
      "ct.mail":"邮箱","ct.addr":"所在地","ct.map":"打开地图",
      "f.service":"所需服务","f.o1":"机场接送","f.o2":"租车","f.o3":"观光包车","f.o4":"其他",
      "f.date":"希望日期","f.name":"姓名","f.msg":"需求（目的地、人数、航班号等）","f.send":"通过邮件发送",
      "f.note":"点击按钮后，将打开您的邮件应用。如有急事，请直接打电话或使用 LINE。",
      "f.route":"目的地",
      "map.title":"关西机场与主要目的地的位置示意图（非精确地图）","map.sea":"大阪湾","map.osaka":"大阪","map.kobe":"神户","map.kyoto":"京都","map.nara":"奈良","map.waka":"和歌山","map.kix":"关西机场",
      "ab.h2":"关于淳睦株式会社","ab.p1":"淳睦株式会社位于关西国际机场所在的泉佐野市，在机场附近提供机场接送和租车服务。","ab.p2":"您可以请司机直接送到目的地，也可以租一辆车自己出行。下飞机当天就能出发前往关西各地。","ab.p3":"可以用日语、英语、中文与我们沟通。",
      "alt.al":"丰田埃尔法车辆照片","alt.ts":"特斯拉 Model Y 车辆照片","alt.rt":"租车照片",
      "us.h2":"这些情况适合使用接送服务","us.t1":"第一次来日本","us.p1":"从到达大厅直接前往酒店，不用换乘，大行李箱也不用担心。","us.t2":"家庭与团体","us.p2":"埃尔法最多可乘6人，行李也能一起装下。","us.t3":"清晨或深夜的航班","us.p3":"我们24小时受理预约，清晨出发和深夜到达都可以咨询。","us.t4":"出差与企业客户","us.p4":"支持对公结算、月结，并可开具收据。",
      "tp.h2":"使用流程","tp.s1t":"预约","tp.s1p":"通过电话、LINE 或 WhatsApp，告诉我们日期、人数和目的地（或航班号）。","tp.s2t":"在机场会合","tp.s2p":"预约时，我们会告知会合地点和联系方式。","tp.s3t":"前往目的地","tp.s3p":"连同行李一起，送您到酒店或住所。",
      "rin.h2":"从机场旁边，自由出发","rin.p1":"有了车，坐电车和巴士不方便到达的地方，也能按自己的计划前往。可以以泉佐野为据点，驾车游览关西各地。","rin.p2":"各车型价格见下表。请告诉我们您的日期和人数。",
      "dr.h2":"在日本租车的注意事项","dr.t1":"靠左行驶","dr.p1":"日本是靠左行驶。如果对驾驶不放心，出发前请先和我们商量。","dr.t2":"高速费与停车费","dr.p2":"高速公路和停车场的费用按实际使用另计。ETC 的情况，请在预约时咨询。","dr.t3":"目的地建议","dr.p3":"京都、奈良一日游，或前往和歌山、白滨方向的自驾，都可以和我们商量。","dr.t4":"还车","dr.p4":"还车时间和燃油条件，预约时会为您说明。",
      "pv.h":"隐私说明","pv.p":"您提供的个人信息仅用于处理预约和与您联系。除法律要求外，不会提供给第三方。"
    }
  };

  /* ---- 初期化 ---- */
  var page = document.body.getAttribute("data-page") || "home";
  var JA = {};
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var k = el.getAttribute("data-i18n");
    if (!(k in JA)) JA[k] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(function(el){
    var k = el.getAttribute("data-i18n-alt");
    if (!(k in JA)) JA[k] = el.getAttribute("alt");
  });
  JA["f.route"] = "行き先";
  T.ja = JA;

  var cur = "ja";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fmtTime(t){
    if (cur === "ja") return "約" + t + "分";
    if (cur === "zh") return "约" + t + "分钟";
    return t + " min";
  }

  function renderBoard(replay){
    var box = document.getElementById("board-rows");
    if (!box) return;
    box.innerHTML = "";
    ROUTES.forEach(function(r){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "row";
      if (!replay) b.style.animation = "none";
      b.innerHTML = '<span class="dest"></span><span class="time"></span><span class="fare"></span>';
      b.children[0].textContent = r[cur];
      b.children[1].textContent = fmtTime(r.t);
      b.children[2].textContent = "¥" + r.f;
      b.addEventListener("click", function(){ pickRoute(r); });
      box.appendChild(b);
    });
  }

  document.addEventListener("click", function(e){
    var t = e.target.closest ? e.target.closest("[data-pd]") : null;
    if (!t) return;
    var msg = document.getElementById("f-msg"), line = (T[cur] && T[cur]["pd.msg"]) || "商品: 関西空港 → 大阪市内 専用車送迎 ¥14,000";
    if (msg && msg.value.indexOf(line) === -1) msg.value = line + (msg.value ? "\n" + msg.value : "");
    var sv = document.getElementById("f-service"); if (sv) sv.value = "transfer";
  });

  /* ---- 販売実績：assets/sales.json の実際の記録だけを表示する ---- */
  var SALES = null, SUMMARY = null;
  var MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function renderStat(){
    var el = document.getElementById("stat");
    if (!el || !SUMMARY || !SUMMARY.length) return;
    var x = SUMMARY[0], ym = String(x.period).split("-"), y = ym[0], mi = parseInt(ym[1], 10);
    var tpl = (T[cur] && T[cur]["pp.stat"]) || "{y}年{m}月 空港送迎 完了 {n}件";
    el.textContent = tpl.replace("{n}", x.count).replace("{y}", y).replace("{m}", cur === "en" ? MON[mi - 1] : mi);
    el.hidden = false;
  }
  function renderSales(){
    renderStat();
    if (page !== "osaka" || !SALES) return;
    var list = SALES.filter(function(o){ return o.product === "osaka-transfer" && o.status === "completed"; });
    var el = document.getElementById("sold"), box = document.getElementById("records");
    if (!list.length) { if (el) el.hidden = true; if (box) box.hidden = true; return; }
    var L = (T[cur] || {}), fmt = function(k){ return L[k] || ({ "pp.sold":"販売実績 {n}件", "pp.rec":"成約記録（匿名）", "pp.rc1":"日付", "pp.rc2":"区間", "pp.rc3":"金額" })[k]; };
    if (el) { el.textContent = fmt("pp.sold").replace("{n}", list.length); el.hidden = false; }
    if (box) {
      var rows = list.slice().sort(function(a,b){ return a.date < b.date ? 1 : -1; }).slice(0, 10);
      box.innerHTML = "<h3>" + fmt("pp.rec") + "</h3><table class='profile'><thead><tr><th>" + fmt("pp.rc1") + "</th><th>" + fmt("pp.rc2")  + "</th></tr></thead><tbody>" +
        rows.map(function(o){ return "<tr><td>" + String(o.date).replace(/[<>&]/g,"") + "</td><td>関西空港 → 大阪市内</td></tr>"; }).join("") + "</tbody></table>";
      box.hidden = false;
    }
  }
  if (window.fetch && (page === "osaka" || document.getElementById("stat"))) {
    fetch("assets/sales.json", { cache: "no-cache" }).then(function(r){ return r.ok ? r.json() : null; }).then(function(j){
      if (!j) return;
      if (Array.isArray(j.orders)) SALES = j.orders;
      if (Array.isArray(j.summary)) SUMMARY = j.summary;
      renderSales();
    }).catch(function(){});
    document.addEventListener("langchange", renderSales);
  }

  function pickRoute(r){
    var msg = document.getElementById("f-msg");
    var line = T[cur]["f.route"] + ": " + r[cur];
    msg.value = line + (msg.value && msg.value.indexOf(line) === -1 ? "\n" + msg.value : "");
    document.getElementById("f-service").value = "transfer";
    document.getElementById("contact").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    setTimeout(function(){ document.getElementById("f-date").focus({ preventScroll: true }); }, reduce ? 0 : 500);
  }

  function setLang(l, first){
    cur = l;
    document.documentElement.lang = (l === "zh") ? "zh-CN" : l;
    var dict = T[l], base = T.ja;
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var k = el.getAttribute("data-i18n");
      el.innerHTML = (dict[k] !== undefined) ? dict[k] : base[k];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function(el){
      var k = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", (dict[k] !== undefined) ? dict[k] : base[k]);
    });
    if (META[page]) {
      document.title = META[page][l].t;
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", META[page][l].d);
    }
    document.querySelectorAll(".lang button").forEach(function(b){
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === l ? "true" : "false");
    });
    renderBoard(!!first);
    document.dispatchEvent(new CustomEvent("langchange", { detail: l }));
    if (!first) { try { localStorage.setItem("lang", l); } catch(e){} }
  }

  document.querySelectorAll(".lang button").forEach(function(b){
    b.addEventListener("click", function(){ setLang(b.getAttribute("data-lang"), false); });
  });

  /* ---- 問い合わせフォーム（メールアプリを開く方式） ---- */
  var mailLink = document.getElementById("mail-link");
  if (mailLink) {
    mailLink.textContent = CONTACT.email;
    mailLink.href = "mailto:" + CONTACT.email;
  }

  var form = document.getElementById("inq");
  if (form) {
    var def = form.getAttribute("data-default-service");
    if (def) document.getElementById("f-service").value = def;
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var sel = document.getElementById("f-service");
      var label = sel.options[sel.selectedIndex].textContent;
      var name = document.getElementById("f-name").value.trim();
      var date = document.getElementById("f-date").value;
      var msg  = document.getElementById("f-msg").value.trim();
      var subject = "[" + label + "] " + (name || "");
      var body = label + "\n" + (date ? date + "\n" : "") + (name ? name + "\n" : "") + "\n" + msg;
      window.location.href = "mailto:" + CONTACT.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- 初期言語（前に選んだ言語を全ページで引き継ぎ） ---- */
  var start = "ja";
  try {
    var saved = localStorage.getItem("lang");
    if (saved && T[saved]) start = saved;
    else {
      var nl = (navigator.language || "ja").toLowerCase();
      if (nl.indexOf("zh") === 0) start = "zh";
      else if (nl.indexOf("ja") !== 0) start = "en";
    }
  } catch(e){
    var nl2 = (navigator.language || "ja").toLowerCase();
    start = nl2.indexOf("zh") === 0 ? "zh" : (nl2.indexOf("ja") === 0 ? "ja" : "en");
  }
  setLang(start, true);
})();
