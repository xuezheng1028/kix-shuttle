(function(){
  var root = document.getElementById("calculator");
  if (!root) return;

  /* ---- 料金設定（ここだけ変えれば計算に反映されます） ---- */
  var CFG = {
    insurancePerDay: [0, 1200, 3500], // なし / 標準 / フル（1日あたり）
    etc: 300,                         // ETCカード貸出（1回）
    seat: 550,                        // チャイルドシート（1台）
    osaka: 2000,                      // 大阪市内 配車・引取（1回）
    kix: 8000,                        // 関西空港 配車・引取（1回）
    weeklyDiscountPct: 20,            // 7日ごとに、その7日分の車両料金を割引
    taxPct: 10,                       // 税込金額のうち消費税として表示する割合
    deposit: 30000                    // 保証金（税金には含めない）
  };

  var D = {
    ja: {
      h2: "料金シミュレーション",
      lead: "受取と返却の日時、車種、保険、オプションを選ぶと、料金の目安が表示されます。",
      pick: "受取日時", ret: "返却日時", car: "車種",
      ins: "保険", ins0: "なし", ins1: "標準保険", ins2: "フル保険",
      opt: "オプション", "o.etc": "ETCカード貸出", "o.seat": "チャイルドシート",
      "o.osaka": "大阪市内 配車・引取", "o.kix": "関西空港 配車・引取",
      "u.day": "日", "u.time": "1回", "u.seat": "台",
      "q.title": "お見積もり（概算）",
      "q.empty": "受取と返却の日時を入力すると、料金が表示されます。",
      "q.err": "返却日時は、受取日時より後にしてください。",
      "q.period": "利用期間", "q.days": function(n){ return n + "日（24時間ごと）"; },
      "q.rent": "車両レンタル料金",
      "q.weekly": function(p, d){ return "週割引（" + p + "%・" + d + "日分）"; },
      "q.ins": function(n){ return "保険（" + n + "）"; },
      "q.times": function(n){ return "× " + n + "日"; },
      "q.pay": "お支払い料金（税込）",
      "q.tax": function(p){ return "うち消費税（" + p + "%）"; },
      "q.deposit": "保証金", "q.depnote": "返却時の車両確認後に返金します",
      "q.total": "現地でのお支払い合計", "q.totalnote": "お支払い料金と保証金の合計",
      "q.note": "表示は概算です。最終金額は、ご予約の際にご案内します。高速料金や駐車料金は、利用した分が別途かかります。",
      "q.send": "この内容で問い合わせる", "q.print": "印刷 / PDFで保存",
      "s.head": "【料金シミュレーション】"
    },
    en: {
      h2: "Fare estimator",
      lead: "Choose your pickup and return times, car, insurance and options to see an estimate.",
      pick: "Pickup", ret: "Return", car: "Car",
      ins: "Insurance", ins0: "None", ins1: "Standard", ins2: "Full coverage",
      opt: "Options", "o.etc": "ETC card rental", "o.seat": "Child seat",
      "o.osaka": "Delivery and pickup in Osaka City", "o.kix": "Delivery and pickup at Kansai Airport",
      "u.day": "day", "u.time": "once", "u.seat": "seat",
      "q.title": "Estimate",
      "q.empty": "Enter your pickup and return times to see the estimate.",
      "q.err": "The return time must be after the pickup time.",
      "q.period": "Rental period", "q.days": function(n){ return n + (n === 1 ? " day" : " days") + " (24-hour units)"; },
      "q.rent": "Car rental",
      "q.weekly": function(p, d){ return "Weekly discount (" + p + "% off " + d + " days)"; },
      "q.ins": function(n){ return "Insurance (" + n + ")"; },
      "q.times": function(n){ return "× " + n + (n === 1 ? " day" : " days"); },
      "q.pay": "Rental total (tax included)",
      "q.tax": function(p){ return "of which consumption tax (" + p + "%)"; },
      "q.deposit": "Deposit", "q.depnote": "Refunded after the car is checked on return",
      "q.total": "Total to pay on site", "q.totalnote": "Rental total plus deposit",
      "q.note": "This is an estimate. We confirm the final amount when you book. Expressway tolls and parking fees are charged for what you use.",
      "q.send": "Ask about this quote", "q.print": "Print / save as PDF",
      "s.head": "[Fare estimate]"
    },
    zh: {
      h2: "费用计算器",
      lead: "选择取车和还车的日期时间、车型、保险和选配服务，即可查看费用估算。",
      pick: "取车日期时间", ret: "还车日期时间", car: "车型",
      ins: "保险方案", ins0: "不购买", ins1: "普通保险", ins2: "全险",
      opt: "选配服务", "o.etc": "ETC 卡借用", "o.seat": "儿童座椅",
      "o.osaka": "大阪市内取送车", "o.kix": "关西机场取送车",
      "u.day": "天", "u.time": "次", "u.seat": "台",
      "q.title": "报价明细（估算）",
      "q.empty": "请填写取车和还车时间，即可显示费用。",
      "q.err": "还车时间必须晚于取车时间。",
      "q.period": "租用时长", "q.days": function(n){ return n + "天（按24小时计）"; },
      "q.rent": "车辆租金",
      "q.weekly": function(p, d){ return "周租折扣（" + p + "%，" + d + "天）"; },
      "q.ins": function(n){ return "保险（" + n + "）"; },
      "q.times": function(n){ return "× " + n + "天"; },
      "q.pay": "应付租金（含税）",
      "q.tax": function(p){ return "其中已含消费税（" + p + "%）"; },
      "q.deposit": "押金", "q.depnote": "还车检查后按约定退还",
      "q.total": "现场收取合计", "q.totalnote": "应付租金与押金之和",
      "q.note": "以上为估算费用，最终金额在预约时为您确认。高速费和停车费按实际使用另计。",
      "q.send": "按此报价咨询", "q.print": "打印 / 保存为PDF",
      "s.head": "【费用估算】"
    }
  };

  function $(id){ return document.getElementById(id); }
  function lang(){
    var l = document.documentElement.lang;
    return l === "zh-CN" ? "zh" : (l === "en" ? "en" : "ja");
  }
  function t(k){ var v = D[lang()][k]; return (v !== undefined) ? v : D.ja[k]; }
  function yen(n){ return "¥" + Math.round(n).toLocaleString("en-US"); }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function fmtDT(v){ return v.replace("T", " ").replace(/-/g, "/"); }

  /* 車種と料金は「車両と料金」の表から読み取ります */
  function readVehicles(){
    var out = [];
    document.querySelectorAll("#vehicles tbody tr").forEach(function(tr){
      var c = tr.children;
      if (c.length < 2) return;
      var price = parseInt(c[1].textContent.replace(/[^0-9]/g, ""), 10);
      if (!isNaN(price)) out.push({ name: c[0].textContent.trim(), price: price });
    });
    return out;
  }

  var VEH = [], last = null;

  function buildCarSelect(){
    var sel = $("c-car"), idx = sel.selectedIndex;
    VEH = readVehicles();
    sel.innerHTML = "";
    VEH.forEach(function(v){
      var o = document.createElement("option");
      o.textContent = v.name + "  " + yen(v.price);
      sel.appendChild(o);
    });
    sel.selectedIndex = (idx >= 0 && idx < VEH.length) ? idx : 0;
  }

  function priceText(key){
    var u = function(k){ return t(k); };
    switch (key) {
      case "ins0": case "ins1": case "ins2":
        return yen(CFG.insurancePerDay[+key.slice(3)]) + " / " + u("u.day");
      case "etc": return yen(CFG.etc) + " / " + u("u.time");
      case "seat": return yen(CFG.seat) + " / " + u("u.seat");
      case "osaka": return yen(CFG.osaka) + " / " + u("u.time");
      case "kix": return yen(CFG.kix) + " / " + u("u.time");
    }
    return "";
  }

  function applyStatic(){
    root.querySelectorAll("[data-c]").forEach(function(el){
      var v = t(el.getAttribute("data-c"));
      if (typeof v === "string") el.innerHTML = v;
    });
    root.querySelectorAll("[data-p]").forEach(function(el){
      el.textContent = priceText(el.getAttribute("data-p"));
    });
  }

  function compute(){
    var p = $("c-pick").value, r = $("c-ret").value;
    if (!p || !r || !VEH.length) return { state: "empty" };
    var a = new Date(p), b = new Date(r);
    if (isNaN(a) || isNaN(b) || b <= a) return { state: "error" };
    var days = Math.max(1, Math.ceil((b - a) / 3600000 / 24 - 1e-9));
    var v = VEH[$("c-car").selectedIndex] || VEH[0];
    var items = [];
    var rent = v.price * days;
    items.push({ label: t("q.rent"), detail: v.name + " · " + yen(v.price) + " " + t("q.times")(days), amount: rent });

    var blocks = Math.floor(days / 7);
    if (blocks > 0 && CFG.weeklyDiscountPct > 0) {
      var dd = blocks * 7;
      var disc = Math.round(v.price * dd * CFG.weeklyDiscountPct / 100);
      items.push({ label: t("q.weekly")(CFG.weeklyDiscountPct, dd), amount: -disc });
    }

    var insEl = document.querySelector('input[name="c-ins"]:checked');
    var ii = insEl ? +insEl.value : 0;
    if (CFG.insurancePerDay[ii] > 0) {
      items.push({ label: t("q.ins")(t("ins" + ii)), detail: yen(CFG.insurancePerDay[ii]) + " " + t("q.times")(days), amount: CFG.insurancePerDay[ii] * days });
    }
    if ($("o-etc").checked) items.push({ label: t("o.etc"), detail: yen(CFG.etc) + " / " + t("u.time"), amount: CFG.etc });
    if ($("o-seat").checked) {
      var n = +$("o-seat-n").value || 1;
      items.push({ label: t("o.seat"), detail: yen(CFG.seat) + " × " + n, amount: CFG.seat * n });
    }
    if ($("o-osaka").checked) items.push({ label: t("o.osaka"), detail: yen(CFG.osaka) + " / " + t("u.time"), amount: CFG.osaka });
    if ($("o-kix").checked) items.push({ label: t("o.kix"), detail: yen(CFG.kix) + " / " + t("u.time"), amount: CFG.kix });

    var pay = items.reduce(function(s, x){ return s + x.amount; }, 0);
    var tax = Math.round(pay * CFG.taxPct / (100 + CFG.taxPct));
    return { state: "ok", pick: p, ret: r, days: days, car: v.name, items: items, pay: pay, tax: tax, deposit: CFG.deposit, total: pay + CFG.deposit };
  }

  function render(){
    var body = $("q-body"), actions = $("q-actions");
    var res = compute();
    last = res;
    if (res.state === "empty") {
      body.innerHTML = '<p class="q-empty">' + esc(t("q.empty")) + "</p>";
      actions.hidden = true; return;
    }
    if (res.state === "error") {
      body.innerHTML = '<p class="q-empty q-error" role="alert">' + esc(t("q.err")) + "</p>";
      actions.hidden = true; return;
    }
    var h = '<dl class="q-period"><div><dt>' + esc(t("pick")) + "</dt><dd>" + esc(fmtDT(res.pick)) + "</dd></div>" +
            "<div><dt>" + esc(t("ret")) + "</dt><dd>" + esc(fmtDT(res.ret)) + "</dd></div>" +
            "<div><dt>" + esc(t("q.period")) + "</dt><dd>" + esc(t("q.days")(res.days)) + "</dd></div></dl>";
    res.items.forEach(function(x){
      h += '<div class="q-row"><span>' + esc(x.label) + (x.detail ? "<small>" + esc(x.detail) + "</small>" : "") + "</span><b>" +
           (x.amount < 0 ? "−" + yen(-x.amount) : yen(x.amount)) + "</b></div>";
    });
    h += '<div class="q-row q-pay"><span>' + esc(t("q.pay")) + "<small>" + esc(t("q.tax")(CFG.taxPct)) + " " + yen(res.tax) + "</small></span><b>" + yen(res.pay) + "</b></div>";
    h += '<div class="q-row"><span>' + esc(t("q.deposit")) + "<small>" + esc(t("q.depnote")) + "</small></span><b>" + yen(res.deposit) + "</b></div>";
    h += '<div class="q-total"><span>' + esc(t("q.total")) + "<small>" + esc(t("q.totalnote")) + "</small></span><b>" + yen(res.total) + "</b></div>";
    body.innerHTML = h;
    actions.hidden = false;
  }

  function toContact(){
    if (!last || last.state !== "ok") return;
    var lines = [t("s.head"),
      t("pick") + ": " + fmtDT(last.pick),
      t("ret") + ": " + fmtDT(last.ret),
      t("car") + ": " + last.car];
    last.items.slice(1).forEach(function(x){
      if (x.amount > 0) lines.push(x.label);
    });
    lines.push(t("q.total") + ": " + yen(last.total));
    var svc = $("f-service"); if (svc) svc.value = "rental";
    var d = $("f-date"); if (d) d.value = last.pick.slice(0, 10);
    var m = $("f-msg"); if (m) m.value = lines.join("\n");
    var c = $("contact"); if (c) c.scrollIntoView({ behavior: "smooth" });
  }

  function syncSeat(){ $("o-seat-n").disabled = !$("o-seat").checked; }

  /* 分は10分単位にそろえます（手入力された場合は最も近い10分に丸めます） */
  function snap(el){
    if (!el.value) return;
    var d = new Date(el.value);
    if (isNaN(d)) return;
    var step = 10 * 60000;
    d = new Date(Math.round(d.getTime() / step) * step);
    function z(n){ return (n < 10 ? "0" : "") + n; }
    el.value = d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + "T" + z(d.getHours()) + ":" + z(d.getMinutes());
  }

  root.addEventListener("input", function(){ syncSeat(); render(); });
  root.addEventListener("change", function(e){
    if (e.target === $("c-pick") || e.target === $("c-ret")) snap(e.target);
    syncSeat(); render();
  });
  $("q-send").addEventListener("click", toContact);
  $("q-print").addEventListener("click", function(){ window.print(); });

  function refresh(){ buildCarSelect(); applyStatic(); syncSeat(); render(); }
  document.addEventListener("langchange", refresh);
  refresh();
})();
