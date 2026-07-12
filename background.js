
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
	chrome.debugger.attach({tabId: sender.tab.id}, "1.2", function() {
		var prom = chrome.debugger.sendCommand({tabId: sender.tab.id}, "Input.dispatchMouseEvent",
			{
				type: "mousePressed",
				x: request.x,
				y: request.y,
				button: "left",
				clickCount: 1,
			},
			function(e) {
				chrome.debugger.sendCommand({tabId: sender.tab.id}, "Input.dispatchMouseEvent",
					{
						type: "mouseReleased",
						x: request.x,
						y: request.y,
						button: "left",
						clickCount: 1,
					},
					function(e) {
						chrome.debugger.detach({tabId: sender.tab.id}, function() {console.log("detached"); });
					}
				);
			}
		);
	})
});