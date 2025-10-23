// ---------- Custom CircuitPython Blocks & Generators ----------

function createPinDropdown() {
  const pins = [];
  for (let i = 0; i <= 28; i++) {
    pins.push(['GP' + i, 'GP' + i]);
  }
  return pins;
}

Blockly.defineBlocksWithJsonArray([
  {
    "type": "set_led",
    "message0": "ตั้งค่า LED ที่พิน %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "PIN",
        "options": createPinDropdown()
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 200
  },
  {
    "type": "led_on",
    "message0": "เปิดไฟ LED",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 200
  },
  {
    "type": "led_off",
    "message0": "ปิดไฟ LED",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 200
  },
  {
    "type": "set_button",
    "message0": "ตั้งค่าปุ่มที่พิน %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "PIN",
        "options": createPinDropdown()
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 300
  },
  {
    "type": "button_read",
    "message0": "อ่านค่าปุ่ม",
    "output": "Boolean",
    "colour": 300
  },
  {
    "type": "sleep_block",
    "message0": "หน่วงเวลา %1 วินาที",
    "args0": [
      {"type": "field_number", "name": "seconds", "value": 1, "min": 0}
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 60
  }
]);

Blockly.CircuitPython = new Blockly.Generator('CircuitPython');

Blockly.CircuitPython.addReservedWords('code,time,board,digitalio');

Blockly.CircuitPython.init = function(workspace) {
  Blockly.CircuitPython.definitions_ = Object.create(null);
  Blockly.CircuitPython.imports_ = new Set([
    "import board",
    "import digitalio",
    "import time"
  ]);
};

Blockly.CircuitPython.finish = function(code) {
  const imports = Array.from(Blockly.CircuitPython.imports_).join('\n');
  return imports + '\n\n' + code;
};

Blockly.CircuitPython['set_led'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return `led = digitalio.DigitalInOut(board.${pin})\nled.direction = digitalio.Direction.OUTPUT\n`;
};

Blockly.CircuitPython['led_on'] = function() {
  return 'led.value = True\n';
};

Blockly.CircuitPython['led_off'] = function() {
  return 'led.value = False\n';
};

Blockly.CircuitPython['set_button'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return `button = digitalio.DigitalInOut(board.${pin})\nbutton.direction = digitalio.Direction.INPUT\nbutton.pull = digitalio.Pull.UP\n`;
};

Blockly.CircuitPython['button_read'] = function() {
  return ['not button.value', Blockly.CircuitPython.ORDER_ATOMIC];
};

Blockly.CircuitPython['sleep_block'] = function(block) {
  const seconds = block.getFieldValue('seconds');
  return `time.sleep(${seconds})\n`;
};

Object.assign(Blockly.CircuitPython, Blockly.Python);

// ---------- Workspace & Code Handling ----------

const workspace = Blockly.inject('blocklyDiv', {
  toolbox: document.getElementById('toolbox'),
  grid: {spacing: 20, length: 3, colour: '#ccc', snap: true},
  zoom: {controls: true, wheel: true, startScale: 1.0, maxScale: 3, minScale: 0.3, scaleSpeed: 1.2},
  trashcan: true
});

workspace.addChangeListener(() => {
  const code = Blockly.CircuitPython.workspaceToCode(workspace);
  document.getElementById('pythonCode').textContent = code;
});

document.getElementById('clearCode').onclick = () => {
  workspace.clear();
  document.getElementById('pythonCode').textContent = '';
};

document.getElementById('runCode').onclick = () => {
  alert('โค้ด CircuitPython ที่ได้:\n\n' + Blockly.CircuitPython.workspaceToCode(workspace));
};
// ลากจากแผงคำสั่ง
document.querySelectorAll(".block").forEach(block => {
    block.addEventListener("dragstart", e => {
        e.dataTransfer.setData("code", block.dataset.code);
        e.dataTransfer.setData("text", block.textContent);
    });
});
// ✅ Block: LED ON/OFF
Blockly.defineBlocksWithJsonArray([
  {
    "type": "led_on",
    "message0": "เปิดไฟ LED",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 180,
    "tooltip": "เปิด LED บนบอร์ด",
    "helpUrl": ""
  },
  {
    "type": "led_off",
    "message0": "ปิดไฟ LED",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 180,
    "tooltip": "ปิด LED บนบอร์ด",
    "helpUrl": ""
  },
  {
    "type": "sleep_block",
    "message0": "หน่วงเวลา %1 วินาที",
    "args0": [
      { "type": "field_number", "name": "seconds", "value": 1, "min": 0 }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 60,
    "tooltip": "หน่วงเวลา (sleep)",
    "helpUrl": ""
  },
  {
    "type": "button_read",
    "message0": "อ่านค่าปุ่ม",
    "output": "Boolean",
    "colour": 300,
    "tooltip": "คืนค่า True ถ้าปุ่มถูกกด",
    "helpUrl": ""
  }
]);

// ✅ CircuitPython Generator
Blockly.CircuitPython = new Blockly.Generator('CircuitPython');

Blockly.CircuitPython.addReservedWords('code,time,board,digitalio');

Blockly.CircuitPython.init = function(workspace) {
  Blockly.CircuitPython.definitions_ = Object.create(null);
  Blockly.CircuitPython.imports_ = new Set([
    "import board",
    "import digitalio",
    "import time"
  ]);
};

Blockly.CircuitPython.finish = function(code) {
  const imports = Array.from(Blockly.CircuitPython.imports_).join('\n');
  return imports + '\n\n' + code;
};
Blockly.CircuitPython['led_on'] = function(block) {
  return 'led.value = True\n';
};

Blockly.CircuitPython['led_off'] = function(block) {
  return 'led.value = False\n';
};

Blockly.CircuitPython['sleep_block'] = function(block) {
  const seconds = block.getFieldValue('seconds');
  return `time.sleep(${seconds})\n`;
};

Blockly.CircuitPython['button_read'] = function(block) {
  return ['not button.value', Blockly.CircuitPython.ORDER_ATOMIC];
};

// ✅ Combine with Python base blocks
Object.assign(Blockly.CircuitPython, Blockly.Python);

// ปล่อยบล็อกลง workspace
workspace.addEventListener("dragover", e => e.preventDefault());
workspace.addEventListener("drop", e => {
    e.preventDefault();
    const code = e.dataTransfer.getData("code");
    const text = e.dataTransfer.getData("text");

    const newBlock = document.createElement("div");
    newBlock.className = "block";
    newBlock.textContent = text;
    newBlock.dataset.code = code;

    // ลบ empty class เมื่อมีบล็อกแรก
    if (workspace.classList.contains("empty")) {
        workspace.classList.remove("empty");
    }  
    workspace.appendChild(newBlock);
    blocks.push(code);
    updateCode();
});
