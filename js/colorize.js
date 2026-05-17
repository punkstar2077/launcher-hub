let inputList = {
    USE_HAND_ITEM: { key: 0 }, // detected separately
  
    // Player inputs
    INTERACT: { key: 0x45 },
    INTERACT_SECONDARY: { key: 0x52 },
    DROP_OR_TAKE_ITEM: { key: 0x42 },
    START_ENGINE: { key: 0x10, triggerOnRelease: true },
    LOCK_UNLOCK_PROPERTY: { key: 0x58 },
    HOUSE_MENU: { key: 0x58 },
    VEHICLE_MENU: { key: 0x11, triggerOnRelease: true },
    ENTER_EXIT_ONFOOT: { key: 0x45 },
    ENTER_EXIT_ONVEHICLE: { key: 0x45 },
    CRAWLING: { key: 0x57 },
    OPEN_PHONE: { key: 0x26 },
    TOGGLE_PHONE_CAMERA: { key: 0x08 },
    TAKE_SCREENSHOT: { key: 0x74 },
    LOAD_WEAPON: { key: 0x52 },
    PUZZLE_UP: { key: 0x26 },
    PUZZLE_DOWN: { key: 0x28 },
    PUZZLE_RIGHT: { key: 0x27 },
    PUZZLE_LEFT: { key: 0x25 },
    ANIMATION_MENU: { key: 0x4d },
    ANIMATION_STOP: { key: 0x12, triggerOnRelease: true },
    TOGGLE_NOCLIP: { key: 0x72 },
    RELOAD_VOICE: { key: 0x71 },
    TOGGLE_RECORD: { key: 0x75 },
    CONFIRM: { key: 0x59 },
    DENY: { key: 0x4e },
    CLOSE: { key: 0x1b },
    ZOOM_HUD: { key: 0x5a },
    CLOSE_MINIGAME_1: { key: 0x1b },
    // for show cursor in phone
    TOGGLE_PHONE_CURSOR: { key: 0x54 },
  
    // Vehicle inputs
    TOGGLE_CRUISE_CONTROL: { key: 0x4b },
    DISABLE_CRUISE_CONTROL_A: { key: 0x57 },
    DISABLE_CRUISE_CONTROL_B: { key: 0x53 },
    CRUISE_CONTROL_ADD: { key: 0x6b },
    CRUISE_CONTROL_SUBTRACT: { key: 0x6d },
    TOGGLE_HELI_CAM: { key: 0x51 },
    TOGGLE_SIRENS: { key: 0x51 },
    HOOK_TRAILER: { key: 0x5a },
    LOWER_RAMP: { key: 0x4c },
    TOGGLE_HELI_LIGHT: { key: 0x5a },
  
    // Skycam
    SKYCAM_SCREENSHOT: { key: 0x0d },
    SKYCAM_BACK: { key: 0x08 },
    SKYCAM_RESET: { key: 0x47 },
  
    // anim shortcuts
    ANIMATION_1: { key: 0 },
    ANIMATION_2: { key: 0 },
    ANIMATION_3: { key: 0 },
    ANIMATION_4: { key: 0 },
    ANIMATION_5: { key: 0 },
    ANIMATION_6: { key: 0 },
    ANIMATION_7: { key: 0 },
    ANIMATION_8: { key: 0 },
    ANIMATION_9: { key: 0 },
    ANIMATION_POINT: { key: 0x4c },
    ANIMATION_INCREASE_SPEED: { key: 0x6b },
    ANIMATION_DECREASE_SPEED: { key: 0x6d },
    ANIMATION_CHANGE_VARIATION_0: { key: 0x28 },
    ANIMATION_CHANGE_VARIATION_1: { key: 0x25 },
    ANIMATION_CHANGE_VARIATION_2: { key: 0x27 },
  
    // Local input, just for the notification
    MENU: { key: 0x09 },
    TALK: { key: 0x4e },
    CHAT: { key: 0x54 },
    TOGGLE_HELP: { key: 0x73 },
    TOGGLE_HUD: { key: 0x76 },
    ENTER_VEHICLE_PASSENGER: { key: 0x47 },
    OPEN_INVENTORY: { key: 0x49 },
    FPS_COUNTER: { key: 0x77 },
    TOGGLE_RAGE_MENU: { key: 0x70 },
    TOGGLE_RAGE_MENU_2: { key: 0x1b },
    TOGGLE_CURSOR: { key: 0x78 },
    TOGGLE_UI_FRAME: { key: 0x43 },
  
    // object edition input
    EDITION_SAVE: { key: 0x0d },
    EDITION_CANCEL: { key: 0x08 },
    EDITION_GROUND: { key: 0x47 },
    EDITION_ROTATE_RIGHT: { key: 0x51 },
    EDITION_ROTATE_LEFT: { key: 0x45 },
    EDITION_HEIGHT: { key: 0x12 },
    EDITION_ACCELERATE: { key: 0xa0 },
    EDITION_SWITCH_POSITION_ROTATION: { key: 0x58 },
    EDITION_SNAPPING_RAY_LENGTH: { key: 0x20 },
    EDITION_CAMERA_MODE: { key: 0x56 }
  }
  
  window.inputList = inputList
  
  let inputNames = {
    USE_HAND_ITEM: { name: "Click" },
    ANIMATION_1: { name: "Alt + 1" },
    ANIMATION_2: { name: "Alt + 2" },
    ANIMATION_3: { name: "Alt + 3" },
    ANIMATION_4: { name: "Alt + 4" },
    ANIMATION_5: { name: "Alt + 5" },
    ANIMATION_6: { name: "Alt + 6" },
    ANIMATION_7: { name: "Alt + 7" },
    ANIMATION_8: { name: "Alt + 8" },
    ANIMATION_9: { name: "Alt + 9" }
  }
  
  const customAscii = {
    // Mouse
    0x01: "Click",
    0x02: "RClick",
    0x03: "Scroll click",
    // Backspace
    0x08: "⌫",
    // Tab
    0x09: "↹",
    // Clear
    0x0c: "⌧",
    // Enter
    0x0d: "⏎",
    // Shift
    0x10: "⇧Shift",
    // Shift right
    0xa0: "Shift⇧",
    // Ctrl
    0x11: "Ctrl",
    // Alt
    0x12: "Alt",
    // Pause
    0x13: "Pause",
    // Caps Lock
    0x14: "Caps Lock",
    // Esc
    0x1b: "Esc",
    // Spacebar
    0x20: "Space",
    // Page Up
    0x21: "PgUp",
    // Page Down
    0x22: "PgDn",
    // End
    0x23: "End",
    // Home using a house emoji
    0x24: "🏠",
    // Left arrow
    0x25: "⇦",
    // Up arrow
    0x26: "⇧",
    // Right arrow
    0x27: "⇨",
    // Down arrow
    0x28: "⇩",
    // Select
    0x29: "Select",
    // Print
    0x2a: "PrtSc",
    // Keypad as Kp#
    0x60: "Kp0",
    0x61: "Kp1",
    0x62: "Kp2",
    0x63: "Kp3",
    0x64: "Kp4",
    0x65: "Kp5",
    0x66: "Kp6",
    0x67: "Kp7",
    0x68: "Kp8",
    0x69: "Kp9",
    // Multiply
    0x6a: "×",
    // Add
    0x6b: "+",
    // Separator
    0x6c: "|",
    // Subtract
    0x6d: "−",
    // F keys as F#
    0x70: "F1",
    0x71: "F2",
    0x72: "F3",
    0x73: "F4",
    0x74: "F5",
    0x75: "F6",
    0x76: "F7",
    0x77: "F8",
    0x78: "F9",
    0x79: "F10",
    0x7a: "F11",
    0x7b: "F12"
  }
  const hexToAscii = {}
  
  for (let i = 0; i < 256; i++) {
    const custom = customAscii[i]
    if (custom) {
      hexToAscii[i] = custom
    } else {
      hexToAscii[i] = String.fromCharCode(i).toUpperCase()
    }
  }
  
  function colorize(s) {
    if (!s) return ""
    s = escapeHtml(s, true)
  
    let rootOpenTag = ""
    let rootCloseTag = ""
  
    let resultingHTML = rootOpenTag
    let closeTagStack = []
    let delimiter = "~"
    let closeTag = "/"
  
    for (let i = 0; i < s.length; i++) {
      if (s[i] == delimiter) {
        let tag = ""
        for (let j = i + 1; j < s.length; j++) {
          i++
          if (s[j] == delimiter) {
            // got the tag.
            break
          } else {
            tag += s[j]
          }
        }
  
        if (tag == closeTag) {
          if (closeTagStack.length === 0) {
            resultingHTML += "/?"
          } else {
            // pop last close tag
            let closeTag = closeTagStack[closeTagStack.length - 1]
            closeTagStack.splice(closeTagStack.length - 1, 1)
            resultingHTML += closeTag
          }
        } else {
          let openCloseHTML = tagToHTML(tag)
          if (!openCloseHTML) {
            resultingHTML += "?"
          } else if (openCloseHTML.length === 1) {
            // self-contained element
            resultingHTML += openCloseHTML[0]
          } else {
            // container
            resultingHTML += openCloseHTML[0]
            closeTagStack.push(openCloseHTML[1])
          }
        }
      } else {
        resultingHTML += s[i]
      }
    }
  
    // Close remaining tags in stack.
    while (closeTagStack.length > 0) {
      resultingHTML += closeTagStack[closeTagStack.length - 1]
      closeTagStack.splice(closeTagStack.length - 1, 1)
    }
  
    resultingHTML += rootCloseTag
  
    return resultingHTML
  }
  
  window.colorize = colorize
  
  // returns one-tag array for self-contained tags (like icons: <i></i>)
  // returns two-tag array for containers (like div, colors etc) that need a close tag.
  // null otherwise.
  function tagToHTML(tag) {
    // set all tags to lowercase
    const lowerTag = tag.toLowerCase()
  
    // layout
    if (lowerTag.startsWith("col")) {
      let parts = tag.split("_")
      if (parts.length === 1) {
        return ["<div class='col'>", "</div>"]
      }
      let num = parts[1]
  
      // check alignment
      let alignClass = ""
      if (parts.length >= 3) {
        alignClass = "text-" + parts[2]
      }
  
      return [
        "<div class='col-" + num + " " + alignClass + " my-auto'>",
        "</div>"
      ]
    } else if (lowerTag.startsWith("row")) {
      return ["<div class='row px-[min(1vh,10.8px)]'>", "</div>"]
    }
  
    // font size
    if (lowerTag === "#r") {
      return ["<span style='font-size: 100%'>", "</span>"]
    }
  
    if (lowerTag === "#l") {
      return ["<span style='font-size: 110%'>", "</span>"]
    }
    if (lowerTag === "##l") {
      return ["<span style='font-size: 125%'>", "</span>"]
    }
    if (lowerTag === "###l") {
      return ["<span style='font-size: 140%'>", "</span>"]
    }
  
    if (lowerTag === "#s") {
      return ["<span style='font-size: 90%'>", "</span>"]
    }
    if (lowerTag === "##s") {
      return ["<span style='font-size: 70%'>", "</span>"]
    }
    if (lowerTag === "###s") {
      return ["<span style='font-size: 50%'>", "</span>"]
    }
  
    //font align
    if (lowerTag === "#align-r") {
      return [
        "<span style='display: inline-block; width: 100%; text-align: right;'>",
        "</span>"
      ]
    }
    if (lowerTag === "#align-l") {
      return [
        "<span style='display: inline-block; width: 100%; text-align: left;'>",
        "</span>"
      ]
    }
    if (lowerTag === "#align-c") {
      return [
        "<span style='display: inline-block; width: 100%; text-align: center;'>",
        "</span>"
      ]
    }
  
    // span break
    if (lowerTag === "bb") {
      return ["<span style='white-space: normal'>", "</span>"]
    }
  
    // input
    if (lowerTag.startsWith("input_") || lowerTag.startsWith("INPUT_")) {
      let inputName = tag.substr("input_".length)
      return ["<span class='keyboard-key'>" + resolveInput(inputName) + "</span>"]
    }
  
    // icons
    if (lowerTag.startsWith("icon_")) {
      return ["<i class='fa fa-" + tag.replace("icon_", "") + "'></i>"]
    }
    // new icons
    if (lowerTag.startsWith("icon-duotone_solid_")) {
      return [
        "<i class='fa-duotone fa-solid fa-" +
          tag.replace("icon-duotone_solid_", "") +
          "'></i>"
      ]
    }
    if (lowerTag.startsWith("icon-solid_")) {
      return [
        "<i class='fa-solid fa-" + tag.replace("icon-solid_", "") + "'></i>"
      ]
    }
    if (lowerTag.startsWith("icon-light_")) {
      return [
        "<i class='fa-light fa-" + tag.replace("icon-light_", "") + "'></i>"
      ]
    }
    if (lowerTag.startsWith("icon-regular_") || lowerTag.startsWith("icon_")) {
      return [
        "<i class='fa-regular fa-" + tag.replace("icon-regular_", "") + "'></i>"
      ]
    }
    if (lowerTag.startsWith("icon-duotone_")) {
      return [
        "<i class='fa-duotone fa-" + tag.replace("icon-duotone_", "") + "'></i>"
      ]
    }
    if (lowerTag.startsWith("icon-sharp_")) {
      return [
        "<i class='fa-sharp fa-" + tag.replace("icon-sharp_", "") + "'></i>"
      ]
    }
    if (lowerTag.startsWith("icon-thin_")) {
      return ["<i class='fa-thin fa-" + tag.replace("icon-thin_", "") + "'></i>"]
    }
    // Custom icons
    // if (lowerTag.startsWith("custom_icon_")) {
    //     return ["<i class='fa'> <img class='custom-icon' src="+tag.replace("custom_icon_","")+" /></i>"];
    // }
    if (lowerTag.startsWith("custom_icon_")) {
      // return ["<i class='fa'> <img class='custom-icon' src="+tag.replace("custom_icon_","")+" /></i>"];
      return [
        `
              <div class="custom-icon">
                  <div class="icon-mask" style="--icon-url: url('https://static.gtahub.gg/icons/${tag.replace(
                    "custom_icon_",
                    ""
                  )}.svg');"></div>
              </div>
              `
      ]
    }
  
    // icon brands
    if (lowerTag.startsWith("icon-brand_")) {
      return [
        "<i class='fa-brands fa-" + tag.replace("icon-brand_", "") + "'></i>"
      ]
    }
  
    // blips
    if (lowerTag.startsWith("blip_")) {
      const parts = tag.split("_")
      if (parts.length > 0) {
        const blip = parseInt(parts[1]) || 0
        const size = parts[2] || "2.2"
        return [
          `<span data-component="BlipViewer" data-blip=${blip} data-size="${size}"></span>`
        ]
      }
    }
  
    // items
    if (lowerTag.startsWith("item_")) {
      const parts = tag.split("_")
      if (parts.length > 0) {
        const item = parseInt(parts[1]) || 0
        const size = parts[2] || "2.2"
        return [
          `<span data-component="ItemViewer" data-item=${item} data-scale="1" data-container-scale="${size}"></span>`
        ]
      }
    }
  
    // deleted text
    if (lowerTag.startsWith("del")) {
      return ["<del>", "</del>"]
    }
  
    // images
    if (lowerTag.startsWith("img_")) {
      let parts = tag.substr("img_".length).split("_")
      if (parts.length < 1) return "parts.length<1"
      let url = ""
      if (parts[0].includes("http")) {
        url = parts[0].replace("http://", "https://") // only support https
      } else url = "https://cdn.gtahub.gg/" + parts[0] // cdn usage
      let width = parts[1] || "100%"
      let center = parts[2] == "true"
      let classes = center
        ? "py-3 text-center mx-auto d-flex justify-content-center"
        : "py-3"
      return [
        "<img alt='img' src=\"" +
          url +
          '" width="' +
          width +
          '" class="' +
          classes +
          '">'
      ]
    }
  
    // progress_<min>_<max>_<optional:width>_<optional:color>_<optional:animated>
    if (lowerTag.startsWith("progress_")) {
      let parts = tag.substr("progress_".length).split("_")
      if (parts.length < 2) return "parts.length<2"
      try {
        let value = parseInt(parts[0])
        let max = parseInt(parts[1])
        let elemWidth = parts[2] || "min(7.2vh,77.76px)"
        let elemBg = parts[3] || "primary"
        let animated = parts[4]
          ? "progress-bar-striped progress-bar-animated "
          : ""
        let valWidth = Math.round((value / max) * 100)
  
        let bgStyle =
          "display:inline-block; width: " +
          elemWidth +
          "; height: min(1.75vh,18.9px);"
        let fillStyle = "width: " + valWidth + "%;"
  
        let barText = max === 100 ? value + "%" : value + "/" + max
        if (barText.startsWith("NaN")) barText = ""
        let barFullText = value === max ? "progress-bar-full" : ""
  
        let result =
          '<div class="progress position-relative" style="' +
          bgStyle +
          '">\n' +
          '     <div class="progress-bar ' +
          animated +
          " h-full bg-" +
          elemBg +
          '" role="progressbar" style="' +
          fillStyle +
          '"></div>' +
          '     <small class="text-[#fff] shadow-[1px_1px_2px_#000000,1px_1px_2px_#000000,-1px_-1px_2px_#000000]  text-[min(0.9vh,9.72px)] leading-[0] justify-center flex absolute w-full h-full top-0 items-center ' +
          barFullText +
          '">' +
          barText +
          "</small>" +
          "</div>"
  
        return [result]
      } catch (e) {
        return ["progress_" + e]
      }
    }
  
    // badgetag_<icon>_<text>_<optional:type>_<optional:color1>_<optional:color2_<optional:colorText>
    if (lowerTag.startsWith("badgetag_")) {
      const defaults = [
        "--c-chat-yellow",
        "--c-chat-dark-blue",
        "--c-chat-dark-gray",
        "--c-chat-dark-green",
        "--c-chat-purple",
        "--c-chat-blue",
        "--c-chat-red",
        "--c-chat-green"
      ]
      let parts = tag.substr("badgetag_".length).split("_")
      if (parts.length < 2) return "parts.length<2"
      try {
        let icon = parts[0]
        let text = parts[1]
        let type = parseInt(parts[2]) || 0
        let color1 = parts[3] || ""
        let color2 = parts[4] || ""
        let colorText = parts[5] || "#ffffff"
  
        let gradient = ""
        if (type == 0) {
          if (color1 != "" && color2 != "") {
            gradient = `radial-gradient(circle, ${color1} 0%, ${color2} 100%);`
          } else {
            return "error.2colorHEX"
          }
        } else {
          if (type <= defaults.length - 1) {
            if (type == 1) colorText = "#000000"
            gradient = "var(" + defaults[type - 1] + ")"
          } else {
            return "error.maxType8"
          }
        }
  
        let iconElement = ""
        if (icon != "-") {
          iconElement = '<i class="fa fa-' + icon.replace("icon_", "") + '"></i>'
        }
  
        let result =
          '<div class="badge-tag f-center-row" style="background: ' +
          gradient +
          "; color: " +
          colorText +
          '">' +
          iconElement +
          "       <span>" +
          text +
          "</span>" +
          "</div>"
        return [result]
      } catch (e) {
        return ["badgetag_" + e]
      }
    }
  
    // circlebag_<text>_<optional:color1>_<optional:color2_<optional:colorText>
    if (lowerTag.startsWith("circlebag_")) {
      let parts = tag.substr("circlebag_".length).split("_")
      // if (parts.length < 2) return "parts.length<2";
      try {
        let text = parts[0]
        let color1 = parts[1] || ""
        let color2 = parts[2] || ""
        let colorText = parts[3] || "#ffffff"
        let icon = parts[4] || false
  
        let gradient = ""
        if (color1 != "" && color2 != "") {
          gradient = `radial-gradient(50% 50% at 50% 50%, ${color1} 0%, ${color2} 100%);`
        } else {
          gradient =
            "radial-gradient(50% 50% at 50% 50%, #2F2E2E 0%, #1C1B1B 100%);"
        }
  
        let content = "<span>" + text + "</span>"
        if (icon === "true") {
          content = '<i class="fa fa-' + text.replace("icon-", "") + '"></i>'
        }
  
        let result =
          '<div class="badge-circle f-center-col" style="background: ' +
          gradient +
          "; color: " +
          colorText +
          '">' +
          content +
          "</div>"
        return [result]
      } catch (e) {
        return ["circlebag_" + e]
      }
    }
  
    // proplabel_<optional:icon>_<text>_<optional:color1>_<optional:color2_<optional:colorText>_<optional:line>
    if (lowerTag.startsWith("proplabel_")) {
      let parts = tag.substr("proplabel_".length).split("_")
      // if (parts.length < 2) return "parts.length<2";
      try {
        let icon = parts[0] || ""
        let text = parts[1] || ""
        let color1 = parts[2] || "#00000080"
        let color2 = parts[3] || "#00000080"
        let colorText = parts[4] || "#ffffff"
        let line = parts[5] || false
  
        let gradient = `linear-gradient(90deg, ${color1} 0%, ${color2} 100%);`
  
        let iconString = ""
        if (icon != "") {
          let iconType = icon.startsWith("custom") ? true : false
          if (iconType) {
            iconString =
              "<i class='fa'> <svg class='custom-icon'> <use href='#" +
              icon.replace("custom-icon-", "") +
              "'></use> </svg> </i>"
          } else {
            iconString = '<i class="fa fa-' + icon.replace("icon-", "") + '"></i>'
          }
        }
  
        let result =
          '<div class="label-prop f-center-col" style="background: ' +
          gradient +
          "; color: " +
          colorText +
          "; display: " +
          (line === "true" ? "block" : "") +
          '">' +
          iconString +
          "<span>" +
          text +
          "</span>" +
          "</div>"
        return [result]
      } catch (e) {
        return ["circlebag_" + e]
      }
    }
  
    // biglabel_<icon>_<optional:color>
    if (lowerTag.startsWith("biglabel_")) {
      let parts = tag.substr("biglabel_".length).split("_")
      if (parts.length < 2) return "parts.length<2"
      try {
        let icon = parts[0] || ""
        let color = parts[1] || "#FFFFFF"
        let result =
          '<div class="f-center-row">' +
          '<div class="big-label-25 f-center-col" style="color: ' +
          color +
          '">' +
          "<i class='fa custom-icon-big'> <svg class='custom-icon'> <use href='#" +
          icon.replace("icon-", "") +
          "'></use> </svg> </i>" +
          "</div>" +
          '<div class="big-label-75">'
        let close = "</div>" + "</div>"
  
        return [result, close]
      } catch (e) {
        return ["biglabel_" + e]
      }
      // "<i class='fa' style='border-right: .4vh solid;'> <svg class='custom-icon'> <use href='#" + tag.replace("bigcustom_icon_","") + "'></use> </svg> </i>"
    }
  
    // text glow
    if (lowerTag.startsWith("textglow_")) {
      let parts = tag.substr("textglow_".length).split("_")
      if (parts.length < 2) return "parts.length<2"
      try {
        let text = parts[0]
        let color = parts[1] || "#FFFFFF"
        return [
          "<span class='text-glow' style='color:" +
            color +
            "; text-shadow: 0 0 1vh " +
            color +
            "; '> " +
            text +
            " ",
          "</span>"
        ]
      } catch (e) {
        return ["biglabel_" + e]
      }
    }
  
    // keylabel_.<key>_.<action>_.<description>_.<optional:color>
    if (lowerTag.startsWith("keylabel_.")) {
      let parts = tag.substr("keylabel_.".length).split("_.")
      if (parts.length < 2) return "parts.length<2"
      try {
        let key = parts[0]
        let name = parts[1]
        name = resolveHtml(colorize(name.replace(/\*/g, "~")))
        let description = parts[2] || ""
        description = resolveHtml(colorize(description.replace(/\*/g, "~")))
        let color = parts[3] || "#FF3377"
  
        let keyElement
        if (key == "none" || key == "#") {
          keyElement = ""
        } else {
          keyElement =
            '<div class="label-key-button" style="color: ' +
            color +
            "; background: " +
            generateGradientToHex(color) +
            '"> <span style="color: #FFF">' +
            resolveInput(key) +
            "</span> </div>"
        }
  
        let descriptionElement = ""
        if (description != "") {
          descriptionElement =
            '<div class="label-key-description">' +
            '<div class="f-center-row" style="opacity: 0;"> <span>|</span> ' +
            description +
            " </div>" +
            '<div class="f-center-row label-key-description-show"> <span style="color: ' +
            color +
            '">|</span> ' +
            description +
            " </div>" +
            "</div>"
        }
  
        let result =
          '<div class="label-key-cont f-center-col">' +
          descriptionElement +
          '<div class="f-center-row">' +
          keyElement +
          '<div class="label-key f-center-col" style="color: ' +
          color +
          '">' +
          '<span style="color: #FFF">' +
          name +
          "</span>" +
          "</div>" +
          "</div>" +
          "</div>"
        return [result]
      } catch (e) {
        return ["keylabel_." + e]
      }
    }
  
    // keyalone_<key>_<optional:color>
    if (lowerTag.startsWith("keyalone_.")) {
      let parts = tag.substr("keyalone_.".length).split("_.")
      if (parts.length < 1) return "parts.length<1"
      try {
        let key = parts[0]
        let color = parts[1] || "#FF3377"
        let keyElement = resolveInput(key)
  
        let result =
          '<div class="label-key-cont f-center-col">' +
          '<div class="f-center-row">' +
          '<div class="label-key-button label-key-alone" style="color: ' +
          color +
          "; background: " +
          generateGradientToHex(color) +
          '"> <span style="color: #FFF">' +
          keyElement +
          "</span> </div>" +
          "</div>" +
          "</div>"
        return [result]
      } catch (e) {
        return ["keyalone_." + e]
      }
    }
  
    // colors
    let colorResolved = resolveColor(lowerTag)
    if (colorResolved != "") {
      return ["<span style='color:" + colorResolved + "'>", "</span>"]
    } else if (lowerTag.startsWith("#") && tag.length >= 7 && tag.length <= 9) {
      return ["<span style='color:" + tag + "'>", "</span>"]
    }
  
    // bold, normal
    else if (lowerTag == "h") {
      return ["<span style='font-weight: bold'>", "</span>"]
    } else if (lowerTag == "j") {
      return ["<span style='font-weight: normal'>", "</span>"]
    }
  
    // tag
    else if (lowerTag.startsWith("tag")) {
      let parts = tag.split("_")
      let color = (parts[1] || "success").toLowerCase()
      let fontColor = parts[2] || "#FFFFFF"
      return !color.includes("#")
        ? [
            "<span class='badge badge-" +
              color +
              "' style='color: " +
              fontColor +
              "'>",
            "</span>"
          ]
        : [
            "<span class='badge badge-" +
              color +
              "' style='background-color: " +
              color +
              "; color: " +
              fontColor +
              "'>",
            "</span>"
          ]
    }
  
    // special chars
    else if (lowerTag == "n") {
      return ["<br>"]
    } else if (lowerTag == "sp") {
      return ["&nbsp;"]
    } else if (lowerTag == "tab") {
      return ["&emsp;"]
    }
  
    return null
  }
  
  /** Removes special HTML characters */
  function escapeHtml(unsafe, replace) {
    return unsafe
      .replace(/&/g, replace ? "&amp;" : "")
      .replace(/</g, replace ? "&lt;" : "")
      .replace(/>/g, replace ? "&gt;" : "")
      .replace(/"/g, replace ? "&quot;" : "")
      .replace(/'/g, replace ? "&#039;" : "") // for js
  }
  
  function resolveHtml(string) {
    return string
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'") // for js
  }
  
  function resolveInput(input) {
    if (inputNames[input]) {
      return inputNames[input].name
    } else {
      let entry = inputList[input.toUpperCase()]
      if (entry) {
        return hexToAscii[entry.key]
      }
    }
    return input
  }
  
  function resolveColor(key) {
    if (key == "r") return "var(--danger)" // --danger: #F44336
    if (key == "p") return "var(--purple)" // --purple: #9C27B0
    if (key == "q") return "var(--c-pink)" // --c-pink: #FF3377
    if (key == "b") return "var(--blue)" // --blue: #3F51B5
    if (key == "g") return "var(--success)" // --success: #4CAF50
    if (key == "y") return "var(--warning)" // --warning: #FFEB3B
    if (key == "o") return "var(--orange)" // --orange: #FF9800
    if (key == "w") return "var(--light)" // --light: #F5F5F5
    if (key == "c") return "var(--muted)" // --muted: #78909C
    if (key == "primary") return "var(--primary)"
    if (key == "secondary") return "var(--secondary)"
    if (key == "hud_colour_golf_p4") return "#F63CA1" // color: #F63CA1
  
    return ""
  }
  
  // Stubs para evitar errores de tipos cuando los componentes o Vue 3 no están presentes
  // Estos valores pueden ser sobreescritos en tiempo de ejecución.
  const BlipViewer = window.BlipViewer || {}
  const ItemViewer = window.ItemViewer || {}
  
  const componentMap = {
    BlipViewer,
    ItemViewer
  }
  
  function createSubComponents(element) {
    element.querySelectorAll("[data-component]").forEach(node => {
      const componentName = node.getAttribute("data-component")
      if (componentName && componentMap[componentName]) {
        const Component = componentMap[componentName]
  
        const props = {}
        Array.from(node.attributes).forEach(attr => {
          if (attr.name.startsWith("data-") && attr.name !== "data-component") {
            const propName = attr.name.replace("data-", "")
            props[propName] = isNaN(Number(attr.value))
              ? attr.value
              : Number(attr.value)
          }
        })
  
        const app = createApp(Component, props)
        app.mount(node)
      }
    })
  }
  
const Colorize = {
    install(Vue) {
        // Registrar el método colorize globalmente
        Vue.prototype.$colorize = function(text) {
            return colorize(text);
        };

        // Registrar la directiva
        Vue.directive("dynamic-colorize", {
            bind(element) {
                createSubComponents(element);
            },
            update(element) {
                createSubComponents(element);
            }
        });

        // Registrar otros métodos
        Vue.prototype.$resolveInput = resolveInput;
    }
};

function generateGradientToHex(hex) {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
  
    const r2 = Math.min(r + 20, 255)
    const g2 = Math.min(g + 20, 255)
    const b2 = Math.min(b + 20, 255)
  
    const opacidad1 = 0.2
    const opacidad2 = 0.5
  
    const gradiente = `linear-gradient(180deg, rgba(${r}, ${g}, ${b}, ${opacidad1}) 0%, rgba(${r2}, ${g2}, ${b2}, ${opacidad1}) 100%), rgba(${r}, ${g}, ${b}, ${opacidad2})`
    return gradiente
  }
  
  function colorToHex(color) {
    const colorMap = {
      red: "#F44336",
      danger: "#F44336",
      purple: "#9C27B0",
      blue: "#3F51B5",
      green: "#4CAF50",
      success: "#4CAF50",
      yellow: "#FFEB3B",
      warning: "#FFEB3B",
      orange: "#FF9800",
      white: "#F5F5F5",
      light: "#F5F5F5",
      gray: "#78909C",
      muted: "#78909C"
    }
  
    return colorMap[color] || null
  }
  
  function isHexColor(color) {
    const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/
    return hexRegex.test(color)
  }
  
function parseBackgroundNotiColor(element) {
    const match = element.match(/^~back_(.*?)~/)
    if (match && match[1]) {
      return isHexColor(match[1]) ? match[1] : colorToHex(match[1])
    }
    return null
}

// Expose globally
window.colorize = colorize;
window.Colorize = Colorize;
window.parseBackgroundNotiColor = parseBackgroundNotiColor;

// Asegurarse de que la función colorize esté disponible globalmente
if (typeof window.colorize !== 'function') {
    console.error('Error: La función colorize no se exportó correctamente');
}

// Asegurarse de que el plugin Colorize esté disponible globalmente
if (!window.Colorize) {
    console.error('Error: El plugin Colorize no se exportó correctamente');
}
  