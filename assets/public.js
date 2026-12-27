// Public site behaviour — newly written for the rebuild prototype.
// The list itself is baked into the HTML at generation time; this script
// only handles language switching, search, filtering and sorting.
(function () {
  "use strict";

  var STRINGS = {
    ja: {
      title: "もちふぃった～ プロファイル一覧",
      lede: "もちふぃった～対応プロファイルの一覧です。",
      ledeNote: "Boothを検索し追加しているため不足している場合があります。プロファイル内容の表記がない場合順方向としています。",
      ledeNote2: "価格・販売状況は掲載していません。購入前に配布ページでご確認ください。",
      ledeNote3: "アバター名やショップ名をクリックすると、その条件で絞り込めます。",
      ledeNote4: "検索欄にBOOTHの商品URLを貼ると、アイテムIDで検索できます。",
      ledeNote5: "「アバター同梱」は、アバター本体にプロファイルが含まれているものを指します。",
      ledeNote6: "リンク先の内容や配布状況は変更される場合があります。",
      ledeNote7: "掲載内容に誤りがある場合は、配布ページの表記を優先してください。",
      language: "言語", generated: "生成",
      searchPlaceholder: "プロファイル名・作者・アバター名・BOOTH商品番号で検索",
      direction: "方向", forward: "順方向", reverse: "逆方向",
      pricing: "提供方法", free: "無料", paid: "有料", bundled: "アバター同梱",
      all: "すべて表示", filtering: "フィルタ中",
      sortIdDesc: "ID 新しい順", sortRegDesc: "登録日 新しい順",
      sortRegAsc: "登録日 古い順", sortTitle: "タイトル順",
      count: "プロファイル {shown} / {total} 件・アバター {avatars} / {avatarsTotal} 件",
      empty: "条件に合うプロファイルがありません。",
      notes: "備考", by: "by",
      liteLink: "軽量版（表形式）", indexLink: "カード表示に戻る",
      colId: "ID", colRegistered: "登録順", colProfile: "プロファイル",
      colAuthor: "プロファイル作者", colPricing: "提供方法",
      colForward: "順", colReverse: "逆", colAvatar: "対応アバター",
      colAvatarAuthor: "アバター作者", colNotes: "備考"
    },
    en: {
      title: "MochiFitter Profile List",
      lede: "Profiles for MochiFitter.",
      ledeNote: "Entries are added by searching BOOTH, so some profiles may be missing. Profiles with no direction stated are treated as forward.",
      ledeNote2: "Prices and availability are not listed. Please check the distribution page before purchasing.",
      ledeNote3: "Click an avatar name or shop name to filter by it.",
      ledeNote4: "Paste a BOOTH item URL into the search box to search by item ID.",
      ledeNote5: "“With avatar” means the profile is included with the avatar itself.",
      ledeNote6: "Linked pages and their availability may change.",
      ledeNote7: "If anything here is incorrect, the distribution page takes precedence.",
      language: "Language", generated: "Generated",
      searchPlaceholder: "Search by profile, author, avatar, or BOOTH item number",
      direction: "Direction", forward: "Forward", reverse: "Reverse",
      pricing: "Pricing", free: "Free", paid: "Paid", bundled: "With avatar",
      all: "Show all", filtering: "Filtering",
      sortIdDesc: "Newest ID", sortRegDesc: "Newest registered",
      sortRegAsc: "Oldest registered", sortTitle: "Title",
      count: "Profiles {shown} / {total} · Avatars {avatars} / {avatarsTotal}",
      empty: "No profiles match.",
      notes: "Notes", by: "by",
      liteLink: "Lite (table) view", indexLink: "Back to card view",
      colId: "ID", colRegistered: "Reg. order", colProfile: "Profile",
      colAuthor: "Profile author", colPricing: "Pricing",
      colForward: "Fwd", colReverse: "Rev", colAvatar: "Avatar",
      colAvatarAuthor: "Avatar author", colNotes: "Notes"
    },
    ko: {
      title: "모치피터 프로필 목록",
      lede: "모치피터 대응 프로필 목록입니다.",
      ledeNote: "Booth를 검색해 추가하고 있어 부족한 경우가 있습니다. 프로필 내용 표기가 없는 경우 정방향으로 취급합니다.",
      ledeNote2: "가격·판매 상황은 게재하지 않습니다. 구매 전에 배포 페이지를 확인해 주세요.",
      ledeNote3: "아바타 이름이나 숍 이름을 클릭하면 해당 조건으로 좁혀 볼 수 있습니다.",
      ledeNote4: "검색란에 BOOTH 상품 URL을 붙여 넣으면 아이템 ID로 검색할 수 있습니다.",
      ledeNote5: "「아바타 동봉」은 아바타 본체에 프로필이 포함된 것을 말합니다.",
      ledeNote6: "링크 대상의 내용이나 배포 상황은 변경될 수 있습니다.",
      ledeNote7: "게재 내용에 오류가 있는 경우 배포 페이지의 표기를 우선해 주세요.",
      language: "언어", generated: "생성",
      searchPlaceholder: "프로필명·제작자·아바타명·BOOTH 상품 번호로 검색",
      direction: "방향", forward: "정방향", reverse: "역방향",
      pricing: "제공 방식", free: "무료", paid: "유료", bundled: "아바타 포함",
      all: "전체 표시", filtering: "필터 중",
      sortIdDesc: "ID 최신순", sortRegDesc: "등록일 최신순",
      sortRegAsc: "등록일 오래된순", sortTitle: "제목순",
      count: "프로필 {shown} / {total}건 · 아바타 {avatars} / {avatarsTotal}건",
      empty: "조건에 맞는 프로필이 없습니다.",
      notes: "비고", by: "by",
      liteLink: "경량판(표 형식)", indexLink: "카드 표시로 돌아가기",
      colId: "ID", colRegistered: "등록순", colProfile: "프로필",
      colAuthor: "프로필 제작자", colPricing: "제공 방식",
      colForward: "정", colReverse: "역", colAvatar: "대응 아바타",
      colAvatarAuthor: "아바타 제작자", colNotes: "비고"
    },
    zh: {
      title: "MochiFitter 资料列表",
      lede: "MochiFitter 对应资料列表。",
      ledeNote: "本列表通过搜索 Booth 添加，可能有所遗漏。未标注方向的资料按正向处理。",
      ledeNote2: "本列表不刊载价格与销售状态，购买前请确认配布页面。",
      ledeNote3: "点击头像名或商店名即可按该条件筛选。",
      ledeNote4: "在搜索框粘贴 Booth 商品 URL，可按商品 ID 搜索。",
      ledeNote5: "「包含头像」指资料包含在头像本体中。",
      ledeNote6: "链接内容与配布状态可能变更。",
      ledeNote7: "如刊载内容有误，请以配布页面为准。",
      language: "语言", generated: "生成",
      searchPlaceholder: "按资料名、作者、头像名或 BOOTH 商品编号搜索",
      direction: "方向", forward: "正向", reverse: "反向",
      pricing: "提供方式", free: "免费", paid: "付费", bundled: "包含头像",
      all: "全部显示", filtering: "筛选中",
      sortIdDesc: "ID 最新", sortRegDesc: "登记日最新",
      sortRegAsc: "登记日最旧", sortTitle: "标题顺序",
      count: "资料 {shown} / {total} 条 · 头像 {avatars} / {avatarsTotal} 条",
      empty: "没有符合条件的资料。",
      notes: "备注", by: "by",
      liteLink: "轻量版（表格）", indexLink: "返回卡片视图",
      colId: "ID", colRegistered: "登记顺序", colProfile: "资料",
      colAuthor: "资料作者", colPricing: "提供方式",
      colForward: "正", colReverse: "反", colAvatar: "对应头像",
      colAvatarAuthor: "头像作者", colNotes: "备注"
    }
  };

  var lang = localStorage.getItem("mf-lang") || "ja";
  if (!STRINGS[lang]) lang = "ja";

  function t(key) { return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.ja[key] || key; }

  var items = Array.prototype.slice.call(document.querySelectorAll("[data-item]"));
  var searchInput = document.getElementById("search");
  var countEl = document.getElementById("count");
  var emptyEl = document.getElementById("empty");
  var sortSelect = document.getElementById("sort");
  var container = items.length ? items[0].parentNode : null;
  // Totals count unique profiles / linked avatars (lite rows repeat
  // a profile once per avatar).
  var totalProfiles = {}, totalAvatars = {};
  items.forEach(function (el) {
    totalProfiles[el.dataset.id] = true;
    (el.dataset.avatars || "").split(" ").forEach(function (id) {
      if (id) totalAvatars[id] = true;
    });
  });
  var debounceTimer = null;

  function checkedValues(name) {
    return Array.prototype.slice
      .call(document.querySelectorAll('input[name="' + name + '"]:checked'))
      .map(function (el) { return el.value; });
  }

  var filterAvatar = null;  // {id, label}
  var filterShop = null;    // domain string
  // Scroll position from before the (single) click-filter was set;
  // clearing that sole filter returns there. Adding a second filter
  // discards it.
  var returnScrollY = null;
  var activeFiltersEl = document.getElementById("active-filters");

  function renderActiveFilters() {
    if (!activeFiltersEl) return;
    activeFiltersEl.textContent = "";
    if (!filterAvatar && !filterShop) { activeFiltersEl.hidden = true; return; }
    activeFiltersEl.hidden = false;
    var label = document.createElement("span");
    label.textContent = t("filtering") + ":";
    activeFiltersEl.appendChild(label);
    function badge(text, clear) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "filter-badge";
      b.textContent = text + " \u00d7";
      b.addEventListener("click", function () {
        var sole = (filterAvatar ? 1 : 0) + (filterShop ? 1 : 0) === 1;
        clear(); renderActiveFilters(); apply();
        if (sole && returnScrollY !== null) {
          // Jump instantly to near the target first, then animate only
          // the last stretch: smooth-scrolling the whole page would
          // render/load every card on the way.
          var target = returnScrollY;
          var near = Math.max(0, target - 700);
          if (Math.abs(window.scrollY - near) > 700) {
            window.scrollTo(0, near);
          }
          requestAnimationFrame(function () {
            window.scrollTo({ top: target, behavior: "smooth" });
          });
        }
        returnScrollY = null;
      });
      activeFiltersEl.appendChild(b);
    }
    if (filterAvatar) badge(filterAvatar.label, function () { filterAvatar = null; });
    if (filterShop) badge(filterShop, function () { filterShop = null; });
  }

  function apply() {
    var query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    // Pasting a BOOTH item URL searches by its item ID.
    var urlMatch = query.match(/booth\.pm\/(?:ja\/)?items\/(\d+)/);
    if (urlMatch) query = urlMatch[1];
    var dirs = checkedValues("direction");
    var prices = checkedValues("pricing");
    var shown = 0;
    var shownProfiles = {}, shownAvatars = {};
    items.forEach(function (el) {
      var ok = true;
      if (query && el.dataset.search.indexOf(query) === -1) ok = false;
      if (ok && dirs.length) {
        var dirOk = (dirs.indexOf("forward") !== -1 && el.dataset.forward === "1") ||
                    (dirs.indexOf("reverse") !== -1 && el.dataset.reverse === "1");
        if (!dirOk) ok = false;
      }
      if (ok && prices.length && prices.indexOf(el.dataset.pricing) === -1) ok = false;
      if (ok && filterAvatar &&
          (" " + (el.dataset.avatars || "") + " ")
            .indexOf(" " + filterAvatar.id + " ") === -1) ok = false;
      if (ok && filterShop && el.dataset.shop !== filterShop) ok = false;
      el.hidden = !ok;
      if (ok) {
        shown += 1;
        shownProfiles[el.dataset.id] = true;
        (el.dataset.avatars || "").split(" ").forEach(function (id) {
          if (id) shownAvatars[id] = true;
        });
      }
    });
    if (countEl) {
      countEl.textContent = t("count")
        .replace("{shown}", Object.keys(shownProfiles).length)
        .replace("{total}", Object.keys(totalProfiles).length)
        .replace("{avatars}", Object.keys(shownAvatars).length)
        .replace("{avatarsTotal}", Object.keys(totalAvatars).length);
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
  }

  function sortItems() {
    if (!sortSelect || !container) return;
    var mode = sortSelect.value;
    var sorted = items.slice().sort(function (a, b) {
      if (mode === "reg-desc") return (+b.dataset.registered - +a.dataset.registered) || (+b.dataset.id - +a.dataset.id);
      if (mode === "reg-asc") return (+a.dataset.registered - +b.dataset.registered) || (+a.dataset.id - +b.dataset.id);
      if (mode === "title") return a.dataset.title.localeCompare(b.dataset.title, "ja");
      return +b.dataset.id - +a.dataset.id;
    });
    sorted.forEach(function (el) { container.appendChild(el); });
  }

  function applyLanguage() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    if (searchInput) searchInput.placeholder = t("searchPlaceholder");
    document.querySelectorAll("[data-pricing-label]").forEach(function (el) {
      var kind = el.dataset.pricingLabel;
      el.textContent = (kind === "free" || kind === "paid" || kind === "bundled")
        ? t(kind) : el.dataset.pricingRaw;
    });
    document.querySelectorAll("[data-avatar-name]").forEach(function (el) {
      var localized = el.dataset["name" + lang.charAt(0).toUpperCase() + lang.slice(1)];
      el.textContent = localized || el.dataset.nameJa;
    });
    renderActiveFilters();
    var select = document.getElementById("lang");
    if (select) select.value = lang;
    apply();
  }

  var langSelect = document.getElementById("lang");
  if (langSelect) {
    langSelect.addEventListener("change", function () {
      lang = langSelect.value;
      localStorage.setItem("mf-lang", lang);
      applyLanguage();
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(apply, 200);
    });
  }
  document.querySelectorAll('input[name="direction"], input[name="pricing"]')
    .forEach(function (el) { el.addEventListener("change", apply); });
  var allButton = document.getElementById("show-all");
  if (allButton) {
    allButton.addEventListener("click", function () {
      document.querySelectorAll('input[name="direction"], input[name="pricing"]')
        .forEach(function (el) { el.checked = false; });
      if (searchInput) searchInput.value = "";
      filterAvatar = null; filterShop = null; returnScrollY = null;
      renderActiveFilters();
      apply();
    });
  }
  if (sortSelect) sortSelect.addEventListener("change", sortItems);
  document.addEventListener("click", function (ev) {
    var avatarBtn = ev.target.closest ? ev.target.closest("[data-filter-avatar]") : null;
    var shopBtn = ev.target.closest ? ev.target.closest("[data-filter-shop]") : null;
    if (!avatarBtn && !shopBtn) return;
    // Re-clicking the same avatar/shop is a no-op: keep the saved
    // return position instead of discarding it as a second filter.
    if (avatarBtn && filterAvatar &&
        filterAvatar.id === avatarBtn.dataset.filterAvatar) return;
    if (shopBtn && filterShop === shopBtn.dataset.filterShop) return;
    if (!filterAvatar && !filterShop) {
      returnScrollY = window.scrollY;
    } else {
      returnScrollY = null;  // second filter: no position restore
    }
    if (avatarBtn) {
      filterAvatar = { id: avatarBtn.dataset.filterAvatar, label: avatarBtn.textContent };
    } else if (shopBtn) {
      filterShop = shopBtn.dataset.filterShop;
    }
    renderActiveFilters(); apply();
    // Park at the filter bar (it sticks to the top) instead of the
    // page top: the tall title/notes header scrolls away and only
    // reappears when scrolling back up.
    var header = document.querySelector(".site-header");
    window.scrollTo({ top: header ? header.offsetHeight : 0,
                      behavior: "smooth" });
  });

  // Lite table header sorting.
  var tableState = {};
  document.querySelectorAll("th[data-sort]").forEach(function (th) {
    th.addEventListener("click", function () {
      var key = th.dataset.sort;
      var dir = tableState[key] === "asc" ? "desc" : "asc";
      tableState = {}; tableState[key] = dir;
      var sorted = items.slice().sort(function (a, b) {
        var av = a.dataset[key] || "", bv = b.dataset[key] || "";
        var cmp = (key === "id")
          ? (+av - +bv)
          : av.localeCompare(bv, "ja");
        return dir === "asc" ? cmp : -cmp;
      });
      sorted.forEach(function (el) { container.appendChild(el); });
    });
  });

  applyLanguage();
})();
