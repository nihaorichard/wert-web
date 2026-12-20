(function () {
  // ===== MAIN SETTINGS: change only here =====
  var CONFIG = {
    url:   "https://forms.gle/ZHPfQTWzduM6aAM49",
    image: "images/forms-button.png",
    margin: "16px",                    // same distance to the right AND bottom
    size: "clamp(64px, 18vmin, 96px)", // scales with screen: min 64px, max 96px
    altDe: "Besichtigung anfragen",
    altEn: "Request a viewing",
    newTab: true
  };
  // ============================================

  var isEn = location.pathname.indexOf("/en/") !== -1;
  var base = document.currentScript.src.replace(/js\/forms-button\.js.*$/, "");

  var a = document.createElement("a");
  a.href = CONFIG.url;
  if (CONFIG.newTab) { a.target = "_blank"; a.rel = "noopener"; }
  a.style.cssText =
    "position:fixed;z-index:9999;display:block;" +
    "right:calc(" + CONFIG.margin + " + env(safe-area-inset-right, 0px));" +
    "bottom:calc(" + CONFIG.margin + " + env(safe-area-inset-bottom, 0px));" +
    "width:" + CONFIG.size + ";height:" + CONFIG.size + ";";

  var img = document.createElement("img");
  img.src = base + CONFIG.image;
  img.alt = isEn ? CONFIG.altEn : CONFIG.altDe;
  img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";

  a.appendChild(img);
  document.body.appendChild(a);
})();
