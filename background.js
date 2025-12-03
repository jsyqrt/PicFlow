// 插件安装时的初始化
chrome.runtime.onInstalled.addListener(() => {
    console.log('网页图片幻灯片插件已安装');
    // 设置默认配置
    chrome.storage.sync.set({
        slideshowEnabled: false,
        interval: 3000,
        order: 'sequential'
    });
});

// 监听快捷键命令（需要在manifest.json中声明commands权限）
chrome.commands.onCommand.addListener((command) => {
    // 可以在这里处理全局快捷键
    console.log('快捷键触发:', command);
});
