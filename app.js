const sources = {
  skydio_scale: {
    title: "Inside look: Skydio drone manufacturing at scale in the US",
    org: "Skydio",
    url: "https://www.skydio.com/resources/videos/inside-look-skydio-drone-manufacturing-at-scale-in-the-us/",
    summary:
      "Describes intake inspection, sub-assembly QC, full traceability, calibration, burn-in, software loading, and shipping.",
  },
  skydio_quality: {
    title: "Manufacturing Quality Supervisor",
    org: "Skydio Careers",
    url: "https://www.skydio.com/jobs/e0c94b6c-e08e-499b-aa62-b010993a9200/",
    summary:
      "Explains quality execution across assembly and test lines, SOPs, inspection plans, test procedures, NCR/CAPA, and audit readiness.",
  },
  faa_certification: {
    title: "UAS Certification Overview",
    org: "FAA",
    url: "https://www.faa.gov/uas/advanced_operations/certification",
    summary:
      "Defines type, production, and airworthiness certification pathways under 14 CFR Part 21 for unmanned aircraft.",
  },
  cfr_21_137: {
    title: "14 CFR 21.137 - Quality system",
    org: "eCFR (Cornell LII mirror)",
    url: "https://www.law.cornell.edu/cfr/text/14/21.137",
    summary:
      "Requires a production quality system with controls for design data, suppliers, manufacturing process, inspections/tests, and records.",
  },
  cfr_21_138: {
    title: "14 CFR 21.138 - Quality manual",
    org: "eCFR (Cornell LII mirror)",
    url: "https://www.law.cornell.edu/cfr/text/14/21.138",
    summary: "Requires an FAA-approved quality manual describing the production quality system.",
  },
  cfr_21_140: {
    title: "14 CFR 21.140 - Inspections and tests",
    org: "eCFR (Cornell LII mirror)",
    url: "https://www.law.cornell.edu/cfr/text/14/21.140",
    summary:
      "Allows FAA inspection at supplier/facility locations and requires conformity/airworthiness checks before release.",
  },
  cfr_21_150: {
    title: "14 CFR 21.150 - Changes in quality system",
    org: "eCFR (Cornell LII mirror)",
    url: "https://www.law.cornell.edu/cfr/text/14/21.150",
    summary: "Requires FAA approval before changing quality-system procedures that affect compliance.",
  },
  cfr_89_510: {
    title: "14 CFR 89.510 - Remote ID production requirements",
    org: "eCFR (Cornell LII mirror)",
    url: "https://www.law.cornell.edu/cfr/text/14/89.510",
    summary:
      "For Part 21 production, aircraft must meet applicable Part 21 requirements and Remote ID (or ADS-B) conditions.",
  },
  ipc_jstd_a610: {
    title: "IPC Releases J Revisions for J-STD-001 and IPC-A-610",
    org: "Global Electronics Association (IPC)",
    url: "https://www.electronics.org/news-release/ipc-releases-j-revisions-two-leading-standards-electronics-assembly",
    summary:
      "States that J-STD-001 covers soldering process/material controls and IPC-A-610 covers post-assembly acceptance criteria.",
  },
  cfr_173_185: {
    title: "49 CFR 173.185 - Lithium cells and batteries",
    org: "PHMSA / DOT eCFR",
    url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-I/subchapter-C/part-173/subpart-E/section-173.185",
    summary:
      "Requires UN 38.3 testing evidence and test-summary records for lithium cells/batteries offered for transport.",
  },
  parrot_security: {
    title: "Parrot ANAFI USA Technical Specifications",
    org: "Parrot",
    url: "https://www.parrot.com/en/drones/anafi-usa/technical-specifications",
    summary:
      "Lists security and platform controls including digitally signed firmware, encrypted data at rest and in transit.",
  },
};

const stations = [
  {
    id: "S1",
    name: "Parts Receiving and Traceability",
    stage: "Supply Chain",
    summary:
      "Incoming components are checked, logged, and linked to build records before production starts.",
    whatHappens: [
      "Receive daily component shipments and verify quantity/identity.",
      "Inspect critical parts against dimensional and cosmetic requirements.",
      "Tag accepted material for lot-level traceability into each drone.",
      "Quarantine and document nonconforming supplier lots.",
    ],
    people: [
      "Warehouse operators",
      "Incoming quality inspectors",
      "Supplier quality engineers",
    ],
    equipment: [
      "Barcode/serialization scanners",
      "Inspection tools and gauges",
      "MES/ERP traceability systems",
      "Quarantine racks for failed lots",
    ],
    qualityGates: [
      "Supplier-control and receiving-inspection procedures",
      "Traceability from component lot to finished serial number",
      "Documented nonconformance workflow",
    ],
    evidence: [
      {
        text: "Incoming parts are inspected at intake, and accepted lots are tied to full build traceability records.",
        source: "skydio_scale",
      },
      {
        text: "Production quality systems require supplier controls and quality records for incoming material.",
        source: "cfr_21_137",
      },
    ],
  },
  {
    id: "S2",
    name: "Electronics and PCB Assembly",
    stage: "Electronics",
    summary:
      "Control boards, power boards, and harnesses are assembled and inspected before system integration.",
    whatHappens: [
      "Assemble and solder electronic boards and cable/harness assemblies.",
      "Inspect board quality and identify defects for rework or scrap.",
      "Record process and acceptance outcomes for each build lot.",
    ],
    people: [
      "SMT and solder technicians",
      "Manufacturing process engineers",
      "Electronics quality inspectors",
    ],
    equipment: [
      "SMT and soldering lines",
      "AOI/X-ray/visual inspection stations",
      "Rework benches with ESD controls",
      "Electronics process-tracking software",
    ],
    qualityGates: [
      "J-STD-001 soldering process controls",
      "IPC-A-610 post-assembly acceptability criteria",
      "Defect logging and corrective action loop",
    ],
    evidence: [
      {
        text: "Electronics assembly uses controlled soldering methods plus post-assembly acceptance criteria.",
        source: "ipc_jstd_a610",
      },
      {
        text: "Assembly lines run inspection plans, test procedures, and defect-reporting workflows.",
        source: "skydio_quality",
      },
    ],
  },
  {
    id: "S3",
    name: "Mechanical Sub-Assembly",
    stage: "Structures",
    summary:
      "Airframe and motion-related sub-assemblies are built and verified before final integration.",
    whatHappens: [
      "Build frame, mounting points, and component carriers.",
      "Prepare gimbal/camera mounts and vibration isolation hardware.",
      "Validate fit, torque, and mechanical alignment before handoff.",
    ],
    people: [
      "Mechanical assembly technicians",
      "Manufacturing engineers",
      "First-article inspectors",
    ],
    equipment: [
      "Torque tools and fixtures",
      "Alignment jigs and gauges",
      "Work instructions and SOP stations",
    ],
    qualityGates: [
      "Sub-assembly conformance checks",
      "Inspection against approved drawings and work instructions",
      "Recorded pass/fail before moving to final line",
    ],
    evidence: [
      {
        text: "Each mechanical sub-assembly is checked before it can move to final integration.",
        source: "skydio_scale",
      },
      {
        text: "Manufacturing process control and inspection/test control are required before release.",
        source: "cfr_21_137",
      },
    ],
  },
  {
    id: "S4",
    name: "Final Drone Integration",
    stage: "Integration",
    summary:
      "All approved sub-systems are integrated into a full aircraft and controller/dock ecosystem.",
    whatHappens: [
      "Integrate electronics, propulsion, sensors, and payload subsystems.",
      "Connect harnesses and perform power-on bring-up checks.",
      "Apply controlled software/hardware revisions for the configured product variant.",
    ],
    people: [
      "Final assembly operators",
      "Manufacturing test technicians",
      "Line quality supervisors",
    ],
    equipment: [
      "Integration fixtures",
      "Power-on test stations",
      "Revision-controlled work instructions",
    ],
    qualityGates: [
      "SOP and inspection-plan compliance",
      "Nonconforming material handling (NCR)",
      "Corrective/preventive action (CAPA) escalation",
    ],
    evidence: [
      {
        text: "Final integration is controlled with line-level quality execution, nonconformance handling, and corrective action.",
        source: "skydio_quality",
      },
      {
        text: "Build revisions and quality documentation must follow controlled design/data procedures.",
        source: "cfr_21_137",
      },
    ],
  },
  {
    id: "S5",
    name: "Calibration and Software Provisioning",
    stage: "Autonomy",
    summary:
      "Sensor/perception systems are calibrated, then firmware/software is loaded and validated before stress testing.",
    whatHappens: [
      "Run autonomy and camera calibration sequences.",
      "Load release-approved firmware/software images.",
      "Verify software/firmware identity and baseline behavior.",
    ],
    people: [
      "Calibration technicians",
      "Embedded software validation engineers",
      "System test engineers",
    ],
    equipment: [
      "Calibration rigs and optical targets",
      "Firmware flashing/provisioning stations",
      "Diagnostic and validation tooling",
    ],
    qualityGates: [
      "Calibration result thresholds for autonomy and imaging",
      "Software image version/traceability controls",
      "Security checks for firmware integrity",
    ],
    evidence: [
      {
        text: "Autonomy/camera calibration and software provisioning happen before stress and release testing.",
        source: "skydio_scale",
      },
      {
        text: "Secure provisioning controls include firmware integrity and protected data handling.",
        source: "parrot_security",
      },
    ],
  },
  {
    id: "S6",
    name: "Burn-In and Functional Test",
    stage: "Reliability",
    summary:
      "Integrated systems are stressed and functionally verified to catch early-life failures before customer delivery.",
    whatHappens: [
      "Run burn-in cycles for motor, electrical, and system health.",
      "Execute visual and functional inspections post-stress.",
      "Collect and review test logs against release criteria.",
    ],
    people: [
      "Reliability technicians",
      "Manufacturing test operators",
      "Quality engineers",
    ],
    equipment: [
      "Burn-in racks/benches",
      "System health telemetry tools",
      "Failure triage stations",
    ],
    qualityGates: [
      "Required burn-in pass before release",
      "Functional test pass with no critical defects",
      "Documented traceability from test results to serial number",
    ],
    evidence: [
      {
        text: "Burn-in validates motor, electrical, and full-system behavior after integration.",
        source: "skydio_scale",
      },
      {
        text: "Release testing confirms the product conforms to requirements and is safe for operation.",
        source: "cfr_21_140",
      },
    ],
  },
  {
    id: "S7",
    name: "Compliance and Release",
    stage: "Regulatory",
    summary:
      "Before shipment, the unit must meet production quality-system, certification, and required UAS rule constraints.",
    whatHappens: [
      "Review quality records and release evidence for each unit.",
      "Confirm build conforms to approved type/design and procedures.",
      "Verify required UAS compliance items such as applicable Remote ID production requirements.",
    ],
    people: [
      "Quality assurance leads",
      "Regulatory/compliance specialists",
      "Production release approvers",
    ],
    equipment: [
      "Quality management system (QMS) tools",
      "Document-control and approval workflow systems",
      "Audit and release checklists",
    ],
    qualityGates: [
      "FAA production-certificate quality system and manual obligations",
      "Inspection/test evidence available for FAA review",
      "Remote ID production conditions for Part 21 products",
    ],
    evidence: [
      {
        text: "Production certification links product release to audited organizational quality capability.",
        source: "faa_certification",
      },
      {
        text: "A documented quality-system and quality-manual structure is required for certificate holders.",
        source: "cfr_21_137",
      },
      {
        text: "Remote ID production requirements must be met for applicable products.",
        source: "cfr_89_510",
      },
    ],
  },
  {
    id: "S8",
    name: "Packaging and Shipment",
    stage: "Logistics",
    summary:
      "Finished units are packaged with transport documentation and battery compliance evidence before outbound shipment.",
    whatHappens: [
      "Pack drone, controller, dock, and accessories for transit conditions.",
      "Attach battery shipping documentation and hazard-compliance records.",
      "Dispatch outbound orders and maintain shipment traceability.",
    ],
    people: [
      "Packaging operators",
      "Shipping/logistics coordinators",
      "Hazmat compliance staff",
    ],
    equipment: [
      "Protective packaging cells",
      "Shipping label and document systems",
      "Hazmat compliance check stations",
    ],
    qualityGates: [
      "UN 38.3 evidence and battery test summary availability",
      "Shipping paperwork and markings completed",
      "Serialized outbound tracking",
    ],
    evidence: [
      {
        text: "Final throughput depends on reliable packaging and outbound shipment execution.",
        source: "skydio_scale",
      },
      {
        text: "Lithium battery transport requires UN 38.3 compliance evidence and supporting shipping documentation.",
        source: "cfr_173_185",
      },
    ],
  },
];

const glossary = [
  {
    term: "CAPA",
    def: "Corrective and preventive action workflow to eliminate root causes and prevent recurrence.",
  },
  {
    term: "NCR",
    def: "Nonconformance report used when parts or builds do not meet requirements.",
  },
  {
    term: "Traceability",
    def: "Ability to map each finished unit back to specific component lots, processes, and test results.",
  },
  {
    term: "Remote ID",
    def: "Rule framework for identifying drones in operation; production requirements are in 14 CFR Part 89.",
  },
  {
    term: "UN 38.3",
    def: "UN test framework used to prove lithium cell/battery transport safety.",
  },
];

const state = {
  currentIndex: 0,
  completed: new Set(),
  guidedMode: false,
  expanded: false,
};

const mapLayout = [
  { x: 15, y: 14, label: "Parts Intake" },
  { x: 68, y: 17, label: "PCB & Electronics" },
  { x: 82, y: 34, label: "Mechanical Build" },
  { x: 63, y: 48, label: "Final Integration" },
  { x: 28, y: 54, label: "Calibration + SW" },
  { x: 14, y: 71, label: "Burn-In Test" },
  { x: 39, y: 85, label: "Compliance Release" },
  { x: 77, y: 82, label: "Pack + Ship" },
];

const stationMapEl = document.getElementById("stationMap");
const stationLinesEl = document.getElementById("stationLines");
const openMapBtn = document.getElementById("openMap");
const mapEntryHintEl = document.getElementById("mapEntryHint");
const stationOrderEl = document.getElementById("stationOrder");
const stationTitleEl = document.getElementById("stationTitle");
const stationSummaryEl = document.getElementById("stationSummary");
const whatHappensEl = document.getElementById("whatHappens");
const peopleEl = document.getElementById("people");
const equipmentEl = document.getElementById("equipment");
const qualityGatesEl = document.getElementById("qualityGates");
const evidenceListEl = document.getElementById("evidenceList");
const glossaryListEl = document.getElementById("glossaryList");
const sourceLibraryEl = document.getElementById("sourceLibrary");
const progressLabelEl = document.getElementById("progressLabel");
const progressBarEl = document.getElementById("progressBar");
const modePillEl = document.getElementById("modePill");

const startTourBtn = document.getElementById("startTour");
const resetTourBtn = document.getElementById("resetTour");
const prevStationBtn = document.getElementById("prevStation");
const nextStationBtn = document.getElementById("nextStation");

function setExpandedMode(expanded) {
  state.expanded = expanded;
}

function renderViewMode() {
  document.body.classList.toggle("map-only", !state.expanded);
  document.body.classList.toggle("station-view", state.expanded);
  mapEntryHintEl.hidden = state.expanded;
}

function renderList(target, items) {
  target.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function markCurrentStationVisited() {
  if (!state.expanded) {
    return;
  }
  const current = stations[state.currentIndex];
  if (current) {
    state.completed.add(current.id);
  }
}

function renderStationLines() {
  stationLinesEl.innerHTML = stations
    .slice(0, -1)
    .map((station, index) => {
      const start = mapLayout[index];
      const end = mapLayout[index + 1];
      const segDone = state.completed.has(station.id) && state.completed.has(stations[index + 1].id);
      const segActive = state.expanded && (state.currentIndex === index || state.currentIndex === index + 1);
      const className = `station-line${segDone ? " done" : ""}${!segDone && segActive ? " active" : ""}`;
      return `<line class="${className}" x1="${start.x}" y1="${start.y}" x2="${end.x}" y2="${end.y}" />`;
    })
    .join("");
}

function renderStationMap() {
  stationMapEl.innerHTML = "";

  stations.forEach((station, index) => {
    const layout = mapLayout[index];
    const btn = document.createElement("button");
    const isActive = state.expanded && index === state.currentIndex;
    const isDone = state.completed.has(station.id);
    btn.className = `map-node${isActive ? " active" : ""}${isDone ? " done" : ""}`;
    btn.style.left = `${layout.x}%`;
    btn.style.top = `${layout.y}%`;
    btn.type = "button";
    btn.setAttribute("aria-label", `${station.id}: ${station.name}`);
    btn.innerHTML = `
      <span class="node-id">${station.id}</span>
      <span class="node-name">${layout.label}</span>
      <span class="node-stage">${station.stage}</span>
    `;
    btn.addEventListener("click", () => {
      if (!state.expanded) {
        setExpandedMode(true);
      }
      state.currentIndex = index;
      render();
    });
    stationMapEl.appendChild(btn);
  });

  renderStationLines();
}

function renderEvidence(station) {
  evidenceListEl.innerHTML = station.evidence
    .map((item) => {
      return `<li>${item.text}</li>`;
    })
    .join("");
}

function renderSources(station) {
  const stationSourceIds = [];
  station.evidence.forEach((item) => {
    if (!stationSourceIds.includes(item.source)) {
      stationSourceIds.push(item.source);
    }
  });

  sourceLibraryEl.innerHTML = stationSourceIds
    .map((sourceId) => sources[sourceId])
    .filter(Boolean)
    .map(
      (source) => `
        <li>
          <a href="${source.url}" target="_blank" rel="noreferrer noopener">${source.title}</a>
        </li>
      `,
    )
    .join("");
}

function renderGlossary() {
  glossaryListEl.innerHTML = glossary
    .map(
      (item) => `
      <li>
        <strong>${item.term}</strong>: ${item.def}
      </li>
    `,
    )
    .join("");
}

function renderStationDetail() {
  const station = stations[state.currentIndex];
  stationOrderEl.textContent = `${state.currentIndex + 1}. ${station.id}`;
  stationTitleEl.textContent = station.name;
  stationSummaryEl.textContent = station.summary;

  renderList(whatHappensEl, station.whatHappens);
  renderList(peopleEl, station.people);
  renderList(equipmentEl, station.equipment);
  renderList(qualityGatesEl, station.qualityGates);
  renderEvidence(station);
  renderSources(station);

  prevStationBtn.disabled = state.currentIndex === 0;
  nextStationBtn.disabled = state.currentIndex === stations.length - 1;
}

function renderProgress() {
  const done = state.completed.size;
  const total = stations.length;
  const pct = (done / total) * 100;
  progressLabelEl.textContent = `${done} / ${total} stations completed`;
  progressBarEl.style.width = `${pct}%`;
  modePillEl.textContent = state.guidedMode ? "Guided Tour" : "Free Explore";
  modePillEl.classList.toggle("guided", state.guidedMode);
}

function render() {
  markCurrentStationVisited();
  renderViewMode();
  renderStationMap();
  renderStationDetail();
  renderProgress();
}

startTourBtn.addEventListener("click", () => {
  setExpandedMode(true);
  state.guidedMode = true;
  state.completed.clear();
  state.currentIndex = 0;
  render();
});

resetTourBtn.addEventListener("click", () => {
  setExpandedMode(true);
  state.guidedMode = false;
  state.completed.clear();
  state.currentIndex = 0;
  render();
});

openMapBtn.addEventListener("click", () => {
  setExpandedMode(false);
  render();
});

prevStationBtn.addEventListener("click", () => {
  state.currentIndex = Math.max(0, state.currentIndex - 1);
  render();
});

nextStationBtn.addEventListener("click", () => {
  state.currentIndex = Math.min(stations.length - 1, state.currentIndex + 1);
  render();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" && state.currentIndex > 0) {
    state.currentIndex -= 1;
    render();
  }

  if (event.key === "ArrowRight" && state.currentIndex < stations.length - 1) {
    state.currentIndex += 1;
    render();
  }
});

renderGlossary();
render();
