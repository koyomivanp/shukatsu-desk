// デモ用：claude.ai の代わりに、架空のデータをこのページの中だけで持つ。
// 書き込みはページを閉じると消え、どこにも送られない。
(function () {
  const now = new Date();
  const day = (d, h) => { const x = new Date(now); x.setDate(x.getDate() + d); if (h != null) x.setHours(h, 0, 0, 0); return x.toISOString(); };
  const T = day(0);
  const D = {
    companies: [
      { id: "c1", name: "あおば食品", summary: "冷凍食品メーカー。商品企画に若手が多い", status: "ES確認待ち", checked: true, area: "東京", deadline: day(2).slice(0, 10), createdAt: T },
      { id: "c2", name: "ミナト精機", summary: "工作機械。海外の売上が大きい", status: "説明会予約済み", checked: true, area: "大阪", createdAt: T },
      { id: "c3", name: "ひかりソフト", summary: "業務アプリの受託開発。研修が長い", status: "選考中", checked: true, area: "リモート可", createdAt: T },
      { id: "c4", name: "つばさ物流", summary: "物流の会社。倉庫の自動化を進めている", checked: false, area: "東京", url: "https://example.com/", createdAt: T },
      { id: "c5", name: "しろくま出版", summary: "児童書とアプリ。編集と企画の両方ができる", checked: false, source: "suggest", why: "材料メモの「人に届くものを作りたい」と近い", area: "東京", createdAt: T },
      { id: "c6", name: "みどり電機", summary: "家電の部品。地元採用に力を入れている", checked: false, area: "大阪", createdAt: T },
      { id: "c7", name: "そら旅行", summary: "旅行代理店", status: "見送り", checked: true, createdAt: T }
    ],
    approvals: [
      { id: "a1", kind: "ES提出", title: "本選考ES（2問）", company: "あおば食品",
        detail: "【】は強めた部分。いらなければ『直す』で消してから○\n\n■学生時代に力を入れたこと（300字）\n学園祭の模擬店で会計を担当し、前の年の売上の記録をもとに仕込みの量を見直しました。【売れ残りが出た時間帯を洗い出し、】2日目の仕込みを減らした結果、売れ残りを前の年の半分ほどにできました。…", createdAt: T },
      { id: "a2", kind: "説明会予約", title: "会社説明会（オンライン）", company: "つばさ物流", detail: "日時：" + day(7, 14).slice(0, 10) + " 14:00〜15:00\n形式：オンライン\n授業・バイトと重なりません", createdAt: T },
      { id: "a3", kind: "メール送信", title: "面接日程のお返事", company: "ひかりソフト", decision: "yes", done: true, doneAt: day(-1), detail: "", createdAt: day(-1) }
    ],
    questions: [
      { id: "q1", company: "あおば食品", question: "模擬店の売れ残りは、前の年と比べてどのくらい減りましたか？", context: "数字があるとESが強くなります。だいたいで大丈夫です", options: ["半分くらい", "3割くらい", "覚えていない"], createdAt: T }
    ],
    notices: [
      { id: "n1", kind: "選考", text: "ひかりソフト：一次面接の案内が届きました", createdAt: day(-1) },
      { id: "n2", kind: "締切", text: "あおば食品：ESの締切が近づいています", createdAt: T }
    ],
    requests: [
      { id: "r1", text: "企業探して", done: true, result: "条件に合う3社を候補に出しました", doneAt: day(-1), createdAt: day(-1) },
      { id: "r2", text: "面接準備して", done: false, createdAt: T }
    ],
    drills: [
      { id: "dr-pr", topic: "自己PR（強み）", savedAt: day(-2), summary: { facts: ["模擬店の会計", "売上の記録を見返した"], draft400: "私の強みは、記録をもとに次の手を決めることです。…", draft200: "記録をもとに次の手を決めるのが強みです。…", missing: [] }, messages: [], createdAt: day(-2) }
    ],
    mocks: [],
    events: [
      { id: "e1", kind: "説明会", title: "会社説明会", company: "ミナト精機", at: day(2, 10), place: "大阪本社", createdAt: T },
      { id: "e2", kind: "面接", title: "一次面接", company: "ひかりソフト", at: day(5, 13), place: "オンライン", createdAt: T }
    ],
    notes: [
      { id: "note1", title: "一次面接", company: "ひかりソフト", body: "## 自己紹介\n> 〇〇大学の△△です。学園祭の模擬店で会計を担当し、記録をもとに仕込みを見直しました。\n## 逆質問\n- 新人研修で、どんなものを作りますか", createdAt: T }
    ]
  };
  const S = {
    "settings/conditions": { genre: "食品、メーカー、IT", area: "東京・大阪", keyword: "作ったものが人に届く", savedAt: day(-3) },
    "settings/materials": { axis: "作ったものが人に届く仕事", strength: "記録を見返して次の手を決める", gk1: "学園祭の模擬店で会計", savedAt: day(-3) }
  };
  const subs = {};
  const snap = (n) => ({ docs: (D[n] || []).slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))).map((d) => ({ id: d.id, data: () => d })), metadata: { fromCache: false } });
  const notify = (n) => (subs[n] || []).forEach((cb) => setTimeout(() => cb(snap(n)), 0));
  function doc(path) {
    const [col, id] = path.split("/");
    const isSetting = col === "settings";
    const find = () => (D[col] || []).find((d) => d.id === id);
    return {
      get: async () => { const v = isSetting ? S[path] : find(); return { exists: !!v, data: () => v || {} }; },
      onSnapshot: (cb) => { const v = S[path]; cb({ exists: !!v, data: () => v || {} }); return () => {}; },
      set: async (data) => {
        if (isSetting) { S[path] = Object.assign({}, data); return; }
        const list = D[col] || (D[col] = []); const i = list.findIndex((d) => d.id === id);
        const v = Object.assign({ id }, data); if (i >= 0) list[i] = v; else list.push(v); notify(col);
      },
      update: async (data) => {
        if (isSetting) { S[path] = Object.assign({}, S[path], data); return; }
        const v = find(); if (v) { Object.assign(v, data); notify(col); }
      }
    };
  }
  const db = {
    doc,
    collection: (n) => ({ orderBy: () => ({ limit: () => ({ onSnapshot: (cb) => { (subs[n] || (subs[n] = [])).push(cb); setTimeout(() => cb(snap(n)), 0); return () => {}; } }) }) })
  };
  window.claude = { use: async (k) => (k === "db" ? db : k === "user" ? { can: async () => true } : null) };
})();
