// 多语言翻译
const i18n = {
    en: {
        tagline: 'Image Slideshow Made Easy',
        labelInterval: 'Interval (seconds)',
        labelOrder: 'Play Order',
        optSequential: 'Sequential',
        optRandom: 'Random',
        shortcutsTitle: '⌨️ Keyboard Shortcuts',
        shortcutStart: 'Start slideshow',
        shortcutPrev: 'Previous image',
        shortcutNext: 'Next image',
        shortcutPause: 'Pause / Play',
        shortcutEnter: 'Open linked page',
        shortcutSave: 'Save image',
        shortcutExit: 'Exit slideshow',
        kbdSpace: 'Space',
        kbdEnter: 'Enter'
    },
    zh: {
        tagline: '轻松浏览网页图片',
        labelInterval: '切换间隔（秒）',
        labelOrder: '播放顺序',
        optSequential: '顺序播放',
        optRandom: '随机播放',
        shortcutsTitle: '⌨️ 快捷键说明',
        shortcutStart: '启用幻灯片',
        shortcutPrev: '上一张图片',
        shortcutNext: '下一张图片',
        shortcutPause: '暂停 / 播放',
        shortcutEnter: '打开链接页面',
        shortcutSave: '保存图片',
        shortcutExit: '退出幻灯片',
        kbdSpace: '空格',
        kbdEnter: '回车'
    },
    ja: {
        tagline: '画像スライドショーを簡単に',
        labelInterval: '切替間隔（秒）',
        labelOrder: '再生順序',
        optSequential: '順番に再生',
        optRandom: 'ランダム',
        shortcutsTitle: '⌨️ キーボードショートカット',
        shortcutStart: 'スライドショー開始',
        shortcutPrev: '前の画像',
        shortcutNext: '次の画像',
        shortcutPause: '一時停止 / 再生',
        shortcutEnter: 'リンク先を開く',
        shortcutSave: '画像を保存',
        shortcutExit: '終了',
        kbdSpace: 'Space',
        kbdEnter: 'Enter'
    },
    ko: {
        tagline: '이미지 슬라이드쇼를 쉽게',
        labelInterval: '전환 간격 (초)',
        labelOrder: '재생 순서',
        optSequential: '순차 재생',
        optRandom: '랜덤 재생',
        shortcutsTitle: '⌨️ 키보드 단축키',
        shortcutStart: '슬라이드쇼 시작',
        shortcutPrev: '이전 이미지',
        shortcutNext: '다음 이미지',
        shortcutPause: '일시정지 / 재생',
        shortcutEnter: '링크 페이지 열기',
        shortcutSave: '이미지 저장',
        shortcutExit: '종료',
        kbdSpace: 'Space',
        kbdEnter: 'Enter'
    },
    ru: {
        tagline: 'Простой просмотр изображений',
        labelInterval: 'Интервал (секунды)',
        labelOrder: 'Порядок воспроизведения',
        optSequential: 'Последовательно',
        optRandom: 'Случайно',
        shortcutsTitle: '⌨️ Горячие клавиши',
        shortcutStart: 'Начать слайдшоу',
        shortcutPrev: 'Предыдущее',
        shortcutNext: 'Следующее',
        shortcutPause: 'Пауза / Воспроизведение',
        shortcutEnter: 'Открыть ссылку',
        shortcutSave: 'Сохранить',
        shortcutExit: 'Выход',
        kbdSpace: 'Пробел',
        kbdEnter: 'Enter'
    },
    ar: {
        tagline: 'عرض الصور بسهولة',
        labelInterval: 'الفاصل الزمني (ثواني)',
        labelOrder: 'ترتيب التشغيل',
        optSequential: 'تسلسلي',
        optRandom: 'عشوائي',
        shortcutsTitle: '⌨️ اختصارات لوحة المفاتيح',
        shortcutStart: 'بدء العرض',
        shortcutPrev: 'الصورة السابقة',
        shortcutNext: 'الصورة التالية',
        shortcutPause: 'إيقاف / تشغيل',
        shortcutEnter: 'فتح الرابط',
        shortcutSave: 'حفظ الصورة',
        shortcutExit: 'خروج',
        kbdSpace: 'مسافة',
        kbdEnter: 'Enter'
    },
    es: {
        tagline: 'Presentación de imágenes fácil',
        labelInterval: 'Intervalo (segundos)',
        labelOrder: 'Orden de reproducción',
        optSequential: 'Secuencial',
        optRandom: 'Aleatorio',
        shortcutsTitle: '⌨️ Atajos de teclado',
        shortcutStart: 'Iniciar presentación',
        shortcutPrev: 'Imagen anterior',
        shortcutNext: 'Imagen siguiente',
        shortcutPause: 'Pausar / Reproducir',
        shortcutEnter: 'Abrir enlace',
        shortcutSave: 'Guardar imagen',
        shortcutExit: 'Salir',
        kbdSpace: 'Espacio',
        kbdEnter: 'Enter'
    },
    de: {
        tagline: 'Bilder-Diashow leicht gemacht',
        labelInterval: 'Intervall (Sekunden)',
        labelOrder: 'Wiedergabereihenfolge',
        optSequential: 'Sequentiell',
        optRandom: 'Zufällig',
        shortcutsTitle: '⌨️ Tastaturkürzel',
        shortcutStart: 'Diashow starten',
        shortcutPrev: 'Vorheriges Bild',
        shortcutNext: 'Nächstes Bild',
        shortcutPause: 'Pause / Wiedergabe',
        shortcutEnter: 'Link öffnen',
        shortcutSave: 'Bild speichern',
        shortcutExit: 'Beenden',
        kbdSpace: 'Leertaste',
        kbdEnter: 'Enter'
    },
    fr: {
        tagline: 'Diaporama d\'images simplifié',
        labelInterval: 'Intervalle (secondes)',
        labelOrder: 'Ordre de lecture',
        optSequential: 'Séquentiel',
        optRandom: 'Aléatoire',
        shortcutsTitle: '⌨️ Raccourcis clavier',
        shortcutStart: 'Démarrer le diaporama',
        shortcutPrev: 'Image précédente',
        shortcutNext: 'Image suivante',
        shortcutPause: 'Pause / Lecture',
        shortcutEnter: 'Ouvrir le lien',
        shortcutSave: 'Enregistrer l\'image',
        shortcutExit: 'Quitter',
        kbdSpace: 'Espace',
        kbdEnter: 'Entrée'
    },
    pt: {
        tagline: 'Apresentação de imagens fácil',
        labelInterval: 'Intervalo (segundos)',
        labelOrder: 'Ordem de reprodução',
        optSequential: 'Sequencial',
        optRandom: 'Aleatório',
        shortcutsTitle: '⌨️ Atalhos do teclado',
        shortcutStart: 'Iniciar apresentação',
        shortcutPrev: 'Imagem anterior',
        shortcutNext: 'Próxima imagem',
        shortcutPause: 'Pausar / Reproduzir',
        shortcutEnter: 'Abrir link',
        shortcutSave: 'Salvar imagem',
        shortcutExit: 'Sair',
        kbdSpace: 'Espaço',
        kbdEnter: 'Enter'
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
        'shortcutsTitle', 'shortcutStart', 'shortcutPrev',
        'shortcutNext', 'shortcutPause', 'shortcutEnter',
        'shortcutSave', 'shortcutExit', 'kbdSpace', 'kbdEnter'
    ];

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
});
