// 插件安装时的初始化
chrome.runtime.onInstalled.addListener(() => {
    console.log('网页图片幻灯片插件已安装');
    // 设置默认配置（interval单位为秒）
    chrome.storage.sync.set({
        interval: 3,
        order: 'sequential'
    });
});
