// Midterms · Network Technology 2 · 05 Handout 1 – Network and Content Delivery
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-05", [
  {
    question: "What is the learning outcome (LO5) of the Network and Content Delivery module?",
    choices: [
      "Assess cloud security and compliance measures",
      "Register a domain name in Route 53",
      "Configure an AWS Organizations structure",
      "Create a virtual private cloud"
    ],
    answer: 3,
    explanation: "LO5: Create a virtual private cloud."
  },
  {
    question: "The slides say a request crosses four network decisions. Which is the correct order?",
    choices: [
      "Route → Identify → Deliver → Control",
      "Identify → Route → Control → Deliver",
      "Control → Identify → Route → Deliver",
      "Deliver → Control → Route → Identify"
    ],
    answer: 1,
    explanation: "Identify (IP addresses and CIDR), Route (subnets, routes, gateways), Control (security groups and ACLs), Deliver (Route 53 and CloudFront)."
  },
  {
    question: "In the \"four network decisions\" slide, which services belong to the Deliver step?",
    choices: [
      "Route 53 and CloudFront",
      "Security groups and ACLs",
      "Subnets, routes, and gateways",
      "IP addresses and CIDR"
    ],
    answer: 0,
    explanation: "Deliver = Route 53 and CloudFront. Control = security groups and ACLs."
  },
  {
    question: "What is a computer network?",
    choices: [
      "A single server that stores files for many users",
      "A program that translates domain names into IP addresses",
      "Two or more devices connected so they can communicate and share information",
      "A set of rules that encrypts data between systems"
    ],
    answer: 2,
    explanation: "A computer network consists of two or more devices connected so that they can communicate and share information."
  },
  {
    question: "Regardless of size, network communication depends on what?",
    choices: [
      "Identifying devices and directing traffic from source to destination",
      "Having every connected device inside the same physical building",
      "Using only wireless connections between all of the devices",
      "Encrypting every packet with a hardware security module"
    ],
    answer: 0,
    explanation: "Network communication depends on identifying devices and directing traffic between a source and a destination."
  },
  {
    question: "According to the slides, a network needs which three things?",
    choices: [
      "Speed, cost, and storage",
      "Identity, rules, and a path",
      "Users, groups, and roles",
      "Keys, certificates, and policies"
    ],
    answer: 1,
    explanation: "\"A network needs identity, rules, and a path\": source creates data, the network uses protocols, addresses, and routes, and the destination receives it."
  },
  {
    question: "In the slide diagram \"Networks connect devices and subnets\", what device sits between Subnet 1 and Subnet 2?",
    choices: ["Internet gateway", "Edge location", "Router", "DNS resolver"],
    answer: 2,
    explanation: "The diagram shows Subnet 1 – Router – Subnet 2: a router connects the subnets."
  },
  {
    question: "What is an Internet Protocol (IP) address?",
    choices: [
      "A human-readable name such as www.example.com",
      "A rule that allows or denies traffic to a subnet",
      "A virtual network card attached to an instance",
      "A numerical address used to identify a device on a network"
    ],
    answer: 3,
    explanation: "An IP address is a numerical address used to identify a device on a network so traffic reaches the right destination."
  },
  {
    question: "How is an IPv4 address written?",
    choices: [
      "Eight hexadecimal groups separated by colons",
      "Four decimal numbers separated by periods",
      "Six pairs of hexadecimal digits separated by dashes",
      "Two decimal numbers separated by a slash"
    ],
    answer: 1,
    explanation: "IPv4 addresses contain four decimal numbers separated by periods, e.g. 192.168.1.10."
  },
  {
    question: "How many bits does each of the four numbers (octets) in an IPv4 address represent?",
    choices: ["8 bits", "4 bits", "16 bits", "32 bits"],
    answer: 0,
    explanation: "Each number represents 8 bits: four decimal octets × 8 bits = 32 bits."
  },
  {
    question: "How many bits long is an IPv4 address?",
    choices: ["16 bits", "64 bits", "32 bits", "128 bits"],
    answer: 2,
    explanation: "Four numbers of 8 bits each produce a 32-bit address."
  },
  {
    question: "Which of the following is the IPv4 address example given in the handout?",
    choices: ["10.0.0.0/16", "172.16.0.0", "0.0.0.0/0", "192.168.1.10"],
    answer: 3,
    explanation: "The handout's example of an IPv4 address is 192.168.1.10."
  },
  {
    question: "What is the difference between a public and a private IP address?",
    choices: [
      "Public is used within private networks; private is used over the internet",
      "Public is used over the internet; private is used within private networks",
      "Public addresses are IPv6; private addresses are IPv4",
      "Public addresses are free; private addresses cost extra"
    ],
    answer: 1,
    explanation: "A public IP address can be used for communication over the internet, while private IP addresses are used within private networks."
  },
  {
    question: "Which of the following is a private IPv4 address range?",
    choices: [
      "172.32.0.0 – 172.63.255.255",
      "11.0.0.0 – 11.255.255.255",
      "172.16.0.0 – 172.31.255.255",
      "192.169.0.0 – 192.169.255.255"
    ],
    answer: 2,
    explanation: "The private ranges are 10.0.0.0–10.255.255.255, 172.16.0.0–172.31.255.255, and 192.168.0.0–192.168.255.255."
  },
  {
    question: "How many private IPv4 address ranges are listed in the handout?",
    choices: ["Three (3)", "Two (2)", "Four (4)", "Five (5)"],
    answer: 0,
    explanation: "Three: 10.0.0.0/8 range, 172.16–172.31 range, and 192.168 range."
  },
  {
    question: "Which address falls inside a private IPv4 range?",
    choices: ["172.40.1.1", "192.170.5.5", "8.8.8.8", "10.25.4.7"],
    answer: 3,
    explanation: "10.25.4.7 is within 10.0.0.0–10.255.255.255. 172.40.x is outside 172.16–172.31, and 192.170.x is outside 192.168.x."
  },
  {
    question: "Which address is NOT in a private IPv4 range?",
    choices: ["172.20.10.5", "172.32.0.1", "192.168.100.1", "10.200.0.1"],
    answer: 1,
    explanation: "172.32.0.1 is just past the 172.16.0.0–172.31.255.255 private range."
  },
  {
    question: "What is the private IPv4 range that begins with 192?",
    choices: [
      "192.0.0.0 – 192.255.255.255",
      "192.16.0.0 – 192.31.255.255",
      "192.168.0.0 – 192.168.255.255",
      "192.168.0.0 – 192.168.0.255"
    ],
    answer: 2,
    explanation: "The private range is 192.168.0.0 through 192.168.255.255."
  },
  {
    question: "Why was IPv6 developed?",
    choices: [
      "To provide a much larger address space than the limited 32-bit IPv4",
      "To make addresses shorter and easier to remember",
      "To replace DNS with numeric names",
      "To encrypt all data in transit by default"
    ],
    answer: 0,
    explanation: "The number of IPv4 addresses is limited by its 32-bit space, so IPv6 was developed to provide a much larger address space."
  },
  {
    question: "How many bits does an IPv6 address use?",
    choices: ["32 bits", "64 bits", "256 bits", "128 bits"],
    answer: 3,
    explanation: "IPv6 uses 128-bit addresses. The slide: IPv6 expands the address space from 32 to 128 bits."
  },
  {
    question: "How are IPv6 addresses written?",
    choices: [
      "Four decimal numbers separated by periods",
      "Binary digits separated by slashes",
      "Groups of hexadecimal values separated by colons",
      "Decimal groups separated by dashes"
    ],
    answer: 2,
    explanation: "IPv6 addresses are written as groups of hexadecimal values separated by colons."
  },
  {
    question: "Which statement about IPv4 vs IPv6 is correct?",
    choices: [
      "IPv4 is written in hexadecimal while IPv6 is written in decimal",
      "Both identify endpoints so traffic reaches the correct destination",
      "IPv6 has a smaller address space than the older IPv4 format",
      "Only IPv6 addresses can be used inside private networks"
    ],
    answer: 1,
    explanation: "The slides note the purpose is the same: identify endpoints so traffic reaches the correct destination. IPv4 is 32-bit decimal; IPv6 is 128-bit hexadecimal."
  },
  {
    question: "What is Classless Inter-Domain Routing (CIDR)?",
    choices: [
      "A protocol that encrypts data across a network",
      "A service that translates domain names into IP addresses",
      "A firewall that filters traffic at the subnet level",
      "A method to represent a network and specify its range of IP addresses"
    ],
    answer: 3,
    explanation: "CIDR is a method used to represent a network and specify the range of IP addresses available within it."
  },
  {
    question: "In the CIDR block 10.0.0.0/16, what does \"/16\" represent?",
    choices: [
      "The prefix length: how many bits identify the network portion",
      "The number of subnets that the network can be divided into",
      "The number of usable host addresses left after reservations",
      "The number of Availability Zones the network will span"
    ],
    answer: 0,
    explanation: "The number after the slash is the prefix length, which tells how many bits identify the network portion."
  },
  {
    question: "In CIDR notation, what are the bits remaining after the prefix used for?",
    choices: [
      "Identifying addresses (hosts) within that network",
      "Identifying the AWS Region",
      "Identifying the route table target",
      "Identifying the security group rule number"
    ],
    answer: 0,
    explanation: "The remaining bits are available for identifying addresses within the network (host bits)."
  },
  {
    question: "As the CIDR prefix length increases, what happens to the address range?",
    choices: [
      "It contains more IP addresses",
      "It contains fewer IP addresses",
      "It stays the same size",
      "It switches from IPv4 to IPv6"
    ],
    answer: 1,
    explanation: "As the prefix length increases, the range contains fewer IP addresses: more network bits → fewer host bits."
  },
  {
    question: "Which CIDR block contains more IP addresses?",
    choices: ["10.0.1.0/24", "10.0.2.0/24", "10.0.0.0/16", "10.0.3.0/24"],
    answer: 2,
    explanation: "A /16 contains more addresses than a /24 (65,536 vs 256). A larger prefix means fewer host addresses."
  },
  {
    question: "How many network bits and host bits does 10.0.0.0/16 have?",
    choices: [
      "24 network bits and 8 host bits",
      "8 network bits and 24 host bits",
      "16 network bits and 8 host bits",
      "16 network bits and 16 host bits"
    ],
    answer: 3,
    explanation: "/16 means 16 network bits; 32 − 16 = 16 host bits."
  },
  {
    question: "How many network bits and host bits does 10.0.1.0/24 have?",
    choices: [
      "16 network bits and 16 host bits",
      "8 network bits and 24 host bits",
      "24 network bits and 8 host bits",
      "24 network bits and 16 host bits"
    ],
    answer: 2,
    explanation: "/24 means 24 network bits; 32 − 24 = 8 host bits."
  },
  {
    question: "How many total IP addresses are in a /16 block such as 10.0.0.0/16?",
    choices: ["256", "4,096", "16,384", "65,536"],
    answer: 3,
    explanation: "16 host bits give 2^16 = 65,536 total addresses (10.0.0.0 – 10.0.255.255)."
  },
  {
    question: "How many total IP addresses are in a /24 block such as 10.0.1.0/24?",
    choices: ["251", "256", "65,536", "512"],
    answer: 1,
    explanation: "8 host bits give 2^8 = 256 total addresses (10.0.1.0 – 10.0.1.255)."
  },
  {
    question: "What is the address range of 10.0.0.0/16?",
    choices: ["10.0.0.0 – 10.0.255.255", "10.0.0.0 – 10.0.0.255", "10.0.0.0 – 10.255.255.255", "10.0.0.0 – 10.0.15.255"],
    answer: 0,
    explanation: "With 16 network bits fixed (10.0), the range runs from 10.0.0.0 to 10.0.255.255."
  },
  {
    question: "What is the address range of 10.0.1.0/24?",
    choices: ["10.0.0.0 – 10.0.1.255", "10.0.1.0 – 10.0.1.255", "10.0.1.0 – 10.0.255.255", "10.0.1.1 – 10.0.1.254"],
    answer: 1,
    explanation: "With 24 network bits fixed (10.0.1), the range runs from 10.0.1.0 to 10.0.1.255."
  },
  {
    question: "In the slide example 192.0.2.0/24, which part is flexible (the host identifier)?",
    choices: [
      "The first octet (192)",
      "The first three octets",
      "The /24 itself",
      "The last octet (00000000 to 11111111)"
    ],
    answer: 3,
    explanation: "The first three octets (192.0.2) are fixed as the network identifier; the last octet is the flexible host identifier."
  },
  {
    question: "In CIDR, the network identifier is also called what?",
    choices: ["Host suffix", "Subnet mask label", "Routing prefix", "Gateway identifier"],
    answer: 2,
    explanation: "The slide labels the fixed part as the network identifier (routing prefix)."
  },
  {
    question: "Why is understanding CIDR particularly important when creating an Amazon VPC?",
    choices: [
      "An IP range is assigned to the VPC and portions of it go to subnets",
      "CIDR determines which AWS Region hosts the VPC",
      "CIDR sets the price of the VPC per hour",
      "CIDR decides which users can sign in to the VPC"
    ],
    answer: 0,
    explanation: "An IP address range is assigned to the VPC using CIDR, and portions of that range are later assigned to its subnets."
  },
  {
    question: "How many layers does the OSI model have?",
    choices: ["Four (4)", "Seven (7)", "Five (5)", "Eight (8)"],
    answer: 1,
    explanation: "The Open Systems Interconnection (OSI) model organizes network communication into seven layers."
  },
  {
    question: "What does OSI stand for?",
    choices: ["Open Security Interface", "Online Systems Integration", "Open Systems Interconnection", "Optical Signal Interconnect"],
    answer: 2,
    explanation: "OSI is the Open Systems Interconnection model."
  },
  {
    question: "Which OSI layer transmits raw bits through physical media?",
    choices: ["Layer 1 – Physical", "Layer 2 – Data Link", "Layer 3 – Network", "Layer 4 – Transport"],
    answer: 0,
    explanation: "Layer 1, Physical, transmits raw bits through physical media."
  },
  {
    question: "Which OSI layer supports communication between devices on the same network link?",
    choices: ["Layer 1 – Physical", "Layer 3 – Network", "Layer 5 – Session", "Layer 2 – Data Link"],
    answer: 3,
    explanation: "Layer 2, Data Link, supports communication between devices on the same network link."
  },
  {
    question: "Which OSI layer provides logical addressing and routing between networks?",
    choices: ["Layer 3 – Network", "Layer 2 – Data Link", "Layer 4 – Transport", "Layer 7 – Application"],
    answer: 0,
    explanation: "Layer 3, Network, provides logical addressing and routing between networks (where IP addressing lives)."
  },
  {
    question: "Which OSI layer manages end-to-end communication and data delivery?",
    choices: ["Layer 3 – Network", "Layer 4 – Transport", "Layer 5 – Session", "Layer 6 – Presentation"],
    answer: 1,
    explanation: "Layer 4, Transport, manages end-to-end communication and data delivery."
  },
  {
    question: "Which OSI layer establishes and manages communication sessions?",
    choices: ["Layer 4 – Transport", "Layer 6 – Presentation", "Layer 7 – Application", "Layer 5 – Session"],
    answer: 3,
    explanation: "Layer 5, Session, establishes and manages communication sessions."
  },
  {
    question: "Which OSI layer handles the representation and formatting of data?",
    choices: ["Layer 5 – Session", "Layer 7 – Application", "Layer 6 – Presentation", "Layer 2 – Data Link"],
    answer: 2,
    explanation: "Layer 6, Presentation, handles data representation and formatting."
  },
  {
    question: "Which OSI layer provides network services used by applications?",
    choices: ["Layer 7 – Application", "Layer 6 – Presentation", "Layer 4 – Transport", "Layer 1 – Physical"],
    answer: 0,
    explanation: "Layer 7, Application, provides network services used by applications."
  },
  {
    question: "What is the correct order of the OSI layers from Layer 1 to Layer 7?",
    choices: [
      "Physical, Network, Data Link, Transport, Session, Application, Presentation",
      "Physical, Data Link, Network, Transport, Session, Presentation, Application",
      "Application, Presentation, Session, Transport, Network, Data Link, Physical",
      "Physical, Data Link, Transport, Network, Session, Presentation, Application"
    ],
    answer: 1,
    explanation: "Layer 1 Physical → 2 Data Link → 3 Network → 4 Transport → 5 Session → 6 Presentation → 7 Application."
  },
  {
    question: "Which OSI layer number is the Transport layer?",
    choices: ["3", "5", "4", "2"],
    answer: 2,
    explanation: "Transport is Layer 4, between Network (3) and Session (5)."
  },
  {
    question: "The AWS Shield Standard protection described in Module 4 covers network and transport layer attacks. Which OSI layer numbers are these?",
    choices: ["Layers 1 and 2", "Layers 5 and 6", "Layers 6 and 7", "Layers 3 and 4"],
    answer: 3,
    explanation: "In the OSI model, Network is Layer 3 and Transport is Layer 4."
  },
  {
    question: "In cloud networking, which concepts does the handout say operate at different OSI layers and matter when configuring a VPC?",
    choices: [
      "Billing, pricing, invoices, cost allocation, and budgets",
      "Users, groups, roles, policies, and multi-factor authentication",
      "IP addressing, routing, ports, protocols, and network security controls",
      "Certifications, attestations, laws, regulations, and frameworks"
    ],
    answer: 2,
    explanation: "IP addressing, routing, ports, protocols, and network security controls operate at different layers and matter when configuring a VPC."
  },
  {
    question: "What is Amazon Virtual Private Cloud (Amazon VPC)?",
    choices: [
      "A content delivery network with worldwide edge locations",
      "A DNS web service for routing users to applications",
      "A managed service that protects applications from DDoS",
      "A service to provision a logically isolated virtual network in the AWS Cloud"
    ],
    answer: 3,
    explanation: "Amazon VPC enables customers to provision a logically isolated virtual network in the AWS Cloud."
  },
  {
    question: "Within a VPC, which networking settings does the customer define?",
    choices: [
      "Edge locations, caches, and origins",
      "IP address ranges, subnets, routing, and connectivity",
      "Users, groups, roles, and policies",
      "Hardware, facilities, and virtualization"
    ],
    answer: 1,
    explanation: "Customers define important settings including IP address ranges, subnets, routing, and connectivity."
  },
  {
    question: "What is the scope of a VPC?",
    choices: [
      "It belongs to a single Region but can span multiple Availability Zones",
      "It belongs to a single Availability Zone and cannot span others",
      "It spans multiple Regions worldwide to stay highly available",
      "It belongs to a single edge location close to its users"
    ],
    answer: 0,
    explanation: "A VPC belongs to a single AWS Region but can span multiple Availability Zones within that Region."
  },
  {
    question: "Which statement about VPCs is listed on the slides?",
    choices: [
      "VPCs are shared among all AWS customers who use the same Region",
      "VPCs must be created in every Region that your account uses",
      "VPCs can only contain a single subnet in a single Availability Zone",
      "VPCs are logically isolated from other VPCs and dedicated to your account"
    ],
    answer: 3,
    explanation: "VPCs are logically isolated from other VPCs, dedicated to your AWS account, and belong to one Region while spanning multiple AZs."
  },
  {
    question: "How is the IP address range of a VPC assigned?",
    choices: ["Using a CIDR block", "Using an Elastic IP address", "Using a Route 53 hosted zone", "Using a security group rule"],
    answer: 0,
    explanation: "When creating a VPC, an IP address range is assigned to it using CIDR notation; this CIDR block sets the range usable in the VPC."
  },
  {
    question: "How should a VPC's address range be planned?",
    choices: [
      "According to the number of IAM users in the account",
      "According to the number of resources and subnets the network will need",
      "According to the number of edge locations nearby",
      "According to the size of the S3 buckets used"
    ],
    answer: 1,
    explanation: "The VPC's address range should be planned according to the number of resources and subnets needed, including future subnet growth."
  },
  {
    question: "Why must subnet CIDR blocks within a VPC not overlap?",
    choices: [
      "Each subnet must belong to a different Region",
      "Overlapping blocks are automatically made public",
      "Their ranges all come from the same VPC address range",
      "Overlapping blocks are reserved for DNS"
    ],
    answer: 2,
    explanation: "Because subnet ranges come from the VPC address range, their CIDR blocks must not overlap."
  },
  {
    question: "A VPC is 10.0.0.0/16 with Subnet A 10.0.1.0/24. Which CIDR is valid for Subnet B?",
    choices: ["10.0.1.0/24", "10.0.1.0/25", "10.0.2.0/24", "10.1.0.0/24"],
    answer: 2,
    explanation: "10.0.2.0/24 is inside the VPC and does not overlap Subnet A. 10.0.1.0/24 and 10.0.1.0/25 overlap Subnet A; 10.1.0.0/24 is outside the VPC range."
  },
  {
    question: "What is a subnet?",
    choices: [
      "A route that sends traffic to the internet",
      "A range of IP addresses within a VPC",
      "A virtual firewall for an EC2 instance",
      "A cache location close to users"
    ],
    answer: 1,
    explanation: "A subnet is a range of IP addresses within a VPC that divides it into smaller network segments."
  },
  {
    question: "What is the scope of a subnet?",
    choices: [
      "It resides entirely within one Availability Zone",
      "It spans all Availability Zones in a Region",
      "It spans multiple Regions",
      "It spans multiple VPCs"
    ],
    answer: 0,
    explanation: "While a VPC spans the AZs of a Region, each subnet resides entirely within one Availability Zone."
  },
  {
    question: "What makes a subnet a public subnet?",
    choices: [
      "It contains resources with private IP addresses only",
      "It is associated with the default network ACL",
      "It has a NAT gateway as its only target",
      "Its route table has a route to an internet gateway"
    ],
    answer: 3,
    explanation: "A public subnet is one whose route table has a route to an internet gateway."
  },
  {
    question: "What makes a subnet a private subnet?",
    choices: [
      "Its route table has a route to an internet gateway",
      "Its route table does not have a route to an internet gateway",
      "It has no network ACL associated",
      "It is in a different Region from the VPC"
    ],
    answer: 1,
    explanation: "A private subnet's route table does not have a route to an internet gateway, so resources are not directly reachable from the internet through one."
  },
  {
    question: "Does placing a resource in a public subnet automatically make it reachable from the internet?",
    choices: [
      "Yes; every resource in a public subnet is public",
      "Yes, but only for IPv6 resources",
      "No; only resources in private subnets can reach the internet",
      "No; routing, IP addressing, and security configuration also matter"
    ],
    answer: 3,
    explanation: "A subnet does not automatically make every resource public or private. Routing, IP addressing, and security configuration also determine reachability."
  },
  {
    question: "How many IP addresses does AWS reserve in each IPv4 subnet CIDR block?",
    choices: ["Five (5)", "Two (2)", "Four (4)", "Six (6)"],
    answer: 0,
    explanation: "AWS reserves five IP addresses in each subnet: the first four and the last one."
  },
  {
    question: "Which IP addresses in a subnet does AWS reserve?",
    choices: [
      "The first two and the last two",
      "The first one and the last four",
      "The first four and the last one",
      "The first five only"
    ],
    answer: 2,
    explanation: "The first four IP addresses and the last IP address are not available for resources."
  },
  {
    question: "How many usable IP addresses remain in a /24 subnet after AWS reservations?",
    choices: ["256", "254", "250", "251"],
    answer: 3,
    explanation: "A /24 has 256 addresses; minus the 5 reserved = 251 available."
  },
  {
    question: "A VPC 10.0.0.0/16 is divided into four equal /24 subnets. How many usable IP addresses does each subnet have?",
    choices: ["251", "256", "16,384", "65,531"],
    answer: 0,
    explanation: "Each /24 subnet has 256 addresses, and after AWS reserves 5, only 251 are available, as in the slide example."
  },
  {
    question: "In subnet 10.0.0.0/24, what is 10.0.0.0 reserved for?",
    choices: ["Network broadcast address", "Network address", "DNS resolution", "Future use"],
    answer: 1,
    explanation: "The first address (10.0.0.0) is the network address."
  },
  {
    question: "In subnet 10.0.0.0/24, what is 10.0.0.1 reserved for?",
    choices: ["DNS resolution", "Future use", "Internal communication", "Network address"],
    answer: 2,
    explanation: "10.0.0.1 is reserved for internal communication (the slide's label)."
  },
  {
    question: "In subnet 10.0.0.0/24, what is 10.0.0.2 reserved for?",
    choices: [
      "Internal communication",
      "Network broadcast address",
      "Domain Name System (DNS) resolution",
      "Future use"
    ],
    answer: 2,
    explanation: "10.0.0.2 is reserved for DNS resolution."
  },
  {
    question: "In subnet 10.0.0.0/24, what is 10.0.0.3 reserved for?",
    choices: ["Future use", "DNS resolution", "Internal communication", "Network address"],
    answer: 0,
    explanation: "10.0.0.3 is reserved for future use."
  },
  {
    question: "In subnet 10.0.0.0/24, what is 10.0.0.255 reserved for?",
    choices: ["Network address", "Network broadcast address", "Future use", "DNS resolution"],
    answer: 1,
    explanation: "The last address, 10.0.0.255, is the network broadcast address."
  },
  {
    question: "In subnet 10.0.5.0/24, which is the first address that can be assigned to a resource?",
    choices: ["10.0.5.0", "10.0.5.1", "10.0.5.3", "10.0.5.4"],
    answer: 3,
    explanation: "AWS reserves .0, .1, .2, and .3 (and .255), so the first assignable address is .4."
  },
  {
    question: "A lab scenario requires each subnet to have 256 total IPv4 addresses. Which prefix length fits?",
    choices: ["/16", "/28", "/22", "/24"],
    answer: 3,
    explanation: "A /24 leaves 8 host bits, giving 2^8 = 256 total addresses."
  },
  {
    question: "From which range is a resource's private IPv4 address assigned?",
    choices: [
      "The address range of the subnet it is located in",
      "The address range of the nearest edge location",
      "Any public range chosen by AWS",
      "The address range of the internet gateway"
    ],
    answer: 0,
    explanation: "A private IPv4 address is assigned from the address range of the subnet in which the resource is located."
  },
  {
    question: "What are private IP addresses used for in a VPC?",
    choices: [
      "Communication directly with the public internet",
      "Communication within the VPC and connected private networks",
      "Registering domain names in Route 53",
      "Caching content at edge locations"
    ],
    answer: 1,
    explanation: "Private IP addresses are used for communication within the VPC and connected private networks."
  },
  {
    question: "When does a public IPv4 address enable internet communication?",
    choices: [
      "Always, even if no routes or security rules have been configured",
      "Only when the resource is placed inside a private subnet",
      "When the necessary routing and security settings are also configured",
      "Only when a NAT gateway is attached to the resource directly"
    ],
    answer: 2,
    explanation: "Public IPv4 addresses enable internet communication when routing and security also permit it."
  },
  {
    question: "What is an Elastic IP address?",
    choices: [
      "A private IPv4 address that changes every time the instance restarts",
      "A static public IPv4 address kept by the account until released",
      "A 128-bit IPv6 address assigned to the VPC's internet gateway",
      "A DNS name in Route 53 that points to a group of instances"
    ],
    answer: 1,
    explanation: "Elastic IP addresses are static public IPv4 addresses that can be associated with supported resources and remain allocated until released."
  },
  {
    question: "How does an Elastic IP address differ from an automatically assigned public IPv4 address?",
    choices: [
      "It can only be used inside private subnets",
      "It is a 128-bit hexadecimal address",
      "It is free and never needs to be released",
      "It can remain allocated to the account until it is released"
    ],
    answer: 3,
    explanation: "Unlike an automatically assigned public IPv4 address, an Elastic IP can remain allocated to an AWS account until released."
  },
  {
    question: "Which IP type should be chosen for a resource that needs a fixed public address that the account keeps?",
    choices: ["Elastic IP", "Private IPv4", "Auto-assigned public IPv4", "Reserved network address"],
    answer: 0,
    explanation: "\"Choose an IP type for the reachability need\": Elastic IP is a static public IPv4 address retained by the account until released."
  },
  {
    question: "Which list contains the VPC components named in the handout?",
    choices: [
      "Users, groups, roles, policies, SCPs",
      "Edge locations, regional edge caches, origins, distributions",
      "Subnets, route tables, internet gateways, network ACLs, security groups",
      "Buckets, objects, ACLs, bucket policies"
    ],
    answer: 2,
    explanation: "A VPC can include subnets, route tables, internet gateways, network ACLs, and security groups."
  },
  {
    question: "Which VPC component determines where network traffic is directed?",
    choices: ["Subnet", "Security group", "Elastic network interface", "Route table"],
    answer: 3,
    explanation: "Route tables determine where network traffic is directed (they direct traffic to a destination target)."
  },
  {
    question: "Which VPC component divides the VPC into network segments?",
    choices: ["Subnets", "Route tables", "Gateways", "Network ACLs"],
    answer: 0,
    explanation: "Subnets divide the VPC into network segments."
  },
  {
    question: "Which VPC components connect the VPC to other networks?",
    choices: ["Subnets", "Gateways", "Security groups", "Route tables"],
    answer: 1,
    explanation: "Gateways provide connectivity between the VPC and other networks."
  },
  {
    question: "What is an elastic network interface?",
    choices: [
      "A static public IPv4 address retained by the account",
      "A route that directs internet-bound traffic to a gateway",
      "A logical component that represents a virtual network card",
      "A firewall that filters traffic at the subnet boundary"
    ],
    answer: 2,
    explanation: "An elastic network interface is a logical networking component in a VPC that represents a virtual network card and can include attributes such as private IP addresses."
  },
  {
    question: "According to the slides, which component filters traffic at the resource level and which at the subnet boundary?",
    choices: [
      "Network ACLs at the resource level; security groups at the subnet boundary",
      "Route tables at the resource level; gateways at the subnet boundary",
      "Security groups at the resource level; network ACLs at the subnet boundary",
      "Subnets at the resource level; route tables at the subnet boundary"
    ],
    answer: 2,
    explanation: "Security groups filter traffic at the resource level; network ACLs filter at the subnet boundary."
  },
  {
    question: "Which components does VPC networking use to determine where traffic can travel?",
    choices: [
      "Route tables, internet gateways, and network address translation",
      "Security groups, network ACLs, and IAM permission policies",
      "Edge locations, Regional edge caches, and CloudFront origins",
      "Hosted zones, health checks, and DNS resolvers in Route 53"
    ],
    answer: 0,
    explanation: "VPC networking uses route tables, internet gateways, and network address translation to determine where traffic can travel."
  },
  {
    question: "What is a route table?",
    choices: [
      "A list of the IP addresses that AWS reserves in each subnet",
      "A numbered list of allow and deny rules applied to a subnet",
      "A record that maps DNS names to their matching IP addresses",
      "A set of routes that decide where traffic from a subnet or gateway goes"
    ],
    answer: 3,
    explanation: "A route table contains rules called routes that determine where network traffic from a subnet or gateway is directed."
  },
  {
    question: "Each route in a route table specifies which two things?",
    choices: ["A source and a port", "A destination and a target", "A protocol and a rule number", "A user and a permission"],
    answer: 1,
    explanation: "Each route specifies a destination and a target for traffic matching that destination: \"Routes map destinations to targets.\""
  },
  {
    question: "A subnet is not explicitly associated with a custom route table. Which route table does it use?",
    choices: [
      "No route table, so it cannot send traffic",
      "The VPC's main route table",
      "The route table of the nearest subnet",
      "The default network ACL"
    ],
    answer: 1,
    explanation: "Every subnet must be associated with a route table; if not explicitly associated with a custom one, it uses the VPC's main route table."
  },
  {
    question: "What does the local route in a route table enable?",
    choices: [
      "Communication with the internet",
      "Outbound-only access for private subnets",
      "Communication within the VPC",
      "DNS resolution through Route 53"
    ],
    answer: 2,
    explanation: "A route table includes a local route that enables communication within the VPC."
  },
  {
    question: "In a VPC 10.0.0.0/16, what is the target for the destination 10.0.0.0/16?",
    choices: ["local", "igw-id", "nat-gw-id", "eni-id"],
    answer: 0,
    explanation: "The route 10.0.0.0/16 → local handles communication inside the VPC."
  },
  {
    question: "What is an internet gateway?",
    choices: [
      "A device that lets private subnets accept unsolicited inbound traffic",
      "A DNS server that resolves domain names",
      "A cache that stores content close to users",
      "A VPC component that enables communication between a VPC and the internet"
    ],
    answer: 3,
    explanation: "An internet gateway enables communication between a VPC and the internet; it is attached to a VPC and can be a route table target."
  },
  {
    question: "What destination does a common IPv4 route for internet-bound traffic use?",
    choices: ["0.0.0.0/0", "10.0.0.0/16", "255.255.255.255/32", "192.168.0.0/16"],
    answer: 0,
    explanation: "A common IPv4 internet route uses 0.0.0.0/0 as the destination and the internet gateway as the target."
  },
  {
    question: "What does the route destination 0.0.0.0/0 represent?",
    choices: [
      "Only the IPv4 addresses that are inside the VPC's CIDR block",
      "Only the five IP addresses that AWS reserves in each subnet",
      "IPv4 destinations outside the more specific routes in the table",
      "Only the three private IPv4 address ranges such as 10.0.0.0"
    ],
    answer: 2,
    explanation: "0.0.0.0/0 represents IPv4 destinations outside the more specific routes (\"all other IPv4 destinations\")."
  },
  {
    question: "How many conditions must align for a resource in a public subnet to reach the internet through an internet gateway?",
    choices: ["Two (2)", "Four (4)", "Three (3)", "Five (5)"],
    answer: 1,
    explanation: "Four: IGW attached to the VPC, a route to the IGW, a public IP address, and security rules permitting the traffic."
  },
  {
    question: "Which of the following is NOT one of the conditions for internet access through an internet gateway?",
    choices: [
      "An internet gateway attached to the VPC",
      "A route directing internet-bound traffic to the internet gateway",
      "An appropriate public IP address for the resource",
      "A NAT gateway in the same subnet"
    ],
    answer: 3,
    explanation: "The four conditions are: IGW attached, route to IGW, public IP, and security rules permitting traffic. A NAT gateway is for private subnets."
  },
  {
    question: "An instance has a public IPv4 address, its security group permits outbound HTTPS, and an internet gateway is attached, but it still cannot reach the internet. Its route table has only the local route. What is missing?",
    choices: [
      "A route 10.0.0.0/16 → NAT gateway",
      "A route 0.0.0.0/0 → internet gateway",
      "An Elastic IP on the internet gateway",
      "A deny rule in the network ACL"
    ],
    answer: 1,
    explanation: "The slide \"Internet access requires a default route\": add 0.0.0.0/0 → internet gateway."
  },
  {
    question: "In the slide's public subnet route table, what is the target of destination 0.0.0.0/0?",
    choices: ["local", "nat-gw-id (NAT gateway)", "igw-id (internet gateway)", "eni-id (network interface)"],
    answer: 2,
    explanation: "Public subnet route table: 10.0.0.0/16 → local and 0.0.0.0/0 → igw-id."
  },
  {
    question: "In the slide's private subnet route table, what is the target of destination 0.0.0.0/0?",
    choices: ["nat-gw-id (NAT gateway)", "igw-id (internet gateway)", "local", "Elastic IP address"],
    answer: 0,
    explanation: "Private subnet route table: 10.0.0.0/16 → local and 0.0.0.0/0 → nat-gw-id."
  },
  {
    question: "What is Network Address Translation (NAT) used for in a VPC?",
    choices: [
      "Letting internet users start connections directly to private resources",
      "Translating human-readable domain names into numeric IP addresses",
      "Encrypting all traffic that moves between public and private subnets",
      "Letting private resources connect out without accepting unsolicited inbound traffic"
    ],
    answer: 3,
    explanation: "NAT supports outbound connectivity for private subnet resources without accepting unsolicited inbound connections from the internet."
  },
  {
    question: "Where is a NAT gateway placed in a typical configuration?",
    choices: [
      "In a public subnet that has a route to an internet gateway",
      "In a private subnet with no route table",
      "Outside the VPC at an edge location",
      "In a separate Region for redundancy"
    ],
    answer: 0,
    explanation: "The NAT gateway is placed in a public subnet, which has a route to an internet gateway."
  },
  {
    question: "Can external systems initiate connections through a NAT gateway to private resources?",
    choices: [
      "Yes, as long as they know the private IP",
      "Yes, but only over HTTPS on port 443",
      "No, the NAT gateway prevents unsolicited inbound connections",
      "Only if the private subnet uses the default ACL"
    ],
    answer: 2,
    explanation: "A NAT gateway lets private resources connect out while preventing external systems from initiating connections through it."
  },
  {
    question: "A database server in a private subnet must download patch updates from the internet but must not accept connections from the internet. What should be used?",
    choices: [
      "An internet gateway route in the private subnet",
      "An Elastic IP on the database server",
      "A Route 53 failover record",
      "A NAT gateway in a public subnet"
    ],
    answer: 3,
    explanation: "Private resources use a NAT gateway to initiate outbound connections. This matches the lab requirement \"database server must be able to access the internet to make patch updates.\""
  },
  {
    question: "Where should a public-facing web server be placed according to the handout?",
    choices: [
      "In a private subnet",
      "In a public subnet",
      "At a CloudFront edge location",
      "In the NAT gateway's subnet only"
    ],
    answer: 1,
    explanation: "A public-facing web server can be placed in a public subnet, while resources without direct internet needs stay in private subnets."
  },
  {
    question: "In the slide \"Public and private routes\", what tier sits in the private subnet?",
    choices: ["Web tier", "DNS tier", "App/data tier", "Cache tier"],
    answer: 2,
    explanation: "The diagram places the web tier in the public subnet and the app/data tier in the private subnet."
  },
  {
    question: "What is the order of the NAT outbound flow shown on the slides?",
    choices: [
      "Internet → NAT gateway → private subnet resource",
      "Private subnet resource → NAT gateway in public subnet → Internet",
      "Private subnet resource → Internet → NAT gateway",
      "NAT gateway → private subnet → internet gateway → Internet"
    ],
    answer: 1,
    explanation: "The private resource initiates a request, the NAT gateway in the public subnet translates and forwards it, and the internet returns the response."
  },
  {
    question: "Which two fundamental controls regulate inbound and outbound traffic in a VPC?",
    choices: [
      "IAM roles and SCPs",
      "Route tables and internet gateways",
      "Edge locations and origins",
      "Security groups and network ACLs"
    ],
    answer: 3,
    explanation: "Two fundamental controls are security groups and network access control lists (network ACLs)."
  },
  {
    question: "What is a security group?",
    choices: [
      "A virtual firewall controlling inbound and outbound traffic for resources",
      "A collection of IAM users that share the same set of permissions",
      "An optional layer that controls traffic for one or more whole subnets",
      "A route table that sends internet-bound traffic to a NAT gateway"
    ],
    answer: 0,
    explanation: "A security group acts as a virtual firewall controlling inbound and outbound traffic for associated resources."
  },
  {
    question: "At what level do security groups operate?",
    choices: ["Subnet level", "Region level", "Instance (resource) level", "Account level"],
    answer: 2,
    explanation: "Security groups operate at the instance level, so instances in the same subnet can use different security groups."
  },
  {
    question: "Two instances are in the same subnet. Can they use different security groups?",
    choices: [
      "No, every instance in a subnet shares one security group",
      "Yes, because security groups operate at the instance level",
      "Only if they are in different Availability Zones",
      "Only if the subnet uses a custom network ACL"
    ],
    answer: 1,
    explanation: "Because security groups operate at the instance level, instances within the same subnet can use different security groups."
  },
  {
    question: "What information can security group rules consider?",
    choices: [
      "User name, password, and MFA code",
      "Rule number, priority, and deny action",
      "Domain name, TTL, and record type",
      "Protocol, port range, and source or destination"
    ],
    answer: 3,
    explanation: "Security group rules can consider the protocol, port range, and source or destination."
  },
  {
    question: "Which ports does the handout's web server example permit for HTTP and HTTPS?",
    choices: ["HTTP on 80 and HTTPS on 443", "HTTP on 443 and HTTPS on 80", "HTTP on 22 and HTTPS on 80", "HTTP on 8080 and HTTPS on 22"],
    answer: 0,
    explanation: "A web server might permit inbound HTTP on port 80 and HTTPS on port 443 while restricting SSH to an appropriate source."
  },
  {
    question: "In the web server example, how should administrative access such as SSH be handled?",
    choices: [
      "Allowed from anywhere on the internet",
      "Blocked with an explicit deny in the security group",
      "Restricted to an appropriate source",
      "Moved to port 443 with HTTPS"
    ],
    answer: 2,
    explanation: "The example restricts administrative access such as SSH to an appropriate source."
  },
  {
    question: "What type of rules do security groups support?",
    choices: [
      "Allow rules only, not explicit deny rules",
      "Both allow and explicit deny rules",
      "Deny rules only",
      "Numbered deny rules evaluated in order"
    ],
    answer: 0,
    explanation: "Security groups support allow rules, but not explicit deny rules."
  },
  {
    question: "What is the default posture of a newly created security group?",
    choices: [
      "All inbound and outbound traffic allowed",
      "No inbound rules; outbound traffic allowed by default",
      "All inbound and outbound traffic denied",
      "Inbound allowed; outbound denied"
    ],
    answer: 1,
    explanation: "A new security group has no inbound rules, so inbound traffic isn't permitted until rules are added; by default it includes a rule allowing outbound traffic."
  },
  {
    question: "Security groups are described as stateful. What does that mean?",
    choices: [
      "Information about requests is not retained",
      "Rules are evaluated in numbered order",
      "Return traffic needs a rule in the opposite direction",
      "Response traffic to permitted traffic is automatically allowed"
    ],
    answer: 3,
    explanation: "Stateful: when traffic is permitted in one direction, the corresponding response traffic is automatically permitted regardless of the opposite-direction rules."
  },
  {
    question: "An instance sends an allowed outbound request. Does it need a separate inbound security group rule for the response?",
    choices: [
      "Yes, because security groups are stateless",
      "No, because security groups are stateful",
      "Yes, unless the network ACL allows it",
      "No, because inbound traffic is always allowed"
    ],
    answer: 1,
    explanation: "Because security groups are stateful, the response to an allowed request can return without a separate inbound rule."
  },
  {
    question: "What is a network access control list (network ACL)?",
    choices: [
      "A virtual firewall that is attached to individual EC2 instances",
      "A legacy way to grant S3 bucket and object access to other accounts",
      "A route table that directs traffic from subnets to internet gateways",
      "An optional security layer that controls traffic entering and leaving subnets"
    ],
    answer: 3,
    explanation: "A network ACL is an optional security layer that controls traffic entering and leaving one or more subnets."
  },
  {
    question: "At what level do network ACLs operate?",
    choices: ["Subnet level", "Instance level", "Account level", "Edge location level"],
    answer: 0,
    explanation: "Unlike security groups (instance level), network ACLs operate at the subnet level."
  },
  {
    question: "A subnet is not explicitly associated with a network ACL. Which ACL does it use?",
    choices: [
      "No ACL, so all traffic is denied",
      "A new custom ACL created automatically",
      "The default network ACL",
      "The security group of its first instance"
    ],
    answer: 2,
    explanation: "Each subnet must be associated with a network ACL; if not explicitly associated, it uses the default network ACL."
  },
  {
    question: "Which statement about network ACL associations is correct?",
    choices: [
      "A subnet can have many ACLs, but an ACL covers one subnet",
      "An ACL covers exactly one subnet and a subnet has exactly one ACL",
      "An ACL can cover multiple subnets, but a subnet has only one ACL at a time",
      "ACLs are attached to instances, not subnets"
    ],
    answer: 2,
    explanation: "A network ACL can be associated with multiple subnets, but a subnet can be associated with only one network ACL at a time."
  },
  {
    question: "What types of rules can a network ACL contain?",
    choices: [
      "Inbound allow rules only, with outbound traffic always permitted",
      "Separate inbound and outbound rules that can allow or deny traffic",
      "Outbound deny rules only, with inbound traffic always permitted",
      "A single combined rule list that applies to both directions"
    ],
    answer: 1,
    explanation: "A network ACL has separate inbound and outbound rules, and its rules can explicitly allow or deny traffic."
  },
  {
    question: "How are network ACL rules evaluated?",
    choices: [
      "In number order, starting with the lowest numbered matching rule",
      "All rules are evaluated together before deciding",
      "In number order, starting with the highest numbered rule",
      "In the order they were most recently edited"
    ],
    answer: 0,
    explanation: "Rules are numbered and evaluated in order, beginning with the lowest numbered rule that matches. \"The lowest matching rule wins.\""
  },
  {
    question: "A network ACL has rule 100 allowing TCP port 80 and rule 200 denying TCP port 80. What happens to port 80 traffic?",
    choices: [
      "Denied, because a deny always overrides an allow",
      "Denied, because rule 200 is evaluated last",
      "Allowed and denied at random",
      "Allowed, because rule 100 is the lowest numbered match"
    ],
    answer: 3,
    explanation: "Network ACLs evaluate rules in number order and the lowest matching rule wins, so rule 100 applies."
  },
  {
    question: "Network ACLs are stateless. What does that mean?",
    choices: [
      "Response traffic is automatically permitted",
      "Only allow rules can be added",
      "Rules apply only to individual instances",
      "Return traffic needs its own rule in the opposite direction"
    ],
    answer: 3,
    explanation: "Stateless: request information isn't retained, so allowing traffic in one direction doesn't permit the response. Rules are needed for both directions."
  },
  {
    question: "What is the default behavior of the default network ACL?",
    choices: [
      "It denies inbound and outbound traffic",
      "It allows inbound and outbound traffic",
      "It allows inbound but denies outbound traffic",
      "It denies inbound but allows outbound traffic"
    ],
    answer: 1,
    explanation: "The default network ACL allows inbound and outbound traffic."
  },
  {
    question: "What is the default behavior of a newly created custom network ACL?",
    choices: [
      "It allows all inbound and outbound traffic like the default ACL",
      "It allows only HTTP and HTTPS traffic until other rules are added",
      "It denies inbound and outbound traffic until rules are added",
      "It copies every rule from the VPC's default network ACL"
    ],
    answer: 2,
    explanation: "A newly created custom network ACL initially denies inbound and outbound traffic until rules are added."
  },
  {
    question: "Which row correctly compares security groups and network ACLs?",
    choices: [
      "Security groups: stateful; network ACLs: stateless",
      "Security groups: stateless; network ACLs: stateful",
      "Security groups: subnet level; network ACLs: instance level",
      "Security groups: allow and deny; network ACLs: allow only"
    ],
    answer: 0,
    explanation: "Security groups are stateful, instance-level, allow-only; network ACLs are stateless, subnet-level, allow-and-deny."
  },
  {
    question: "How do security groups process rules compared with network ACLs?",
    choices: [
      "Security groups evaluate in number order; ACLs evaluate all rules",
      "Both evaluate rules in number order",
      "Security groups evaluate all applicable rules; ACLs evaluate in number order",
      "Both evaluate only the first rule"
    ],
    answer: 2,
    explanation: "Security groups: all applicable rules are evaluated. Network ACLs: rules are evaluated in number order."
  },
  {
    question: "You need to explicitly block traffic from a specific source at the subnet boundary. Which control can do this?",
    choices: ["Security group", "Route table", "Elastic network interface", "Network ACL"],
    answer: 3,
    explanation: "Only network ACLs support explicit deny rules; security groups support allow rules only."
  },
  {
    question: "Which statement summarizes how security groups and network ACLs work together?",
    choices: [
      "Security groups protect resources; network ACLs guard the subnet boundary",
      "Network ACLs replace security groups entirely in a well-designed VPC",
      "Security groups route the traffic; network ACLs encrypt the traffic",
      "Both operate only at the Region level, above every subnet in the VPC"
    ],
    answer: 0,
    explanation: "They provide different layers: security groups protect associated resources, while network ACLs provide an additional control at the subnet boundary."
  },
  {
    question: "A lab requirement says the architecture must \"use at least one custom firewall layer\". Which VPC component acts as a virtual firewall for instances?",
    choices: ["Internet gateway", "Security group", "Route table", "Elastic IP address"],
    answer: 1,
    explanation: "A security group acts as a virtual firewall for associated resources; the lab diagram groups servers inside security groups."
  },
  {
    question: "What is Amazon Route 53?",
    choices: [
      "A content delivery network that caches content at edge locations",
      "A logically isolated virtual network for launching AWS resources",
      "A managed service that protects applications from DDoS attacks",
      "A highly available and scalable Domain Name System (DNS) web service"
    ],
    answer: 3,
    explanation: "Amazon Route 53 is a highly available and scalable DNS web service."
  },
  {
    question: "What does DNS do?",
    choices: [
      "Encrypts data between clients and servers",
      "Assigns private IP addresses to subnets",
      "Translates human-readable domain names into IP addresses",
      "Caches content at edge locations"
    ],
    answer: 2,
    explanation: "DNS translates domain names such as www.example.com into IP addresses that computers use."
  },
  {
    question: "Can Route 53 route users to infrastructure outside AWS?",
    choices: [
      "Yes, it can route to infrastructure inside and outside AWS",
      "No, it routes only to resources inside AWS",
      "Only to on-premises servers in the same Region",
      "Only when CloudFront is also used"
    ],
    answer: 0,
    explanation: "Route 53 can connect user requests to infrastructure in AWS and can also route users to infrastructure outside AWS."
  },
  {
    question: "Besides DNS routing, which capabilities does Route 53 support?",
    choices: [
      "Key management and encryption",
      "Domain registration and health checking",
      "Caching and content compression",
      "Subnet creation and NAT"
    ],
    answer: 1,
    explanation: "Route 53 also supports domain registration and health checking."
  },
  {
    question: "When a user enters a domain name, which component begins locating the corresponding address?",
    choices: ["An internet gateway", "An edge location", "A DNS resolver", "A NAT gateway"],
    answer: 2,
    explanation: "When a user enters a domain name, a DNS resolver begins the process of locating the corresponding address."
  },
  {
    question: "Which DNS server ultimately provides the required address information?",
    choices: ["The authoritative DNS server", "The DNS resolver", "The origin server", "The regional edge cache"],
    answer: 0,
    explanation: "The request can pass through DNS servers until the authoritative DNS server provides the required information."
  },
  {
    question: "What is the correct order of DNS resolution shown on the slides?",
    choices: [
      "Resolver asks DNS → User enters name → Application connects → Authority returns address",
      "User enters name → Resolver asks DNS → Authority returns address → Application connects",
      "Authority returns address → User enters name → Resolver asks DNS → Application connects",
      "User enters name → Application connects → Resolver asks DNS → Authority returns address"
    ],
    answer: 1,
    explanation: "User enters example.com → resolver asks DNS for an address → authority returns the address → application connects to the resource."
  },
  {
    question: "Which Route 53 routing policy routes traffic to a single resource that performs a given function?",
    choices: ["Weighted routing", "Failover routing", "Multivalue answer routing", "Simple routing"],
    answer: 3,
    explanation: "Simple routing routes traffic to a single resource that performs a given function."
  },
  {
    question: "Which Route 53 routing policy routes specified proportions of traffic to multiple resources?",
    choices: ["Simple routing", "Latency routing", "Weighted routing", "Geolocation routing"],
    answer: 2,
    explanation: "Weighted routing routes specified proportions of traffic to multiple resources."
  },
  {
    question: "Which Route 53 routing policy routes traffic based on the AWS Region that provides the lowest latency for the user?",
    choices: ["Geolocation routing", "Geoproximity routing", "Weighted routing", "Latency routing"],
    answer: 3,
    explanation: "Latency routing routes traffic based on the Region with the lowest latency for the user."
  },
  {
    question: "Which Route 53 routing policy directs traffic to an alternative resource when the primary becomes unavailable?",
    choices: ["Failover routing", "Simple routing", "Weighted routing", "Latency routing"],
    answer: 0,
    explanation: "Failover routing directs traffic to an alternative resource when a primary resource becomes unavailable."
  },
  {
    question: "Which Route 53 routing policy routes traffic according to the geographic location from which DNS queries originate?",
    choices: ["Geoproximity routing", "Geolocation routing", "Latency routing", "Failover routing"],
    answer: 1,
    explanation: "Geolocation routing uses the location the DNS queries originate from (user location)."
  },
  {
    question: "Which Route 53 routing policy routes traffic according to the geographic location of both resources and users?",
    choices: ["Geoproximity routing", "Geolocation routing", "Latency routing", "Multivalue answer routing"],
    answer: 0,
    explanation: "Geoproximity routing considers the geographic location of resources and users."
  },
  {
    question: "Which Route 53 routing policy returns multiple values, such as IP addresses, in response to DNS queries?",
    choices: ["Weighted routing", "Simple routing", "Multivalue answer routing", "Geoproximity routing"],
    answer: 2,
    explanation: "Multivalue answer routing returns multiple values, such as IP addresses (the slide says multiple healthy values)."
  },
  {
    question: "How many Route 53 routing policies are listed in the module?",
    choices: ["Five (5)", "Six (6)", "Eight (8)", "Seven (7)"],
    answer: 3,
    explanation: "Seven: simple, weighted, latency, failover, geolocation, geoproximity, and multivalue answer."
  },
  {
    question: "A company wants to send 80% of traffic to its current app version and 20% to a new version. Which routing policy fits?",
    choices: ["Failover routing", "Weighted routing", "Geolocation routing", "Simple routing"],
    answer: 1,
    explanation: "Weighted routing sends specified proportions of traffic to multiple resources."
  },
  {
    question: "A company wants users in Japan to always be served by content set up for Japan, based on where their DNS queries come from. Which routing policy fits?",
    choices: ["Geolocation routing", "Latency routing", "Weighted routing", "Multivalue answer routing"],
    answer: 0,
    explanation: "Geolocation routing routes traffic according to the geographic location from which DNS queries originate."
  },
  {
    question: "An app runs in several Regions and should send each user to the Region that responds fastest for them. Which routing policy fits?",
    choices: ["Geoproximity routing", "Latency routing", "Simple routing", "Failover routing"],
    answer: 1,
    explanation: "Latency routing routes traffic to the AWS Region that provides the lowest latency for the user."
  },
  {
    question: "A website runs on one web server and needs only a basic DNS record. Which routing policy fits?",
    choices: ["Weighted routing", "Multivalue answer routing", "Simple routing", "Geoproximity routing"],
    answer: 2,
    explanation: "Simple routing routes traffic to a single resource that performs a given function."
  },
  {
    question: "What do Route 53 health checks determine?",
    choices: [
      "Whether IAM users have MFA enabled",
      "Whether S3 buckets are publicly accessible",
      "Whether subnets have overlapping CIDR blocks",
      "Whether resources are available and functioning"
    ],
    answer: 3,
    explanation: "Route 53 health checks determine whether resources are available and functioning, so traffic can be directed away from unhealthy ones."
  },
  {
    question: "During failover, Route 53 checks that the primary is unhealthy. What does it return?",
    choices: ["The primary IP address", "An error to the user", "Every IP address it knows", "The secondary IP address"],
    answer: 3,
    explanation: "\"Route 53 changes the DNS answer during failover\": if the primary is healthy return its IP; if not, return the secondary IP address."
  },
  {
    question: "How does Route 53 help an application that runs in more than one AWS Region remain accessible?",
    choices: [
      "It copies all application data between Regions every hour",
      "It caches the whole application at edge locations near users",
      "It health-checks the primary and fails DNS answers over to a secondary",
      "It moves the VPC and its subnets to a healthy Region automatically"
    ],
    answer: 2,
    explanation: "Route 53 directs users to the primary deployment while monitoring its health; if it becomes unavailable, failover routing sends queries to a secondary resource."
  },
  {
    question: "What is Amazon CloudFront?",
    choices: [
      "A content delivery network (CDN) service",
      "A Domain Name System (DNS) web service",
      "A logically isolated virtual network",
      "A managed service for cryptographic keys"
    ],
    answer: 0,
    explanation: "Amazon CloudFront is a CDN service that delivers data, applications, and content with low latency and high transfer speeds."
  },
  {
    question: "What does CloudFront use to place content closer to users?",
    choices: [
      "A single origin server per Region",
      "A worldwide network of edge locations",
      "NAT gateways in public subnets",
      "Route 53 health checks"
    ],
    answer: 1,
    explanation: "CloudFront uses a worldwide network of edge locations to reduce the distance requests and responses travel."
  },
  {
    question: "What kinds of content can CloudFront deliver?",
    choices: [
      "Both static content and dynamic content",
      "Only static images and files",
      "Only dynamic application responses",
      "Only video streams"
    ],
    answer: 0,
    explanation: "CloudFront can deliver static content (images, files) and dynamic content (application-generated responses)."
  },
  {
    question: "What is a content delivery network (CDN)?",
    choices: [
      "A single data center that stores all of a company's files",
      "A private network connecting subnets inside a VPC",
      "A service that registers domain names",
      "A geographically distributed system that delivers content closer to users"
    ],
    answer: 3,
    explanation: "A CDN is a geographically distributed system that helps deliver content closer to users."
  },
  {
    question: "What is latency?",
    choices: [
      "The amount of data stored at an edge location",
      "The number of hops between two subnets",
      "The delay experienced when transmitting data across a network",
      "The cost of transferring data out of AWS"
    ],
    answer: 2,
    explanation: "Latency is the delay experienced when transmitting data across a network; longer distances can increase it."
  },
  {
    question: "How does a CDN reduce latency?",
    choices: [
      "By compressing all data into smaller packets",
      "By storing copies of content at locations closer to users",
      "By routing every request directly to the origin",
      "By encrypting data with TLS"
    ],
    answer: 1,
    explanation: "A CDN stores copies of content closer to users, so nearby cached content can be returned without going to the original server."
  },
  {
    question: "The slide \"Network distance affects latency\" shows a request passing through many routers. What does each step between routers represent?",
    choices: ["A hop", "An edge location", "An origin", "A subnet"],
    answer: 0,
    explanation: "The slide shows the request travelling hop by hop through routers to the origin server; more distance means more latency."
  },
  {
    question: "What are CloudFront edge locations?",
    choices: [
      "The original source location where the master content is stored",
      "Data centers close to users that cache frequently requested content",
      "Private subnets in a VPC that host the application's databases",
      "DNS servers that return authoritative answers for domain names"
    ],
    answer: 1,
    explanation: "Edge locations are positioned closer to users and can cache frequently requested content (a network of data centers that serve popular content quickly)."
  },
  {
    question: "What is a Regional edge cache?",
    choices: [
      "The origin server where the original version of content is stored",
      "A DNS resolver located in each Region that answers user queries",
      "A CloudFront cache for content not popular enough to stay at an edge",
      "A NAT gateway shared by all of the private subnets in a Region"
    ],
    answer: 2,
    explanation: "A Regional edge cache caches content not popular enough to stay at an edge location; it sits between the origin server and the edge locations."
  },
  {
    question: "Where is the Regional edge cache located?",
    choices: [
      "Between the user and the edge location",
      "Inside the user's VPC private subnet",
      "Inside the Route 53 hosted zone",
      "Between the origin server and the global edge locations"
    ],
    answer: 3,
    explanation: "The Regional edge cache is located between the origin server and the global edge location."
  },
  {
    question: "What is a CloudFront origin?",
    choices: [
      "The location where the original version of content is stored",
      "The edge location nearest to the user",
      "The DNS record that points to CloudFront",
      "The cache that holds less popular content"
    ],
    answer: 0,
    explanation: "An origin is the location where the original version of content is stored; CloudFront retrieves from it when content isn't cached."
  },
  {
    question: "When is the CloudFront origin contacted?",
    choices: [
      "On every single request, even when the edge has a cached copy",
      "Only when Route 53 detects that the primary resource is unhealthy",
      "Only when the edge does not already have the requested object",
      "Only when the requested content is dynamic rather than static"
    ],
    answer: 2,
    explanation: "The origin is contacted only when the edge does not already have the object (a cache miss)."
  },
  {
    question: "A user requests /logo.png and it is already stored at the edge. What happens?",
    choices: [
      "Cache miss: the file is fetched from the origin and then saved",
      "Cache hit: the cached file is returned and the origin is not contacted",
      "The request is sent to Route 53 so it can fail over to a secondary",
      "The request is denied by the subnet's network ACL as unknown traffic"
    ],
    answer: 1,
    explanation: "Cache HIT: return the cached file; the origin is not contacted."
  },
  {
    question: "A user requests a file that is NOT stored at the edge. What does CloudFront do?",
    choices: [
      "Returns an error and asks the user to retry",
      "Redirects the user to the origin's IP address",
      "Waits until the file is popular enough to cache",
      "Fetches it from the origin, returns it, and saves a copy"
    ],
    answer: 3,
    explanation: "Cache MISS: CloudFront retrieves the content from the origin, delivers it to the user, and can cache it for later requests."
  },
  {
    question: "Can AWS resources serve as origins for a CloudFront distribution?",
    choices: [
      "No, origins must be outside AWS",
      "Only Route 53 hosted zones can be origins",
      "Yes, AWS application and storage resources can be origins",
      "Only Elastic IP addresses can be origins"
    ],
    answer: 2,
    explanation: "AWS resources can serve as origins, letting CloudFront deliver their content through its distributed network."
  },
  {
    question: "Which list matches the five benefits of Amazon CloudFront in the handout?",
    choices: [
      "Fast, Global, Secure, Scalable, Cost-effective",
      "Fast, Private, Stateful, Elastic, Free",
      "Global, Isolated, Encrypted, Durable, Managed",
      "Secure, Stateless, Regional, Static, Cheap"
    ],
    answer: 0,
    explanation: "CloudFront benefits: Fast, Global, Secure, Scalable, and Cost-effective."
  },
  {
    question: "Which CloudFront benefit refers to its pay-as-you-go pricing instead of building your own delivery infrastructure?",
    choices: ["Scalable", "Cost-effective", "Global", "Fast"],
    answer: 1,
    explanation: "Cost-effective: uses a pay-as-you-go model rather than requiring customers to build and maintain their own CDN infrastructure."
  },
  {
    question: "Which CloudFront benefit refers to accommodating changing levels of content requests?",
    choices: ["Secure", "Fast", "Cost-effective", "Scalable"],
    answer: 3,
    explanation: "Scalable: uses AWS infrastructure to accommodate changing levels of content requests."
  },
  {
    question: "Which CloudFront benefit refers to integrating with AWS security services?",
    choices: ["Secure", "Global", "Scalable", "Fast"],
    answer: 0,
    explanation: "Secure: provides capabilities for securely delivering content and integrates with AWS security services."
  },
  {
    question: "Besides reducing latency, what else does caching content closer to users reduce?",
    choices: [
      "The number of subnets needed in the VPC",
      "The amount of traffic that must repeatedly reach the origin",
      "The number of IP addresses AWS reserves",
      "The number of Route 53 routing policies"
    ],
    answer: 1,
    explanation: "Caching reduces latency and reduces the amount of traffic that must repeatedly reach the origin."
  },
  {
    question: "In the module summary, what is the order of services on the path of a user request?",
    choices: [
      "User → VPC → CloudFront → Route 53",
      "User → CloudFront → VPC → Route 53",
      "Route 53 → User → VPC → CloudFront",
      "User → Route 53 → CloudFront → VPC"
    ],
    answer: 3,
    explanation: "User requests a name → Route 53 directs the query → CloudFront serves or fetches content → VPC resources process the request."
  },
  {
    question: "Complete the module summary: \"Addressing identifies. Routing chooses a path. Security filters. Caching ___.\"",
    choices: ["Encrypts data", "Resolves names", "Accelerates delivery", "Reserves addresses"],
    answer: 2,
    explanation: "Caching accelerates delivery; that is CloudFront's role in the four-service path."
  },
  {
    question: "In the \"Design a VPC\" laboratory exercise, which tool is used to draw the architecture diagram?",
    choices: ["AWS Config", "Draw.io (app.diagrams.net)", "Microsoft Excel", "Amazon CloudFront console"],
    answer: 1,
    explanation: "The lab uses https://app.diagrams.net/ (Draw.io), with the AWS 2026 shape library, then exports to PNG for MS Word."
  },
  {
    question: "In the lab scenario, what must be the first address of the network?",
    choices: ["192.168.0.0", "172.16.0.0", "10.0.0.0", "0.0.0.0"],
    answer: 2,
    explanation: "The lab requirement: the first address of your network must be 10.0.0.0, with 256 total IPv4 addresses per subnet."
  },
  {
    question: "Which lab requirement is met by placing servers in subnets across multiple Availability Zones?",
    choices: [
      "Each subnet must have 256 addresses",
      "The first address must be 10.0.0.0",
      "The database must reach the internet for patches",
      "The architecture must be highly available"
    ],
    answer: 3,
    explanation: "High availability is achieved by spreading public and private subnets across multiple Availability Zones."
  },
  {
    question: "In the lab scenario, why are the web server and database server placed in separate subnets?",
    choices: [
      "Customers must reach the web server while the database's customer data stays private",
      "AWS does not allow two different servers to be launched inside one subnet",
      "Each subnet can hold only one Elastic IP address for a single server",
      "Route 53 requires that every server be placed in a subnet of its own"
    ],
    answer: 0,
    explanation: "The scenario requires the web server to be accessible to customers (public subnet) while the backend database with customer data is kept private (private subnet)."
  },
  {
    question: "In the lab's Draw.io shape categories, under which category are the Internet Gateway, NAT Gateway, and Elastic Network Interface found?",
    choices: [
      "AWS / Groups",
      "AWS / Compute",
      "AWS / Network & Content Delivery",
      "AWS / Security"
    ],
    answer: 2,
    explanation: "AWS / Groups holds Cloud, Region, VPC, AZs, subnets, and security groups; AWS / Compute holds server icons; AWS / Network & Content Delivery holds ENI, IGW, and NAT Gateway."
  }
]);
