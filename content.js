(function() {
    let slideshowContainer = null;
    let currentImageIndex = 0;
    let allImages = [];
    let imageLinks = {}; // 图片src到链接的映射
    let imageSet = new Set(); // 用于去重
    let slideInterval = null;
    let slideshowActive = false;
    let imageObserver = null; // MutationObserver 实例
    let settings = {
        interval: 3000,
        order: 'sequential'
    };

    // 页面加载时检查是否需要自动启动幻灯片
    checkAutoStart();

    // 页面加载时添加全局键盘监听（使用捕获阶段，优先于Vimium等扩展）
    document.addEventListener('keydown', handleKeyPress, true);

    // 检查是否需要自动启动（从其他页面跳转过来）
    function checkAutoStart() {
        chrome.storage.local.get(['picflowAutoStart'], function(data) {
            if (data.picflowAutoStart) {
                // 清除标记
                chrome.storage.local.remove(['picflowAutoStart']);
                // 延迟启动，等待页面加载
                setTimeout(() => {
                    chrome.storage.sync.get(['interval', 'order'], function(syncData) {
                        settings.interval = (syncData.interval || 3) * 1000;
                        settings.order = syncData.order || 'sequential';
                        startSlideshow();
                    });
                }, 1500);
            }
        });
    }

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

    // 检查图片是否有效（足够大）
    function isValidImage(img) {
        return img.width > 50 && img.height > 50 && img.src && !imageSet.has(img.src);
    }

    // 检查URL是否是图片资源
    function isImageUrl(url) {
        if (!url) return false;
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg', '.ico'];
        const lowerUrl = url.toLowerCase().split('?')[0]; // 去掉查询参数
        return imageExtensions.some(ext => lowerUrl.endsWith(ext));
    }

    // 添加新图片到幻灯片
    function addImageToSlideshow(src, link = null) {
        if (!imageSet.has(src)) {
            imageSet.add(src);
            allImages.push(src);
            if (link) {
                imageLinks[src] = link;
            }
            updateCounter();
        }
    }

    // 收集页面所有图片
    function collectImages() {
        document.querySelectorAll('img').forEach(img => {
            if (isValidImage(img)) {
                // 查找图片的父级链接
                const parentLink = img.closest('a');
                const link = parentLink ? parentLink.href : null;
                addImageToSlideshow(img.src, link);
            }
        });
    }

    // 开始监听新加载的图片
    function startImageObserver() {
        if (imageObserver) return;

        imageObserver = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                // 检查新添加的节点
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        // 如果是图片元素
                        if (node.tagName === 'IMG') {
                            checkAndAddImage(node);
                        }
                        // 如果是其他元素，检查其内部的图片
                        node.querySelectorAll && node.querySelectorAll('img').forEach(img => {
                            checkAndAddImage(img);
                        });
                    }
                });

                // 检查属性变化（src变化）
                if (mutation.type === 'attributes' &&
                    mutation.attributeName === 'src' &&
                    mutation.target.tagName === 'IMG') {
                    checkAndAddImage(mutation.target);
                }
            });
        });

        // 监听整个文档的变化
        imageObserver.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['src']
        });
    }

    // 检查并添加图片
    function checkAndAddImage(img) {
        if (!slideshowActive) return;

        // 如果图片还没加载完，等待加载
        if (!img.complete) {
            img.addEventListener('load', function onLoad() {
                img.removeEventListener('load', onLoad);
                if (isValidImage(img)) {
                    const parentLink = img.closest('a');
                    const link = parentLink ? parentLink.href : null;
                    addImageToSlideshow(img.src, link);
                }
            });
        } else if (isValidImage(img)) {
            const parentLink = img.closest('a');
            const link = parentLink ? parentLink.href : null;
            addImageToSlideshow(img.src, link);
        }
    }

    // 停止监听
    function stopImageObserver() {
        if (imageObserver) {
            imageObserver.disconnect();
            imageObserver = null;
        }
    }

    // 跳转到当前图片的链接页面
    function followCurrentImageLink() {
        if (allImages.length === 0) return;

        const currentSrc = allImages[currentImageIndex];
        const link = imageLinks[currentSrc];

        if (!link) return; // 没有链接
        if (link === window.location.href) return; // 同一页面
        if (isImageUrl(link)) return; // 是图片资源，不跳转

        // 设置标记，让新页面自动启动幻灯片
        chrome.storage.local.set({ picflowAutoStart: true }, function() {
            window.location.href = link;
        });
    }

    function startSlideshow() {
        // 重置状态
        allImages = [];
        imageLinks = {};
        imageSet.clear();

        // 收集页面所有图片
        collectImages();

        if (allImages.length === 0) {
            return;
        }

        slideshowActive = true;
        currentImageIndex = 0;
        createSlideshowContainer();
        showCurrentImage();
        startAutoPlay();

        // 开始监听新加载的图片
        startImageObserver();
    }

    function stopSlideshow() {
        // 停止监听新图片
        stopImageObserver();

        if (slideshowContainer) {
            slideshowContainer.remove();
            slideshowContainer = null;
        }

        // 恢复页面原有内容
        document.body.style.overflow = '';
        Array.from(document.body.children).forEach(child => {
            if (child.dataset.slideshowHidden !== undefined) {
                child.style.display = child.dataset.slideshowHidden || '';
                delete child.dataset.slideshowHidden;
            }
        });

        stopAutoPlay();
        slideshowActive = false;

        // 清空图片集合
        allImages = [];
        imageLinks = {};
        imageSet.clear();
    }

    function createSlideshowContainer() {
        // 如果容器已存在，先移除
        if (slideshowContainer) slideshowContainer.remove();

        // 隐藏页面原有内容
        document.body.style.overflow = 'hidden';
        Array.from(document.body.children).forEach(child => {
            if (child.id !== 'chrome-slideshow-container') {
                child.dataset.slideshowHidden = child.style.display;
                child.style.display = 'none';
            }
        });

        // 创建容器
        slideshowContainer = document.createElement('div');
        slideshowContainer.id = 'chrome-slideshow-container';

        // 创建图片显示区域
        const imgDisplay = document.createElement('div');
        imgDisplay.className = 'slideshow-display';
        const imgElement = document.createElement('img');
        imgElement.id = 'slideshow-current-img';
        imgDisplay.appendChild(imgElement);

        // 创建计数器（右上角显示）
        const counter = document.createElement('div');
        counter.id = 'slideshow-counter';
        counter.textContent = `1 / ${allImages.length}`;

        // 组装容器
        slideshowContainer.appendChild(imgDisplay);
        slideshowContainer.appendChild(counter);
        document.body.appendChild(slideshowContainer);
    }

    function showCurrentImage() {
        if (!slideshowContainer || allImages.length === 0) return;

        // 确保索引在有效范围内
        if (currentImageIndex >= allImages.length) {
            currentImageIndex = allImages.length - 1;
        }
        if (currentImageIndex < 0) {
            currentImageIndex = 0;
        }

        const imgElement = document.getElementById('slideshow-current-img');
        imgElement.src = allImages[currentImageIndex];
        updateCounter();
    }

    function showNextImage() {
        if (allImages.length === 0) return;

        if (settings.order === 'random') {
            currentImageIndex = Math.floor(Math.random() * allImages.length);
        } else {
            currentImageIndex = (currentImageIndex + 1) % allImages.length;
        }
        showCurrentImage();
    }

    function showPreviousImage() {
        if (allImages.length === 0) return;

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
        updateCounter();
    }

    function stopAutoPlay() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
        updateCounter();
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

    function updateCounter() {
        const counter = document.getElementById('slideshow-counter');
        if (counter) {
            const status = slideInterval ? '▶' : '⏸';
            counter.textContent = `${status} ${currentImageIndex + 1} / ${allImages.length}`;
        }
    }

    function saveCurrentImage() {
        if (allImages.length === 0) return;

        const link = document.createElement('a');
        link.href = allImages[currentImageIndex];
        link.download = `picflow_${currentImageIndex + 1}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function handleKeyPress(event) {
        // 忽略输入框中的按键
        if (event.target.tagName === 'INPUT' ||
            event.target.tagName === 'TEXTAREA' ||
            event.target.isContentEditable) {
            return;
        }

        // 幻灯片未激活时，只响应A键
        if (!slideshowActive) {
            if (event.key === 'a' || event.key === 'A') {
                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();
                // 从存储中获取设置
                chrome.storage.sync.get(['interval', 'order'], function(data) {
                    settings.interval = (data.interval || 3) * 1000;
                    settings.order = data.order || 'sequential';
                    startSlideshow();
                });
            }
            return;
        }

        // 幻灯片激活时，阻止所有快捷键传播给其他扩展
        event.stopPropagation();
        event.stopImmediatePropagation();

        switch(event.key) {
            case 'Escape':
                event.preventDefault();
                stopSlideshow();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                showPreviousImage();
                break;
            case 'ArrowRight':
                event.preventDefault();
                showNextImage();
                break;
            case 's':
            case 'S':
                event.preventDefault();
                saveCurrentImage();
                break;
            case ' ': // 空格键切换播放/暂停
                event.preventDefault();
                togglePlayPause();
                break;
            case 'Enter': // 回车键跳转到图片链接页面
                event.preventDefault();
                followCurrentImageLink();
                break;
        }
    }
})();
