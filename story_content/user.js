window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
};

// Local prototype for the multilingual Storyline launch screen.
(function addBilingualLaunchInstructions() {
  const instructionsId = 'km-launch-instructions';
  const badgeId = 'km-launch-badge';
  const styleId = 'km-launch-style';
  const badgeSrc = 'story_content/LayeredSecurity_Logo_Badge.png';
  const backgroundSrc = 'story_content/backround-image.webp';
  const translations = [
    ['en-US', 'Choose your language, then press Play.'],
    ['fr-CA', 'Choisissez votre langue, puis appuyez sur le bouton de lecture.'],
  ];

  let launchReady = false;

  function ensureStyle() {
    if (document.getElementById(styleId)) return;
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent =
      'body.km-launch-active .mobile-start-overlay.shown{' +
        'background-color:#282828;' +
        'background-image:url("' + backgroundSrc + '");' +
        'background-repeat:no-repeat;background-position:center center;' +
        'background-size:cover;' +
      '}' +
      'body.km-launch-active .mobile-start-overlay.shown::before{' +
        'content:"";position:absolute;inset:0;z-index:0;' +
        'background:rgba(0,0,0,0.8);pointer-events:none;' +
      '}' +
      'body.km-launch-active .mobile-start-overlay.shown > *{' +
        'position:relative;z-index:1;' +
      '}' +
      '#' + badgeId + '{' +
        'display:block;width:min(140px,28vw);height:auto;margin:8px auto 10px;' +
        'pointer-events:none;' +
      '}' +
      '#km-launch-instructions{' +
        'position:absolute;bottom:calc(100% + 6px);left:50%;transform:translateX(-50%);' +
        'width:min(540px,calc(100vw - 32px));color:#fff;text-align:center;' +
        'font:normal 16px/1.4 Lato,Arial,sans-serif;pointer-events:none;' +
      '}' +
      '#km-launch-instructions p{margin:0;}' +
      '#km-launch-instructions p + p{margin-top:4px;}' +
      '.mobile-start-course-title.multi-lang.km-launch-with-instructions{gap:0;}' +
      '.km-launch-with-instructions > #' + badgeId + '{' +
        'flex-shrink:0;margin:4px auto 8px;' +
      '}' +
      '.km-launch-with-instructions > #km-launch-instructions{' +
        'position:static;transform:none;flex-shrink:0;margin:0 0 10px;' +
      '}';
    document.head.append(style);
  }

  function cleanupLaunchChrome() {
    document.getElementById(badgeId)?.remove();
    document.getElementById(instructionsId)?.remove();
    document.getElementById(styleId)?.remove();
    document.body.classList.remove('km-launch-active');
    document.querySelector('.km-launch-with-instructions')
      ?.classList.remove('km-launch-with-instructions');
  }

  function isLaunchVisible() {
    return !!document.querySelector('.mobile-start-overlay.shown .start-language-picker select[name="language-picker"]');
  }

  function addInstructions() {
    if (!isLaunchVisible()) {
      if (launchReady) {
        cleanupLaunchChrome();
        launchReady = false;
      }
      return;
    }

    const picker = document.querySelector('.start-language-picker');
    const select = picker?.querySelector('select[name="language-picker"]');
    if (!select) return;
    if (document.getElementById(instructionsId)) return;

    ensureStyle();
    document.body.classList.add('km-launch-active');

    const badge = document.createElement('img');
    badge.id = badgeId;
    badge.src = badgeSrc;
    badge.alt = 'Certified Layered Security Specialist';

    const instructions = document.createElement('div');
    instructions.id = instructionsId;
    for (const [language, text] of translations) {
      const line = document.createElement('p');
      line.lang = language;
      line.textContent = text;
      instructions.append(line);
    }

    const titleGroup = picker.parentElement;
    if (titleGroup.matches('.mobile-start-course-title.multi-lang')) {
      titleGroup.classList.add('km-launch-with-instructions');
      picker.before(badge, instructions);
    } else {
      picker.prepend(badge, instructions);
    }

    const descriptionIds = select.getAttribute('aria-describedby');
    select.setAttribute(
      'aria-describedby',
      [descriptionIds, instructionsId].filter(Boolean).join(' ')
    );
    launchReady = true;
  }

  const observer = new MutationObserver(addInstructions);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'style'],
  });
  addInstructions();
})();
