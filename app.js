(() => {
  const STAGE_PAD_X = 6;
  const STAGE_PAD_Y = 4;

  const scrollySectionEl = document.getElementById("scrolly-section");
  const scrollExploreBtn = document.getElementById("scroll-explore-btn");
  const stickyLegendEl = document.getElementById("sticky-legend");
  const cardTitleEl = document.getElementById("card-title");
  const chartStageEl = document.getElementById("chart-stage");
  const bubblesLayerEl = document.getElementById("bubbles-layer");
  const axisContainerEl = document.getElementById("axis-container");
  const axisLabelsEl = document.getElementById("axis-labels");
  const scrollyStepsEl = document.getElementById("scrolly-steps");
  const stepDotsEl = document.getElementById("step-dots");
  const toggleLabelsBtn = document.getElementById("toggle-labels-btn");
  const compareLegendEl = document.getElementById("compare-legend");
  const compareGridEl = document.getElementById("compare-grid");
  const sourcesListEl = document.getElementById("sources-list");
  const tooltipEl = document.getElementById("tooltip");

  let activeStepIndex = 0;
  let renderedCardIndex = -1;
  let transitionToken = 0;
  let pendingTimers = [];
  let userLabelsOverride = false;
  let scrollRafPending = false;

  const bubbleMap = new Map();
  const stepEls = [];
  const compareCards = [];

  function clearPendingTimers() {
    for (const id of pendingTimers) {
      clearTimeout(id);
    }
    pendingTimers = [];
  }

  function scheduleTimer(fn, delay, token) {
    const id = setTimeout(() => {
      if (token === transitionToken) {
        fn();
      }
    }, delay);
    pendingTimers.push(id);
    return id;
  }

  function initBubbles() {
    const fragment = document.createDocumentFragment();
    for (const candidate of CANDIDATES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `bubble ${candidate.group === "CGC" ? "group-cgc" : "group-ctu"} is-neutral-white`;
      btn.dataset.id = candidate.id;
      btn.setAttribute("aria-label", `${candidate.district} ${candidate.name}`);

      const inner = document.createElement("span");
      inner.className = "bubble-inner";

      const districtEl = document.createElement("span");
      districtEl.className = "bubble-district";
      districtEl.textContent = candidate.district;

      const nameEl = document.createElement("span");
      nameEl.className = "bubble-name";
      nameEl.textContent = candidate.name;

      inner.appendChild(districtEl);
      inner.appendChild(nameEl);
      btn.appendChild(inner);

      btn.addEventListener("mouseenter", (e) => showTooltip(candidate, e));
      btn.addEventListener("mousemove", (e) => moveTooltip(e));
      btn.addEventListener("mouseleave", hideTooltip);
      btn.addEventListener("focus", () => showTooltipAtEl(candidate, btn));
      btn.addEventListener("blur", hideTooltip);

      bubbleMap.set(candidate.id, {
        el: btn,
        districtEl,
        nameEl,
        candidate
      });
      fragment.appendChild(btn);
    }
    bubblesLayerEl.appendChild(fragment);
  }

  function initSteps() {
    const fragment = document.createDocumentFragment();
    STEPS.forEach((step, index) => {
      const stepEl = document.createElement("div");
      stepEl.className = "step";
      stepEl.id = step.id;
      stepEl.dataset.stepIndex = String(index);
      stepEls.push(stepEl);
      fragment.appendChild(stepEl);
    });
    scrollyStepsEl.appendChild(fragment);
  }

  function initStepDots() {
    const fragment = document.createDocumentFragment();
    STEPS.forEach((step, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "step-dot";
      dot.setAttribute("aria-label", `Jump to section ${index + 1}`);
      dot.addEventListener("click", () => {
        scrollToStep(index);
      });
      fragment.appendChild(dot);
    });
    stepDotsEl.appendChild(fragment);
  }

  function scrollToStep(index) {
    const targetEl = stepEls[index];
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const targetY = window.scrollY + rect.top + 1;
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: "smooth"
    });
  }

  function showTooltip(candidate, event) {
    renderTooltipContent(candidate);
    tooltipEl.hidden = false;
    moveTooltip(event);
  }

  function showTooltipAtEl(candidate, el) {
    renderTooltipContent(candidate);
    tooltipEl.hidden = false;
    const rect = el.getBoundingClientRect();
    positionTooltip(rect.left + rect.width / 2, rect.top);
  }

  function renderTooltipContent(candidate) {
    tooltipEl.innerHTML = `<div class="tooltip-title">${escapeHtml(candidate.district)} &middot; ${escapeHtml(candidate.name)}</div>`;
  }

  function moveTooltip(event) {
    positionTooltip(event.clientX, event.clientY);
  }

  function positionTooltip(clientX, clientY) {
    const pad = 12;
    const rect = tooltipEl.getBoundingClientRect();
    let left = clientX + 14;
    let top = clientY - rect.height - 12;

    if (left + rect.width + pad > window.innerWidth) {
      left = clientX - rect.width - 14;
    }
    if (left < pad) {
      left = pad;
    }
    if (top < pad) {
      top = clientY + 18;
    }

    tooltipEl.style.left = `${left}px`;
    tooltipEl.style.top = `${top}px`;
  }

  function hideTooltip() {
    tooltipEl.hidden = true;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function computeBubbleDiameter(stageWidth, stageHeight, maxCap = 50, checkRoster = true) {
    const maxFromWidth = Math.floor((stageWidth * 0.185) / 2.12);
    const maxFromHeight = Math.floor((stageHeight - 20) / 5.5);
    const maxFromRoster = checkRoster ? Math.floor((stageWidth - 28) / 11.4) : maxCap;
    return Math.max(10, Math.min(maxCap, maxFromWidth, maxFromHeight, maxFromRoster));
  }

  function applyBubbleSizing(diameter) {
    const scale = diameter / 76;
    const districtFont = Math.max(6.2, +(8.8 * scale).toFixed(2));
    const nameFont = Math.max(6.4, +(9.3 * scale).toFixed(2));

    for (const { el, districtEl, nameEl } of bubbleMap.values()) {
      el.style.width = `${diameter}px`;
      el.style.height = `${diameter}px`;
      districtEl.style.fontSize = `${districtFont}px`;
      nameEl.style.fontSize = `${nameFont}px`;
    }
  }

  function getTargetMaxDiameter(step) {
    const showLabels = !step.dotsOnly || userLabelsOverride;
    return showLabels ? 76 : 50;
  }

  function computeRosterPositions(stageWidth, stageHeight, diameter) {
    const positions = new Map();
    const colGap = Math.max(6, Math.round(diameter * 0.22));
    const rowGap = Math.max(10, Math.round(diameter * 0.24));
    const stepX = diameter + colGap;
    const stepY = diameter + rowGap;
    const xCenter = stageWidth / 2;
    const halfCluster = stepY + diameter / 2;
    const yCenter = Math.max(halfCluster + STAGE_PAD_Y, stageHeight * 0.34);

    const rows = [
      CANDIDATES.slice(0, 1),
      CANDIDATES.slice(1, 11),
      CANDIDATES.slice(11, 21)
    ];

    rows.forEach((rowItems, rowIndex) => {
      const cy = yCenter + (rowIndex - 1) * stepY;
      const count = rowItems.length;
      rowItems.forEach((candidate, colIndex) => {
        const cx = xCenter + (colIndex - (count - 1) / 2) * stepX;
        positions.set(candidate.id, clampToStage(cx, cy, diameter, stageWidth, stageHeight, STAGE_PAD_X, STAGE_PAD_Y));
      });
    });

    return positions;
  }

  function computeCardPositions(
    card,
    stageWidth,
    stageHeight,
    diameter,
    padX = STAGE_PAD_X,
    padY = STAGE_PAD_Y,
    axisSide = "top"
  ) {
    const positions = new Map();
    const gap = Math.max(3, Math.round(diameter * 0.12));
    const step = diameter + gap;

    const buckets = new Map();
    for (const candidate of CANDIDATES) {
      const response = card.responses[candidate.id];
      if (!response) continue;
      const posKey = response.position;
      if (!buckets.has(posKey)) {
        buckets.set(posKey, []);
      }
      buckets.get(posKey).push(candidate);
    }

    for (const [posKey, rawItems] of buckets.entries()) {
      const items = [
        ...rawItems.filter((c) => c.group === "CGC"),
        ...rawItems.filter((c) => c.group !== "CGC")
      ];
      const anchorX = (card.anchors[posKey] ?? 0.5) * stageWidth;
      const count = items.length;

      let halfCluster;
      if (card.layoutMode === "two-group") {
        const rows = Math.ceil(count / 3);
        halfCluster = ((rows - 1) * step + diameter) / 2;
      } else if (count <= 4) {
        halfCluster = ((count - 1) * step + diameter) / 2;
      } else {
        const leftCount = Math.ceil(count / 2);
        halfCluster = ((leftCount - 1) * step + diameter) / 2;
      }

      const preferredY =
        axisSide === "center"
          ? stageHeight / 2
          : axisSide === "bottom"
            ? stageHeight * 0.64
            : stageHeight * 0.36;
      const yCenter = Math.max(
        halfCluster + padY,
        Math.min(stageHeight - halfCluster - padY, preferredY)
      );

      if (card.layoutMode === "two-group") {
        const cols = 3;
        const rows = Math.ceil(count / cols);
        items.forEach((candidate, idx) => {
          const row = Math.floor(idx / cols);
          const col = idx % cols;
          const itemsInThisRow = row === rows - 1 ? count - row * cols : cols;
          const cx = anchorX + (col - (itemsInThisRow - 1) / 2) * step;
          const cy = yCenter + (row - (rows - 1) / 2) * step;
          positions.set(candidate.id, clampToStage(cx, cy, diameter, stageWidth, stageHeight, padX, padY));
        });
      } else if (count <= 4) {
        items.forEach((candidate, idx) => {
          const cx = anchorX;
          const cy = yCenter + (idx - (count - 1) / 2) * step;
          positions.set(candidate.id, clampToStage(cx, cy, diameter, stageWidth, stageHeight, padX, padY));
        });
      } else {
        const colOffset = step * 0.54;
        const leftCount = Math.ceil(count / 2);
        const rightCount = Math.floor(count / 2);
        const slots = [];
        for (let i = 0; i < leftCount; i++) {
          slots.push({
            cx: anchorX - colOffset,
            cy: yCenter + (i - (leftCount - 1) / 2) * step
          });
        }
        for (let j = 0; j < rightCount; j++) {
          slots.push({
            cx: anchorX + colOffset,
            cy: yCenter + (j - (rightCount - 1) / 2) * step
          });
        }
        slots.sort((a, b) => a.cy - b.cy || a.cx - b.cx);
        items.forEach((candidate, idx) => {
          const slot = slots[idx];
          positions.set(candidate.id, clampToStage(slot.cx, slot.cy, diameter, stageWidth, stageHeight, padX, padY));
        });
      }
    }

    return positions;
  }

  function clampToStage(cx, cy, diameter, stageWidth, stageHeight, padX, padY) {
    const half = diameter / 2;
    const clampedX = Math.max(half + padX, Math.min(stageWidth - half - padX, cx));
    const clampedY = Math.max(half + padY, Math.min(stageHeight - half - padY, cy));
    return {
      x: clampedX - half,
      y: clampedY - half
    };
  }

  function renderAxisLabels(card) {
    axisLabelsEl.innerHTML = "";
    for (const label of card.axisLabels) {
      const labelEl = document.createElement("div");
      labelEl.className = "axis-label";
      labelEl.style.left = `${label.x * 100}%`;
      labelEl.textContent = label.text;
      axisLabelsEl.appendChild(labelEl);
    }
  }

  function renderStepChrome(stepIndex) {
    const step = STEPS[stepIndex];
    cardTitleEl.textContent = step.headerTitle;
    cardTitleEl.classList.toggle("is-narration", Boolean(step.isNarration));

    stickyLegendEl.classList.toggle("is-hidden-legend", !step.showLegend);
    axisContainerEl.classList.toggle("is-hidden-axis", !step.showAxis);

    const dots = stepDotsEl.querySelectorAll(".step-dot");
    dots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === stepIndex);
    });
  }

  function updateLabelToggleUI(dotsOnlyMode) {
    if (!dotsOnlyMode) {
      toggleLabelsBtn.hidden = true;
      bubblesLayerEl.classList.remove("dots-only");
      return;
    }

    toggleLabelsBtn.hidden = false;
    const labelsVisible = userLabelsOverride;
    bubblesLayerEl.classList.toggle("dots-only", !labelsVisible);
    toggleLabelsBtn.setAttribute("aria-pressed", labelsVisible ? "true" : "false");
    toggleLabelsBtn.textContent = labelsVisible ? "Hide Labels" : "Show Labels";
  }

  function applyCardLayout(
    cardIndex,
    {
      layoutOverride = null,
      neutralWhite = false,
      greyIntroThree = false,
      removeIntroThree = false,
      maxDiameter = 76,
      instant = false
    } = {}
  ) {
    const card = CARDS[cardIndex];
    const stageWidth = chartStageEl.clientWidth;
    const stageHeight = chartStageEl.clientHeight;
    const diameter = Math.max(30, computeBubbleDiameter(stageWidth, stageHeight, maxDiameter, true));

    if (instant) {
      bubblesLayerEl.classList.add("no-motion");
    }

    applyBubbleSizing(diameter);
    const positions =
      layoutOverride === "roster"
        ? computeRosterPositions(stageWidth, stageHeight, diameter)
        : computeCardPositions(card, stageWidth, stageHeight, diameter);

    for (const candidate of CANDIDATES) {
      const { el } = bubbleMap.get(candidate.id);
      const response = card.responses[candidate.id];

      el.classList.toggle("is-neutral-white", neutralWhite);

      if (removeIntroThree && REMOVED_AFTER_INTRO.includes(candidate.id)) {
        el.classList.add("is-grey", "is-fading-out", "is-hidden");
        el.setAttribute("aria-hidden", "true");
        el.tabIndex = -1;
        continue;
      }

      if (!response && layoutOverride !== "roster") {
        el.classList.add("is-fading-out");
        el.setAttribute("aria-hidden", "true");
        el.tabIndex = -1;
        continue;
      }

      el.classList.remove("is-fading-out", "is-hidden");
      el.classList.toggle("is-grey", Boolean(greyIntroThree && REMOVED_AFTER_INTRO.includes(candidate.id)));
      el.removeAttribute("aria-hidden");
      el.tabIndex = 0;

      const coords = positions.get(candidate.id);
      if (coords) {
        el.style.transform = `translate3d(${coords.x}px, ${coords.y}px, 0)`;
      }
    }

    if (instant) {
      void bubblesLayerEl.offsetWidth;
      bubblesLayerEl.classList.remove("no-motion");
    }
  }

  function activateStep(nextIndex, { instant = false } = {}) {
    if (nextIndex < 0 || nextIndex >= STEPS.length) return;
    hideTooltip();

    const prevIndex = activeStepIndex;
    const nextStep = STEPS[nextIndex];
    activeStepIndex = nextIndex;

    clearPendingTimers();
    transitionToken += 1;
    const token = transitionToken;

    bubblesLayerEl.classList.remove("is-slow-intro-transition");
    axisContainerEl.classList.remove("is-slow-intro-transition");

    renderStepChrome(nextIndex);

    if (renderedCardIndex !== nextStep.cardIndex) {
      renderedCardIndex = nextStep.cardIndex;
      renderAxisLabels(CARDS[nextStep.cardIndex]);
    }

    // Choreographed roster -> colored CGC/CTU split (Step 0 -> Step 1)
    if (!instant && prevIndex === 0 && nextIndex === 1) {
      bubblesLayerEl.classList.add("is-slow-intro-transition");
      axisContainerEl.classList.add("is-slow-intro-transition");
      axisContainerEl.classList.add("is-hidden-axis");
      updateLabelToggleUI(false);

      // 1. Color circles their CTU / CGC colors while still in 3-row roster
      applyCardLayout(0, {
        layoutOverride: "roster",
        neutralWhite: false,
        greyIntroThree: false,
        removeIntroThree: false,
        maxDiameter: 76
      });

      // 2. Move circles to CGC (left) and CTU (right) sides and reveal axis
      scheduleTimer(() => {
        axisContainerEl.classList.remove("is-hidden-axis");
        applyCardLayout(0, {
          layoutOverride: null,
          neutralWhite: false,
          greyIntroThree: false,
          removeIntroThree: false,
          maxDiameter: 76
        });
      }, 1150, token);

      scheduleTimer(() => {
        bubblesLayerEl.classList.remove("is-slow-intro-transition");
        axisContainerEl.classList.remove("is-slow-intro-transition");
      }, 2900, token);

      return;
    }

    // Slow reverse transition (Step 1 -> Step 0)
    if (!instant && prevIndex === 1 && nextIndex === 0) {
      bubblesLayerEl.classList.add("is-slow-intro-transition");
      axisContainerEl.classList.add("is-slow-intro-transition");
      scheduleTimer(() => {
        bubblesLayerEl.classList.remove("is-slow-intro-transition");
        axisContainerEl.classList.remove("is-slow-intro-transition");
      }, 1750, token);
    }

    // Choreographed removal of already-grey candidates -> fade to colored dots + shrink on Step 3 (index 3)
    if (!instant && prevIndex < 3 && nextIndex === 3) {
      updateLabelToggleUI(false);
      applyCardLayout(0, {
        layoutOverride: null,
        neutralWhite: false,
        greyIntroThree: true,
        removeIntroThree: false,
        maxDiameter: 76
      });

      const fadeStartDelay = prevIndex === 2 ? 0 : 450;

      // 1. Fade the 3 grey candidates out
      scheduleTimer(() => {
        for (const id of REMOVED_AFTER_INTRO) {
          const item = bubbleMap.get(id);
          if (item) {
            item.el.classList.add("is-fading-out");
          }
        }
      }, fadeStartDelay, token);

      // 2. Remove from dataset, then fade out name & district text into colored dots
      scheduleTimer(() => {
        applyCardLayout(0, {
          layoutOverride: null,
          neutralWhite: false,
          greyIntroThree: true,
          removeIntroThree: true,
          maxDiameter: 76
        });
        updateLabelToggleUI(true);
      }, fadeStartDelay + 480, token);

      // 3. Once text disappears, shrink circles to ~2/3 size
      scheduleTimer(() => {
        applyCardLayout(0, {
          layoutOverride: null,
          neutralWhite: false,
          greyIntroThree: true,
          removeIntroThree: true,
          maxDiameter: getTargetMaxDiameter(nextStep)
        });
      }, fadeStartDelay + 920, token);

      return;
    }

    applyCardLayout(nextStep.cardIndex, {
      layoutOverride: nextStep.layoutOverride,
      neutralWhite: nextStep.neutralWhite,
      greyIntroThree: nextStep.greyIntroThree,
      removeIntroThree: nextStep.removeIntroThree,
      maxDiameter: getTargetMaxDiameter(nextStep),
      instant
    });
    updateLabelToggleUI(nextStep.dotsOnly);
  }

  function initCompareGrid() {
    const fragment = document.createDocumentFragment();

    CARDS.forEach((card) => {
      const cardEl = document.createElement("article");
      cardEl.className = "compare-card";

      const titleEl = document.createElement("h3");
      titleEl.className = "compare-card-title";
      titleEl.textContent = card.title;
      cardEl.appendChild(titleEl);

      const stageEl = document.createElement("div");
      stageEl.className = "compare-stage";

      const dots = [];
      for (const candidate of CANDIDATES) {
        if (!card.responses[candidate.id]) continue;
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `compare-dot ${candidate.group === "CGC" ? "group-cgc" : "group-ctu"}`;
        dot.setAttribute("aria-label", `${candidate.district} ${candidate.name}`);
        dot.addEventListener("mouseenter", (e) => showTooltip(candidate, e));
        dot.addEventListener("mousemove", (e) => moveTooltip(e));
        dot.addEventListener("mouseleave", hideTooltip);
        dot.addEventListener("focus", () => showTooltipAtEl(candidate, dot));
        dot.addEventListener("blur", hideTooltip);
        stageEl.appendChild(dot);
        dots.push({ id: candidate.id, el: dot });
      }
      cardEl.appendChild(stageEl);

      const axisEl = document.createElement("div");
      axisEl.className = "compare-axis";

      const axisLine = document.createElement("div");
      axisLine.className = "compare-axis-line";
      axisEl.appendChild(axisLine);

      const labelsEl = document.createElement("div");
      labelsEl.className = "compare-axis-labels";
      const isFourCol = card.layoutMode === "four-column";

      for (const label of card.axisLabels) {
        const labelEl = document.createElement("div");
        labelEl.className = "compare-axis-label";
        if (isFourCol) {
          labelEl.classList.add("is-four-col");
        } else if (label.key === "left" && card.layoutMode === "spectrum") {
          labelEl.classList.add("align-left");
        } else if (label.key === "right" && card.layoutMode === "spectrum") {
          labelEl.classList.add("align-right");
        }
        labelEl.textContent = label.text;
        labelsEl.appendChild(labelEl);
      }
      axisEl.appendChild(labelsEl);

      cardEl.appendChild(axisEl);

      compareCards.push({ card, stageEl, dots });
      fragment.appendChild(cardEl);
    });

    compareGridEl.appendChild(fragment);
  }

  function initCompareLegendFilter() {
    if (!compareLegendEl || !compareGridEl) return;
    const buttons = compareLegendEl.querySelectorAll(".legend-filter");

    function setHighlight(group) {
      compareGridEl.classList.toggle("highlight-cgc", group === "CGC");
      compareGridEl.classList.toggle("highlight-ctu", group === "CTU");
      buttons.forEach((btn) => {
        btn.classList.toggle("is-highlighted", btn.dataset.group === group);
      });
    }

    buttons.forEach((btn) => {
      const group = btn.dataset.group;
      btn.addEventListener("mouseenter", () => setHighlight(group));
      btn.addEventListener("focus", () => setHighlight(group));
      btn.addEventListener("mouseleave", () => setHighlight(null));
      btn.addEventListener("blur", () => setHighlight(null));
    });
  }

  function initSources() {
    if (!sourcesListEl || typeof SOURCES === "undefined") return;
    const fragment = document.createDocumentFragment();

    for (const item of SOURCES) {
      const li = document.createElement("li");
      li.className = "sources-item";

      const labelText = document.createTextNode(`${item.district} ${item.name}: `);

      const linkEl = document.createElement("a");
      linkEl.className = "sources-link";
      linkEl.href = item.url;
      linkEl.target = "_blank";
      linkEl.rel = "noopener noreferrer";
      linkEl.textContent = item.url;

      li.appendChild(labelText);
      li.appendChild(linkEl);
      fragment.appendChild(li);
    }

    sourcesListEl.appendChild(fragment);
  }

  function layoutCompareGrid() {
    for (const { card, stageEl, dots } of compareCards) {
      const stageWidth = stageEl.clientWidth;
      const stageHeight = stageEl.clientHeight;
      if (!stageWidth || !stageHeight) continue;

      const diameter = Math.max(11, Math.min(16, computeBubbleDiameter(stageWidth, stageHeight, 16, false)));
      const positions = computeCardPositions(card, stageWidth, stageHeight, diameter, 4, 4, "center");

      for (const { id, el } of dots) {
        const coords = positions.get(id);
        if (!coords) continue;
        el.style.width = `${diameter}px`;
        el.style.height = `${diameter}px`;
        el.style.left = `${coords.x}px`;
        el.style.top = `${coords.y}px`;
      }
    }
  }

  function evaluateScrollPosition() {
    scrollRafPending = false;
    if (stepEls.length === 0) return;

    const triggerY = 2;
    let targetIndex = 0;

    for (let i = 0; i < stepEls.length; i++) {
      const rect = stepEls[i].getBoundingClientRect();
      if (rect.top <= triggerY) {
        targetIndex = i;
      } else {
        break;
      }
    }

    if (targetIndex !== activeStepIndex) {
      activateStep(targetIndex);
    }
  }

  function onScroll() {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(evaluateScrollPosition);
    }
  }

  if (scrollExploreBtn && scrollySectionEl) {
    scrollExploreBtn.addEventListener("click", () => {
      const targetY = window.scrollY + scrollySectionEl.getBoundingClientRect().top + 1;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: "smooth"
      });
    });
  }

  toggleLabelsBtn.addEventListener("click", () => {
    userLabelsOverride = !userLabelsOverride;
    const currentStep = STEPS[activeStepIndex];
    updateLabelToggleUI(currentStep.dotsOnly);
    applyCardLayout(currentStep.cardIndex, {
      layoutOverride: currentStep.layoutOverride,
      neutralWhite: currentStep.neutralWhite,
      greyIntroThree: currentStep.greyIntroThree,
      removeIntroThree: currentStep.removeIntroThree,
      maxDiameter: getTargetMaxDiameter(currentStep)
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const step = STEPS[activeStepIndex];
      applyCardLayout(step.cardIndex, {
        layoutOverride: step.layoutOverride,
        neutralWhite: step.neutralWhite,
        greyIntroThree: step.greyIntroThree,
        removeIntroThree: step.removeIntroThree,
        maxDiameter: getTargetMaxDiameter(step),
        instant: true
      });
      layoutCompareGrid();
      evaluateScrollPosition();
    }, 60);
  });

  // Initial setup
  initBubbles();
  initSteps();
  initStepDots();
  initCompareGrid();
  initCompareLegendFilter();
  initSources();
  activateStep(0, { instant: true });
  layoutCompareGrid();
})();
