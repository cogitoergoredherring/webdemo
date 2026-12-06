(() => {
  const GAME_URL = "https://cogitoergoredherring.github.io/webdemo/";

  const canvas = document.querySelector("canvas");
  const stage = canvas?.closest(
    ".stage_stage_yEvd4"
  );

  if (!stage) {
    console.error("Stage not found!");
    return;
  }

  const iframe = document.createElement("iframe");
  iframe.src = GAME_URL;
  iframe.allowFullscreen = true;
  iframe.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;border:0";

  stage.style.position = "relative";
  stage.replaceChildren(iframe);
})();