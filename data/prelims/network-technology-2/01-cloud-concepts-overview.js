// Prelims · Network Technology 2 · 01 Handout 1 – Cloud Concepts Overview
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-01", [
  // ── Introduction to cloud computing ──
  {
    question: "What is cloud computing, as defined in the handout?",
    choices: [
      "The on-demand delivery of computing resources over the internet using a pay-as-you-go pricing model",
      "The purchase of servers and storage devices that are installed in a company-owned data center",
      "A private network that connects the branch offices of a single organization",
      "A software license that lets a company run applications on its own hardware"
    ],
    answer: 0,
    explanation: "Cloud computing is the on-demand delivery of computing resources over the internet with pay-as-you-go pricing, instead of buying and maintaining your own hardware."
  },
  {
    question: "In cloud computing, who owns, operates, and maintains the underlying infrastructure?",
    choices: ["The customer's IT department", "The cloud service provider", "The internet service provider", "A third-party hardware reseller"],
    answer: 1,
    explanation: "The provider owns, operates, and maintains the underlying infrastructure while customers access the services through the internet."
  },
  {
    question: "Which of the following is NOT listed in the handout as a cloud computing resource?",
    choices: ["Compute power", "Databases", "Physical office space", "Networking"],
    answer: 2,
    explanation: "The listed resources are compute power, storage, databases, networking, applications, and other IT services. Office space is not a cloud resource."
  },
  {
    question: "Which of the following IS one of the cloud computing resources listed in the handout?",
    choices: ["Printed manuals", "Leased office furniture", "Hardware warranties", "Storage"],
    answer: 3,
    explanation: "Storage is listed along with compute power, databases, networking, applications, and other IT services."
  },
  {
    question: "Why can organizations provision cloud resources within minutes instead of waiting weeks or months?",
    choices: [
      "Because cloud resources do not need any configuration",
      "Because the infrastructure already exists in the provider's data centers",
      "Because cloud providers ship servers overnight",
      "Because the government pre-approves cloud purchases"
    ],
    answer: 1,
    explanation: "The resources are hosted in large data centers that already exist, so there is no need to purchase, install, and configure physical equipment."
  },
  {
    question: "Where are cloud computing resources hosted?",
    choices: [
      "In large data centers located around the world",
      "On each customer's personal computer",
      "Only in a single data center in the United States",
      "Inside the customer's own server room"
    ],
    answer: 0,
    explanation: "Cloud resources are hosted in large data centers located around the world."
  },
  {
    question: "The handout says cloud resources function as ________ that can be combined to create solutions.",
    choices: ["Licenses", "Contracts", "Building blocks", "Firewalls"],
    answer: 2,
    explanation: "Cloud resources function as building blocks that can be combined to satisfy different business and technological requirements."
  },
  {
    question: "Unlike traditional IT, what does the cloud pricing model allow organizations to do?",
    choices: [
      "Pay a fixed yearly fee regardless of usage",
      "Buy hardware at a discount",
      "Avoid paying for any resource",
      "Pay only for the resources they actually use"
    ],
    answer: 3,
    explanation: "Organizations pay only for what they use, minimizing unnecessary spending while allowing them to increase or decrease resources as demand changes."
  },
  // ── Infrastructure as software ──
  {
    question: "What does it mean to treat infrastructure as software?",
    choices: [
      "Computing resources are created, configured, modified, and removed through software interfaces",
      "All servers must run the same operating system",
      "Hardware is no longer needed anywhere, even by the provider",
      "Software licenses are bought instead of servers"
    ],
    answer: 0,
    explanation: "Instead of manually installing physical servers, organizations create, configure, modify, and remove resources through software interfaces."
  },
  {
    question: "Which of the following is NOT a benefit of thinking of infrastructure as software?",
    choices: [
      "Resources can be created whenever they are needed",
      "Infrastructure can be modified within minutes",
      "Hardware must be procured before each change",
      "Unneeded resources can be terminated immediately"
    ],
    answer: 2,
    explanation: "Infrastructure as software removes the need to procure hardware first. Resources can be created, modified in minutes, scaled, and terminated immediately."
  },
  {
    question: "Under infrastructure as software, computing resources can automatically ________ according to demand.",
    choices: ["be shipped", "scale up or down", "be depreciated", "be insured"],
    answer: 1,
    explanation: "One benefit listed is that computing resources can automatically scale up or down according to demand."
  },
  {
    question: "Which routine administrative tasks does cloud computing eliminate, according to the handout?",
    choices: [
      "Application coding and testing",
      "Writing business strategies",
      "Hiring sales personnel",
      "Hardware procurement, capacity planning, and infrastructure maintenance"
    ],
    answer: 3,
    explanation: "Cloud computing eliminates routine tasks such as hardware procurement, capacity planning, and infrastructure maintenance."
  },
  {
    question: "The software-driven approach to infrastructure lets organizations focus more on ________.",
    choices: [
      "Developing applications and achieving business goals",
      "Buying and upgrading physical equipment",
      "Building new data center facilities",
      "Negotiating hardware maintenance contracts"
    ],
    answer: 0,
    explanation: "Organizations can focus on developing applications and achieving business goals instead of procuring, installing, and maintaining equipment."
  },
  // ── Traditional computing model ──
  {
    question: "Before cloud computing became widely available, organizations relied primarily on ________ infrastructure.",
    choices: ["serverless", "hybrid", "on-premises", "edge"],
    answer: 2,
    explanation: "In the traditional model, businesses buy their own servers, networking, and storage, installed in company-owned or leased data centers (on-premises)."
  },
  {
    question: "Which of the following is NOT a responsibility of operating an on-premises environment?",
    choices: [
      "Allocating physical space",
      "Paying only for consumed resources by the second",
      "Providing physical security",
      "Replacing aging equipment"
    ],
    answer: 1,
    explanation: "On-premises duties include buying hardware, allocating space, physical security, hiring staff, capacity planning, maintenance, and replacing equipment. Pay-per-use is a cloud trait."
  },
  {
    question: "Which of the following IS a responsibility of operating an on-premises environment?",
    choices: [
      "Choosing an AWS Region",
      "Monitoring an AWS Free Tier limit",
      "Selecting a SaaS email provider",
      "Planning future capacity requirements"
    ],
    answer: 3,
    explanation: "Planning future capacity requirements is listed with purchasing hardware, allocating space, physical security, hiring personnel, maintenance, and replacing equipment."
  },
  {
    question: "In the traditional model, why must organizations estimate future computing requirements before buying equipment?",
    choices: [
      "Because hardware requires significant upfront investment",
      "Because cloud providers require a forecast",
      "Because software cannot run without a forecast",
      "Because regulations require yearly forecasts"
    ],
    answer: 0,
    explanation: "Hardware needs a significant upfront investment, so organizations must guess future needs before purchasing."
  },
  {
    question: "In the traditional model, what happens if demand is overestimated?",
    choices: [
      "The system automatically scales down",
      "Expensive resources remain unused",
      "The provider refunds the difference",
      "Applications run faster than expected"
    ],
    answer: 1,
    explanation: "If demand is overestimated, expensive resources remain unused."
  },
  {
    question: "In the traditional model, what happens if demand exceeds available capacity?",
    choices: [
      "Resources are terminated immediately",
      "Unused servers are returned for credit",
      "Additional hardware must be bought and deployed, causing delays and higher costs",
      "Traffic is automatically moved to another Region"
    ],
    answer: 2,
    explanation: "When demand exceeds capacity, more hardware must be purchased and deployed, resulting in delays and increased costs."
  },
  {
    question: "In the handout's traditional-model example, how long may it take before a new website becomes operational?",
    choices: ["A few seconds", "A few minutes", "Exactly one day", "Weeks or even months"],
    answer: 3,
    explanation: "The organization must buy servers, install them, configure software, and maintain them, which may take weeks or months."
  },
  // ── Cloud computing model ──
  {
    question: "The cloud computing model treats IT infrastructure as ________.",
    choices: ["software", "capital equipment", "real estate", "a fixed asset"],
    answer: 0,
    explanation: "Unlike the traditional model, the cloud model treats IT infrastructure as software that can be provisioned, configured, and terminated as needed."
  },
  {
    question: "What is one of the defining characteristics of the cloud computing model?",
    choices: [
      "Long-term hardware leases",
      "Fixed capacity that never changes",
      "The ability to provide resources on demand",
      "Mandatory on-site installation"
    ],
    answer: 2,
    explanation: "A defining characteristic is providing resources on demand, so capacity can be adjusted as workloads change."
  },
  {
    question: "In the cloud computing model, who handles hardware procurement, equipment maintenance, and capacity planning?",
    choices: ["The customer's developers", "The cloud service provider", "The end users", "An internal auditor"],
    answer: 1,
    explanation: "These routine infrastructure management tasks are handled by the cloud service provider."
  },
  {
    question: "Why were different cloud service models and deployment models introduced?",
    choices: [
      "To force all customers into one standard setup",
      "To remove the need for the internet",
      "To replace the AWS Cloud Adoption Framework",
      "To address varying requirements with different levels of control, flexibility, and management responsibility"
    ],
    answer: 3,
    explanation: "Each model gives a different level of control, flexibility, and management responsibility so organizations can pick the best fit."
  },
  // ── Cloud service models ──
  {
    question: "What do cloud service models define?",
    choices: [
      "The level of responsibility shared between the cloud service provider and the customer",
      "The physical location of each data center",
      "The price of each AWS service",
      "The order in which services must be learned"
    ],
    answer: 0,
    explanation: "Cloud service models define the level of responsibility shared between the provider and the customer."
  },
  {
    question: "How many primary cloud service models does AWS identify?",
    choices: ["Two (2)", "Three (3)", "Four (4)", "Six (6)"],
    answer: 1,
    explanation: "AWS identifies three: Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS)."
  },
  {
    question: "Which cloud service model provides the fundamental building blocks of cloud computing, such as virtual servers, networking, and data storage?",
    choices: ["Software as a Service (SaaS)", "Platform as a Service (PaaS)", "Infrastructure as a Service (IaaS)", "Hybrid deployment"],
    answer: 2,
    explanation: "IaaS provides the fundamental building blocks: virtual servers, networking resources, and data storage."
  },
  {
    question: "Which cloud service model gives customers the HIGHEST level of control over their computing resources?",
    choices: ["SaaS", "PaaS", "Web-based email", "IaaS"],
    answer: 3,
    explanation: "In IaaS, customers manage operating systems, applications, and data, giving them the most control."
  },
  {
    question: "In IaaS, which of the following does the CUSTOMER manage?",
    choices: [
      "Operating systems, applications, and data",
      "Only the web browser used to access software",
      "The physical data center facility",
      "The underlying physical infrastructure"
    ],
    answer: 0,
    explanation: "In IaaS the customer manages operating systems, applications, and data, while the provider manages the physical infrastructure."
  },
  {
    question: "In IaaS, what does the cloud provider manage?",
    choices: [
      "The customer's application code",
      "The customer's data",
      "The underlying physical infrastructure",
      "The customer's operating systems"
    ],
    answer: 2,
    explanation: "The provider manages the underlying physical infrastructure. The customer manages OS, applications, and data."
  },
  {
    question: "Which cloud service model provides a ready-to-use development platform where developers can build, test, deploy, and manage applications without maintaining the underlying infrastructure?",
    choices: ["IaaS", "PaaS", "SaaS", "On-premises"],
    answer: 1,
    explanation: "PaaS is a ready-to-use development platform; the provider manages hardware, operating systems, and supporting software."
  },
  {
    question: "In PaaS, what does the cloud provider manage?",
    choices: [
      "Only the electrical power to the data center",
      "Nothing; the customer manages everything",
      "Only the application code written by developers",
      "The hardware, operating systems, and supporting software"
    ],
    answer: 3,
    explanation: "In PaaS the provider manages the hardware, operating systems, and supporting software so developers focus on applications."
  },
  {
    question: "Which cloud service model delivers fully functional software applications over the internet, with the provider managing the application, infrastructure, maintenance, and updates?",
    choices: ["SaaS", "IaaS", "PaaS", "Hybrid"],
    answer: 0,
    explanation: "SaaS delivers complete software applications; users just access them through a web browser or client application."
  },
  {
    question: "Which cloud service model is the SIMPLEST from the customer's perspective?",
    choices: ["IaaS", "PaaS", "SaaS", "On-premises (Private Cloud)"],
    answer: 2,
    explanation: "SaaS is simplest because users do not install, maintain, or update the software themselves."
  },
  {
    question: "Web-based email services are a common example of which cloud service model?",
    choices: ["IaaS", "SaaS", "PaaS", "Hybrid deployment"],
    answer: 1,
    explanation: "The handout gives web-based email as a common example of SaaS."
  },
  {
    question: "A development team wants to build, test, and deploy an application without worrying about servers or operating systems. Which service model fits best?",
    choices: ["IaaS", "SaaS", "On-premises", "PaaS"],
    answer: 3,
    explanation: "PaaS lets developers focus on application development and deployment while the provider manages hardware and OS."
  },
  {
    question: "A company wants to configure its computing environment exactly to its own requirements, including choosing and managing the operating system. Which service model fits best?",
    choices: ["IaaS", "PaaS", "SaaS", "Web-based email"],
    answer: 0,
    explanation: "IaaS suits organizations that need flexibility and want to configure their environment; they manage the OS, applications, and data."
  },
  {
    question: "According to the slides, customer management responsibility generally ________ from IaaS to SaaS.",
    choices: ["increases", "stays the same", "decreases", "doubles"],
    answer: 2,
    explanation: "Customer management generally decreases from IaaS (most control) to SaaS (provider manages the application)."
  },
  {
    question: "How do SaaS users typically access the software?",
    choices: [
      "By installing it on servers they purchased",
      "Through a web browser or client application",
      "By compiling the source code themselves",
      "Through a dedicated leased line only"
    ],
    answer: 1,
    explanation: "SaaS users simply access the software through a web browser or client application."
  },
  // ── Deployment models ──
  {
    question: "What do cloud deployment models describe?",
    choices: [
      "How much each service costs per hour",
      "Which programming language to use",
      "Who signs the support contract",
      "Where computing resources are deployed and how they are accessed"
    ],
    answer: 3,
    explanation: "Deployment models describe where computing resources are deployed and how they are accessed."
  },
  {
    question: "Which set lists the three primary deployment models identified by AWS?",
    choices: [
      "Cloud, Hybrid, and On-Premises (Private Cloud)",
      "IaaS, PaaS, and SaaS",
      "Public, Community, and Shared",
      "Region, Availability Zone, and Edge"
    ],
    answer: 0,
    explanation: "AWS identifies Cloud, Hybrid, and On-Premises (Private Cloud) as the three deployment models. IaaS/PaaS/SaaS are service models."
  },
  {
    question: "In which deployment model are applications and services fully deployed in the cloud, running entirely within the provider's infrastructure?",
    choices: ["Hybrid", "On-Premises (Private Cloud)", "Cloud", "Traditional"],
    answer: 2,
    explanation: "In the cloud deployment model, everything runs within the cloud provider's infrastructure."
  },
  {
    question: "In a cloud deployment model, applications may be developed directly in the cloud or ________.",
    choices: [
      "kept only on employee laptops",
      "migrated from existing on-premises environments",
      "printed and archived",
      "run only on edge locations"
    ],
    answer: 1,
    explanation: "Applications may be built in the cloud or migrated from existing on-premises environments."
  },
  {
    question: "Which deployment model combines cloud resources with existing on-premises infrastructure?",
    choices: ["Cloud", "On-Premises (Private Cloud)", "SaaS", "Hybrid"],
    answer: 3,
    explanation: "A hybrid deployment combines cloud resources with existing on-premises infrastructure."
  },
  {
    question: "A company needs to gradually migrate its systems while keeping some resources in its own facilities. Which deployment model is commonly used?",
    choices: ["Hybrid", "Cloud", "SaaS", "PaaS"],
    answer: 0,
    explanation: "Hybrid is commonly used for gradual migration or for integrating cloud services with existing business applications."
  },
  {
    question: "Which deployment model keeps computing resources within the organization's own facilities while using virtualization and resource management technologies?",
    choices: ["Cloud", "Hybrid", "On-Premises (Private Cloud)", "IaaS"],
    answer: 2,
    explanation: "On-premises (private cloud) keeps resources in the organization's facilities using virtualization and resource management tools."
  },
  {
    question: "Which deployment model provides greater control but lacks many of the flexibility and scalability benefits of cloud computing, and closely resembles traditional IT?",
    choices: ["Cloud", "On-Premises (Private Cloud)", "Hybrid", "SaaS"],
    answer: 1,
    explanation: "On-premises gives more control over infrastructure but closely resembles traditional IT and lacks many cloud benefits."
  },
  {
    question: "Which is NOT one of the factors named in the handout for choosing a deployment model?",
    choices: ["Flexibility", "Security", "Existing infrastructure", "Brand of office computers"],
    answer: 3,
    explanation: "Deployment models address requirements based on flexibility, control, security, and existing infrastructure (the slides also mention the migration path)."
  },
  // ── AWS and traditional IT ──
  {
    question: "Why does the similarity between AWS services and on-premises IT functions matter?",
    choices: [
      "It makes it easier to transition to the cloud because familiar concepts still apply",
      "It means cloud and on-premises have identical costs",
      "It means no new training is ever needed",
      "It removes the need for security in the cloud"
    ],
    answer: 0,
    explanation: "Because many AWS services do similar jobs to on-premises components, familiar concepts carry over and the move to the cloud is easier."
  },
  {
    question: "In the AWS vs. traditional IT comparison, AWS Identity and Access Management (IAM) corresponds to which traditional security element?",
    choices: ["Routers", "Network-attached storage", "Administrators", "Physical servers"],
    answer: 2,
    explanation: "IAM maps to administrators; security groups map to firewalls; network ACLs map to ACLs."
  },
  {
    question: "In the AWS vs. traditional IT comparison, security groups provide capabilities comparable to ________.",
    choices: ["Switches", "Firewalls", "Relational databases", "Storage area networks"],
    answer: 1,
    explanation: "Security groups are comparable to firewalls in a traditional data center."
  },
  {
    question: "Network access control lists (Network ACLs) in AWS are comparable to which on-premises element?",
    choices: ["Administrators", "Routers", "On-premises servers", "Access control lists (ACLs)"],
    answer: 3,
    explanation: "Network ACLs correspond to the ACLs used in traditional data centers."
  },
  {
    question: "Amazon EC2 instances function similarly to which traditional IT component?",
    choices: ["Physical (on-premises) servers", "Firewalls", "Network switches", "Tape backups"],
    answer: 0,
    explanation: "The handout says Amazon EC2 instances function similarly to physical servers."
  },
  {
    question: "In the slide comparing AWS with traditional IT, which AWS items appear on the networking row (matching routers, network pipelines, and switches)?",
    choices: [
      "Amazon S3 and Amazon RDS",
      "IAM and security groups",
      "Elastic Load Balancing and Amazon VPC",
      "Amazon EBS and Amazon EFS"
    ],
    answer: 2,
    explanation: "The networking row pairs router, network pipeline, and switch with Elastic Load Balancing and Amazon VPC."
  },
  {
    question: "In the AWS vs. traditional IT slide, AMI appears alongside Amazon EC2 instances in which row?",
    choices: ["Security", "Compute", "Networking", "Storage and database"],
    answer: 1,
    explanation: "The compute row pairs on-premises servers with AMI and Amazon EC2 instances."
  },
  {
    question: "Which group of AWS services is described as providing storage and database services comparable to on-premises environments?",
    choices: [
      "IAM, security groups, and network ACLs",
      "Elastic Load Balancing and Amazon VPC",
      "AWS Lambda and AWS Batch",
      "Amazon EBS, Amazon EFS, Amazon S3, and Amazon RDS"
    ],
    answer: 3,
    explanation: "EBS, EFS, S3, and RDS provide storage and database services comparable to on-premises DAS, SAN, NAS, and RDBMS."
  },
  {
    question: "Which traditional storage terms appear in the storage and database row of the AWS vs. traditional IT slide?",
    choices: ["DAS, SAN, NAS, and RDBMS", "IAM, ACL, and VPC", "AMI, EC2, and ELB", "CLI, SDK, and API"],
    answer: 0,
    explanation: "The storage and database row lists DAS, SAN, NAS, and RDBMS on the traditional side, matched with EBS, EFS, S3, and RDS."
  },
  {
    question: "Which AWS service is comparable to a traditional relational database management system (RDBMS)?",
    choices: ["Amazon EFS", "Amazon VPC", "Amazon RDS", "Security groups"],
    answer: 2,
    explanation: "Amazon RDS (Relational Database Service) provides database services comparable to an on-premises RDBMS."
  },
  // ── Six advantages ──
  {
    question: "How many key advantages of cloud computing does AWS identify?",
    choices: ["Four (4)", "Six (6)", "Five (5)", "Seven (7)"],
    answer: 1,
    explanation: "Six: trade capital expense for variable expense, economies of scale, stop guessing capacity, speed and agility, stop spending on data centers, go global in minutes."
  },
  {
    question: "Which of the following is NOT one of the six advantages of cloud computing?",
    choices: [
      "Benefit from massive economies of scale",
      "Go global in minutes",
      "Increase speed and agility",
      "Eliminate the need for any IT staff"
    ],
    answer: 3,
    explanation: "The six advantages do not include eliminating IT staff; staff instead focus on development and innovation."
  },
  {
    question: "Which advantage describes replacing large upfront purchases of servers and equipment with paying only for what is used?",
    choices: [
      "Trade capital expense for variable expense",
      "Go global in minutes",
      "Stop guessing capacity",
      "Increase speed and agility"
    ],
    answer: 0,
    explanation: "Cloud replaces large capital expenditures (CapEx) with variable operational expenses (OpEx) through pay-as-you-go pricing."
  },
  {
    question: "In the advantage \"trade capital expense for variable expense,\" capital expenditure (CapEx) is replaced by ________.",
    choices: ["fixed rental fees", "depreciation", "variable operational expenses (OpEx)", "hardware leases"],
    answer: 2,
    explanation: "Cloud replaces large capital investments with variable operational expenses (OpEx)."
  },
  {
    question: "Which is an example of a capital expenditure (CapEx) in a traditional IT environment?",
    choices: [
      "Paying per hour for a virtual server",
      "Purchasing servers and storage devices upfront before deploying applications",
      "Paying for storage used this month",
      "Being billed only for data transferred out"
    ],
    answer: 1,
    explanation: "Traditional IT requires upfront purchases of servers, networking, and storage regardless of whether they are fully used."
  },
  {
    question: "Why can cloud providers such as AWS offer lower prices through economies of scale?",
    choices: [
      "They use only second-hand hardware",
      "They do not maintain their data centers",
      "Governments subsidize every customer",
      "Their huge customer base lets them buy hardware and infrastructure in enormous quantities"
    ],
    answer: 3,
    explanation: "Serving millions of customers lets providers buy in enormous quantities, lowering costs that are passed on as lower prices."
  },
  {
    question: "A small business gets enterprise-grade computing at a lower cost than building its own data center because the provider shares infrastructure across millions of customers. Which advantage is this?",
    choices: [
      "Benefit from massive economies of scale",
      "Go global in minutes",
      "Stop guessing capacity",
      "Increase speed and agility"
    ],
    answer: 0,
    explanation: "Economies of scale: shared infrastructure gives greater cost efficiency than operating a private data center."
  },
  {
    question: "What is overprovisioning?",
    choices: [
      "Deploying an application in too many Regions",
      "Buying fewer resources than needed",
      "Purchasing more resources than necessary, leaving expensive equipment underutilized",
      "Paying for support you do not use"
    ],
    answer: 2,
    explanation: "Overprovisioning means buying more than needed, so expensive equipment sits underutilized."
  },
  {
    question: "What is underprovisioning?",
    choices: [
      "Buying more servers than necessary",
      "Having insufficient resources, leading to reduced performance, service interruptions, or extra purchases",
      "Using a cheaper Region",
      "Reserving capacity in advance"
    ],
    answer: 1,
    explanation: "Underprovisioning means too little capacity, causing poor performance, interruptions, or added purchases."
  },
  {
    question: "Which cloud advantage directly solves the problems of overprovisioning and underprovisioning?",
    choices: ["Go global in minutes", "Benefit from massive economies of scale", "Trade capital expense for variable expense", "Stop guessing capacity"],
    answer: 3,
    explanation: "Stop guessing capacity: resources can be increased during high demand and reduced when workloads drop."
  },
  {
    question: "An online store's traffic spikes during a holiday sale and drops afterward. It adds resources for the sale and removes them later. Which advantage does this show?",
    choices: ["Stop guessing capacity", "Go global in minutes", "Economies of scale", "Stop spending money running data centers"],
    answer: 0,
    explanation: "Adjusting resources whenever demand changes is the stop-guessing-capacity advantage, minimizing waste while keeping performance."
  },
  {
    question: "Which advantage refers to provisioning servers, databases, storage, and networking within minutes, letting teams experiment and deploy faster?",
    choices: ["Go global in minutes", "Stop guessing capacity", "Increase speed and agility", "Economies of scale"],
    answer: 2,
    explanation: "Increase speed and agility: rapid provisioning shortens the deployment cycle from weeks or months to minutes."
  },
  {
    question: "Under \"increase speed and agility,\" through what can organizations provision resources within minutes?",
    choices: [
      "Purchase orders and delivery trucks",
      "A management console or automated deployment tools",
      "Hardware vendors' sales teams",
      "Printed request forms"
    ],
    answer: 1,
    explanation: "Resources can be provisioned within minutes through a management console or automated deployment tools."
  },
  {
    question: "Greater speed and agility enable organizations to respond faster to which of the following?",
    choices: [
      "Hardware delivery schedules",
      "Facility lease renewals",
      "Utility bills",
      "Customer needs, market opportunities, and technological changes"
    ],
    answer: 3,
    explanation: "Speed and agility let organizations respond faster to customer needs, market opportunities, and technological changes."
  },
  {
    question: "Which advantage says the provider takes over the costs of power, cooling, physical security, and staff for the underlying infrastructure?",
    choices: [
      "Stop spending money running and maintaining data centers",
      "Go global in minutes",
      "Increase speed and agility",
      "Stop guessing capacity"
    ],
    answer: 0,
    explanation: "Cloud providers maintain the infrastructure, reducing the time and money organizations spend operating data centers."
  },
  {
    question: "Once organizations stop spending on running data centers, IT professionals can focus on ________.",
    choices: [
      "Installing more cooling systems",
      "Replacing aging hardware",
      "Software development, innovation, and business improvement",
      "Negotiating electricity contracts"
    ],
    answer: 2,
    explanation: "IT staff can focus on activities that directly support goals: software development, innovation, and business improvement."
  },
  {
    question: "Which advantage lets an organization deploy applications in multiple Regions around the world, closer to users, without building new data centers?",
    choices: ["Stop guessing capacity", "Go global in minutes", "Economies of scale", "Trade capital expense for variable expense"],
    answer: 1,
    explanation: "Go global in minutes uses the provider's existing worldwide infrastructure to serve users closer to them."
  },
  {
    question: "Delivering services closer to users under \"go global in minutes\" mainly helps reduce ________.",
    choices: ["Software license costs", "Staff headcount", "Hardware depreciation", "Network latency"],
    answer: 3,
    explanation: "Serving users from nearby locations reduces network latency and improves performance."
  },
  {
    question: "Besides lower latency, how does global deployment benefit applications?",
    choices: [
      "It improves service availability by distributing applications across geographic regions",
      "It removes the need for backups",
      "It makes data transfer always free",
      "It eliminates the need for security controls"
    ],
    answer: 0,
    explanation: "Distributing applications across multiple regions improves availability and supports users in different countries."
  },
  {
    question: "Pay-as-you-go pricing helps businesses better manage budgets and avoid investing in infrastructure that may remain ________.",
    choices: ["encrypted", "virtualized", "underutilized", "replicated"],
    answer: 2,
    explanation: "Paying only for what is used helps avoid infrastructure that stays underutilized."
  },
  // ── Web services and AWS ──
  {
    question: "What is a web service?",
    choices: [
      "A physical server that hosts websites",
      "A piece of software available over the internet or a private network that lets applications communicate through an API",
      "A browser used to access cloud consoles",
      "A billing tool for cloud services"
    ],
    answer: 1,
    explanation: "A web service is software available over the internet or a private network that exchanges request and response messages through an API."
  },
  {
    question: "Web services enable applications to communicate by exchanging ________ messages through an API.",
    choices: ["encrypted voice", "broadcast", "batch file", "request and response"],
    answer: 3,
    explanation: "Applications communicate by exchanging request and response messages through an application programming interface (API)."
  },
  {
    question: "What does API stand for?",
    choices: [
      "Application programming interface",
      "Automated process integration",
      "Advanced protocol interconnect",
      "Application provisioning index"
    ],
    answer: 0,
    explanation: "API stands for application programming interface, which defines how a client interacts with a service."
  },
  {
    question: "Which standardized formats do web services use when sending and receiving information?",
    choices: ["PDF or DOCX", "MP4 or MP3", "XML or JSON", "JPEG or PNG"],
    answer: 2,
    explanation: "Web services use widely supported formats such as XML (Extensible Markup Language) or JSON (JavaScript Object Notation)."
  },
  {
    question: "What does JSON stand for?",
    choices: ["Java Standard Object Network", "JavaScript Object Notation", "Joined Service Object Name", "JavaScript Online Node"],
    answer: 1,
    explanation: "JSON is JavaScript Object Notation, one of the standard formats used by web services."
  },
  {
    question: "What does XML stand for?",
    choices: ["Extended Machine Language", "Executable Markup Layer", "External Message Link", "Extensible Markup Language"],
    answer: 3,
    explanation: "XML is Extensible Markup Language."
  },
  {
    question: "Why is a web service NOT limited to a specific operating system or programming language?",
    choices: [
      "Because it uses widely supported formats such as XML or JSON",
      "Because it only runs on Linux",
      "Because it must be rewritten for each platform",
      "Because it is installed on every client"
    ],
    answer: 0,
    explanation: "Using widely supported formats lets applications built with different technologies communicate."
  },
  {
    question: "A web service is self-describing through a(n) ________ and can be discovered by other applications.",
    choices: ["billing report", "service control policy", "interface definition file", "edge location"],
    answer: 2,
    explanation: "A web service is self-describing through an interface definition file and can be discovered by applications that need it."
  },
  {
    question: "How does the handout define Amazon Web Services (AWS)?",
    choices: [
      "A hardware company that sells servers",
      "A secure cloud platform that provides a broad collection of global cloud-based products called services",
      "An internet service provider",
      "A single database product"
    ],
    answer: 1,
    explanation: "AWS is a secure cloud platform offering a broad collection of global cloud-based products called services."
  },
  {
    question: "Which of the following is NOT a characteristic of AWS described in the handout?",
    choices: [
      "Resources can be provisioned and launched immediately",
      "Environments can be reconfigured and scaled",
      "Services work together like building blocks",
      "Customers must sign a long-term contract before launching resources"
    ],
    answer: 3,
    explanation: "AWS resources are available within minutes, can be reconfigured and scaled, and combine like building blocks. No long-term contract is needed."
  },
  // ── Service categories ──
  {
    question: "How are AWS services organized?",
    choices: [
      "Into categories, each containing one or more related services",
      "Alphabetically with no grouping",
      "By the year they were released",
      "By price only"
    ],
    answer: 0,
    explanation: "AWS services are organized into categories, each with one or more related services that customers combine."
  },
  {
    question: "Which of the following is NOT one of the common AWS service categories listed in the handout?",
    choices: ["Compute", "Analytics", "Hardware Procurement", "Migration and Transfer"],
    answer: 2,
    explanation: "Common categories include Compute, Storage, Database, Networking and Content Delivery, Security, Management and Governance, Analytics, Machine Learning, Developer Tools, Migration and Transfer, and Cost Management."
  },
  {
    question: "Which of the following IS one of the common AWS service categories listed in the handout?",
    choices: ["Office Supplies", "Security, Identity, and Compliance", "Physical Security Guards", "Facility Leasing"],
    answer: 1,
    explanation: "Security, Identity, and Compliance is one of the listed AWS service categories."
  },
  {
    question: "What benefit comes from having many AWS service categories?",
    choices: [
      "Customers must use every category in every solution",
      "Prices are fixed across all categories",
      "Only one service is allowed per solution",
      "Customers can choose only the resources required for a particular solution"
    ],
    answer: 3,
    explanation: "Many categories let customers pick only the resources a solution needs."
  },
  // ── Simple solution example ──
  {
    question: "In the simple solution example, Amazon EC2 belongs to which service category?",
    choices: ["Compute", "Storage", "Database", "Networking"],
    answer: 0,
    explanation: "Amazon EC2 belongs to the compute category; it receives and processes customer data."
  },
  {
    question: "In the simple solution example, how do the EC2 instances process the customer data?",
    choices: ["In real time, one record at a time", "Once per month", "In one-minute batches", "Only when a user logs in"],
    answer: 2,
    explanation: "The EC2 instances process the data in one-minute batches and store an object for each customer in Amazon S3."
  },
  {
    question: "In the simple solution example, what is the role of Amazon S3?",
    choices: [
      "Provides the virtual network",
      "Stores an object for each customer",
      "Creates an index for locating objects",
      "Receives and processes customer data"
    ],
    answer: 1,
    explanation: "Amazon S3 (storage category) stores an object for each customer."
  },
  {
    question: "In the simple solution example, which service creates an index that helps locate objects collected for a customer during a specified period?",
    choices: ["Amazon VPC", "Amazon EC2", "Amazon S3", "Amazon DynamoDB"],
    answer: 3,
    explanation: "Amazon DynamoDB, a nonrelational database service, creates the index for locating stored objects."
  },
  {
    question: "Amazon DynamoDB is described in the example as what type of database service?",
    choices: ["Nonrelational", "Relational", "Data warehouse", "Spreadsheet-based"],
    answer: 0,
    explanation: "The handout calls DynamoDB a nonrelational database service."
  },
  {
    question: "In the simple solution example, which service provides the virtual network where the services operate, and which category is it in?",
    choices: [
      "Amazon S3, storage category",
      "Amazon EC2, compute category",
      "Amazon VPC, networking category",
      "Amazon DynamoDB, database category"
    ],
    answer: 2,
    explanation: "The services may operate inside an Amazon Virtual Private Cloud (Amazon VPC), from the networking category."
  },
  {
    question: "Which four service categories are combined in the simple database application example?",
    choices: [
      "Analytics, Machine Learning, Developer Tools, Cost Management",
      "Networking, Compute, Storage, Database",
      "Security, Migration, Analytics, Compute",
      "Storage, Cost Management, Security, Developer Tools"
    ],
    answer: 1,
    explanation: "The example uses networking (VPC), compute (EC2), storage (S3), and database (DynamoDB)."
  },
  // ── Choosing a compute service ──
  {
    question: "What determines the AWS service selected for a solution?",
    choices: [
      "The service with the longest name",
      "The newest service released",
      "Whatever the provider recommends by default",
      "The organization's business goals and technology requirements"
    ],
    answer: 3,
    explanation: "The service you select depends on your business goals and technology requirements."
  },
  {
    question: "Which compute service fits the requirement \"complete control over AWS computing resources\"?",
    choices: ["Amazon EC2", "AWS Lambda", "Amazon Lightsail", "AWS Elastic Beanstalk"],
    answer: 0,
    explanation: "Amazon EC2 is listed for complete control over AWS computing resources."
  },
  {
    question: "Which compute service fits the requirement \"run code without managing or provisioning servers\"?",
    choices: ["Amazon EC2", "AWS Outposts", "AWS Lambda", "AWS Batch"],
    answer: 2,
    explanation: "AWS Lambda runs code without managing or provisioning servers."
  },
  {
    question: "Which compute service fits the requirement \"deploy, manage, and scale web applications\"?",
    choices: ["AWS Batch", "AWS Elastic Beanstalk", "VMware Cloud on AWS", "AWS Outposts"],
    answer: 1,
    explanation: "AWS Elastic Beanstalk is used to deploy, manage, and scale web applications."
  },
  {
    question: "A student wants a lightweight cloud platform to host a simple web application. Which compute service fits best?",
    choices: ["AWS Batch", "Amazon EKS", "AWS Outposts", "Amazon Lightsail"],
    answer: 3,
    explanation: "Amazon Lightsail is listed for a lightweight cloud platform for a simple web application."
  },
  {
    question: "A research lab must run hundreds of thousands of batch workloads. Which compute service fits best?",
    choices: ["AWS Batch", "Amazon Lightsail", "AWS Elastic Beanstalk", "VMware Cloud on AWS"],
    answer: 0,
    explanation: "AWS Batch is listed for running hundreds of thousands of batch workloads."
  },
  {
    question: "A company wants to run AWS infrastructure inside its own on-premises data center. Which compute service fits best?",
    choices: ["AWS Lambda", "Amazon Lightsail", "AWS Outposts", "AWS Fargate"],
    answer: 2,
    explanation: "AWS Outposts runs AWS infrastructure in an on-premises data center."
  },
  {
    question: "Which compute services are listed for implementing containers or a microservices architecture?",
    choices: [
      "Amazon Lightsail and AWS Batch",
      "Amazon ECS, Amazon EKS, and AWS Fargate",
      "AWS Outposts and VMware Cloud on AWS",
      "Amazon EC2 and AWS Elastic Beanstalk"
    ],
    answer: 1,
    explanation: "Amazon ECS, Amazon EKS, and AWS Fargate are listed for containers or microservices."
  },
  {
    question: "A company wants to migrate its on-premises server virtualization platform to AWS. Which compute service fits best?",
    choices: ["AWS Lambda", "Amazon Lightsail", "AWS Batch", "VMware Cloud on AWS"],
    answer: 3,
    explanation: "VMware Cloud on AWS is listed for migrating an on-premises server virtualization platform to AWS."
  },
  {
    question: "According to the handout, why might a customer pick a compute service other than Amazon EC2?",
    choices: [
      "Depending on the required level of control, application type, workload, or deployment environment",
      "Because EC2 is not a compute service",
      "Because EC2 cannot run in the cloud",
      "Because only one compute service exists per Region"
    ],
    answer: 0,
    explanation: "EC2 is only one compute service; others may be chosen based on control level, application type, workload, or environment."
  },
  // ── Three ways to interact ──
  {
    question: "What are the three main ways to create and manage resources in the AWS Cloud?",
    choices: [
      "Email, phone, and chat",
      "IaaS, PaaS, and SaaS",
      "AWS Management Console, AWS CLI, and Software Development Kits (SDKs)",
      "Regions, Availability Zones, and edge locations"
    ],
    answer: 2,
    explanation: "AWS can be accessed through the Management Console, the Command Line Interface, and SDKs."
  },
  {
    question: "Which way to interact with AWS is a graphical interface used through menus, forms, and visual controls?",
    choices: ["AWS CLI", "AWS Management Console", "AWS SDK for Python", "REST-like API calls"],
    answer: 1,
    explanation: "The AWS Management Console is the easy-to-use graphical interface that gives access to most AWS features."
  },
  {
    question: "Which statement about the AWS Management Console is TRUE according to the handout?",
    choices: [
      "It is only available on Linux",
      "It requires writing Java code",
      "It cannot be used to create resources",
      "Newly introduced features may not have all their capabilities in the console when first released"
    ],
    answer: 3,
    explanation: "New AWS features may not immediately have all their capabilities available in the console."
  },
  {
    question: "Which way to interact with AWS provides utilities to work with services through individual commands or scripts?",
    choices: ["AWS Command Line Interface (AWS CLI)", "AWS Management Console", "AWS Trusted Advisor", "AWS CAF"],
    answer: 0,
    explanation: "The AWS CLI lets users interact with AWS through discrete commands or scripts."
  },
  {
    question: "On which operating systems can the AWS CLI be used, according to the handout?",
    choices: ["Windows only", "macOS only", "Linux, macOS, and Microsoft Windows", "Android and iOS"],
    answer: 2,
    explanation: "The AWS CLI can be used on Linux, macOS, and Microsoft Windows."
  },
  {
    question: "An administrator needs to automate a task that is repeated every day without relying on a graphical interface. Which AWS interaction method is most useful?",
    choices: ["AWS Management Console", "AWS CLI", "AWS Support Concierge", "AWS Pricing Calculator"],
    answer: 1,
    explanation: "The AWS CLI is useful for automating repeated tasks and managing resources without a graphical interface."
  },
  {
    question: "Which way to interact with AWS lets developers access services directly from their code in languages such as Java and Python?",
    choices: ["AWS Management Console", "AWS CLI", "Amazon VPC", "Software Development Kits (SDKs)"],
    answer: 3,
    explanation: "AWS SDKs provide packages to access AWS services directly through programming languages like Java and Python."
  },
  {
    question: "A developer wants to integrate AWS services into an existing application and write programs that deploy and monitor complex cloud systems. Which method fits best?",
    choices: ["Software Development Kits (SDKs)", "AWS Management Console", "Web-based email", "AWS Billing Dashboard"],
    answer: 0,
    explanation: "SDKs make it possible to integrate AWS into existing applications and manage complex systems through code."
  },
  {
    question: "What do the Management Console, AWS CLI, and SDKs all use as their foundation?",
    choices: ["A shared physical server", "A common XML spreadsheet", "A common REST-like API", "A dedicated private network"],
    answer: 2,
    explanation: "All three methods use a common REST-like API that serves as the foundation of AWS."
  },
  // ── AWS CAF ──
  {
    question: "Adopting cloud technologies involves aligning which three elements, according to the handout?",
    choices: [
      "Compute, storage, and networking",
      "People, processes, and technology",
      "Regions, Availability Zones, and data centers",
      "Cost, speed, and reach"
    ],
    answer: 1,
    explanation: "Organizations must align people, processes, and technology; these three must work together for a successful migration."
  },
  {
    question: "What is the AWS Cloud Adoption Framework (AWS CAF)?",
    choices: [
      "A billing tool for estimating monthly costs",
      "A security service that blocks DDoS attacks",
      "A command-line tool for managing resources",
      "A framework of guidance and best practices for a comprehensive approach to cloud adoption across the organization and IT lifecycle"
    ],
    answer: 3,
    explanation: "AWS CAF provides guidance and best practices to help organizations build a comprehensive approach to cloud computing."
  },
  {
    question: "How does the AWS CAF accelerate successful cloud adoption?",
    choices: [
      "By helping organizations identify gaps in their skills and processes before implementing cloud solutions",
      "By giving free compute hours",
      "By automatically migrating all servers",
      "By replacing the need for business leaders"
    ],
    answer: 0,
    explanation: "Its purpose is to accelerate cloud adoption by identifying gaps in skills and processes first."
  },
  {
    question: "Under the AWS CAF, business and technology leaders need to understand the current environment, define the desired future state, and ________.",
    choices: [
      "buy new hardware",
      "cancel existing contracts",
      "establish the transition required to reach the target state",
      "choose a single Region"
    ],
    answer: 2,
    explanation: "Leaders understand the current state, define the target state, and establish the transition between them."
  },
  {
    question: "Into how many perspectives does the AWS CAF organize its guidance?",
    choices: ["Three (3)", "Six (6)", "Four (4)", "Eight (8)"],
    answer: 1,
    explanation: "The AWS CAF groups guidance into six core perspectives: Business, People, Governance, Platform, Security, and Operations."
  },
  {
    question: "In the AWS CAF, each perspective consists of a set of ________ that represent responsibilities owned or managed by different stakeholders.",
    choices: ["Regions", "invoices", "service models", "capabilities"],
    answer: 3,
    explanation: "Each perspective is made of capabilities representing responsibilities owned or managed by stakeholders."
  },
  {
    question: "Which AWS CAF perspectives primarily focus on BUSINESS capabilities?",
    choices: [
      "Business, People, and Governance",
      "Platform, Security, and Operations",
      "Business, Platform, and Security",
      "People, Operations, and Governance"
    ],
    answer: 0,
    explanation: "Business, People, and Governance focus on business capabilities; Platform, Security, and Operations are technical."
  },
  {
    question: "Which AWS CAF perspectives primarily focus on TECHNICAL capabilities?",
    choices: [
      "Business, People, and Governance",
      "People, Platform, and Business",
      "Platform, Security, and Operations",
      "Governance, Security, and Business"
    ],
    answer: 2,
    explanation: "Platform, Security, and Operations focus on the technical capabilities needed for cloud adoption."
  },
  {
    question: "Which of the following is NOT one of the six AWS CAF perspectives?",
    choices: ["Governance", "Finance", "Platform", "Operations"],
    answer: 1,
    explanation: "The six are Business, People, Governance, Platform, Security, and Operations. IT finance is a capability under Business, not a perspective."
  },
  {
    question: "Which AWS CAF perspective focuses on ensuring that IT supports business objectives and that IT investments produce measurable business results?",
    choices: ["People", "Operations", "Platform", "Business"],
    answer: 3,
    explanation: "The Business Perspective aligns IT investments with business needs and measurable results."
  },
  {
    question: "IT finance, IT strategy, benefits realization, and business risk management are capabilities of which AWS CAF perspective?",
    choices: ["Business", "Governance", "Security", "People"],
    answer: 0,
    explanation: "These four are the capability areas of the Business Perspective."
  },
  {
    question: "Business managers, finance managers, budget owners, and strategy stakeholders are the main stakeholders of which AWS CAF perspective?",
    choices: ["Governance", "Platform", "Business", "Operations"],
    answer: 2,
    explanation: "These stakeholders use the Business Perspective to build a business case and align business and IT strategies."
  },
  {
    question: "Stakeholders of the Business Perspective use the AWS CAF mainly to ________.",
    choices: [
      "Define operational procedures",
      "Develop a strong business case for cloud adoption and prioritize cloud initiatives",
      "Select and implement security controls",
      "Provision compute and storage"
    ],
    answer: 1,
    explanation: "They build a business case, prioritize cloud initiatives, and keep business and IT strategies aligned."
  },
  {
    question: "Which AWS CAF perspective emphasizes preparing the workforce with the knowledge, skills, and organizational support for cloud adoption?",
    choices: ["Governance", "Security", "Platform", "People"],
    answer: 3,
    explanation: "The People Perspective prepares employees for new technologies and ways of working."
  },
  {
    question: "Resource management, incentive management, career management, training management, and organizational change management belong to which AWS CAF perspective?",
    choices: ["People", "Business", "Operations", "Governance"],
    answer: 0,
    explanation: "These are the five capability areas of the People Perspective."
  },
  {
    question: "Human resource managers, staffing managers, and people managers are stakeholders of which AWS CAF perspective?",
    choices: ["Business", "Operations", "People", "Security"],
    answer: 2,
    explanation: "They use the People Perspective to evaluate structures, find skills gaps, and prioritize training and change."
  },
  {
    question: "An HR manager wants to identify skills gaps and prioritize training to build a more agile workforce before moving to the cloud. Which AWS CAF perspective applies?",
    choices: ["Platform", "People", "Governance", "Security"],
    answer: 1,
    explanation: "The People Perspective helps identify skills gaps and prioritize training and organizational changes."
  },
  {
    question: "Which AWS CAF perspective focuses on ensuring organizational skills and processes align IT strategies with business goals, maximizing IT value while minimizing business risk?",
    choices: ["Business", "Platform", "Operations", "Governance"],
    answer: 3,
    explanation: "The Governance Perspective aligns IT strategy with business goals through effective governance practices."
  },
  {
    question: "Portfolio management, program and project management, business performance measurement, and license management are capabilities of which AWS CAF perspective?",
    choices: ["Governance", "Business", "People", "Operations"],
    answer: 0,
    explanation: "These four capability areas belong to the Governance Perspective."
  },
  {
    question: "The CIO, program managers, enterprise architects, business analysts, and portfolio managers are stakeholders of which AWS CAF perspective?",
    choices: ["Platform", "Security", "Governance", "Business"],
    answer: 2,
    explanation: "These stakeholders use the Governance Perspective to maximize IT value and minimize business risk."
  },
  {
    question: "Which AWS CAF perspective focuses on designing, implementing, and managing cloud infrastructure?",
    choices: ["Operations", "Platform", "Governance", "People"],
    answer: 1,
    explanation: "The Platform Perspective covers designing, implementing, and managing cloud infrastructure."
  },
  {
    question: "Compute, network, storage, and database provisioning, systems and solution architecture, and application development are capabilities of which AWS CAF perspective?",
    choices: ["Operations", "Security", "Business", "Platform"],
    answer: 3,
    explanation: "These capability areas belong to the Platform Perspective."
  },
  {
    question: "The CTO, IT managers, and solutions architects are the primary stakeholders of which AWS CAF perspective?",
    choices: ["Platform", "Governance", "Operations", "Security"],
    answer: 0,
    explanation: "They use the Platform Perspective to define the target cloud architecture and migrate workloads to AWS."
  },
  {
    question: "A solutions architect needs to define the target cloud architecture and migrate on-premises workloads to AWS. Which AWS CAF perspective applies?",
    choices: ["People", "Business", "Platform", "Operations"],
    answer: 2,
    explanation: "Defining target architecture and migrating workloads is guidance from the Platform Perspective."
  },
  {
    question: "Identity and access management, detective controls, infrastructure security, data protection, and incident response are capabilities of which AWS CAF perspective?",
    choices: ["Governance", "Security", "Operations", "Platform"],
    answer: 1,
    explanation: "These five capability areas belong to the Security Perspective."
  },
  {
    question: "The CISO, IT security managers, and IT security analysts are stakeholders of which AWS CAF perspective?",
    choices: ["Operations", "Governance", "Platform", "Security"],
    answer: 3,
    explanation: "They use the Security Perspective to select and implement security controls."
  },
  {
    question: "Security Perspective stakeholders select and implement controls that meet security requirements while maintaining which qualities?",
    choices: [
      "Visibility, auditability, control, and agility",
      "Speed, price, size, and color",
      "Latency, bandwidth, throughput, and jitter",
      "Revenue, profit, margin, and growth"
    ],
    answer: 0,
    explanation: "Security controls should support requirements while maintaining visibility, auditability, control, and agility."
  },
  {
    question: "Which AWS CAF perspective focuses on supporting day-to-day operations after cloud solutions have been implemented?",
    choices: ["Platform", "People", "Operations", "Business"],
    answer: 2,
    explanation: "The Operations Perspective supports ongoing, day-to-day operations of cloud environments."
  },
  {
    question: "Service monitoring, application performance monitoring, resource inventory management, release and change management, reporting and analytics, business continuity and disaster recovery, and IT service catalog management belong to which perspective?",
    choices: ["Governance", "Operations", "Security", "Platform"],
    answer: 1,
    explanation: "These seven capability areas belong to the Operations Perspective."
  },
  {
    question: "IT operations managers and IT support managers are stakeholders of which AWS CAF perspective?",
    choices: ["Security", "Business", "People", "Operations"],
    answer: 3,
    explanation: "They use the Operations Perspective to define procedures, find process improvements, and plan training."
  },
  {
    question: "Business continuity and disaster recovery is a capability under which AWS CAF perspective?",
    choices: ["Operations", "Security", "Platform", "Governance"],
    answer: 0,
    explanation: "Business continuity and disaster recovery is listed under the Operations Perspective."
  },
  {
    question: "License management is a capability under which AWS CAF perspective?",
    choices: ["Business", "Operations", "Governance", "People"],
    answer: 2,
    explanation: "License management is part of the Governance Perspective with portfolio, program/project management, and business performance measurement."
  },
  {
    question: "Incident response is a capability under which AWS CAF perspective?",
    choices: ["Operations", "Security", "Governance", "People"],
    answer: 1,
    explanation: "Incident response is part of the Security Perspective."
  },
  {
    question: "Benefits realization is a capability under which AWS CAF perspective?",
    choices: ["Governance", "Platform", "People", "Business"],
    answer: 3,
    explanation: "Benefits realization belongs to the Business Perspective with IT finance, IT strategy, and business risk management."
  },
  {
    question: "Application development is a capability under which AWS CAF perspective?",
    choices: ["Platform", "Operations", "People", "Business"],
    answer: 0,
    explanation: "Application development is part of the Platform Perspective."
  },
  {
    question: "Incentive management is a capability under which AWS CAF perspective?",
    choices: ["Business", "Governance", "People", "Operations"],
    answer: 2,
    explanation: "Incentive management is one of the People Perspective's capability areas."
  },
  // ── Lab 1 ──
  {
    question: "In Laboratory Exercise 1, the startup company in the scenario plans to launch what?",
    choices: ["A mobile game", "An online shopping website", "A video streaming service", "A hospital records system"],
    answer: 1,
    explanation: "The scenario is a startup planning to launch an online shopping website that wants to understand cloud computing first."
  },
  {
    question: "What output must students create in Laboratory Exercise 1 (Cloud Computing for a Startup)?",
    choices: ["A cost estimate PDF", "A VPC screenshot report", "A recorded presentation video", "An infographic"],
    answer: 3,
    explanation: "Students create an infographic presenting cloud concepts and advantages for a startup, using an online design tool without generative AI."
  }
]);
