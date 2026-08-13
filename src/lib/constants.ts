/**
 * Central data store for the portfolio.
 * All personal information, projects, skills, and content are defined here.
 * No data is hardcoded in components — everything references this file.
 */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// ─── Personal Information ─────────────────────────────────────────────────────

export const PERSONAL = {
  name: "Krishna Gupta",
  title: "Hardware Engineer",
  email: "gkrishna7976@gmail.com",
  phone: "+91-7976950132",
  location: "Bengaluru, India",
  university: "BMS College of Engineering",
  degree: "B.E. in Electronics & Communication Engineering",
  cgpa: "8.92",
  graduationYear: "2027",
  github: "https://github.com/krishnag-12",
  githubUsername: "krishnag-12",
  linkedin: "https://www.linkedin.com/in/krishnagupta125/",
  instagram: "https://www.instagram.com/krishna.gupta_88/",
  resumeUrl: `${basePath}/resume.pdf`,
  bio: "Electronics and Communication Engineering student at BMS College of Engineering, Bengaluru. I design processors, build embedded systems, and engineer hardware that operates at the intersection of silicon, firmware, and physics. My work spans RTL design in Verilog and SystemVerilog, embedded systems development on ESP32 and FreeRTOS, custom PCB engineering, and RF communication systems — with a published patent in disaster-alert infrastructure.",
  shortBio: "I design processors, build embedded systems, and engineer hardware that works.",
} as const;

// ─── Animated Headlines ───────────────────────────────────────────────────────

export const HERO_TITLES = [
  "Hardware Engineer",
  "RTL Designer",
  "Embedded Systems Engineer",
  "Digital Architect",
  "FPGA Developer",
] as const;

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Patent", href: "#patent" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
] as const;

// ─── Technical Expertise Domains ──────────────────────────────────────────────

export const EXPERTISE_DOMAINS = [
  {
    title: "Digital Design & RTL",
    description:
      "Designing processor datapaths, control units, and digital logic from specification to verified silicon-ready RTL. Proficient in Verilog and SystemVerilog with industry-standard verification methodologies.",
    skills: ["Verilog HDL", "SystemVerilog", "RISC-V", "FSM Design", "FPGA Synthesis", "UVM"],
    icon: "cpu" as const,
  },
  {
    title: "Embedded Systems",
    description:
      "Building firmware and real-time systems on constrained hardware. Dual-core task scheduling with FreeRTOS, peripheral interfacing over SPI/I2C/UART, and hardware-software co-design from prototype to production.",
    skills: ["ESP32", "FreeRTOS", "Embedded C/C++", "SPI", "I2C", "GPIO", "ARM Assembly"],
    icon: "microchip" as const,
  },
  {
    title: "PCB & Hardware Engineering",
    description:
      "End-to-end PCB design from schematic capture to layout optimization. Analog signal routing with crosstalk minimization, power distribution networks, and design-for-reliability with BIST and watchdog recovery.",
    skills: ["KiCad", "PCB Layout", "Signal Integrity", "BIST", "Watchdog Timers", "DFR"],
    icon: "circuit-board" as const,
  },
  {
    title: "Communication & RF Systems",
    description:
      "Wireless protocol implementation and RF signal analysis. LoRa mesh networking for infrastructure-independent communication, antenna design simulation, and signal processing for aerospace applications.",
    skills: ["LoRa", "RF Analysis", "Ansys HFSS", "MATLAB", "Antenna Design", "Link Budgets"],
    icon: "radio" as const,
  },
] as const;

// ─── Skills ───────────────────────────────────────────────────────────────────

export type SkillCategory = {
  category: string;
  skills: { name: string; level: number }[];
};

export const SKILLS: SkillCategory[] = [
  {
    category: "Hardware Description Languages",
    skills: [
      { name: "Verilog HDL", level: 90 },
      { name: "SystemVerilog", level: 85 },
      { name: "UVM", level: 70 },
    ],
  },
  {
    category: "Programming Languages",
    skills: [
      { name: "C / Embedded C", level: 88 },
      { name: "C++", level: 75 },
      { name: "Python", level: 80 },
      { name: "ARM Assembly", level: 65 },
      { name: "Rust", level: 60 },
    ],
  },
  {
    category: "EDA & Simulation Tools",
    skills: [
      { name: "Xilinx Vivado", level: 90 },
      { name: "KiCad", level: 85 },
      { name: "Cadence", level: 70 },
      { name: "Ansys HFSS", level: 75 },
      { name: "MATLAB", level: 80 },
      { name: "Quartus", level: 70 },
      { name: "Proteus 8", level: 75 },
    ],
  },
  {
    category: "Embedded & Protocols",
    skills: [
      { name: "ESP32", level: 88 },
      { name: "FreeRTOS", level: 80 },
      { name: "SPI", level: 90 },
      { name: "I2C", level: 85 },
      { name: "LoRa (SX1278)", level: 85 },
      { name: "UART", level: 85 },
    ],
  },
] as const;

// ─── Projects ─────────────────────────────────────────────────────────────────

export type ProjectStatus = "Published" | "Complete" | "In Progress";
export type ProjectCategory = "RTL" | "Embedded" | "PCB" | "Systems" | "Software";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  status: ProjectStatus;
  category: ProjectCategory;
  techStack: string[];
  features: string[];
  challenges: string[];
  designDecisions: string[];
  lessonsLearned: string[];
  futureWork: string[];
  impact: string;
  githubUrl: string;
  featured: boolean;
  year: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "spectre",
    title: "S.P.E.C.T.R.E.",
    subtitle: "Secure Portable Encrypted Communication Terminal",
    description:
      "A secure, portable embedded communication terminal using ESP32, LoRa (SX1278), and FreeRTOS for off-grid, infrastructure-independent encrypted communication with AES-256-GCM and ECDH key exchange.",
    longDescription:
      "S.P.E.C.T.R.E. is an infrastructure-independent communication system engineered for scenarios where conventional networks are unavailable or compromised. The system pairs ESP32 dual-core microcontrollers with Semtech SX1278 LoRa transceivers operating at 433MHz to establish encrypted peer-to-peer communication links over distances exceeding 2km in urban environments.\n\nThe encryption pipeline implements AES-256-GCM authenticated encryption with Elliptic Curve Diffie-Hellman (ECDH) key exchange, providing both confidentiality and integrity guarantees. The firmware architecture leverages FreeRTOS task scheduling across both ESP32 cores — dedicating Core 0 to radio management and encryption, and Core 1 to UI rendering and user input processing.\n\nHardware integration spans SPI (LoRa module), I2C (OLED display), and GPIO (user controls), with custom PCB design currently undergoing revision in KiCad. The modular firmware architecture allows hot-swapping communication backends and encryption schemes.",
    status: "In Progress",
    category: "Embedded",
    techStack: [
      "ESP32",
      "LoRa SX1278",
      "FreeRTOS",
      "AES-256-GCM",
      "ECDH",
      "Embedded C/C++",
      "SPI",
      "I2C",
      "KiCad",
      "OLED",
    ],
    features: [
      "AES-256-GCM authenticated encryption with ECDH key exchange",
      "Dual-core FreeRTOS task scheduling for real-time reliability",
      "LoRa-based communication at 433MHz for infrastructure-independent operation",
      "Multi-peripheral integration: SPI, I2C, GPIO, OLED display",
      "Modular firmware architecture with swappable communication backends",
      "Custom PCB design with optimized RF signal routing",
    ],
    challenges: [
      "Balancing encryption computational overhead with real-time communication latency on a constrained MCU",
      "Managing dual-core task synchronization without race conditions in shared radio resources",
      "Optimizing LoRa packet structure to minimize airtime while maintaining encryption metadata",
      "RF impedance matching and antenna design for reliable 433MHz transmission",
    ],
    designDecisions: [
      "Chose ESP32 over STM32 for built-in dual-core architecture and WiFi fallback capability",
      "Selected AES-256-GCM over ChaCha20 for hardware AES acceleration on ESP32",
      "FreeRTOS over bare-metal to enforce temporal isolation between security-critical and UI tasks",
      "SX1278 LoRa over nRF24L01 for superior range and sub-GHz penetration characteristics",
    ],
    lessonsLearned: [
      "RTOS task priority inversion can silently degrade real-time performance — mutex design matters",
      "LoRa spreading factor selection is a direct tradeoff between range and data rate",
      "Hardware debugging tools (logic analyzer, oscilloscope) are indispensable for SPI timing issues",
    ],
    futureWork: [
      "Mesh networking support for multi-node encrypted communication",
      "GPS integration for location-aware messaging",
      "Power optimization for solar-powered deployment",
      "Hardware security module (HSM) integration for key storage",
    ],
    impact:
      "Demonstrates end-to-end embedded systems engineering: from cryptographic protocol design to custom PCB fabrication, real-time firmware architecture, and RF communication optimization.",
    githubUrl: "https://github.com/krishnag-12/SPECTRE-Project",
    featured: true,
    year: "2025",
  },
  {
    slug: "multi-hazard-detection",
    title: "Multi-Hazard Detection & Alert System",
    subtitle: "Patent-Published IoT Disaster Response Infrastructure",
    description:
      "A decentralized disaster alert system using LoRa and ESP32 for off-grid communication, with custom PCBs, integrated seismic/fire/flood sensors, and industrial-grade firmware reliability features.",
    longDescription:
      "Published in the Official Journal of the Patent Office, India (Application No. 202641083752 A), this system addresses a critical gap in disaster response: the failure of conventional communication infrastructure during the very events that demand it most.\n\nThe architecture employs a distributed sensor network where transmitter nodes — each built on custom 2-layer PCBs designed in KiCad — integrate piezoelectric seismic sensors, thermistor-based fire detection, and capacitive flood sensors. These nodes communicate over LoRa at 433MHz to a central receiver, providing reliable off-grid alert propagation without cellular or internet dependency.\n\nThe firmware implements industrial-grade reliability features including Built-In Self-Test (BIST) routines that validate sensor calibration and communication integrity at startup, and watchdog timer recovery logic that detects and recovers from firmware hangs. The receiver provides a dual interface: a local audible/visual alarm for immediate response, and a web-based dashboard for remote monitoring and hazard visualization.\n\nPCB design emphasized analog signal routing optimization from piezoelectric sensors, with controlled impedance traces and ground plane isolation to minimize crosstalk and maintain signal fidelity in electrically noisy disaster environments.",
    status: "Published",
    category: "Embedded",
    techStack: [
      "ESP32",
      "LoRa 433MHz",
      "KiCad",
      "Embedded C",
      "Piezoelectric Sensors",
      "Thermistors",
      "BIST",
      "Watchdog Timer",
      "PCB Design",
    ],
    features: [
      "Decentralized sensor network with LoRa mesh communication",
      "Custom 2-layer PCBs for transmitter and receiver modules",
      "Multi-hazard detection: seismic, fire, and flood",
      "Built-In Self-Test (BIST) routines for startup validation",
      "Watchdog timer recovery logic for firmware reliability",
      "Dual-interface receiver: local alarm + web dashboard",
    ],
    challenges: [
      "Maintaining signal fidelity from piezoelectric sensors in high-EMI disaster environments",
      "Designing LoRa packet protocols for minimal latency in time-critical alert scenarios",
      "Balancing PCB size constraints with analog signal routing best practices",
      "Ensuring firmware reliability under power supply instability during disasters",
    ],
    designDecisions: [
      "LoRa over WiFi/Bluetooth for infrastructure-independent long-range communication",
      "2-layer PCB with dedicated ground plane for analog signal integrity",
      "BIST at startup rather than continuous self-test to minimize sensor sampling latency",
      "ESP32 over Arduino for computational headroom and dual-core capability",
    ],
    lessonsLearned: [
      "Analog signal routing on PCBs requires careful attention to return paths and ground planes",
      "BIST routines catch manufacturing defects that would otherwise cause silent failures in the field",
      "The patent application process forced rigorous documentation of design novelty",
    ],
    futureWork: [
      "Expand to 4-layer PCB for improved signal integrity and power distribution",
      "Add GPS for automatic geolocation of hazard events",
      "Implement over-the-air firmware updates for deployed nodes",
      "Solar power integration for indefinite field deployment",
    ],
    impact:
      "Published patent in the Indian Patent Office. Demonstrates full hardware product development lifecycle: concept → schematic → PCB → firmware → validation → IP protection.",
    githubUrl: "https://github.com/krishnag-12/SPECTRE-Project",
    featured: true,
    year: "2024",
  },
  {
    slug: "risc-v-processor",
    title: "Single-Cycle RISC-V Processor",
    subtitle: "32-bit RV32I Core in Verilog HDL",
    description:
      "A modular 32-bit single-cycle RISC-V processor implementing the RV32I base integer instruction set, featuring Harvard architecture, comprehensive control logic, and UVM-based verification.",
    longDescription:
      "This project implements a complete 32-bit single-cycle processor conforming to the RISC-V RV32I base integer instruction set. Written entirely in Verilog HDL, the design translates theoretical concepts from Patterson & Hennessy's 'Computer Organization and Design' into synthesizable hardware.\n\nThe processor implements a Harvard architecture with separate 4KB instruction and data memories. The datapath includes a 32x32-bit register file (with x0 hardwired to zero), an ALU supporting arithmetic and logical operations with full flag computation (Zero, Negative, Overflow, Carry), and a two-level control unit comprising a Main Decoder and ALU Decoder that generates all control signals purely combinationally.\n\nVerification employs an industry-standard SystemVerilog UVM (Universal Verification Methodology) testbench architecture with isolated drivers, monitors, and scoreboards. The scoreboard performs golden-reference checking against expected register writes, providing automated pass/fail verification.\n\nSupported instructions include R-type (ADD, SUB, AND, OR, XOR, SLT, SLTU), I-type (ADDI, ANDI, ORI, XORI, SLTI, SLTIU, LW), S-type (SW), and B-type (BEQ). The design is readily synthesizable on Xilinx FPGAs (Artix-7, Zynq) with optimal resource utilization.",
    status: "Complete",
    category: "RTL",
    techStack: [
      "Verilog HDL",
      "SystemVerilog",
      "UVM",
      "RISC-V RV32I",
      "Xilinx Vivado",
      "FPGA",
    ],
    features: [
      "Full RV32I subset: R-type, I-type, S-type, B-type instructions",
      "Harvard architecture with separate instruction and data memory",
      "32x32-bit register file with hardwired x0",
      "Combinational control unit with Main Decoder + ALU Decoder",
      "ALU with Zero, Negative, Overflow, and Carry flags",
      "UVM-based verification with automated scoreboard checking",
    ],
    challenges: [
      "Deriving correct control signal truth tables for all instruction formats",
      "Managing critical path length through the Load instruction datapath",
      "Implementing sign extension correctly across I-type, S-type, and B-type formats",
      "Building a reusable UVM testbench architecture for future pipelined versions",
    ],
    designDecisions: [
      "Single-cycle over pipelined to deeply understand datapath interactions first",
      "Purely combinational control logic for deterministic single-cycle execution",
      "Modular design with each component as an independent module for testability",
      "Active-low synchronous resets for reliable FPGA synthesis",
    ],
    lessonsLearned: [
      "The hardware-software interface becomes tangible when you decode your own instructions",
      "Blocking vs. non-blocking assignments in Verilog directly affect synthesis outcomes",
      "UVM's layered architecture pays dividends when extending to pipelined designs",
      "Critical path analysis is essential — a single-cycle design's Fmax is bound by its slowest instruction",
    ],
    futureWork: [
      "5-stage pipeline: Fetch → Decode → Execute → Memory → Writeback",
      "Hazard unit with data forwarding and stall logic",
      "Full RV32I: JAL, JALR, LUI, AUIPC, BNE, BLT, BGE",
      "M-extension: hardware multiplier/divider",
      "Branch prediction with Branch Target Buffer",
      "L1 instruction and data cache hierarchy",
    ],
    impact:
      "Demonstrates ground-up processor design capability: ISA interpretation, datapath engineering, control logic synthesis, and formal verification with UVM.",
    githubUrl: "https://github.com/krishnag-12/SINGLE_CYCLE_RISC-V",
    featured: true,
    year: "2025",
  },
  {
    slug: "spi-protocol",
    title: "SPI Protocol Controller",
    subtitle: "Verilog-Based Serial Interface for FPGA",
    description:
      "A Verilog-based SPI communication protocol controller deployed on FPGA for interfacing with external ADC/DAC modules, with FSM-driven data serialization and comprehensive waveform verification.",
    longDescription:
      "This project implements a complete Serial Peripheral Interface (SPI) controller in Verilog, designed for high-speed synchronous communication with external mixed-signal ADC and DAC modules. The controller handles clock generation, data serialization/deserialization, and chip-select management through a clean FSM-based architecture.\n\nThe design analyzes timing constraints and clock synchronization requirements critical to reliable SPI communication. Data transmission integrity is verified through comprehensive waveform analysis in Xilinx Vivado, validating MOSI/MISO data alignment, clock phase relationships, and chip-select timing margins.\n\nThe FSM architecture manages the complete SPI transaction lifecycle: IDLE → LOAD → TRANSMIT → DONE, with configurable clock polarity (CPOL) and clock phase (CPHA) supporting all four SPI modes. The controller demonstrates foundational knowledge applicable to high-speed SerDes architectures used in modern semiconductor interfaces.",
    status: "Complete",
    category: "RTL",
    techStack: [
      "Verilog HDL",
      "SPI Protocol",
      "FPGA",
      "Xilinx Vivado",
      "FSM Design",
      "ADC/DAC",
    ],
    features: [
      "Full SPI master controller with configurable CPOL/CPHA",
      "FSM-driven transaction management: IDLE → LOAD → TRANSMIT → DONE",
      "Clock generation with programmable division ratio",
      "Data serialization and deserialization logic",
      "Comprehensive timing constraint analysis",
      "Waveform-verified signal integrity in Vivado",
    ],
    challenges: [
      "Ensuring correct clock domain crossing between system clock and SPI clock",
      "Meeting setup and hold timing requirements for reliable data capture",
      "Handling all four SPI modes with a single configurable FSM",
      "Validating signal integrity at target frequencies",
    ],
    designDecisions: [
      "FSM-based over shift-register-only for clearer state management and debuggability",
      "Configurable CPOL/CPHA parameters for universal SPI mode support",
      "Synchronous design throughout for clean FPGA synthesis",
    ],
    lessonsLearned: [
      "SPI timing margins shrink rapidly at higher frequencies — simulation at target speed is essential",
      "Clock domain crossing requires careful synchronization to avoid metastability",
      "Waveform analysis in simulation catches timing violations that functional tests miss",
    ],
    futureWork: [
      "Multi-slave support with automatic chip-select arbitration",
      "DMA integration for high-throughput data streaming",
      "Quad-SPI support for increased bandwidth",
    ],
    impact:
      "Demonstrates protocol-level hardware design: clock synchronization, data serialization, and timing-critical interface engineering applicable to SerDes and high-speed I/O architectures.",
    githubUrl: "https://github.com/krishnag-12/SINGLE_CYCLE_RISC-V",
    featured: false,
    year: "2025",
  },
  {
    slug: "traffic-management",
    title: "Advanced Traffic Management System",
    subtitle: "AI-Driven Adaptive Controller in SystemVerilog",
    description:
      "An intelligent, adaptive 4-way traffic light controller in SystemVerilog with AI-driven priority scoring, congestion analysis, and a dedicated hardware safety monitor to prevent conflicting states.",
    longDescription:
      "The Advanced Traffic Management System is an intelligent traffic controller designed for smart city intersections. Implemented entirely in SystemVerilog RTL, the system uses dynamic heuristic weighting to compute real-time priority scores for each traffic lane, considering queue length, accumulated wait time, pedestrian crossing requests, emergency vehicle detection, and historical congestion patterns.\n\nThe architecture is divided into six modular sub-components: a congestion analyzer that maintains real-time vehicle queue counts and tracks historical patterns, an AI priority manager that computes weighted priority scores (with emergency vehicles receiving absolute priority at weight 5000), an adaptive scheduler that grants green lights to the highest-priority lane and manages FSM-based state transitions (Green → Yellow → All Red → Green), and a dedicated hardware safety monitor.\n\nThe safety monitor is the system's fail-safe: it directly controls light outputs and enforces the invariant that conflicting directions (e.g., North and East) never simultaneously receive green. If an anomalous state is detected, the system enters a fault mode with all-red flashing. This module operates independently of the scheduler, providing defense-in-depth against software bugs in the priority logic.\n\nA comprehensive SystemVerilog testbench validates the system under normal traffic, emergency vehicle preemption, pedestrian crossing, and adverse weather scenarios.",
    status: "Complete",
    category: "RTL",
    techStack: [
      "SystemVerilog",
      "RTL Design",
      "FSM",
      "Xilinx Vivado",
      "ModelSim",
      "FPGA",
    ],
    features: [
      "Dynamic heuristic priority scoring with tunable weights",
      "Emergency vehicle absolute priority (weight 5000)",
      "Real-time congestion analysis with historical pattern tracking",
      "Adaptive green light duration based on traffic conditions",
      "Dedicated hardware safety monitor preventing conflicting green states",
      "FSM-based state transitions: Green → Yellow → All Red → Green",
    ],
    challenges: [
      "Designing a priority computation that remains fair under sustained heavy load",
      "Ensuring the safety monitor remains independent of the scheduler's internal state",
      "Balancing responsiveness to emergency vehicles without starving other lanes",
      "Preventing priority score overflow with large queue accumulations",
    ],
    designDecisions: [
      "Heuristic weights over machine learning for deterministic, verifiable behavior in safety-critical logic",
      "Separate safety monitor module for defense-in-depth against scheduler bugs",
      "All-red clearance phase between conflicting green phases for physical safety margins",
      "Parameterized weights in a SystemVerilog package for easy intersection-specific tuning",
    ],
    lessonsLearned: [
      "Safety-critical hardware demands defense-in-depth: never trust a single module with life-safety invariants",
      "Heuristic weight tuning is as much art as engineering — simulation with realistic traffic patterns is essential",
      "Modular RTL architecture dramatically simplifies verification and debugging",
    ],
    futureWork: [
      "Camera-based vehicle detection integration",
      "V2I (Vehicle-to-Infrastructure) communication support",
      "Machine learning-based weight optimization from traffic data",
      "Multi-intersection coordination protocol",
    ],
    impact:
      "Demonstrates complex RTL system design: multi-module architecture, safety-critical invariant enforcement, and AI-inspired decision logic implemented entirely in hardware.",
    githubUrl: "https://github.com/krishnag-12/Advance_Traffic_Management_System",
    featured: true,
    year: "2024",
  },
  {
    slug: "meteor-detection",
    title: "Meteor Detection via RF Forward Scatter",
    subtitle: "Analog RF Signal Analysis System",
    description:
      "RF-based meteor detection system using a Yagi-Uda antenna designed in Ansys HFSS, with signal processing in MATLAB and Python to identify transient meteor events from VHF radio reflections.",
    longDescription:
      "This project applies the Forward Scatter technique to detect meteors by capturing VHF radio signals reflected off ionized meteor trails. A highly directional Yagi-Uda antenna, designed and simulated in Ansys HFSS, captures transient signal reflections from distant FM broadcast transmitters bouncing off the ionization trails created by incoming meteors.\n\nThe analog RF signals are processed using MATLAB and Python to identify meteor events amidst background noise. The signal processing pipeline characterizes signal-to-noise ratios (SNR), frequency shifts caused by Doppler effects, and antenna radiation patterns to distinguish genuine meteor reflections from terrestrial interference.\n\nThis work demonstrates strong analog aptitude: understanding antenna radiation patterns, RF propagation characteristics, signal conditioning requirements, and the physics of ionospheric reflection. The project is conducted under the Singularity Astronomical Society at BMSCE.",
    status: "In Progress",
    category: "Systems",
    techStack: [
      "Ansys HFSS",
      "MATLAB",
      "Python",
      "Yagi-Uda Antenna",
      "VHF RF",
      "Signal Processing",
    ],
    features: [
      "Yagi-Uda antenna design optimized for VHF forward scatter reception",
      "RF signal capture and analog-to-digital processing pipeline",
      "SNR characterization and Doppler shift analysis",
      "Automated meteor event detection from continuous RF monitoring",
      "Antenna radiation pattern simulation and validation",
    ],
    challenges: [
      "Distinguishing weak meteor reflections from ambient RF noise and terrestrial interference",
      "Optimizing antenna gain and directivity for the specific forward scatter geometry",
      "Real-time signal processing with sufficient temporal resolution to capture sub-second meteor events",
    ],
    designDecisions: [
      "Yagi-Uda over parabolic for cost-effective directional gain at VHF frequencies",
      "Forward Scatter over backscatter for higher signal strength from distant transmitters",
      "MATLAB for prototyping signal processing, Python for deployment automation",
    ],
    lessonsLearned: [
      "Antenna simulation accuracy in HFSS depends heavily on mesh refinement near feed elements",
      "RF propagation at VHF is significantly affected by local terrain and structures",
      "Analog signal conditioning quality determines the floor of digital processing performance",
    ],
    futureWork: [
      "Automated 24/7 monitoring station with cloud data upload",
      "Machine learning-based meteor classification (sporadic vs. shower)",
      "Multi-antenna array for meteor trajectory estimation",
    ],
    impact:
      "Demonstrates RF systems engineering: antenna design, signal propagation analysis, and analog signal processing — skills directly applicable to aerospace and communication systems engineering.",
    githubUrl: "#",
    featured: false,
    year: "2024",
  },
] as const;

// ─── Project Categories for Filtering ─────────────────────────────────────────

export const PROJECT_CATEGORIES = [
  { label: "All", value: "all" },
  { label: "RTL Design", value: "RTL" },
  { label: "Embedded", value: "Embedded" },
  { label: "PCB", value: "PCB" },
  { label: "Systems", value: "Systems" },
] as const;

// ─── Patent ───────────────────────────────────────────────────────────────────

export const PATENT = {
  title: "Multi-Hazard Detection AND Alert System and Method Thereof",
  applicationNumber: "202641083752 A",
  status: "Published",
  journal: "Official Journal of the Patent Office, India",
  year: "2024",
  description:
    "A decentralized disaster alert system using LoRa (433MHz) and ESP32 for infrastructure-independent off-grid communication, with custom PCBs integrating seismic, fire, and flood sensors, and industrial-grade reliability features including Built-In Self-Test and watchdog recovery logic.",
} as const;

// ─── Experience ───────────────────────────────────────────────────────────────

export const EXPERIENCE = [
  {
    role: "TT&C Subsystem Member",
    organization: "Upagraha — Satellite Club, BMSCE",
    period: "2024 – Present",
    description:
      "Contributing to the Telemetry, Tracking, and Command subsystem for a collegiate nanosatellite. Researching analog transceiver architectures, link budgets, and RF communication protocols. Presenting subsystem designs and hardware requirements to peers and faculty advisors.",
    tags: ["Satellite Communication", "RF Protocols", "Link Budgets", "TT&C"],
  },
  {
    role: "Tech Team Member",
    organization: "Singularity — Astronomical Society, BMSCE",
    period: "2024 – Present",
    description:
      "Developing a meteor detection system using the Forward Scatter technique. Applying RF communication principles to antenna design and signal analysis, strengthening practical knowledge of electromagnetic wave propagation.",
    tags: ["RF Analysis", "Antenna Design", "Signal Processing", "Ansys HFSS"],
  },
] as const;

// ─── Education ────────────────────────────────────────────────────────────────

export const EDUCATION = [
  {
    degree: "B.E. in Electronics & Communication Engineering",
    institution: "BMS College of Engineering, Bengaluru",
    period: "2023 – 2027",
    grade: "CGPA: 8.92 (Till Sem 6)",
    highlight: true,
  },
  {
    degree: "Senior Secondary (12th)",
    institution: "Antariksha Academy Sr. Sec. School, Bharatpur",
    period: "2021 – 2022",
    grade: "87.6% (PCM: 93.6%)",
    highlight: false,
  },
  {
    degree: "Secondary (10th)",
    institution: "Soni Academy Sr. Sec. School, Bharatpur",
    period: "2019 – 2020",
    grade: "88.67%",
    highlight: false,
  },
] as const;

// ─── Certifications ──────────────────────────────────────────────────────────

export const CERTIFICATIONS = [
  {
    title: "Embedded System Design using C Programming",
    issuer: "Maven Silicon",
    category: "Embedded Systems",
  },
  {
    title: "MATLAB Onramp",
    issuer: "MathWorks",
    category: "Signal Processing",
  },
  {
    title: "Filter Design and Analysis Methods",
    issuer: "MathWorks",
    category: "Signal Processing",
  },
  {
    title: "Time-Frequency Analysis",
    issuer: "MathWorks",
    category: "Signal Processing",
  },
  {
    title: "Spectral Analysis Techniques",
    issuer: "MathWorks",
    category: "Signal Processing",
  },
  {
    title: "Signal Generation and Resampling",
    issuer: "MathWorks",
    category: "Signal Processing",
  },
  {
    title: "Wireless Communications Onramp",
    issuer: "MathWorks",
    category: "Communications",
  },
  {
    title: "Image Processing Onramp",
    issuer: "MathWorks",
    category: "Signal Processing",
  },
] as const;

// ─── Timeline ─────────────────────────────────────────────────────────────────

export const TIMELINE_EVENTS = [
  {
    year: "2027",
    title: "Expected Graduation",
    description: "B.E. in Electronics & Communication Engineering, BMSCE",
    type: "education" as const,
  },
  {
    year: "2025",
    title: "S.P.E.C.T.R.E. Development",
    description: "Building a secure encrypted communication terminal with ESP32 and LoRa",
    type: "project" as const,
  },
  {
    year: "2025",
    title: "RISC-V Processor Complete",
    description: "32-bit single-cycle RV32I processor with UVM verification in Verilog",
    type: "project" as const,
  },
  {
    year: "2024",
    title: "Patent Published",
    description: "Multi-Hazard Detection System published in Indian Patent Office Journal",
    type: "achievement" as const,
  },
  {
    year: "2024",
    title: "Joined Upagraha Satellite Club",
    description: "Contributing to TT&C subsystem for collegiate nanosatellite",
    type: "experience" as const,
  },
  {
    year: "2024",
    title: "Advanced Traffic Management System",
    description: "AI-driven adaptive traffic controller in SystemVerilog",
    type: "project" as const,
  },
  {
    year: "2024",
    title: "Maven Silicon Certification",
    description: "Completed Embedded System Design using C Programming",
    type: "certification" as const,
  },
  {
    year: "2023",
    title: "Joined BMSCE",
    description: "Started B.E. in Electronics & Communication Engineering",
    type: "education" as const,
  },
] as const;

// ─── Engineering Philosophy ───────────────────────────────────────────────────

export const PHILOSOPHY = [
  {
    title: "Design with Precision",
    description:
      "Every signal path, every timing constraint, every register transfer — precision at the hardware level is non-negotiable. A single metastable flip-flop can bring down an entire system. I design with the rigor that silicon demands.",
  },
  {
    title: "Verify Everything",
    description:
      "Hardware bugs don't get patched with a software update. I build comprehensive testbenches, implement BIST routines, and verify designs against formal specifications before they reach silicon. Trust the simulation, but verify the waveform.",
  },
  {
    title: "Ship Reliable Systems",
    description:
      "Engineering isn't complete at the schematic. From PCB signal integrity to firmware watchdog recovery, I design systems that operate reliably in the environments they're deployed in — not just on the bench.",
  },
] as const;

// ─── Tech Stack for Visualization ─────────────────────────────────────────────

export const TECH_STACK = {
  "HDL & Verification": ["Verilog HDL", "SystemVerilog", "UVM"],
  "Programming": ["C", "Embedded C", "C++", "Python", "ARM Assembly", "Rust"],
  "EDA Tools": ["Xilinx Vivado", "KiCad", "Cadence", "Ansys HFSS", "MATLAB", "Quartus", "Proteus"],
  "Embedded Platforms": ["ESP32", "FreeRTOS", "Arduino"],
  "Protocols": ["SPI", "I2C", "UART", "LoRa", "GPIO"],
  "Architectures": ["RISC-V", "ARM", "FPGA", "Harvard", "Von Neumann"],
} as const;
