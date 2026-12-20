import type { CaseStudyDetail } from "@/lib/types";

// Expanded from the project scopes in site-content.ts. Do not add equipment
// quantities, measured improvements or client endorsements without source records.
export const caseStudyDetails: Record<string, CaseStudyDetail> = {
  "cihp-headquarters-elv-infrastructure-abuja": {
    period: "March–May 2026",
    overview: [
      "CIHP's Abuja headquarters required a shared physical foundation for office connectivity, surveillance cabling and future safety infrastructure. The assignment brought these requirements into one Extra-Low Voltage (ELV) installation, including the routes and containment needed to carry the cabling through the facility.",
      "The important distinction in this project is the depth of the infrastructure scope. Alongside LAN and CCTV cabling, Auxano delivered fiber backbone components, cable management, underground pathways and FM200-ready pipework. This was a foundation for several systems, rather than a standalone network equipment installation.",
    ],
    scope: [
      { title: "Structured LAN and CCTV cabling", description: "Supply, installation and commissioning of the cabling foundation for workplace networking and surveillance. Labeling formed part of the delivery so connections could be identified during maintenance and later extensions." },
      { title: "Fiber backbone components", description: "Fiber infrastructure provided the backbone layer for connectivity and future network growth. The recorded scope does not specify fiber type, link speeds or termination quantities." },
      { title: "Containment and civil works", description: "Cable trays, baskets, cable management and underground pathways addressed how the installation would be routed and supported. These physical works are central to keeping the infrastructure accessible and maintainable." },
      { title: "FM200 readiness", description: "Fire suppression pipework was prepared as part of the wider infrastructure plan. Pipework readiness is a distinct deliverable and should not be read as confirmation of a complete, commissioned FM200 suppression system." },
    ],
    delivery: [
      "The March to May 2026 rollout combined material supply, site logistics, installation labor and commissioning under one delivery scope. Cabling and backbone work were coordinated with the pathways and containment that support them.",
      "Installation labeling and handover completed the recorded scope. A one-year professional warranty was included, giving the client a defined coverage period following delivery.",
    ],
    outcomes: [
      "A common infrastructure foundation for LAN, CCTV cabling and fiber connectivity, with cable routing and management included in the installation.",
      "Prepared suppression pipework that can be considered within the facility's wider fire protection plans.",
      "A labeled installation and defined warranty coverage to support ongoing maintenance and future upgrades.",
    ],
    evidenceNote: "The project record describes installed scope and warranty coverage. It does not provide network performance measurements, cable quantities or confirmation of a complete FM200 system.",
    imageAlt: "Network racks with structured cabling and overhead cable trays",
  },
  "fringe-pci-dss-infrastructure-upgrade": {
    period: "2025–2026",
    overview: [
      "Fringe's infrastructure program brought together security, computing, connectivity and ongoing support for a financial services environment. The objective was to strengthen the technology foundation while aligning infrastructure controls with PCI DSS security expectations.",
      "The work extended beyond a firewall replacement. Server virtualization, wireless access, endpoints, physical access, surveillance and data protection were addressed within the same program, so the operating environment could be considered as a connected whole.",
    ],
    scope: [
      { title: "Network architecture and security", description: "Network redesign and segmentation were paired with firewall deployment and infrastructure hardening. The focus was on the way services connect and how access between parts of the environment is controlled." },
      { title: "Compute, wireless and endpoints", description: "Server virtualization, wireless expansion and endpoint upgrades formed the computing and user access workstreams. These changes supported the broader modernization of the working environment." },
      { title: "Physical security", description: "Access control and surveillance enhancement complemented the digital security work. Protecting entry to facilities and equipment areas remained part of the overall infrastructure scope." },
      { title: "Data protection and operational support", description: "Cloud backup, improved email services and structured IT support were included to address data protection and ongoing operations alongside the installation work." },
    ],
    delivery: [
      "Auxano consolidated the upgrade workstreams within a single compliance-focused program spanning 2025–2026. Network redesign, security controls and computing upgrades were treated as related requirements rather than isolated purchases.",
      "The program also included the support services needed around the upgraded environment. Cloud data protection and IT support expanded the scope from equipment deployment to the operation of the resulting infrastructure.",
    ],
    outcomes: [
      "A modernized infrastructure foundation combining network security, computing, wireless access and endpoint upgrades.",
      "Physical access and surveillance included alongside digital controls in the security scope.",
      "Cloud-based backup and structured support included in the operational resilience approach.",
    ],
    evidenceNote: "PCI DSS alignment describes the program objective. The available record does not establish PCI DSS certification, an independent audit result, measured performance gains or successful recovery-test results.",
    imageAlt: "Server and network equipment with access control and security monitoring screens",
  },
  "customer-vi-34-floor-it-elv-deployment": {
    period: "July–November 2025",
    overview: [
      "The customer's expansion across the 3rd and 4th floors of its Victoria Island office required an extension of both IT connectivity and physical security. The new floors needed networking, wireless access and security systems that could integrate with the existing environment.",
      "Auxano's scope connected the floor-level installation to the supporting infrastructure: fiber uplinks, managed switching, rack power distribution, grounding and organized patching. The work therefore covered the links between floors as well as the systems used within them.",
    ],
    scope: [
      { title: "Wired connectivity and fiber uplinks", description: "Structured LAN cabling, fiber uplinks and managed switches formed the network scope. The recorded work also included 4th-floor uplink cabling to connect the expanded office environment." },
      { title: "Wireless access", description: "Wireless access points were included alongside the wired network. This provided a wireless layer within the two-floor deployment, without the record specifying coverage measurements or concurrent-user capacity." },
      { title: "Access control and surveillance", description: "Multi-door biometric access control and CCTV were installed as the physical security components of the expansion. These systems accompanied the networking work across the new office floors." },
      { title: "Rack infrastructure and grounding", description: "Rack power distribution, patching, labeling, rack organization, dedicated earthing and grounding were included with supporting civil works. Testing and documentation completed the installation scope." },
    ],
    delivery: [
      "The rollout ran from July to November 2025 and covered both floors within one coordinated deployment. Integration with the customer's existing infrastructure was a specific requirement, rather than treating the new floors as a separate office network.",
      "The delivery included system testing and documentation as well as physical installation. Organized racks and labeled connections made the completed scope more accessible for subsequent support and expansion.",
    ],
    outcomes: [
      "Two additional office floors equipped with wired networking, fiber connectivity and wireless access.",
      "Biometric access control and surveillance incorporated into the office expansion.",
      "Supporting rack, grounding, testing and documentation work included within the same project.",
    ],
    evidenceNote: "The record establishes the two-floor scope and delivery period. It does not quantify uptime, bandwidth, access-point coverage or interruption during the integration.",
    imageAlt: "Structured network racks and biometric access control beside a security monitoring room",
  },
  "cihp-stem-hub-relocation-ikeja": {
    period: "December 2024–January 2025",
    overview: [
      "Moving CIHP's STEM Hub involved much more than transporting computers. Networking, storage, communications, security and server room systems all had to be dismantled, moved and re-established at the new Ikeja facility.",
      "The relocation also included an upgrade of the receiving site's infrastructure. New cabling, fiber interconnects, patch panels, access points, cable management and server room works supported the equipment being transferred, combining reuse with new installation.",
    ],
    scope: [
      { title: "Network and communication equipment", description: "Server racks, switches, wireless access points and IP telephones were relocated and reinstalled. Conference displays were included among the collaboration equipment transferred to the new facility." },
      { title: "Storage, power and monitoring", description: "Synology storage, UPS units and temperature sensors formed part of the equipment relocation. Their inclusion meant the move addressed supporting infrastructure as well as user connectivity." },
      { title: "Security and suppression systems", description: "Access control, CCTV and FM200 systems were included in the dismantling, transport and reinstallation scope. Re-establishing these functions formed part of preparing the new hub for operation." },
      { title: "New facility infrastructure", description: "New LAN and CCTV cabling, fiber interconnects, patch panels, access points, raised flooring, cable management and earthing were supplied and installed with supporting civil works." },
    ],
    delivery: [
      "The work ran across December 2024 and January 2025. Existing systems were dismantled and transported before reinstallation, while the new location received the cabling and physical infrastructure required to support them.",
      "Testing, labeling and certification were included in the recorded delivery to check readiness after reinstallation. The project combined relocation and modernization rather than reproducing only the old site's physical layout.",
    ],
    outcomes: [
      "The STEM Hub's technology systems were re-established at the new Ikeja location.",
      "New site infrastructure supported relocated networking, storage, communications and security equipment.",
      "Testing and labeling formed part of preparing the combined installation for operation and future support.",
    ],
    evidenceNote: "The record describes relocation, installation and readiness work. It does not report measured downtime, a zero-downtime move, data migration volumes or individual certification results.",
    imageAlt: "Technicians unpacking network equipment and reconnecting a rack in a STEM learning space",
  },
  "customer-vi-2nd-floor-elv-deployment": {
    period: "September–November 2024",
    overview: [
      "The customer's 2nd-floor office required networking, physical security and fire protection within one ELV deployment. For a telecommunications workplace, the supporting server room and electrical protection measures were also part of the infrastructure requirement.",
      "This project is separate from the later 3rd- and 4th-floor expansion. Its recorded scope specifically includes an addressable fire alarm, FM200 server room suppression, earthing and lightning protection alongside network, wireless and security systems.",
    ],
    scope: [
      { title: "Network and wireless infrastructure", description: "Structured cabling and enterprise network and wireless equipment formed the connectivity layer for the office. Rack organization, patching and labeling were included in the installation." },
      { title: "Surveillance and controlled entry", description: "CCTV surveillance and biometric access control provided the physical security scope. These systems were delivered with the infrastructure supporting the office's daily operations." },
      { title: "Fire detection and server room suppression", description: "An addressable fire alarm system and FM200 server room suppression were included as distinct safety systems. Detection and suppression addressed different parts of the facility's protection requirement." },
      { title: "Electrical protection and supporting works", description: "Earthing, lightning protection, supporting civil works and rack infrastructure accompanied the system installations. Commissioning and documentation were included for handover and maintainability." },
    ],
    delivery: [
      "Auxano delivered the 2nd-floor scope between September and November 2024. The work brought connectivity, security, fire protection and electrical safety into a common installation program.",
      "Rack organization, patching and labeling were followed by commissioning and documentation within the recorded scope. These supporting tasks made the project broader than a collection of installed devices.",
    ],
    outcomes: [
      "One office floor equipped with network, wireless, surveillance and biometric access systems.",
      "Addressable fire detection and FM200 server room suppression included in the delivered protection scope.",
      "Earthing, lightning protection and documented rack infrastructure included for the supporting environment.",
    ],
    evidenceNote: "The scope identifies installed system categories and the delivery period. It does not supply fire-system acceptance records, incident reduction figures or measured network availability.",
    imageAlt: "Network racks, CCTV camera, biometric door reader and fire alarm equipment",
  },
  "cihp-stem-hub-elv-installation-2024": {
    period: "2024",
    overview: [
      "CIHP's STEM Hub in Ikeja GRA required a coordinated technology environment for digital learning, collaboration and everyday operations. The 2024 installation covered communication and security systems together with the physical infrastructure of the server room.",
      "The scope combined structured LAN and IP telephony with CCTV, access control, lightning protection and FM200 suppression. Raised flooring, rack power distribution and civil works supported these systems within the facility.",
    ],
    scope: [
      { title: "LAN and IP telephony", description: "Structured LAN cabling and an IP telephone system provided the connectivity and communication layers. Cable testing and labeling were included alongside installation." },
      { title: "Surveillance and access control", description: "CCTV surveillance and access control were installed as part of the hub's physical security environment, alongside the communication infrastructure used by the facility." },
      { title: "Suppression and lightning protection", description: "FM200 server room suppression and lightning protection formed the recorded protection scope. These addressed equipment-area fire suppression and electrical protection as separate infrastructure requirements." },
      { title: "Server room preparation", description: "Raised flooring, rack power distribution, supporting civil works and documentation completed the server room scope. These works supported the installation and future maintenance of the hub's systems." },
    ],
    delivery: [
      "The 2024 project combined installation, configuration, testing and commissioning across the ELV scope. Communication, physical security and supporting server room infrastructure were delivered within the same program.",
      "Cable testing, labeling and documentation were recorded parts of the work. The resulting installation was intended to support the hub's operations and provide a foundation for later technology requirements.",
    ],
    outcomes: [
      "A shared infrastructure foundation for digital learning, IP communication and day-to-day connectivity.",
      "CCTV, access control and server room suppression incorporated into the hub's technology environment.",
      "Server room flooring, rack power distribution and documented cabling included with system delivery.",
    ],
    evidenceNote: "This entry describes the 2024 installation. The available record does not establish which components were retained from the separate 2023 project, or quantify learning outcomes, uptime or network throughput.",
    imageAlt: "STEM learning space with IP phones, a network rack, CCTV and access control",
  },
  "cihp-stem-hub-it-infrastructure-2023": {
    period: "2023",
    overview: [
      "The 2023 CIHP STEM Hub project established an IT and ELV foundation for an education and innovation facility in Ikeja GRA. The requirement covered the systems that enable connectivity and communication, as well as those that protect access and equipment.",
      "Seven infrastructure domains were recorded: structured LAN, IP telephony, CCTV, access control, lightning protection, FM200 suppression and server room raised flooring. Auxano's involvement extended from design and material supply through installation and commissioning.",
    ],
    scope: [
      { title: "Structured LAN and voice", description: "The LAN infrastructure and IP telephone system addressed data connectivity and office communication. They formed the networking and voice components of the seven-domain scope." },
      { title: "Physical security systems", description: "CCTV surveillance and access control were included to support monitoring and controlled entry within the hub's operating environment." },
      { title: "Equipment protection", description: "Lightning protection and FM200 fire suppression formed the recorded electrical and server room fire protection components of the installation." },
      { title: "Server room flooring", description: "Raised flooring was included as a physical server room infrastructure element, accompanying the technology and protection systems rather than being treated as a separate office furnishing." },
    ],
    delivery: [
      "Auxano's recorded scope covered design, material supply, installation, configuration, testing and commissioning. This provided one delivery chain across the network, communication, security and server room work.",
      "The installation was planned around reliability, safety, maintainability and future expansion. These were design objectives for the hub's technology foundation; the record does not include independent performance measurements against them.",
    ],
    outcomes: [
      "Seven IT, security and server room infrastructure domains brought into the hub's technology foundation.",
      "Connectivity and communication delivered alongside surveillance, access control and equipment protection.",
      "An end-to-end scope extending from design and supply to configured and commissioned systems.",
    ],
    evidenceNote: "This is the recorded 2023 project scope. It should not be combined with the separate 2024 installation to infer equipment totals, repeat purchases or additional capacity that the records do not specify.",
    imageAlt: "Structured network patch panels, an IP telephone and a handheld cable tester",
  },
  "seflam-sgl-engineering-office-elv": {
    period: "2025",
    overview: [
      "SEFLAM SGL's Victoria Island engineering office required an integrated environment for connectivity, communication, security and server room operation. The installation brought office-facing systems and their supporting protection infrastructure into one ELV upgrade.",
      "A distinguishing part of this scope was the combination of dedicated server room cooling and raised flooring with fire alarm, FM200 suppression and lightning protection. The project addressed the environment around the equipment as well as the network and security devices themselves.",
    ],
    scope: [
      { title: "Office networking and communication", description: "Structured LAN and IP telephony formed the connectivity and voice infrastructure for the engineering office. These were delivered within the wider ELV installation." },
      { title: "Surveillance and entry control", description: "CCTV surveillance and access control provided the physical security components, supporting monitoring and controlled entry in the corporate environment." },
      { title: "Fire and electrical protection", description: "Fire alarm, FM200 suppression and lightning protection were included in the recorded scope. Fire detection, suppression and electrical protection were separate parts of the overall office infrastructure." },
      { title: "Server room environment", description: "Raised flooring and dedicated cooling completed the server room component. Together, they addressed physical preparation and the equipment environment alongside the installed technology." },
    ],
    delivery: [
      "The 2025 deployment combined nine office and server room system categories. Auxano installed the systems as a coordinated ELV scope, including both workplace technology and supporting equipment protection.",
      "Configuration, testing and commissioning were recorded across the installed systems. The delivery aimed to provide a maintainable infrastructure environment for the office's connectivity, collaboration and operational needs.",
    ],
    outcomes: [
      "A corporate office infrastructure combining LAN, IP telephony, CCTV and access control.",
      "Fire alarm, suppression and lightning protection included within the same deployment scope.",
      "Dedicated cooling and raised flooring provided as part of server room readiness.",
    ],
    evidenceNote: "The record describes nine system categories and the 2025 delivery period. It does not specify cooling capacity, temperature readings, equipment quantities or measured changes in operational efficiency.",
    imageAlt: "Office server room with network racks, dedicated cooling, access control and fire protection equipment",
  },
};
