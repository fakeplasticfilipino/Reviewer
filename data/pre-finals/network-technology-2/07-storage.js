// Pre-Finals · Network Technology 2 · 07 Handout 1 – Storage
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-07", [
  // ---------- Introduction ----------
  {
    question: "According to the handout, selecting an appropriate AWS storage service depends on which factors?",
    choices: [
      "Data type, access frequency, performance requirements, availability, and storage cost",
      "Instance family, AMI source, and key pair type",
      "Programming language, runtime, and timeout",
      "Number of developers, office location, and budget owner"
    ],
    answer: 0,
    explanation: "Storage selection depends on data type, access frequency, performance requirements, availability, and storage cost."
  },
  {
    question: "AWS storage services differ mainly in how data is:",
    choices: [
      "Priced per Region only",
      "Organized, accessed, and shared",
      "Encrypted by the customer only",
      "Copied to on-premises servers"
    ],
    answer: 1,
    explanation: "AWS storage services differ in how data is organized, accessed, and shared (blocks, objects, or files)."
  },

  // ---------- Amazon EBS ----------
  {
    question: "What type of storage does Amazon Elastic Block Store (EBS) provide?",
    choices: [
      "Object storage in buckets",
      "Shared NFS file storage",
      "Block-level storage for use with Amazon EC2 instances",
      "Low-cost archival storage classes"
    ],
    answer: 2,
    explanation: "Amazon EBS provides block-level storage for EC2 instances, storing data in volumes attached to them."
  },
  {
    question: "Once attached to an EC2 instance, an EBS volume is used similarly to:",
    choices: [
      "A website bucket",
      "A container image registry",
      "A shared network folder for many Linux servers",
      "A storage drive in a physical computer"
    ],
    answer: 3,
    explanation: "EBS volumes attach to EC2 instances and are used like the storage drives of a physical computer."
  },
  {
    question: "What does it mean that EBS volumes provide PERSISTENT storage?",
    choices: [
      "Data can remain available independently of the EC2 instance's running state",
      "Data is deleted whenever the instance stops",
      "Data can only be read, never written",
      "Data is automatically copied to every Region"
    ],
    answer: 0,
    explanation: "Persistent means data can stay available independently of the instance's running state."
  },
  {
    question: "Which of the following is NOT listed as a common use of Amazon EBS?",
    choices: [
      "Operating systems and boot volumes",
      "Static website hosting from a bucket",
      "Databases that need consistent storage performance",
      "Applications and application files"
    ],
    answer: 1,
    explanation: "EBS is used for OSs and boot volumes, applications, and databases. Static website hosting is an Amazon S3 use case."
  },
  {
    question: "After a new EBS volume is attached to an instance, what can be done before it stores files?",
    choices: [
      "It must be converted into an S3 bucket",
      "It must be copied to another Region",
      "It can be formatted with a file system",
      "It must be mounted through an EFS access point"
    ],
    answer: 2,
    explanation: "After attachment, the volume can be formatted with a file system and used to store application files or other data."
  },
  {
    question: "Where are EBS volumes created?",
    choices: [
      "Globally, across all Regions",
      "Inside an S3 bucket",
      "In an edge location",
      "Within a specific Availability Zone"
    ],
    answer: 3,
    explanation: "EBS volumes are created within a specific Availability Zone."
  },
  {
    question: "An EBS volume can be attached to compatible EC2 instances located:",
    choices: [
      "In the same Availability Zone",
      "In any Region worldwide",
      "Only on-premises",
      "In any Availability Zone, without restriction"
    ],
    answer: 0,
    explanation: "EBS volumes attach to compatible instances in the same Availability Zone, subject to volume type and attachment limits."
  },
  {
    question: "What does the ROOT EBS volume of an EC2 instance store?",
    choices: [
      "Only database backup files",
      "The operating system and files required to run the instance",
      "Container images for ECS",
      "Archived compliance records"
    ],
    answer: 1,
    explanation: "The root volume stores the OS and the files needed to run the instance."
  },
  {
    question: "Why would you attach an ADDITIONAL EBS volume to an instance?",
    choices: [
      "To replace the AMI",
      "To share files with many Linux servers over NFS",
      "To provide separate storage for application data, such as database files",
      "To get a static public IPv4 address"
    ],
    answer: 2,
    explanation: "Additional EBS volumes give separate storage for application data, such as database files."
  },
  {
    question: "What is the benefit of detaching an EBS volume and attaching it to another compatible instance in the same AZ?",
    choices: [
      "The data is automatically archived to Glacier",
      "The volume becomes accessible from every Region",
      "The volume is converted to HDD",
      "The data is retained and reused without recreating the storage resource"
    ],
    answer: 3,
    explanation: "Moving a detached volume to another instance in the same AZ lets the data be retained and reused without recreating the storage."
  },
  {
    question: "What is the order of the EBS volume attachment lifecycle in the slides?",
    choices: [
      "Create → Attach → Format → Use → Detach",
      "Attach → Create → Use → Format → Detach",
      "Format → Create → Attach → Detach → Use",
      "Create → Format → Detach → Attach → Use"
    ],
    answer: 0,
    explanation: "Create (choose capacity and type) → Attach (to a compatible instance) → Format (new volume) → Use → Detach (retain and reuse data)."
  },
  {
    question: "In the EBS volume attachment lifecycle, which step is described as \"Prepare a new volume when needed\"?",
    choices: ["Create", "Format", "Attach", "Detach"],
    answer: 1,
    explanation: "Format prepares a new volume when needed. Create chooses capacity and volume type."
  },
  {
    question: "What are the two main categories of Amazon EBS volume types?",
    choices: [
      "Standard and Infrequent Access",
      "Regional and One Zone",
      "Solid State Drive (SSD) and Hard Disk Drive (HDD)",
      "Instant and Flexible"
    ],
    answer: 2,
    explanation: "EBS volume types fall into two categories: SSD and HDD."
  },
  {
    question: "SSD-backed EBS volumes are designed for workloads that need:",
    choices: [
      "Large amounts of sequential data at high throughput",
      "Retrieval times measured in hours",
      "Shared access from many instances",
      "Frequent read and write operations with low latency"
    ],
    answer: 3,
    explanation: "SSD volumes suit frequent read/write operations with low latency, such as boot volumes and transactional databases."
  },
  {
    question: "HDD-backed EBS volumes are designed for:",
    choices: [
      "Throughput-intensive workloads that process large amounts of sequential data",
      "Frequent small reads and writes with very low latency",
      "Boot volumes for EC2 instances",
      "Rarely accessed archives retrieved in milliseconds"
    ],
    answer: 0,
    explanation: "HDD volumes suit throughput-intensive workloads with large sequential data, such as log processing."
  },
  {
    question: "Which EBS volume category is commonly used for BOOT volumes?",
    choices: ["HDD volumes", "SSD volumes", "EFS Archive", "S3 Standard-IA"],
    answer: 1,
    explanation: "SSD volumes are commonly used for boot volumes, transactional databases, and responsive applications."
  },
  {
    question: "A company processes large log files sequentially and needs high throughput. Which EBS volume category fits?",
    choices: ["SSD volumes", "EFS Standard", "HDD volumes", "S3 Glacier Instant Retrieval"],
    answer: 2,
    explanation: "Log processing and large-scale data processing are listed HDD use cases."
  },
  {
    question: "A transactional database needs responsive, low-latency storage. Which EBS volume category fits?",
    choices: ["HDD volumes", "S3 One Zone-IA", "EFS Infrequent Access", "SSD volumes"],
    answer: 3,
    explanation: "Transactional databases are listed under SSD volumes (frequent read/write, low latency)."
  },
  {
    question: "Which performance requirements decide the appropriate EBS volume type?",
    choices: [
      "IOPS, throughput, and latency",
      "Bucket name, key, and metadata",
      "Runtime, memory, and timeout",
      "Retrieval tier, restore time, and Object Lock"
    ],
    answer: 0,
    explanation: "The right volume type depends on input/output operations per second (IOPS), throughput, and latency."
  },
  {
    question: "In EBS terms, what does IOPS stand for?",
    choices: [
      "Internal object protection system",
      "Input/output operations per second",
      "Instance operating performance score",
      "Integrated online provisioning service"
    ],
    answer: 1,
    explanation: "IOPS = input/output operations per second, one of the EBS performance factors."
  },
  {
    question: "What is an EBS snapshot?",
    choices: [
      "A template used to launch an EC2 instance",
      "A copy of an S3 bucket in another Region",
      "A point-in-time backup of an EBS volume",
      "A shared file system for Linux instances"
    ],
    answer: 2,
    explanation: "An EBS snapshot is a point-in-time backup of an EBS volume."
  },
  {
    question: "What can EBS snapshots be used for?",
    choices: [
      "Running serverless functions",
      "Assigning static public IPs",
      "Storing container images",
      "Protecting data and creating new volumes for recovery or duplication"
    ],
    answer: 3,
    explanation: "Snapshots protect stored data and can create new EBS volumes when recovery or duplication is needed."
  },
  {
    question: "EBS snapshots are incremental by default. What does this mean?",
    choices: [
      "After the initial snapshot, later snapshots store only the blocks changed since the previous one",
      "Every snapshot copies the entire volume again",
      "Snapshots are taken every hour automatically",
      "Snapshots can only be restored in increments of 1 GB"
    ],
    answer: 0,
    explanation: "After the first full snapshot, each later one stores only the blocks changed since the previous snapshot."
  },
  {
    question: "What is the main advantage of EBS snapshots being incremental?",
    choices: [
      "They can be read in milliseconds",
      "They reduce the amount of additional backup storage required",
      "They allow attachment in any Region",
      "They remove the need for encryption"
    ],
    answer: 1,
    explanation: "Storing only changed blocks reduces the extra backup storage needed."
  },
  {
    question: "Where are EBS snapshots stored?",
    choices: [
      "On the root volume of the instance",
      "In Amazon EFS file systems",
      "In Amazon S3 infrastructure managed by AWS",
      "In Amazon ECR"
    ],
    answer: 2,
    explanation: "EBS snapshots are stored in Amazon S3 infrastructure managed by AWS."
  },
  {
    question: "Within the same Region, what can an EBS snapshot be used to do?",
    choices: [
      "Create a new EFS file system",
      "Create a new S3 bucket",
      "Attach the original volume to any AZ",
      "Create new volumes in different Availability Zones"
    ],
    answer: 3,
    explanation: "Snapshots can create new volumes in different AZs within the same Region."
  },
  {
    question: "To create an EBS volume from a snapshot in ANOTHER Region, what must be done first?",
    choices: [
      "Copy the snapshot to that Region",
      "Detach the volume and attach it in the other Region",
      "Convert the snapshot into an AMI",
      "Enable S3 Versioning on the snapshot"
    ],
    answer: 0,
    explanation: "To create a volume in another Region, the snapshot must first be copied to that Region."
  },
  {
    question: "An EBS volume's data in us-east-1a must be used by an instance in us-east-1b (same Region). What is the approach from the material?",
    choices: [
      "Attach the volume directly across Availability Zones",
      "Take a snapshot and create a new volume from it in the other Availability Zone",
      "Move the volume into an S3 bucket",
      "Enable EFS lifecycle management"
    ],
    answer: 1,
    explanation: "Volumes attach only within their AZ, but snapshots can create new volumes in another AZ of the same Region."
  },
  {
    question: "Which of the following is NOT a listed benefit of Amazon EBS?",
    choices: [
      "Persistent storage",
      "Flexible capacity",
      "Designed for 11 nines durability across storage classes",
      "Encryption of volumes and snapshots"
    ],
    answer: 2,
    explanation: "EBS benefits: persistence, flexible capacity, performance options, data protection (snapshots), encryption. 11 nines across storage classes describes S3."
  },
  {
    question: "EBS data can remain available when an instance stops or a volume is detached, subject to what?",
    choices: [
      "The S3 storage class",
      "The Lambda timeout",
      "The number of tags",
      "The configured deletion settings"
    ],
    answer: 3,
    explanation: "Persistence is \"subject to the configured deletion settings.\""
  },
  {
    question: "Which EBS benefit means storage capacity and supported performance settings can be changed as needs change?",
    choices: ["Flexible capacity", "Persistent storage", "Data protection", "Encryption"],
    answer: 0,
    explanation: "Flexible capacity: capacity and supported performance settings can be modified with workload requirements."
  },
  {
    question: "Which feature provides EBS's \"data protection\" benefit?",
    choices: ["Object Lock", "Snapshots", "Access points", "Block Public Access"],
    answer: 1,
    explanation: "For EBS, data protection comes from snapshots, which back up and restore volume data."
  },
  {
    question: "What does Amazon EBS support encrypting?",
    choices: [
      "Only the instance's IAM role",
      "Only the security group rules",
      "Volumes and snapshots",
      "Only the Elastic IP address"
    ],
    answer: 2,
    explanation: "EBS supports encryption of volumes and snapshots to protect stored data."
  },
  {
    question: "A transactional database needs consistent attached storage performance. Which service best fits per the knowledge check?",
    choices: ["Amazon S3", "Amazon EFS", "Amazon S3 Glacier", "Amazon EBS"],
    answer: 3,
    explanation: "Consistent attached (drive-like) storage for a database on an instance points to Amazon EBS."
  },
  {
    question: "The slides' summary question \"Does one EC2 workload need drive-like block storage?\" points to which service?",
    choices: ["Amazon EBS", "Amazon S3", "Amazon EFS", "Amazon S3 Glacier"],
    answer: 0,
    explanation: "EBS = drive-like block storage for one EC2 workload, with persistent volumes and snapshots."
  },

  // ---------- Amazon S3 ----------
  {
    question: "What kind of storage service is Amazon S3?",
    choices: ["Block storage", "Object storage", "File storage", "Instance store"],
    answer: 1,
    explanation: "Amazon Simple Storage Service is an object storage service for storing and retrieving data from the AWS Cloud."
  },
  {
    question: "Amazon S3 stores data as objects within containers called:",
    choices: ["Volumes", "File systems", "Buckets", "Snapshots"],
    answer: 2,
    explanation: "S3 stores data as objects within containers called buckets."
  },
  {
    question: "How does Amazon S3 differ from block storage?",
    choices: [
      "S3 organizes data into volumes attached to instances",
      "S3 must be formatted with a file system before use",
      "S3 can only store database files",
      "S3 stores data as objects in buckets instead of organizing it into volumes"
    ],
    answer: 3,
    explanation: "Block storage organizes data into volumes; S3 stores data as objects within buckets."
  },
  {
    question: "Which of the following is NOT a listed common use of Amazon S3?",
    choices: [
      "Boot volume for an EC2 instance",
      "Data backup",
      "Static website hosting",
      "Data analytics"
    ],
    answer: 0,
    explanation: "S3 uses: data backup, content storage, static website hosting, and data analytics. Boot volumes are EBS (SSD)."
  },
  {
    question: "In Amazon S3, what is a bucket?",
    choices: [
      "The unique identifier of an object",
      "A container used to organize and store objects",
      "Information such as an object's content type",
      "A point-in-time backup"
    ],
    answer: 1,
    explanation: "A bucket is a container for storing and organizing objects."
  },
  {
    question: "In Amazon S3, what does an object consist of?",
    choices: [
      "Only the bucket name",
      "A volume and its snapshot",
      "The stored data and its associated metadata",
      "A file system and its mount targets"
    ],
    answer: 2,
    explanation: "An object is the stored data (individual file) together with its associated metadata."
  },
  {
    question: "In Amazon S3, what is an object key?",
    choices: [
      "An encryption key for the bucket",
      "A credential to log in to an EC2 instance",
      "A metadata field for content type",
      "A unique identifier used to locate an object within a bucket"
    ],
    answer: 3,
    explanation: "Object keys are unique identifiers that locate objects within a bucket."
  },
  {
    question: "In Amazon S3, an object's content type and other properties are examples of what?",
    choices: ["Metadata", "Object keys", "Bucket policies", "Storage classes"],
    answer: 0,
    explanation: "Metadata is information about an object, such as its content type and other properties."
  },
  {
    question: "Which statement about general purpose S3 bucket names and location is correct?",
    choices: [
      "Names need only be unique within your account, and buckets span all Regions",
      "Names are globally unique within an AWS partition, and each bucket is created in a specific Region",
      "Names are unique per Availability Zone, and buckets live in one AZ",
      "Names are assigned randomly by AWS, and buckets have no location"
    ],
    answer: 1,
    explanation: "Each general purpose bucket has a globally unique name within an AWS partition and is created in a specific Region."
  },
  {
    question: "A bucket named website-assets holds hero.jpg, guide.pdf, and app.js. What identifies each object within the bucket?",
    choices: ["Its storage class", "Its bucket policy", "Its key", "Its Availability Zone"],
    answer: 2,
    explanation: "Each object is identified by its key within the bucket (e.g., hero.jpg)."
  },
  {
    question: "In the website-assets example, what is needed to access an object?",
    choices: [
      "An EC2 key pair and a security group",
      "A Lambda function and a schedule",
      "An EFS access point and NFS",
      "Its corresponding key and appropriate permissions"
    ],
    answer: 3,
    explanation: "Each object can be accessed using its key and appropriate permissions."
  },
  {
    question: "Which S3 benefit means you can store large amounts of data without provisioning storage capacity in advance?",
    choices: ["Scalability", "Durability", "Storage flexibility", "Automated management"],
    answer: 0,
    explanation: "Scalability: S3 stores large amounts of data without provisioning capacity in advance."
  },
  {
    question: "Amazon S3 storage classes differ in which characteristics?",
    choices: [
      "Instance family, AMI, and key pair",
      "Cost, availability characteristics, retrieval options, and minimum storage duration",
      "Runtime, memory, and timeout",
      "IOPS, sequential throughput, and boot support"
    ],
    answer: 1,
    explanation: "S3 storage classes differ in cost, availability characteristics, retrieval options, and minimum storage duration requirements."
  },
  {
    question: "Which S3 storage class is designed for frequently accessed data that requires high availability and low-latency access?",
    choices: ["S3 Standard-IA", "S3 Glacier Instant Retrieval", "S3 Standard", "S3 One Zone-IA"],
    answer: 2,
    explanation: "S3 Standard is for frequently accessed data with high availability and low-latency access."
  },
  {
    question: "Which S3 storage class automatically moves eligible objects between access tiers based on changing access patterns?",
    choices: ["S3 Standard", "S3 Glacier Flexible Retrieval", "S3 One Zone-IA", "S3 Intelligent-Tiering"],
    answer: 3,
    explanation: "S3 Intelligent-Tiering moves eligible objects between access tiers as access patterns change, to optimize cost."
  },
  {
    question: "Which S3 storage class is for data accessed less frequently but needing rapid retrieval when needed, and is NOT limited to the single-AZ option?",
    choices: ["S3 Standard-IA", "S3 One Zone-IA", "S3 Glacier Deep Archive", "S3 Intelligent-Tiering"],
    answer: 0,
    explanation: "S3 Standard-Infrequent Access is for less frequently accessed data that still needs rapid retrieval. One Zone-IA stores data in a single AZ."
  },
  {
    question: "Which S3 storage class stores data in a single Availability Zone and suits infrequently accessed data that can be recreated or is protected by another copy?",
    choices: ["S3 Standard-IA", "S3 One Zone-IA", "S3 Standard", "S3 Glacier Instant Retrieval"],
    answer: 1,
    explanation: "S3 One Zone-IA stores data in one AZ, so it fits recreatable or otherwise-protected infrequent data."
  },
  {
    question: "Which S3 storage class is designed for rarely accessed archival data that still requires retrieval in milliseconds?",
    choices: ["S3 Glacier Flexible Retrieval", "S3 Glacier Deep Archive", "S3 Glacier Instant Retrieval", "S3 Intelligent-Tiering"],
    answer: 2,
    explanation: "S3 Glacier Instant Retrieval serves rarely accessed archives with millisecond retrieval."
  },
  {
    question: "Which S3 storage class is designed for archival data that can tolerate retrieval times from minutes to hours?",
    choices: ["S3 Glacier Instant Retrieval", "S3 Standard-IA", "S3 One Zone-IA", "S3 Glacier Flexible Retrieval"],
    answer: 3,
    explanation: "S3 Glacier Flexible Retrieval offers retrieval from minutes to hours."
  },
  {
    question: "Which S3 storage class is designed for long-term archival data that is rarely accessed and can tolerate retrieval measured in hours?",
    choices: ["S3 Glacier Deep Archive", "S3 Glacier Instant Retrieval", "S3 Intelligent-Tiering", "S3 Standard"],
    answer: 0,
    explanation: "S3 Glacier Deep Archive is for long-term, very rarely accessed data with retrieval measured in hours, at low cost."
  },
  {
    question: "A company's data has changing or unknown access patterns, and it wants storage costs optimized automatically. Which S3 storage class fits?",
    choices: ["S3 One Zone-IA", "S3 Intelligent-Tiering", "S3 Glacier Deep Archive", "S3 Standard"],
    answer: 1,
    explanation: "Intelligent-Tiering is for changing or unknown access and moves objects between tiers automatically."
  },
  {
    question: "A company keeps thumbnail copies that are infrequently accessed and can easily be recreated from the originals. Which S3 class fits?",
    choices: ["S3 Standard", "S3 Intelligent-Tiering", "S3 One Zone-IA", "S3 Glacier Flexible Retrieval"],
    answer: 2,
    explanation: "One Zone-IA suits recreatable infrequent data, since it stores data in a single Availability Zone."
  },
  {
    question: "A news website stores images that are viewed constantly and must load with low latency. Which S3 storage class fits?",
    choices: ["S3 Glacier Instant Retrieval", "S3 Standard-IA", "S3 One Zone-IA", "S3 Standard"],
    answer: 3,
    explanation: "Frequently accessed data needing high availability and low latency belongs in S3 Standard."
  },
  {
    question: "Monthly reports are opened only a few times a month but must be retrieved quickly, and they cannot be recreated. Which S3 storage class fits?",
    choices: ["S3 Standard-IA", "S3 Glacier Deep Archive", "S3 One Zone-IA", "S3 Glacier Flexible Retrieval"],
    answer: 0,
    explanation: "Standard-IA is for less frequently accessed data that needs rapid retrieval. One Zone-IA is only for recreatable data."
  },
  {
    question: "A hospital archives images that are rarely viewed, but when a doctor needs one it must open in milliseconds. Which storage class fits?",
    choices: ["S3 Glacier Deep Archive", "S3 Glacier Instant Retrieval", "S3 Glacier Flexible Retrieval", "S3 Intelligent-Tiering"],
    answer: 1,
    explanation: "Rarely accessed archival data that still needs millisecond retrieval → S3 Glacier Instant Retrieval."
  },
  {
    question: "Which S3 storage class keeps data in only ONE Availability Zone?",
    choices: ["S3 Standard", "S3 Standard-IA", "S3 One Zone-IA", "S3 Intelligent-Tiering"],
    answer: 2,
    explanation: "S3 One Zone-IA stores data in a single Availability Zone, as its name says."
  },
  {
    question: "How many common Amazon S3 storage classes are listed in the handout?",
    choices: ["Four (4)", "Five (5)", "Six (6)", "Seven (7)"],
    answer: 3,
    explanation: "Seven: Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier Instant Retrieval, Glacier Flexible Retrieval, Glacier Deep Archive."
  },
  {
    question: "Selecting an S3 storage class depends on which considerations?",
    choices: [
      "How often data is accessed, how quickly it must be retrieved, and cost requirements",
      "Which AMI and instance type are used",
      "How many containers run on a host",
      "Which programming language the app uses"
    ],
    answer: 0,
    explanation: "Choose a class by access frequency, required retrieval speed, and the cost requirements of the workload."
  },

  // ---------- S3 Versioning ----------
  {
    question: "What does S3 Versioning allow?",
    choices: [
      "Copying buckets to another Region automatically",
      "Keeping multiple versions of an object within the same bucket",
      "Running different versions of a Lambda runtime",
      "Mounting a bucket on several instances"
    ],
    answer: 1,
    explanation: "S3 Versioning keeps multiple versions of an object in the same bucket."
  },
  {
    question: "With versioning enabled, what happens when you upload an object with the SAME key as an existing object?",
    choices: [
      "The upload is rejected",
      "The existing object is permanently replaced",
      "A new version is created instead of permanently replacing the existing one",
      "The old object is moved to Glacier automatically"
    ],
    answer: 2,
    explanation: "With versioning, uploading the same key creates a new version rather than permanently replacing the existing one."
  },
  {
    question: "S3 Versioning mainly helps protect data against:",
    choices: [
      "Slow retrieval times",
      "High storage costs",
      "Unintended public access",
      "Accidental overwriting and deletion"
    ],
    answer: 3,
    explanation: "Versioning protects against accidental overwrites and deletions; previous versions can be retrieved."
  },
  {
    question: "At what level must S3 Versioning be enabled?",
    choices: ["Bucket level", "Object level", "Account level", "Availability Zone level"],
    answer: 0,
    explanation: "Versioning must be enabled at the bucket level."
  },
  {
    question: "Once S3 Versioning has been enabled on a bucket, which statement is true?",
    choices: [
      "It can be turned off so the bucket becomes unversioned again",
      "It can be suspended, but the bucket cannot return to an unversioned state",
      "It can never be suspended",
      "It automatically deletes old versions after 30 days"
    ],
    answer: 1,
    explanation: "Once enabled, versioning can be suspended but not disabled; the bucket cannot go back to unversioned."
  },
  {
    question: "In the slides' versioning example (v1 original, v2 same key uploaded again, v3), what is v3?",
    choices: ["The deleted version", "The original object", "The latest version", "A lifecycle rule"],
    answer: 2,
    explanation: "v3 is the latest version; v1 and v2 remain as previous versions for recovery."
  },

  // ---------- S3 Lifecycle ----------
  {
    question: "What does Amazon S3 Lifecycle management allow?",
    choices: [
      "Manually copying each object to a new bucket",
      "Launching EC2 instances on a schedule",
      "Preventing public access to buckets",
      "Defining rules that automatically transition or expire objects over their lifecycle"
    ],
    answer: 3,
    explanation: "S3 Lifecycle rules automatically manage objects by transitioning them to other storage classes or expiring them."
  },
  {
    question: "Which S3 Lifecycle action moves eligible objects to lower-cost storage classes as access needs change?",
    choices: ["Transitioning objects", "Expiring objects", "Removing incomplete uploads", "Enabling versioning"],
    answer: 0,
    explanation: "Transitioning objects moves them to lower-cost storage classes as their access requirements change."
  },
  {
    question: "Which S3 Lifecycle action automatically deletes objects after a specified period?",
    choices: ["Transitioning objects", "Expiring objects", "Managing previous versions", "Removing incomplete uploads"],
    answer: 1,
    explanation: "Expiring objects automatically deletes them after a specified period."
  },
  {
    question: "Which S3 Lifecycle action transitions or expires NONCURRENT object versions when versioning is enabled?",
    choices: ["Expiring objects", "Removing incomplete uploads", "Managing previous versions", "Transitioning objects"],
    answer: 2,
    explanation: "Managing previous versions transitions or expires noncurrent versions in a versioned bucket."
  },
  {
    question: "Which S3 Lifecycle action aborts incomplete multipart uploads after a specified number of days?",
    choices: ["Expiring objects", "Transitioning objects", "Managing previous versions", "Removing incomplete uploads"],
    answer: 3,
    explanation: "Removing incomplete uploads aborts incomplete multipart uploads after a chosen number of days."
  },
  {
    question: "An organization wants older backup files moved to an archival class and deleted after the retention period, automatically. What should it configure?",
    choices: ["An S3 Lifecycle rule", "An S3 bucket policy", "S3 Block Public Access", "An EFS access point"],
    answer: 0,
    explanation: "A lifecycle rule can transition older backups to an archival class and expire them after retention."
  },
  {
    question: "Backup objects should move automatically to lower-cost storage as they age. Which service best fits per the knowledge check?",
    choices: ["Amazon EBS", "Amazon S3", "Amazon EFS", "Amazon EC2"],
    answer: 1,
    explanation: "The knowledge check answer is Amazon S3, using S3 Lifecycle rules to transition aging objects."
  },
  {
    question: "Which of the following is NOT an S3 Lifecycle rule action listed in the handout?",
    choices: ["Transitioning objects", "Expiring objects", "Creating EBS snapshots", "Removing incomplete uploads"],
    answer: 2,
    explanation: "Lifecycle actions: transitioning, expiring, managing previous versions, removing incomplete uploads. EBS snapshots are a separate EBS feature."
  },

  // ---------- S3 Security ----------
  {
    question: "Which S3 security mechanism defines permissions that allow or deny USERS AND ROLES access to S3 resources?",
    choices: ["Bucket policies", "S3 Block Public Access", "Access logging", "IAM policies"],
    answer: 3,
    explanation: "IAM policies define permissions that allow or deny users and roles access to S3 resources."
  },
  {
    question: "Which S3 security mechanism is a RESOURCE-BASED policy that controls access to buckets and their objects?",
    choices: ["Bucket policies", "IAM policies", "Access logging", "Encryption"],
    answer: 0,
    explanation: "Bucket policies are resource-based policies attached to buckets and their objects."
  },
  {
    question: "Which S3 feature consists of settings that help prevent unintended public access to buckets and objects?",
    choices: ["Access logging", "S3 Block Public Access", "S3 Versioning", "S3 Intelligent-Tiering"],
    answer: 1,
    explanation: "S3 Block Public Access settings help prevent unintended public exposure."
  },
  {
    question: "Which statement about Amazon S3 encryption is correct according to the handout?",
    choices: [
      "S3 never encrypts data unless the customer writes custom code",
      "Only Glacier classes can be encrypted",
      "S3 automatically encrypts new object uploads by default with server-side encryption",
      "Encryption is only available for EBS, not S3"
    ],
    answer: 2,
    explanation: "S3 protects stored data with server-side encryption and automatically encrypts new uploads by default."
  },
  {
    question: "Which S3 feature provides records of requests made to buckets once it is configured?",
    choices: ["Bucket policies", "S3 Versioning", "S3 Block Public Access", "Server access logging"],
    answer: 3,
    explanation: "Access logging provides records of bucket requests when server access logging is configured."
  },
  {
    question: "Which principle should S3 access permissions follow?",
    choices: [
      "Principle of least privilege",
      "Principle of maximum access",
      "Principle of shared credentials",
      "Principle of public by default"
    ],
    answer: 0,
    explanation: "Least privilege: grant only the permissions required to perform authorized tasks."
  },
  {
    question: "A company is worried that someone may accidentally make a bucket of private files public. Which feature directly addresses this?",
    choices: ["S3 Lifecycle", "S3 Block Public Access", "S3 Intelligent-Tiering", "S3 Glacier Deep Archive"],
    answer: 1,
    explanation: "Block Public Access helps prevent unintended public access to buckets and objects."
  },
  {
    question: "An auditor needs records of the requests made to a bucket. Which S3 feature should be configured?",
    choices: ["S3 Versioning", "Bucket policies", "Server access logging", "S3 Object Lock"],
    answer: 2,
    explanation: "Server access logging records requests made to buckets."
  },
  {
    question: "Which pairing correctly contrasts IAM policies and bucket policies for S3?",
    choices: [
      "IAM policies: attached to objects; bucket policies: attached to users",
      "IAM policies: encrypt data; bucket policies: log requests",
      "IAM policies: move objects to Glacier; bucket policies: expire objects",
      "IAM policies: permissions for users and roles; bucket policies: resource-based, on buckets and objects"
    ],
    answer: 3,
    explanation: "IAM policies grant or deny users and roles. Bucket policies are resource-based and attached to buckets and objects."
  },

  // ---------- S3 Benefits ----------
  {
    question: "Amazon S3 is designed for what durability of objects across its storage classes?",
    choices: ["99.999999999% (11 nines)", "99.9% (3 nines)", "99.99% (4 nines)", "99.999% (5 nines)"],
    answer: 0,
    explanation: "S3 is designed for 99.999999999% (11 nines) durability across its storage classes."
  },
  {
    question: "Which S3 benefit refers to its 99.999999999% design for objects?",
    choices: ["Scalability", "Durability", "Storage flexibility", "Automated management"],
    answer: 1,
    explanation: "Durability = designed for 11 nines durability of objects."
  },
  {
    question: "Which S3 benefit means lifecycle rules help manage data retention and storage costs?",
    choices: ["Durability", "Scalability", "Automated management", "Data protection"],
    answer: 2,
    explanation: "Automated management: lifecycle rules manage retention and storage costs."
  },
  {
    question: "Which S3 benefit means it provides storage classes for different access patterns and retention requirements?",
    choices: ["Durability", "Scalability", "Data protection", "Storage flexibility"],
    answer: 3,
    explanation: "Storage flexibility: classes for different access patterns and retention requirements."
  },
  {
    question: "S3's \"data protection\" benefit is provided by which features?",
    choices: [
      "Versioning, encryption, and access controls",
      "Snapshots, SSD, and HDD",
      "Access points, NFS, and mount targets",
      "Auto Scaling, CloudWatch, and Spot"
    ],
    answer: 0,
    explanation: "S3 data protection comes from versioning, encryption, and access controls."
  },
  {
    question: "The slides' summary question \"Does the application store and retrieve complete objects?\" points to which service?",
    choices: ["Amazon EBS", "Amazon S3", "Amazon EFS", "Amazon EC2"],
    answer: 1,
    explanation: "S3 is for storing and retrieving complete objects (buckets, keys, classes, versioning, lifecycle)."
  },

  // ---------- Amazon EFS ----------
  {
    question: "What is Amazon Elastic File System (EFS)?",
    choices: [
      "Block storage volumes for a single instance",
      "An object store with buckets",
      "A managed file storage service providing shared file storage for applications in AWS",
      "A set of archival storage classes"
    ],
    answer: 2,
    explanation: "Amazon EFS is a managed file storage service that provides shared file storage."
  },
  {
    question: "How does Amazon EFS differ from block storage?",
    choices: [
      "EFS stores data as objects in buckets",
      "EFS is only for Windows workloads",
      "EFS must be formatted before every use",
      "EFS uses a file system that multiple computing resources can access simultaneously"
    ],
    answer: 3,
    explanation: "Block storage gives volumes to individual resources; EFS gives a file system many resources can access at once."
  },
  {
    question: "Which protocol does Amazon EFS support?",
    choices: ["Network File System (NFS)", "Server Message Block only", "File Transfer Protocol only", "Simple Mail Transfer Protocol"],
    answer: 0,
    explanation: "Amazon EFS supports the Network File System (NFS) protocol."
  },
  {
    question: "Amazon EFS is designed for which kind of workloads?",
    choices: ["Windows-only workloads", "Linux-based workloads", "Mainframe workloads", "Only serverless workloads"],
    answer: 1,
    explanation: "EFS is designed for Linux-based workloads."
  },
  {
    question: "Which of the following is NOT a listed common use of Amazon EFS?",
    choices: ["Web applications", "Content management systems", "Long-term compliance archives with hours-long retrieval", "Data processing workloads"],
    answer: 2,
    explanation: "EFS is for shared-access apps: web apps, content management, data processing. Long-term archives with hours-long retrieval are S3 Glacier."
  },
  {
    question: "How does an EFS file system organize data?",
    choices: ["Into buckets and keys", "Into blocks on a single volume", "Into container images", "Into files and directories"],
    answer: 3,
    explanation: "An EFS file system organizes data into files and directories."
  },
  {
    question: "Which operations can applications perform on EFS files?",
    choices: [
      "Standard file system operations: create, read, modify, and delete",
      "Only read operations",
      "Only uploads through object keys",
      "Only restore requests"
    ],
    answer: 0,
    explanation: "Applications use standard file system operations such as creating, reading, modifying, and deleting files."
  },
  {
    question: "What is the advantage of mounting one EFS file system on multiple EC2 instances simultaneously?",
    choices: [
      "Each instance gets its own private copy of the files",
      "Apps on different instances access the same files without maintaining separate copies",
      "The file system becomes an S3 bucket",
      "The instances no longer need a network"
    ],
    answer: 1,
    explanation: "Mounting on multiple instances lets apps share the same files without separate copies."
  },
  {
    question: "How does Amazon EFS handle storage capacity?",
    choices: [
      "You must provision a fixed size in advance",
      "It only grows, never shrinks",
      "It automatically grows and shrinks as files are added or removed",
      "It is limited to one Availability Zone's capacity"
    ],
    answer: 2,
    explanation: "EFS automatically grows and shrinks as files are added or removed, reducing manual capacity management."
  },
  {
    question: "Several Linux web servers need simultaneous access to the same content files. Which service best fits per the knowledge check?",
    choices: ["Amazon EBS", "Amazon S3 Glacier", "Amazon S3", "Amazon EFS"],
    answer: 3,
    explanation: "Shared simultaneous file access for multiple Linux servers is Amazon EFS (shared NFS file system)."
  },
  {
    question: "Which EFS storage class is designed for frequently accessed files that require low-latency access?",
    choices: ["EFS Standard", "EFS Infrequent Access", "EFS Archive", "EFS One Zone"],
    answer: 0,
    explanation: "EFS Standard is for frequently accessed files with low-latency access."
  },
  {
    question: "Which EFS storage class is designed for files accessed less frequently that can tolerate higher access latency?",
    choices: ["EFS Standard", "EFS Infrequent Access (EFS IA)", "EFS Archive", "EFS Regional"],
    answer: 1,
    explanation: "EFS IA is for files accessed less frequently that can tolerate higher latency."
  },
  {
    question: "Which EFS storage class is designed for RARELY accessed files, accepting higher latency for lower storage cost?",
    choices: ["EFS Standard", "EFS Infrequent Access", "EFS Archive", "EFS Bursting"],
    answer: 2,
    explanation: "EFS Archive: rarely accessed files, lower storage cost in exchange for higher access latency."
  },
  {
    question: "How can Amazon EFS move files between eligible storage classes based on access patterns?",
    choices: ["S3 Object Lock", "EBS snapshots", "Restore requests", "Lifecycle management policies"],
    answer: 3,
    explanation: "EFS lifecycle management policies move files between eligible storage classes based on their access patterns."
  },
  {
    question: "How many main Amazon EFS storage classes does the handout list?",
    choices: ["Three (3)", "Two (2)", "Four (4)", "Seven (7)"],
    answer: 0,
    explanation: "Three: EFS Standard, EFS Infrequent Access, and EFS Archive."
  },
  {
    question: "Which EFS performance mode is described in the handout for applications needing low-latency file operations?",
    choices: ["Max I/O mode", "General Purpose mode", "Burst mode", "Archive mode"],
    answer: 1,
    explanation: "EFS supports General Purpose performance mode, designed for low-latency file operations."
  },
  {
    question: "Which EFS throughput option automatically adjusts throughput based on workload activity?",
    choices: ["Provisioned Throughput", "Bursting Throughput", "Elastic Throughput", "Expedited Throughput"],
    answer: 2,
    explanation: "Elastic Throughput adjusts automatically with workload activity."
  },
  {
    question: "Which EFS throughput option lets users specify a throughput level?",
    choices: ["Elastic Throughput", "Bursting Throughput", "General Purpose", "Provisioned Throughput"],
    answer: 3,
    explanation: "Provisioned Throughput uses a throughput level the user specifies."
  },
  {
    question: "Which EFS throughput option provides throughput based on the amount of data stored and available burst credits?",
    choices: ["Bursting Throughput", "Elastic Throughput", "Provisioned Throughput", "Instant Throughput"],
    answer: 0,
    explanation: "Bursting Throughput depends on the amount of data stored and available burst credits."
  },
  {
    question: "Which of the following is NOT an Amazon EFS throughput option?",
    choices: ["Elastic Throughput", "Expedited Throughput", "Bursting Throughput", "Provisioned Throughput"],
    answer: 1,
    explanation: "EFS throughput options are Elastic, Provisioned, and Bursting. \"Expedited\" is an S3 Glacier retrieval option."
  },
  {
    question: "A file workload's activity rises and falls unpredictably, and the team wants throughput to follow it automatically. Which EFS option fits?",
    choices: ["Provisioned Throughput", "Bursting Throughput", "Elastic Throughput", "One Zone file system"],
    answer: 2,
    explanation: "Elastic Throughput automatically adjusts to workload activity."
  },
  {
    question: "Which EFS file system type stores data redundantly across multiple Availability Zones in a Region for high availability and durability?",
    choices: ["One Zone file system", "EFS Archive", "EFS Infrequent Access", "Regional file system"],
    answer: 3,
    explanation: "Regional file systems store data redundantly across multiple AZs within a Region."
  },
  {
    question: "Which EFS file system type stores data within a single Availability Zone for workloads that don't need multi-AZ resilience?",
    choices: ["One Zone file system", "Regional file system", "EFS Standard", "General Purpose mode"],
    answer: 0,
    explanation: "One Zone file systems store data in a single AZ, for workloads not needing multi-AZ storage resilience."
  },
  {
    question: "A production content system needs its shared files to stay highly available even if one Availability Zone fails. Which EFS type fits?",
    choices: ["One Zone file system", "Regional file system", "EFS Archive storage class", "Bursting Throughput"],
    answer: 1,
    explanation: "Regional file systems store data redundantly across multiple AZs for high availability and durability."
  },
  {
    question: "A test environment needs shared Linux file storage but doesn't need multi-AZ storage resilience. Which EFS type fits?",
    choices: ["Regional file system", "Elastic Throughput", "One Zone file system", "EFS Standard storage class"],
    answer: 2,
    explanation: "One Zone file systems suit workloads that do not require multi-AZ resilience."
  },
  {
    question: "In Amazon EFS, what do security groups control?",
    choices: [
      "Which storage class files move to",
      "The POSIX user identity of the application",
      "Encryption of data at rest",
      "Network traffic between file system mount targets and connected computing resources"
    ],
    answer: 3,
    explanation: "EFS security groups control network traffic between mount targets and connected resources."
  },
  {
    question: "What are EFS access points?",
    choices: [
      "Application-specific entry points that can enforce a root directory and POSIX user identity",
      "Public IPv4 addresses for a file system",
      "Snapshots of a file system",
      "Throughput options for bursting workloads"
    ],
    answer: 0,
    explanation: "EFS access points are application-specific entry points that can enforce a root directory and POSIX user identity."
  },
  {
    question: "Which EFS security mechanism protects data moving between supported clients and the file system?",
    choices: ["Encryption at rest", "Encryption in transit", "Security groups", "Access points"],
    answer: 1,
    explanation: "Encryption in transit protects data transferred between clients and EFS. Encryption at rest protects stored data."
  },
  {
    question: "In Amazon EFS, what do IAM policies control?",
    choices: [
      "Retrieval times from Glacier",
      "Which AMI an instance uses",
      "Permissions for managing EFS resources and supported client access operations",
      "The NFS port number"
    ],
    answer: 2,
    explanation: "EFS IAM policies control permissions for managing EFS resources and can authorize supported client access operations."
  },
  {
    question: "Which of the following is NOT listed as an Amazon EFS security mechanism?",
    choices: ["IAM policies", "Security groups", "EFS access points", "S3 Block Public Access"],
    answer: 3,
    explanation: "EFS security: IAM policies, security groups, encryption at rest and in transit, and access points. Block Public Access belongs to S3."
  },
  {
    question: "Which EFS benefit means multiple compatible computing resources can access the same files at the same time?",
    choices: ["Shared file access", "Automatic scaling", "Managed infrastructure", "Storage flexibility"],
    answer: 0,
    explanation: "Shared file access lets multiple compatible resources access the same files simultaneously."
  },
  {
    question: "Which EFS benefit means you don't need to provision and maintain file storage servers?",
    choices: ["Shared file access", "Managed infrastructure", "Data protection", "Storage flexibility"],
    answer: 1,
    explanation: "Managed infrastructure reduces the need to provision and maintain file storage servers."
  },
  {
    question: "The slides' summary question \"Do several Linux resources need the same files?\" points to which service?",
    choices: ["Amazon EBS", "Amazon S3", "Amazon EFS", "Amazon S3 Glacier"],
    answer: 2,
    explanation: "EFS = shared NFS file system with automatic scaling for several Linux resources."
  },

  // ---------- Amazon S3 Glacier ----------
  {
    question: "What is Amazon S3 Glacier?",
    choices: [
      "A block storage service for EC2",
      "A shared file system for Linux",
      "A container image registry",
      "A set of low-cost archival storage classes within Amazon S3"
    ],
    answer: 3,
    explanation: "S3 Glacier is a set of low-cost archival storage classes within S3 for data accessed infrequently but kept long-term."
  },
  {
    question: "Which of the following is NOT listed as a common use of S3 Glacier storage classes?",
    choices: [
      "Frequently updated website images",
      "Long-term backups",
      "Compliance archives",
      "Disaster recovery data"
    ],
    answer: 0,
    explanation: "Glacier uses: long-term backups, historical records, compliance archives, and disaster recovery data. Frequently used images belong in S3 Standard."
  },
  {
    question: "How many S3 Glacier storage classes does the handout describe?",
    choices: ["Two (2)", "Three (3)", "Four (4)", "Five (5)"],
    answer: 1,
    explanation: "Three: Glacier Instant Retrieval, Glacier Flexible Retrieval, and Glacier Deep Archive."
  },
  {
    question: "For S3 Glacier Flexible Retrieval, approximately how long does EXPEDITED retrieval take?",
    choices: ["Milliseconds", "3–5 hours", "About 1–5 minutes", "5–12 hours"],
    answer: 2,
    explanation: "Expedited retrieval takes about 1–5 minutes, subject to capacity availability."
  },
  {
    question: "For S3 Glacier Flexible Retrieval, STANDARD retrieval typically completes within:",
    choices: ["About 1–5 minutes", "Within 48 hours", "Within 12 hours", "3–5 hours"],
    answer: 3,
    explanation: "Flexible Retrieval standard retrieval typically takes 3–5 hours."
  },
  {
    question: "For S3 Glacier Flexible Retrieval, BULK retrieval typically completes within:",
    choices: ["5–12 hours", "3–5 hours", "Within 48 hours", "About 1–5 minutes"],
    answer: 0,
    explanation: "Flexible Retrieval bulk retrieval takes 5–12 hours and is suited to large amounts at lower cost."
  },
  {
    question: "For S3 Glacier Deep Archive, STANDARD retrieval typically completes within:",
    choices: ["3–5 hours", "12 hours", "48 hours", "1–5 minutes"],
    answer: 1,
    explanation: "Deep Archive standard retrieval typically completes within 12 hours."
  },
  {
    question: "For S3 Glacier Deep Archive, BULK retrieval typically completes within:",
    choices: ["12 hours", "5–12 hours", "48 hours", "3–5 hours"],
    answer: 2,
    explanation: "Deep Archive bulk retrieval typically completes within 48 hours."
  },
  {
    question: "Expedited retrieval from S3 Glacier Flexible Retrieval is subject to what?",
    choices: ["Object Lock settings", "The bucket's Region", "The number of versions", "Capacity availability"],
    answer: 3,
    explanation: "Expedited retrieval (about 1–5 minutes) is subject to capacity availability."
  },
  {
    question: "Which Glacier Flexible Retrieval option suits retrieving LARGE amounts of archived data at a lower cost?",
    choices: ["Bulk retrieval", "Expedited retrieval", "Standard retrieval", "Instant retrieval"],
    answer: 0,
    explanation: "Bulk retrieval (5–12 hours) suits large amounts of archived data at lower cost."
  },
  {
    question: "Objects in which Glacier storage class can be accessed directly WITHOUT a restore operation?",
    choices: ["S3 Glacier Flexible Retrieval", "S3 Glacier Instant Retrieval", "S3 Glacier Deep Archive", "Both Flexible Retrieval and Deep Archive"],
    answer: 1,
    explanation: "Glacier Instant Retrieval objects are accessed directly; Flexible Retrieval and Deep Archive generally need a restore request."
  },
  {
    question: "Which Glacier storage classes generally require a restore request before an archived object can be accessed?",
    choices: [
      "Instant Retrieval and Flexible Retrieval",
      "Instant Retrieval and Deep Archive",
      "Flexible Retrieval and Deep Archive",
      "Only Instant Retrieval"
    ],
    answer: 2,
    explanation: "Flexible Retrieval and Deep Archive generally require a restore request before access."
  },
  {
    question: "Which retrieval option is listed for Glacier Flexible Retrieval but NOT for Glacier Deep Archive?",
    choices: ["Standard retrieval", "Bulk retrieval", "Restore request", "Expedited retrieval"],
    answer: 3,
    explanation: "Flexible Retrieval has Expedited, Standard, and Bulk. Deep Archive lists only Standard and Bulk."
  },
  {
    question: "In the handout's example, recent backup files are stored in S3 Standard. What does a lifecycle rule do when they are no longer accessed regularly?",
    choices: [
      "Transition them to S3 Glacier Flexible Retrieval",
      "Move them to an EBS volume",
      "Copy them to an EFS file system",
      "Convert them into AMIs"
    ],
    answer: 0,
    explanation: "A lifecycle rule transitions the backups to S3 Glacier Flexible Retrieval when they are no longer accessed regularly."
  },
  {
    question: "Why might deleting or transitioning a Glacier object too soon cost extra?",
    choices: [
      "Glacier charges for every restore request in advance",
      "Glacier classes have minimum storage durations, so early action may cause early deletion charges",
      "Glacier objects must be encrypted twice",
      "Glacier requires Object Lock on every object"
    ],
    answer: 1,
    explanation: "Glacier classes have minimum storage duration requirements; deleting or transitioning before then may cause early deletion charges."
  },
  {
    question: "Which feature can prevent object versions from being deleted or overwritten for a specified retention period?",
    choices: ["S3 Intelligent-Tiering", "S3 Block Public Access", "S3 Object Lock", "S3 access logging"],
    answer: 2,
    explanation: "S3 Object Lock, when properly configured, prevents deletion or overwriting during a retention period."
  },
  {
    question: "S3 Glacier storage classes are protected using which mechanisms?",
    choices: [
      "EFS access points and NFS permissions",
      "EBS snapshots and HDD volumes",
      "EC2 key pairs and security groups only",
      "Amazon S3's security and data protection mechanisms"
    ],
    answer: 3,
    explanation: "Glacier uses S3's security and data protection: encryption, IAM and bucket policies, 11 nines durability, versioning, and Object Lock."
  },
  {
    question: "Compliance records are rarely accessed and can tolerate retrieval measured in hours. Which service best fits per the knowledge check?",
    choices: ["Amazon S3 Glacier", "Amazon EBS", "Amazon EFS", "Amazon S3 Standard"],
    answer: 0,
    explanation: "The knowledge check matches rarely accessed compliance records with hours-long retrieval to Amazon S3 Glacier."
  },
  {
    question: "An auditor urgently needs an object from S3 Glacier Flexible Retrieval within a few minutes. Which retrieval option should be used?",
    choices: ["Bulk retrieval", "Expedited retrieval", "Standard retrieval", "Deep Archive bulk retrieval"],
    answer: 1,
    explanation: "Expedited retrieval gives access in about 1–5 minutes (subject to capacity)."
  },
  {
    question: "A company must restore a very large archive from Glacier Flexible Retrieval as cheaply as possible and can wait up to half a day. Which option fits?",
    choices: ["Expedited retrieval", "Standard retrieval", "Bulk retrieval", "Instant retrieval"],
    answer: 2,
    explanation: "Bulk retrieval (5–12 hours) is for large amounts of archived data at lower cost."
  },
  {
    question: "Which of the following is NOT a listed benefit of S3 Glacier?",
    choices: ["Lower storage costs", "Flexible retrieval", "Long-term retention", "Low-latency shared NFS file access"],
    answer: 3,
    explanation: "Glacier benefits: lower cost, flexible retrieval, long-term retention, automated archiving, data protection. Shared NFS access is EFS."
  },
  {
    question: "What is the order of the archival lifecycle in the slides?",
    choices: [
      "Create backup → Archive → Retain → Expire",
      "Archive → Create backup → Expire → Retain",
      "Retain → Archive → Create backup → Expire",
      "Create backup → Expire → Archive → Retain"
    ],
    answer: 0,
    explanation: "Create backup (S3 Standard) → Archive (transition to Glacier) → Retain (required period) → Expire (delete after retention)."
  },
  {
    question: "Which Glacier benefit refers to working with S3 Lifecycle rules to transition eligible objects between classes?",
    choices: ["Flexible retrieval", "Automated archiving", "Lower storage costs", "Long-term retention"],
    answer: 1,
    explanation: "Automated archiving: Glacier works with S3 Lifecycle rules to transition objects."
  },
  {
    question: "The slides' summary question \"Must rarely accessed data remain for a long period?\" points to which service?",
    choices: ["Amazon EBS", "Amazon EFS", "Amazon S3 Glacier", "Amazon S3 Standard"],
    answer: 2,
    explanation: "S3 Glacier: archival cost and retrieval-time choices for rarely accessed, long-retained data."
  },

  // ---------- Comparisons ----------
  {
    question: "Which pairing of service and storage model is correct?",
    choices: [
      "EBS – object; S3 – file; EFS – block",
      "EBS – file; S3 – block; EFS – object",
      "EBS – object; S3 – block; EFS – file",
      "EBS – block; S3 – object; EFS – file"
    ],
    answer: 3,
    explanation: "EBS = block storage volumes, S3 = object storage in buckets, EFS = shared file storage."
  },
  {
    question: "Which storage service holds the root volume that stores an EC2 instance's operating system?",
    choices: ["Amazon EBS", "Amazon S3", "Amazon EFS", "Amazon S3 Glacier"],
    answer: 0,
    explanation: "An EBS volume can serve as an EC2 instance's root volume, storing the OS and files needed to run it."
  },
  {
    question: "Which storage class name belongs to Amazon EFS, NOT Amazon S3?",
    choices: ["S3 Standard-IA", "EFS Archive", "S3 One Zone-IA", "S3 Glacier Deep Archive"],
    answer: 1,
    explanation: "EFS classes are EFS Standard, EFS Infrequent Access, and EFS Archive. The others are S3 classes."
  },
  {
    question: "Which statement about scope is correct?",
    choices: [
      "EBS volumes span multiple Regions automatically",
      "S3 buckets are tied to one Availability Zone",
      "EBS volumes live in one AZ, S3 buckets in a Region, and EFS Regional file systems span multiple AZs",
      "EFS file systems can only exist in one AZ"
    ],
    answer: 2,
    explanation: "EBS volumes are created in a specific AZ, S3 buckets in a specific Region, and EFS Regional file systems store data across multiple AZs."
  },
  {
    question: "Which feature belongs to Amazon EBS rather than Amazon S3?",
    choices: ["Object keys", "Storage classes such as Standard-IA", "Bucket policies", "Point-in-time incremental snapshots of volumes"],
    answer: 3,
    explanation: "Incremental point-in-time snapshots of volumes are an EBS feature; keys, classes, and bucket policies are S3."
  }
]);
