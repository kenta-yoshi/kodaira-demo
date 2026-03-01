// ============================================================
// 小平商工会 コミュニティ基盤 - アプリケーションロジック
// ============================================================

(function () {
  'use strict';

  // --- State ---
  let currentScreen = 'login';
  let screenHistory = [];
  let memberFilterIndustry = '全て';
  let memberFilterDistrict = '全て';
  let memberSearchQuery = '';

  // ログイン中のダミーユーザー（会員ID=1: 山田太郎）
  const currentUser = DATA.members[0];

  // --- DOM ---
  const app = document.getElementById('app');
  const bottomNav = document.getElementById('bottom-nav');
  const topNav = document.getElementById('top-nav');

  // ============================================================
  // SVG Icons
  // ============================================================
  const ICONS = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V21a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
    members: '<svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="3.5"/><path d="M2 21v-2a5 5 0 015-5h4a5 5 0 015 5v2"/><circle cx="18.5" cy="8.5" r="2.5"/><path d="M22 21v-1.5a3.5 3.5 0 00-3-3.46"/></svg>',
    board: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h10M7 12h10M7 17h6"/></svg>',
    events: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/></svg>',
    mypage: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a7 7 0 0114 0v2"/></svg>',
    back: '←',
    arrow: '›',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>',
    phone: '📞',
    email: '✉️',
    location: '📍',
    industry: '🏢',
    calendar: '📅',
    info: 'ℹ️',
    building: '<svg viewBox="0 0 24 24"><path d="M3 21V5a2 2 0 012-2h6v18"/><path d="M13 21V9h6a2 2 0 012 2v10"/><path d="M7 7h2M7 11h2M7 15h2M17 13h2M17 17h2"/></svg>'
  };

  // ============================================================
  // Navigation
  // ============================================================
  function navigate(screen, params) {
    if (currentScreen !== 'login') {
      screenHistory.push({ screen: currentScreen, params: window._lastParams });
    }
    window._lastParams = params;
    currentScreen = screen;
    render(screen, params);
    window.scrollTo(0, 0);
  }

  function goBack() {
    if (screenHistory.length > 0) {
      var prev = screenHistory.pop();
      currentScreen = prev.screen;
      window._lastParams = prev.params;
      render(prev.screen, prev.params);
      window.scrollTo(0, 0);
    }
  }

  function switchTab(screen) {
    screenHistory = [];
    window._lastParams = undefined;
    currentScreen = screen;
    render(screen);
    updateNav(screen);
    window.scrollTo(0, 0);
  }

  // 両方のナビのアクティブ状態を更新
  function updateNav(screen) {
    var allItems = document.querySelectorAll('.nav-item');
    allItems.forEach(function (item) {
      item.classList.toggle('active', item.dataset.screen === screen);
    });
  }

  // ナビの表示/非表示を制御
  function showNavs() {
    bottomNav.classList.add('visible');
    topNav.classList.add('visible');
  }

  function hideNavs() {
    bottomNav.classList.remove('visible');
    topNav.classList.remove('visible');
  }

  // ============================================================
  // Render Router
  // ============================================================
  function render(screen, params) {
    switch (screen) {
      case 'login': renderLogin(); break;
      case 'home': renderHome(); break;
      case 'members': renderMembers(); break;
      case 'memberProfile': renderMemberProfile(params); break;
      case 'board': renderBoard(); break;
      case 'boardCreate': renderBoardCreate(); break;
      case 'boardCategory': renderBoardCategory(params); break;
      case 'boardPost': renderBoardPost(params); break;
      case 'events': renderEvents(); break;
      case 'eventDetail': renderEventDetail(params); break;
      case 'mypage': renderMyPage(); break;
      default: renderHome();
    }
  }

  // ============================================================
  // Helper: Create Header
  // ============================================================
  function createHeader(title, showBack) {
    if (showBack) {
      // サブページ: コンパクトなスティッキーヘッダー
      var html = '<div class="header">';
      html += '<button class="header-back" onclick="window._goBack()" aria-label="戻る">' + ICONS.back + '</button>';
      html += '<div class="header-title">' + escapeHtml(title) + '</div>';
      html += '</div>';
      return html;
    }
    // メインタブ: 全幅タイトルバー（page-bar構造）
    var html = '<div class="page-bar">';
    html += '<div class="page-bar-inner">';
    html += '<h1 class="page-bar-title">' + escapeHtml(title) + '</h1>';
    html += '</div>';
    html += '</div>';
    return html;
  }

  // ============================================================
  // Helper: Format Date
  // ============================================================
  function formatDate(dateStr) {
    var d = new Date(dateStr);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }

  function formatDateFull(dateStr) {
    var d = new Date(dateStr);
    var days = ['日', '月', '火', '水', '木', '金', '土'];
    return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + days[d.getDay()] + '）';
  }

  function getMonth(dateStr) {
    var d = new Date(dateStr);
    return (d.getMonth() + 1) + '月';
  }

  function getDay(dateStr) {
    return new Date(dateStr).getDate();
  }

  // ============================================================
  // Helper: Escape HTML
  // ============================================================
  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ============================================================
  // Helper: Get Category Info
  // ============================================================
  function getCategoryInfo(categoryId) {
    return DATA.boardCategories.find(function (c) { return c.id === categoryId; }) || {};
  }

  function getCategoryBadge(categoryId) {
    var cat = getCategoryInfo(categoryId);
    return '<span class="post-category-badge" style="background:' + cat.color + '">' + cat.label + '</span>';
  }

  // ============================================================
  // Helper: Toast
  // ============================================================
  function showToast(message) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add('show');
    });
    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () { toast.remove(); }, 300);
    }, 2000);
  }

  // ============================================================
  // Screen: Login
  // ============================================================
  function renderLogin() {
    hideNavs();
    app.innerHTML =
      '<div class="login-screen">' +
        /* icon_side_burube.png をログイン画面のロゴとして配置 */
        '<div class="login-logo"><img src="./icon_side_burube.png" alt="小平商工会マスコット"></div>' +
        '<div class="login-title">小平商工会</div>' +
        '<div class="login-subtitle">コミュニティプラットフォーム</div>' +
        '<div class="login-card">' +
          '<div class="login-field">' +
            '<label>会員ID</label>' +
            '<input type="text" value="yamada01" placeholder="会員IDを入力">' +
          '</div>' +
          '<div class="login-field">' +
            '<label>パスワード</label>' +
            '<input type="password" value="password" placeholder="パスワードを入力">' +
          '</div>' +
          '<button class="login-btn" onclick="window._login()">ログイン</button>' +
        '</div>' +
        '<div class="login-note">※ デモ版のためそのままログインできます</div>' +
      '</div>';
  }

  // ============================================================
  // Screen: Home （2カラム対応）
  // ============================================================
  function renderHome() {
    showNavs();
    updateNav('home');

    var summary = DATA.monthlySummary;
    var recentPosts = DATA.posts.slice(0, 3);
    var upcomingEvents = DATA.events.slice(0, 2);

    var html = '<div class="header header-home"><div class="header-title">小平商工会</div></div>';
    html += '<div class="screen-content">';

    // 2カラムレイアウト開始
    html += '<div class="home-layout">';

    // === Left: 新着投稿 (PCでは左メインカラム) ===
    html += '<div class="home-main">';
    html += '<div class="card">' +
      '<div class="card-header"><div class="card-title">新着投稿</div>' +
      '<button class="card-more" onclick="window._switchTab(\'board\')">もっと見る</button></div>';
    recentPosts.forEach(function (post) {
      html += '<div class="post-item" onclick="window._navigate(\'boardPost\',' + post.id + ')">' +
        '<div class="post-meta">' + getCategoryBadge(post.category) +
        '<span class="post-date">' + formatDate(post.date) + '</span></div>' +
        '<div class="post-title">' + escapeHtml(post.title) + '</div>' +
        '<div class="post-author">' + escapeHtml(post.authorName) + '</div>' +
      '</div>';
    });
    html += '</div>';
    html += '</div>'; // .home-main

    // === Right: 歓迎 + KPI + イベント (PCでは右サイドカラム) ===
    html += '<div class="home-side">';

    // Welcome
    html += '<div class="welcome-banner">' +
      '<div class="welcome-text">' + escapeHtml(currentUser.name) + ' さん</div>' +
      '<div class="welcome-sub">おはようございます。今日も頑張りましょう！</div>' +
    '</div>';

    // Summary Stats
    html += '<div class="card">' +
      '<div class="card-header"><div class="card-title">' + escapeHtml(summary.month) + ' の活動</div></div>' +
      '<div class="summary-stats">' +
        '<div class="stat-item"><div class="stat-number">' + summary.totalMembers + '</div><div class="stat-label">会員数</div></div>' +
        '<div class="stat-item"><div class="stat-number">' + summary.newMembers + '</div><div class="stat-label">新規会員</div></div>' +
        '<div class="stat-item"><div class="stat-number">' + summary.events + '</div><div class="stat-label">今月のイベント</div></div>' +
        '<div class="stat-item"><div class="stat-number">' + summary.posts + '</div><div class="stat-label">投稿数</div></div>' +
      '</div>' +
    '</div>';

    // Upcoming Events
    html += '<div class="card">' +
      '<div class="card-header"><div class="card-title">次回イベント</div>' +
      '<button class="card-more" onclick="window._switchTab(\'events\')">もっと見る</button></div>';
    upcomingEvents.forEach(function (ev) {
      html += '<div class="event-item" onclick="window._navigate(\'eventDetail\',' + ev.id + ')">' +
        '<div class="event-date-box">' +
          '<div class="event-date-month">' + getMonth(ev.date) + '</div>' +
          '<div class="event-date-day">' + getDay(ev.date) + '</div>' +
        '</div>' +
        '<div class="event-info">' +
          '<div class="event-title">' + escapeHtml(ev.title) + '</div>' +
          '<div class="event-location">' + escapeHtml(ev.location) + '</div>' +
          '<div class="event-capacity">' + ev.registered + '/' + ev.capacity + '名 参加予定</div>' +
        '</div>' +
      '</div>';
    });
    html += '</div>';

    html += '</div>'; // .home-side
    html += '</div>'; // .home-layout

    html += '</div>'; // .screen-content
    app.innerHTML = html;
  }

  // ============================================================
  // Screen: Members (グリッドレスポンシブ対応)
  // ============================================================
  function renderMembers() {
    showNavs();
    updateNav('members');

    var filtered = DATA.members.filter(function (m) {
      var matchIndustry = memberFilterIndustry === '全て' || m.industry === memberFilterIndustry;
      var matchDistrict = memberFilterDistrict === '全て' || m.district === memberFilterDistrict;
      var matchSearch = !memberSearchQuery ||
        m.name.indexOf(memberSearchQuery) >= 0 ||
        m.business.indexOf(memberSearchQuery) >= 0 ||
        m.furigana.indexOf(memberSearchQuery) >= 0;
      return matchIndustry && matchDistrict && matchSearch;
    });

    var html = createHeader('会員一覧', false);
    html += '<div class="screen-content">';

    // Search
    html += '<div class="search-bar">' +
      '<span class="search-bar-icon">' + ICONS.search + '</span>' +
      '<input type="text" placeholder="会員名・事業所名で検索" value="' + escapeHtml(memberSearchQuery) + '" oninput="window._memberSearch(this.value)">' +
    '</div>';

    // Filters
    html += '<div class="filter-bar">';
    html += '<select class="filter-select" onchange="window._filterIndustry(this.value)">';
    DATA.industries.forEach(function (ind) {
      html += '<option value="' + escapeHtml(ind) + '"' + (memberFilterIndustry === ind ? ' selected' : '') + '>' +
        (ind === '全て' ? '業種：全て' : escapeHtml(ind)) + '</option>';
    });
    html += '</select>';
    html += '<select class="filter-select" onchange="window._filterDistrict(this.value)">';
    DATA.districts.forEach(function (dist) {
      html += '<option value="' + escapeHtml(dist) + '"' + (memberFilterDistrict === dist ? ' selected' : '') + '>' +
        (dist === '全て' ? '地区：全て' : escapeHtml(dist)) + '</option>';
    });
    html += '</select>';
    html += '</div>';

    // Member Count
    html += '<div class="member-count-section">' +
      '<span class="member-count-number">' + filtered.length + '</span>' +
      '<span class="member-count-label">件表示</span>' +
    '</div>';

    // List (グリッドwrapperでラップ)
    if (filtered.length === 0) {
      html += '<div class="empty-state">' +
        '<div class="empty-state-icon">🔍</div>' +
        '<div class="empty-state-text">該当する会員が見つかりません</div>' +
      '</div>';
    } else {
      html += '<div class="members-grid">';
      filtered.forEach(function (m) {
        html += '<div class="member-item" onclick="window._navigate(\'memberProfile\',' + m.id + ')">' +
          '<div class="member-avatar">' + escapeHtml(m.avatar) + '</div>' +
          '<div class="member-info">' +
            '<div class="member-name">' + escapeHtml(m.name) + '</div>' +
            '<div class="member-business">' + escapeHtml(m.business) + '</div>' +
            '<div class="member-tags">' +
              '<span class="member-tag">' + escapeHtml(m.industry) + '</span>' +
              '<span class="member-tag">' + escapeHtml(m.district) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="member-arrow">' + ICONS.arrow + '</div>' +
        '</div>';
      });
      html += '</div>'; // .members-grid
    }

    html += '</div>';
    app.innerHTML = html;
  }

  // ============================================================
  // Screen: Member Profile
  // ============================================================
  function renderMemberProfile(memberId) {
    var m = DATA.members.find(function (x) { return x.id === memberId; });
    if (!m) return;

    showNavs();

    var html = createHeader('会員プロフィール', true);
    html += '<div class="screen-content">';

    // Profile Header
    html += '<div class="profile-header">' +
      '<div class="profile-avatar">' + escapeHtml(m.avatar) + '</div>' +
      '<div class="profile-name">' + escapeHtml(m.name) + '</div>' +
      '<div class="profile-business">' + escapeHtml(m.business) + '</div>' +
      '<div class="profile-tags">' +
        '<span class="profile-tag">' + escapeHtml(m.industry) + '</span>' +
        '<span class="profile-tag">' + escapeHtml(m.district) + '</span>' +
      '</div>' +
    '</div>';

    // Details
    html += '<div class="card">';
    html += '<div class="profile-detail">' +
      '<div class="profile-detail-icon">' + ICONS.info + '</div>' +
      '<div><div class="profile-detail-label">事業内容</div>' +
      '<div class="profile-detail-value">' + escapeHtml(m.description) + '</div></div></div>';
    html += '<div class="profile-detail">' +
      '<div class="profile-detail-icon">' + ICONS.phone + '</div>' +
      '<div><div class="profile-detail-label">電話番号</div>' +
      '<div class="profile-detail-value">' + escapeHtml(m.phone) + '</div></div></div>';
    html += '<div class="profile-detail">' +
      '<div class="profile-detail-icon">' + ICONS.email + '</div>' +
      '<div><div class="profile-detail-label">メールアドレス</div>' +
      '<div class="profile-detail-value">' + escapeHtml(m.email) + '</div></div></div>';
    html += '<div class="profile-detail">' +
      '<div class="profile-detail-icon">' + ICONS.location + '</div>' +
      '<div><div class="profile-detail-label">所在地区</div>' +
      '<div class="profile-detail-value">' + escapeHtml(m.district) + '</div></div></div>';
    html += '<div class="profile-detail">' +
      '<div class="profile-detail-icon">' + ICONS.calendar + '</div>' +
      '<div><div class="profile-detail-label">入会年</div>' +
      '<div class="profile-detail-value">' + escapeHtml(m.joined) + '</div></div></div>';
    html += '</div>';

    // Actions
    html += '<div class="profile-actions">' +
      '<button class="profile-btn profile-btn-primary" onclick="window._showToast(\'電話発信機能はデモ版では無効です\')">電話する</button>' +
      '<button class="profile-btn profile-btn-secondary" onclick="window._showToast(\'メール機能はデモ版では無効です\')">メール</button>' +
    '</div>';

    html += '</div>';
    app.innerHTML = html;
  }

  // ============================================================
  // Screen: Board (グリッドレスポンシブ対応)
  // ============================================================
  function renderBoard() {
    showNavs();
    updateNav('board');

    // 掲示板ヘッダー: 全幅タイトルバー + 投稿するボタン(PC/タブレット用)
    var html = '<div class="page-bar">' +
      '<div class="page-bar-inner">' +
      '<h1 class="page-bar-title">掲示板</h1>' +
      '<button class="board-header-btn" onclick="window._navigate(\'boardCreate\')">＋ 投稿する</button>' +
      '</div></div>';
    html += '<div class="screen-content">';

    // Categories
    html += '<div class="board-categories">';
    DATA.boardCategories.forEach(function (cat) {
      var count = DATA.posts.filter(function (p) { return p.category === cat.id; }).length;
      html += '<div class="board-category-card" onclick="window._navigate(\'boardCategory\',\'' + cat.id + '\')">' +
        '<div class="board-category-icon">' + cat.icon + '</div>' +
        '<div class="board-category-label">' + escapeHtml(cat.label) + '</div>' +
        '<div class="board-category-count">' + count + '件</div>' +
      '</div>';
    });
    html += '</div>';

    // Recent All Posts (グリッドwrapperでラップ)
    html += '<div class="section-title">最新の投稿</div>';
    html += '<div class="board-posts-grid">';
    DATA.posts.forEach(function (post) {
      html += '<div class="card" style="padding:16px;cursor:pointer" onclick="window._navigate(\'boardPost\',' + post.id + ')">' +
        '<div class="post-meta">' + getCategoryBadge(post.category) +
        '<span class="post-date">' + formatDate(post.date) + '</span></div>' +
        '<div class="post-title" style="margin-top:6px">' + escapeHtml(post.title) + '</div>' +
        '<div class="post-author">' + escapeHtml(post.authorName) +
        ' ・ コメント ' + post.comments + '件</div>' +
      '</div>';
    });
    html += '</div>'; // .board-posts-grid

    // スマホ用FAB（フローティング投稿ボタン）
    html += '<button class="board-fab" onclick="window._navigate(\'boardCreate\')">' +
      '<span class="board-fab-icon">＋</span> 投稿する</button>';

    html += '</div>';
    app.innerHTML = html;
  }

  // ============================================================
  // Screen: Board Create（投稿作成画面）
  // ============================================================
  function renderBoardCreate() {
    showNavs();

    var html = createHeader('新規投稿', true);
    html += '<div class="screen-content">';
    html += '<div class="post-form-card">';

    // タイトル
    html += '<div class="post-form-field">' +
      '<label>タイトル</label>' +
      '<input type="text" id="post-title" placeholder="投稿タイトルを入力">' +
    '</div>';

    // カテゴリ
    html += '<div class="post-form-field">' +
      '<label>カテゴリ</label>' +
      '<select id="post-category">';
    DATA.boardCategories.forEach(function (cat) {
      html += '<option value="' + cat.id + '">' + escapeHtml(cat.label) + '</option>';
    });
    html += '</select></div>';

    // 本文
    html += '<div class="post-form-field">' +
      '<label>本文</label>' +
      '<textarea id="post-body" placeholder="投稿内容を入力してください"></textarea>' +
    '</div>';

    // ボタン
    html += '<div class="post-form-actions">' +
      '<button class="post-form-cancel" onclick="window._goBack()">キャンセル</button>' +
      '<button class="post-form-submit" onclick="window._submitPost()">投稿する</button>' +
    '</div>';

    html += '</div>'; // .post-form-card
    html += '</div>';
    app.innerHTML = html;
  }

  // ============================================================
  // Screen: Board Category
  // ============================================================
  function renderBoardCategory(categoryId) {
    var cat = getCategoryInfo(categoryId);
    var posts = DATA.posts.filter(function (p) { return p.category === categoryId; });

    showNavs();

    var html = createHeader(cat.label, true);
    html += '<div class="screen-content">';

    if (posts.length === 0) {
      html += '<div class="empty-state">' +
        '<div class="empty-state-icon">' + cat.icon + '</div>' +
        '<div class="empty-state-text">投稿はまだありません</div>' +
      '</div>';
    } else {
      html += '<div class="board-posts-grid">';
      posts.forEach(function (post) {
        html += '<div class="card" style="padding:16px;cursor:pointer" onclick="window._navigate(\'boardPost\',' + post.id + ')">' +
          '<div class="post-meta"><span class="post-date">' + formatDate(post.date) + '</span></div>' +
          '<div class="post-title" style="margin-top:4px">' + escapeHtml(post.title) + '</div>' +
          '<div class="post-author">' + escapeHtml(post.authorName) +
          ' ・ コメント ' + post.comments + '件</div>' +
        '</div>';
      });
      html += '</div>'; // .board-posts-grid
    }

    html += '</div>';
    app.innerHTML = html;
  }

  // ============================================================
  // Screen: Board Post
  // ============================================================
  function renderBoardPost(postId) {
    var post = DATA.posts.find(function (p) { return p.id === postId; });
    if (!post) return;

    var author = post.authorId === 0 ? null : DATA.members.find(function (m) { return m.id === post.authorId; });
    var avatarText = author ? author.avatar : '事務';

    showNavs();

    var html = createHeader('投稿詳細', true);
    html += '<div class="screen-content">';

    // Post Header
    html += '<div class="post-detail-header">' +
      '<div style="margin-bottom:10px">' + getCategoryBadge(post.category) + '</div>' +
      '<div class="post-detail-title">' + escapeHtml(post.title) + '</div>' +
      '<div class="post-detail-meta">' +
        '<div class="post-detail-avatar">' + escapeHtml(avatarText) + '</div>' +
        '<div>' +
          '<div class="post-detail-author">' + escapeHtml(post.authorName) + '</div>' +
          '<div class="post-detail-date">' + formatDateFull(post.date) + '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

    // Body
    html += '<div class="post-detail-body">' + escapeHtml(post.body) + '</div>';

    // Comments
    html += '<div class="post-detail-comments">' +
      '<div class="post-detail-comments-title">コメント（' + post.comments + '件）</div>' +
      '<div class="comment-placeholder">コメント機能はデモ版では無効です</div>' +
    '</div>';

    html += '</div>';
    app.innerHTML = html;
  }

  // ============================================================
  // Screen: Events (グリッドレスポンシブ対応)
  // ============================================================
  function renderEvents() {
    showNavs();
    updateNav('events');

    var html = createHeader('イベント', false);
    html += '<div class="screen-content">';

    html += '<div class="events-grid">';
    DATA.events.forEach(function (ev) {
      var pct = ev.capacity > 0 ? Math.round(ev.registered / ev.capacity * 100) : 0;
      html += '<div class="event-detail-card" style="cursor:pointer" onclick="window._navigate(\'eventDetail\',' + ev.id + ')">' +
        '<div class="event-detail-category">' + escapeHtml(ev.category) + '</div>' +
        '<div class="event-detail-title">' + escapeHtml(ev.title) + '</div>' +
        '<div class="event-detail-info">' +
          '<div class="event-detail-icon">' + ICONS.calendar + '</div>' +
          '<div class="event-detail-text">' + formatDateFull(ev.date) + ' ' + escapeHtml(ev.time) + '</div>' +
        '</div>' +
        '<div class="event-detail-info">' +
          '<div class="event-detail-icon">' + ICONS.location + '</div>' +
          '<div class="event-detail-text">' + escapeHtml(ev.location) + '</div>' +
        '</div>' +
        '<div class="event-progress">' +
          '<div class="event-progress-bar"><div class="event-progress-fill" style="width:' + pct + '%"></div></div>' +
          '<div class="event-progress-text">' + ev.registered + ' / ' + ev.capacity + '名</div>' +
        '</div>' +
      '</div>';
    });
    html += '</div>'; // .events-grid

    html += '</div>';
    app.innerHTML = html;
  }

  // ============================================================
  // Screen: Event Detail
  // ============================================================
  function renderEventDetail(eventId) {
    var ev = DATA.events.find(function (e) { return e.id === eventId; });
    if (!ev) return;

    var pct = ev.capacity > 0 ? Math.round(ev.registered / ev.capacity * 100) : 0;
    showNavs();

    var html = createHeader('イベント詳細', true);
    html += '<div class="screen-content">';

    html += '<div class="event-detail-card">' +
      '<div class="event-detail-category">' + escapeHtml(ev.category) + '</div>' +
      '<div class="event-detail-title">' + escapeHtml(ev.title) + '</div>' +
      '<div class="event-detail-info">' +
        '<div class="event-detail-icon">' + ICONS.calendar + '</div>' +
        '<div class="event-detail-text">' + formatDateFull(ev.date) + ' ' + escapeHtml(ev.time) + '</div>' +
      '</div>' +
      '<div class="event-detail-info">' +
        '<div class="event-detail-icon">' + ICONS.location + '</div>' +
        '<div class="event-detail-text">' + escapeHtml(ev.location) + '</div>' +
      '</div>' +
      '<div class="event-progress">' +
        '<div class="event-progress-bar"><div class="event-progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="event-progress-text">' + ev.registered + ' / ' + ev.capacity + '名</div>' +
      '</div>' +
    '</div>';

    html += '<div class="card">' +
      '<div class="card-title" style="margin-bottom:12px">イベント内容</div>' +
      '<div class="event-desc">' + escapeHtml(ev.description) + '</div>' +
    '</div>';

    html += '<button class="event-register-btn" onclick="window._showToast(\'参加登録を受け付けました（デモ）\')">参加申込する</button>';

    html += '</div>';
    app.innerHTML = html;
  }

  // ============================================================
  // Screen: My Page
  // ============================================================
  function renderMyPage() {
    showNavs();
    updateNav('mypage');

    var html = createHeader('マイページ', false);
    html += '<div class="screen-content">';

    html += '<div class="mypage-header">' +
      '<div class="mypage-avatar">' + escapeHtml(currentUser.avatar) + '</div>' +
      '<div class="mypage-name">' + escapeHtml(currentUser.name) + '</div>' +
      '<div class="mypage-business">' + escapeHtml(currentUser.business) + '</div>' +
    '</div>';

    html += '<div class="mypage-menu">';
    var menuItems = [
      { icon: '👤', label: 'プロフィール編集', action: 'window._showToast(\'プロフィール編集はデモ版では無効です\')' },
      { icon: '📝', label: '自分の投稿', action: 'window._showToast(\'投稿一覧はデモ版では無効です\')' },
      { icon: '📅', label: '参加予定イベント', action: 'window._showToast(\'イベント一覧はデモ版では無効です\')' },
      { icon: '🔔', label: '通知設定', action: 'window._showToast(\'通知設定はデモ版では無効です\')' },
      { icon: '📋', label: '商工会について', action: 'window._showToast(\'商工会情報はデモ版では無効です\')' },
      { icon: '❓', label: 'ヘルプ・お問い合わせ', action: 'window._showToast(\'ヘルプはデモ版では無効です\')' },
      { icon: '🚪', label: 'ログアウト', action: 'window._logout()' }
    ];
    menuItems.forEach(function (item) {
      html += '<div class="mypage-menu-item" onclick="' + item.action + '">' +
        '<div class="mypage-menu-icon">' + item.icon + '</div>' +
        '<div class="mypage-menu-label">' + escapeHtml(item.label) + '</div>' +
        '<div class="mypage-menu-arrow">' + ICONS.arrow + '</div>' +
      '</div>';
    });
    html += '</div>';

    html += '</div>';
    app.innerHTML = html;
  }

  // ============================================================
  // Global handlers (attached to window for onclick access)
  // ============================================================
  window._login = function () {
    switchTab('home');
  };

  window._logout = function () {
    currentScreen = 'login';
    screenHistory = [];
    hideNavs();
    renderLogin();
  };

  window._navigate = function (screen, params) {
    navigate(screen, params);
  };

  window._goBack = function () {
    goBack();
  };

  window._switchTab = function (screen) {
    switchTab(screen);
  };

  window._filterIndustry = function (value) {
    memberFilterIndustry = value;
    renderMembers();
  };

  window._filterDistrict = function (value) {
    memberFilterDistrict = value;
    renderMembers();
  };

  window._memberSearch = function (value) {
    memberSearchQuery = value;
    renderMembers();
  };

  window._showToast = function (message) {
    showToast(message);
  };

  // 掲示板投稿送信（ダミー）
  window._submitPost = function () {
    showToast('投稿しました（デモ）');
    // 掲示板一覧に戻る
    screenHistory = [];
    switchTab('board');
  };

  // ============================================================
  // Nav Setup (トップナビ + ボトムナビ 両方を生成)
  // ============================================================
  function setupNav() {
    var tabs = [
      { screen: 'home', icon: ICONS.home, label: 'ホーム' },
      { screen: 'members', icon: ICONS.members, label: '会員' },
      { screen: 'board', icon: ICONS.board, label: '掲示板' },
      { screen: 'events', icon: ICONS.events, label: 'イベント' },
      { screen: 'mypage', icon: ICONS.mypage, label: 'マイページ' }
    ];

    // --- Bottom Nav (スマホ用) ---
    bottomNav.innerHTML = '';
    tabs.forEach(function (tab) {
      var btn = document.createElement('button');
      btn.className = 'nav-item';
      btn.dataset.screen = tab.screen;
      btn.innerHTML = tab.icon + '<span>' + tab.label + '</span>';
      btn.addEventListener('click', function () {
        switchTab(tab.screen);
      });
      bottomNav.appendChild(btn);
    });

    // --- Top Nav (PC/タブレット用): 全幅背景 + 中央寄せ内部コンテナ ---
    topNav.innerHTML = '';

    // 内部コンテナ（中央寄せ・max-width制限）
    var inner = document.createElement('div');
    inner.className = 'top-nav-inner';

    // ロゴ部分（icon_side_burube.png + テキスト）
    var logo = document.createElement('div');
    logo.className = 'top-nav-logo';
    logo.style.cursor = 'pointer';
    logo.innerHTML = '<img src="./icon_side_burube.png" alt="" class="top-nav-logo-icon">小平商工会';
    logo.addEventListener('click', function () {
      switchTab('home');
    });
    inner.appendChild(logo);

    // メニュー部分
    var menu = document.createElement('div');
    menu.className = 'top-nav-menu';
    tabs.forEach(function (tab) {
      var btn = document.createElement('button');
      btn.className = 'nav-item';
      btn.dataset.screen = tab.screen;
      btn.innerHTML = tab.icon + '<span>' + tab.label + '</span>';
      btn.addEventListener('click', function () {
        switchTab(tab.screen);
      });
      menu.appendChild(btn);
    });
    inner.appendChild(menu);

    topNav.appendChild(inner);
  }

  // ============================================================
  // Init
  // ============================================================
  function init() {
    setupNav();
    renderLogin();
  }

  document.addEventListener('DOMContentLoaded', init);

})();
