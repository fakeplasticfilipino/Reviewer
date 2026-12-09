// Prelims · Network Technology 2 · 03 Handout 1 – AWS Global Infrastructure Overview
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-03", [
  // ── AWS Global Infrastructure ──
  {
    question: "What does the AWS Global Infrastructure provide?",
    choices: [
      "The physical and network foundation for delivering cloud services around the world",
      "A billing system for AWS accounts",
      "A framework for preparing the workforce for cloud adoption",
      "A list of support plans"
    ],
    answer: 0,
    explanation: "The AWS Global Infrastructure is the physical and network foundation for delivering cloud services worldwide."
  },
  {
    question: "The AWS Global Infrastructure is designed to support workloads with which qualities?",
    choices: [
      "Cheap, temporary, and unmonitored",
      "Single-location and fixed-capacity",
      "Secure, reliable, scalable, and high-performing",
      "Offline, manual, and local-only"
    ],
    answer: 2,
    explanation: "It supports secure, reliable, scalable, and high-performing workloads while giving customers control over where they deploy."
  },
  {
    question: "Which set lists the main AWS Global Infrastructure components introduced in Module 3?",
    choices: [
      "IaaS, PaaS, SaaS, and On-Premises",
      "Regions, Availability Zones, data centers, and Points of Presence",
      "Root, OUs, accounts, and SCPs",
      "Compute, storage, and data transfer"
    ],
    answer: 1,
    explanation: "The main components are AWS Regions, Availability Zones, data centers, and Points of Presence."
  },
  {
    question: "Because AWS continually expands its footprint, how should current infrastructure information be verified?",
    choices: [
      "By memorizing last year's numbers",
      "By asking a hardware vendor",
      "By checking the AWS Pricing Calculator",
      "By using the AWS Global Infrastructure resources"
    ],
    answer: 3,
    explanation: "AWS keeps expanding, so current information should be verified using the AWS Global Infrastructure resources."
  },
  // ── Regions ──
  {
    question: "What is an AWS Region?",
    choices: [
      "A separate geographic area in which AWS operates cloud infrastructure",
      "A single physical data center building",
      "A caching site used by CloudFront",
      "A group of AWS accounts"
    ],
    answer: 0,
    explanation: "An AWS Region is a separate geographic area where AWS operates cloud infrastructure."
  },
  {
    question: "Why are AWS Regions isolated from one another?",
    choices: [
      "To make data transfer free",
      "To reduce the number of services",
      "To support fault tolerance and stability",
      "To force customers to use one Region only"
    ],
    answer: 2,
    explanation: "Regions are isolated from one another to support fault tolerance and stability."
  },
  {
    question: "Are resources and data in one Region automatically replicated to another Region?",
    choices: [
      "Yes, always",
      "No; cross-Region replication is configured based on business or technical requirements",
      "Yes, but only for databases",
      "Only on the Enterprise Support plan"
    ],
    answer: 1,
    explanation: "Data is not automatically copied across Regions; the customer configures cross-Region replication when needed."
  },
  {
    question: "Why is cross-Region replication described as a customer decision?",
    choices: [
      "Because AWS forbids replication",
      "Because Regions share all data automatically",
      "Because replication is only possible inside an AZ",
      "Because data is not automatically copied across Regions; replication is set up deliberately based on requirements"
    ],
    answer: 3,
    explanation: "Replication is deliberate: resources are not automatically copied, so customers configure it per business or technical need."
  },
  {
    question: "What does communication between AWS Regions use?",
    choices: [
      "The AWS global network backbone",
      "The public telephone network",
      "Regional edge caches only",
      "Physical tape shipments"
    ],
    answer: 0,
    explanation: "Inter-Region communication uses the AWS global network backbone."
  },
  {
    question: "What does an AWS Region contain?",
    choices: [
      "Exactly one data center",
      "Only edge locations",
      "Multiple Availability Zones that provide redundant, interconnected infrastructure",
      "A single organizational unit"
    ],
    answer: 2,
    explanation: "A Region contains multiple Availability Zones that provide redundant and interconnected infrastructure."
  },
  // ── Selecting a Region ──
  {
    question: "How many factors commonly influence Region selection, according to the handout?",
    choices: ["Two (2)", "Four (4)", "Three (3)", "Six (6)"],
    answer: 1,
    explanation: "Four factors: data governance and legal requirements, proximity to users, service availability, and cost."
  },
  {
    question: "Which of the following is NOT one of the factors for selecting an AWS Region?",
    choices: [
      "Data governance and legal requirements",
      "Proximity to users",
      "Service availability",
      "Number of IAM users in the account"
    ],
    answer: 3,
    explanation: "The four factors are data governance and legal requirements, proximity to users, service availability, and cost."
  },
  {
    question: "A government agency must keep citizen data within its own country by law. Which Region selection factor is this?",
    choices: ["Data governance and legal requirements", "Proximity to users", "Service availability", "Cost"],
    answer: 0,
    explanation: "Choosing a location that meets regulatory, compliance, or data residency requirements is data governance and legal requirements."
  },
  {
    question: "Choosing a Region closer to users and connected systems mainly helps reduce what?",
    choices: ["Taxes", "Number of AZs", "Network latency", "Storage size"],
    answer: 2,
    explanation: "Proximity to users helps reduce network latency."
  },
  {
    question: "A company wants a new service it needs but finds that it is not offered in the nearest Region. Which Region selection factor applies?",
    choices: ["Cost", "Service availability", "Proximity to users", "Data governance"],
    answer: 1,
    explanation: "Service availability: confirm that the required services and features exist in the selected Region."
  },
  {
    question: "Why can the choice of Region affect the total cost of a workload?",
    choices: [
      "Because inbound data transfer costs more in some Regions",
      "Because Regions charge an entry fee",
      "Because Free Tier only works in one Region",
      "Because service prices can vary by Region"
    ],
    answer: 3,
    explanation: "Service prices can vary by Region, so location affects total cost."
  },
  {
    question: "Which Region selection factor could rule out an otherwise nearby Region, even if it has low latency?",
    choices: [
      "Data governance and legal requirements (or missing services)",
      "Proximity to users",
      "The number of edge locations worldwide",
      "The customer's support plan"
    ],
    answer: 0,
    explanation: "A nearby Region can be ruled out if it fails legal/residency requirements or lacks required services."
  },
  // ── Availability Zones ──
  {
    question: "What is an Availability Zone (AZ)?",
    choices: [
      "A separate geographic area containing many Regions",
      "A cache that stores content close to users",
      "An isolated location within an AWS Region",
      "A billing period for AWS Budgets"
    ],
    answer: 2,
    explanation: "An Availability Zone is an isolated location within an AWS Region designed for fault isolation."
  },
  {
    question: "Availability Zones are primarily designed for what?",
    choices: ["Lower prices", "Fault isolation", "Content caching", "Account management"],
    answer: 1,
    explanation: "Availability Zones are designed for fault isolation within a Region."
  },
  {
    question: "How are Availability Zones in the same Region connected to each other?",
    choices: [
      "Through the public internet only",
      "Through satellite links",
      "They are not connected",
      "Through high-bandwidth, low-latency private networking"
    ],
    answer: 3,
    explanation: "AZs in the same Region are connected through high-bandwidth, low-latency private networking."
  },
  {
    question: "What does each Availability Zone consist of?",
    choices: [
      "One or more discrete data centers with independent power, networking, and connectivity",
      "Exactly one shared data center",
      "Several Regions",
      "Edge locations and Regional edge caches"
    ],
    answer: 0,
    explanation: "Each AZ is one or more discrete data centers with independent power, networking, and connectivity."
  },
  {
    question: "What does AWS recommend when a workload requires high availability and resiliency?",
    choices: [
      "Placing all resources in one data center",
      "Using only edge locations",
      "Distributing resources across multiple Availability Zones",
      "Turning off cross-Region networking"
    ],
    answer: 2,
    explanation: "AWS recommends distributing resources across multiple AZs to reduce the impact of a single-location failure."
  },
  {
    question: "A web application must keep running even if one location in a Region fails. What design does the handout recommend?",
    choices: ["Single-AZ deployment", "Multi-AZ deployment", "Using a larger instance", "Using only a CDN"],
    answer: 1,
    explanation: "Deploying across multiple AZs reduces the impact of a single-location failure and improves availability."
  },
  {
    question: "Which statement about Availability Zones is FALSE?",
    choices: [
      "An AZ is an isolated location within a Region",
      "AZs have independent power, networking, and connectivity",
      "AZs in a Region are connected by private networking",
      "An AZ is a separate geographic area that contains multiple Regions"
    ],
    answer: 3,
    explanation: "A Region contains AZs, not the other way around."
  },
  // ── Hierarchy / data centers ──
  {
    question: "Which correctly describes the AWS infrastructure hierarchy from largest to smallest?",
    choices: [
      "Region → Availability Zone → data center",
      "Data center → Availability Zone → Region",
      "Availability Zone → Region → data center",
      "Edge location → Region → Availability Zone"
    ],
    answer: 0,
    explanation: "Regions contain AZs, which are made of one or more data centers."
  },
  {
    question: "Which infrastructure level is a physical facility where data is stored and processed, with redundant power, networking, and connectivity?",
    choices: ["Region", "Availability Zone", "Data center", "Organizational unit"],
    answer: 2,
    explanation: "A data center is the physical facility where computing, storage, and network processing occur."
  },
  {
    question: "Which infrastructure level is described as a separate geographic area whose cross-Region replication is customer-controlled?",
    choices: ["Availability Zone", "Region", "Data center", "Edge location"],
    answer: 1,
    explanation: "A Region is a separate geographic area containing multiple AZs; cross-Region replication is customer-controlled."
  },
  {
    question: "What are AWS data centers?",
    choices: [
      "Caches that store content close to end users",
      "Organizational units in AWS Organizations",
      "Billing reports for each Region",
      "The physical facilities in which computing, storage, and network processing occur"
    ],
    answer: 3,
    explanation: "Data centers are the physical facilities where compute, storage, and network processing actually happen."
  },
  {
    question: "Can customers select a specific data center when deploying resources?",
    choices: [
      "No; the Availability Zone is generally the most granular location customers choose",
      "Yes, by its street address",
      "Yes, but only on Enterprise Support",
      "Only for Amazon S3"
    ],
    answer: 0,
    explanation: "Customers choose a Region and AZ, not a data center; the AZ is the most granular location customers pick."
  },
  {
    question: "What is generally the MOST granular infrastructure location a customer chooses when deploying resources?",
    choices: ["Region", "Data center", "Availability Zone", "Edge location"],
    answer: 2,
    explanation: "Customers choose an AZ, not a data center."
  },
  {
    question: "Which is NOT one of the ways AWS designs and operates data centers to reduce risk, according to the handout?",
    choices: [
      "Redundant power, networking, and connectivity",
      "Letting customers walk in to replace failed disks",
      "Selecting facilities to reduce environmental and operational risk",
      "Automated processes that redirect traffic when failures occur"
    ],
    answer: 1,
    explanation: "Data centers have redundant power and networking, are sited to reduce risk, and use automated traffic redirection. Customers do not service hardware."
  },
  {
    question: "How does an Availability Zone differ from a data center?",
    choices: [
      "An AZ is smaller than a data center",
      "An AZ is a separate geographic area containing Regions",
      "They are exactly the same thing",
      "An AZ is an isolated location made up of one or more discrete data centers"
    ],
    answer: 3,
    explanation: "A data center is one physical facility; an AZ is made of one or more discrete data centers."
  },
  {
    question: "According to the slides, which items are under CUSTOMER CONTROL in AWS infrastructure?",
    choices: [
      "Region, Availability Zone, and resource placement",
      "Data center address, power supply, and cooling",
      "Facility selection and operational safeguards",
      "Physical security guards"
    ],
    answer: 0,
    explanation: "Customers control the Region, Availability Zone, and resource placement, not the data center."
  },
  // ── Points of Presence ──
  {
    question: "What is the PRIMARY purpose of AWS Points of Presence?",
    choices: [
      "Fault isolation inside a Region",
      "Consolidated billing",
      "Reducing latency by bringing content and network services closer to users",
      "Storing archived backups"
    ],
    answer: 2,
    explanation: "Points of Presence mainly reduce latency by bringing content and services closer to end users."
  },
  {
    question: "AWS Points of Presence include which two components?",
    choices: [
      "Regions and Availability Zones",
      "Edge locations and Regional edge caches",
      "Data centers and organizational units",
      "VPCs and subnets"
    ],
    answer: 1,
    explanation: "Points of Presence include edge locations and Regional edge caches."
  },
  {
    question: "Which AWS services use edge locations to serve requests closer to end users?",
    choices: [
      "Amazon EC2 and Amazon EBS",
      "AWS IAM and AWS Organizations",
      "Amazon RDS and Amazon Aurora",
      "Amazon CloudFront and Amazon Route 53"
    ],
    answer: 3,
    explanation: "Edge locations are used by Amazon CloudFront and Amazon Route 53."
  },
  {
    question: "What is Amazon CloudFront?",
    choices: [
      "A content delivery network (CDN) that uses edge locations to deliver content with low latency and high transfer speeds",
      "A relational database service",
      "A tool for managing encryption keys",
      "A command-line tool"
    ],
    answer: 0,
    explanation: "Amazon CloudFront is a CDN that uses edge locations for low-latency, high-speed content delivery."
  },
  {
    question: "What is the role of Regional edge caches?",
    choices: [
      "They replace Availability Zones",
      "They store billing data",
      "They provide an additional caching layer for content not accessed often enough to remain at an edge location",
      "They host EC2 instances"
    ],
    answer: 2,
    explanation: "Regional edge caches add another caching layer for less frequently accessed content."
  },
  {
    question: "Why is an edge location NOT a substitute for a multi-AZ design?",
    choices: [
      "Because edge locations are more expensive",
      "Because edge locations mainly reduce latency, while multi-AZ designs provide fault isolation and resilience",
      "Because edge locations cannot cache content",
      "Because edge locations are inside data centers"
    ],
    answer: 1,
    explanation: "The primary goal of Points of Presence is lower latency, not fault isolation inside a Region."
  },
  {
    question: "In the CloudFront request flow, what is the correct order a request may travel on a cache miss?",
    choices: [
      "Origin → Regional edge cache → edge location → end user",
      "End user → origin → edge location → Regional edge cache",
      "Edge location → end user → origin → Regional edge cache",
      "End user → edge location → Regional edge cache → origin"
    ],
    answer: 3,
    explanation: "The user requests content, the edge location checks its cache, then the Regional edge cache, then the origin returns the source content."
  },
  {
    question: "In the CloudFront request flow, what happens on a cache HIT?",
    choices: [
      "The path is shortened because content is served from the cache",
      "The request always goes to the origin",
      "The request is rejected",
      "The content is deleted"
    ],
    answer: 0,
    explanation: "A cache hit shortens the path; a miss continues toward the origin."
  },
  {
    question: "In the CloudFront request flow, what returns the source content when no cache has it?",
    choices: ["The edge location", "The end user", "The origin", "The Availability Zone"],
    answer: 2,
    explanation: "The origin returns the source content when the request misses the caches."
  },
  {
    question: "A video site wants viewers worldwide to load content faster. Which infrastructure component mainly helps?",
    choices: ["Organizational units", "Points of Presence (edge locations)", "Reserved Instances", "Subnets"],
    answer: 1,
    explanation: "Edge locations bring content closer to users to reduce latency."
  },
  // ── Service categories overview ──
  {
    question: "AWS services are delivered on top of what?",
    choices: ["The AWS Pricing Calculator", "The AWS CAF", "AWS Organizations", "The AWS Global Infrastructure"],
    answer: 3,
    explanation: "AWS services are delivered on top of the AWS Global Infrastructure and combined as building blocks."
  },
  {
    question: "How many service categories does Module 3 emphasize as used throughout AWS Academy Cloud Foundations?",
    choices: ["Seven (7)", "Four (4)", "Six (6)", "Twenty-three (23)"],
    answer: 0,
    explanation: "Seven: Storage; Compute; Database; Networking and Content Delivery; Security, Identity, and Compliance; Cost Management; Management and Governance."
  },
  {
    question: "Which of the following is NOT one of the seven service categories emphasized in Module 3?",
    choices: ["Storage", "Cost Management", "Robotics", "Management and Governance"],
    answer: 2,
    explanation: "Robotics is an AWS category on the slide, but not one of the seven emphasized categories."
  },
  {
    question: "In the foundational service model, which items are at the INFRASTRUCTURE layer?",
    choices: [
      "Compute, networking, and storage",
      "Regions, Availability Zones, and edge locations",
      "Database, analytics, and applications",
      "IAM, KMS, and Shield"
    ],
    answer: 1,
    explanation: "Regions, Availability Zones, and edge locations form the infrastructure layer."
  },
  {
    question: "In the foundational service model, which services are FOUNDATIONAL and use the infrastructure directly?",
    choices: [
      "Analytics, machine learning, and robotics",
      "Database and application services",
      "Cost management and support",
      "Compute, networking, and storage"
    ],
    answer: 3,
    explanation: "Foundational services such as compute, networking, and storage use the infrastructure; higher-level categories build on them."
  },
  {
    question: "According to the slides, what does infrastructure determine versus what services provide?",
    choices: [
      "Infrastructure determines where and how services operate; services provide the capabilities used to build workloads",
      "Infrastructure provides billing; services provide hardware",
      "Infrastructure provides support plans; services provide Regions",
      "They do exactly the same thing"
    ],
    answer: 0,
    explanation: "Infrastructure determines where and how services operate; services provide the capabilities to build workloads."
  },
  {
    question: "Which service category's primary purpose is to store and protect data using object, block, file, and archival options?",
    choices: ["Database", "Compute", "Storage", "Networking and Content Delivery"],
    answer: 2,
    explanation: "Storage stores and protects data using object, block, file, and archival storage."
  },
  {
    question: "Which service category's primary purpose is to run virtual machines, containers, applications, and serverless code?",
    choices: ["Storage", "Compute", "Management and Governance", "Database"],
    answer: 1,
    explanation: "Compute runs VMs, containers, applications, and serverless code."
  },
  {
    question: "Which service category operates relational, key-value, document, and data warehouse workloads?",
    choices: ["Storage", "Compute", "Cost Management", "Database"],
    answer: 3,
    explanation: "The Database category supports relational, key-value, document, and data warehouse workloads."
  },
  {
    question: "Which service category connects resources and networks, balances traffic, routes requests, and delivers content?",
    choices: ["Networking and Content Delivery", "Compute", "Security, Identity, and Compliance", "Storage"],
    answer: 0,
    explanation: "Networking and Content Delivery connects, balances, routes, and delivers."
  },
  {
    question: "Which service category controls access, manages encryption, obtains compliance information, and protects applications?",
    choices: ["Management and Governance", "Cost Management", "Security, Identity, and Compliance", "Networking and Content Delivery"],
    answer: 2,
    explanation: "Security, Identity, and Compliance covers access control, encryption, compliance, and application protection."
  },
  {
    question: "Which service category analyzes spending, tracks usage, and defines budget thresholds?",
    choices: ["Management and Governance", "Cost Management", "Database", "Storage"],
    answer: 1,
    explanation: "Cost Management analyzes spending, tracks usage, and defines budget thresholds."
  },
  {
    question: "Which service category is used to access, monitor, configure, audit, and optimize AWS resources and workloads?",
    choices: ["Compute", "Cost Management", "Security, Identity, and Compliance", "Management and Governance"],
    answer: 3,
    explanation: "Management and Governance helps access, monitor, configure, audit, and optimize AWS environments."
  },
  // ── Storage ──
  {
    question: "Which AWS storage service provides object storage for applications, backups, archives, analytics, and other workloads?",
    choices: ["Amazon S3", "Amazon EBS", "Amazon EFS", "Amazon RDS"],
    answer: 0,
    explanation: "Amazon S3 is scalable object storage for applications, backups, archives, analytics, and more."
  },
  {
    question: "Which AWS storage service provides high-performance block storage designed primarily for use with Amazon EC2 instances?",
    choices: ["Amazon S3", "Amazon S3 Glacier", "Amazon EBS", "Amazon EFS"],
    answer: 2,
    explanation: "Amazon EBS is high-performance block storage used primarily with EC2."
  },
  {
    question: "Which AWS storage service provides managed, elastic file storage that scales automatically as files are added or removed?",
    choices: ["Amazon EBS", "Amazon EFS", "Amazon S3", "Amazon Redshift"],
    answer: 1,
    explanation: "Amazon EFS is managed, elastic file storage that scales automatically."
  },
  {
    question: "Which AWS storage option provides low-cost archival storage for long-term retention and backup data?",
    choices: ["Amazon EBS", "Amazon EFS", "Amazon DynamoDB", "Amazon S3 Glacier storage classes"],
    answer: 3,
    explanation: "Amazon S3 Glacier storage classes provide low-cost archival storage."
  },
  {
    question: "A company must keep old financial records for many years at the lowest cost and rarely accesses them. Which storage option fits best?",
    choices: ["Amazon S3 Glacier storage classes", "Amazon EBS", "Amazon EFS", "Amazon Aurora"],
    answer: 0,
    explanation: "S3 Glacier storage classes are low-cost archival storage for long-term retention."
  },
  {
    question: "An EC2 instance needs a high-performance disk volume attached to it. Which storage service fits best?",
    choices: ["Amazon S3", "Amazon S3 Glacier", "Amazon EBS", "Amazon CloudFront"],
    answer: 2,
    explanation: "Amazon EBS is block storage designed primarily for EC2 instances."
  },
  {
    question: "Several servers need a shared file system that grows and shrinks automatically as files are added or removed. Which storage service fits best?",
    choices: ["Amazon EBS", "Amazon EFS", "Amazon S3 Glacier", "AWS KMS"],
    answer: 1,
    explanation: "Amazon EFS is managed, elastic file storage that scales automatically as files change."
  },
  {
    question: "What determines which AWS storage service is chosen, according to the handout?",
    choices: [
      "The color of the AWS console",
      "The customer's support plan",
      "The number of OUs",
      "Access pattern, performance, sharing, and retention requirements"
    ],
    answer: 3,
    explanation: "Storage services differ by access pattern, performance, sharing, and retention needs."
  },
  {
    question: "Match the storage type: Amazon S3 is ________ storage, Amazon EBS is ________ storage, and Amazon EFS is ________ storage.",
    choices: ["object; block; file", "block; file; object", "file; object; block", "archival; object; block"],
    answer: 0,
    explanation: "S3 = object storage, EBS = block storage, EFS = file storage, S3 Glacier = archival storage."
  },
  // ── Compute ──
  {
    question: "Which compute service provides resizable compute capacity as virtual machines in the cloud?",
    choices: ["AWS Lambda", "Amazon ECR", "Amazon EC2", "AWS Fargate"],
    answer: 2,
    explanation: "Amazon EC2 provides resizable compute capacity as virtual machines."
  },
  {
    question: "Which compute service automatically adds or removes EC2 instances based on defined conditions?",
    choices: ["Amazon ECS", "Amazon EC2 Auto Scaling", "AWS Elastic Beanstalk", "Amazon ECR"],
    answer: 1,
    explanation: "Amazon EC2 Auto Scaling adds or removes EC2 instances based on defined conditions."
  },
  {
    question: "Which compute service orchestrates and runs containerized applications?",
    choices: ["Amazon ECR", "AWS Lambda", "Amazon EC2 Auto Scaling", "Amazon ECS"],
    answer: 3,
    explanation: "Amazon ECS orchestrates and runs containerized applications."
  },
  {
    question: "Which compute service stores, manages, and deploys container images?",
    choices: ["Amazon ECR", "Amazon ECS", "Amazon EKS", "AWS Fargate"],
    answer: 0,
    explanation: "Amazon ECR stores, manages, and deploys container images."
  },
  {
    question: "Which compute service deploys and scales web applications while AWS manages much of the underlying environment?",
    choices: ["Amazon EC2", "Amazon ECR", "AWS Elastic Beanstalk", "AWS Fargate"],
    answer: 2,
    explanation: "AWS Elastic Beanstalk deploys and scales web applications with AWS managing much of the environment."
  },
  {
    question: "Which compute service runs code without provisioning or managing servers?",
    choices: ["Amazon EC2", "AWS Lambda", "Amazon ECS", "Amazon EBS"],
    answer: 1,
    explanation: "AWS Lambda runs code without provisioning or managing servers (serverless)."
  },
  {
    question: "Which compute service runs and manages Kubernetes-based containerized applications on AWS?",
    choices: ["Amazon ECS", "Amazon ECR", "AWS Fargate", "Amazon EKS"],
    answer: 3,
    explanation: "Amazon EKS runs and manages Kubernetes-based containerized applications."
  },
  {
    question: "Which compute service runs containers without requiring customers to manage servers or clusters?",
    choices: ["AWS Fargate", "Amazon EC2", "Amazon ECR", "Amazon EKS"],
    answer: 0,
    explanation: "AWS Fargate runs containers without managing servers or clusters."
  },
  {
    question: "A team's application is already packaged for Kubernetes and they want AWS to run and manage it. Which service fits?",
    choices: ["Amazon ECR", "AWS Lambda", "Amazon EKS", "Amazon EC2 Auto Scaling"],
    answer: 2,
    explanation: "Amazon EKS is for Kubernetes-based containerized applications."
  },
  {
    question: "A developer needs a place to store and manage container images before deploying them. Which service fits?",
    choices: ["Amazon ECS", "Amazon ECR", "Amazon S3 Glacier", "AWS Fargate"],
    answer: 1,
    explanation: "Amazon ECR (Elastic Container Registry) stores, manages, and deploys container images."
  },
  {
    question: "An online store wants more EC2 instances added automatically when traffic rises and removed when it drops. Which service fits?",
    choices: ["AWS Lambda", "Amazon ECR", "AWS Elastic Beanstalk", "Amazon EC2 Auto Scaling"],
    answer: 3,
    explanation: "EC2 Auto Scaling adds or removes instances based on defined conditions."
  },
  {
    question: "According to the slides, container services span which three areas?",
    choices: [
      "Images, orchestration, and runtime",
      "Billing, budgets, and reports",
      "Regions, AZs, and edge locations",
      "Identity, encryption, and DDoS protection"
    ],
    answer: 0,
    explanation: "Containers span images (ECR), orchestration (ECS/EKS), and runtime (Fargate)."
  },
  {
    question: "Which group lists ONLY container-related compute services from Module 3?",
    choices: [
      "Amazon EC2, AWS Lambda, AWS Elastic Beanstalk",
      "Amazon S3, Amazon EBS, Amazon EFS",
      "Amazon ECR, Amazon ECS, Amazon EKS, AWS Fargate",
      "Amazon RDS, Amazon Aurora, Amazon Redshift"
    ],
    answer: 2,
    explanation: "ECR, ECS, EKS, and Fargate are the container services covered."
  },
  // ── Database ──
  {
    question: "Which database service simplifies the setup, operation, and scaling of relational databases while automating common administration tasks?",
    choices: ["Amazon DynamoDB", "Amazon RDS", "Amazon Redshift", "Amazon S3"],
    answer: 1,
    explanation: "Amazon RDS simplifies setup, operation, and scaling of relational databases."
  },
  {
    question: "Which database service is a MySQL- and PostgreSQL-compatible relational database built for cloud workloads?",
    choices: ["Amazon DynamoDB", "Amazon Redshift", "Amazon EFS", "Amazon Aurora"],
    answer: 3,
    explanation: "Amazon Aurora is a MySQL- and PostgreSQL-compatible relational database built for the cloud."
  },
  {
    question: "Which database service is a managed key-value and document database designed for consistent low-latency performance at scale?",
    choices: ["Amazon DynamoDB", "Amazon RDS", "Amazon Aurora", "Amazon Redshift"],
    answer: 0,
    explanation: "Amazon DynamoDB is a managed key-value and document database with low latency at scale."
  },
  {
    question: "Which database service is a cloud data warehouse for large-scale analytics and complex queries?",
    choices: ["Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon Aurora"],
    answer: 2,
    explanation: "Amazon Redshift is a cloud data warehouse for large-scale analytics and complex queries."
  },
  {
    question: "A company needs a relational database compatible with its existing PostgreSQL application, built for cloud workloads. Which service fits best?",
    choices: ["Amazon DynamoDB", "Amazon Aurora", "Amazon Redshift", "Amazon S3"],
    answer: 1,
    explanation: "Aurora is MySQL- and PostgreSQL-compatible."
  },
  {
    question: "A business analyst must run complex queries on years of sales data for large-scale analytics. Which service fits best?",
    choices: ["Amazon DynamoDB", "Amazon EBS", "Amazon RDS", "Amazon Redshift"],
    answer: 3,
    explanation: "Redshift is the data warehouse for large-scale analytics and complex queries."
  },
  {
    question: "A mobile game needs a key-value database that delivers consistent low-latency performance for millions of players. Which service fits best?",
    choices: ["Amazon DynamoDB", "Amazon Redshift", "Amazon Aurora", "Amazon S3 Glacier"],
    answer: 0,
    explanation: "DynamoDB is a key-value and document database built for consistent low latency at scale."
  },
  {
    question: "According to the slides, the choice of database service follows what?",
    choices: ["The Region's price", "The support plan", "The data model", "The number of edge locations"],
    answer: 2,
    explanation: "\"Database choice follows the data model\": relational, key-value/document, or data warehouse."
  },
  // ── Networking and content delivery ──
  {
    question: "Which networking service creates logically isolated virtual networks in the AWS Cloud?",
    choices: ["Elastic Load Balancing", "Amazon VPC", "Amazon Route 53", "AWS Direct Connect"],
    answer: 1,
    explanation: "Amazon VPC creates logically isolated virtual networks."
  },
  {
    question: "Which networking service distributes incoming application traffic across multiple targets?",
    choices: ["Amazon CloudFront", "AWS Transit Gateway", "AWS VPN", "Elastic Load Balancing"],
    answer: 3,
    explanation: "Elastic Load Balancing distributes incoming application traffic across multiple targets."
  },
  {
    question: "Which networking service provides scalable Domain Name System (DNS) routing for internet applications?",
    choices: ["Amazon Route 53", "Amazon VPC", "AWS Direct Connect", "Amazon CloudFront"],
    answer: 0,
    explanation: "Amazon Route 53 provides scalable DNS routing."
  },
  {
    question: "Which networking service connects multiple VPCs and on-premises networks through a central gateway?",
    choices: ["AWS VPN", "Elastic Load Balancing", "AWS Transit Gateway", "Amazon Route 53"],
    answer: 2,
    explanation: "AWS Transit Gateway connects multiple VPCs and on-premises networks through a central hub."
  },
  {
    question: "Which networking service provides a DEDICATED private network connection from an on-premises location to AWS?",
    choices: ["AWS VPN", "AWS Direct Connect", "Amazon CloudFront", "AWS Transit Gateway"],
    answer: 1,
    explanation: "AWS Direct Connect provides a dedicated private network connection to AWS."
  },
  {
    question: "Which networking service creates a secure private TUNNEL from a network or device to the AWS global network?",
    choices: ["AWS Direct Connect", "Amazon VPC", "Elastic Load Balancing", "AWS VPN"],
    answer: 3,
    explanation: "AWS VPN creates a secure private tunnel to the AWS global network."
  },
  {
    question: "Which networking service delivers content globally through a content delivery network with low latency?",
    choices: ["Amazon CloudFront", "AWS Transit Gateway", "Amazon VPC", "AWS Direct Connect"],
    answer: 0,
    explanation: "Amazon CloudFront delivers content globally through a CDN with low latency."
  },
  {
    question: "On the networking slide, which services are grouped under CONNECT?",
    choices: [
      "Elastic Load Balancing only",
      "Amazon Route 53 and Amazon CloudFront",
      "Amazon VPC, Transit Gateway, Direct Connect, and AWS VPN",
      "AWS IAM and AWS KMS"
    ],
    answer: 2,
    explanation: "CONNECT: VPC, Transit Gateway, Direct Connect, AWS VPN. DISTRIBUTE: ELB. ROUTE + DELIVER: Route 53, CloudFront."
  },
  {
    question: "On the networking slide, which service is grouped under DISTRIBUTE?",
    choices: ["Amazon CloudFront", "Elastic Load Balancing", "AWS Transit Gateway", "Amazon Route 53"],
    answer: 1,
    explanation: "Elastic Load Balancing is the DISTRIBUTE service."
  },
  {
    question: "On the networking slide, which services are grouped under ROUTE + DELIVER?",
    choices: [
      "Amazon VPC and AWS VPN",
      "AWS Direct Connect and Transit Gateway",
      "Elastic Load Balancing and Amazon VPC",
      "Amazon Route 53 and Amazon CloudFront"
    ],
    answer: 3,
    explanation: "Route 53 routes DNS requests and CloudFront delivers content."
  },
  {
    question: "A company has ten VPCs and two on-premises offices and wants them all connected through one central hub. Which service fits?",
    choices: ["AWS Transit Gateway", "Amazon CloudFront", "Amazon Route 53", "Elastic Load Balancing"],
    answer: 0,
    explanation: "Transit Gateway connects multiple VPCs and on-premises networks through a central gateway."
  },
  {
    question: "A hospital wants a dedicated private line, not over the internet, between its data center and AWS. Which service fits best?",
    choices: ["AWS VPN", "Amazon CloudFront", "AWS Direct Connect", "Amazon Route 53"],
    answer: 2,
    explanation: "Direct Connect is a dedicated private connection; AWS VPN is an encrypted tunnel."
  },
  {
    question: "Three web servers must share incoming user traffic so that no single server is overloaded. Which service fits?",
    choices: ["Amazon Route 53", "Elastic Load Balancing", "AWS Direct Connect", "Amazon VPC"],
    answer: 1,
    explanation: "Elastic Load Balancing distributes incoming traffic across multiple targets."
  },
  // ── Security, identity, compliance ──
  {
    question: "Which security service manages access to AWS services and resources through identities and permissions?",
    choices: ["Amazon Cognito", "AWS Shield", "AWS Artifact", "AWS IAM"],
    answer: 3,
    explanation: "AWS IAM manages access through identities and permissions."
  },
  {
    question: "Which service provides centralized account management and organization-level controls across multiple AWS accounts?",
    choices: ["AWS Organizations", "AWS IAM", "AWS KMS", "Amazon Cognito"],
    answer: 0,
    explanation: "AWS Organizations is in the Security, Identity, and Compliance category and provides centralized account controls."
  },
  {
    question: "Which service adds user sign-up, sign-in, and access control to web and mobile applications?",
    choices: ["AWS IAM", "AWS Artifact", "Amazon Cognito", "AWS Shield"],
    answer: 2,
    explanation: "Amazon Cognito adds sign-up, sign-in, and access control to web and mobile apps."
  },
  {
    question: "Which service provides on-demand access to AWS security and compliance reports and selected agreements?",
    choices: ["AWS KMS", "AWS Artifact", "AWS Config", "AWS CloudTrail"],
    answer: 1,
    explanation: "AWS Artifact gives on-demand access to security and compliance reports and selected agreements."
  },
  {
    question: "Which service creates and manages encryption keys used by AWS services and applications?",
    choices: ["AWS Shield", "Amazon Cognito", "AWS Artifact", "AWS KMS"],
    answer: 3,
    explanation: "AWS KMS (Key Management Service) creates and manages encryption keys."
  },
  {
    question: "Which service provides managed protection against Distributed Denial of Service (DDoS) attacks?",
    choices: ["AWS Shield", "AWS KMS", "AWS IAM", "Amazon Cognito"],
    answer: 0,
    explanation: "AWS Shield provides managed DDoS protection."
  },
  {
    question: "An auditor asks for AWS's compliance reports. Which service gives on-demand access to them?",
    choices: ["AWS CloudTrail", "AWS Config", "AWS Artifact", "AWS Trusted Advisor"],
    answer: 2,
    explanation: "AWS Artifact provides on-demand security and compliance reports and selected agreements."
  },
  {
    question: "A mobile app developer needs to let customers create accounts and log in to the app. Which service fits best?",
    choices: ["AWS IAM", "Amazon Cognito", "AWS Organizations", "AWS KMS"],
    answer: 1,
    explanation: "Cognito adds user sign-up, sign-in, and access control to web and mobile applications; IAM manages access to AWS itself."
  },
  {
    question: "A website is being flooded with fake traffic designed to knock it offline. Which service provides managed protection?",
    choices: ["AWS Artifact", "Amazon Cognito", "AWS Config", "AWS Shield"],
    answer: 3,
    explanation: "That is a DDoS attack; AWS Shield provides managed DDoS protection."
  },
  {
    question: "Which of the following is NOT in the Security, Identity, and Compliance category in Module 3?",
    choices: ["Amazon CloudWatch", "AWS IAM", "AWS KMS", "AWS Artifact"],
    answer: 0,
    explanation: "CloudWatch is in Management and Governance. The security list is IAM, Organizations, Cognito, Artifact, KMS, and Shield."
  },
  // ── Cost management ──
  {
    question: "Which cost management service provides detailed AWS cost and usage data with service, pricing, and reservation information?",
    choices: ["AWS Budgets", "AWS Cost Explorer", "AWS Cost and Usage Report", "AWS Config"],
    answer: 2,
    explanation: "The Cost and Usage Report provides detailed cost and usage data with service, pricing, and reservation information."
  },
  {
    question: "Which cost management service creates custom cost or usage budgets and alerts when actual or forecasted amounts cross thresholds?",
    choices: ["AWS Cost Explorer", "AWS Budgets", "AWS Cost and Usage Report", "AWS Trusted Advisor"],
    answer: 1,
    explanation: "AWS Budgets sets thresholds and sends alerts."
  },
  {
    question: "Which cost management service visualizes and analyzes AWS costs and usage over time?",
    choices: ["AWS Budgets", "AWS Cost and Usage Report", "AWS Artifact", "AWS Cost Explorer"],
    answer: 3,
    explanation: "Cost Explorer visualizes and analyzes costs and usage over time."
  },
  {
    question: "On the cost management slide, which verbs match the three services: Cost and Usage Report, AWS Budgets, and Cost Explorer?",
    choices: ["SEE, ALERT, ANALYZE", "ALERT, SEE, ANALYZE", "ANALYZE, ALERT, SEE", "SEE, ANALYZE, ALERT"],
    answer: 0,
    explanation: "SEE = Cost and Usage Report (detailed data), ALERT = AWS Budgets (thresholds), ANALYZE = Cost Explorer (trends)."
  },
  // ── Management and governance ──
  {
    question: "Which management service provides a browser-based interface for accessing and managing AWS services?",
    choices: ["AWS CLI", "AWS CloudTrail", "AWS Management Console", "AWS Config"],
    answer: 2,
    explanation: "The AWS Management Console is the browser-based interface."
  },
  {
    question: "Which management service tracks resource inventory, configurations, and configuration changes?",
    choices: ["Amazon CloudWatch", "AWS Config", "AWS CloudTrail", "AWS Auto Scaling"],
    answer: 1,
    explanation: "AWS Config tracks resource inventory, configurations, and configuration changes."
  },
  {
    question: "Which management service monitors resources and applications and provides metrics, logs, and alarms?",
    choices: ["AWS CloudTrail", "AWS Config", "AWS Well-Architected Tool", "Amazon CloudWatch"],
    answer: 3,
    explanation: "Amazon CloudWatch provides metrics, logs, and alarms for resources and applications."
  },
  {
    question: "Which management service scales supported AWS resources to help meet changing demand?",
    choices: ["AWS Auto Scaling", "AWS Config", "AWS CloudTrail", "AWS Trusted Advisor"],
    answer: 0,
    explanation: "AWS Auto Scaling scales supported resources as demand changes."
  },
  {
    question: "Which management service is a command-line tool for managing AWS services?",
    choices: ["AWS Management Console", "Amazon CloudWatch", "AWS CLI", "AWS Artifact"],
    answer: 2,
    explanation: "The AWS CLI is the command-line tool for managing AWS services."
  },
  {
    question: "Which management service provides recommendations related to cost, performance, security, and service limits?",
    choices: ["AWS Config", "AWS Trusted Advisor", "AWS CloudTrail", "Amazon Cognito"],
    answer: 1,
    explanation: "AWS Trusted Advisor gives recommendations in areas such as cost, performance, security, and service limits."
  },
  {
    question: "Which management service supports reviews of workloads against AWS architectural best practices?",
    choices: ["AWS Config", "Amazon CloudWatch", "AWS Trusted Advisor", "AWS Well-Architected Tool"],
    answer: 3,
    explanation: "The AWS Well-Architected Tool reviews workloads against architectural best practices."
  },
  {
    question: "Which management service records user activity and API usage for auditing and governance?",
    choices: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "AWS Budgets"],
    answer: 0,
    explanation: "AWS CloudTrail records user activity and API usage."
  },
  {
    question: "A security team needs to find out WHO deleted a resource and which API call they used. Which service fits best?",
    choices: ["Amazon CloudWatch", "AWS Config", "AWS CloudTrail", "AWS Trusted Advisor"],
    answer: 2,
    explanation: "CloudTrail records user activity and API usage for auditing."
  },
  {
    question: "An administrator wants an alarm when a server's CPU usage stays high. Which service fits best?",
    choices: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Artifact", "AWS Config"],
    answer: 1,
    explanation: "CloudWatch monitors resources and applications with metrics, logs, and alarms."
  },
  {
    question: "An administrator wants to see the history of configuration changes made to resources and keep a resource inventory. Which service fits best?",
    choices: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Budgets", "AWS Config"],
    answer: 3,
    explanation: "AWS Config tracks resource inventory, configurations, and configuration changes."
  },
  {
    question: "Which of the following is NOT in the Management and Governance category in Module 3?",
    choices: ["AWS KMS", "AWS Config", "AWS CloudTrail", "AWS Well-Architected Tool"],
    answer: 0,
    explanation: "AWS KMS belongs to Security, Identity, and Compliance."
  },
  {
    question: "Which of the following belongs to the Compute category rather than Management and Governance?",
    choices: ["AWS Auto Scaling", "AWS Trusted Advisor", "Amazon EC2 Auto Scaling", "Amazon CloudWatch"],
    answer: 2,
    explanation: "Amazon EC2 Auto Scaling (adds/removes EC2 instances) is listed under Compute; AWS Auto Scaling is under Management and Governance."
  },
  // ── Scope ──
  {
    question: "Which tool helps users identify whether a service or resource is global, Regional, or tied to an Availability Zone?",
    choices: ["AWS Pricing Calculator", "The AWS Management Console", "AWS Artifact", "AWS Budgets"],
    answer: 1,
    explanation: "The console (its Region selector) and service documentation help confirm a service's scope."
  },
  {
    question: "What is a GLOBAL service?",
    choices: [
      "A service that runs in exactly one Availability Zone",
      "A service only available in the United States",
      "A service that must be replicated manually",
      "A service not associated with a specific Region that can be accessed across the AWS global infrastructure"
    ],
    answer: 3,
    explanation: "Global services are not tied to a specific Region and can be accessed across the global infrastructure."
  },
  {
    question: "Which two services are given as examples of GLOBAL services?",
    choices: [
      "AWS IAM and Amazon Route 53",
      "Amazon EC2 and AWS Lambda",
      "Amazon VPC and subnet",
      "Amazon S3 and Amazon RDS"
    ],
    answer: 0,
    explanation: "IAM and Route 53 are the global service examples."
  },
  {
    question: "What is the scope of Amazon EC2?",
    choices: [
      "Global service",
      "Availability Zone resource only, with no Region",
      "Regional service; instances are launched into an Availability Zone",
      "Edge location service"
    ],
    answer: 2,
    explanation: "EC2 is a Regional service, and its instances are launched into an Availability Zone."
  },
  {
    question: "What is the scope of AWS Lambda?",
    choices: ["Global service", "Regional service", "Availability Zone resource", "Edge location resource"],
    answer: 1,
    explanation: "AWS Lambda is a Regional service."
  },
  {
    question: "What is the scope of an Amazon VPC?",
    choices: ["Global service", "Availability Zone resource", "Edge resource", "Regional resource"],
    answer: 3,
    explanation: "An Amazon VPC is a Regional resource."
  },
  {
    question: "What is the scope of a subnet?",
    choices: ["Availability Zone resource", "Regional resource", "Global service", "Organization-level resource"],
    answer: 0,
    explanation: "A subnet is an Availability Zone resource."
  },
  {
    question: "Which of the following is an Availability Zone resource?",
    choices: ["AWS IAM", "Amazon Route 53", "Subnet", "Amazon VPC"],
    answer: 2,
    explanation: "A subnet lives in one AZ; a VPC is Regional, and IAM and Route 53 are global."
  },
  {
    question: "Which pair contains one GLOBAL service and one REGIONAL service?",
    choices: [
      "AWS IAM and Amazon Route 53",
      "Amazon Route 53 and AWS Lambda",
      "Amazon EC2 and AWS Lambda",
      "Amazon VPC and Amazon EC2"
    ],
    answer: 1,
    explanation: "Route 53 is global; Lambda is Regional."
  },
  {
    question: "Some Regional services allow resources to be deployed in specific Availability Zones. What does this provide?",
    choices: [
      "Automatic cross-Region replication",
      "Free data transfer",
      "Global access without Regions",
      "Greater control over where resources operate within the Region"
    ],
    answer: 3,
    explanation: "Deploying in specific AZs gives greater control over where resources operate within the Region."
  },
  {
    question: "Why does the scope of a service or resource matter?",
    choices: [
      "It affects where the resource is configured, deployed, and available",
      "It decides the support plan",
      "It decides the customer's billing currency",
      "It decides how many OUs the account has"
    ],
    answer: 0,
    explanation: "Scope determines where a service or resource is configured, deployed, and available."
  },
  // ── Slide: all categories list ──
  {
    question: "Which of the following appears in the slides' full list of AWS service categories but is NOT one of the seven emphasized in Module 3?",
    choices: ["Compute", "Database", "Internet of Things", "Storage"],
    answer: 2,
    explanation: "Internet of Things is on the full category list; the seven emphasized are Storage, Compute, Database, Networking, Security, Cost Management, and Management and Governance."
  },
  {
    question: "On the AWS foundational services slide, which item is listed among the platform services?",
    choices: ["Regions", "Data warehouse", "Availability Zones", "Edge locations"],
    answer: 1,
    explanation: "Platform services include caching, relational, NoSQL, data warehouse, queuing, and more. Regions, AZs, and edge locations are infrastructure."
  },
  // ── Lab 3 ──
  {
    question: "What is one objective of Laboratory Exercise 3 (AWS Management Console Clickthrough)?",
    choices: [
      "Create monthly cost estimates",
      "Create an infographic",
      "Set up a Technical Account Manager",
      "Examine the infrastructure scope of AWS services and resources across Regions and Availability Zones"
    ],
    answer: 3,
    explanation: "Lab 3 explores service categories and Regions in the console, and examines service and resource scope."
  },
  {
    question: "In Laboratory Exercise 3, which lab in AWS Academy Cloud Foundations Module 5 is loaded (without performing its steps)?",
    choices: [
      "Lab 2 – Build your VPC and Launch a Web Server",
      "Lab 1 – Introduction to IAM",
      "Lab 3 – Create an S3 Bucket",
      "Lab 4 – Working with Amazon EBS"
    ],
    answer: 0,
    explanation: "Students open Lab 2 – Build your VPC and Launch a Web Server, then click Load Lab 2, but do not perform its steps."
  },
  {
    question: "In Laboratory Exercise 3, which Region are students told to select with the Region selector?",
    choices: ["US East (Ohio)", "Asia Pacific (Tokyo)", "Europe (London)", "Europe (Ireland)"],
    answer: 2,
    explanation: "Students select Europe (London) and take a screenshot of the Amazon VPC console with the Region visible."
  },
  {
    question: "Where is the Region selector located in the AWS Management Console, according to Laboratory Exercise 3?",
    choices: ["Bottom-left corner", "Upper-right portion", "In the navigation pane under Subnets", "Inside the billing dashboard"],
    answer: 1,
    explanation: "The Region selector is in the upper-right portion of the console."
  },
  {
    question: "In Laboratory Exercise 3, which details must be visible in the screenshot of a selected subnet?",
    choices: [
      "VPC ID and IPv4 CIDR only",
      "Account ID and billing total",
      "Region name and edge location",
      "Subnet ID, VPC ID, and Availability Zone"
    ],
    answer: 3,
    explanation: "The subnet screenshot must show its Subnet ID, VPC ID, and Availability Zone, which shows a subnet is an AZ resource."
  },
  {
    question: "In Laboratory Exercise 3, which details must be visible in the screenshot of the selected VPC?",
    choices: ["VPC ID and IPv4 CIDR", "Subnet ID and AZ", "Instance type and AMI", "Budget amount and forecast"],
    answer: 0,
    explanation: "The VPC screenshot must show its VPC ID and IPv4 CIDR."
  },
  {
    question: "In Laboratory Exercise 3, for which four services must students determine whether they are global or Regional?",
    choices: [
      "Amazon S3, Amazon RDS, AWS KMS, AWS Shield",
      "Amazon VPC, subnet, CloudFront, CloudTrail",
      "Amazon EC2, IAM, Lambda, and Route 53",
      "AWS Budgets, Cost Explorer, Artifact, Config"
    ],
    answer: 2,
    explanation: "Students classify Amazon EC2, IAM, Lambda, and Route 53 by scope and capture evidence for each."
  },
  {
    question: "At the end of Laboratory Exercise 3, what are students told to click in AWS Academy?",
    choices: ["Submit", "End Lab (do NOT click Submit)", "Reset Lab", "Delete Account"],
    answer: 1,
    explanation: "Students close the console and click End Lab; they must not click Submit."
  }
]);
