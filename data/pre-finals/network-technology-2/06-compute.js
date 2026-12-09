// Pre-Finals · Network Technology 2 · 06 Handout 1 – Compute
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-06", [
  // ---------- Compute Services Overview ----------
  {
    question: "Which AWS service provides resizable virtual machines called instances?",
    choices: ["Amazon EC2", "AWS Lambda", "Amazon ECS", "AWS Elastic Beanstalk"],
    answer: 0,
    explanation: "Amazon Elastic Compute Cloud (EC2) provides resizable virtual machines called instances; it is the virtual machine-based compute option."
  },
  {
    question: "Amazon EC2 follows which cloud service approach?",
    choices: ["Platform as a Service (PaaS)", "Infrastructure as a Service (IaaS)", "Software as a Service (SaaS)", "Function as a Service (FaaS)"],
    answer: 1,
    explanation: "EC2 follows an IaaS approach: AWS provides the underlying physical infrastructure while customers configure and manage their virtual computing environments."
  },
  {
    question: "In EC2's Infrastructure as a Service approach, what does AWS provide?",
    choices: [
      "The guest operating system and the installed applications",
      "The application code and its dependencies",
      "The underlying physical infrastructure",
      "The security group rules and key pairs of each instance"
    ],
    answer: 2,
    explanation: "In IaaS, AWS provides the underlying physical infrastructure, while customers configure and manage their own virtual computing environments."
  },
  {
    question: "Virtual machine-based computing (EC2) is most useful when an application requires what?",
    choices: [
      "Code that runs only in response to events or schedules",
      "Portable packaging of code and dependencies into images",
      "A managed platform where developers only upload code",
      "Greater control over its OS, software, networking, and server configuration"
    ],
    answer: 3,
    explanation: "The VM approach is flexible and useful when an application needs greater control over its operating system, software, networking, and other server configurations."
  },
  {
    question: "Which compute approach enables applications or functions to run without customers provisioning and managing servers?",
    choices: ["Serverless computing", "Virtual machine-based computing", "Container-based computing on EC2", "Dedicated Host computing"],
    answer: 0,
    explanation: "Serverless computing lets code run without provisioning or managing servers; AWS manages the underlying infrastructure and supplies the needed compute resources."
  },
  {
    question: "Which service is the handout's example of a serverless compute service?",
    choices: ["Amazon EC2", "AWS Lambda", "Amazon ECR", "Amazon EKS"],
    answer: 1,
    explanation: "AWS Lambda is the example of serverless compute; it runs code in response to events or according to a schedule."
  },
  {
    question: "The serverless approach is especially useful for workloads that:",
    choices: [
      "Require direct control of the guest operating system",
      "Need a physical server dedicated to one customer",
      "Do not require a continuously running server",
      "Must always run at peak capacity"
    ],
    answer: 2,
    explanation: "Serverless suits workloads that do not need a continuously running server and reduces the operational work of managing compute infrastructure."
  },
  {
    question: "What do containers package together?",
    choices: [
      "Only the operating system and its hardware drivers",
      "A virtual machine together with its own guest OS",
      "Only the network settings of an EC2 instance",
      "An application together with the components it needs to run"
    ],
    answer: 3,
    explanation: "Containers package an application with the components it needs to run, giving a portable and lightweight way to deploy across environments."
  },
  {
    question: "Which AWS service provides a managed Kubernetes environment?",
    choices: ["Amazon EKS", "Amazon ECS", "Amazon ECR", "AWS Fargate"],
    answer: 0,
    explanation: "Amazon Elastic Kubernetes Service (EKS) provides a managed Kubernetes environment."
  },
  {
    question: "Which AWS service provides serverless compute capacity for containers?",
    choices: ["Amazon ECR", "AWS Fargate", "Amazon EKS", "AWS Elastic Beanstalk"],
    answer: 1,
    explanation: "AWS Fargate provides serverless compute capacity for containers, reducing the need to manage the underlying servers."
  },
  {
    question: "Which AWS service is a managed service for storing and retrieving container images?",
    choices: ["Amazon ECS", "Amazon EKS", "Amazon ECR", "AWS Fargate"],
    answer: 2,
    explanation: "Amazon Elastic Container Registry (ECR) is the managed service for storing and retrieving container images."
  },
  {
    question: "In the compute overview, which service is described as providing container orchestration?",
    choices: ["Amazon ECR", "AWS Lambda", "AWS Fargate", "Amazon ECS"],
    answer: 3,
    explanation: "Amazon Elastic Container Service (ECS) provides container orchestration; EKS is the managed Kubernetes option."
  },
  {
    question: "Which AWS service is the handout's example of a managed application platform?",
    choices: ["AWS Elastic Beanstalk", "Amazon EC2", "Amazon ECR", "AWS Lambda"],
    answer: 0,
    explanation: "AWS Elastic Beanstalk provides a managed platform for deploying and running web applications."
  },
  {
    question: "In the managed application platform approach, what do developers provide?",
    choices: [
      "The physical servers in the data center",
      "Their application code",
      "The Kubernetes control plane",
      "A manually configured load balancer for every resource"
    ],
    answer: 1,
    explanation: "Developers provide their application code, while Elastic Beanstalk assists with provisioning, capacity scaling, load balancing, and health monitoring."
  },
  {
    question: "Which of the following is NOT a task Elastic Beanstalk assists with?",
    choices: ["Infrastructure provisioning", "Load balancing", "Writing the application code", "Application health monitoring"],
    answer: 2,
    explanation: "Beanstalk handles provisioning, capacity scaling, load balancing, and health monitoring; the developer still writes and provides the code."
  },
  {
    question: "In the slides' four compute models, which model is labeled \"Most control\"?",
    choices: ["Serverless (AWS Lambda)", "Managed platform (Elastic Beanstalk)", "Containers (Amazon ECS / EKS)", "Virtual machines (Amazon EC2)"],
    answer: 3,
    explanation: "The slides label virtual machines (Amazon EC2) as \"Most control.\""
  },
  {
    question: "In the slides' four compute models, which one is labeled \"Portable packaging\"?",
    choices: ["Containers (Amazon ECS / EKS)", "Virtual machines (Amazon EC2)", "Serverless (AWS Lambda)", "Managed platform (Elastic Beanstalk)"],
    answer: 0,
    explanation: "Containers (ECS / EKS) are labeled \"Portable packaging\" because a container image carries the app and its dependencies."
  },
  {
    question: "In the slides' four compute models, which one is labeled \"Event-driven execution\"?",
    choices: ["Virtual machines (Amazon EC2)", "Serverless (AWS Lambda)", "Managed platform (Elastic Beanstalk)", "Containers (Amazon ECS / EKS)"],
    answer: 1,
    explanation: "Serverless (AWS Lambda) is labeled \"Event-driven execution\": code runs when an event or request invokes it."
  },
  {
    question: "In the slides' four compute models, which one is labeled \"Code-focused deployment\"?",
    choices: ["Virtual machines (Amazon EC2)", "Containers (Amazon ECS / EKS)", "Managed platform (Elastic Beanstalk)", "Container registry (Amazon ECR)"],
    answer: 2,
    explanation: "The managed platform, Elastic Beanstalk, is labeled \"Code-focused deployment\": you upload code and it manages the environment."
  },
  {
    question: "On the slides' control-versus-responsibility scale, what is the order from MORE customer control to MORE AWS management?",
    choices: [
      "Lambda → Elastic Beanstalk → ECS/EKS → EC2",
      "ECS/EKS → EC2 → Lambda → Elastic Beanstalk",
      "EC2 → Lambda → ECS/EKS → Elastic Beanstalk",
      "EC2 → ECS/EKS → Elastic Beanstalk → Lambda"
    ],
    answer: 3,
    explanation: "EC2 (guest OS and server) → ECS/EKS (container orchestration) → Elastic Beanstalk (managed app environment) → Lambda (function code only)."
  },
  {
    question: "On the slides' control scale, what is the customer mainly responsible for when using AWS Lambda?",
    choices: ["Function code", "Guest OS and server", "Container orchestration", "The managed app environment"],
    answer: 0,
    explanation: "Lambda sits at the \"more AWS management\" end: the customer focuses on the function code."
  },
  {
    question: "According to the handout, selecting an appropriate compute service depends on which factors?",
    choices: [
      "Number of Regions, edge locations, and Availability Zones",
      "Application design, usage patterns, and the level of infrastructure control required",
      "Team size, programming language, and office location",
      "Storage class, retrieval time, and durability"
    ],
    answer: 1,
    explanation: "Service choice depends on application design, usage patterns, and the level of infrastructure control required."
  },
  {
    question: "The service-selection question \"Does work run continuously, or only when an event or request occurs?\" belongs to which category in the slides?",
    choices: ["Control", "Packaging", "Runtime", "Operations"],
    answer: 2,
    explanation: "The Runtime question asks whether work runs continuously or only on an event or request, which points toward or away from serverless."
  },
  {
    question: "The service-selection question \"Does the team already package the application as containers?\" belongs to which category?",
    choices: ["Control", "Runtime", "Operations", "Packaging"],
    answer: 3,
    explanation: "The Packaging question checks whether the team already uses containers, which points toward ECS/EKS."
  },
  {
    question: "The service-selection question \"How much server provisioning, scaling, and monitoring does the team want AWS to handle?\" belongs to which category?",
    choices: ["Operations", "Control", "Runtime", "Packaging"],
    answer: 0,
    explanation: "The Operations question measures how much operational work (provisioning, scaling, monitoring) the team wants AWS to take over."
  },
  {
    question: "The service-selection question \"Does the application require direct control of the operating system, networking, or server software?\" belongs to which category?",
    choices: ["Runtime", "Control", "Packaging", "Operations"],
    answer: 1,
    explanation: "The Control question asks whether direct OS, networking, or server-software control is required, which points toward EC2."
  },

  // ---------- Amazon EC2 ----------
  {
    question: "EC2 instances can be launched in different:",
    choices: ["S3 buckets", "Container registries", "Availability Zones", "Lambda functions"],
    answer: 2,
    explanation: "EC2 instances can be launched in different Availability Zones and configured with the compute, storage, networking, and security resources the app needs."
  },
  {
    question: "On an EC2 instance, what does the customer have control over?",
    choices: [
      "The physical host hardware",
      "The AWS data center facilities",
      "The underlying physical network of the Region",
      "The guest operating system and the applications installed on it"
    ],
    answer: 3,
    explanation: "Customers control the guest operating system of an EC2 instance and can install and configure applications as needed."
  },
  {
    question: "Which of the following is NOT listed as a common EC2 workload?",
    choices: ["Container image registry", "Web server", "Database server", "File server"],
    answer: 0,
    explanation: "Listed EC2 workloads are web, application, database, and file servers. Storing container images is the job of Amazon ECR."
  },
  {
    question: "What is an Amazon Machine Image (AMI)?",
    choices: [
      "A static public IPv4 address for an instance",
      "A template used to launch an EC2 instance",
      "A set of inbound and outbound traffic rules",
      "Credentials used to securely connect to an instance"
    ],
    answer: 1,
    explanation: "An AMI is a template used to launch an EC2 instance; it contains the OS and other software configuration in the image."
  },
  {
    question: "What does the AMI you select determine for a new EC2 instance?",
    choices: [
      "The billing discount applied to the instance",
      "The network traffic allowed to reach the instance",
      "The initial software environment, such as the OS and included software",
      "The number of instances Auto Scaling will launch"
    ],
    answer: 2,
    explanation: "The AMI determines the initial software environment of the virtual server: the operating system and the software included in the image."
  },
  {
    question: "Which statement about the sources of AMIs is correct?",
    choices: [
      "Only AWS can provide AMIs",
      "Customers can only use AMIs that they created themselves",
      "AMIs can only be bought from third parties",
      "AMIs can come from AWS, other sources (third parties), or be customer-created"
    ],
    answer: 3,
    explanation: "AWS provides AMIs, and customers can also use images from other sources or create their own."
  },
  {
    question: "What is the FIRST major decision when launching an EC2 instance?",
    choices: ["Select an AMI", "Select an instance type", "Configure network settings", "Select a key pair"],
    answer: 0,
    explanation: "Selecting an AMI is step 1; it sets the operating system and initial software configuration."
  },
  {
    question: "What does an EC2 instance type determine?",
    choices: [
      "The operating system and software included in the image",
      "The combination of processor, memory, storage, and networking capacity",
      "The VPC and subnet the instance is placed in",
      "The commands that run when the instance launches"
    ],
    answer: 1,
    explanation: "An instance type determines the combination of computing resources (processor, memory, storage, networking capacity) available to an instance."
  },
  {
    question: "Which EC2 instance family provides a balance of compute, memory, and networking resources?",
    choices: ["Compute optimized", "Memory optimized", "General purpose", "Storage optimized"],
    answer: 2,
    explanation: "General purpose instances provide a balance of compute, memory, and networking; the slides call this \"Balanced\" for mixed resource needs."
  },
  {
    question: "Compute optimized instances are designed for workloads that:",
    choices: [
      "Need a balance of compute, memory, and networking",
      "Process large amounts of data in memory",
      "Need high performance when accessing locally stored data",
      "Benefit from high processing performance"
    ],
    answer: 3,
    explanation: "Compute optimized instances are for workloads that benefit from high processing performance (CPU-intensive work)."
  },
  {
    question: "Memory optimized instances are designed for workloads that:",
    choices: [
      "Process large amounts of data in memory",
      "Benefit from high processing performance",
      "Need a balance of resources",
      "Require high performance when accessing local storage"
    ],
    answer: 0,
    explanation: "Memory optimized instances suit workloads that process large amounts of data in memory, such as in-memory databases."
  },
  {
    question: "Storage optimized instances are designed for workloads that:",
    choices: [
      "Process large amounts of data in memory",
      "Require high performance when accessing data stored locally",
      "Need serverless execution in response to events",
      "Need a balance of compute, memory, and networking"
    ],
    answer: 1,
    explanation: "Storage optimized instances target workloads that need high performance when accessing locally stored data (fast local storage)."
  },
  {
    question: "A team runs CPU-intensive processing that benefits from high processing performance. Which instance family fits best?",
    choices: ["General purpose", "Memory optimized", "Compute optimized", "Storage optimized"],
    answer: 2,
    explanation: "Compute optimized (High processing) is matched to CPU-intensive work."
  },
  {
    question: "A company runs an in-memory database. Which EC2 instance family fits best?",
    choices: ["General purpose", "Compute optimized", "Storage optimized", "Memory optimized"],
    answer: 3,
    explanation: "Memory optimized instances (High memory) suit in-memory data and in-memory databases."
  },
  {
    question: "Instance types a1, m4, m5, t2, and t3 belong to which family?",
    choices: ["General purpose", "Compute optimized", "Memory optimized", "Accelerated computing"],
    answer: 0,
    explanation: "The slides list a1, m4, m5, t2, t3 under General Purpose, with a broad use case."
  },
  {
    question: "Instance types c4 and c5 belong to which family?",
    choices: ["General purpose", "Compute optimized", "Storage optimized", "Memory optimized"],
    answer: 1,
    explanation: "c4 and c5 are Compute Optimized, used for high performance. Think \"c\" for compute."
  },
  {
    question: "Instance types r4, r5, x1, and z1 belong to which family?",
    choices: ["Accelerated computing", "General purpose", "Memory optimized", "Storage optimized"],
    answer: 2,
    explanation: "r4, r5, x1, z1 are Memory Optimized, used for in-memory databases."
  },
  {
    question: "Instance types f1, g3, g4, p2, and p3 belong to which family?",
    choices: ["Compute optimized", "Storage optimized", "General purpose", "Accelerated computing"],
    answer: 3,
    explanation: "f1, g3, g4, p2, p3 are Accelerated Computing, used for machine learning."
  },
  {
    question: "Instance types d2, h1, and i3 belong to which family?",
    choices: ["Storage optimized", "Memory optimized", "Compute optimized", "Accelerated computing"],
    answer: 0,
    explanation: "d2, h1, i3 are Storage Optimized, used for distributed file systems."
  },
  {
    question: "In the slides, which instance family is matched to the use case \"Machine learning\"?",
    choices: ["Compute optimized", "Accelerated computing", "Memory optimized", "General purpose"],
    answer: 1,
    explanation: "Accelerated Computing (f1, g3, g4, p2, p3) is matched to machine learning."
  },
  {
    question: "In the slides, which instance family is matched to the use case \"Distributed file systems\"?",
    choices: ["General purpose", "Memory optimized", "Storage optimized", "Accelerated computing"],
    answer: 2,
    explanation: "Storage Optimized (d2, h1, i3) is matched to distributed file systems."
  },
  {
    question: "In the slides, what use case is listed for General Purpose instance types?",
    choices: ["High performance", "In-memory databases", "Machine learning", "Broad"],
    answer: 3,
    explanation: "General Purpose has a \"Broad\" use case because its resources are balanced for mixed needs."
  },
  {
    question: "What is the SECOND major decision when launching an EC2 instance?",
    choices: ["Select an instance type", "Assign an IAM role", "Configure storage", "Add tags"],
    answer: 0,
    explanation: "Step 2 is selecting an instance type, which sets the compute, memory, storage, and networking capacity."
  },
  {
    question: "When you configure network settings for an EC2 instance, what do you select?",
    choices: [
      "The AMI and the operating system",
      "The VPC, the subnet, and other network settings",
      "The memory allocation and timeout",
      "The tags and the key pair"
    ],
    answer: 1,
    explanation: "Configuring network settings (step 3) means choosing the VPC, subnet, and other network settings for the instance."
  },
  {
    question: "Why do you assign an IAM role to an EC2 instance at launch?",
    choices: [
      "To define permitted inbound and outbound traffic",
      "To provide credentials for an SSH or RDP connection",
      "To give the instance permissions to access AWS services when required",
      "To add metadata for organizing instances"
    ],
    answer: 2,
    explanation: "Step 4, Assign an IAM role, gives the instance the permissions it needs to access AWS services."
  },
  {
    question: "In the EC2 launch steps, what is \"user data\"?",
    choices: [
      "Metadata that identifies and organizes the instance",
      "A static public IPv4 address for the instance",
      "Credentials used to securely connect to the instance",
      "Commands or scripts that can run when the instance is launched"
    ],
    answer: 3,
    explanation: "User data (step 5) supplies commands or scripts that can run when the instance is launched."
  },
  {
    question: "In the EC2 launch steps, what is the purpose of adding tags?",
    choices: [
      "To assign metadata that helps identify, organize, and manage the instance",
      "To define the permitted inbound and outbound network traffic",
      "To select the operating system of the instance",
      "To give the instance permissions to call AWS services"
    ],
    answer: 0,
    explanation: "Tags (step 7) are metadata for identification and organization of the instance."
  },
  {
    question: "Which EC2 launch setting defines the permitted inbound and outbound network traffic?",
    choices: ["Key pair", "Security group", "IAM role", "User data"],
    answer: 1,
    explanation: "A security group (step 8) defines the permitted inbound and outbound traffic."
  },
  {
    question: "Which EC2 launch setting configures the credentials used to securely connect to supported instances?",
    choices: ["Security group", "IAM role", "Key pair", "Tags"],
    answer: 2,
    explanation: "Selecting a key pair (step 9) configures the credentials for supported secure connections."
  },
  {
    question: "In the EC2 launch steps, what does \"Configure storage\" mean?",
    choices: [
      "Choose an S3 storage class for the instance",
      "Copy the AMI to another Region",
      "Select the container image to run",
      "Specify the storage volumes required by the instance"
    ],
    answer: 3,
    explanation: "Configure storage (step 6) specifies the storage volumes the instance needs."
  },
  {
    question: "How many major configuration decisions does the handout list for launching an EC2 instance?",
    choices: ["Nine (9)", "Seven (7)", "Eight (8)", "Ten (10)"],
    answer: 0,
    explanation: "Nine: AMI, instance type, network, IAM role, user data, storage, tags, security group, key pair."
  },
  {
    question: "Which is the LAST of the nine EC2 launch decisions in the handout?",
    choices: ["Configure a security group", "Select a key pair", "Add tags", "Configure storage"],
    answer: 1,
    explanation: "Step 9, the last one, is selecting a key pair; step 8 is the security group."
  },
  {
    question: "In the EC2 launch sequence, which step comes immediately after \"Provide user data\"?",
    choices: ["Add tags", "Assign an IAM role", "Configure storage", "Configure a security group"],
    answer: 2,
    explanation: "The order is 5 user data → 6 storage → 7 tags → 8 security group → 9 key pair."
  },
  {
    question: "The slides group launch steps 1–4 as the \"foundation.\" Which of these is NOT a foundation step?",
    choices: ["Select an AMI", "Configure network", "Assign an IAM role", "Configure a security group"],
    answer: 3,
    explanation: "The foundation is AMI, instance type, network, and IAM role. Security group is step 8, in the \"operation\" group (steps 5–9)."
  },
  {
    question: "An administrator wants a script to install and configure software automatically when a new instance is launched. Which launch setting is used?",
    choices: ["Provide user data", "Add tags", "Select a key pair", "Assign an IAM role"],
    answer: 0,
    explanation: "User data supplies commands or scripts that can run when the instance is launched."
  },
  {
    question: "An application on an EC2 instance needs permission to access other AWS services. Which launch setting provides this?",
    choices: ["Security group", "IAM role", "Key pair", "User data"],
    answer: 1,
    explanation: "Assigning an IAM role gives the instance appropriate permissions to access AWS services."
  },
  {
    question: "A web server must accept inbound web traffic from users. Which launch setting controls this?",
    choices: ["Key pair", "Tags", "Security group", "IAM role"],
    answer: 2,
    explanation: "A security group defines the permitted inbound and outbound network traffic."
  },
  {
    question: "In the EC2 network settings slide, what should you consider when deciding whether a public IP address is automatically assigned?",
    choices: [
      "How much memory the instance needs",
      "Which operating system the AMI contains",
      "How many tags the instance will carry",
      "Whether the instance needs internet accessibility"
    ],
    answer: 3,
    explanation: "Auto-assigning a public IP depends on whether the instance needs to be reachable from the internet."
  },
  {
    question: "To decide WHERE an instance is deployed in EC2 network settings, what do you identify?",
    choices: [
      "The VPC and, optionally, the subnet",
      "The AMI and the instance type",
      "The S3 bucket and object key",
      "The IAM role and the key pair"
    ],
    answer: 0,
    explanation: "You identify the VPC and optionally the subnet (public or private) where the instance will be placed."
  },

  // ---------- Lifecycle, Elastic IP, metadata, monitoring ----------
  {
    question: "Right after launch, which state does an EC2 instance enter while AWS prepares it?",
    choices: ["Running", "Pending", "Stopped", "Terminated"],
    answer: 1,
    explanation: "A launched instance enters the pending state while AWS prepares it, then moves to running."
  },
  {
    question: "Which EC2 instance state permanently deletes the instance?",
    choices: ["Stopped", "Pending", "Terminated", "Running"],
    answer: 2,
    explanation: "Terminating an instance permanently deletes it; it is done when the instance is no longer needed."
  },
  {
    question: "Which statement about a STOPPED EC2 instance is correct?",
    choices: [
      "It has been permanently deleted",
      "It can never be used again",
      "It is still being prepared by AWS",
      "It can be started again later"
    ],
    answer: 3,
    explanation: "A stopped instance can be started again later; only termination is permanent."
  },
  {
    question: "When is it appropriate to STOP (not terminate) an EC2 instance?",
    choices: [
      "When its computing capacity is temporarily unnecessary",
      "When the instance will never be needed again",
      "When AWS is still preparing the instance",
      "When the instance must be permanently deleted"
    ],
    answer: 0,
    explanation: "Stop a running instance when its capacity is temporarily unnecessary. Terminate it when it is no longer needed."
  },
  {
    question: "Why is it important to understand EC2 instance lifecycle states?",
    choices: [
      "The state determines which AMI the instance uses",
      "The state can affect resource availability and charges",
      "The state decides the instance family",
      "The state sets the security group rules"
    ],
    answer: 1,
    explanation: "An instance's state can affect resource availability and charges."
  },
  {
    question: "What is the correct sequence for a newly launched instance to become available for use?",
    choices: ["Running → Pending", "Stopped → Running", "Pending → Running", "Terminated → Pending"],
    answer: 2,
    explanation: "Launch → pending (AWS prepares it) → running (available for use)."
  },
  {
    question: "What is an Elastic IP address?",
    choices: [
      "A private IPv4 address assigned automatically at launch",
      "A DNS name that changes each time an instance starts",
      "An IPv6 range assigned to a subnet",
      "A static public IPv4 address that can be associated with supported AWS resources"
    ],
    answer: 3,
    explanation: "An Elastic IP address is a static public IPv4 address that can be associated with supported resources, including EC2 instances."
  },
  {
    question: "How does an Elastic IP address differ from an automatically assigned public IPv4 address?",
    choices: [
      "It remains allocated to the AWS account until it is released",
      "It is private and cannot be reached from the internet",
      "It is released automatically whenever the instance stops",
      "It can only be used with Lambda functions"
    ],
    answer: 0,
    explanation: "Unlike an auto-assigned public IPv4 address, an Elastic IP stays allocated to the account until you release it."
  },
  {
    question: "A company replaces the EC2 instance behind its website but wants to keep the same public address. Which feature helps?",
    choices: ["Instance metadata", "Elastic IP address", "Key pair", "User data"],
    answer: 1,
    explanation: "An Elastic IP can be reassociated with another resource, keeping a consistent public address when the underlying instance changes."
  },
  {
    question: "Which statement about Elastic IP address charges is correct according to the handout?",
    choices: [
      "Elastic IP addresses are always free of charge",
      "Elastic IP addresses are free as long as they stay allocated",
      "AWS charges for public IPv4 addresses, including Elastic IPs, under current public IPv4 pricing",
      "Elastic IP addresses are billed per gigabyte stored"
    ],
    answer: 2,
    explanation: "AWS charges for public IPv4 addresses, including Elastic IP addresses, according to current AWS public IPv4 pricing."
  },
  {
    question: "What is EC2 instance metadata?",
    choices: [
      "Scripts that run automatically at launch",
      "A template used to create the instance",
      "Tags used for billing reports",
      "Information about a running instance that code on the instance can access"
    ],
    answer: 3,
    explanation: "Instance metadata holds information about a running instance (instance, network interfaces, other attributes) that apps or scripts on it can read."
  },
  {
    question: "Why would a script on an EC2 instance read instance metadata?",
    choices: [
      "To get information about the instance and its environment without storing it manually on the instance",
      "To change the instance type of the running instance",
      "To encrypt the instance's storage volumes",
      "To allocate a new Elastic IP address"
    ],
    answer: 0,
    explanation: "Metadata lets code get instance and network information (\"context without manual storage\") without that info being manually stored on the instance."
  },
  {
    question: "Commands supplied to run at launch are called ________, while information about a running instance is called ________.",
    choices: [
      "instance metadata; user data",
      "user data; instance metadata",
      "tags; user data",
      "AMI; tags"
    ],
    answer: 1,
    explanation: "User data = commands or scripts run at launch. Instance metadata = information about the running instance and its environment."
  },
  {
    question: "Amazon EC2 integrates with which service to monitor instances and collect performance metrics?",
    choices: ["Amazon ECR", "AWS Elastic Beanstalk", "Amazon CloudWatch", "AWS Fargate"],
    answer: 2,
    explanation: "EC2 integrates with Amazon CloudWatch for monitoring and performance metrics."
  },
  {
    question: "What is the order of the four CloudWatch monitoring steps shown in the slides?",
    choices: [
      "Observe → Collect → Improve → Evaluate",
      "Evaluate → Observe → Collect → Improve",
      "Collect → Evaluate → Improve → Observe",
      "Collect → Observe → Evaluate → Improve"
    ],
    answer: 3,
    explanation: "Collect metrics → Observe workload behavior → Evaluate performance and capacity → Improve scaling and cost decisions."
  },
  {
    question: "Monitoring information from CloudWatch can support later decisions about what?",
    choices: ["Scaling and cost optimization", "AMI selection and tagging", "Key pair rotation", "Container image builds"],
    answer: 0,
    explanation: "Monitoring metrics support later decisions about scaling and cost optimization."
  },

  // ---------- EC2 Cost Optimization ----------
  {
    question: "What are the four areas of EC2 cost optimization?",
    choices: [
      "Encryption, tagging, versioning, and logging",
      "Right-sizing, increasing elasticity, selecting pricing options, and optimizing storage",
      "Patching, monitoring, backups, and auditing",
      "Containers, serverless, VMs, and managed platforms"
    ],
    answer: 1,
    explanation: "EC2 cost optimization focuses on right-sizing, elasticity, pricing options, and storage, while you measure, monitor, and improve."
  },
  {
    question: "What is right-sizing?",
    choices: [
      "Adding instances automatically when demand rises",
      "Committing to one or three years of usage",
      "Selecting an instance type and size that match the workload's performance requirements",
      "Deleting unnecessary snapshots"
    ],
    answer: 2,
    explanation: "Right-sizing means choosing an instance type and size that match the workload's performance needs (\"match capacity to workload\")."
  },
  {
    question: "According to right-sizing, what is the risk of an UNDERSIZED instance?",
    choices: [
      "Unnecessary costs from unused resources",
      "Excess idle capacity",
      "Too many stored snapshots",
      "Poorer application performance"
    ],
    answer: 3,
    explanation: "An undersized instance can affect application performance (capacity risk). An oversized one causes unnecessary costs."
  },
  {
    question: "An EC2 instance provides far more resources than the workload uses. What is the result?",
    choices: ["Unnecessary costs", "Better security", "Lower latency storage", "Automatic interruption"],
    answer: 0,
    explanation: "An instance with more resources than needed (excess capacity) results in unnecessary costs."
  },
  {
    question: "What does elasticity allow?",
    choices: [
      "Choosing an instance image template",
      "Computing capacity to adjust according to workload demand",
      "A physical server dedicated to one customer",
      "Storing container images in a registry"
    ],
    answer: 1,
    explanation: "Elasticity lets computing capacity adjust with demand: add resources when demand rises, reduce them when it falls."
  },
  {
    question: "Which service automatically adjusts the NUMBER of EC2 instances according to defined conditions?",
    choices: ["Amazon CloudWatch", "Amazon ECR", "Amazon EC2 Auto Scaling", "AWS Lambda"],
    answer: 2,
    explanation: "Amazon EC2 Auto Scaling automatically adjusts the number of instances according to defined conditions."
  },
  {
    question: "A development server is only needed during office hours. Which cost practice from the handout fits?",
    choices: [
      "Move it to a Dedicated Host",
      "Increase its instance size",
      "Store it as an image in Amazon ECR",
      "Stop it when not required and start it again when needed"
    ],
    answer: 3,
    explanation: "For workloads that don't need to run continuously, stopping instances when unneeded and restarting them later increases elasticity."
  },
  {
    question: "Instead of keeping enough capacity for peak usage at all times, elasticity recommends:",
    choices: [
      "Adding resources when demand increases and reducing them when demand decreases",
      "Buying the largest instance type available",
      "Terminating all instances outside business hours permanently",
      "Running every workload on Spot Instances"
    ],
    answer: 0,
    explanation: "Elasticity adds resources when demand increases and reduces them when it decreases, instead of always provisioning for the peak."
  },
  {
    question: "A startup is launching a new app whose usage is changing and unpredictable, and it wants no long-term commitment. Which EC2 pricing option fits?",
    choices: ["Reserved Instances", "On-Demand Instances", "Dedicated Hosts", "Savings Plans"],
    answer: 1,
    explanation: "On-Demand Instances provide capacity with no long-term commitment and suit changing or unpredictable requirements."
  },
  {
    question: "Which EC2 pricing option gives reduced prices in exchange for a commitment to a consistent amount of compute usage for one or three years?",
    choices: ["On-Demand Instances", "Spot Instances", "Savings Plans", "Dedicated Hosts"],
    answer: 2,
    explanation: "Savings Plans give reduced prices for a 1- or 3-year commitment to a consistent amount of compute usage."
  },
  {
    question: "Which EC2 pricing option gives a billing discount for eligible EC2 instance usage in exchange for a one- or three-year commitment, suited to predictable workloads?",
    choices: ["On-Demand Instances", "Spot Instances", "Dedicated Hosts", "Reserved Instances"],
    answer: 3,
    explanation: "Reserved Instances give a billing discount for eligible usage with a 1- or 3-year commitment; they fit predictable workloads."
  },
  {
    question: "A batch-processing job can be paused and resumed and tolerates interruptions. Which pricing option uses spare EC2 capacity at discounted prices?",
    choices: ["Spot Instances", "On-Demand Instances", "Dedicated Hosts", "Reserved Instances"],
    answer: 0,
    explanation: "Spot Instances use spare EC2 capacity at discounted prices but can be interrupted, so they suit interruption-tolerant workloads."
  },
  {
    question: "A company must run software whose license requires a physical server dedicated to that company. Which pricing option fits?",
    choices: ["Spot Instances", "Dedicated Hosts", "Savings Plans", "On-Demand Instances"],
    answer: 1,
    explanation: "Dedicated Hosts provide a physical server dedicated to one customer, supporting compliance or software licensing requirements."
  },
  {
    question: "Which EC2 pricing option can AWS interrupt when it needs the capacity back?",
    choices: ["Reserved Instances", "Savings Plans", "Spot Instances", "Dedicated Hosts"],
    answer: 2,
    explanation: "AWS can interrupt Spot Instances when the capacity is needed."
  },
  {
    question: "What commitment terms apply to Savings Plans and Reserved Instances?",
    choices: ["6 months or 1 year", "2 or 4 years", "1 month to 1 year", "1 or 3 years"],
    answer: 3,
    explanation: "Both Savings Plans and Reserved Instances use a one- or three-year term."
  },
  {
    question: "Which factors should guide the choice of an EC2 pricing option?",
    choices: [
      "Workload duration, predictability, flexibility, and tolerance for interruption",
      "AMI source, number of tags, and key pair type",
      "Bucket name, object key, and metadata",
      "Container runtime, Kubernetes version, and image size"
    ],
    answer: 0,
    explanation: "Pricing choice should be based on workload duration, predictability, flexibility, and tolerance for interruption."
  },
  {
    question: "Savings Plans and Reserved Instances both need a 1- or 3-year commitment. What does the handout say the Savings Plans commitment is to?",
    choices: [
      "A specific physical server",
      "A consistent amount of compute usage",
      "Interruptible spare capacity",
      "No commitment at all"
    ],
    answer: 1,
    explanation: "Savings Plans commit to a consistent amount of compute usage. Reserved Instances give a billing discount on eligible EC2 instance usage."
  },
  {
    question: "Which action is part of OPTIMIZING STORAGE for EC2 costs?",
    choices: [
      "Buying Reserved Instances for every workload",
      "Choosing a different AMI",
      "Assigning more IAM roles",
      "Regularly reviewing unused storage and unnecessary snapshots"
    ],
    answer: 3,
    explanation: "Storage optimization means matching storage to needs, reviewing unused storage and unnecessary snapshots, and adjusting volumes as needs change."
  },
  {
    question: "How does the handout describe EC2 cost optimization?",
    choices: [
      "An ongoing process of measuring, monitoring, and improving",
      "A one-time task done only at launch",
      "A task handled entirely by AWS",
      "Something that only concerns pricing options"
    ],
    answer: 0,
    explanation: "EC2 cost optimization is ongoing: measure, monitor, and improve as workload requirements change, using tools like CloudWatch."
  },
  {
    question: "In the slides' storage-optimization flow (Match → Review → Adjust → Reassess), which step means finding unused storage and unnecessary snapshots?",
    choices: ["Match", "Review", "Adjust", "Reassess"],
    answer: 1,
    explanation: "Review = find unused storage and unnecessary snapshots. Match = choose capacity and performance. Adjust = change volumes. Reassess = use metrics to revisit choices."
  },
  {
    question: "In the slides' storage-optimization flow, which step means using metrics to revisit the instance, capacity, pricing, and storage choices?",
    choices: ["Match", "Adjust", "Reassess", "Review"],
    answer: 2,
    explanation: "Reassess uses metrics to revisit instance, capacity, pricing, and storage choices."
  },

  // ---------- Container Services ----------
  {
    question: "How do containers differ from virtual machines?",
    choices: [
      "Each container needs its own separate guest OS",
      "Containers are heavier and slower to start than VMs",
      "Containers cannot be isolated from one another",
      "Containers share the host's operating system instead of needing a separate guest OS"
    ],
    answer: 3,
    explanation: "Unlike VMs, containers share the host OS rather than requiring a separate guest OS for each application."
  },
  {
    question: "Because containers share the host operating system, they are generally:",
    choices: [
      "Lightweight and quicker to start than virtual machines",
      "Heavier and slower to start than virtual machines",
      "Limited to one container per host",
      "Unable to run on AWS"
    ],
    answer: 0,
    explanation: "Sharing the host OS makes containers lightweight and able to start more quickly than VMs."
  },
  {
    question: "In the slides' containers-versus-VMs comparison, which pair describes VIRTUAL MACHINES?",
    choices: [
      "Share the host OS; lightweight, faster startup",
      "Separate guest OS; server-level control; heavier runtime",
      "Package code and dependencies; share the host OS",
      "No servers to manage; runs only on events"
    ],
    answer: 1,
    explanation: "VMs: separate guest OS, server-level control, heavier runtime. Containers: share the host OS, package code and dependencies, lightweight."
  },
  {
    question: "What is the main benefit of packaging an application with its libraries, dependencies, and configuration in a container?",
    choices: [
      "It removes the need for any operating system",
      "It gives the application a dedicated physical server",
      "The application runs consistently across different computing environments",
      "It makes the application serverless"
    ],
    answer: 2,
    explanation: "Packaging the app with its libraries, dependencies, and configuration lets it run consistently across environments and makes deployment and scaling easier."
  },
  {
    question: "What is Docker?",
    choices: [
      "An AWS service for storing container images",
      "A managed Kubernetes service",
      "A pricing option for container workloads",
      "A software platform for building, packaging, and running containerized applications"
    ],
    answer: 3,
    explanation: "Docker is a software platform commonly used to build, package, and run containerized applications."
  },
  {
    question: "A Docker container is created from a:",
    choices: ["Container image", "Amazon Machine Image", "EBS snapshot", "Lambda function"],
    answer: 0,
    explanation: "A Docker container is created from a container image, which holds the app code and the components it needs to run."
  },
  {
    question: "Multiple containers can run on the same host while remaining:",
    choices: [
      "Merged into a single process",
      "Isolated from one another",
      "Forced to share one configuration",
      "Restricted to one Availability Zone each"
    ],
    answer: 1,
    explanation: "Multiple containers can run on one host while staying isolated, which suits apps made of independent components."
  },
  {
    question: "Containers are especially useful for applications that are composed of:",
    choices: [
      "A single component that never changes",
      "Only a database server",
      "Independent components that need to be deployed or scaled separately",
      "Workloads that need a separate guest OS each"
    ],
    answer: 2,
    explanation: "Containers suit apps built from independent components that must be deployed or scaled separately."
  },
  {
    question: "What is Amazon Elastic Container Service (ECS)?",
    choices: [
      "A managed registry for container images",
      "An open-source system for managing containers",
      "A serverless function service",
      "A managed container orchestration service for deploying, managing, and scaling containerized applications"
    ],
    answer: 3,
    explanation: "Amazon ECS is a managed container orchestration service for deploying, managing, and scaling containerized applications."
  },
  {
    question: "What does Amazon ECS coordinate?",
    choices: [
      "Where containers run, while keeping the desired number of containers running",
      "Which AMI each EC2 instance uses",
      "Which S3 storage class each object uses",
      "Which Lambda runtime each function uses"
    ],
    answer: 0,
    explanation: "ECS coordinates where containers run and helps maintain the desired count of running containers (\"places containers and maintains the desired count\")."
  },
  {
    question: "What are the two primary compute options for running containers with Amazon ECS?",
    choices: [
      "AWS Lambda and AWS Elastic Beanstalk",
      "Amazon EC2 and AWS Fargate",
      "Amazon EKS and Amazon ECR",
      "Amazon S3 and Amazon EBS"
    ],
    answer: 1,
    explanation: "With ECS, containers run on Amazon EC2 (more control) or AWS Fargate (no servers to manage)."
  },
  {
    question: "Which ECS compute option gives GREATER control over the underlying compute resources?",
    choices: ["AWS Fargate", "AWS Lambda", "Amazon EC2", "Amazon ECR"],
    answer: 2,
    explanation: "ECS on Amazon EC2 gives customer-managed capacity with more compute control. Fargate means less server administration."
  },
  {
    question: "When ECS runs containers on AWS Fargate, what does the customer specify?",
    choices: [
      "The AMI for each host",
      "Patches for the host operating system",
      "The physical servers to provision",
      "The resources needed by their containers"
    ],
    answer: 3,
    explanation: "With Fargate, customers specify the resources their containers need, while AWS manages the compute infrastructure."
  },
  {
    question: "What is Kubernetes?",
    choices: [
      "An open-source system for deploying, scaling, and managing containerized applications",
      "An AWS-only service for storing container images",
      "A Docker command for building images",
      "An EC2 pricing option for containers"
    ],
    answer: 0,
    explanation: "Kubernetes is an open-source system for deploying, scaling, and managing containerized apps; it groups containers and coordinates them across resources."
  },
  {
    question: "With Amazon EKS, which component does AWS manage to reduce operational effort?",
    choices: ["The container images", "The Kubernetes control plane", "The application code", "The customer's Docker builds"],
    answer: 1,
    explanation: "AWS manages the Kubernetes control plane in EKS, reducing the effort of maintaining the Kubernetes infrastructure."
  },
  {
    question: "Amazon EKS can run container workloads on which compute options?",
    choices: ["Amazon S3 or Amazon EBS", "AWS Lambda or Elastic Beanstalk", "Amazon EC2 or AWS Fargate", "Amazon ECR or Amazon ECS"],
    answer: 2,
    explanation: "Like ECS, EKS can run workloads on Amazon EC2 or AWS Fargate, depending on how much control and management is needed."
  },
  {
    question: "A team packages its app as a container image and needs a managed place to store it so ECS or EKS can pull it at deployment. Which service?",
    choices: ["AWS Fargate", "Amazon EKS", "Amazon S3 Glacier", "Amazon ECR"],
    answer: 3,
    explanation: "Amazon ECR is a managed container image registry for storing, managing, and retrieving images; ECS or EKS can use those images."
  },
  {
    question: "What is the order of the Amazon ECR deployment flow in the slides?",
    choices: [
      "Build → Store → Retrieve → Run",
      "Store → Build → Run → Retrieve",
      "Run → Build → Store → Retrieve",
      "Retrieve → Store → Build → Run"
    ],
    answer: 0,
    explanation: "Build (package the image) → Store (push to ECR) → Retrieve (ECS or EKS pulls it) → Run (deploy containers)."
  },
  {
    question: "A containerized service should run WITHOUT the team managing servers. What is the best starting point per the slides' knowledge check?",
    choices: ["Amazon EC2", "Amazon ECS with AWS Fargate", "AWS Elastic Beanstalk", "Amazon ECR"],
    answer: 1,
    explanation: "The knowledge check matches a containerized service with no server management to Amazon ECS with AWS Fargate."
  },
  {
    question: "An organization already runs Kubernetes applications and wants AWS to manage the Kubernetes control plane. Which service fits?",
    choices: ["Amazon ECS", "Amazon ECR", "Amazon EKS", "AWS Lambda"],
    answer: 2,
    explanation: "Amazon EKS is a managed Kubernetes service where AWS manages the control plane."
  },
  {
    question: "Per the slides' summary, which statement about container services is correct?",
    choices: [
      "ECR orchestrates containers; ECS stores images",
      "Fargate stores images; EKS runs functions",
      "Lambda orchestrates containers; Beanstalk stores images",
      "ECS and EKS orchestrate; ECR stores images"
    ],
    answer: 3,
    explanation: "Summary: ECS and EKS orchestrate containers; ECR stores container images."
  },

  // ---------- AWS Lambda ----------
  {
    question: "With AWS Lambda, which split of responsibilities is correct?",
    choices: [
      "Developers provide the code and configure when it runs; AWS manages the compute infrastructure",
      "Developers manage the servers; AWS writes the code",
      "Developers patch the guest OS; AWS configures the triggers",
      "Developers manage the Kubernetes control plane; AWS stores images"
    ],
    answer: 0,
    explanation: "In Lambda, developers provide code and configure when it runs, while AWS manages the underlying compute infrastructure."
  },
  {
    question: "What is a Lambda function?",
    choices: [
      "A virtual server launched from an AMI",
      "Code that performs a task together with configuration settings for how it operates",
      "A container image stored in a registry",
      "A managed environment of EC2 instances and load balancers"
    ],
    answer: 1,
    explanation: "Code in Lambda is organized into functions: the task code plus configuration settings that decide how the function operates."
  },
  {
    question: "Which of the following is NOT listed as a Lambda function configuration setting?",
    choices: ["Runtime environment", "Memory allocation", "Amazon Machine Image", "Timeout"],
    answer: 2,
    explanation: "Lambda settings include runtime, memory, timeout, and permissions. AMIs are for EC2 instances."
  },
  {
    question: "What is event-driven computing?",
    choices: [
      "Keeping a server running continuously to wait for requests",
      "Buying capacity for a one- or three-year term",
      "Packaging an app with its dependencies",
      "Computing in which an event causes a function to run"
    ],
    answer: 3,
    explanation: "In event-driven computing, an event (from AWS services or applications) causes a function to run."
  },
  {
    question: "Which of the following is NOT an example event from the handout that can invoke a Lambda function?",
    choices: [
      "An EC2 instance being right-sized",
      "An object uploaded to an Amazon S3 bucket",
      "Data added or changed in an Amazon DynamoDB table",
      "A scheduled event"
    ],
    answer: 0,
    explanation: "Listed triggers: S3 object upload, DynamoDB data change, an application request, and a scheduled event."
  },
  {
    question: "In \"How AWS Lambda Works,\" what happens right after an event or request invokes a function?",
    choices: [
      "The function code is uploaded",
      "Lambda allocates the resources required to run the function",
      "The customer provisions a server",
      "An AMI is selected"
    ],
    answer: 1,
    explanation: "The steps are: 1 Event invokes → 2 Lambda allocates resources → 3 code executes → 4 AWS manages environment → 5 resources scale."
  },
  {
    question: "What is the correct order of the five steps in how AWS Lambda works?",
    choices: [
      "Allocate → Event → Scale → Execute → Manage",
      "Execute → Allocate → Event → Manage → Scale",
      "Event → Allocate → Execute → Manage → Scale",
      "Event → Execute → Scale → Allocate → Manage"
    ],
    answer: 2,
    explanation: "Event → Allocate → Execute → Manage → Scale."
  },
  {
    question: "Lambda's \"pay for use\" benefit means charges are based on:",
    choices: [
      "A fixed monthly fee per function",
      "The number of servers you provision",
      "A one- or three-year commitment",
      "Requests and the compute resources consumed while functions execute"
    ],
    answer: 3,
    explanation: "Pay for use: charges are based on requests and the compute resources consumed during execution (usage-based charges)."
  },
  {
    question: "Which of the following is NOT a listed benefit of AWS Lambda?",
    choices: [
      "Full control of the guest operating system",
      "No server management",
      "Automatic scaling",
      "Integration with AWS services"
    ],
    answer: 0,
    explanation: "Lambda benefits: no server management, automatic scaling, pay for use, AWS service integration, flexible resource configuration. Guest OS control is EC2."
  },
  {
    question: "Which Lambda benefit refers to setting memory and execution settings to fit a function's needs?",
    choices: ["Automatic scaling", "Flexible resource configuration", "No server management", "Pay for use"],
    answer: 1,
    explanation: "Flexible resource configuration: memory and execution settings can be configured for each function."
  },
  {
    question: "Instead of keeping a continuously running server, when does a Lambda function run?",
    choices: ["Continuously, 24/7", "Only during business hours", "When it is invoked", "Only when an AMI is launched"],
    answer: 2,
    explanation: "A Lambda function runs when invoked and can scale automatically as the number of requests changes."
  },
  {
    question: "In the handout's Lambda use case, what does a function do when an image is uploaded to an S3 bucket?",
    choices: [
      "Deletes the image",
      "Copies the image to another Region",
      "Moves the image to S3 Glacier",
      "Creates a thumbnail version of the image"
    ],
    answer: 3,
    explanation: "The upload event invokes a Lambda function that creates a thumbnail version of the image."
  },
  {
    question: "Which Lambda use case in the handout automates an OPERATIONAL task?",
    choices: [
      "Invoking a function on a schedule to start or stop EC2 instances",
      "Creating thumbnails from uploaded images",
      "Storing container images for ECS",
      "Hosting a web app with health monitoring"
    ],
    answer: 0,
    explanation: "A function invoked on a schedule can start or stop EC2 instances, an example of automating operational tasks."
  },
  {
    question: "An image upload should automatically trigger thumbnail creation. Which service is the best starting point?",
    choices: ["Amazon EC2", "AWS Lambda", "Amazon EKS", "AWS Elastic Beanstalk"],
    answer: 1,
    explanation: "The knowledge check matches upload-triggered thumbnail creation to AWS Lambda (event-driven, serverless)."
  },
  {
    question: "Per the slides, a Lambda function can be invoked by which of the following?",
    choices: [
      "Only manual clicks in the console",
      "Only EC2 instance state changes",
      "An event, a request, or a schedule",
      "Only HTTP requests from browsers"
    ],
    answer: 2,
    explanation: "Lambda invocation comes from an event, request, or schedule."
  },
  {
    question: "Because AWS manages Lambda's servers, customers can focus on:",
    choices: [
      "Patching the host operating system",
      "Choosing EC2 instance families",
      "Managing the Kubernetes control plane",
      "Their function code and its configuration"
    ],
    answer: 3,
    explanation: "Customers focus on function code and configuration rather than server administration."
  },

  // ---------- AWS Elastic Beanstalk ----------
  {
    question: "What is AWS Elastic Beanstalk?",
    choices: [
      "A service for deploying and managing web applications in the AWS Cloud",
      "A registry for container images",
      "A serverless function service",
      "A static public IPv4 address service"
    ],
    answer: 0,
    explanation: "Elastic Beanstalk deploys and manages web applications: developers upload code, and it handles provisioning, load balancing, scaling, and health monitoring."
  },
  {
    question: "When you deploy an app through Elastic Beanstalk, what does the service create to hold the AWS resources the app needs?",
    choices: ["A bucket", "An environment", "A container registry", "A key pair"],
    answer: 1,
    explanation: "Beanstalk creates an environment containing the needed AWS resources, such as EC2 instances, load balancing, and scaling resources."
  },
  {
    question: "Which resources can an Elastic Beanstalk environment include, depending on the configuration?",
    choices: [
      "Only S3 buckets and Glacier vaults",
      "Only Lambda functions",
      "Amazon EC2 instances, load balancing, and scaling resources",
      "Only a Kubernetes control plane"
    ],
    answer: 2,
    explanation: "An environment can include EC2 instances, load balancing, and scaling resources."
  },
  {
    question: "Which of the following is NOT one of the supported Elastic Beanstalk platforms listed in the handout?",
    choices: ["Docker", "Go", "Ruby", "COBOL"],
    answer: 3,
    explanation: "The listed platforms are Docker, Go, Java, .NET, Node.js, PHP, Python, and Ruby."
  },
  {
    question: "How many supported platforms for Elastic Beanstalk are listed in the handout?",
    choices: ["Eight (8)", "Six (6)", "Seven (7)", "Ten (10)"],
    answer: 0,
    explanation: "Eight: Docker, Go, Java, .NET, Node.js, PHP, Python, Ruby."
  },
  {
    question: "In a typical Elastic Beanstalk deployment, which step comes right after selecting the platform?",
    choices: ["Configure the application environment", "Upload the application code", "Provision the resources", "Create the application"],
    answer: 1,
    explanation: "1 Create app → 2 Select platform → 3 Upload code → 4 Configure environment → 5 Provision resources → 6 Monitor and scale."
  },
  {
    question: "Which Elastic Beanstalk deployment step is performed BY Elastic Beanstalk rather than by the developer?",
    choices: ["Create the application", "Select the platform", "Provision the resources required to run the application", "Upload the application code"],
    answer: 2,
    explanation: "Steps 5 and 6 belong to Beanstalk: it provisions the resources and then monitors and scales the environment."
  },
  {
    question: "Which Elastic Beanstalk benefit means the underlying AWS resources stay accessible and configurable when more control is needed?",
    choices: ["Simplified deployment", "Scalability", "Health monitoring", "Developer control"],
    answer: 3,
    explanation: "Developer control: the supporting AWS resources remain accessible and can be configured when needed."
  },
  {
    question: "When the application code changes, what does Elastic Beanstalk let developers do?",
    choices: [
      "Deploy updated versions without manually rebuilding the whole supporting environment",
      "Only redeploy by creating a brand-new AWS account",
      "Convert the app into a Lambda function automatically",
      "Store the code as an AMI in Amazon ECR"
    ],
    answer: 0,
    explanation: "Developers can deploy updated versions without manually rebuilding the entire supporting environment."
  },
  {
    question: "A web app team wants managed provisioning, scaling, and health monitoring while focusing on code. Which service is the best starting point?",
    choices: ["Amazon EC2", "AWS Elastic Beanstalk", "Amazon ECR", "AWS Fargate"],
    answer: 1,
    explanation: "The knowledge check matches managed provisioning, scaling, and health monitoring for a web app to AWS Elastic Beanstalk."
  },
  {
    question: "A team needs guest operating system control and custom server software. Which service is the best starting point?",
    choices: ["AWS Lambda", "AWS Elastic Beanstalk", "Amazon EC2", "Amazon ECS with AWS Fargate"],
    answer: 2,
    explanation: "Guest OS control and custom server software point to Amazon EC2, which gives the most control."
  },
  {
    question: "Which Elastic Beanstalk benefit means developers can deploy applications without manually configuring each supporting AWS resource?",
    choices: ["Developer control", "Health monitoring", "Scalability", "Simplified deployment"],
    answer: 3,
    explanation: "Simplified deployment: apps are deployed without manually configuring each supporting resource."
  },
  {
    question: "Per the slides' summary on managed compute, which statement is correct?",
    choices: [
      "Lambda runs functions; Beanstalk manages apps",
      "Lambda manages apps; Beanstalk runs functions",
      "Lambda stores images; Beanstalk orchestrates containers",
      "Lambda provides VMs; Beanstalk provides Kubernetes"
    ],
    answer: 0,
    explanation: "Summary: Lambda runs functions; Elastic Beanstalk manages apps."
  }
]);
