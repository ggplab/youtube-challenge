// GA4: buildnwrite 기존 속성(G-C90YHHDH29). 보고서에서 호스트 이름(challenge.buildnwrite.com)으로 거른다.
// 수정 링크(?edit=)와 갤러리 링크(?t=)에 토큰이 있어 주소의 쿼리와 해시를 떼고 보낸다.
(function () {
  var ID = "G-C90YHHDH29";
  function strip(u) { try { var x = new URL(u); return x.origin + x.pathname; } catch (e) { return ""; } }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", ID, {
    page_location: strip(location.href),
    page_referrer: document.referrer ? strip(document.referrer) : ""
  });
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.appendChild(s);
})();
