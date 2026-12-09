// Prelims · Network Technology 2 · 02 Handout 1 – Cloud Economics and Billing
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-02", [
  // ── Fundamentals of pricing ──
  {
    question: "AWS pricing is based on what kind of model?",
    choices: [
      "A utility-style model in which customers pay for the resources they consume",
      "A flat yearly subscription for all services",
      "A one-time purchase of lifetime access",
      "An auction model where the highest bidder gets resources"
    ],
    answer: 0,
    explanation: "AWS uses a utility-style model: customers pay for the resources they consume, like electricity or water."
  },
  {
    question: "Which of the following does NOT affect the specific amount a customer pays for an AWS service, according to the handout?",
    choices: ["The service used", "The configuration chosen", "The customer's company logo", "The pricing option selected"],
    answer: 2,
    explanation: "The amount depends on the service, configuration, usage level, and pricing option selected."
  },
  {
    question: "What are the three fundamental drivers that commonly influence cloud costs?",
    choices: [
      "Users, passwords, and roles",
      "Compute, storage, and outbound data transfer",
      "Regions, Availability Zones, and edge locations",
      "Support, training, and licenses"
    ],
    answer: 1,
    explanation: "The three fundamental cost drivers are compute, storage, and outbound data transfer."
  },
  {
    question: "How is compute typically charged?",
    choices: [
      "Per gigabyte stored",
      "Per user account",
      "Per API call only",
      "By the hour or second, depending on the service and instance type"
    ],
    answer: 3,
    explanation: "Compute is charged by the hour or second, depending on the service and instance type."
  },
  {
    question: "How is storage typically charged?",
    choices: [
      "According to the amount of data stored, usually per gigabyte",
      "By the number of users who view the data",
      "By the hour the storage device is powered on",
      "A flat fee regardless of size"
    ],
    answer: 0,
    explanation: "Storage is typically charged by the amount of data stored, usually per gigabyte."
  },
  {
    question: "Which statement about data transfer pricing is correct?",
    choices: [
      "Both inbound and outbound transfer are always free",
      "Inbound transfer is charged per gigabyte while outbound is free",
      "Inbound transfer is generally free, while outbound transfer is commonly charged per gigabyte",
      "Data transfer is charged per hour"
    ],
    answer: 2,
    explanation: "Inbound data transfer is generally free; outbound transfer is commonly charged per GB and aggregated across services."
  },
  {
    question: "Outbound data transfer charges are commonly charged per gigabyte and ________.",
    choices: [
      "billed separately for every single file",
      "aggregated across services",
      "waived after the first month",
      "paid only by the receiver"
    ],
    answer: 1,
    explanation: "Outbound data transfer is commonly charged per GB and aggregated across services."
  },
  {
    question: "What does the handout say about data transfer between services in the same Region?",
    choices: [
      "It is always the most expensive kind of transfer",
      "It is never allowed",
      "It is charged per hour",
      "It is often free, but exceptions may apply"
    ],
    answer: 3,
    explanation: "Transfer between services in the same Region is often free, but exceptions may apply."
  },
  {
    question: "Because pricing rules differ among services and locations, what should customers do before deploying a solution?",
    choices: [
      "Verify current rates",
      "Buy all resources upfront",
      "Contact a hardware vendor",
      "Sign a three-year contract"
    ],
    answer: 0,
    explanation: "Customers should verify current rates because pricing rules differ by service and location."
  },
  {
    question: "A company uploads large files into AWS and later sends large reports out to users on the internet. Which part of the data movement is commonly charged?",
    choices: [
      "The upload into AWS (inbound)",
      "Neither direction",
      "The reports sent out of AWS (outbound)",
      "Only transfers inside the same Region"
    ],
    answer: 2,
    explanation: "Inbound transfer is generally free; outbound transfer is commonly charged per gigabyte."
  },
  // ── Pricing philosophy ──
  {
    question: "The AWS pricing philosophy is built around which idea?",
    choices: ["Long-term lock-in", "Flexibility", "Fixed annual budgets", "Hardware ownership"],
    answer: 1,
    explanation: "The philosophy is built around flexibility: start or stop services when needed with no long-term contracts for on-demand resources."
  },
  {
    question: "Under the AWS pricing philosophy, are customers required to enter long-term contracts for on-demand resources?",
    choices: [
      "Yes, at least one year",
      "Yes, at least three years",
      "Only for storage services",
      "No; they can start or stop using services when needed"
    ],
    answer: 3,
    explanation: "Customers can start or stop on-demand services without long-term contracts."
  },
  {
    question: "Which set correctly lists the four principles of the AWS pricing philosophy?",
    choices: [
      "Pay for what you use, pay less when you reserve, pay less when you use more, pay even less as AWS grows",
      "Pay upfront, pay monthly, pay yearly, pay never",
      "Compute, storage, data transfer, support",
      "Basic, Developer, Business, Enterprise"
    ],
    answer: 0,
    explanation: "The four principles are pay for what you use, pay less when you reserve, pay less when you use more, and pay even less as AWS grows."
  },
  {
    question: "Which of the following is NOT one of the four AWS pricing philosophy principles?",
    choices: [
      "Pay for what you use",
      "Pay less when you use more",
      "Pay more when you scale down",
      "Pay even less as AWS grows"
    ],
    answer: 2,
    explanation: "\"Pay more when you scale down\" is not a principle. The four are: pay for what you use, reserve, use more, and as AWS grows."
  },
  {
    question: "Which pricing principle reduces the need for large upfront spending on servers, licenses, and facilities, letting organizations redirect resources to innovation?",
    choices: ["Pay less when you reserve", "Pay for what you use", "Pay even less as AWS grows", "Custom pricing"],
    answer: 1,
    explanation: "Pay for what you use means paying only for consumed services, freeing resources for innovation and development."
  },
  {
    question: "Under \"pay for what you use,\" why does spending align with actual usage?",
    choices: [
      "Because prices never change",
      "Because all resources are reserved for three years",
      "Because support plans are included",
      "Because resources are used only as long as needed and discontinued when no longer required"
    ],
    answer: 3,
    explanation: "Services are on demand, so they are used as long as needed and stopped when not required."
  },
  {
    question: "Which pricing principle lets customers commit to selected capacity in exchange for a lower price than equivalent on-demand usage?",
    choices: ["Pay less when you reserve", "Pay for what you use", "Pay less when you use more", "Pay even less as AWS grows"],
    answer: 0,
    explanation: "Pay less when you reserve: reserving capacity (such as Reserved Instances) gives a lower price than on-demand."
  },
  {
    question: "For Reserved Instances, how does the upfront payment relate to the discount?",
    choices: [
      "A smaller upfront payment gives a bigger discount",
      "The discount is the same no matter what is paid upfront",
      "A larger upfront payment generally gives a greater discount",
      "Upfront payments remove all discounts"
    ],
    answer: 2,
    explanation: "A larger upfront payment generally gives a greater discount; less or no upfront gives a smaller discount but preserves capital."
  },
  {
    question: "What does AURI stand for?",
    choices: [
      "Automatic Usage Reserved Instance",
      "All Upfront Reserved Instance",
      "Annual Upfront Regional Instance",
      "All Usage Reporting Interface"
    ],
    answer: 1,
    explanation: "AURI = All Upfront Reserved Instance: largest upfront payment and generally the largest discount."
  },
  {
    question: "Which Reserved Instance option has the largest upfront payment and generally the largest discount?",
    choices: [
      "No Upfront Reserved Instance (NURI)",
      "Partial Upfront Reserved Instance (PURI)",
      "On-Demand Instance",
      "All Upfront Reserved Instance (AURI)"
    ],
    answer: 3,
    explanation: "AURI requires the largest upfront payment and generally provides the largest discount."
  },
  {
    question: "Which Reserved Instance option has part of the cost paid upfront, with a lower discount than AURI?",
    choices: [
      "Partial Upfront Reserved Instance (PURI)",
      "No Upfront Reserved Instance (NURI)",
      "All Upfront Reserved Instance (AURI)",
      "Custom pricing"
    ],
    answer: 0,
    explanation: "PURI pays part of the cost upfront and receives a lower discount than AURI."
  },
  {
    question: "Which Reserved Instance option requires no upfront payment and gives a smaller discount than the other reserved options?",
    choices: ["AURI", "PURI", "NURI", "Free Tier"],
    answer: 2,
    explanation: "NURI (No Upfront Reserved Instance) has no upfront payment and the smallest discount among reserved options."
  },
  {
    question: "A company wants a Reserved Instance discount but must keep as much cash as possible for other projects. Which option fits best?",
    choices: ["AURI", "NURI", "PURI", "Paying all costs for three years upfront"],
    answer: 1,
    explanation: "NURI requires no upfront payment, preserving the most capital for other projects, at the cost of a smaller discount."
  },
  {
    question: "Arrange the Reserved Instance options from LARGEST to SMALLEST discount.",
    choices: ["NURI, PURI, AURI", "PURI, AURI, NURI", "NURI, AURI, PURI", "AURI, PURI, NURI"],
    answer: 3,
    explanation: "All Upfront gives the largest discount, then Partial Upfront, then No Upfront."
  },
  {
    question: "Besides savings, what other benefit does reserved capacity provide, according to the handout?",
    choices: [
      "More predictable budgets and support for policies that require longer-term commitments",
      "Free data transfer to all Regions",
      "Automatic access to Enterprise Support",
      "Unlimited Free Tier usage"
    ],
    answer: 0,
    explanation: "Reserved capacity helps manage budgets more predictably and supports long-term commitment policies."
  },
  {
    question: "Which pricing principle uses volume-based discounts, where the cost per unit decreases as usage increases?",
    choices: ["Pay for what you use", "Pay less when you reserve", "Pay less when you use more", "Custom pricing"],
    answer: 2,
    explanation: "Pay less when you use more: tiered pricing lowers the cost per unit as usage grows."
  },
  {
    question: "Under tiered pricing, what happens to the cost per unit as usage increases?",
    choices: ["It increases", "It decreases", "It stays fixed", "It becomes free after one unit"],
    answer: 1,
    explanation: "Under tiered pricing, the cost per unit decreases as usage increases."
  },
  {
    question: "Under \"pay less when you use more,\" storage services may offer several options based on what?",
    choices: [
      "The customer's country of citizenship",
      "The number of employees",
      "The color of the console theme",
      "Access frequency and performance requirements"
    ],
    answer: 3,
    explanation: "Storage options based on access frequency and performance let customers balance cost, performance, security, and durability."
  },
  {
    question: "Which pricing principle reflects savings from AWS's economies of scale being passed to customers as lower prices or higher-performing resources at no extra charge?",
    choices: ["Pay even less as AWS grows", "Pay less when you reserve", "Pay for what you use", "AWS Free Tier"],
    answer: 0,
    explanation: "As AWS grows and becomes more efficient, savings may be passed on through lower prices or better resources at no extra charge."
  },
  {
    question: "Under \"pay even less as AWS grows,\" in what two ways may savings be passed on to customers?",
    choices: [
      "Free support and free training",
      "Cash refunds and gift cards",
      "Lower prices, or higher-performing resources replacing earlier ones without additional charge",
      "Longer contracts and bigger penalties"
    ],
    answer: 2,
    explanation: "Savings may come as lower prices or as higher-performing resources that replace earlier ones at no additional charge."
  },
  {
    question: "For whom is custom pricing made available?",
    choices: [
      "Every new AWS account",
      "High-volume projects with unique technical or business needs",
      "Students in their first year",
      "Customers on the Basic Support plan only"
    ],
    answer: 1,
    explanation: "Custom pricing is for high-volume projects with unique technical or business needs that standard pricing does not meet."
  },
  {
    question: "What is the purpose of the AWS Free Tier?",
    choices: [
      "To give unlimited free use of every AWS service",
      "To provide free Enterprise Support",
      "To replace Reserved Instances",
      "To give new customers hands-on experience with selected services and usage levels"
    ],
    answer: 3,
    explanation: "The Free Tier lets new customers gain hands-on experience with eligible services within specified limits."
  },
  {
    question: "What happens when Free Tier usage goes beyond the specified limits?",
    choices: [
      "Usage beyond the limits may result in charges",
      "The account is permanently closed",
      "AWS automatically blocks all services",
      "Nothing; there are no limits"
    ],
    answer: 0,
    explanation: "Usage beyond the limits may result in charges, so customers must monitor consumption and understand each offer's conditions."
  },
  {
    question: "Which of the following is listed as an AWS service with NO additional charge?",
    choices: ["Amazon EC2", "Amazon S3", "AWS Identity and Access Management (IAM)", "Amazon RDS"],
    answer: 2,
    explanation: "IAM is listed with Amazon VPC, Elastic Beanstalk, CloudFormation, automatic scaling, OpsWorks, and consolidated billing."
  },
  {
    question: "Which of the following is NOT listed in the handout as a service with no additional charge?",
    choices: ["Amazon VPC", "Amazon Redshift", "AWS CloudFormation", "Consolidated billing"],
    answer: 1,
    explanation: "The no-charge list is VPC, IAM, Elastic Beanstalk, CloudFormation, automatic scaling, OpsWorks, and consolidated billing. Redshift is not on it."
  },
  {
    question: "Which group is entirely made of services listed as having no additional charge?",
    choices: [
      "Amazon EC2, Amazon S3, Amazon RDS",
      "AWS Lambda, Amazon Redshift, Amazon Athena",
      "AWS Shield, AWS KMS, Amazon Cognito",
      "AWS Elastic Beanstalk, AWS OpsWorks, automatic scaling"
    ],
    answer: 3,
    explanation: "Elastic Beanstalk, OpsWorks, and automatic scaling are all on the no-additional-charge list."
  },
  {
    question: "There is no separate charge for automatic scaling. What still costs money?",
    choices: [
      "The additional compute instances launched by the scaling service",
      "Nothing at all",
      "Only the IAM users who configured it",
      "Only inbound data transfer"
    ],
    answer: 0,
    explanation: "Resources created or managed by no-charge services are still billable, such as the extra instances automatic scaling launches."
  },
  {
    question: "Why must customers still monitor costs when using services with no additional charge?",
    choices: [
      "Because those services become paid after one day",
      "Because AWS charges a penalty for using them",
      "Because the resources created or managed through them may still incur costs",
      "Because they require Enterprise Support"
    ],
    answer: 2,
    explanation: "The services themselves are free, but the resources they create or manage may still incur charges."
  },
  // ── TCO ──
  {
    question: "Which statement describes on-premises infrastructure in the cost-model comparison?",
    choices: [
      "Uses consumption-based costs and avoids large upfront expenses",
      "Requires purchases of equipment, software, licenses, facilities, and maintenance, with fixed capital expenses and long planning cycles",
      "Uses infrastructure built and maintained by the provider",
      "Lets organizations use self-service infrastructure"
    ],
    answer: 1,
    explanation: "On-premises requires buying equipment, software, licenses, facilities, and maintenance, with fixed CapEx and long planning cycles."
  },
  {
    question: "Which statement describes cloud infrastructure in the cost-model comparison?",
    choices: [
      "Scaling down never reduces costs",
      "The organization must refresh physical resources",
      "It requires long planning cycles and fixed capital expenses",
      "It uses consumption-based costs and resources can be increased or reduced easily according to demand"
    ],
    answer: 3,
    explanation: "Cloud uses provider-built infrastructure, consumption-based costs, and easy scaling, letting organizations focus on applications."
  },
  {
    question: "In the on-premises cost model, what may happen when an organization scales DOWN?",
    choices: [
      "Scaling down may not reduce fixed costs",
      "Costs drop to zero immediately",
      "The provider refunds the hardware",
      "Data transfer becomes free"
    ],
    answer: 0,
    explanation: "On-premises scaling up may be costly and slow, and scaling down may not reduce fixed costs."
  },
  {
    question: "What is Total Cost of Ownership (TCO)?",
    choices: [
      "The price on a server's invoice",
      "The monthly cloud bill only",
      "A financial estimate that identifies the direct and indirect costs of a product, system, or infrastructure environment",
      "The total number of AWS accounts in an organization"
    ],
    answer: 2,
    explanation: "TCO is a financial estimate of direct and indirect costs: the purchase or service cost plus operating, administering, maintaining, and supporting it."
  },
  {
    question: "Besides the purchase or service cost, what does TCO include?",
    choices: [
      "Only the marketing budget",
      "The costs of operating, administering, maintaining, and supporting the solution",
      "Only the cost of electricity",
      "Employee salaries in unrelated departments"
    ],
    answer: 1,
    explanation: "TCO = purchase or service cost + the costs to operate, administer, maintain, and support the solution."
  },
  {
    question: "For what purposes do organizations use a TCO comparison?",
    choices: [
      "Choosing an office location",
      "Hiring sales staff",
      "Designing a company logo",
      "Budgeting and building a business case for migration or another deployment decision"
    ],
    answer: 3,
    explanation: "TCO comparisons support budgeting and building a business case for migration or other deployment decisions."
  },
  {
    question: "A TCO analysis can compare an entire on-premises environment OR ________ with an equivalent cloud solution.",
    choices: ["a specific workload", "a single employee", "a support plan", "a pricing principle"],
    answer: 0,
    explanation: "TCO can compare a whole on-premises environment or a specific workload with an equivalent cloud solution."
  },
  {
    question: "Server hardware, rack chassis, power distribution units, switches, operating systems, and virtualization licenses fall under which TCO cost area?",
    choices: ["Storage costs", "IT labor costs", "Server costs", "Network costs"],
    answer: 2,
    explanation: "These are server costs, along with maintenance and facilities."
  },
  {
    question: "Storage disks, storage networks or switches, storage administration, power, cooling, and space fall under which TCO cost area?",
    choices: ["Server costs", "Storage costs", "Network costs", "IT labor costs"],
    answer: 1,
    explanation: "These items are listed under storage costs."
  },
  {
    question: "LAN switches, load balancers, bandwidth, and network administration fall under which TCO cost area?",
    choices: ["Server costs", "Storage costs", "IT labor costs", "Network costs"],
    answer: 3,
    explanation: "These are network costs, together with facilities, power, cooling, and space."
  },
  {
    question: "Server, storage, network, security, application, and operations administration fall under which TCO cost area?",
    choices: ["IT labor costs", "Server costs", "Network costs", "Storage costs"],
    answer: 0,
    explanation: "Administration work across servers, storage, network, security, applications, and operations is IT labor cost."
  },
  {
    question: "How many TCO cost areas are listed in the handout's TCO considerations table?",
    choices: ["Two (2)", "Three (3)", "Four (4)", "Six (6)"],
    answer: 2,
    explanation: "Four: server costs, storage costs, network costs, and IT labor costs."
  },
  {
    question: "Which are examples of DIRECT costs in a TCO comparison?",
    choices: [
      "Taxes and hard-to-isolate expenses",
      "Power, floor space, hardware, software, and operations",
      "Supporting network infrastructure and upgrades",
      "Administrative work and security overhead"
    ],
    answer: 1,
    explanation: "Direct costs are visible expenses such as power, floor space, hardware, software, and operations."
  },
  {
    question: "Which are examples of INDIRECT costs in a TCO comparison?",
    choices: [
      "Power and floor space",
      "Hardware and software purchases",
      "The monthly cloud invoice",
      "Supporting infrastructure, administrative work, upgrades, maintenance, security, and taxes"
    ],
    answer: 3,
    explanation: "Indirect costs include supporting infrastructure, administration, upgrades, maintenance, security, taxes, and other hard-to-isolate expenses."
  },
  {
    question: "What must an accurate TCO comparison consider?",
    choices: [
      "Both direct and indirect costs",
      "Only direct costs",
      "Only indirect costs",
      "Only the hardware price"
    ],
    answer: 0,
    explanation: "An accurate comparison considers both direct and indirect costs."
  },
  {
    question: "Taxes are classified as which type of cost in a TCO analysis?",
    choices: ["Direct cost", "Hard benefit", "Indirect cost", "Soft benefit"],
    answer: 2,
    explanation: "Taxes are listed among indirect costs, which are often difficult to isolate."
  },
  // ── Pricing Calculator ──
  {
    question: "What is the AWS Pricing Calculator?",
    choices: [
      "A tool that pays AWS bills automatically",
      "A planning tool used to estimate the monthly cost of a proposed AWS solution",
      "A service that blocks spending above a limit",
      "A support plan for billing questions"
    ],
    answer: 1,
    explanation: "AWS Pricing Calculator estimates the monthly cost of a proposed solution before it is built."
  },
  {
    question: "Which of the following is NOT something the AWS Pricing Calculator lets you do?",
    choices: [
      "Model a solution before resources are deployed",
      "Compare configurations, instance types, and contract terms",
      "Organize services into named groups",
      "Record user API activity for auditing"
    ],
    answer: 3,
    explanation: "Recording API activity is CloudTrail's job. The calculator estimates costs, finds savings, models solutions, explores calculations, compares options, and groups services."
  },
  {
    question: "In the AWS Pricing Calculator, services can be organized into named groups based on what?",
    choices: [
      "Departments, cost centers, products, or architectures",
      "Employee birthdays",
      "Availability Zone names only",
      "Support plan tiers"
    ],
    answer: 0,
    explanation: "Services can be grouped by departments, cost centers, products, or architectures."
  },
  {
    question: "Which three figures does a Pricing Calculator estimate commonly display?",
    choices: [
      "Number of users, number of Regions, number of AZs",
      "Daily cost, hourly cost, per-second cost",
      "Total for the first 12 months, total upfront payment, and estimated monthly cost",
      "Direct costs, indirect costs, taxes"
    ],
    answer: 2,
    explanation: "An estimate shows the first-12-months total, total upfront, and estimated monthly cost."
  },
  {
    question: "A startup wants to know how much a proposed AWS architecture will cost per month BEFORE building it. Which tool should it use?",
    choices: ["AWS Cost Explorer", "AWS Pricing Calculator", "AWS Cost and Usage Reports", "AWS Billing Dashboard"],
    answer: 1,
    explanation: "The Pricing Calculator models a solution before deployment; Cost Explorer and billing tools analyze actual usage."
  },
  // ── Hard and soft benefits ──
  {
    question: "To understand the broader value of cloud adoption beyond TCO, organizations may examine ________.",
    choices: ["their logo design", "service control policies", "edge locations", "return on investment (ROI), including hard and soft benefits"],
    answer: 3,
    explanation: "TCO describes financial cost; ROI with hard and soft benefits shows the broader value."
  },
  {
    question: "What are hard benefits?",
    choices: [
      "Direct and visible savings or efficiency improvements",
      "Benefits that are difficult to quantify",
      "Benefits that only apply to hardware vendors",
      "Penalties for early contract termination"
    ],
    answer: 0,
    explanation: "Hard benefits are direct, visible savings such as reduced spending on compute, storage, networking, and security."
  },
  {
    question: "What are soft benefits?",
    choices: [
      "Discounts from Reserved Instances",
      "Free Tier usage",
      "Benefits that are harder to quantify but create value through speed, flexibility, productivity, and better service",
      "Refunds for unused services"
    ],
    answer: 2,
    explanation: "Soft benefits are harder to quantify but may create substantial value through speed, flexibility, productivity, and service delivery."
  },
  {
    question: "Which of the following is a HARD benefit?",
    choices: [
      "Increased developer productivity",
      "Reduced hardware and software purchases",
      "Improved customer satisfaction",
      "More agile business processes"
    ],
    answer: 1,
    explanation: "Reduced hardware and software purchases is a direct, visible saving, so it is a hard benefit."
  },
  {
    question: "Which of the following is a SOFT benefit?",
    choices: [
      "Reduced spending on compute and storage",
      "Reduced backup and disaster recovery costs",
      "Reduced need for routine operations work",
      "Reuse of existing services and applications"
    ],
    answer: 3,
    explanation: "Reuse of services, developer productivity, customer satisfaction, agility, and global reach are soft benefits."
  },
  {
    question: "Improved customer satisfaction and increased global reach are examples of what?",
    choices: ["Soft benefits", "Hard benefits", "Direct costs", "Indirect costs"],
    answer: 0,
    explanation: "Both are listed as soft benefits: valuable but harder to quantify."
  },
  {
    question: "Reduced operational, backup, and disaster recovery costs are an example of what?",
    choices: ["Soft benefit", "Indirect cost", "Hard benefit", "Custom pricing"],
    answer: 2,
    explanation: "These are direct, visible savings, so they are hard benefits."
  },
  // ── AWS Organizations ──
  {
    question: "What is AWS Organizations?",
    choices: [
      "A paid consulting service for migrating workloads",
      "A free account management service that consolidates multiple accounts into an organization for central management",
      "A tool that estimates monthly costs",
      "A support plan with a Technical Account Manager"
    ],
    answer: 1,
    explanation: "AWS Organizations is free and lets customers consolidate multiple accounts and manage them centrally."
  },
  {
    question: "Which of the following does AWS Organizations NOT support, according to the handout?",
    choices: [
      "Policy-based controls",
      "Automated account creation",
      "Consolidated billing",
      "Delivering content through edge locations"
    ],
    answer: 3,
    explanation: "Organizations supports account management, policy-based controls, automated account creation, and consolidated billing. Content delivery is CloudFront."
  },
  {
    question: "In AWS Organizations, what is at the top of the hierarchy?",
    choices: ["The root", "An organizational unit", "A member account", "An IAM user"],
    answer: 0,
    explanation: "An organization begins with a root; OUs are branches and accounts are leaves."
  },
  {
    question: "In AWS Organizations, what are organizational units (OUs)?",
    choices: [
      "Individual IAM users",
      "Billing reports",
      "Containers for accounts that may also contain other OUs",
      "Physical data centers"
    ],
    answer: 2,
    explanation: "OUs act as containers for accounts and may contain other OUs."
  },
  {
    question: "The AWS Organizations hierarchy is compared to an inverted tree. What are the LEAVES?",
    choices: ["The root", "Accounts", "Organizational units", "Service control policies"],
    answer: 1,
    explanation: "Root at the top, OUs as branches, and accounts as the leaves."
  },
  {
    question: "In the inverted-tree comparison of AWS Organizations, what are the BRANCHES?",
    choices: ["Accounts", "The root", "IAM roles", "Organizational units (OUs)"],
    answer: 3,
    explanation: "OUs are the branches between the root and the accounts."
  },
  {
    question: "Which statement about AWS Organizations structure is correct?",
    choices: [
      "Each account can belong to one OU, and each OU has one parent",
      "Each account can belong to many OUs at the same time",
      "An OU can have several parents",
      "Accounts cannot be placed in OUs"
    ],
    answer: 0,
    explanation: "Each account can belong to one OU, and each OU has one parent."
  },
  {
    question: "In AWS Organizations, how do policies attached to a node in the hierarchy behave?",
    choices: [
      "They apply only to the root",
      "They flow upward to the root",
      "They flow downward and affect the OUs and accounts beneath that node",
      "They apply to other organizations"
    ],
    answer: 2,
    explanation: "Policies flow downward, affecting the OUs and accounts beneath the node they are attached to."
  },
  {
    question: "A control should apply to only ONE account in an organization. What can be done?",
    choices: [
      "Attach the policy to the root",
      "Attach the policy directly to that individual account",
      "Create a new organization",
      "Use the AWS Pricing Calculator"
    ],
    answer: 1,
    explanation: "A policy may be attached directly to an individual account when it should apply only to that account."
  },
  {
    question: "Which is a key feature of AWS Organizations?",
    choices: [
      "Creating encryption keys",
      "Delivering content via CDN",
      "Recording API calls for auditing",
      "Creating service control policies that centrally control access to AWS services across multiple accounts"
    ],
    answer: 3,
    explanation: "SCPs centrally control access to AWS services across multiple accounts."
  },
  {
    question: "How does AWS Organizations allow automated account creation and management?",
    choices: [
      "Through application programming interfaces (APIs)",
      "Through printed forms",
      "Through AWS Shield",
      "Through edge locations"
    ],
    answer: 0,
    explanation: "APIs can be used to automate account creation and management."
  },
  {
    question: "Which AWS Organizations benefit gives one payment method and a consolidated view of charges across accounts?",
    choices: ["Service control policies", "Organizational units", "Consolidated billing", "IAM policy simulator"],
    answer: 2,
    explanation: "Consolidated billing gives one payment method and a consolidated view of charges, plus aggregated usage."
  },
  {
    question: "Why can consolidated billing lower costs across several accounts?",
    choices: [
      "It removes all data transfer charges",
      "Aggregated usage may qualify for volume pricing discounts",
      "It gives free Enterprise Support",
      "It turns every service into Free Tier"
    ],
    answer: 1,
    explanation: "Usage is aggregated across accounts, which may unlock volume pricing discounts."
  },
  {
    question: "Does AWS Organizations replace AWS Identity and Access Management (IAM)?",
    choices: [
      "Yes, IAM is no longer needed",
      "Yes, but only for the root user",
      "Only in member accounts",
      "No; SCPs set organizational guardrails while IAM policies grant or restrict permissions within an account"
    ],
    answer: 3,
    explanation: "AWS Organizations does not replace IAM; the two work together."
  },
  {
    question: "IAM policies control access for which identities?",
    choices: [
      "Users, groups, and roles within an account",
      "Entire organizations only",
      "Organizational units only",
      "Edge locations"
    ],
    answer: 0,
    explanation: "IAM policies apply to users, groups, and roles within an account."
  },
  {
    question: "At what level can IAM policies allow or deny access?",
    choices: [
      "Only to whole Regions",
      "Only to billing reports",
      "To a service, a specific resource, or an individual API action",
      "Only to physical data centers"
    ],
    answer: 2,
    explanation: "IAM policies can allow or deny access to a service, a resource, or an individual API action."
  },
  {
    question: "At what level do service control policies (SCPs) operate?",
    choices: ["The individual IAM user level", "The organization level", "The edge location level", "The data center level"],
    answer: 1,
    explanation: "SCPs operate at the organization level and apply to individual accounts or groups of accounts in an OU."
  },
  {
    question: "An SCP is attached to an account. Which identities in that account does it affect?",
    choices: [
      "Only new IAM users",
      "Only IAM groups",
      "None; SCPs only affect billing",
      "IAM users, groups, and roles, including the account root user"
    ],
    answer: 3,
    explanation: "An SCP affects all IAM identities in the account, including the root user."
  },
  {
    question: "Which statement best contrasts SCPs and IAM policies?",
    choices: [
      "SCPs set organizational guardrails; IAM policies grant or restrict permissions within an account",
      "SCPs grant permissions to users; IAM policies manage billing",
      "SCPs and IAM policies are the same thing",
      "IAM policies apply to OUs; SCPs apply to individual users only"
    ],
    answer: 0,
    explanation: "SCPs are organization-level guardrails; IAM policies work inside an account."
  },
  {
    question: "A company wants to stop every account in its \"Development\" OU from using a certain AWS service, regardless of IAM permissions. What should it use?",
    choices: ["An IAM policy on one user", "AWS Budgets", "A service control policy attached to the OU", "AWS Cost Explorer"],
    answer: 2,
    explanation: "SCPs allow or deny access to services for groups of accounts in an OU and flow down to all accounts beneath."
  },
  {
    question: "What is the FIRST step in setting up an organization?",
    choices: [
      "Create service control policies",
      "Create your organization with your current AWS account as the primary account",
      "Test the organization's policies",
      "Create two organizational units"
    ],
    answer: 1,
    explanation: "Step 1 creates the organization with your current account as primary, invites one account, and creates another member account."
  },
  {
    question: "Put the steps for setting up an organization in the correct order.",
    choices: [
      "Create SCPs, create OUs, create the organization, test",
      "Test, create OUs, create SCPs, create the organization",
      "Create OUs, test, create the organization, create SCPs",
      "Create the organization, create OUs, create SCPs, test the policies"
    ],
    answer: 3,
    explanation: "The order is: create the organization, create OUs, create service control policies, then test the policies."
  },
  {
    question: "In Step 2 of setting up an organization, what do you do?",
    choices: [
      "Create two organizational units and place the member accounts in those OUs",
      "Delete the primary account",
      "Purchase Reserved Instances",
      "Open a support case"
    ],
    answer: 0,
    explanation: "Step 2 creates two OUs and places the member accounts in them."
  },
  {
    question: "A service control policy is a type of ________.",
    choices: ["billing report", "support plan", "organization control policy", "IAM user"],
    answer: 2,
    explanation: "The handout states an SCP is a type of organization control policy that restricts what actions can be delegated."
  },
  {
    question: "When testing an organization's policies, which tool can be used to test and troubleshoot IAM and resource-based policies?",
    choices: ["AWS Cost Explorer", "The IAM policy simulator", "AWS Pricing Calculator", "Amazon CloudFront"],
    answer: 1,
    explanation: "You can sign in as users for each role, or use the IAM policy simulator to test IAM and resource-based policies."
  },
  {
    question: "According to the slides, when you create an organization, your current account becomes the ________.",
    choices: ["leaf account", "Free Tier account", "support account", "management account"],
    answer: 3,
    explanation: "The current account becomes the management account; test controls before a broad rollout."
  },
  {
    question: "Which of the following is NOT a way to access AWS Organizations?",
    choices: ["Amazon CloudFront", "AWS Management Console", "AWS Command Line Interface", "HTTPS Query API"],
    answer: 0,
    explanation: "AWS Organizations is accessed through the console, CLI, SDKs, and the HTTPS Query API."
  },
  {
    question: "Which method of accessing AWS Organizations provides a browser-based interface?",
    choices: ["HTTPS Query API", "SDKs", "AWS Management Console", "AWS CLI"],
    answer: 2,
    explanation: "The console is browser-based; the CLI, SDKs, and API support command-based or programmatic management."
  },
  {
    question: "How many ways to access AWS Organizations are listed?",
    choices: ["Two (2)", "Four (4)", "Three (3)", "Five (5)"],
    answer: 1,
    explanation: "Four: AWS Management Console, AWS CLI, SDKs, and the HTTPS Query API."
  },
  // ── Billing and Cost Management ──
  {
    question: "What is AWS Billing and Cost Management used for?",
    choices: [
      "Launching virtual servers",
      "Encrypting data",
      "Routing DNS queries",
      "Paying bills, monitoring usage, analyzing spending, and planning future costs"
    ],
    answer: 3,
    explanation: "It is used to pay bills, monitor usage, analyze spending, and plan future costs."
  },
  {
    question: "Which tool provides a high-level view of month-to-date expenditures and cost trends?",
    choices: ["AWS Billing Dashboard", "AWS Cost and Usage Reports", "AWS Pricing Calculator", "AWS Trusted Advisor"],
    answer: 0,
    explanation: "The Billing Dashboard gives a high-level view of month-to-date spending and cost trends."
  },
  {
    question: "On the Billing Dashboard, what does the Spend Summary show?",
    choices: [
      "Hourly line items delivered to Amazon S3",
      "Recommendations for cost and security",
      "Previous month's spend, estimated month-to-date costs, and the forecasted total for the current month",
      "The list of service control policies"
    ],
    answer: 2,
    explanation: "Spend Summary shows last month's spend, estimated month-to-date costs, and the forecast for this month."
  },
  {
    question: "Which Billing Dashboard view shows which services account for the largest portion of spending?",
    choices: ["Spend Summary", "Month-to-Date Spend by Service", "Bills page", "Budget alerts"],
    answer: 1,
    explanation: "Month-to-Date Spend by Service shows which services make up the most spending."
  },
  {
    question: "What does the Bills page list?",
    choices: [
      "Forecasts for the next 12 months",
      "Security recommendations",
      "Custom budgets",
      "Costs incurred during the previous month for each service, broken down by Region and linked account"
    ],
    answer: 3,
    explanation: "The Bills page lists last month's costs per service, further broken down by Region and linked account."
  },
  {
    question: "A finance officer wants to see last month's charges for each service, further broken down by Region and linked account. Where should they look?",
    choices: ["The Bills page", "AWS Pricing Calculator", "AWS Budgets", "AWS Artifact"],
    answer: 0,
    explanation: "The Bills page provides detailed previous-month costs by service, Region, and linked account."
  },
  {
    question: "Which tool displays cost and usage data through charts and reports to visualize spending over time and find cost problem areas?",
    choices: ["AWS Budgets", "AWS Pricing Calculator", "AWS Cost Explorer", "AWS Support Concierge"],
    answer: 2,
    explanation: "AWS Cost Explorer visualizes spending, identifies patterns and problem areas, and forecasts future spending."
  },
  {
    question: "Which of the following is NOT a capability of AWS Cost Explorer listed in the handout?",
    choices: [
      "View cost charts and historical cost data",
      "Create a dedicated private connection to AWS",
      "Forecast likely spending for upcoming months",
      "Analyze cost and usage by dimensions such as account or Availability Zone"
    ],
    answer: 1,
    explanation: "Private connections are AWS Direct Connect. Cost Explorer shows charts, forecasts, patterns, most-used services, and dimension analysis."
  },
  {
    question: "AWS Cost Explorer can analyze cost and usage according to dimensions such as ________.",
    choices: ["employee name", "screen resolution", "programming language", "account or Availability Zone"],
    answer: 3,
    explanation: "Cost Explorer can filter and group by dimensions such as account or Availability Zone."
  },
  {
    question: "A manager wants to find which services, accounts, or locations contribute most to overall usage and spot cost problem areas over the past six months. Which tool fits best?",
    choices: ["AWS Cost Explorer", "AWS Pricing Calculator", "AWS Organizations", "AWS Support Concierge"],
    answer: 0,
    explanation: "Cost Explorer helps identify patterns, cost problem areas, and the biggest contributors to usage."
  },
  {
    question: "Which tool lets customers create monthly, quarterly, or yearly budgets and send notifications when actual or forecasted costs exceed a defined amount?",
    choices: ["AWS Cost Explorer", "AWS Cost and Usage Reports", "AWS Budgets", "Billing Dashboard"],
    answer: 2,
    explanation: "AWS Budgets tracks budgets and sends alerts when actual or forecasted costs exceed a threshold."
  },
  {
    question: "Which budget periods can be created in AWS Budgets?",
    choices: [
      "Hourly only",
      "Monthly, quarterly, or yearly, with custom start and end dates",
      "Daily only",
      "Ten-year periods only"
    ],
    answer: 1,
    explanation: "Budgets can be monthly, quarterly, or yearly, and custom start and end dates can be set."
  },
  {
    question: "A team wants an alert as soon as its FORECASTED spending for the month goes over a set amount. Which tool should it use?",
    choices: ["AWS Cost and Usage Reports", "Bills page", "AWS Pricing Calculator", "AWS Budgets"],
    answer: 3,
    explanation: "AWS Budgets can notify when actual or forecasted costs exceed a defined amount."
  },
  {
    question: "Which tool provides detailed usage and cost information in hourly or daily line items that can be delivered to an Amazon S3 bucket?",
    choices: ["AWS Cost and Usage Reports", "AWS Budgets", "AWS Billing Dashboard", "AWS Trusted Advisor"],
    answer: 0,
    explanation: "Cost and Usage Reports give hourly or daily line items with cost allocation information, delivered to S3."
  },
  {
    question: "Where can AWS Cost and Usage Reports be delivered for further analysis?",
    choices: ["An edge location", "An IAM role", "An Amazon S3 bucket", "An organizational unit"],
    answer: 2,
    explanation: "Reports can be delivered to an Amazon S3 bucket, giving a centralized source of billing and usage data."
  },
  {
    question: "According to the slides, which pairing summarizes AWS Budgets vs. AWS Cost and Usage Reports?",
    choices: [
      "Budgets estimate future architectures; reports block spending",
      "Budgets track costs; reports provide detailed line items",
      "Budgets create accounts; reports create OUs",
      "Budgets give support; reports give training"
    ],
    answer: 1,
    explanation: "Budgets track costs against thresholds; Cost and Usage Reports provide detailed line items."
  },
  {
    question: "Which billing tool is the most granular, providing a centralized source of comprehensive billing and usage data?",
    choices: ["AWS Billing Dashboard", "AWS Budgets", "AWS Pricing Calculator", "AWS Cost and Usage Reports"],
    answer: 3,
    explanation: "Cost and Usage Reports give hourly or daily line items, the most detailed billing and usage data."
  },
  // ── Technical support ──
  {
    question: "What determines the appropriate level of AWS Support for a customer?",
    choices: [
      "The importance of the workload, required response time, and the need for proactive guidance or account assistance",
      "The number of employees in the company",
      "The country where the company is registered",
      "The programming language used"
    ],
    answer: 0,
    explanation: "Support level depends on workload importance, required response time, and need for proactive guidance or account help."
  },
  {
    question: "Which AWS support resource provides proactive guidance, architectural review, ongoing communication, and technical expertise?",
    choices: ["AWS Support Concierge", "AWS Trusted Advisor", "Technical Account Manager (TAM)", "AWS Budgets"],
    answer: 2,
    explanation: "The TAM provides proactive guidance, architectural review, ongoing communication, and technical expertise."
  },
  {
    question: "Which AWS support resource reviews an environment and gives recommendations on cost, performance, security, fault tolerance, and service limits?",
    choices: ["Technical Account Manager", "AWS Trusted Advisor", "AWS Support Concierge", "AWS Cost Explorer"],
    answer: 1,
    explanation: "AWS Trusted Advisor gives recommendations in cost, performance, security, fault tolerance, and service limits."
  },
  {
    question: "Which AWS support resource assists with billing and account-level questions and other nontechnical inquiries?",
    choices: ["AWS Trusted Advisor", "Technical Account Manager", "Basic Support forums", "AWS Support Concierge"],
    answer: 3,
    explanation: "AWS Support Concierge helps with billing, account-level, and other nontechnical questions."
  },
  {
    question: "Which of the following is NOT one of the areas covered by AWS Trusted Advisor recommendations in Module 2?",
    choices: ["Employee payroll", "Cost", "Fault tolerance", "Service limits"],
    answer: 0,
    explanation: "Trusted Advisor covers cost, performance, security, fault tolerance, and service limits."
  },
  {
    question: "How many AWS Support plans are listed in the handout?",
    choices: ["Three (3)", "Five (5)", "Four (4)", "Two (2)"],
    answer: 2,
    explanation: "Four plans: Basic, Developer, Business, and Enterprise."
  },
  {
    question: "Which support plan gives general access to customer service, documentation, whitepapers, forums, selected health checks, and account resources?",
    choices: ["Developer Support", "Basic Support", "Business Support", "Enterprise Support"],
    answer: 1,
    explanation: "Basic Support covers customer service, documentation, whitepapers, forums, selected health checks, and account resources."
  },
  {
    question: "Which support plan is intended for testing, early development, nonproduction workloads, and customers who need technical guidance while exploring AWS?",
    choices: ["Basic Support", "Business Support", "Enterprise Support", "Developer Support"],
    answer: 3,
    explanation: "Developer Support is for testing, early development, and nonproduction workloads."
  },
  {
    question: "Which support plan is intended for production workloads, extensive use of multiple services, and applications that must stay available, scalable, and secure?",
    choices: ["Business Support", "Developer Support", "Basic Support", "Enterprise Support"],
    answer: 0,
    explanation: "Business Support is for production workloads requiring availability, scale, and security."
  },
  {
    question: "Which support plan is intended for business- and mission-critical workloads that need proactive management, architectural guidance, launch or migration support, and a Technical Account Manager?",
    choices: ["Developer Support", "Business Support", "Enterprise Support", "Basic Support"],
    answer: 2,
    explanation: "Enterprise Support is for business- and mission-critical workloads and includes a TAM."
  },
  {
    question: "A bank runs a mission-critical payment system and wants a dedicated Technical Account Manager. Which support plan fits?",
    choices: ["Business Support", "Enterprise Support", "Developer Support", "Basic Support"],
    answer: 1,
    explanation: "Enterprise Support is the plan that includes a Technical Account Manager for mission-critical workloads."
  },
  {
    question: "A student is experimenting with AWS in a nonproduction test environment and wants some technical guidance. Which support plan fits best?",
    choices: ["Enterprise Support", "Business Support", "Basic Support", "Developer Support"],
    answer: 3,
    explanation: "Developer Support suits testing, early development, and nonproduction workloads that need technical guidance."
  },
  {
    question: "A company has several production applications using many AWS services that must remain available and secure, but does not need a TAM. Which plan fits best?",
    choices: ["Business Support", "Basic Support", "Developer Support", "Enterprise Support"],
    answer: 0,
    explanation: "Business Support targets production workloads and extensive multi-service use."
  },
  {
    question: "Which support plan does NOT include technical case support?",
    choices: ["Developer Support", "Business Support", "Basic Support", "Enterprise Support"],
    answer: 2,
    explanation: "The handout states that Basic Support does not include technical case support."
  },
  {
    question: "How many case severity levels does the module present?",
    choices: ["Three (3)", "Five (5)", "Four (4)", "Six (6)"],
    answer: 1,
    explanation: "Five severity levels: Critical, Urgent, High, Normal, and Low."
  },
  {
    question: "Which case severity indicates that the business is at risk and essential application functions are unavailable?",
    choices: ["Urgent", "High", "Normal", "Critical"],
    answer: 3,
    explanation: "Critical means the business is at risk and essential application functions are unavailable."
  },
  {
    question: "Which case severity indicates significant business impact?",
    choices: ["Urgent", "Critical", "Low", "Normal"],
    answer: 0,
    explanation: "Urgent indicates significant business impact."
  },
  {
    question: "Which case severity involves important functions that are impaired or degraded?",
    choices: ["Critical", "Normal", "High", "Low"],
    answer: 2,
    explanation: "High severity means important functions are impaired or degraded."
  },
  {
    question: "Which case severity covers noncritical issues and time-sensitive development questions?",
    choices: ["High", "Normal", "Urgent", "Low"],
    answer: 1,
    explanation: "Normal covers noncritical issues and time-sensitive development questions."
  },
  {
    question: "Which case severity covers general development questions or feature requests?",
    choices: ["Normal", "High", "Urgent", "Low"],
    answer: 3,
    explanation: "Low covers general development questions or feature requests."
  },
  {
    question: "Arrange the case severity levels from MOST to LEAST severe.",
    choices: [
      "Critical, Urgent, High, Normal, Low",
      "Urgent, Critical, High, Low, Normal",
      "High, Critical, Urgent, Normal, Low",
      "Critical, High, Urgent, Low, Normal"
    ],
    answer: 0,
    explanation: "From most to least severe: Critical, Urgent, High, Normal, Low."
  },
  {
    question: "A customer's online store is completely down and the business is at risk. What severity should the case be?",
    choices: ["High", "Normal", "Critical", "Low"],
    answer: 2,
    explanation: "Business at risk with essential functions unavailable is Critical."
  },
  {
    question: "A developer wants to submit a feature request to AWS. Which case severity applies?",
    choices: ["Urgent", "Low", "High", "Critical"],
    answer: 1,
    explanation: "General development questions or feature requests are Low severity."
  },
  {
    question: "Which of the following is NOT listed as a factor to consider when choosing a support plan?",
    choices: [
      "Workload importance",
      "Required response times",
      "Potential business impact of service disruptions",
      "The number of edge locations in a Region"
    ],
    answer: 3,
    explanation: "Consider workload importance, internal expertise, required response times, and business impact of disruptions."
  },
  {
    question: "What two things together determine the type and speed of response to a support case?",
    choices: [
      "The support plan and the severity of the case",
      "The Region and the Availability Zone",
      "The account name and the OU",
      "The pricing option and the Free Tier"
    ],
    answer: 0,
    explanation: "The support plan and the case severity determine the type and speed of response."
  },
  // ── Lab 2 ──
  {
    question: "What is the objective of Laboratory Exercise 2?",
    choices: [
      "Create an infographic about cloud computing",
      "Navigate the console and examine VPC subnets",
      "Create and document monthly cost estimates for different cloud solutions using the AWS Pricing Calculator",
      "Set up an AWS Organization with two OUs"
    ],
    answer: 2,
    explanation: "Lab 2 uses the AWS Pricing Calculator to create and document monthly cost estimates for three scenarios."
  },
  {
    question: "In Laboratory Exercise 2, how is each completed estimate submitted?",
    choices: [
      "As a screenshot pasted in MS Word",
      "Exported as a PDF, without renaming the file",
      "As an infographic made in Canva",
      "As a CSV delivered to an S3 bucket"
    ],
    answer: 1,
    explanation: "Each completed estimate is exported as a PDF; students must not rename the files."
  },
  {
    question: "In Laboratory Exercise 2, what is the first step after selecting \"Add service\" and choosing the required AWS service?",
    choices: [
      "Export the estimate",
      "Delete the estimate",
      "Create a budget alert",
      "Choose the Region specified in the scenario"
    ],
    answer: 3,
    explanation: "After adding the service, choose the scenario's Region, enter the configuration, then save the service to the estimate."
  },
  {
    question: "In Laboratory Exercise 2, Scenario 1 (web application with an Amazon RDS-hosted database) uses which Region?",
    choices: ["US East (Ohio)", "Asia Pacific (Tokyo)", "Europe (Ireland)", "Europe (London)"],
    answer: 0,
    explanation: "Scenario 1 is in the US East (Ohio) Region."
  },
  {
    question: "In Laboratory Exercise 2, Scenario 2 (data streaming analysis with Amazon Kinesis Data Streams and Amazon Redshift) uses which Region?",
    choices: ["US East (Ohio)", "Europe (Ireland)", "Asia Pacific (Tokyo)", "Europe (London)"],
    answer: 2,
    explanation: "Scenario 2 is in the Asia Pacific (Tokyo) Region."
  },
  {
    question: "In Laboratory Exercise 2, Scenario 3 (application using Amazon SQS and Amazon Athena) uses which Region?",
    choices: ["Asia Pacific (Tokyo)", "Europe (Ireland)", "US East (Ohio)", "Europe (London)"],
    answer: 1,
    explanation: "Scenario 3 is in the Europe (Ireland) Region."
  },
  {
    question: "In Scenario 1 of Laboratory Exercise 2, which pricing option is used for the two Linux t3.2xlarge EC2 instances?",
    choices: [
      "On-Demand with no commitment",
      "3-Year All Upfront Reserved Instances",
      "Free Tier",
      "1-Year Standard Reserved Instances with no upfront costs"
    ],
    answer: 3,
    explanation: "The EC2 instances use 1-Year Standard Reserved Instances with no upfront costs (a NURI-style option)."
  },
  {
    question: "Why does the Laboratory Exercise 2 note tell students to use the values specified in each scenario?",
    choices: [
      "Because AWS Pricing Calculator options and service prices may change over time",
      "Because the calculator only accepts one value per service",
      "Because prices are the same in every Region",
      "Because the Free Tier covers every scenario"
    ],
    answer: 0,
    explanation: "Calculator options and prices may change over time, so students use the given values and the current interface."
  }
]);
