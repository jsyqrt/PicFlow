document.addEventListener('DOMContentLoaded', function() {
    const toggleBtn = document.getElementById('toggleBtn');
    const intervalInput = document.getElementById('interval');
    const orderSelect = document.getElementById('order');
    const statusDiv = document.getElementById('status');

    // 从存储中加载保存的设置
    chrome.storage.sync.get(['slideshowEnabled', 'interval', 'order'], function(data) {
        const isEnabled = data.slideshowEnabled || false;
        updateUI(isEnabled);
        intervalInput.value = data.interval || 3;
        orderSelect.value = data.order || 'sequential';
    });

    // 切换启用/禁用状态
    toggleBtn.addEventListener('click', function() {
        chrome.storage.sync.get(['slideshowEnabled'], function(data) {
            const newState = !(data.slideshowEnabled || false);
            
            chrome.storage.sync.set({ slideshowEnabled: newState }, function() {
                updateUI(newState);
                // 发送消息给当前标签页的内容脚本
                chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
                    chrome.tabs.sendMessage(tabs[0].id, {
                        action: newState ? 'START_SLIDESHOW' : 'STOP_SLIDESHOW',
                        settings: {
                            interval: parseInt(intervalInput.value) * 1000, // 转换为毫秒
                            order: orderSelect.value
                        }
                    });
                });
            });
        });
    });

    // 当设置变化时，保存并通知内容脚本
    intervalInput.addEventListener('change', saveSettings);
    orderSelect.addEventListener('change', saveSettings);

    function saveSettings() {
        const settings = {
            interval: parseInt(intervalInput.value) * 1000,
            order: orderSelect.value
        };
        chrome.storage.sync.set(settings, function() {
            // 如果幻灯片正在运行，通知更新设置
            chrome.storage.sync.get(['slideshowEnabled'], function(data) {
                if (data.slideshowEnabled) {
                    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
                        chrome.tabs.sendMessage(tabs[0].id, {
                            action: 'UPDATE_SETTINGS',
                            settings: settings
                        });
                    });
                }
            });
        });
    }

    function updateUI(isEnabled) {
        if (isEnabled) {
            toggleBtn.textContent = '关闭幻灯片';
            toggleBtn.classList.remove('off');
            toggleBtn.classList.add('on');
            statusDiv.textContent = '幻灯片已启用';
            statusDiv.className = 'status on';
        } else {
            toggleBtn.textContent = '启用幻灯片';
            toggleBtn.classList.remove('on');
            toggleBtn.classList.add('off');
            statusDiv.textContent = '未启用';
            statusDiv.className = 'status off';
        }
    }
});
