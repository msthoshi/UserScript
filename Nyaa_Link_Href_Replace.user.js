// ==UserScript==
// @name         Nyaa Link Href Replace
// @namespace    https://github.com/msthoshi/UserScript
// @version      2026-12-12T16:40:00
// @description  Nyaa Link Href Replace
// @author       Yuyushiki
// @homepageURL  https://github.com/msthoshi/UserScript
// @supportURL   https://github.com/msthoshi/UserScript
// @updateURL    https://github.com/msthoshi/UserScript/raw/main/Nyaa_Link_Href_Replace.user.js
// @downloadURL  https://github.com/msthoshi/UserScript/raw/main/Nyaa_Link_Href_Replace.user.js
// @match        https://sukebei.nyaa.si/view/*
// @icon         https://sukebei.nyaa.si/static/favicon.png
// @grant        none
// ==/UserScript==

(function() {
    var objA, element, objImg, strSrc, strHref;
    objA = document.querySelectorAll('a[href^="https://ouo.io/"]');
    for (element of objA){
        objImg = element.querySelector('img');
        if (objImg){
            strSrc = objImg.src;
            if (strSrc && (/^https\:\/\/i\d\.wp\.com\//).test(strSrc)){
                if (strSrc.indexOf('turboimg.net') >= 0){
                    strHref = strSrc.replace(/^https\:\/\/.+\/(\d+)_([^\/]+)\?ssl=1$/, 'https://www.turboimagehost.com/p/$1/$2.html');
                } else if (strSrc.indexOf('imagehost.website') >= 0){
                    strHref = strSrc.replace(/^https\:\/\/.+\/images\/(.+)\.th\.(.+)\?ssl=1$/, 'https://imagehost.website/images/$1.$2');
                } else if (strSrc.indexOf('xxxwebdlxxx.top') >= 0){
                    strHref = strSrc.replace(/^https\:\/\/i\d\.wp\.com\/xxxwebdlxxx.top\/upload\/small\/([^\?]+)\?ssl=1$/, 'https://xxxwebdlxxx.top/upload/big/$1');
                }
                if (strHref) element.href = strHref;
            }
        }
    }
})();
