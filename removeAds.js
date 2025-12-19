
var is_ad_playing=false

const ad_button_names=["ytp-ad-skip-button-modern","ytp-ad-skip-button", "ytp-skip-ad-button"];

window.onload=function(){
    setInterval(function(){
        //if (document.getElementsByClassName("video-ads").length>0 && document.getElementsByClassName("video-ads")[0].children.length>0){
        //thank you to https://stackoverflow.com/questions/63749340/on-a-youtube-video-page-how-do-i-check-if-the-video-is-currently-playing-an-ad
        if (document.querySelector("div.ad-showing")){
            document.querySelectorAll("video").forEach(function(e) {e.muted=true})
            if (is_ad_playing==false){
                console.log("Ad started.")
                document.documentElement.scrollTo(0,1080)
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,1080)); console.log("Scroll 1")},250)
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,1080)); console.log("Scroll 2")},500)
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,1080)); console.log("Scroll 3")},1000)
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,1080)); console.log("Scroll 4")},3000)
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,1080)); console.log("Scroll 5")},5000)
            }
            //thank you to https://stackoverflow.com/a/22754453
            //Array.from(document.getElementsByClassName("ytp-mute-button")).forEach(function(e) {if (e.title.includes("Unmute")==false) e.click()})
            ad_button_names.forEach(element => {
                if (document.getElementsByClassName(element).length>0 && document.getElementsByClassName(element)[0].offsetParent!=null){
                    document.getElementsByClassName(element)[0].click()
                    console.log("clicked!", element)

                    /*
                    chrome.debugger.sendCommand({tabId: 0}, "Input.dispatchMouseEvent", {type: "mousePressed", "x": 100, "y": 100, "button": "left"}, function(e) {
                        console.log("send command!", e);
                    })
                    chrome.tabs.query(
                        {currentWindow: true, active: true},
                        function(tabArray) {
                            console.log("tabArray", tabArray);
                            let tabId = tabArray[0].id;
                            console.log("Tab id:", tabId);
                            chrome.debugger.sendCommand({tabId: tabId}, "Input.dispatchMouseEvent", MouseEvent(), function() {
                                console.log("send command from tab!");
                            })

                        }
                    )*/

                    //console.log("Ad Skipped.")
                    //Array.from(document.getElementsByClassName("ytp-mute-button")).forEach(function(e) {if (e.title.includes("Unmute")==true) e.click()})
                }
            });
            is_ad_playing=true;
        }
        else
        {
            if (is_ad_playing == true)
            {
                console.log("Ad ended.");
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,0)); console.log("Scroll back 1")},250)
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,0)); console.log("Scroll back 2")},500)
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,0)); console.log("Scroll back 3")},1000)
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,0)); console.log("Scroll back 4")},3000)
                setTimeout(function(){console.log(document.documentElement.scrollTo(0,0)); console.log("Scroll back 5")},5000)
            }
            is_ad_playing=false;
        }
    },250)
}