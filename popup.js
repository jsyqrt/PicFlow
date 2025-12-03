// 多语言翻译
const i18n = {
    en: {
        tagline: 'Image Slideshow Made Easy',
        labelInterval: 'Interval (seconds)',
        labelOrder: 'Play Order',
        optSequential: 'Sequential',
        optRandom: 'Random',
        shortcutsTitle: '⌨️ Keyboard Shortcuts',
        groupGlobal: 'Global Control',
        groupPlayback: 'Playback Control',
        groupImage: 'Image Control',
        shortcutStart: 'Start slideshow',
        shortcutPrev: 'Previous image',
        shortcutNext: 'Next image',
        shortcutPause: 'Pause / Play',
        shortcutEnter: 'Open linked page',
        shortcutSave: 'Save image',
        shortcutDelete: 'Blacklist image',
        shortcutZoom: 'Zoom / Pan',
        shortcutExit: 'Exit slideshow',
        kbdSpace: 'Space',
        kbdEnter: 'Enter',
        kbdDelete: 'Del',
        kbdMouse: 'Double Click',
        viewBlacklist: 'View',
        blacklistTitle: '🚫 Blacklist',
        blacklistEmpty: 'No blacklisted images'
    },
    zh: {
        tagline: '轻松浏览网页图片',
        labelInterval: '切换间隔（秒）',
        labelOrder: '播放顺序',
        optSequential: '顺序播放',
        optRandom: '随机播放',
        shortcutsTitle: '⌨️ 快捷键说明',
        groupGlobal: '全局控制',
        groupPlayback: '播放控制',
        groupImage: '图片操作',
        shortcutStart: '启用幻灯片',
        shortcutPrev: '上一张图片',
        shortcutNext: '下一张图片',
        shortcutPause: '暂停 / 播放',
        shortcutEnter: '打开链接页面',
        shortcutSave: '保存图片',
        shortcutDelete: '加入黑名单',
        shortcutZoom: '放大 / 拖拽',
        shortcutExit: '退出幻灯片',
        kbdSpace: '空格',
        kbdEnter: '回车',
        kbdDelete: 'Del',
        kbdMouse: '双击',
        viewBlacklist: '查看',
        blacklistTitle: '🚫 黑名单',
        blacklistEmpty: '暂无黑名单图片'
    },
    ja: {
        tagline: '画像スライドショーを簡単に',
        labelInterval: '切替間隔（秒）',
        labelOrder: '再生順序',
        optSequential: '順番に再生',
        optRandom: 'ランダム',
        shortcutsTitle: '⌨️ キーボードショートカット',
        groupGlobal: '全般',
        groupPlayback: '再生コントロール',
        groupImage: '画像操作',
        shortcutStart: 'スライドショー開始',
        shortcutPrev: '前の画像',
        shortcutNext: '次の画像',
        shortcutPause: '一時停止 / 再生',
        shortcutEnter: 'リンク先を開く',
        shortcutSave: '画像を保存',
        shortcutDelete: 'ブラックリスト',
        shortcutZoom: 'ズーム / 移動',
        shortcutExit: '終了',
        kbdSpace: 'Space',
        kbdEnter: 'Enter',
        kbdDelete: 'Del',
        kbdMouse: 'ダブルクリック',
        viewBlacklist: '表示',
        blacklistTitle: '🚫 ブラックリスト',
        blacklistEmpty: 'ブラックリストは空です'
    },
    ko: {
        tagline: '이미지 슬라이드쇼를 쉽게',
        labelInterval: '전환 간격 (초)',
        labelOrder: '재생 순서',
        optSequential: '순차 재생',
        optRandom: '랜덤 재생',
        shortcutsTitle: '⌨️ 키보드 단축키',
        groupGlobal: '일반',
        groupPlayback: '재생 제어',
        groupImage: '이미지 작업',
        shortcutStart: '슬라이드쇼 시작',
        shortcutPrev: '이전 이미지',
        shortcutNext: '다음 이미지',
        shortcutPause: '일시정지 / 재생',
        shortcutEnter: '링크 페이지 열기',
        shortcutSave: '이미지 저장',
        shortcutDelete: '블랙리스트',
        shortcutZoom: '확대 / 이동',
        shortcutExit: '종료',
        kbdSpace: 'Space',
        kbdEnter: 'Enter',
        kbdDelete: 'Del',
        kbdMouse: '더블 클릭',
        viewBlacklist: '보기',
        blacklistTitle: '🚫 블랙리스트',
        blacklistEmpty: '블랙리스트가 비어 있습니다'
    },
    ru: {
        tagline: 'Простой просмотр изображений',
        labelInterval: 'Интервал (секунды)',
        labelOrder: 'Порядок воспроизведения',
        optSequential: 'Последовательно',
        optRandom: 'Случайно',
        shortcutsTitle: '⌨️ Горячие клавиши',
        groupGlobal: 'Общие',
        groupPlayback: 'Управление',
        groupImage: 'Изображение',
        shortcutStart: 'Начать слайдшоу',
        shortcutPrev: 'Предыдущее',
        shortcutNext: 'Следующее',
        shortcutPause: 'Пауза / Воспроизведение',
        shortcutEnter: 'Открыть ссылку',
        shortcutSave: 'Сохранить',
        shortcutDelete: 'В черный список',
        shortcutZoom: 'Зум / Пан',
        shortcutExit: 'Выход',
        kbdSpace: 'Пробел',
        kbdEnter: 'Enter',
        kbdDelete: 'Del',
        kbdMouse: 'Дв. клик',
        viewBlacklist: 'Показать',
        blacklistTitle: '🚫 Черный список',
        blacklistEmpty: 'Черный список пуст'
    },
    ar: {
        tagline: 'عرض الصور بسهولة',
        labelInterval: 'الفاصل الزمني (ثواني)',
        labelOrder: 'ترتيب التشغيل',
        optSequential: 'تسلسلي',
        optRandom: 'عشوائي',
        shortcutsTitle: '⌨️ اختصارات لوحة المفاتيح',
        groupGlobal: 'عام',
        groupPlayback: 'التشغيل',
        groupImage: 'الصورة',
        shortcutStart: 'بدء العرض',
        shortcutPrev: 'الصورة السابقة',
        shortcutNext: 'الصورة التالية',
        shortcutPause: 'إيقاف / تشغيل',
        shortcutEnter: 'فتح الرابط',
        shortcutSave: 'حفظ الصورة',
        shortcutDelete: 'القائمة السوداء',
        shortcutZoom: 'تكبير / تحريك',
        shortcutExit: 'خروج',
        kbdSpace: 'مسافة',
        kbdEnter: 'Enter',
        kbdDelete: 'Del',
        kbdMouse: 'نقر مزدوج',
        viewBlacklist: 'عرض',
        blacklistTitle: '🚫 القائمة السوداء',
        blacklistEmpty: 'القائمة السوداء فارغة'
    },
    es: {
        tagline: 'Presentación de imágenes fácil',
        labelInterval: 'Intervalo (segundos)',
        labelOrder: 'Orden de reproducción',
        optSequential: 'Secuencial',
        optRandom: 'Aleatorio',
        shortcutsTitle: '⌨️ Atajos de teclado',
        groupGlobal: 'Global',
        groupPlayback: 'Reproducción',
        groupImage: 'Imagen',
        shortcutStart: 'Iniciar presentación',
        shortcutPrev: 'Imagen anterior',
        shortcutNext: 'Imagen siguiente',
        shortcutPause: 'Pausar / Reproducir',
        shortcutEnter: 'Abrir enlace',
        shortcutSave: 'Guardar imagen',
        shortcutDelete: 'Lista negra',
        shortcutZoom: 'Zoom / Pan',
        shortcutExit: 'Salir',
        kbdSpace: 'Espacio',
        kbdEnter: 'Enter',
        kbdDelete: 'Del',
        kbdMouse: 'Doble clic',
        viewBlacklist: 'Ver',
        blacklistTitle: '🚫 Lista negra',
        blacklistEmpty: 'La lista negra está vacía'
    },
    de: {
        tagline: 'Bilder-Diashow leicht gemacht',
        labelInterval: 'Intervall (Sekunden)',
        labelOrder: 'Wiedergabereihenfolge',
        optSequential: 'Sequentiell',
        optRandom: 'Zufällig',
        shortcutsTitle: '⌨️ Tastaturkürzel',
        groupGlobal: 'Allgemein',
        groupPlayback: 'Wiedergabe',
        groupImage: 'Bildaktionen',
        shortcutStart: 'Diashow starten',
        shortcutPrev: 'Vorheriges Bild',
        shortcutNext: 'Nächstes Bild',
        shortcutPause: 'Pause / Wiedergabe',
        shortcutEnter: 'Link öffnen',
        shortcutSave: 'Bild speichern',
        shortcutDelete: 'Auf die schwarze Liste',
        shortcutZoom: 'Zoom / Schwenken',
        shortcutExit: 'Beenden',
        kbdSpace: 'Leertaste',
        kbdEnter: 'Enter',
        kbdDelete: 'Entf',
        kbdMouse: 'Doppelklick',
        viewBlacklist: 'Anzeigen',
        blacklistTitle: '🚫 Schwarze Liste',
        blacklistEmpty: 'Schwarze Liste ist leer'
    },
    fr: {
        tagline: 'Diaporama d\'images simplifié',
        labelInterval: 'Intervalle (secondes)',
        labelOrder: 'Ordre de lecture',
        optSequential: 'Séquentiel',
        optRandom: 'Aléatoire',
        shortcutsTitle: '⌨️ Raccourcis clavier',
        groupGlobal: 'Général',
        groupPlayback: 'Lecture',
        groupImage: 'Image',
        shortcutStart: 'Démarrer le diaporama',
        shortcutPrev: 'Image précédente',
        shortcutNext: 'Image suivante',
        shortcutPause: 'Pause / Lecture',
        shortcutEnter: 'Ouvrir le lien',
        shortcutSave: 'Enregistrer l\'image',
        shortcutDelete: 'Liste noire',
        shortcutZoom: 'Zoom / Pan',
        shortcutExit: 'Quitter',
        kbdSpace: 'Espace',
        kbdEnter: 'Entrée',
        kbdDelete: 'Suppr',
        kbdMouse: 'Double-clic',
        viewBlacklist: 'Voir',
        blacklistTitle: '🚫 Liste noire',
        blacklistEmpty: 'La liste noire est vide'
    },
    pt: {
        tagline: 'Apresentação de imagens fácil',
        labelInterval: 'Intervalo (segundos)',
        labelOrder: 'Ordem de reprodução',
        optSequential: 'Sequencial',
        optRandom: 'Aleatório',
        shortcutsTitle: '⌨️ Atalhos do teclado',
        groupGlobal: 'Geral',
        groupPlayback: 'Reprodução',
        groupImage: 'Imagem',
        shortcutStart: 'Iniciar apresentação',
        shortcutPrev: 'Imagem anterior',
        shortcutNext: 'Próxima imagem',
        shortcutPause: 'Pausar / Reproduzir',
        shortcutEnter: 'Abrir link',
        shortcutSave: 'Salvar imagem',
        shortcutDelete: 'Lista negra',
        shortcutZoom: 'Zoom / Mover',
        shortcutExit: 'Sair',
        kbdSpace: 'Espaço',
        kbdEnter: 'Enter',
        kbdDelete: 'Del',
        kbdMouse: 'Duplo clique',
        viewBlacklist: 'Ver',
        blacklistTitle: '🚫 Lista negra',
        blacklistEmpty: 'A lista negra está vazia'
    }
};

// 获取浏览器语言
function getLanguage() {
    const lang = navigator.language || navigator.userLanguage;
    const shortLang = lang.split('-')[0].toLowerCase();
    return i18n[shortLang] ? shortLang : 'en';
}

// 应用翻译
function applyTranslations() {
    const lang = getLanguage();
    const t = i18n[lang];

    const elements = [
        'tagline', 'labelInterval', 'labelOrder',
        'shortcutsTitle', 'groupGlobal', 'groupPlayback', 'groupImage',
        'shortcutStart', 'shortcutPrev', 'shortcutNext',
        'shortcutPause', 'shortcutEnter', 'shortcutSave',
        'shortcutExit', 'kbdSpace', 'kbdEnter',
        'shortcutDelete', 'shortcutZoom', 'kbdDelete', 'kbdMouse',
        'blacklistTitle'
    ];

    // 翻译查看按钮
    const viewBtn = document.getElementById('viewBlacklistBtn');
    if (viewBtn && t.viewBlacklist) {
        viewBtn.textContent = t.viewBlacklist;
    }

    elements.forEach(id => {
        const el = document.getElementById(id);
        if (el && t[id]) {
            el.textContent = t[id];
        }
    });

    // 更新 select options
    const optSeq = document.getElementById('optSequential');
    const optRand = document.getElementById('optRandom');
    if (optSeq && t.optSequential) optSeq.textContent = t.optSequential;
    if (optRand && t.optRandom) optRand.textContent = t.optRandom;

    // 阿拉伯语需要RTL
    if (lang === 'ar') {
        document.body.style.direction = 'rtl';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // 应用多语言
    applyTranslations();

    const intervalInput = document.getElementById('interval');
    const orderSelect = document.getElementById('order');

    // 从存储中加载保存的设置
    chrome.storage.sync.get(['interval', 'order'], function(data) {
        intervalInput.value = data.interval || 3;
        orderSelect.value = data.order || 'sequential';
    });

    // 当设置变化时，保存设置
    intervalInput.addEventListener('change', saveSettings);
    orderSelect.addEventListener('change', saveSettings);

    function saveSettings() {
        const settings = {
            interval: parseInt(intervalInput.value),
            order: orderSelect.value
        };
        chrome.storage.sync.set(settings);
    }

    // 黑名单弹窗相关
    const blacklistModal = document.getElementById('blacklistModal');
    const viewBlacklistBtn = document.getElementById('viewBlacklistBtn');
    const closeBlacklistBtn = document.getElementById('closeBlacklistBtn');
    const blacklistGrid = document.getElementById('blacklistGrid');

    // 显示黑名单弹窗
    viewBlacklistBtn.addEventListener('click', function() {
        loadBlacklist();
        blacklistModal.classList.add('show');
    });

    // 关闭弹窗
    closeBlacklistBtn.addEventListener('click', function() {
        blacklistModal.classList.remove('show');
    });

    // 点击遮罩关闭
    blacklistModal.addEventListener('click', function(e) {
        if (e.target === blacklistModal) {
            blacklistModal.classList.remove('show');
        }
    });

    // 加载黑名单图片
    function loadBlacklist() {
        const lang = getLanguage();
        const t = i18n[lang];

        chrome.storage.local.get(['picflowBlacklist'], function(data) {
            const blacklist = data.picflowBlacklist || [];
            blacklistGrid.innerHTML = '';

            if (blacklist.length === 0) {
                blacklistGrid.innerHTML = `<div class="blacklist-empty">${t.blacklistEmpty}</div>`;
                return;
            }

            blacklist.forEach(function(src) {
                const item = document.createElement('div');
                item.className = 'blacklist-item';

                const img = document.createElement('img');
                img.src = src;
                img.alt = '';
                img.onerror = function() {
                    this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%23ddd" width="100" height="100"/><text x="50" y="55" text-anchor="middle" fill="%23999" font-size="12">Error</text></svg>';
                };

                const removeBtn = document.createElement('button');
                removeBtn.className = 'remove-btn';
                removeBtn.innerHTML = '×';
                removeBtn.title = 'Remove from blacklist';
                removeBtn.addEventListener('click', function() {
                    removeFromBlacklist(src);
                });

                item.appendChild(img);
                item.appendChild(removeBtn);
                blacklistGrid.appendChild(item);
            });
        });
    }

    // 从黑名单移除
    function removeFromBlacklist(src) {
        chrome.storage.local.get(['picflowBlacklist'], function(data) {
            const blacklist = data.picflowBlacklist || [];
            const index = blacklist.indexOf(src);
            if (index > -1) {
                blacklist.splice(index, 1);
                chrome.storage.local.set({ picflowBlacklist: blacklist }, function() {
                    loadBlacklist(); // 刷新列表
                });
            }
        });
    }
});
