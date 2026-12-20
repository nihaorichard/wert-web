(function () {
  // ===== MAIN SETTINGS: change only here =====
  var CONFIG = {
    url:   "https://forms.gle/ZHPfQTWzduM6aAM49",
    image: "images/forms-button.png",   // square PNG; overwrite this file to replace it
    x: "20px",     // distance from the LEFT edge
    y: "120px",    // distance from the TOP edge
    size: "96px",  // width = height
    altDe: "Besichtigung anfragen",
    altEn: "Request a viewing",
    newTab: true
  };
  // ============================================

  var isEn = location.pathname.indexOf("/en/") !== -1;
  // base path of the repo, derived from where this script is loaded
  var base = document.currentScript.src.replace(/js\/forms-button\.js.*$/, "");

  var a = document.createElement("a");
  a.href = CONFIG.url;
  if (CONFIG.newTab) { a.target = "_blank"; a.rel = "noopener"; }
  a.style.cssText =
    "position:fixed;z-index:9999;display:block;" +
    "left:" + CONFIG.x + ";top:" + CONFIG.y + ";" +
    "width:" + CONFIG.size + ";height:" + CONFIG.size + ";";

  var img = document.createElement("img");
  img.src = base + CONFIG.image;
  img.alt = isEn ? CONFIG.altEn : CONFIG.altDe;
  img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";

  a.appendChild(img);
  document.body.appendChild(a);
})();
