(function () {
  const seen = new Set();
  const clues = {
    soil: {
      title: "用手摸土",
      say: "土還是濕的，手指按下去會涼涼的。",
      honest: "有人手在盆土裡。請回家用自己的手指按。這張不是在噴水。",
      draw: "../../art/wet-soil.png",
      photo: "../../photos/real-hands-soil.jpg",
      photoAlt: "真的：有人手在盆土裡，不是在噴水"
    },
    pot: {
      title: "看看盆底",
      say: "下面還有水。水太多的時候，根會喘不過氣，葉子就軟掉。",
      honest: "托盤裡還留著水。不是我們家那盆椒草，可是積水就是這樣。",
      draw: "../../art/dry-soil.png",
      photo: "../../photos/real-saucer-water.jpg",
      photoAlt: "真的：青綠塑膠盆，米色托盤裡還留著一層水。不是我們家那盆椒草。",
      extraPhoto: "../../photos/real-drainage.jpg",
      extraAlt: "真的：花盆底鑽了出水孔，水該從這裡流走",
      extraTag: "水該從這裡流走",
      extraHonest: "這是在給花盆鑽出水孔。多餘的水該從這裡流走。"
    },
    place: {
      title: "它站在哪",
      say: "這盆有光。不是躲在沙發後面那種暗。",
      honest: "真的那邊是窗邊有太陽的植物。不是陰暗角落。這次兇手比較不像「太暗」。",
      draw: "../../art/shade-plant.png",
      photo: "../../photos/real-shade.jpg",
      photoAlt: "真的：窗邊有光的植物"
    }
  };

  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.from(document.querySelectorAll(sel)); }

  function show(id) {
    $all(".screen").forEach((el) => el.classList.toggle("on", el.id === id));
    window.scrollTo(0, 0);
    hideToast();
  }

  function hideToast() {
    $all(".toast").forEach((el) => el.classList.remove("on"));
  }

  function toast(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("on");
  }

  function markSeen(key) {
    seen.add(key);
    const card = document.querySelector('[data-clue="' + key + '"]');
    if (card) card.classList.add("seen");
    const go = $("#go-who");
    if (seen.size >= 3) {
      go.disabled = false;
      go.textContent = "那現在要做什麼？";
    } else {
      go.disabled = true;
      go.textContent = "先把三個線索看完（" + seen.size + "/3）";
    }
  }

  function openClue(key) {
    const c = clues[key];
    if (!c) return;
    markSeen(key);
    $("#clue-title").textContent = c.title;
    $("#clue-say").textContent = c.say;
    $("#clue-honest").textContent = c.honest;
    $("#clue-draw").setAttribute("src", c.draw);
    $("#clue-draw").setAttribute("alt", "圖畫：" + c.title);
    $("#clue-photo").setAttribute("src", c.photo);
    $("#clue-photo").setAttribute("alt", c.photoAlt);
    const extra = $("#clue-extra");
    if (extra) {
      if (c.extraPhoto) {
        extra.hidden = false;
        $("#clue-extra-photo").setAttribute("src", c.extraPhoto);
        $("#clue-extra-photo").setAttribute("alt", c.extraAlt);
        $("#clue-extra-tag").textContent = c.extraTag;
        $("#clue-extra-honest").textContent = c.extraHonest;
      } else {
        extra.hidden = true;
      }
    }
    show("screen-clue");
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go]");
    if (t) {
      if (t.hasAttribute("disabled") || t.disabled) return;
      show(t.getAttribute("data-go"));
      return;
    }
    const clue = e.target.closest("[data-clue]");
    if (clue) {
      openClue(clue.getAttribute("data-clue"));
      return;
    }
    const who = e.target.closest("[data-who]");
    if (who) {
      hideToast();
      if (who.getAttribute("data-who") === "wait") {
        show("screen-rule");
      } else {
        toast("who-again");
      }
      return;
    }
    const rule = e.target.closest("[data-rule]");
    if (rule) {
      hideToast();
      if (rule.getAttribute("data-rule") === "ok") {
        show("screen-end");
      } else {
        toast("rule-again");
      }
    }
  });

  show("screen-story");
})();
