(function(){
  /* ---- 連絡先（ここだけ変えれば全ページに反映されます） ---- */
  var CONTACT = { email: "xuezheng1028@gmail.com" };

  /* ---- 空港送迎ページの行き先ボード ---- */
  var ROUTES = [
    { ja:"大阪市内（難波・梅田）",       en:"Osaka City (Namba / Umeda)",   zh:"大阪市内（难波・梅田）", t:"50–60", f:"20,000–24,000" },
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
    rental: {
      ja:{ t:"レンタカー（泉佐野・関西空港周辺）｜淳睦株式会社", d:"泉佐野のレンタカー。関西空港周辺から、関西を自分のペースで。ご予約は電話・LINE・WhatsAppで。" },
      en:{ t:"Car Rental near Kansai Airport (Izumisano) | Junboku", d:"Car rental in Izumisano, near Kansai Airport. Book by phone, LINE or WhatsApp." },
      zh:{ t:"租车（泉佐野・关西机场周边）｜淳睦株式会社", d:"泉佐野租车服务，位于关西机场周边。可通过电话、LINE、WhatsApp 预约。" }
    }
  };

  /* ---- 英語・中国語の文言（日本語は各ページのHTMLから自動取得） ---- */
  var T = {
    en: {
      "nav.transfer":"Airport transfer","nav.rental":"Car rental","nav.company":"Company","nav.contact":"Contact","hd.call":"Call to book",
      "home.h1":"Kansai Airport transfers<br>and car rental.",
      "home.sub":"Based in Izumisano, taking bookings 24 hours a day. Choose what you need below.",
      "door1.h2":"Airport transfer","door1.p":"From Kansai Airport to Osaka, Kobe, Kyoto, Nara and Wakayama. We track your flight, and a delay costs you nothing extra.","door1.cta":"Go to airport transfer",
      "door2.h2":"Car rental","door2.p":"For travelers who would rather drive themselves around Kansai. We confirm the car and price for your dates.","door2.cta":"Go to car rental",
      "hero.f1":"Open 24/7","hero.f2":"Japanese, English and Chinese","hero.f3":"Corporate billing and receipts",
      "hero.h1":"From Kansai Airport,<br>straight to where you're going.",
      "tr.sub":"From the arrivals gate to your hotel or front door. Bookings are open 24 hours a day.",
      "hero.cta1":"Call to book","hero.cta2":"Chat on LINE",
      "board.title":"Departing Kansai Airport","board.dest":"Destination","board.time":"Travel time","board.fare":"Fare, one way",
      "board.note":"Guide for 1–4 passengers. Expressway tolls are charged at cost. Select a destination to add it to your inquiry.",
      "tr.h2":"What the service includes",
      "tr.p":"We meet you at the arrivals gate and take you to your hotel or door. We track your flight, and a delay costs you nothing extra.",
      "tr.l1":"Arrival pickup, with a name board","tr.l2":"Departure drop-off, door to door","tr.l3":"Families and groups, up to 6","tr.l4":"Corporate billing and receipts","tr.l5":"Kansai sightseeing charter, half or full day",
      "fl.h2":"Transfer vehicles","fl.p":"For airport transfers, you can choose between these two cars.",
      "al.name":"Toyota Alphard","al.l1":"Up to 6 passengers","al.l2":"Room for large suitcases","al.l3":"Onboard Wi-Fi and USB charging",
      "ts.name":"Tesla Model Y","ts.l1":"Up to 5 passengers","ts.l2":"Fully electric, with a very quiet cabin","ts.l3":"Spacious trunk",
      "rental.h1":"Explore Kansai<br>at your own pace.",
      "rental.sub":"Car rental in Izumisano, near Kansai Airport. We confirm the car and price for your dates.",
      "rp.title":"What to bring","rp.l1":"A Japanese driver's license, or an International Driving Permit","rp.l2":"Your passport, if you are a foreign national","rp.l3":"Your dates, number of people and preferred car",
      "rp.warn":"A mainland China license cannot be used to drive in Japan.",
      "rd.veh":"Cars and prices","rd.p":"We confirm the car, price and pickup location when you book.",
      "rd.c1":"Class","rd.c2":"Seats","rd.c3":"Price per day","rd.r1":"Compact","rd.r2":"Minivan","rd.r3":"Alphard","rd.ask":"Please ask",
      "rd.how":"How renting works",
      "rd.s1t":"Tell us the date and car","rd.s1p":"By phone, LINE or WhatsApp, send your dates, number of people and preferred car.",
      "rd.s2t":"Check your license and go","rd.s2p":"We check your driving license and passport, then inspect the car together.",
      "rd.s3t":"Return and pay","rd.s3p":"Bring the car back by the agreed time and settle the fee.",
      "rd.lic":"<strong>About driving licenses:</strong> You need a Japanese license, or an International Driving Permit under the 1949 Geneva Convention. A mainland China license cannot be used to drive in Japan.",
      "fq.h2":"Frequently asked questions",
      "fq.q1":"What if my flight is delayed?","fq.a1":"We track your flight. Waiting time caused by a delay costs you nothing extra.",
      "fq.q2":"Are expressway tolls included?","fq.a2":"They are not included in the guide fares. Tolls are charged at cost.",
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
      "pv.h":"Privacy","pv.p":"We use the personal information you give us only to handle your booking and contact you. We do not share it with third parties except where the law requires."
    },
    zh: {
      "nav.transfer":"机场接送","nav.rental":"租车","nav.company":"公司概况","nav.contact":"联系我们","hd.call":"电话预约",
      "home.h1":"关西机场接送<br>与租车。",
      "home.sub":"以泉佐野为据点，24小时受理预约。请选择您需要的服务。",
      "door1.h2":"机场接送","door1.p":"从关西机场前往大阪、神户、京都、奈良、和歌山。我们会追踪航班，延误不会额外收费。","door1.cta":"进入机场接送",
      "door2.h2":"租车","door2.p":"适合想按自己节奏游览关西的旅客。车型与价格会根据您的日期为您确认。","door2.cta":"进入租车",
      "hero.f1":"24小时全年无休","hero.f2":"支持日语、英语、中文","hero.f3":"可开具发票与收据，支持对公结算",
      "hero.h1":"从关西机场，<br>直达您的目的地。",
      "tr.sub":"从到达口接机，直接送到酒店或住所。24小时受理预约。",
      "hero.cta1":"电话预约","hero.cta2":"LINE 咨询",
      "board.title":"关西国际机场出发","board.dest":"目的地","board.time":"所需时间","board.fare":"单程费用",
      "board.note":"以上为1–4人的参考价格，高速费按实际费用另计。点击目的地，会自动填入咨询表单。",
      "tr.h2":"服务内容",
      "tr.p":"我们在到达口迎接您，直接送到酒店或住所。我们会追踪航班，航班延误不会额外收费。",
      "tr.l1":"到达口举牌接机","tr.l2":"出发送机，门到门服务","tr.l3":"家庭与团体，最多6人","tr.l4":"对公结算，可开具收据","tr.l5":"关西观光包车（半天至一天）",
      "fl.h2":"接送车辆","fl.p":"机场接送可在以下两款车型中选择。",
      "al.name":"丰田 埃尔法（Alphard）","al.l1":"最多6人","al.l2":"可放置大号行李箱","al.l3":"车内 Wi-Fi、USB 充电",
      "ts.name":"特斯拉 Model Y","ts.l1":"最多5人","ts.l2":"纯电动车，车内非常安静","ts.l3":"宽敞的后备箱",
      "rental.h1":"自己驾车，<br>随心游览关西。",
      "rental.sub":"位于泉佐野、靠近关西机场的租车服务。车型与价格会根据您的日期为您确认。",
      "rp.title":"租车所需物品","rp.l1":"日本驾照，或国际驾照","rp.l2":"护照（外国游客）","rp.l3":"用车日期、人数和想要的车型",
      "rp.warn":"中国大陆驾照不能在日本驾驶。",
      "rd.veh":"车辆与价格","rd.p":"车型、价格和取车地点，预约时为您说明。",
      "rd.c1":"车型级别","rd.c2":"座位数","rd.c3":"每日价格","rd.r1":"小型车","rd.r2":"商务车","rd.r3":"埃尔法","rd.ask":"请咨询",
      "rd.how":"租车流程",
      "rd.s1t":"告知日期与车型","rd.s1p":"通过电话、LINE 或 WhatsApp，告诉我们用车日期、人数和想要的车型。",
      "rd.s2t":"确认驾照后出发","rd.s2p":"我们会核对驾照与护照，并和您一起检查车辆状况。",
      "rd.s3t":"还车与结算","rd.s3p":"请在约定时间前还车，并结清费用。",
      "rd.lic":"<strong>关于驾照：</strong>需持日本驾照，或符合1949年日内瓦公约的国际驾照。中国大陆驾照不能在日本驾驶。",
      "fq.h2":"常见问题",
      "fq.q1":"航班延误怎么办？","fq.a1":"我们会追踪您的航班。因延误产生的等待时间，不会额外收费。",
      "fq.q2":"价格包含高速费吗？","fq.a2":"参考价格不含高速费，高速费按实际费用收取。",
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
    if (META[page]) {
      document.title = META[page][l].t;
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", META[page][l].d);
    }
    document.querySelectorAll(".lang button").forEach(function(b){
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === l ? "true" : "false");
    });
    renderBoard(!!first);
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
