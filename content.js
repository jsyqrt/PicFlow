(function() {
    let slideshowContainer = null;
    let currentImageIndex = 0;
    let allImages = [];
    let slideInterval = null;
    let settings = {
        interval: 3000, // 默认3秒
        order: 'sequential'
    };

    // 监听来自popup的消息
    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
        switch(request.action) {
            case 'START_SLIDESHOW':
                Object.assign(settings, request.settings);
                startSlideshow();
                sendResponse({status: 'started'});
                break;
            case 'STOP_SLIDESHOW':
                stopSlideshow();
                sendResponse({status: 'stopped'});
                break;
            case 'UPDATE_SETTINGS':
                Object.assign(settings, request.settings);
                restartInterval();
                sendResponse({status: 'updated'});
                break;
        }
        return true;
    });

    function startSlideshow() {
        // 收集页面所有图片
        allImages = Array.from(document.querySelectorAll('img'))
            .filter(img => img.width > 50 && img.height > 50) // 过滤小图标
            .map(img => img.src);

        if (allImages.length === 0) {
            alert('未在页面中找到足够大的图片。');
            return;
        }

        createSlideshowContainer();
        showCurrentImage();
        startAutoPlay();

        // 添加键盘快捷键监听
        document.addEventListener('keydown', handleKeyPress);
    }

    function stopSlideshow() {
        if (slideshowContainer) {
            slideshowContainer.remove();
            slideshowContainer = null;
        }
        stopAutoPlay();
        document.removeEventListener('keydown', handleKeyPress);
    }

    function createSlideshowContainer() {
        // 如果容器已存在，先移除
        if (slideshowContainer) slideshowContainer.remove();

        // 创建容器
        slideshowContainer = document.createElement('div');
        slideshowContainer.id = 'chrome-slideshow-container';
        
        // 创建图片显示区域
        const imgDisplay = document.createElement('div');
        imgDisplay.className = 'slideshow-display';
        const imgElement = document.createElement('img');
        imgElement.id = 'slideshow-current-img';
        imgDisplay.appendChild(imgElement);

        // 创建控制栏
        const controls = document.createElement('div');
        controls.className = 'slideshow-controls';
        controls.innerHTML = `
            <button id="prevBtn">◀ 上一张</button>
            <button id="playPauseBtn">⏸ 暂停</button>
            <button id="nextBtn">下一张 ▶</button>
            <button id="saveBtn" title="保存当前图片 (S)">💾 保存</button>
            <span id="counter">1 / ${allImages.length}</span>
        `;

        // 组装容器
        slideshowContainer.appendChild(imgDisplay);
        slideshowContainer.appendChild(controls);
        document.body.appendChild(slideshowContainer);

        // 绑定控制按钮事件
        document.getElementById('prevBtn').addEventListener('click', showPreviousImage);
        document.getElementById('nextBtn').addEventListener('click', showNextImage);
        document.getElementById('playPauseBtn').addEventListener('click', togglePlayPause);
        document.getElementById('saveBtn').addEventListener('click', saveCurrentImage);
    }

    function showCurrentImage() {
        if (!slideshowContainer || allImages.length === 0) return;
        
        const imgElement = document.getElementById('slideshow-current-img');
        imgElement.src = allImages[currentImageIndex];
        updateCounter();
    }

    function showNextImage() {
        if (settings.order === 'random') {
            currentImageIndex = Math.floor(Math.random() * allImages.length);
        } else {
            currentImageIndex = (currentImageIndex + 1) % allImages.length;
        }
        showCurrentImage();
    }

    function showPreviousImage() {
        if (settings.order === 'random') {
            currentImageIndex = Math.floor(Math.random() * allImages.length);
        } else {
            currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
        }
        showCurrentImage();
    }

    function startAutoPlay() {
        stopAutoPlay();
        slideInterval = setInterval(showNextImage, settings.interval);
        updatePlayPauseButton(true);
    }

    function stopAutoPlay() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
        updatePlayPauseButton(false);
    }

    function togglePlayPause() {
        if (slideInterval) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    }

    function restartInterval() {
        if (slideInterval) {
            stopAutoPlay();
            startAutoPlay();
        }
    }

    function updatePlayPauseButton(isPlaying) {
        const btn = document.getElementById('playPauseBtn');
        if (btn) {
            btn.textContent = isPlaying ? '⏸ 暂停' : '▶ 播放';
        }
    }

    function updateCounter() {
        const counter = document.getElementById('counter');
        if (counter) {
            counter.textContent = `${currentImageIndex + 1} / ${allImages.length}`;
        }
    }

    function saveCurrentImage() {
        const link = document.createElement('a');
        link.href = allImages[currentImageIndex];
        link.download = `slide_image_${currentImageIndex + 1}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function handleKeyPress(event) {
        switch(event.key.toLowerCase()) {
            case 'j':
                event.preventDefault();
                showPreviousImage();
                break;
            case 'k':
                event.preventDefault();
                showNextImage();
                break;
            case 's':
                event.preventDefault();
                saveCurrentImage();
                break;
            case ' ': // 空格键切换播放/暂停
                event.preventDefault();
                togglePlayPause();
                break;
        }
    }
})();
