
var is_ad_playing=false

function scrollDown()
{
    document.documentElement.scrollTo(0, 1080);
}

function scrollBack()
{
    document.documentElement.scrollTo(0, 0);
}

function onAdStart()
{
    console.log("[YtAds] Ad started.");
    setTimeout(scrollDown, 0);
    setTimeout(scrollDown, 250);
    setTimeout(scrollDown, 500);
    setTimeout(scrollDown, 750);
    setTimeout(scrollDown, 1000);
}

function scrollBackSequence()
{
    setTimeout(scrollBack, 0);
    setTimeout(scrollBack, 250);
    setTimeout(scrollBack, 500);
}




const ad_button_names = ["ytp-ad-skip-button-modern", "ytp-ad-skip-button", "ytp-skip-ad-button"];

window.onload = function()
{
    setInterval(function() {
        // Thanks to https://stackoverflow.com/questions/63749340/on-a-youtube-video-page-how-do-i-check-if-the-video-is-currently-playing-an-ad
        if (document.querySelector("div.ad-showing"))
        {
            document.querySelectorAll("video").forEach(function(e) { e.muted = true; })
            if (is_ad_playing == false)
            {
                onAdStart();
            }
            is_ad_playing = true;
            ad_button_names.forEach(element => {
                if (document.getElementsByClassName(element).length>0 && document.getElementsByClassName(element)[0].offsetParent != null) {
                    scrollBackSequence(); // Scroll up so that the skip button is in view
                    var elem = document.getElementsByClassName(element)[0];
                    var rect = elem.getBoundingClientRect();
                    var centerX = rect.x + rect.width / 2;
                    var centerY = rect.y + rect.height / 2;
                    chrome.runtime.sendMessage({x: centerX, y: centerY});
                    console.log("[YtAds] Clicked Ad Skip Button:", element);
                }
            });
        }
        else
        {
            if (is_ad_playing == true)
            {
                console.log("[YtAds] Ad ended.");
                scrollBackSequence(); // Scroll back up again, just in case this ad had no skip button and just ended
            }
            is_ad_playing = false;
        }
    }, 250)
}