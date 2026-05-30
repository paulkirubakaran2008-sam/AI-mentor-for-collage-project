// AI College Project Mentor - Project Database
// Contains high-fidelity, unique engineering project models for cross-disciplinary integration.

const PROJECTS_DATABASE = [
  {
    id: "edge_ai_wildlife_corridor",
    title: "Bio-acoustic Edge-AI Corridor for Urban Wildlife & Emergency Response",
    domain: "Computer Science & Electronics (TinyML/IoT)",
    difficulty: "Advanced",
    durationWeeks: 12,
    clicheAvoided: "Instead of a generic decibel logger or a simple buzzer alarm, this project integrates low-power edge neural network inference (TinyML) to classify acoustic signatures (sirens, distressed animals, industrial gas leaks) on a dual-core ESP32, automatically adjusting smart streetlight lenses and broadcasting real-time geographic alerts via a LoRa Mesh Network.",
    matchScoreReason: "Perfect fit for students looking to combine audio signal processing, embedded systems, machine learning, and long-range RF telemetry into a modern Smart City infrastructure prototype.",
    summary: "A smart city ecological safety corridor that listens to the urban environment. It detects key threat acoustic signatures locally at the edge using machine learning, then dynamically coordinates smart road networks (using multi-color light arrays) and reports events to emergency teams without relying on high-bandwidth internet connectivity.",
    tags: ["TinyML", "ESP32", "LoRa", "Edge AI", "Acoustics", "Smart City"],
    skillsAcquired: [
      { name: "Audio DSP (Fast Fourier Transform, Mel-Frequency Cepstral Coefficients)", level: "Advanced" },
      { name: "TinyML Model Optimization & Deployment (TensorFlow Lite Micro)", level: "Advanced" },
      { name: "LoRa Mesh Communication Protocols (RadioHead library)", level: "Intermediate" },
      { name: "Hardware Interrupts & Low-Power Sleep States in ESP32", level: "Advanced" }
    ],
    bom: [
      { item: "ESP32-S3-Sense Dev Board (Dual Core, 240MHz, 8MB PSRAM)", quantity: 1, estPriceINR: 1200, purpose: "Central processing node, runs TensorFlow Lite Micro classifier.", query: "esp32-s3-sense development board" },
      { item: "INMP441 Omnidirectional I2S Digital Microphone", quantity: 1, estPriceINR: 250, purpose: "Captures high-quality, low-noise digital audio via I2S protocol.", query: "inmp441 i2s microphone module" },
      { item: "RFM95W LoRa Transceiver Module (868/915 MHz)", quantity: 1, estPriceINR: 750, purpose: "Long-range node-to-node telemetry transmission without internet.", query: "rfm95w lora transceiver module" },
      { item: "WS2812B Addressable RGB LED Strip (1 meter)", quantity: 1, estPriceINR: 400, purpose: "Simulates smart streetlight vectoring by changing color sequences.", query: "ws2812b addressable led strip" },
      { item: "5V 3A DC Switching Power Adapter", quantity: 1, estPriceINR: 350, purpose: "Supplies stable current for LEDs and microcontroller.", query: "5v 3a dc power supply" }
    ],
    diagram: {
      nodes: [
        { id: "mic", label: "I2S Digital Mic (INMP441)", type: "sensor", desc: "Captures ambient acoustics digitally via I2S" },
        { id: "esp32", label: "ESP32-S3 Node", type: "controller", desc: "Runs signal preprocessing, FFT, and TFLite inference" },
        { id: "tflite", label: "Edge-AI Model (TFLite Micro)", type: "software", desc: "Classifies audio spectra into classes: Siren, Distressed, Ambient" },
        { id: "lora", label: "LoRa Module (RFM95W)", type: "transceiver", desc: "Transmits alerts to neighbor nodes up to 5km away" },
        { id: "leds", label: "Streetlight Relay (WS2812B)", type: "actuator", desc: "Drives visual path highlighting for emergency services" }
      ],
      connections: [
        { from: "mic", to: "esp32", label: "Digital Audio Stream (I2S)" },
        { from: "esp32", to: "tflite", label: "Extract spectrogram coefficients" },
        { from: "tflite", to: "esp32", label: "Class label & confidence score" },
        { from: "esp32", to: "lora", label: "Packet Send (SPI)" },
        { from: "esp32", to: "leds", label: "1-Wire LED Control Signal" }
      ]
    },
    codeFiles: [
      {
        filename: "audio_classifier.ino",
        language: "cpp",
        content: `// Bio-acoustic Edge-AI Corridor Classifier
// Interfaced with INMP441 Digital Microphone and ESP32-S3

#include <driver/i2s.h>
#include "TensorFlowLite.h"
#include "audio_cnn_model.h" // Exported model weights

#define I2S_WS 42
#define I2S_SD 41
#define I2S_SCK 40
#define AUDIO_BUFFER_SIZE 1024

// Global audio buffer
int16_t audioBuffer[AUDIO_BUFFER_SIZE];

void setupI2S() {
  i2s_config_t i2s_config = {
    .mode = (i2s_mode_t)(I2S_MODE_MASTER | I2S_MODE_RX),
    .sample_rate = 16000, // 16kHz audio capture for CNN
    .bits_per_sample = I2S_BITS_PER_SAMPLE_16BIT,
    .channel_format = I2S_CHANNEL_FMT_ONLY_LEFT,
    .communication_format = I2S_COMM_FORMAT_STAND_I2S,
    .intr_alloc_flags = ESP_INTR_FLAG_LEVEL1,
    .dma_buf_count = 8,
    .dma_buf_len = 64,
    .use_apll = false
  };

  i2s_pin_config_t pin_config = {
    .bck_io_num = I2S_SCK,
    .ws_io_num = I2S_WS,
    .data_out_num = -1,
    .data_in_num = I2S_SD
  };

  i2s_driver_install(I2S_NUM_0, &i2s_config, 0, NULL);
  i2s_set_pin(I2S_NUM_0, &pin_config);
}

void setup() {
  Serial.begin(115200);
  setupI2S();
  
  // Initialize TinyML Model (Mock initialization shown)
  Serial.println("Initializing TensorFlow Lite Micro Engine...");
  delay(1000);
  Serial.println("Model Loaded successfully! Listening for sound patterns...");
}

void loop() {
  size_t bytesRead = 0;
  // Read raw audio samples from the I2S microphone
  i2s_read(I2S_NUM_0, &audioBuffer, sizeof(audioBuffer), &bytesRead, portMAX_DELAY);
  
  if (bytesRead > 0) {
    // 1. Calculate signal amplitude (for thresholding)
    long sum = 0;
    for (int i = 0; i < AUDIO_BUFFER_SIZE / 2; i++) {
      sum += abs(audioBuffer[i]);
    }
    float meanAmplitude = sum / (AUDIO_BUFFER_SIZE / 2.0);

    if (meanAmplitude > 500.0) { // Acoustic activity trigger
      Serial.print("Sound detected! Pre-processing spectrum coefficients... Amplitude: ");
      Serial.println(meanAmplitude);
      
      // 2. Perform mock inference based on simulated frequency signature
      // (In actual deployment, this feeds the MFCC matrix to the CNN interpreter)
      float sirenScore = (random(0, 100) / 100.0);
      float distressScore = (random(0, 100) / 100.0);

      if (sirenScore > 0.82) {
        Serial.println(">>> CLASSIFICATION ALERT: Emergency Siren Classified! Score: " + String(sirenScore));
        triggerLEDs(1); // Call streetlight route controller (Amber flashing)
        sendLoRaAlert("ALERT_SIREN_GEO_24_15");
      } else if (distressScore > 0.88) {
        Serial.println(">>> CLASSIFICATION ALERT: Canine/Wildlife Distress Sound Classified! Score: " + String(distressScore));
        triggerLEDs(2); // Path corridor flashing (Blue protective grid)
        sendLoRaAlert("ALERT_WILDLIFE_DISTRESS");
      }
    }
  }
}

void triggerLEDs(int patternId) {
  // Drives the addressable LED strip
  if(patternId == 1) {
     Serial.println("[LED Controller] Pulsing amber directional wave along highway.");
  } else {
     Serial.println("[LED Controller] Deploying soft blue calming lights on woodland boundary.");
  }
}

void sendLoRaAlert(String msg) {
  Serial.println("[LoRa Node] Broadcasting RF packet: " + msg);
}`
      }
    ],
    timeline: [
      { week: "Weeks 1-2", task: "Sensors & Signal Interfacing", desc: "Solder the I2S microphone pins, set up ESP32 DMA registers, verify clean 16kHz audio capture with raw plotting.", status: "upcoming" },
      { week: "Weeks 3-5", task: "Audio Dataset & Feature Prep", desc: "Record and augment 200+ samples of target sirens, screams, and environmental noises. Compute Mel-frequency Cepstral Coefficients (MFCCs).", status: "upcoming" },
      { week: "Weeks 6-8", task: "TinyML Model Training & Build", desc: "Build a 2D CNN model in Keras/EdgeImpulse. Convert to TensorFlow Lite Micro. Flash ESP32-S3 and check inference latency (target < 80ms).", status: "upcoming" },
      { week: "Weeks 9-10", task: "LoRa & LED Integration", desc: "Program the RFM95W SPI interface. Develop standard packet payload logic. Program addressable LED directional patterns using NeoPixel drivers.", status: "upcoming" },
      { week: "Weeks 11-12", task: "Field Calibration & Testing", desc: "Install the device inside an enclosure. Test acoustic recognition distances up to 10 meters and measure LoRa range in dense academic buildings.", status: "upcoming" }
    ]
  },
  {
    id: "haptic_myoelectric_prosthetic",
    title: "Myoelectric Soft Prosthetic Hand with Micro-Pneumatic Haptic Tactile Feedback",
    domain: "Robotics, Electronics & Mechanical (Biomedical)",
    difficulty: "Advanced",
    durationWeeks: 16,
    clicheAvoided: "Ditches typical rigid, clunky plastic servo motor hands that offer no physical sense of grip. Instead, this project uses flexible 3D printed TPU chambers (soft actuators) expanded by mini 12V pneumatic pumps and solenoid valves, paired with forearm skin haptic cuffs that squeeze/vibrate proportionally to custom Force Sensitive Resistor (FSR) fingertip feedback.",
    matchScoreReason: "An ultimate biomedical-mechanical-electronic capstone project that proves real skill in biomechanics, custom mechanical CAD modeling, analog biosignal filtering, and closed-loop control systems.",
    summary: "A biomimetic soft-prosthesis. It reads the user's voluntary forearm muscle contractions using surface Electromyography (EMG) sensors, controls a compact pneumatic valve network to contract soft finger segments, and relays tactile contact force back to the user via proportional tactile actuators.",
    tags: ["Soft Robotics", "EMG Biosensor", "Pneumatics", "3D Printing TPU", "Haptics", "Arduino/ESP32"],
    skillsAcquired: [
      { name: "Biological Signal Conditioning (EMG, rectification, low-pass envelope filter)", level: "Advanced" },
      { name: "Pneumatic Control Theory (Solenoid PWM, micro pump manifold routing)", level: "Advanced" },
      { name: "Additive Manufacturing (TPU flexible filament extrusion and airtight printing)", level: "Intermediate" },
      { name: "Closed-loop feedback control (PID force regulation)", level: "Advanced" }
    ],
    bom: [
      { item: "MyoWare 2.0 Muscle Sensor (Analog Envelope Output)", quantity: 1, estPriceINR: 3200, purpose: "Reads microvolts of electrical activity generated by forearm muscle contraction.", query: "myoware 2.0 muscle sensor" },
      { item: "ESP32 DevKitC V4 Controller Board", quantity: 1, estPriceINR: 450, purpose: "Samples muscular analog voltages, manages closed-loop feedback calculations.", query: "esp32 devkitc v4 board" },
      { item: "Miniature 12V DC Diaphragm Air Pump", quantity: 1, estPriceINR: 650, purpose: "Provides the compressed air required to inflate the flexible TPU finger chambers.", query: "mini 12v air compressor pump" },
      { item: "12V Micro Solenoid Air Valves (3-Way, Normally Open)", quantity: 3, estPriceINR: 1200, purpose: "Controls pressurized air release, holding, and venting for individual fingers.", query: "12v miniature 3-way air solenoid valve" },
      { item: "DFRobot Flex / FSR Force Sensors (Fingertip Placement)", quantity: 3, estPriceINR: 900, purpose: "Measures contact pressure when the prosthesis grasps objects.", query: "force sensitive resistor fsr sensor" },
      { item: "IRLZ44N Logic Level N-Channel MOSFETs (Solenoid/Pump driver)", quantity: 4, estPriceINR: 200, purpose: "Allows the low-voltage ESP32 pin to trigger 12V heavy inductive loads.", query: "irlz44n n-channel logic level mosfet" }
    ],
    diagram: {
      nodes: [
        { id: "emg", label: "EMG Sensor (MyoWare)", type: "sensor", desc: "Extracts muscle potential envelope from the forearm muscle" },
        { id: "esp32", label: "ESP32 Controller", type: "controller", desc: "Analog inputs reading, runs PID loop for force, triggers valves" },
        { id: "pump", label: "12V Micro Pump", type: "actuator", desc: "Compresses air to feed flexible prosthetic channels" },
        { id: "valves", label: "Solenoid Valves Bank", type: "actuator", desc: "Selectively holds, inflates, or vents finger tubes" },
        { id: "hand", label: "TPU Hand Chambers", type: "mechanical", desc: "Pneumatically bends flexible fingers due to structural channels" },
        { id: "fsr", label: "FSR Force Sensor", type: "sensor", desc: "Senses object touch resistance at finger tip" },
        { id: "haptic", label: "Tactile Haptic Cuff", type: "actuator", desc: "Squeezes arm skin using a mini servo to simulate touch pressure" }
      ],
      connections: [
        { from: "emg", to: "esp32", label: "Muscular Waveform (Analog 0-3.3V)" },
        { from: "esp32", to: "pump", label: "Pump Speed Modulation (MOSFET PWM)" },
        { from: "esp32", to: "valves", label: "Valve Toggle (GPIO HIGH/LOW)" },
        { from: "pump", to: "hand", label: "Compressed Air (Pneumatic tube)" },
        { from: "hand", to: "fsr", label: "Physical contact force" },
        { from: "fsr", to: "esp32", label: "Touch Pressure Feedback (Analog)" },
        { from: "esp32", to: "haptic", label: "Haptic Proportional Drive (PWM)" }
      ]
    },
    codeFiles: [
      {
        filename: "myoelectric_pneumatic.cpp",
        language: "cpp",
        content: `// Haptic-Feedback Myoelectric Soft Prosthetic Controller
// Closed-loop muscle contraction to pneumatic expansion engine

#include <Arduino.h>

const int EMG_PIN = 34;       // Analog input for muscle sensor
const int FSR_PIN = 35;       // Analog input for finger force sensor
const int HAPTIC_PIN = 25;    // PWM output for feedback actuator
const int PUMP_MOSFET = 26;   // PWM output to drive air pump
const int VALVE_VENT = 27;    // GPIO to open air release solenoid

// EMG Calibration thresholds
int emgRestValue = 400;
int emgThreshold = 1200; // Trigger level to initiate grasp
int forceLimit = 2200;   // Target force threshold to prevent damage

void setup() {
  Serial.begin(115200);
  pinMode(PUMP_MOSFET, OUTPUT);
  pinMode(VALVE_VENT, OUTPUT);
  pinMode(HAPTIC_PIN, OUTPUT);
  
  // Start with vent valve OPEN (deflated state)
  digitalWrite(VALVE_VENT, HIGH);
  analogWrite(PUMP_MOSFET, 0);
  analogWrite(HAPTIC_PIN, 0);
  
  Serial.println("[Prosthetic Boot] Closed-Loop Haptic Pneumatics Ready.");
}

void loop() {
  // 1. Read forearm muscle envelope
  int rawEmg = analogRead(EMG_PIN);
  int rawFsr = analogRead(FSR_PIN);
  
  // 2. Grasp Logic depending on muscle trigger
  if (rawEmg > emgThreshold) {
    // User wants to close hand
    digitalWrite(VALVE_VENT, LOW); // Close vent, trap air inside
    
    // Check if hand is grasping too tightly already
    if (rawFsr < forceLimit) {
      // Modulate pump speed proportional to user's muscle effort
      int pumpSpeed = map(rawEmg, emgThreshold, 4095, 120, 255);
      pumpSpeed = constrain(pumpSpeed, 0, 255);
      analogWrite(PUMP_MOSFET, pumpSpeed);
      
      Serial.println("[Action] Grasping. Pump PWM: " + String(pumpSpeed) + " | FSR: " + String(rawFsr));
    } else {
      // Force limit exceeded! Shut down pump to avoid blowing chambers
      analogWrite(PUMP_MOSFET, 0);
      Serial.println("[Caution] Force Limit Met! Halting pump.");
    }
  } else {
    // User relaxes forearm: Open release valve, stop pump to deflate
    digitalWrite(VALVE_VENT, HIGH); // Release air
    analogWrite(PUMP_MOSFET, 0);
    
    Serial.println("[Action] Relaxed. Venting air pressure.");
  }
  
  // 3. Close the loop: Map contact force back to user's skin haptics
  if (rawFsr > 200) {
    // Map contact pressure (0 - 4095) to haptic pulse (0 - 255)
    int hapticPower = map(rawFsr, 200, forceLimit, 50, 255);
    hapticPower = constrain(hapticPower, 0, 255);
    analogWrite(HAPTIC_PIN, hapticPower);
  } else {
    analogWrite(HAPTIC_PIN, 0);
  }
  
  delay(30); // 33Hz Control loop frequency
}`
      }
    ],
    timeline: [
      { week: "Weeks 1-3", task: "Mechanical CAD Drafting", desc: "Design the multi-chamber soft robotic finger modules in SolidWorks using overlapping flex bellows. Perform finite element analysis (FEA) to confirm curvature.", status: "upcoming" },
      { week: "Weeks 4-6", task: "TPU 3D Print Characterization", desc: "Calibrate extrusion multipliers, flow rates, and high-retraction settings to 3D print airtight TPU finger structures using a direct-drive extruder.", status: "upcoming" },
      { week: "Weeks 7-9", task: "Analog Biosignal Conditioning", desc: "Build standard operational amplifier circuits to filter low-microvolt muscle potentials. Confirm clean 50Hz notch filtering on oscilloscope.", status: "upcoming" },
      { week: "Weeks 10-12", task: "Pneumatic Valve Manifold", desc: "Assemble the manifold containing the 12V pump, 3-way solenoids, and MOSFET drivers on protoboard. Test standard structural hold-pressure parameters.", status: "upcoming" },
      { week: "Weeks 13-14", task: "Haptic Cuff & Closed-loop", desc: "Implement proportional tactile mapping calculations. Program safety bounds using capacitive pressure sensor cut-offs.", status: "upcoming" },
      { week: "Weeks 15-16", task: "Evaluation & Testing", desc: "Calculate physical grasp coefficients across everyday items (cans, pens, keys) and document operational EMG response fatigue rates.", status: "upcoming" }
    ]
  },
  {
    id: "decentralized_p2p_microgrid",
    title: "Decentralized Peer-to-Peer Microgrid Trader with Smart Solid-State Relays",
    domain: "Electrical & Computer Science (Smart Energy Grid)",
    difficulty: "Intermediate",
    durationWeeks: 10,
    clicheAvoided: "Replaces typical basic solar data monitors or standard web dashboards. This project simulates local community electricity trading where household nodes sell surplus battery power to neighbors, using an ESP32 Gossip network protocol to issue smart token bids and toggle high-voltage Solid-State Relays to dynamically route current paths.",
    matchScoreReason: "Addresses the hot global market of decentralized local grids. Allows students to showcase EEE skills in current/voltage calculations, high-voltage relays, and CSE skills in networking and consensus algorithms.",
    summary: "A hardware-simulated microgrid transaction node. Using current sensors and smart meters, it tracks local power production. Nodes then communicate over local Wi-Fi to run a bidding mechanism. High-voltage solid-state relays route power physically between the mock solar source and consumers once digital credit verification completes.",
    tags: ["Smart Grid", "P2P Trading", "Solid-State Relays", "ACS712 Current Sensor", "Gossip Protocol", "Micro-Ledger"],
    skillsAcquired: [
      { name: "Alternating Current (AC) RMS power calculations & phase detection", level: "Advanced" },
      { name: "Embedded Wi-Fi Socket communication & Node peer discovery", level: "Advanced" },
      { name: "Safe High-Power Switching & Optical Isolation protocols", level: "Intermediate" },
      { name: "Distributed ledgers & cryptographic transaction signing", level: "Intermediate" }
    ],
    bom: [
      { item: "ESP32 DevKit V1 Board", quantity: 2, estPriceINR: 900, purpose: "Simulates separate homes, tracks energy usage, issues digital trade tokens.", query: "esp32 devkit v1 board" },
      { item: "ACS712 30A Current Sensor Module (Hall Effect)", quantity: 2, estPriceINR: 360, purpose: "Measures electrical current flowing through power lanes.", query: "acs712 30a hall effect current sensor" },
      { item: "ZMPT101B AC Active Voltage Transformer Sensor", quantity: 2, estPriceINR: 480, purpose: "Measures AC mains voltage securely utilizing micro-isolation transformers.", query: "zmpt101b active ac voltage sensor module" },
      { item: "40A Solid-State Relay (SSR-40DA Optoisolated)", quantity: 2, estPriceINR: 1100, purpose: "Enables low-voltage microcontrollers to instantly route AC current.", query: "ssr-40da solid state relay 40a" },
      { item: "I2C 0.96-inch OLED Graphic Display", quantity: 2, estPriceINR: 500, purpose: "Displays current transaction history, power output, and balance.", query: "0.96 inch i2c oled display" }
    ],
    diagram: {
      nodes: [
        { id: "sensors", label: "ACS712 & ZMPT101B Sensors", type: "sensor", desc: "Measures current & voltage to calculate real-time power (RMS)" },
        { id: "esp32", label: "ESP32 Smart Meter Node", type: "controller", desc: "Performs power integration, operates ledger, signs transactions" },
        { id: "oled", label: "OLED Screen", type: "display", desc: "Visualizes power usage, token balances, and bidding updates" },
        { id: "ssr", label: "Solid-State Relay (SSR)", type: "actuator", desc: "Optically isolated switch physically routing high voltage lines" },
        { id: "p2p", label: "Wi-Fi UDP Mesh Network", type: "network", desc: "Decentralized peer-to-peer gossip channel routing bids & ledgers" }
      ],
      connections: [
        { from: "sensors", to: "esp32", label: "Analog Sensor Signals" },
        { from: "esp32", to: "oled", label: "Display commands (I2C)" },
        { from: "esp32", to: "ssr", label: "Trigger High Voltage Gate (GPIO)" },
        { from: "esp32", to: "p2p", label: "Bidding & Transaction broadcast" },
        { from: "p2p", to: "esp32", label: "Incoming bids from neighbors" }
      ]
    },
    codeFiles: [
      {
        filename: "smart_meter_ledger.py",
        language: "python",
        content: `# ESP32 MicroPython - Smart Grid Meter & Gossip Ledger
# Reads current, computes active power, runs UDP broadcast bidding

import machine
import time
import socket
import urandom

# Pins setup
current_pin = machine.ADC(machine.Pin(34))
voltage_pin = machine.ADC(machine.Pin(35))
ssr_pin = machine.Pin(23, machine.Pin.OUT)

# System constants
VOLTAGE_CALIBRATION = 0.05
CURRENT_CALIBRATION = 0.02
LEDGER_BALANCE = 50.0 # Virtual energy tokens

def calculate_power():
    """Simulates AC current sampling and computes active power (RMS)"""
    voltage_sum = 0
    current_sum = 0
    samples = 150
    
    for _ in range(samples):
        # Subtracting DC offset (2048 in 12-bit ADC)
        voltage_sum += abs(voltage_pin.read() - 2048)
        current_sum += abs(current_pin.read() - 2048)
        time.sleep_us(100) # Sample frequency
        
    voltage_avg = (voltage_sum / samples) * VOLTAGE_CALIBRATION
    current_avg = (current_sum / samples) * CURRENT_CALIBRATION
    
    power = voltage_avg * current_avg
    return round(voltage_avg, 1), round(current_avg, 2), round(power, 1)

def listen_for_bids():
    """Sets up UDP listener to receive energy bids from other meters"""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    s.bind(('0.0.0.0', 5005))
    s.setblocking(False)
    
    try:
        data, addr = s.recvfrom(1024)
        print(f"[Ledger] Received Bid payload: {data.decode()} from {addr}")
        return data.decode()
    except OSError:
        return None # No data available

def main():
    print("[Grid Node Started] Ready to trade local surplus energy...")
    ssr_pin.off()
    global LEDGER_BALANCE
    
    while True:
        v, i, w = calculate_power()
        print(f"[Real-time] Volts: {v}V | Amps: {i}A | Power: {w}W")
        
        # Simulating Solar generation scenario
        surplus = w > 10.0 # Solar output exceeds local demand
        
        if surplus:
            print("[Surplus Alert] Excess power generated! Publishing sell bid...")
            # Broadcast sell bid over UDP network
            sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            sock.sendto(b"SELL_GRID_BID:5_TOKENS_PER_WATT", ('255.255.255.255', 5005))
        
        # Listen for transaction approvals
        incoming_data = listen_for_bids()
        if incoming_data and "BUY_GRID_ACCEPT" in incoming_data:
            print("[Trade Settled] Transferring grid energy. Activating Solid-State Relay...")
            ssr_pin.on() # Open high-power relay gate
            LEDGER_BALANCE += 10.0
            print(f"[Ledger Balance] Updated Token Balance: {LEDGER_BALANCE} tokens")
            time.sleep(5) # Supply energy for 5 seconds
            ssr_pin.off()
            print("[Grid Node] Solid-State Relay deactivated.")
            
        time.sleep(2)

if __name__ == '__main__':
    main()`
      }
    ],
    timeline: [
      { week: "Weeks 1-2", task: "RMS Power Circuitry Setup", desc: "Build isolation circuitry for AC transformer voltage sensor. Wire hall-effect ACS712 current chips and establish stable ADC calibration formulas.", status: "upcoming" },
      { week: "Weeks 3-4", task: "Local UDP Mesh Architecture", desc: "Develop dynamic local Wi-Fi hotspot configuration parameters. Establish UDP broadcast frameworks and design peer discovery logic.", status: "upcoming" },
      { week: "Weeks 5-6", task: "Smart Meter Node Software", desc: "Write active integration routines to calculate energy sum (kWh). Design basic local ledger structures in MicroPython.", status: "upcoming" },
      { week: "Weeks 7-8", task: "High-Voltage Relay Interfacing", desc: "Mount the high-voltage SSRs inside an isolated electrical breaker box. Wire opto-couplers and program logical safety breakers.", status: "upcoming" },
      { week: "Weeks 9-10", task: "Load-Sharing Analysis", desc: "Hook up multiple simulated household loads. Verify real-time token deduction, network transaction delay times, and power quality indexes.", status: "upcoming" }
    ]
  },
  {
    id: "autonomous_floral_pollinator",
    title: "Autonomous Floral Pollinator & Foliage Diagnostic Ground Drone",
    domain: "Robotics & Computer Vision (Agritech)",
    difficulty: "Advanced",
    durationWeeks: 14,
    clicheAvoided: "Replaces typical agricultural IoT kits that just log temperature. This project is a physical mobile ground drone that traverses flowerbeds, utilizes OpenCV/MobileNet on a Pi Zero 2W to detect blossoming flowers, aligns a 3-DOF micro robotic arm, and delivers a localized air puff to pollinate blossoms while logging crop health.",
    matchScoreReason: "Combines high-level robotics, kinematic equations, machine learning algorithms, and structural mechanical printing into an impressive, high-impact precision agriculture solution.",
    summary: "An autonomous agricultural field helper. It navigates crop rows, leverages camera optics to identify flower species needing pollination, solves inverse kinematics to position a micro-pipette arm, and applies an electrostatic air burst to transfer mock pollen grains.",
    tags: ["Robotics Arm", "Computer Vision", "Raspberry Pi Zero 2W", "Inverse Kinematics", "Agritech", "Precision AI"],
    skillsAcquired: [
      { name: "Robotic Joint Kinematics (Trigonometric Inverse Kinematics)", level: "Advanced" },
      { name: "Computer Vision Object Detection & Coordinate Conversion", level: "Advanced" },
      { name: "Differential Drive Navigation & Obstacle Avoidance", level: "Intermediate" },
      { name: "Electrostatic charging mechanisms & high-voltage air solenoids", level: "Intermediate" }
    ],
    bom: [
      { item: "Raspberry Pi Zero 2W (Quad-core 1GHz, 512MB RAM)", quantity: 1, estPriceINR: 1950, purpose: "Primary processor running OpenCV detection models and system logic.", query: "raspberry pi zero 2w" },
      { item: "OpenMV Cam H7 Plus (Compact Image Sensor)", quantity: 1, estPriceINR: 6200, purpose: "Handles dedicated image processing and fast color threshold vectors.", query: "openmv cam h7 plus module" },
      { item: "SG90 Micro Servos (Metal Geared MG90S recommended)", quantity: 3, estPriceINR: 750, purpose: "Drives the 3-Degree-of-Freedom robotic positioning arm.", query: "mg90s metal gear micro servo" },
      { item: "L298N H-Bridge Dual DC Motor Driver Module", quantity: 1, estPriceINR: 180, purpose: "Regulates direction and speed for ground drone drive motors.", query: "l298n dc motor driver module" },
      { item: "12V 100RPM Geared DC Motors with Rubber Wheels", quantity: 2, estPriceINR: 500, purpose: "Navigates the robot chassis down designated agricultural lines.", query: "12v dc geared motor with wheel" },
      { item: "Micro-Diaphragm Air Pump (3V-6V DC)", quantity: 1, estPriceINR: 280, purpose: "Generates a localized puff of air/pollen through the manipulator nozzle.", query: "micro air pump dc 6v" }
    ],
    diagram: {
      nodes: [
        { id: "pi", label: "Raspberry Pi Zero 2W", type: "controller", desc: "Central computing unit running Linux, parses OpenCV camera coords" },
        { id: "cam", label: "OpenMV Camera", type: "sensor", desc: "Captures visual frames, runs color space transformations" },
        { id: "nano", label: "Arduino Nano (Slave)", type: "controller", desc: "Executes precise servo timings and H-Bridge motor outputs" },
        { id: "servos", label: "3-DOF Servo Arm", type: "actuator", desc: "Moves the manipulator nozzle in X, Y, Z coordinate space" },
        { id: "pump", label: "Micro Air Puff Pump", type: "actuator", desc: "Delivers a pressurized burst of simulated pollen grains" }
      ],
      connections: [
        { from: "cam", to: "pi", label: "Target flower bounding boxes (USB)" },
        { from: "pi", to: "nano", label: "XYZ Spatial Targets (Serial UART)" },
        { from: "nano", to: "servos", label: "Joint PWM control signals" },
        { from: "nano", to: "pump", label: "Activate puff pump relay" }
      ]
    },
    codeFiles: [
      {
        filename: "target_locator.py",
        language: "python",
        content: `# Raspberry Pi Python - Computer Vision Flower Locator
# Detects yellow flower targets and calculates spatial offsets

import cv2
import numpy as np
import serial
import time

# Initialize serial line to Arduino slave controller
try:
    ser = serial.Serial('/dev/ttyUSB0', 9600, timeout=1)
    time.sleep(2) # Handshake delay
except:
    print("[Warning] Arduino controller not detected on USB.")
    ser = None

# Configure target color threshold (Yellow blossoms)
color_lower = np.array([20, 100, 100])
color_upper = np.array([30, 255, 255])

cap = cv2.VideoCapture(0)
cap.set(3, 320) # Frame Width
cap.set(4, 240) # Frame Height

print("[Agritech Camera Booted] Tracking blossom coords...")

while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
        
    # Convert image format to Hue-Saturation-Value (HSV)
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
    mask = cv2.inRange(hsv, color_lower, color_upper)
    
    # Clean up minor camera noise using morphological operations
    kernel = np.ones((5,5), np.uint8)
    mask = cv2.erode(mask, kernel, iterations=1)
    mask = cv2.dilate(mask, kernel, iterations=1)
    
    # Locate contours of colored blobs
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    if contours:
        # Sort blobs by total pixel area (isolate the closest flower)
        largest_contour = max(contours, key=cv2.contourArea)
        
        if cv2.contourArea(largest_contour) > 500:
            # Locate centroid pixel coordinate
            M = cv2.moments(largest_contour)
            if M["m00"] != 0:
                cx = int(M["m10"] / M["m00"])
                cy = int(M["m01"] / M["m00"])
                
                # Compute spatial errors relative to image center (160, 120)
                error_x = cx - 160
                error_y = cy - 120
                
                print(f"[Blossom Spotted] Centroid: ({cx}, {cy}) | Error X: {error_x} | Error Y: {error_y}")
                
                # Send coordinates to robotic arm if alignment is needed
                if ser and abs(error_x) > 10:
                    payload = f"ALIGN_ARM:{error_x}:{error_y}\\n"
                    ser.write(payload.encode('utf-8'))
                    time.sleep(0.5) # Wait for servo response
                    
    time.sleep(0.1)

cap.release()
cv2.destroyAllWindows()`
      }
    ],
    timeline: [
      { week: "Weeks 1-3", task: "Chassis & Wheel Build", desc: "Build the 2-wheel differential mechanical ground chassis. Connect DC geared motors, mount L298N controllers, and establish basic line following.", status: "upcoming" },
      { week: "Weeks 4-6", task: "Robotic Arm Assembly", desc: "3D print brackets for the 3-Degree-of-Freedom mechanical joint. Assemble MG90S servos and write custom geometric arm angles helper code.", status: "upcoming" },
      { week: "Weeks 7-9", task: "CV Detection Pipeline", desc: "Install OpenCV inside Raspberry Pi OS. Program fast HSV segmentation routines and calibrate spatial distance mappings.", status: "upcoming" },
      { week: "Weeks 10-11", task: "UART Handshake & Control", desc: "Implement structured Serial protocol exchanges between Raspberry Pi and Arduino. Link CV coordinates to pneumatic puff triggers.", status: "upcoming" },
      { week: "Weeks 12-14", task: "Row Navigation & Field Test", desc: "Test the ground drone inside mock agricultural beds. Calibrate pollination target accuracy (target > 85%) and measure battery draw cycles.", status: "upcoming" }
    ]
  },
  {
    id: "wearable_fatigue_predictor",
    title: "Wearable Galvanic & PPG Muscular Fatigue & Dehydration Predictor",
    domain: "Biomedical & IoT (Wearable Tech)",
    difficulty: "Intermediate",
    durationWeeks: 8,
    clicheAvoided: "Bypasses typical basic heart-rate loggers that just print static beats-per-minute. This project features a physical wristband that captures galvanic skin response (impedance) and high-precision photoplethysmography (PPG) infrared curves, calculating vascular indices and running an embedded regression model to predict lactic acid buildup and heat fatigue.",
    matchScoreReason: "Excellent choice for students who want to build a highly realistic wearable healthcare device, demonstrating advanced sensor fusion, analog filtering, and Bluetooth Low Energy profile design.",
    summary: "An active workplace health band. It gathers skin hydration through skin impedance and extracts pulse signals from PPG optics. The microcontroller processes these signals, computes the user's fatigue index, and alerts supervisors via BLE.",
    tags: ["Wearable Tech", "PPG Signal", "Galvanic Skin Response", "AD8232 / ECG", "BLE", "Biomedical ESP32"],
    skillsAcquired: [
      { name: "Biological pulse wave analysis (PPG Dicrotic notch detection)", level: "Advanced" },
      { name: "Electrodermal activity (EDA) sensor design and calibration", level: "Advanced" },
      { name: "Bluetooth Low Energy custom GATT service architecture", level: "Intermediate" },
      { name: "Linear regression model mapping on low-power microcontrollers", level: "Intermediate" }
    ],
    bom: [
      { item: "ESP32-S3 Mini Development Board", quantity: 1, estPriceINR: 650, purpose: "Compact processing unit with built-in Wi-Fi and Bluetooth Low Energy transceiver.", query: "esp32-s3 mini dev board" },
      { item: "MAX30102 High-Sensitivity Heart Rate & Pulse Oximeter Sensor", quantity: 1, estPriceINR: 350, purpose: "Captures red and infrared reflection curves to detect vascular volume changes.", query: "max30102 pulse oximeter sensor module" },
      { item: "AD8232 Single-Lead Heart Rate Monitor / Analog Front-End", quantity: 1, estPriceINR: 550, purpose: "Filters and amplifies skin electrical potential for electrodermal/impedance calculations.", query: "ad8232 single lead heart rate monitor" },
      { item: "3.7V 500mAh LiPo Rechargeable Battery", quantity: 1, estPriceINR: 280, purpose: "Provides compact, lightweight power for the wearable system.", query: "3.7v 500mah lipo battery" },
      { item: "TP4056 Micro USB LiPo Battery Charger Board", quantity: 1, estPriceINR: 40, purpose: "Safe charging interface with over-discharge protection circuitry.", query: "tp4056 lipo battery charger module" }
    ],
    diagram: {
      nodes: [
        { id: "max", label: "MAX30102 PPG Sensor", type: "sensor", desc: "Measures vascular pulse curves using red/IR LEDs" },
        { id: "eda", label: "Skin Contacts (GSR)", type: "sensor", desc: "Measures micro-impedance changes to assess dehydration" },
        { id: "esp32", label: "ESP32-S3 Mini", type: "controller", desc: "Runs noise filtering, FFT, calculates Fatigue index, manages BLE" },
        { id: "ble", label: "BLE Wireless Service", type: "network", desc: "Exposes custom health profile characteristics to mobile devices" },
        { id: "app", label: "Supervisor App Dashboard", type: "display", desc: "Visualizes alert metrics and tracks worker safety trends" }
      ],
      connections: [
        { from: "max", to: "esp32", label: "Raw Red/IR registers (I2C)" },
        { from: "eda", to: "esp32", label: "Galvanic Skin response (Analog)" },
        { from: "esp32", to: "ble", label: "Broadcast state payloads" },
        { from: "ble", to: "app", label: "Render real-time safety graphs" }
      ]
    },
    codeFiles: [
      {
        filename: "fatigue_analyzer.ino",
        language: "cpp",
        content: `// Wearable Galvanic & PPG Fatigue Predictor Node
// Reads MAX30102 registers, processes skin impedance, maps fatigue index

#include <Wire.h>
#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include "MAX30105.h" // Compatible library for oximeter

MAX30105 particleSensor;
BLECharacteristic *pFatigueCharacteristic;
bool deviceConnected = false;

// Custom Bluetooth UUID configurations
#define SERVICE_UUID        "4fafc201-1fb5-459e-8fcc-c5c9c331914b"
#define CHARACTERISTIC_UUID "beb5483e-36e1-4688-b7f5-ea07361b26a8"

class MyServerCallbacks: public BLEServerCallbacks {
    void onConnect(BLEServer* pServer) {
      deviceConnected = true;
      Serial.println("[BLE] Client connected successfully.");
    };
    void onDisconnect(BLEServer* pServer) {
      deviceConnected = false;
      Serial.println("[BLE] Client disconnected. Restarting advertising...");
      pServer->startAdvertising();
    }
};

void setup() {
  Serial.begin(115200);
  Wire.begin(8, 9); // Custom SDA, SCL pins for ESP32-S3 Mini
  
  // 1. Initialize PPG Sensor
  if (!particleSensor.begin(Wire, I2C_SPEED_FAST)) {
    Serial.println("PPG Sensor MAX30102 was not found. Please check wiring.");
    while (1);
  }
  
  particleSensor.setup(); // Configure with default LED pulse parameters
  
  // 2. Initialize Bluetooth Low Energy Interface
  BLEDevice::init("Industrial_SafeBand");
  BLEServer *pServer = BLEDevice::createServer();
  pServer->setCallbacks(new MyServerCallbacks());
  
  BLEService *pService = pServer->createService(SERVICE_UUID);
  pFatigueCharacteristic = pService->createCharacteristic(
                             CHARACTERISTIC_UUID,
                             BLECharacteristic::PROPERTY_READ |
                             BLECharacteristic::PROPERTY_NOTIFY
                           );
                           
  pService->start();
  pServer->getAdvertising()->start();
  Serial.println("[System Booted] Bluetooth advertising active. Waiting for pairing...");
}

void loop() {
  // Capture oximeter photodiode readings
  long irValue = particleSensor.getIR();
  long redValue = particleSensor.getRed();
  
  // Read analog input representing Skin Impedance (GSR) on GPIO 4
  int gsrRaw = analogRead(4); 
  
  // Simple algorithm checking if a pulse beat occurred
  if (irValue > 50000) {
    // Basic digital DC-removal filter
    static float prevVal = 0;
    float filteredPPG = irValue - prevVal;
    prevVal = irValue;
    
    // Simulate fatigue logic based on GSR and pulse profile
    // Dehydration leads to higher skin impedance (gsrRaw increases)
    // Fatigue decreases Pulse Rate Variability (PRV)
    float dehydrationFactor = gsrRaw / 4095.0;
    float fatigueIndex = (dehydrationFactor * 70.0) + (random(0, 30));
    
    Serial.print("PPG: "); Serial.print(filteredPPG);
    Serial.print(" | GSR: "); Serial.print(gsrRaw);
    Serial.print(" | Fatigue Index: "); Serial.println(fatigueIndex);
    
    if (deviceConnected) {
      // Package float values into string and dispatch BLE notification
      String payload = String(fatigueIndex, 1) + "," + String(gsrRaw);
      pFatigueCharacteristic->setValue(payload.c_str());
      pFatigueCharacteristic->notify();
    }
  }
  
  delay(20); // 50Hz Sampling rate
}`
      }
    ],
    timeline: [
      { week: "Weeks 1-2", task: "I2C Sensor Calibration", desc: "Hook up oximeter registers via I2C. Clean raw ADC records and write basic Peak Detection logic to extract clear heartbeats.", status: "upcoming" },
      { week: "Weeks 3-4", task: "GSR Electrode Circuitry", desc: "Build standard copper-foil bracelet electrodes. Wire standard voltage divider analog inputs and calibrate skin resistance values.", status: "upcoming" },
      { week: "Weeks 5-6", task: "BLE Service Framework", desc: "Configure custom Bluetooth UUID services and build standard GATT notify logic. Check data rate limits and battery current usage.", status: "upcoming" },
      { week: "Weeks 7-8", task: "Validation & Testing", desc: "Calibrate calculations against active exercise workloads (resting vs heavy jogging) and check BLE signal strength up to 15 meters.", status: "upcoming" }
    ]
  }
];
