"use strict";
(() => {
  // src/shared/types/lora-types.ts
  var LoraBlockTypes = {
    lora: "lora",
    lycoris: "lycoris",
    Unknown: "Unknown"
  };
  var ModelTypes = {
    SD: "SD",
    SDXL: "SDXL",
    Flux: "Flux",
    Anima: "Anima",
    Unknown: "Unknown"
  };
  var LoraDefineParams = {
    te: "te",
    unet: "unet",
    start: "start",
    stop: "stop",
    step: "step",
    lbw: "lbw",
    lbwe: "lbwe"
  };
  var WeightControllerTypes = {
    TENC: "TEnc",
    UNET: "UNet",
    START: "Start",
    STOP: "Stop",
    LBW: "LBW"
  };

  // src/shared/constants/common-const.ts
  var BASE_MODEL_TYPE = {
    STABLE_DIFFUSION: [
      "BASE",
      "IN00",
      "IN01",
      "IN02",
      "IN03",
      "IN04",
      "IN05",
      "IN06",
      "IN07",
      "IN08",
      "IN09",
      "IN10",
      "IN11",
      "M00",
      "OUT00",
      "OUT01",
      "OUT02",
      "OUT03",
      "OUT04",
      "OUT05",
      "OUT06",
      "OUT07",
      "OUT08",
      "OUT09",
      "OUT10",
      "OUT11"
    ],
    BLACK_FOREST_LABS: [
      "CLIP",
      "T5",
      "IN",
      "D00",
      "D01",
      "D02",
      "D03",
      "D04",
      "D05",
      "D06",
      "D07",
      "D08",
      "D09",
      "D10",
      "D11",
      "D12",
      "D13",
      "D14",
      "D15",
      "D16",
      "D17",
      "D18",
      "S00",
      "S01",
      "S02",
      "S03",
      "S04",
      "S05",
      "S06",
      "S07",
      "S08",
      "S09",
      "S10",
      "S11",
      "S12",
      "S13",
      "S14",
      "S15",
      "S16",
      "S17",
      "S18",
      "S19",
      "S20",
      "S21",
      "S22",
      "S23",
      "S24",
      "S25",
      "S26",
      "S27",
      "S28",
      "S29",
      "S30",
      "S31",
      "S32",
      "S33",
      "S34",
      "S35",
      "S36",
      "S37",
      "OUT"
    ],
    ANIMA: [
      "BASE",
      "TE",
      "B00",
      "B01",
      "B02",
      "B03",
      "B04",
      "B05",
      "B06",
      "B07",
      "B08",
      "B09",
      "B10",
      "B11",
      "B12",
      "B13",
      "B14",
      "B15",
      "B16",
      "B17",
      "B18",
      "B19",
      "B20",
      "B21",
      "B22",
      "B23",
      "B24",
      "B25",
      "B26",
      "B27",
      "OUT"
    ]
  };
  var LBW_BLOCKS = {
    [ModelTypes.SD]: BASE_MODEL_TYPE.STABLE_DIFFUSION,
    [ModelTypes.SDXL]: BASE_MODEL_TYPE.STABLE_DIFFUSION,
    [ModelTypes.Flux]: BASE_MODEL_TYPE.BLACK_FOREST_LABS,
    [ModelTypes.Anima]: BASE_MODEL_TYPE.ANIMA,
    [ModelTypes.Unknown]: []
  };
  var lbwMaskDefine = {
    [ModelTypes.SD]: {
      [LoraBlockTypes.lora]: [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [LoraBlockTypes.lycoris]: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [LoraBlockTypes.Unknown]: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    [ModelTypes.SDXL]: {
      [LoraBlockTypes.lora]: [1, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
      [LoraBlockTypes.lycoris]: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [LoraBlockTypes.Unknown]: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    [ModelTypes.Flux]: {
      [LoraBlockTypes.lora]: [
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ],
      [LoraBlockTypes.lycoris]: [
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ],
      [LoraBlockTypes.Unknown]: [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ]
    },
    [ModelTypes.Anima]: {
      [LoraBlockTypes.lora]: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [LoraBlockTypes.lycoris]: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [LoraBlockTypes.Unknown]: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    [ModelTypes.Unknown]: {
      [LoraBlockTypes.lora]: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [LoraBlockTypes.lycoris]: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [LoraBlockTypes.Unknown]: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    }
  };
  var XYZ_PRESETS = {
    [ModelTypes.SD]: {
      [LoraBlockTypes.lora]: "XYZ(17)",
      [LoraBlockTypes.lycoris]: "XYZ(26)",
      [LoraBlockTypes.Unknown]: "XYZ(26)"
    },
    [ModelTypes.SDXL]: {
      [LoraBlockTypes.lora]: "XYZ(12)",
      [LoraBlockTypes.lycoris]: "XYZ(20)",
      [LoraBlockTypes.Unknown]: "XYZ(26)"
    },
    [ModelTypes.Flux]: {
      [LoraBlockTypes.lora]: "XYZ(19)",
      [LoraBlockTypes.lycoris]: "XYZ(19)",
      [LoraBlockTypes.Unknown]: "XYZ(19)"
    },
    [ModelTypes.Anima]: {
      [LoraBlockTypes.lora]: "XYZ(31)",
      [LoraBlockTypes.lycoris]: "XYZ(31)",
      [LoraBlockTypes.Unknown]: "XYZ(31)"
    },
    [ModelTypes.Unknown]: {
      [LoraBlockTypes.lora]: "XYZ(17)",
      [LoraBlockTypes.lycoris]: "XYZ(26)",
      [LoraBlockTypes.Unknown]: "XYZ(26)"
    }
  };
  var SELECTABLE_MODEL_TYPES = {
    "": ModelTypes.Unknown,
    SD: ModelTypes.SD,
    SDXL: ModelTypes.SDXL,
    Flux: ModelTypes.Flux,
    Anima: ModelTypes.Anima
  };
  var SELECTABLE_LORA_BLOCK_TYPES = {
    "": LoraBlockTypes.Unknown,
    "LoRA(LierLa)": LoraBlockTypes.lora,
    "LyCORIS,etc": LoraBlockTypes.lycoris
  };
  var CARD_NO_IMAGE_PATH = "./file=html/card-no-preview.png";

  // src/shared/manager/config-manager.ts
  var WeightControllerConfig = {
    [WeightControllerTypes.TENC]: {
      min: 0,
      max: 0,
      default: 1,
      step: 0.5
    },
    [WeightControllerTypes.UNET]: {
      min: 0,
      max: 0,
      default: 0,
      step: 0.5
    },
    [WeightControllerTypes.START]: {
      min: 0,
      max: 0,
      default: 0,
      step: 1
    },
    [WeightControllerTypes.STOP]: {
      min: 0,
      max: 0,
      default: 0,
      step: 1
    },
    [WeightControllerTypes.LBW]: {
      min: 0,
      max: 0,
      default: 1,
      step: 0.5
    }
  };
  var lbwGroupConfig = {
    [ModelTypes.SD]: {
      [LoraBlockTypes.lora]: [["BASE", "IN01-IN04", "IN05-IN08", "M00", "OUT03-OUT06", "OUT07-OUT11"]],
      [LoraBlockTypes.lycoris]: [["BASE", "IN00-IN05", "IN06-IN11", "M00", "OUT00-OUT05", "OUT06-OUT11"]],
      [LoraBlockTypes.Unknown]: [[]]
    },
    [ModelTypes.SDXL]: {
      [LoraBlockTypes.lora]: [["BASE", "IN04-IN08", "M00", "OUT00-OUT05"]],
      [LoraBlockTypes.lycoris]: [["BASE", "IN00-IN03", "IN04-IN08", "M00", "OUT00-OUT03", "OUT04-OUT08"]],
      [LoraBlockTypes.Unknown]: [[]]
    },
    [ModelTypes.Flux]: {
      [LoraBlockTypes.lora]: [["CLIP", "T5", "IN", "OUT"], ["D00-D18"], ["S00-S18"], ["S19-S37"]],
      [LoraBlockTypes.lycoris]: [["CLIP", "T5", "IN", "OUT"], ["D00-D18"], ["S00-S18"], ["S19-S37"]],
      [LoraBlockTypes.Unknown]: [[]]
    },
    [ModelTypes.Anima]: {
      [LoraBlockTypes.lora]: [["BASE", "TE", "OUT"], ["B00-B13"], ["B14-B27"]],
      [LoraBlockTypes.lycoris]: [["BASE", "TE", "OUT"], ["B00-B13"], ["B14-B27"]],
      [LoraBlockTypes.Unknown]: [[]]
    },
    [ModelTypes.Unknown]: {
      [LoraBlockTypes.lora]: [[]],
      [LoraBlockTypes.lycoris]: [[]],
      [LoraBlockTypes.Unknown]: [[]]
    }
  };
  function initialize() {
    const optBlockPattern = /((BASE|MID|M00|CLIP|T5|(IN|OUT|D|S)[0-9]{2}(-(IN|OUT|D|S)[0-9]{2})?) *(, *|$))+/;
    for (const modelType of Object.values(SELECTABLE_MODEL_TYPES)) {
      if (modelType === ModelTypes.Unknown || modelType === ModelTypes.Flux || modelType === ModelTypes.Anima) continue;
      for (const loraBlockType of Object.values(SELECTABLE_LORA_BLOCK_TYPES)) {
        if (loraBlockType === LoraBlockTypes.Unknown) continue;
        try {
          let optBlockPoints = opts[`weight_helper_LBW_${modelType}_${loraBlockType}_block_points`];
          optBlockPoints = optBlockPoints.replace("MID", "M00");
          if (optBlockPattern.exec(optBlockPoints)) {
            const blockPoints = optBlockPoints.split(",").map((v2) => {
              return v2.trim().replace(/\d+/g, (match) => match.length === 1 ? `0${match}` : match);
            });
            lbwGroupConfig[modelType][loraBlockType] = [blockPoints];
          }
        } catch (e2) {
          console.warn(`${modelType}_${loraBlockType} block definition format is invalid.`, e2);
        }
      }
    }
    for (const k2 of [WeightControllerTypes.TENC, WeightControllerTypes.UNET, WeightControllerTypes.LBW]) {
      WeightControllerConfig[k2].min = +opts[`weight_helper_${k2}_min`];
      WeightControllerConfig[k2].max = +opts[`weight_helper_${k2}_max`];
      WeightControllerConfig[k2].step = +opts[`weight_helper_${k2}_step`];
    }
  }
  function getWeightControllerConfig(type) {
    return WeightControllerConfig[type];
  }
  function getLbwBlocks(selectedModelType) {
    if (selectedModelType in LBW_BLOCKS) {
      return LBW_BLOCKS[selectedModelType];
    }
    return LBW_BLOCKS[ModelTypes.Unknown];
  }
  function getMaskedLbwBlocks(selectedModelType, selectedLoraBlockType) {
    const masks = getLbwMasks(selectedModelType, selectedLoraBlockType);
    return LBW_BLOCKS[selectedModelType || ModelTypes.Unknown].filter((_2, i2) => masks[i2] === 1);
  }
  function getLbwMasks(selectedModelType, selectedLoraBlockType) {
    return lbwMaskDefine[selectedModelType || ModelTypes.Unknown][selectedLoraBlockType || LoraBlockTypes.Unknown];
  }
  function getLbwBlockGroups(selectedModelType, selectedLoraBlockType) {
    return lbwGroupConfig[selectedModelType || ModelTypes.Unknown][selectedLoraBlockType || LoraBlockTypes.Unknown];
  }
  function getXyzLabel(selectedModelType, selectedLoraBlockType) {
    return XYZ_PRESETS[selectedModelType || ModelTypes.Unknown][selectedLoraBlockType || LoraBlockTypes.Unknown];
  }

  // src/shared/manager/history-manager.ts
  var _historiesStore = {};
  var _lockStore = {};
  function getHistories(loraName) {
    return _historiesStore[loraName] ?? [];
  }
  function addHistory(loraName, history) {
    history = {
      loraParams: history.loraParams,
      selectedLoraBlockType: history.selectedLoraBlockType,
      selectedModelType: history.selectedModelType
    };
    if (loraName in _historiesStore) {
      _historiesStore[loraName] = _historiesStore[loraName].filter((h2) => h2.loraParams !== history.loraParams);
      _historiesStore[loraName].push(history);
    } else {
      _historiesStore[loraName] = [history];
    }
  }
  function clearHistories(loraName) {
    if (loraName in _historiesStore) {
      const lockSet = _lockStore[loraName];
      _historiesStore[loraName] = _historiesStore[loraName].filter((h2) => lockSet && lockSet.has(h2.loraParams));
    }
  }
  function addLock(loraName, loraParams) {
    if (loraName in _lockStore) {
      _lockStore[loraName].add(loraParams);
    } else {
      _lockStore[loraName] = /* @__PURE__ */ new Set([loraParams]);
    }
  }
  function removeLock(loraName, loraParams) {
    if (loraName in _lockStore) {
      _lockStore[loraName].delete(loraParams);
    }
  }
  function isLocked(loraName, loraParams) {
    if (loraName in _lockStore) {
      return _lockStore[loraName].has(loraParams);
    }
    return false;
  }
  function storeLocalStorage() {
    localStorage.setItem("wh://histories", JSON.stringify(_historiesStore));
    const lockObj = {};
    for (const key in _lockStore) {
      lockObj[key] = Array.from(_lockStore[key]);
    }
    localStorage.setItem("wh://locks", JSON.stringify(lockObj));
  }
  function loadLocalStorage() {
    const histories = localStorage.getItem("wh://histories");
    if (histories) {
      _historiesStore = JSON.parse(histories);
    }
    const locks = localStorage.getItem("wh://locks");
    if (locks) {
      const lockObj = JSON.parse(locks);
      for (const key in lockObj) {
        _lockStore[key] = new Set(lockObj[key]);
      }
    }
  }

  // src/shared/utils/common-utils.ts
  function getPreset(selectedModelType, selectedLoraBlockType, lbwPresets, weights) {
    const maskedBlockSet = new Set(getMaskedLbwBlocks(selectedModelType, selectedLoraBlockType));
    const weightValue = Object.entries(weights).filter(([key]) => maskedBlockSet.has(key)).map((entries) => entries[1].value).join(",");
    const foundPreset = Object.entries(lbwPresets).find(([, value]) => value === weightValue);
    if (foundPreset) {
      return foundPreset[0];
    }
    return "";
  }
  function withoutPromptAssist(func) {
    let tacActiveInOrg;
    const tacEnabled = typeof window.TAC_CFG !== "undefined" && window.TAC_CFG;
    let pilotOrg;
    const pilotEnabled = typeof window.pilotIsActive !== "undefined" && window.pilotIsActive;
    try {
      if (tacEnabled) {
        tacActiveInOrg = window.TAC_CFG.activeIn.global;
        window.TAC_CFG.activeIn.global = false;
      }
      if (pilotEnabled) {
        pilotOrg = window.pilotIsActive;
        window.pilotIsActive = false;
      }
      func();
    } finally {
      if (tacEnabled) {
        window.TAC_CFG.activeIn.global = tacActiveInOrg;
      }
      if (pilotEnabled) {
        window.pilotIsActive = pilotOrg;
      }
    }
  }

  // src/shared/manager/cache-manager.ts
  var _metadataCacheStore = {};
  var _previewCacheStore = {};
  function getMetadataCache(loraName) {
    return _metadataCacheStore[loraName];
  }
  function setMetadataCache(loraName, cache) {
    _metadataCacheStore[loraName] = {
      metadataState: cache.metadataState,
      selectedLoraBlockType: cache.weightState.selectedLoraBlockType,
      selectedModelType: cache.weightState.selectedModelType,
      usingBlocks: cache.usingBlocks
    };
  }
  function getPreviewCache(loraName) {
    return _previewCacheStore[loraName];
  }
  function setPreviewCache(loraName, cache) {
    _previewCacheStore[loraName] = cache;
  }

  // src/shared/state/current-state.ts
  var _tabId;
  var _editor;
  var _selectionStart;
  var _selectionEnd;
  var _loraDefineString;
  var _lbwPresetsMap = {};
  var _step = 0;
  function getTabId() {
    return _tabId;
  }
  function setTabId(tabId) {
    _tabId = tabId;
  }
  function getEditor() {
    return _editor;
  }
  function setEditor(e2) {
    _editor = e2;
  }
  function getSelectionStart() {
    return _selectionStart;
  }
  function setSelectionStart(selectionStart) {
    _selectionStart = selectionStart;
  }
  function getSelectionEnd() {
    return _selectionEnd;
  }
  function setSelectionEnd(selectionEnd) {
    _selectionEnd = selectionEnd;
  }
  function getLoraDefineString() {
    return _loraDefineString;
  }
  function setLoraDefineString(loraDefineString) {
    _loraDefineString = loraDefineString;
  }
  function getStep() {
    return _step || 0;
  }
  function loadStep(tabId) {
    const tab = gradioApp().querySelector(`div:is([id^='tab_${tabId}'][class*='tabitem'])`);
    const input = tab.querySelector('div:is([id$="_steps"]) input[type=number]');
    _step = +input.value;
  }
  function getLbwPresets(selectedModelType, selectedLoraBlockType) {
    return _lbwPresetsMap[selectedModelType || ModelTypes.Unknown][selectedLoraBlockType || LoraBlockTypes.Unknown];
  }
  function loadLbwPresets(tabId) {
    const tab = gradioApp().querySelector(`div:is([id^='tab_${tabId}'][class*='tabitem'])`);
    const textarea = tab.querySelector("#lbw_ratiospreset textarea");
    const lbwPresetValue = textarea.value ?? "";
    const lbwPresets = lbwPresetValue.split("\n").filter((e2) => e2.trim() !== "");
    const lbwPresetsMap = {};
    for (const modelType of Object.values(ModelTypes)) {
      lbwPresetsMap[modelType] = {};
      for (const loraBlockType of Object.values(LoraBlockTypes)) {
        const lbwPreset = {};
        const lbwPresetValueKey = {};
        lbwPresetsMap[modelType][loraBlockType] = lbwPreset;
        const blockLength = getLbwMasks(modelType, loraBlockType).filter((b2) => b2 == 1).length;
        for (const line of lbwPresets) {
          const kv = line.split(":");
          if (kv.length == 2 && kv[1].split(",").length == blockLength) {
            lbwPreset[kv[0]] = kv[1];
            lbwPresetValueKey[kv[1]] = kv[0];
          }
        }
      }
    }
    _lbwPresetsMap = lbwPresetsMap;
  }

  // src/shared/utils/helper-utils.ts
  var lower = (str) => str.toLowerCase();
  var getDisplayStyle = (visible) => visible ? "" : "display: none";
  var getVisibilityStyle = (visible) => visible ? "" : "visibility: hidden";
  var disabled = (state, blockLabel = void 0) => {
    if (state.uiState.isWaiting) {
      return true;
    }
    switch (blockLabel) {
      case WeightControllerTypes.TENC:
      case WeightControllerTypes.UNET:
      case WeightControllerTypes.START:
      case WeightControllerTypes.STOP:
      case void 0:
        return false;
    }
    return state.usingBlocks !== void 0 && !state.usingBlocks.has(blockLabel);
  };
  function expandRange(patterns) {
    const result = [];
    patterns.split(",").map((b2) => b2.trim()).forEach((pattern) => {
      const match = pattern.match(/^([A-Z]+)(\d+)-\1(\d+)$/);
      if (!match) {
        result.push(pattern);
        return;
      }
      const [, prefix, start, end] = match;
      const startNum = parseInt(start);
      const endNum = parseInt(end);
      let i2 = startNum;
      while (true) {
        result.push(`${prefix}${i2.toString().padStart(2, "0")}`);
        if (i2 == endNum) {
          break;
        }
        i2 += startNum < endNum ? 1 : -1;
      }
    });
    return result;
  }

  // src/shared/utils/editor-utils.ts
  var REGEX = /<(lora|lyco):([^:]+):([^>]+)>/;
  function getLoraDefineFromEditor(e2) {
    const textarea = e2.target;
    if (!opts.weight_helper_enabled) {
      return void 0;
    }
    let selectedText = window.getSelection()?.toString();
    if (selectedText) {
      return void 0;
    }
    const prompt = textarea.value;
    let tmpSelectionStart = textarea.selectionStart;
    const lCar = prompt.lastIndexOf("<", tmpSelectionStart - 1);
    const rCar = prompt.indexOf(">", tmpSelectionStart);
    if (lCar < 0 || rCar < 0) {
      return void 0;
    }
    selectedText = prompt.substring(lCar, rCar + 1);
    if ((selectedText.match(/</g) || []).length != 1 || (selectedText.match(/>/g) || []).length != 1) {
      return void 0;
    }
    tmpSelectionStart = lCar;
    const match = REGEX.exec(selectedText);
    if (match) {
      e2.preventDefault();
      const namespace = match[1].toLowerCase();
      const loraName = match[2];
      const loraParams = match[3];
      const tabId = textarea.closest("[id^='tab_'][class*='tabitem']").id.split("_")[1];
      const selectionStart = tmpSelectionStart + match.index;
      const selectionEnd = selectionStart + match.input.trim().length;
      return {
        tabId,
        textarea,
        selectionStart,
        selectionEnd,
        namespace,
        loraName,
        loraParams,
        top: e2.pageY + 15,
        left: e2.pageX
      };
    }
    return void 0;
  }
  function updateEditor(updatedText) {
    const textarea = getEditor();
    const start = getSelectionStart();
    const end = getSelectionEnd();
    textarea.value = textarea.value.substring(0, start) + updatedText + textarea.value.substring(end);
    setSelectionEnd(start + updatedText.length);
  }
  function updateEditorWithExecCommand(updatedText) {
    withoutPromptAssist(() => {
      const textarea = getEditor();
      const start = getSelectionStart();
      const end = getSelectionEnd();
      textarea.focus();
      textarea.setSelectionRange(start, end);
      document.execCommand("insertText", false, updatedText);
    });
  }
  function getOutputStrings(loraName, weightState) {
    let updatedText = String(weightState.weights[WeightControllerTypes.TENC].value);
    let refIdx = 0;
    let idx = 0;
    for (const keyType of [WeightControllerTypes.UNET]) {
      const weight = weightState.weights[keyType];
      const defVal = getWeightControllerConfig(keyType).default;
      const val = +weight.value;
      if (weight.checkState || weight.checkState === void 0 && val != defVal) {
        if (idx === refIdx) {
          updatedText += `:${val}`;
        } else {
          updatedText += `:${lower(keyType)}=${val}`;
        }
        refIdx++;
      }
      idx++;
    }
    const startDefVal = getWeightControllerConfig(WeightControllerTypes.START).default;
    const startVal = weightState.weights[WeightControllerTypes.START].value;
    const stopDefVal = getWeightControllerConfig(WeightControllerTypes.STOP).default;
    let stopVal = weightState.weights[WeightControllerTypes.STOP].value;
    if (stopVal < 0) {
      stopVal = getWeightControllerConfig(WeightControllerTypes.STOP).default;
    }
    if (startVal != startDefVal && stopVal != stopDefVal) {
      updatedText += `:step=${startVal}-${stopVal}`;
    } else if (startVal != startDefVal) {
      updatedText += `:start=${startVal}`;
    } else if (stopVal != stopDefVal) {
      updatedText += `:stop=${stopVal}`;
    }
    const { selectedModelType, selectedLoraBlockType } = weightState;
    const xyzValue = weightState.xyzMode;
    let updatedTextWithPreset = updatedText;
    if (xyzValue) {
      updatedText += `:lbw=XYZ`;
      updatedTextWithPreset += `:lbw=XYZ`;
    } else if (selectedModelType !== ModelTypes.Unknown) {
      const lbwWeights = getLbwMasks(selectedModelType, selectedLoraBlockType).map((mask, i2) => {
        if (mask === 1) {
          return weightState.weights[getLbwBlocks(selectedModelType)[i2]];
        }
        return void 0;
      }).filter((block) => block !== void 0);
      const lbwDefault = getWeightControllerConfig(WeightControllerTypes.LBW).default;
      if (!lbwWeights.every((weight) => weight.value === lbwDefault)) {
        const lbwValues = lbwWeights.map((weight) => weight.value).join(",");
        updatedText += `:lbw=${lbwValues}`;
        const lbwPresets = getLbwPresets(selectedModelType, selectedLoraBlockType);
        const preset = Object.entries(lbwPresets).find(([, value]) => lbwValues === value);
        if (preset) {
          updatedTextWithPreset += `:lbw=${preset[0]}`;
        } else {
          updatedTextWithPreset += `:lbw=${lbwValues}`;
        }
      }
    }
    if (weightState.lbwe) {
      updatedText += `:lbwe=${weightState.lbwe}`;
      updatedTextWithPreset += `:lbwe=${weightState.lbwe}`;
    }
    return {
      loraParams: updatedText,
      loraDefine: `<lora:${loraName}:${updatedTextWithPreset}>`
    };
  }
  function syncEditorWithState(state, cancel = false) {
    const outputStrings = getOutputStrings(state.loraName, state.weightState);
    if (!opts.weight_helper_using_execCommand) {
      if (cancel) {
        updateEditor(getLoraDefineString());
      }
    } else {
      if (state.srcLoraParams !== outputStrings.loraParams) {
        updateEditorWithExecCommand(outputStrings.loraDefine);
      }
    }
    setMetadataCache(state.loraName, state);
    if (!state.weightState.xyzMode) {
      addHistory(state.loraName, { loraParams: outputStrings.loraParams, ...state.weightState });
    }
    storeLocalStorage();
  }

  // src/shared/state/global-weight-helper-state.ts
  var globalState;
  var stateChangeCallbacks = [];
  var positionChangeCallbacks = [];
  function notifyStateChange() {
    stateChangeCallbacks.forEach((callback) => callback(globalState));
  }
  function notifyPositionChange(pos) {
    positionChangeCallbacks.forEach((callback) => callback(pos));
  }
  function subscribeToStateChanges(callback) {
    stateChangeCallbacks.push(callback);
    return () => {
      const index = stateChangeCallbacks.indexOf(callback);
      if (index > -1) {
        stateChangeCallbacks.splice(index, 1);
      }
    };
  }
  function subscribeToPositionChanges(callback) {
    positionChangeCallbacks.push(callback);
    return () => {
      const index = positionChangeCallbacks.indexOf(callback);
      if (index > -1) {
        positionChangeCallbacks.splice(index, 1);
      }
    };
  }
  function getGlobalState() {
    return globalState;
  }
  function initializeGlobalState(initialState) {
    globalState = initialState;
    notifyStateChange();
  }
  function openContext(payload) {
    globalState = payload;
    notifyStateChange();
  }
  function closeContext(payload) {
    globalState = payload;
    notifyStateChange();
  }
  function setPosition(top, left) {
    notifyPositionChange({ top, left });
  }
  function loadMetadata(payload) {
    const newState = {
      ...globalState,
      metadataState: {
        ...globalState.metadataState,
        algorithm: payload.algorithm || "Unknown",
        baseModel: payload.baseModel || "Unknown",
        modelType: payload.modelType || "Unknown"
      },
      weightState: {
        ...globalState.weightState,
        selectedModelType: payload.selectedModelType,
        weights: payload.weights
      },
      blockGroups: payload.blockGroups,
      lbwPresets: payload.lbwPresets,
      uiState: {
        ...globalState.uiState,
        isWaiting: false
      }
    };
    if (payload.usingBlocks === null) {
      newState.usingBlocks = void 0;
    } else if (payload.usingBlocks) {
      newState.usingBlocks = new Set(payload.usingBlocks);
    }
    globalState = newState;
    notifyStateChange();
  }
  function setWaiting(isWaiting) {
    globalState = {
      ...globalState,
      uiState: {
        ...globalState.uiState,
        isWaiting
      }
    };
    notifyStateChange();
  }
  function setModelInfo(payload) {
    const newState = {
      ...globalState,
      weightState: {
        ...globalState.weightState,
        selectedLoraBlockType: payload.selectedLoraBlockType,
        selectedModelType: payload.selectedModelType,
        weights: payload.weights
      },
      blockGroups: payload.blockGroups,
      lbwPresets: payload.lbwPresets
    };
    if (!opts.weight_helper_using_execCommand) {
      updateEditor(getOutputStrings(newState.loraName, newState.weightState).loraDefine);
    }
    globalState = newState;
    notifyStateChange();
  }
  function toggleXyzMode() {
    const newState = {
      ...globalState,
      weightState: {
        ...globalState.weightState,
        xyzMode: !globalState.weightState.xyzMode
      }
    };
    if (!opts.weight_helper_using_execCommand) {
      updateEditor(getOutputStrings(newState.loraName, newState.weightState).loraDefine);
    }
    globalState = newState;
    notifyStateChange();
  }
  function setPreset(payload) {
    const weightState = {
      ...globalState.weightState,
      weights: {
        ...globalState.weightState.weights,
        ...payload.weights
      }
    };
    const outputStrings = getOutputStrings(globalState.loraName, weightState);
    const locked = isLocked(globalState.loraName, outputStrings.loraParams);
    const newState = {
      ...globalState,
      weightState,
      preset: payload.preset,
      lock: locked
    };
    if (!opts.weight_helper_using_execCommand) {
      updateEditor(outputStrings.loraDefine);
    }
    globalState = newState;
    notifyStateChange();
  }
  function toggleLockStatus() {
    const outputLoraParams = getOutputStrings(globalState.loraName, globalState.weightState).loraParams;
    const locked = isLocked(globalState.loraName, outputLoraParams);
    if (locked) {
      removeLock(globalState.loraName, outputLoraParams);
    } else {
      addLock(globalState.loraName, outputLoraParams);
    }
    globalState = {
      ...globalState,
      lock: !locked
    };
    notifyStateChange();
  }
  function setHistory(payload) {
    const { locked, historyIndex, preset } = payload;
    const { selectedLoraBlockType, selectedModelType, weights, lbwe, xyzMode } = payload.weightState;
    const weightState = {
      ...globalState.weightState,
      weights: {
        ...globalState.weightState.weights,
        ...weights
      },
      selectedLoraBlockType,
      selectedModelType,
      lbwe,
      xyzMode
    };
    const newState = {
      ...globalState,
      historyIndex,
      preset,
      weightState,
      lock: locked
    };
    if (!opts.weight_helper_using_execCommand) {
      updateEditor(getOutputStrings(newState.loraName, newState.weightState).loraDefine);
    }
    globalState = newState;
    notifyStateChange();
  }
  function setHistoryIndex(historyIndex) {
    globalState = {
      ...globalState,
      historyIndex
    };
    notifyStateChange();
  }
  function setWeight(payload) {
    globalState.weightState.xyzMode = false;
    const weights = {
      ...globalState.weightState.weights,
      [payload.block]: {
        ...globalState.weightState.weights[payload.block],
        value: payload.value,
        sliderMin: Math.min(payload.value, globalState.weightState.weights[payload.block].sliderMin),
        sliderMax: Math.max(payload.value, globalState.weightState.weights[payload.block].sliderMax),
        checkState: payload.checkState
      }
    };
    const weightState = {
      ...globalState.weightState,
      weights,
      xyzMode: false
    };
    const outputStrings = getOutputStrings(globalState.loraName, weightState);
    const locked = isLocked(globalState.loraName, outputStrings.loraParams);
    const newState = {
      ...globalState,
      weightState,
      preset: getPreset(globalState.weightState.selectedModelType, globalState.weightState.selectedLoraBlockType, globalState.lbwPresets, weights),
      lock: locked
    };
    if (!opts.weight_helper_using_execCommand) {
      updateEditor(outputStrings.loraDefine);
    }
    globalState = newState;
    notifyStateChange();
  }
  function hideMoreButton() {
    globalState = {
      ...globalState,
      uiState: {
        ...globalState.uiState,
        isMoreButtonVisible: false
      }
    };
    notifyStateChange();
  }
  function clearHistory() {
    clearHistories(globalState.loraName);
    if (!globalState.weightState.xyzMode) {
      addHistory(globalState.loraName, {
        loraParams: getOutputStrings(globalState.loraName, globalState.weightState).loraParams,
        ...globalState.weightState
      });
    }
    const historyIndex = getHistories(globalState.loraName).length - 1;
    globalState = {
      ...globalState,
      historyIndex: historyIndex < 0 ? 0 : historyIndex
    };
    notifyStateChange();
  }
  function loadPreviewData(payload) {
    globalState = {
      ...globalState,
      previewState: payload
    };
    notifyStateChange();
  }
  function setPreviewDescriptionVisible(isVisible) {
    globalState = {
      ...globalState,
      previewState: {
        ...globalState.previewState,
        isDescriptionVisible: isVisible
      }
    };
    notifyStateChange();
  }
  function hideTagInsertButton() {
    globalState = {
      ...globalState,
      previewState: {
        ...globalState.previewState,
        isTagInsertButtonVisible: false
      }
    };
    notifyStateChange();
  }

  // src/shared/utils/state-utils.ts
  function createWeightHelperInitState() {
    const weightHelperProps = {
      loraName: "",
      metadataState: void 0,
      srcLoraParams: "",
      weightState: {
        selectedLoraBlockType: LoraBlockTypes.lora,
        selectedModelType: ModelTypes.SD,
        weights: {},
        lbwe: "",
        xyzMode: false
      },
      blockGroups: [],
      usingBlocks: void 0,
      preset: "",
      lbwPresets: {},
      uiState: {
        isVisible: false,
        scale: 1,
        isMoreButtonVisible: true,
        isWaiting: false
      },
      lock: false,
      historyIndex: 0,
      previewState: {
        modelId: "",
        triggerWords: [],
        negativeTriggerWords: [],
        modelName: "",
        thumbUrl: "",
        hasMetadata: false,
        description: "",
        isDescriptionVisible: false,
        isTagInsertButtonVisible: false
      }
    };
    return weightHelperProps;
  }
  function createWeightHelperState(namespace, loraName, loraParams) {
    let selectedModelType = ModelTypes.Unknown;
    let selectedLoraBlockType = LoraBlockTypes.Unknown;
    const histories = getHistories(loraName);
    if (histories && histories.length > 0) {
      const latest = histories[histories.length - 1];
      selectedModelType = latest.selectedModelType ?? ModelTypes.Unknown;
      selectedLoraBlockType = latest.selectedLoraBlockType ?? LoraBlockTypes.Unknown;
    }
    let metadataState;
    let usingBlocks;
    const metadataCache = getMetadataCache(loraName);
    if (metadataCache) {
      metadataState = metadataCache.metadataState;
      selectedModelType = metadataCache.selectedModelType ?? ModelTypes.Unknown;
      selectedLoraBlockType = metadataCache.selectedLoraBlockType ?? LoraBlockTypes.Unknown;
      usingBlocks = metadataCache.usingBlocks;
    }
    const weightState = createWeightState(namespace, loraParams, selectedModelType, selectedLoraBlockType);
    const lbwPresets = getLbwPresets(weightState.selectedModelType, weightState.selectedLoraBlockType);
    const outputLoraParams = getOutputStrings(loraName, weightState).loraParams;
    let isMoreButtonVisible = false;
    for (const keyType of [WeightControllerTypes.UNET, WeightControllerTypes.START, WeightControllerTypes.STOP]) {
      const weight = weightState.weights[keyType];
      const defVal = getWeightControllerConfig(keyType).default;
      const val = +weight.value;
      if (weight.checkState || weight.checkState === void 0 && val != defVal) {
      } else {
        isMoreButtonVisible = true;
        break;
      }
    }
    return {
      loraName,
      metadataState,
      srcLoraParams: outputLoraParams,
      weightState,
      blockGroups: getLbwBlockGroups(weightState.selectedModelType, weightState.selectedLoraBlockType),
      usingBlocks,
      uiState: {
        isVisible: true,
        scale: opts.weight_helper_context_menu_scale,
        isMoreButtonVisible,
        isWaiting: !metadataState
      },
      previewState: createPreviewState(loraName),
      preset: getPreset(weightState.selectedModelType, weightState.selectedLoraBlockType, lbwPresets, weightState.weights),
      lbwPresets,
      lock: isLocked(loraName, outputLoraParams),
      historyIndex: histories.length - 1
    };
  }
  function createWeightState(namespace, loraParams, modelType, loraBlockType) {
    const loraParamsProps = createLoraParamsState(loraParams, modelType, loraBlockType);
    const { weights, lbwe, xyzMode } = loraParamsProps;
    if (loraBlockType === LoraBlockTypes.Unknown) {
      loraBlockType = namespace === "lora" ? LoraBlockTypes.lora : LoraBlockTypes.lycoris;
    }
    return {
      selectedLoraBlockType: loraBlockType,
      selectedModelType: modelType,
      weights,
      lbwe,
      xyzMode
    };
  }
  function createLoraParamsState(loraParams, modelType, loraBlockType) {
    const loraParamss = loraParams.split(":");
    const loraParamsMap = {};
    for (let i2 = 0; i2 < loraParamss.length; i2++) {
      let key;
      let value;
      if (loraParamss[i2].indexOf("=") >= 0) {
        const keyValue = loraParamss[i2].split("=");
        key = keyValue[0].toLowerCase();
        value = keyValue[1];
      } else {
        key = [LoraDefineParams.te, LoraDefineParams.unet][i2];
        value = loraParamss[i2];
      }
      loraParamsMap[key] = value;
    }
    const loraSdCombination = [];
    for (const modelType2 of Object.values(SELECTABLE_MODEL_TYPES)) {
      for (const loraBlockType2 of Object.values(SELECTABLE_LORA_BLOCK_TYPES)) {
        loraSdCombination.push({
          modelType: modelType2,
          loraBlockType: loraBlockType2,
          presets: getLbwPresets(modelType2, loraBlockType2),
          masks: getLbwMasks(modelType2, loraBlockType2)
        });
      }
    }
    let te = getWeightControllerConfig(WeightControllerTypes.TENC).default;
    let unet = void 0;
    let vStart = getWeightControllerConfig(WeightControllerTypes.START).default;
    let vStop = getWeightControllerConfig(WeightControllerTypes.STOP).default;
    const lbwVals = [];
    let lbwe = "";
    let xyzModeFlag = false;
    Object.entries(loraParamsMap).forEach(([loraParamKey, value]) => {
      switch (loraParamKey) {
        case LoraDefineParams.lbw:
          if (value === "XYZ") {
            xyzModeFlag = true;
            break;
          }
          let blocks = value.split(",");
          for (const loraSd of loraSdCombination) {
            if (blocks.length === 1) {
              if (value in loraSd.presets) {
                blocks = loraSd.presets[value].split(",");
              } else {
                continue;
              }
            }
            if (blocks.length === loraSd.masks.filter((b2) => b2 == 1).length) {
              modelType = loraSd.modelType;
              loraBlockType = loraSd.loraBlockType;
              let refIdx = 0;
              for (const enable of loraSd.masks) {
                if (enable) {
                  lbwVals.push(+blocks[refIdx]);
                  refIdx++;
                } else {
                  lbwVals.push(0);
                }
              }
              break;
            }
          }
          break;
        case LoraDefineParams.step:
          const startStop = value.split("-");
          vStart = Math.round(+startStop[0]);
          vStop = Math.round(+startStop[1]);
          break;
        case LoraDefineParams.lbwe:
          lbwe = value;
          break;
        case LoraDefineParams.te:
          te = +value;
          break;
        case LoraDefineParams.unet:
          unet = +value;
          break;
        case LoraDefineParams.start:
          vStart = Math.round(+value);
          break;
        case LoraDefineParams.stop:
          vStop = Math.round(+value);
          break;
      }
    });
    let useUnet = true;
    if (unet === void 0) {
      unet = getWeightControllerConfig(WeightControllerTypes.UNET).default;
      useUnet = false;
    }
    const lbws = {};
    if (modelType !== ModelTypes.Unknown) {
      const blocks = getLbwBlocks(modelType);
      if (lbwVals.length === 0) {
        for (let i2 = 0; i2 < blocks.length; i2++) {
          lbwVals.push(getWeightControllerConfig(WeightControllerTypes.LBW).default);
        }
      }
      lbwVals.forEach((lbw, i2) => {
        lbws[blocks[i2]] = {
          initValue: lbw,
          value: lbw,
          sliderMin: Math.min(lbw, getWeightControllerConfig(WeightControllerTypes.LBW).min),
          sliderMax: Math.max(lbw, getWeightControllerConfig(WeightControllerTypes.LBW).max)
        };
      });
    }
    return {
      selectedLoraBlockType: loraBlockType,
      selectedModelType: modelType,
      weights: {
        [WeightControllerTypes.TENC]: {
          initValue: te,
          value: te,
          sliderMin: Math.min(te, getWeightControllerConfig(WeightControllerTypes.TENC).min),
          sliderMax: Math.max(te, getWeightControllerConfig(WeightControllerTypes.TENC).max)
        },
        [WeightControllerTypes.UNET]: {
          initValue: unet,
          value: unet,
          sliderMin: Math.min(unet, getWeightControllerConfig(WeightControllerTypes.UNET).min),
          sliderMax: Math.max(unet, getWeightControllerConfig(WeightControllerTypes.UNET).max),
          initCheckState: useUnet,
          checkState: useUnet
        },
        [WeightControllerTypes.START]: {
          initValue: vStart,
          value: vStart,
          sliderMin: Math.min(vStart, getWeightControllerConfig(WeightControllerTypes.START).min),
          sliderMax: Math.max(vStart, getWeightControllerConfig(WeightControllerTypes.START).max)
        },
        [WeightControllerTypes.STOP]: {
          initValue: vStop,
          value: vStop,
          sliderMin: Math.min(vStop, getWeightControllerConfig(WeightControllerTypes.STOP).min),
          sliderMax: Math.max(vStop, getWeightControllerConfig(WeightControllerTypes.STOP).max)
        },
        ...lbws
      },
      lbwe,
      xyzMode: xyzModeFlag
    };
  }
  function createPreviewState(loraName) {
    const previewCache = getPreviewCache(loraName);
    if (previewCache) {
      return previewCache;
    }
    return {
      modelId: "",
      triggerWords: [""],
      negativeTriggerWords: [""],
      modelName: "",
      thumbUrl: CARD_NO_IMAGE_PATH,
      hasMetadata: false,
      description: "",
      isDescriptionVisible: false,
      isTagInsertButtonVisible: false
    };
  }

  // src/shared/manager/api-manager.ts
  var metadataAbortController = null;
  var previewAbortController = null;
  function resetMetadataAbortController() {
    if (metadataAbortController) {
      metadataAbortController.abort();
    }
    metadataAbortController = new AbortController();
    return metadataAbortController;
  }
  function resetPreviewAbortController() {
    if (previewAbortController) {
      previewAbortController.abort();
    }
    previewAbortController = new AbortController();
    return previewAbortController;
  }

  // src/shared/utils/api-utils.ts
  async function fetchMetadata(loraName, force, signal) {
    const res = await fetch(`/whapi/v1/get_metadata?key=${encodeURIComponent(loraName)}&force=${force}`, {
      method: "POST",
      signal
    });
    if (!res.ok) {
      throw new Error(`Failed to set up API endpoints. Please reload the page.: ${res.status}`);
    }
    return await res.json();
  }
  async function fetchPreviewData(loraName, signal) {
    const res = await fetch(`/whapi/v1/get_preview_info?key=${encodeURIComponent(loraName)}`, {
      method: "POST",
      signal
    });
    if (!res.ok) {
      throw new Error(`Failed to set up API endpoints. Please reload the page.: ${res.status}`);
    }
    const json = await res.json();
    return {
      ...json,
      isDescriptionVisible: false,
      isTagInsertButtonVisible: true
    };
  }

  // src/shared/utils/weight-utils.ts
  function mergeWeightsWithGroups(currentWeights, groups) {
    const updatedWeights = { ...currentWeights };
    const allBlocks = [];
    groups.forEach((cols) => {
      cols.forEach((group) => {
        const expandedBlocks = expandRange(group);
        expandedBlocks.forEach((block) => {
          if (!allBlocks.includes(block)) {
            allBlocks.push(block);
          }
        });
      });
    });
    allBlocks.forEach((block) => {
      if (!updatedWeights[block]) {
        updatedWeights[block] = {
          initValue: getWeightControllerConfig(WeightControllerTypes.LBW).default,
          value: getWeightControllerConfig(WeightControllerTypes.LBW).default,
          sliderMin: getWeightControllerConfig(WeightControllerTypes.LBW).min,
          sliderMax: getWeightControllerConfig(WeightControllerTypes.LBW).max
        };
      }
    });
    return updatedWeights;
  }

  // node_modules/lit-html/lit-html.js
  var t = globalThis;
  var i = (t2) => t2;
  var s = t.trustedTypes;
  var e = s ? s.createPolicy("lit-html", { createHTML: (t2) => t2 }) : void 0;
  var h = "$lit$";
  var o = `lit$${Math.random().toFixed(9).slice(2)}$`;
  var n = "?" + o;
  var r = `<${n}>`;
  var l = document;
  var c = () => l.createComment("");
  var a = (t2) => null === t2 || "object" != typeof t2 && "function" != typeof t2;
  var u = Array.isArray;
  var d = (t2) => u(t2) || "function" == typeof t2?.[Symbol.iterator];
  var f = "[ 	\n\f\r]";
  var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
  var _ = /-->/g;
  var m = />/g;
  var p = RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
  var g = /'/g;
  var $ = /"/g;
  var y = /^(?:script|style|textarea|title)$/i;
  var x = (t2) => (i2, ...s2) => ({ _$litType$: t2, strings: i2, values: s2 });
  var b = x(1);
  var w = x(2);
  var T = x(3);
  var E = Symbol.for("lit-noChange");
  var A = Symbol.for("lit-nothing");
  var C = /* @__PURE__ */ new WeakMap();
  var P = l.createTreeWalker(l, 129);
  function V(t2, i2) {
    if (!u(t2) || !t2.hasOwnProperty("raw")) throw Error("invalid template strings array");
    return void 0 !== e ? e.createHTML(i2) : i2;
  }
  var N = (t2, i2) => {
    const s2 = t2.length - 1, e2 = [];
    let n2, l2 = 2 === i2 ? "<svg>" : 3 === i2 ? "<math>" : "", c2 = v;
    for (let i3 = 0; i3 < s2; i3++) {
      const s3 = t2[i3];
      let a2, u2, d2 = -1, f2 = 0;
      for (; f2 < s3.length && (c2.lastIndex = f2, u2 = c2.exec(s3), null !== u2); ) f2 = c2.lastIndex, c2 === v ? "!--" === u2[1] ? c2 = _ : void 0 !== u2[1] ? c2 = m : void 0 !== u2[2] ? (y.test(u2[2]) && (n2 = RegExp("</" + u2[2], "g")), c2 = p) : void 0 !== u2[3] && (c2 = p) : c2 === p ? ">" === u2[0] ? (c2 = n2 ?? v, d2 = -1) : void 0 === u2[1] ? d2 = -2 : (d2 = c2.lastIndex - u2[2].length, a2 = u2[1], c2 = void 0 === u2[3] ? p : '"' === u2[3] ? $ : g) : c2 === $ || c2 === g ? c2 = p : c2 === _ || c2 === m ? c2 = v : (c2 = p, n2 = void 0);
      const x2 = c2 === p && t2[i3 + 1].startsWith("/>") ? " " : "";
      l2 += c2 === v ? s3 + r : d2 >= 0 ? (e2.push(a2), s3.slice(0, d2) + h + s3.slice(d2) + o + x2) : s3 + o + (-2 === d2 ? i3 : x2);
    }
    return [V(t2, l2 + (t2[s2] || "<?>") + (2 === i2 ? "</svg>" : 3 === i2 ? "</math>" : "")), e2];
  };
  var S = class _S {
    constructor({ strings: t2, _$litType$: i2 }, e2) {
      let r2;
      this.parts = [];
      let l2 = 0, a2 = 0;
      const u2 = t2.length - 1, d2 = this.parts, [f2, v2] = N(t2, i2);
      if (this.el = _S.createElement(f2, e2), P.currentNode = this.el.content, 2 === i2 || 3 === i2) {
        const t3 = this.el.content.firstChild;
        t3.replaceWith(...t3.childNodes);
      }
      for (; null !== (r2 = P.nextNode()) && d2.length < u2; ) {
        if (1 === r2.nodeType) {
          if (r2.hasAttributes()) for (const t3 of r2.getAttributeNames()) if (t3.endsWith(h)) {
            const i3 = v2[a2++], s2 = r2.getAttribute(t3).split(o), e3 = /([.?@])?(.*)/.exec(i3);
            d2.push({ type: 1, index: l2, name: e3[2], strings: s2, ctor: "." === e3[1] ? I : "?" === e3[1] ? L : "@" === e3[1] ? z : H }), r2.removeAttribute(t3);
          } else t3.startsWith(o) && (d2.push({ type: 6, index: l2 }), r2.removeAttribute(t3));
          if (y.test(r2.tagName)) {
            const t3 = r2.textContent.split(o), i3 = t3.length - 1;
            if (i3 > 0) {
              r2.textContent = s ? s.emptyScript : "";
              for (let s2 = 0; s2 < i3; s2++) r2.append(t3[s2], c()), P.nextNode(), d2.push({ type: 2, index: ++l2 });
              r2.append(t3[i3], c());
            }
          }
        } else if (8 === r2.nodeType) if (r2.data === n) d2.push({ type: 2, index: l2 });
        else {
          let t3 = -1;
          for (; -1 !== (t3 = r2.data.indexOf(o, t3 + 1)); ) d2.push({ type: 7, index: l2 }), t3 += o.length - 1;
        }
        l2++;
      }
    }
    static createElement(t2, i2) {
      const s2 = l.createElement("template");
      return s2.innerHTML = t2, s2;
    }
  };
  function M(t2, i2, s2 = t2, e2) {
    if (i2 === E) return i2;
    let h2 = void 0 !== e2 ? s2._$Co?.[e2] : s2._$Cl;
    const o2 = a(i2) ? void 0 : i2._$litDirective$;
    return h2?.constructor !== o2 && (h2?._$AO?.(false), void 0 === o2 ? h2 = void 0 : (h2 = new o2(t2), h2._$AT(t2, s2, e2)), void 0 !== e2 ? (s2._$Co ??= [])[e2] = h2 : s2._$Cl = h2), void 0 !== h2 && (i2 = M(t2, h2._$AS(t2, i2.values), h2, e2)), i2;
  }
  var R = class {
    constructor(t2, i2) {
      this._$AV = [], this._$AN = void 0, this._$AD = t2, this._$AM = i2;
    }
    get parentNode() {
      return this._$AM.parentNode;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    u(t2) {
      const { el: { content: i2 }, parts: s2 } = this._$AD, e2 = (t2?.creationScope ?? l).importNode(i2, true);
      P.currentNode = e2;
      let h2 = P.nextNode(), o2 = 0, n2 = 0, r2 = s2[0];
      for (; void 0 !== r2; ) {
        if (o2 === r2.index) {
          let i3;
          2 === r2.type ? i3 = new k(h2, h2.nextSibling, this, t2) : 1 === r2.type ? i3 = new r2.ctor(h2, r2.name, r2.strings, this, t2) : 6 === r2.type && (i3 = new Z(h2, this, t2)), this._$AV.push(i3), r2 = s2[++n2];
        }
        o2 !== r2?.index && (h2 = P.nextNode(), o2++);
      }
      return P.currentNode = l, e2;
    }
    p(t2) {
      let i2 = 0;
      for (const s2 of this._$AV) void 0 !== s2 && (void 0 !== s2.strings ? (s2._$AI(t2, s2, i2), i2 += s2.strings.length - 2) : s2._$AI(t2[i2])), i2++;
    }
  };
  var k = class _k {
    get _$AU() {
      return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t2, i2, s2, e2) {
      this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t2, this._$AB = i2, this._$AM = s2, this.options = e2, this._$Cv = e2?.isConnected ?? true;
    }
    get parentNode() {
      let t2 = this._$AA.parentNode;
      const i2 = this._$AM;
      return void 0 !== i2 && 11 === t2?.nodeType && (t2 = i2.parentNode), t2;
    }
    get startNode() {
      return this._$AA;
    }
    get endNode() {
      return this._$AB;
    }
    _$AI(t2, i2 = this) {
      t2 = M(this, t2, i2), a(t2) ? t2 === A || null == t2 || "" === t2 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t2 !== this._$AH && t2 !== E && this._(t2) : void 0 !== t2._$litType$ ? this.$(t2) : void 0 !== t2.nodeType ? this.T(t2) : d(t2) ? this.k(t2) : this._(t2);
    }
    O(t2) {
      return this._$AA.parentNode.insertBefore(t2, this._$AB);
    }
    T(t2) {
      this._$AH !== t2 && (this._$AR(), this._$AH = this.O(t2));
    }
    _(t2) {
      this._$AH !== A && a(this._$AH) ? this._$AA.nextSibling.data = t2 : this.T(l.createTextNode(t2)), this._$AH = t2;
    }
    $(t2) {
      const { values: i2, _$litType$: s2 } = t2, e2 = "number" == typeof s2 ? this._$AC(t2) : (void 0 === s2.el && (s2.el = S.createElement(V(s2.h, s2.h[0]), this.options)), s2);
      if (this._$AH?._$AD === e2) this._$AH.p(i2);
      else {
        const t3 = new R(e2, this), s3 = t3.u(this.options);
        t3.p(i2), this.T(s3), this._$AH = t3;
      }
    }
    _$AC(t2) {
      let i2 = C.get(t2.strings);
      return void 0 === i2 && C.set(t2.strings, i2 = new S(t2)), i2;
    }
    k(t2) {
      u(this._$AH) || (this._$AH = [], this._$AR());
      const i2 = this._$AH;
      let s2, e2 = 0;
      for (const h2 of t2) e2 === i2.length ? i2.push(s2 = new _k(this.O(c()), this.O(c()), this, this.options)) : s2 = i2[e2], s2._$AI(h2), e2++;
      e2 < i2.length && (this._$AR(s2 && s2._$AB.nextSibling, e2), i2.length = e2);
    }
    _$AR(t2 = this._$AA.nextSibling, s2) {
      for (this._$AP?.(false, true, s2); t2 !== this._$AB; ) {
        const s3 = i(t2).nextSibling;
        i(t2).remove(), t2 = s3;
      }
    }
    setConnected(t2) {
      void 0 === this._$AM && (this._$Cv = t2, this._$AP?.(t2));
    }
  };
  var H = class {
    get tagName() {
      return this.element.tagName;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    constructor(t2, i2, s2, e2, h2) {
      this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t2, this.name = i2, this._$AM = e2, this.options = h2, s2.length > 2 || "" !== s2[0] || "" !== s2[1] ? (this._$AH = Array(s2.length - 1).fill(new String()), this.strings = s2) : this._$AH = A;
    }
    _$AI(t2, i2 = this, s2, e2) {
      const h2 = this.strings;
      let o2 = false;
      if (void 0 === h2) t2 = M(this, t2, i2, 0), o2 = !a(t2) || t2 !== this._$AH && t2 !== E, o2 && (this._$AH = t2);
      else {
        const e3 = t2;
        let n2, r2;
        for (t2 = h2[0], n2 = 0; n2 < h2.length - 1; n2++) r2 = M(this, e3[s2 + n2], i2, n2), r2 === E && (r2 = this._$AH[n2]), o2 ||= !a(r2) || r2 !== this._$AH[n2], r2 === A ? t2 = A : t2 !== A && (t2 += (r2 ?? "") + h2[n2 + 1]), this._$AH[n2] = r2;
      }
      o2 && !e2 && this.j(t2);
    }
    j(t2) {
      t2 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t2 ?? "");
    }
  };
  var I = class extends H {
    constructor() {
      super(...arguments), this.type = 3;
    }
    j(t2) {
      this.element[this.name] = t2 === A ? void 0 : t2;
    }
  };
  var L = class extends H {
    constructor() {
      super(...arguments), this.type = 4;
    }
    j(t2) {
      this.element.toggleAttribute(this.name, !!t2 && t2 !== A);
    }
  };
  var z = class extends H {
    constructor(t2, i2, s2, e2, h2) {
      super(t2, i2, s2, e2, h2), this.type = 5;
    }
    _$AI(t2, i2 = this) {
      if ((t2 = M(this, t2, i2, 0) ?? A) === E) return;
      const s2 = this._$AH, e2 = t2 === A && s2 !== A || t2.capture !== s2.capture || t2.once !== s2.once || t2.passive !== s2.passive, h2 = t2 !== A && (s2 === A || e2);
      e2 && this.element.removeEventListener(this.name, this, s2), h2 && this.element.addEventListener(this.name, this, t2), this._$AH = t2;
    }
    handleEvent(t2) {
      "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t2) : this._$AH.handleEvent(t2);
    }
  };
  var Z = class {
    constructor(t2, i2, s2) {
      this.element = t2, this.type = 6, this._$AN = void 0, this._$AM = i2, this.options = s2;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AI(t2) {
      M(this, t2);
    }
  };
  var B = t.litHtmlPolyfillSupport;
  B?.(S, k), (t.litHtmlVersions ??= []).push("3.3.3");
  var D = (t2, i2, s2) => {
    const e2 = s2?.renderBefore ?? i2;
    let h2 = e2._$litPart$;
    if (void 0 === h2) {
      const t3 = s2?.renderBefore ?? null;
      e2._$litPart$ = h2 = new k(i2.insertBefore(c(), t3), t3, void 0, s2 ?? {});
    }
    return h2._$AI(t2), h2;
  };

  // src/components/sections/common-section.ts
  function createWeightController(label, values) {
    const state = getGlobalState();
    const config = getWeightControllerConfig(label) ?? getWeightControllerConfig(WeightControllerTypes.LBW);
    const handleChangeWeightCheck = (e2) => {
      const target = e2.target;
      setWeight({
        block: label,
        value: state.weightState.weights[label].value,
        checkState: target.checked
      });
    };
    const handleChangeWeightSlider = (e2) => {
      const target = e2.target;
      const value = +target.value / 100;
      let checkState = state.weightState.weights[label].checkState;
      if (checkState !== void 0) {
        checkState = true;
      }
      setWeight({
        block: label,
        value,
        checkState
      });
    };
    const handleChangeWeightNumber = (e2) => {
      const target = e2.target;
      const value = +target.value;
      let checkState = state.weightState.weights[label].checkState;
      if (checkState !== void 0) {
        checkState = true;
      }
      setWeight({
        block: label,
        value,
        checkState
      });
    };
    const weightController = values[label];
    const immediateSliderInput = (e2) => {
      const target = e2.target;
      const raw = +target.value / 100;
      const wrapper = target.parentElement;
      const numberInput = wrapper.querySelector("input.value");
      if (numberInput) numberInput.value = raw.toString();
    };
    const immediateNumberInput = (e2) => {
      const target = e2.target;
      const wrapper = target.parentElement;
      const slider = wrapper.querySelector("input.slider");
      if (!slider) return;
      const raw = +target.value;
      if (isNaN(raw)) return;
      let sliderMin = +slider.min;
      let sliderMax = +slider.max;
      const scaled = Math.round(raw * 100);
      if (scaled < sliderMin) sliderMin = scaled;
      if (scaled > sliderMax) sliderMax = scaled;
      if (sliderMin !== +slider.min) slider.min = String(sliderMin);
      if (sliderMax !== +slider.max) slider.max = String(sliderMax);
      slider.value = String(scaled);
    };
    return b`
        <span>
            <label>${label}</label>
            ${state.weightState.weights[label].checkState !== void 0 ? b`<input type="checkbox" .checked=${state.weightState.weights[label].checkState} @input=${handleChangeWeightCheck} />` : ""}
        </span>
        <div class="f f-c g-4">
            <input
                class="slider"
                type="range"
                .min=${Math.round(weightController.sliderMin * 100)}
                .max=${Math.round(weightController.sliderMax * 100)}
                .step=${Math.round(config.step * 100)}
                .value=${Math.round(weightController.value * 100)}
                ?disabled=${disabled(state, label)}
                @input=${immediateSliderInput}
                @change=${handleChangeWeightSlider}
            />
            <input
                class="value"
                type="number"
                .value=${+weightController.value}
                .step=${config.step}
                ?disabled=${disabled(state, label)}
                @input=${immediateNumberInput}
                @change=${handleChangeWeightNumber}
            />
        </div>
    `;
  }

  // src/components/sections/header-section.ts
  var isDragging = false;
  var offset = { x: 0, y: 0 };
  function createHeaderSection(loraName, lock) {
    const state = getGlobalState();
    const histories = getHistories(state.loraName);
    const handleMouseDown = (e2) => {
      isDragging = true;
      const el = document.getElementById("weight-helper");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      offset = {
        x: e2.clientX - rect.left,
        y: e2.clientY - rect.top
      };
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    };
    const handleMouseMove = (e2) => {
      if (!isDragging) return;
      const x2 = e2.clientX - offset.x + window.scrollX;
      const y2 = e2.clientY - offset.y + window.scrollY;
      setPosition(y2, x2);
    };
    const handleMouseUp = () => {
      isDragging = false;
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
    const handleClearHistory = () => {
      clearHistory();
    };
    const handleToggleLockStatus = () => {
      toggleLockStatus();
    };
    const handlePrevHistory = () => {
      const newIndex = Math.max(0, state.historyIndex - 1);
      const history = histories[newIndex];
      const loraParams = createLoraParamsState(history.loraParams, history.selectedModelType, history.selectedLoraBlockType);
      const locked = isLocked(state.loraName, history.loraParams);
      const preset = getPreset(history.selectedModelType, history.selectedLoraBlockType, state.lbwPresets, loraParams.weights);
      setHistory({ historyIndex: newIndex, weightState: loraParams, locked, preset });
    };
    const handleNextHistory = () => {
      const newIndex = Math.min(histories.length - 1, state.historyIndex + 1);
      const history = histories[newIndex];
      const loraParams = createLoraParamsState(history.loraParams, history.selectedModelType, history.selectedLoraBlockType);
      const locked = isLocked(state.loraName, history.loraParams);
      const preset = getPreset(history.selectedModelType, history.selectedLoraBlockType, state.lbwPresets, loraParams.weights);
      setHistory({ historyIndex: newIndex, weightState: loraParams, locked, preset });
    };
    return b`
        <header @mousedown=${handleMouseDown}>
            <span>
                <span class="lock ${lock ? "like" : "unlike"}" style="${getVisibilityStyle(!state.weightState.xyzMode)}" @click=${handleToggleLockStatus}>
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <path
                            d="M21,10H19V7A7,7,0,0,0,5,7v3H3a1,1,0,0,0-1,1v9a4,4,0,0,0,4,4H18a4,4,0,0,0,4-4V11A1,1,0,0,0,21,10Zm-9,9.5A2.5,2.5,0,1,1,14.5,17,2.5,2.5,0,0,1,12,19.5ZM15,10H9V7a3,3,0,0,1,6,0v3Z"
                        ></path>
                    </svg>
                </span>
                <label class="name">${loraName}</label>
            </span>
            <div class="history" style="${getDisplayStyle(histories.length > 1)}">
                <a class="icon" @click=${handleClearHistory}>clear</a>
                <div class="page">
                    <a class="icon" @click=${handlePrevHistory} style="${getVisibilityStyle(state.historyIndex > 0)}">&lt;</a>
                    <label class="page-label">${state.historyIndex + 1}/${histories.length}</label>
                    <a class="icon" @click=${handleNextHistory} style="${getVisibilityStyle(state.historyIndex < histories.length - 1)}">&gt;</a>
                </div>
            </div>
        </header>
    `;
  }

  // src/components/sections/lbw-section.ts
  function createLbwSection() {
    const state = getGlobalState();
    const { blockGroups, weightState } = state;
    const { selectedModelType, selectedLoraBlockType } = weightState;
    const maskedBlockSet = new Set(getMaskedLbwBlocks(selectedModelType, selectedLoraBlockType));
    return b`
        <div class="lbw-column">
            ${blockGroups.map(
      (cols) => b`
                    <div class="f col g-2" style="display: flex">
                        ${cols.map(
        (group) => b`
                                <div class="border p f g-2 col">
                                    ${expandRange(group).map(
          (blockLabel) => maskedBlockSet.has(blockLabel) && weightState.weights[blockLabel] ? b` <div class="f g-2">${createWeightController(blockLabel, weightState.weights)}</div> ` : ""
        )}
                                </div>
                            `
      )}
                    </div>
                `
    )}
        </div>
    `;
  }

  // src/components/sections/lora-settings-section.ts
  function createLoraSettingsSection() {
    const state = getGlobalState();
    const handleChangeLoraBlockType = (e2) => {
      const target = e2.target;
      const selectedLoraBlockType = target.value;
      const blockGroups = getLbwBlockGroups(state.weightState.selectedModelType, selectedLoraBlockType);
      const lbwPresets = getLbwPresets(state.weightState.selectedModelType, selectedLoraBlockType);
      const weights = mergeWeightsWithGroups(state.weightState.weights, blockGroups);
      setModelInfo({
        selectedLoraBlockType,
        selectedModelType: state.weightState.selectedModelType,
        blockGroups,
        lbwPresets,
        weights
      });
    };
    const handleChangeModelType = (e2) => {
      const target = e2.target;
      const selectedModelType = target.value;
      const blockGroups = getLbwBlockGroups(selectedModelType, state.weightState.selectedLoraBlockType);
      const lbwPresets = getLbwPresets(selectedModelType, state.weightState.selectedLoraBlockType);
      const weights = mergeWeightsWithGroups(state.weightState.weights, blockGroups);
      setModelInfo({
        selectedModelType,
        selectedLoraBlockType: state.weightState.selectedLoraBlockType,
        blockGroups,
        lbwPresets,
        weights
      });
    };
    const handleToggleXyzMode = () => {
      toggleXyzMode();
    };
    const handleApplyPresetWeights = (e2) => {
      const target = e2.target;
      let preset = target.value;
      if (preset === "") {
        preset = state.preset;
        if (preset === "") {
          return;
        }
      }
      const presetValues = getLbwPresets(state.weightState.selectedModelType, state.weightState.selectedLoraBlockType)[preset].split(",").map((v2) => +v2);
      const weights = {};
      const maskedLbwBlocks = getMaskedLbwBlocks(state.weightState.selectedModelType, state.weightState.selectedLoraBlockType);
      maskedLbwBlocks.forEach((block, i2) => {
        weights[block] = {
          initValue: state.weightState.weights[block].initValue,
          value: presetValues[i2],
          sliderMin: Math.min(presetValues[i2], state.weightState.weights[block].sliderMin),
          sliderMax: Math.max(presetValues[i2], state.weightState.weights[block].sliderMax)
        };
      });
      setPreset({
        weights,
        preset: target.value
      });
    };
    return b`
        <div class="f g-2 f-end">
            <select .value="${state.weightState.selectedModelType}" style="flex-grow: 1" ?disabled="${disabled(state)}" @change="${handleChangeModelType}">
                ${Object.entries(SELECTABLE_MODEL_TYPES).map(([name, modelType]) => b` <option value="${modelType}">${name}</option> `)}
            </select>
            <select
                .value="${state.weightState.selectedLoraBlockType}"
                style="flex-grow: 1"
                ?disabled="${disabled(state)}"
                @change="${handleChangeLoraBlockType}"
            >
                ${Object.entries(SELECTABLE_LORA_BLOCK_TYPES).map(([name, loraBlockType]) => b` <option value="${loraBlockType}">${name}</option> `)}
            </select>
        </div>
        <div class="f g-2 f-end">
            <select .value="${state.preset}" style="flex-grow: 1" ?disabled="${disabled(state)}" @change="${handleApplyPresetWeights}">
                <option value=""></option>
                ${Object.keys(state.lbwPresets).map((presetName) => b` <option value="${presetName}">${presetName}</option> `)}
            </select>
            <div class="p f g-2 f-end">
                <div class="f g-2 f-end">
                    <input
                        id="wh:xyz"
                        value="XYZ"
                        type="checkbox"
                        .checked="${state.weightState.xyzMode}"
                        ?disabled="${disabled(state)}"
                        @change="${handleToggleXyzMode}"
                    />
                    <label class="radio-label" for="wh:xyz">
                        ${getXyzLabel(state.weightState.selectedModelType, state.weightState.selectedLoraBlockType)}
                    </label>
                </div>
            </div>
        </div>
    `;
  }

  // src/components/sections/metadata-section.ts
  function createMetadataSection() {
    const state = getGlobalState();
    const handleAnalyzeFull = () => {
      if (state.uiState.isWaiting) {
        return;
      }
      const metadataAbortController2 = resetMetadataAbortController();
      setWaiting(true);
      fetchMetadata(state.loraName, true, metadataAbortController2.signal).then((result) => {
        let selectedModelType = state.weightState.selectedModelType;
        if (!selectedModelType || selectedModelType === ModelTypes.Unknown) {
          selectedModelType = result.modelType ?? ModelTypes.Unknown;
        }
        const blockGroups = getLbwBlockGroups(selectedModelType, state.weightState.selectedLoraBlockType);
        const weights = mergeWeightsWithGroups(state.weightState.weights, blockGroups);
        loadMetadata({
          algorithm: result.algorithm || "Unknown",
          modelType: result.modelType || "Unknown",
          baseModel: result.baseModel || "Unknown",
          selectedModelType,
          usingBlocks: result.usingBlocks,
          blockGroups,
          lbwPresets: getLbwPresets(selectedModelType, state.weightState.selectedLoraBlockType),
          weights
        });
      }).catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Error fetching metadata:", error);
          setWaiting(false);
        }
      });
    };
    return b`
        <span class="metadata">
            <span>
                <span>Model</span>
                <span>${state.metadataState?.modelType || "Unknown"}</span>
            </span>
            <span>
                <span>Base</span>
                <span>${state.metadataState?.baseModel || "Unknown"}</span>
            </span>
            <a class="icon mini svg" @click=${handleAnalyzeFull}>
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 492 492">
                    <g>
                        <path
                            d="M484.08,296.216c-5.1-5.128-11.848-7.936-19.032-7.936H330.516c-14.828,0-26.86,12.036-26.86,26.868v22.796c0,7.168,2.784,14.064,7.884,19.16c5.092,5.088,11.82,8.052,18.976,8.052H366.1c-31.544,30.752-74.928,50.08-120.388,50.08c-71.832,0-136.028-45.596-159.744-113.344c-5.392-15.404-19.972-25.784-36.28-25.784c-4.316,0-8.592,0.708-12.7,2.144c-9.692,3.396-17.48,10.352-21.932,19.596c-4.456,9.248-5.04,19.684-1.648,29.368c34.496,98.54,127.692,164.74,232.144,164.74c64.132,0,123.448-23.948,169.572-67.656v25.22c0,14.836,12.384,27.108,27.224,27.108h22.792c14.84,0,26.86-12.272,26.86-27.108V315.24C492,308.056,489.2,301.304,484.08,296.216z"
                        ></path>
                    </g>
                    <g>
                        <path
                            d="M478.628,164.78C444.132,66.244,350.916,0.044,246.464,0.044c-64.136,0-123.464,23.952-169.588,67.66v-25.22c0-14.832-12.344-27.112-27.184-27.112H26.896C12.06,15.372,0,27.652,0,42.484V176.76c0,7.18,2.824,13.868,7.944,18.964c5.096,5.128,11.86,7.932,19.044,7.932l-0.08,0.06h134.604c14.84,0,26.832-12.028,26.832-26.86v-22.8c0-14.836-11.992-27.216-26.832-27.216h-35.576c31.544-30.752,74.932-50.076,120.392-50.076c71.832,0,136.024,45.596,159.74,113.348c5.392,15.404,19.968,25.78,36.28,25.78c4.32,0,8.588-0.704,12.7-2.144c9.696-3.396,17.48-10.348,21.932-19.596C481.432,184.9,482.02,174.472,478.628,164.78z"
                        ></path>
                    </g>
                </svg>
            </a>
        </span>
    `;
  }

  // src/components/sections/preview-section.ts
  function createPreviewSection(preview) {
    const handleShowMetadata = (e2) => {
      extraNetworksRequestMetadata(e2, "lora", preview.modelName);
    };
    const handleEditMetadata = (e2) => {
      extraNetworksEditUserMetadata(e2, getTabId(), "lora", preview.modelName);
    };
    const handleOpenCivitai = () => {
      window.open(`https://civitai.com/models/${preview.modelId}`, "_blank");
    };
    const handleOpenPreviewDescription = () => {
      setPreviewDescriptionVisible(true);
    };
    const handleClosePreviewDescription = () => {
      setPreviewDescriptionVisible(false);
    };
    const handleInsertTriggerWords = () => {
      const tabId = getTabId();
      let promptTextarea = document.querySelector(`#${tabId}_prompt textarea`);
      let negativeTextarea = document.querySelector(`#${tabId}_neg_prompt textarea`);
      const textarea = getEditor();
      if (textarea === negativeTextarea) {
      } else if (textarea !== promptTextarea) {
        promptTextarea = textarea;
        negativeTextarea = void 0;
      }
      if (!opts.weight_helper_using_execCommand) {
        const insert = () => {
          const zipped = [
            { triggerWords: preview.triggerWords, textarea: promptTextarea },
            { triggerWords: preview.negativeTriggerWords, textarea: negativeTextarea }
          ];
          for (const { triggerWords, textarea: textarea2 } of zipped) {
            if (triggerWords.length > 0 && textarea2) {
              let words = triggerWords.join(", ");
              if (textarea2.value) words = ", " + words;
              textarea2.value += words;
            }
          }
        };
        insert();
      } else {
        const insert = () => {
          const zipped = [
            { triggerWords: preview.triggerWords, textarea: promptTextarea },
            { triggerWords: preview.negativeTriggerWords, textarea: negativeTextarea }
          ];
          for (const { triggerWords, textarea: textarea2 } of zipped) {
            if (triggerWords.length > 0 && textarea2) {
              let words = triggerWords.join(", ");
              if (textarea2.value) words = ", " + words;
              textarea2.focus();
              const eolIndex = textarea2.value.length;
              textarea2.setSelectionRange(eolIndex, eolIndex);
              document.execCommand("insertText", false, words);
            }
          }
        };
        withoutPromptAssist(() => {
          insert();
        });
      }
      hideTagInsertButton();
    };
    const classNames = ["preview-pane", "card"];
    switch (opts.weight_helper_preview_position) {
      case "Bottom Right":
        classNames.push("preview-bottom-right");
        break;
      case "Top Left":
        classNames.push("preview-top-left");
        break;
      case "Bottom Left":
        classNames.push("preview-bottom-left");
        break;
      default:
        classNames.push("preview-top-right");
        break;
    }
    return b`
        <div class="${classNames.join(" ")}" data-name="${preview.modelName}">
            <img class="preview" src="${preview.thumbUrl}" style="height: ${opts.weight_helper_preview_height}px" />
            <div class="action-row button-top" style="${getVisibilityStyle(!preview.isDescriptionVisible)}">
                ${preview.modelName && preview.hasMetadata && typeof extraNetworksRequestMetadata === "function" ? b` <div class="metadata-btn card-btn" title="Show internal metadata" @click="${handleShowMetadata}"></div> ` : ""}
                ${preview.modelName && typeof extraNetworksEditUserMetadata === "function" ? b` <div class="edit-btn card-btn" title="Edit metadata" @click="${handleEditMetadata}"></div> ` : ""}
                ${preview.modelId ? b` <div class="civitai-btn card-btn" title="Open civitai" @click="${handleOpenCivitai}"></div> ` : ""}
                ${preview.triggerWords.length > 0 || preview.negativeTriggerWords.length > 0 ? b`
                          <div
                              class="add-trigger-btn card-btn"
                              title="Add trigger words"
                              @click="${handleInsertTriggerWords}"
                              style="${getDisplayStyle(preview.isTagInsertButtonVisible)}"
                          ></div>
                      ` : ""}
            </div>

            ${preview.description ? b`
                      <div class="action-row button-bottom" style="${getVisibilityStyle(!preview.isDescriptionVisible)}">
                          <div class="card-btn note-btn" @click="${handleOpenPreviewDescription}"></div>
                      </div>
                      <textarea class="description" style="${getVisibilityStyle(preview.isDescriptionVisible)}">
                    ${preview.description}
                </textarea
                      >
                      <div
                          class="card-btn description-close-btn"
                          style="${getVisibilityStyle(preview.isDescriptionVisible)}"
                          @click="${handleClosePreviewDescription}"
                      ></div>
                  ` : ""}
        </div>
    `;
  }

  // src/components/ui-template.ts
  var isEventListenersInitialized = false;
  function createUITemplate() {
    const state = getGlobalState();
    const { uiState, weightState, lock } = state;
    if (!isEventListenersInitialized) {
      setupEventListeners();
      isEventListenersInitialized = true;
    }
    const containerStyle = `transform: scale(${uiState.scale}); ${getDisplayStyle(uiState.isVisible)}`;
    return b`
        <div id="weight-helper" class="${state.uiState.isWaiting ? "waiting" : ""}" style="${containerStyle}">
            ${createHeaderSection(state.loraName, lock)} ${createMetadataSection()}
            ${weightState.weights[WeightControllerTypes.TENC] && b`<section class="border p">${createWeightController(WeightControllerTypes.TENC, weightState.weights)}</section>`}
            ${[WeightControllerTypes.UNET, WeightControllerTypes.START, WeightControllerTypes.STOP].filter((wt) => !!weightState.weights[wt]).map(
      (weightType) => b`<section
                            class="border p"
                            style="${getDisplayStyle(
        !uiState.isMoreButtonVisible || weightState.weights[weightType].initCheckState || weightState.weights[weightType].initValue !== getWeightControllerConfig(weightType).default
      )}"
                        >
                            ${createWeightController(weightType, weightState.weights)}
                        </section>`
    )}

            <button style="${uiState.isMoreButtonVisible ? "" : "display: none"}" ?disabled="${disabled(state)}" @click="${() => hideMoreButton()}">
                show more options
            </button>

            <section class="border p">
                <label>LBW</label>
                <div class="f col g-4 w-fill">${createLoraSettingsSection()} ${createLbwSection()}</div>
            </section>

            ${state.previewState.modelName ? createPreviewSection(state.previewState) : ""}
        </div>
    `;
  }
  function setupEventListeners() {
    const handleClickGenButton = () => {
      const state = getGlobalState();
      if (state.uiState.isVisible) {
        closeWeightHelperContext();
        syncEditorWithState(state);
      }
    };
    const handleRightClickTextarea = (e2) => {
      const state = getGlobalState();
      if (state.uiState.isVisible) {
        e2.preventDefault();
        closeWeightHelperContext();
        syncEditorWithState(state);
        return;
      }
      const loraDefine = getLoraDefineFromEditor(e2);
      if (loraDefine) {
        e2.preventDefault();
        openWeightHelperContext(loraDefine);
      }
    };
    const handleClickAnyware = (e2) => {
      const state = getGlobalState();
      if (state.uiState.isVisible) {
        const contextMenuElement = document.getElementById("weight-helper");
        if (!contextMenuElement) return;
        const tabId = getTabId();
        if (e2) {
          const target = e2.target;
          if (contextMenuElement.contains(target)) return;
          if (target.id === `${tabId}_token_button`) return;
          if (target.id === `${tabId}_lora_edit_user_metadata_button`) return;
          if (target.className === "global-popup-close") return;
          if (target.id.indexOf("_interrupt") > 0) {
            closeWeightHelperContext();
            return;
          }
        }
        closeWeightHelperContext();
        syncEditorWithState(state);
      }
    };
    const handleKeyupAnyware = (e2) => {
      if (e2.key === "Escape") {
        const state = getGlobalState();
        cancelWeightHelperContext(state);
      }
    };
    const genButtons = gradioApp().querySelectorAll("button:is([id*='_generate'])");
    genButtons.forEach((genBtn) => {
      genBtn.addEventListener("click", handleClickGenButton, true);
    });
    const textareas = gradioApp().querySelectorAll("*:is([id*='_toprow'] [id*='_prompt'], .prompt) textarea");
    textareas.forEach((textarea) => {
      textarea.addEventListener("contextmenu", handleRightClickTextarea);
    });
    document.addEventListener("click", handleClickAnyware);
    document.addEventListener("keyup", handleKeyupAnyware);
  }
  var isStateWatchingInitialized = false;
  function renderUI(container) {
    D(createUITemplate(), container);
    if (!isStateWatchingInitialized) {
      subscribeToStateChanges(() => {
        D(createUITemplate(), container);
      });
      subscribeToPositionChanges((pos) => {
        const el = container.querySelector("#weight-helper");
        if (!el) return;
        el.style.top = pos.top + "px";
        el.style.left = pos.left + "px";
      });
      isStateWatchingInitialized = true;
    }
  }
  function openWeightHelperContext(loraDefine) {
    const { tabId, textarea, selectionStart, selectionEnd, namespace, loraName, loraParams, top, left } = loraDefine;
    setTabId(tabId);
    setEditor(textarea);
    setSelectionStart(selectionStart);
    setSelectionEnd(selectionEnd);
    setLoraDefineString(textarea.value.substring(selectionStart, selectionEnd));
    loadStep(tabId);
    loadLbwPresets(tabId);
    getWeightControllerConfig(WeightControllerTypes.START).max = getStep();
    getWeightControllerConfig(WeightControllerTypes.STOP).max = getStep();
    getWeightControllerConfig(WeightControllerTypes.STOP).default = getStep();
    const rect = document.getElementById("weight-helper").getBoundingClientRect();
    const diffBottom = window.innerHeight - rect.bottom;
    let arrangedTop = top;
    if (diffBottom < 0) {
      if (rect.top < 0) {
        arrangedTop = window.scrollY;
      } else {
        arrangedTop += diffBottom;
      }
    }
    const props = createWeightHelperState(namespace, loraName, loraParams);
    openContext(props);
    const container = document.getElementById("weight-helper");
    if (container) {
      container.style.top = arrangedTop + "px";
      container.style.left = left + "px";
    }
    if (!props.metadataState) {
      const metadataAbortController2 = resetMetadataAbortController();
      fetchMetadata(loraName, false, metadataAbortController2.signal).then((result) => {
        let selectedModelType = props.weightState.selectedModelType;
        if (!selectedModelType || selectedModelType === ModelTypes.Unknown) {
          selectedModelType = result.modelType ?? ModelTypes.Unknown;
        }
        const selectedLoraBlockType = props.weightState.selectedLoraBlockType;
        const blockGroups = getLbwBlockGroups(selectedModelType, selectedLoraBlockType);
        const weights = mergeWeightsWithGroups(props.weightState.weights, blockGroups);
        const weightState = {
          ...props.weightState,
          selectedModelType,
          selectedLoraBlockType
        };
        const loraParams2 = getOutputStrings(props.loraName, weightState).loraParams;
        if (!props.weightState.xyzMode) {
          addHistory(loraName, {
            loraParams: loraParams2,
            selectedLoraBlockType,
            selectedModelType
          });
          setHistoryIndex(getHistories(loraName).length - 1);
        }
        loadMetadata({
          algorithm: result.algorithm || "Unknown",
          modelType: result.modelType || "Unknown",
          baseModel: result.baseModel || "Unknown",
          selectedModelType,
          usingBlocks: result.usingBlocks,
          blockGroups,
          lbwPresets: getLbwPresets(selectedModelType, props.weightState.selectedLoraBlockType),
          weights
        });
      }).catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Error fetching metadata:", error);
          setWaiting(false);
        }
      });
    }
    if (!props.previewState.modelId) {
      const previewAbortController2 = resetPreviewAbortController();
      fetchPreviewData(loraName, previewAbortController2.signal).then(async (result) => {
        if (result.thumbUrl !== CARD_NO_IMAGE_PATH) {
          result.thumbUrl = result.thumbUrl;
        }
        setPreviewCache(loraName, result);
        loadPreviewData(result);
      }).catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Error fetching metadata:", error);
        }
      });
    }
  }
  function closeWeightHelperContext() {
    const weightHelperState = createWeightHelperInitState();
    closeContext(weightHelperState);
  }
  function cancelWeightHelperContext(state) {
    if (!opts.weight_helper_using_execCommand) {
      syncEditorWithState(state, true);
    }
    closeWeightHelperContext();
  }

  // src/index.ts
  var resolveInitialized;
  var initializedPromise = new Promise((resolve) => {
    resolveInitialized = resolve;
  });
  loadLocalStorage();
  onUiLoaded(() => {
    if (!gradioApp().querySelector("#lbw_ratiospreset")) {
      return;
    }
    const textColor = getComputedStyle(document.documentElement).getPropertyValue("--body-text-color").trim();
    const textColorRgb = textColor.slice(1).match(/.{1,2}/g).map((hex) => parseInt(hex, 16));
    const textColorRgba = [...textColorRgb, 0.3];
    document.documentElement.style.setProperty("--weight-helper-shadow", `rgba(${textColorRgba.join(",")})`);
    document.documentElement.style.setProperty("--weight-helper-slider_size", String(opts.weight_helper_slider_length));
    initializedPromise.then(() => {
      const weightHelperContainer = document.createElement("div");
      weightHelperContainer.id = "weight-helper-container";
      gradioApp().appendChild(weightHelperContainer);
      initialize();
      initializeGlobalState(createWeightHelperInitState());
      renderUI(weightHelperContainer);
    });
  });
  onOptionsChanged(() => {
    if (resolveInitialized) {
      resolveInitialized(true);
      resolveInitialized = null;
    }
  });
})();
/*! Bundled license information:

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
