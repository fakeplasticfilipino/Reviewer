// Finals · Network Technology 2 · 08 Handout 1 – Databases
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-08", [
  // ---------- Introduction ----------
  {
    question: "According to the handout, what are databases used for?",
    choices: [
      "To organize, store, manage, and retrieve information required by applications and business operations",
      "To distribute incoming traffic across multiple servers in different Availability Zones",
      "To monitor resource utilization and send notifications when thresholds are breached",
      "To define the operating system and software configuration of new instances"
    ],
    answer: 0,
    explanation: "Databases organize, store, manage, and retrieve information needed by applications and business operations, such as customer records, transactions, and inventory."
  },
  {
    question: "Which is NOT given in the handout as a factor in selecting an appropriate AWS database service?",
    choices: ["Data organization", "Application requirements", "The color scheme of the application", "Scalability, availability, and performance"],
    answer: 2,
    explanation: "Selection depends on data organization, application requirements, scalability, availability, and performance (and, per the slides, security)."
  },
  {
    question: "What is the main advantage of AWS managed database services mentioned in the introduction?",
    choices: [
      "They require users to install their own database software on physical servers",
      "They reduce the need to maintain database infrastructure manually",
      "They can only store relational data in rows and columns",
      "They remove the need to choose a database engine at all"
    ],
    answer: 1,
    explanation: "AWS provides managed database services that reduce the need to maintain database infrastructure manually."
  },
  // ---------- Amazon RDS ----------
  {
    question: "Which AWS service is a managed database service that allows users to set up, operate, and scale relational databases in the AWS Cloud?",
    choices: ["Amazon DynamoDB", "Amazon Redshift", "Amazon CloudWatch", "Amazon RDS"],
    answer: 3,
    explanation: "Amazon Relational Database Service (Amazon RDS) is the managed service for setting up, operating, and scaling relational databases."
  },
  {
    question: "How does a relational database organize information?",
    choices: [
      "Into tables containing rows and columns that can be connected through relationships",
      "Into key-value pairs where items need not share the same attributes",
      "Into columns only, stored across many compute nodes",
      "Into documents grouped in collections without any schema"
    ],
    answer: 0,
    explanation: "A relational database organizes information into tables of rows and columns; relationships connect the tables and structured queries retrieve related data."
  },
  {
    question: "Which administrative tasks does Amazon RDS handle to reduce the work of managing relational databases?",
    choices: [
      "Writing the application's SQL queries and designing its tables",
      "Infrastructure provisioning, software patching, backups, and failure detection",
      "Choosing the customer's business strategy and pricing",
      "Routing HTTP requests based on URL path"
    ],
    answer: 1,
    explanation: "RDS handles infrastructure provisioning, software patching, backups, and failure detection."
  },
  {
    question: "Which workload is Amazon RDS commonly used for, according to the handout?",
    choices: [
      "Distributing network traffic across multiple virtual firewalls",
      "Storing unstructured video files for global streaming",
      "Transactional applications needing structured data",
      "Forecasting computing capacity from historical data"
    ],
    answer: 2,
    explanation: "RDS is used for web applications, business information systems, inventory management, and transactional applications that need structured data."
  },
  {
    question: "What is an Amazon RDS DB instance?",
    choices: [
      "A shared storage volume used by every database in a Region",
      "A single row inside a relational table",
      "A previous-generation load balancer for databases",
      "An isolated database environment in the AWS Cloud"
    ],
    answer: 3,
    explanation: "A DB instance is an isolated database environment in the AWS Cloud that supplies compute, memory, and storage."
  },
  {
    question: "How many user-created databases can an Amazon RDS DB instance contain?",
    choices: ["One or more", "Exactly one", "None; it stores only snapshots", "Exactly six"],
    answer: 0,
    explanation: "A DB instance can contain one or more databases created by the user."
  },
  {
    question: "Which DB instance setting specifies the relational database software that manages and processes the data?",
    choices: ["DB instance class", "Database engine", "Connectivity", "Storage"],
    answer: 1,
    explanation: "The database engine is the relational database software (e.g., MySQL, PostgreSQL) that manages and processes the data."
  },
  {
    question: "Which DB instance setting determines the computing and memory resources available to the database?",
    choices: ["Storage", "Database engine", "DB instance class", "Availability and backup settings"],
    answer: 2,
    explanation: "The DB instance class determines the computing and memory resources available to the database."
  },
  {
    question: "Which DB instance setting configures how applications connect to the database through an Amazon VPC?",
    choices: ["DB instance class", "Storage", "Database engine", "Connectivity"],
    answer: 3,
    explanation: "Connectivity configures how applications connect to the database through an Amazon Virtual Private Cloud (VPC)."
  },
  {
    question: "Which DB instance setting defines the storage capacity and performance characteristics required by the database?",
    choices: ["Storage", "Connectivity", "DB instance class", "Database engine"],
    answer: 0,
    explanation: "The Storage setting defines the storage capacity and performance characteristics required by the database."
  },
  {
    question: "Which DB instance settings determine the options used to protect database data and support recovery?",
    choices: ["Connectivity settings", "Availability and backup settings", "DB instance class settings", "Database engine settings"],
    answer: 1,
    explanation: "Availability and backup settings determine the options used to protect data and support recovery."
  },
  {
    question: "Which is NOT one of the settings configured when creating an Amazon RDS DB instance?",
    choices: ["Database engine", "DB instance class", "Partition key and sort key", "Connectivity"],
    answer: 2,
    explanation: "RDS settings are engine, instance class, storage, connectivity, and availability/backup. Partition and sort keys belong to DynamoDB."
  },
  {
    question: "Through which tools can Amazon RDS DB instances be created and managed?",
    choices: [
      "Amazon CloudWatch, Amazon SNS, and Amazon EventBridge",
      "AWS Trusted Advisor, AWS WA Tool, and AWS CAF",
      "Launch templates, AMIs, and user data",
      "AWS Management Console, AWS CLI, or Amazon RDS API"
    ],
    answer: 3,
    explanation: "DB instances can be created and managed through the AWS Management Console, AWS Command Line Interface (CLI), or the Amazon RDS API."
  },
  // ---------- RDS engines ----------
  {
    question: "Which Amazon RDS engine is described as an open-source relational database engine commonly used for web applications?",
    choices: ["MySQL", "Oracle Database", "IBM Db2", "Microsoft SQL Server"],
    answer: 0,
    explanation: "MySQL is the open-source engine commonly used for web applications."
  },
  {
    question: "Which Amazon RDS engine is open-source and supports advanced data types and complex queries?",
    choices: ["MariaDB", "PostgreSQL", "Microsoft SQL Server", "Oracle Database"],
    answer: 1,
    explanation: "PostgreSQL is the open-source engine noted for advanced data types and complex queries."
  },
  {
    question: "Which Amazon RDS engine is open-source and compatible with many MySQL applications?",
    choices: ["PostgreSQL", "IBM Db2", "MariaDB", "Oracle Database"],
    answer: 2,
    explanation: "MariaDB is the open-source engine compatible with many MySQL applications."
  },
  {
    question: "Which Amazon RDS engine is described as a commercial relational database engine used for enterprise applications?",
    choices: ["MySQL", "MariaDB", "PostgreSQL", "Oracle Database"],
    answer: 3,
    explanation: "Oracle Database is the commercial engine used for enterprise applications."
  },
  {
    question: "Which Amazon RDS engine is commonly used with Microsoft-based applications and business systems?",
    choices: ["Microsoft SQL Server", "IBM Db2", "MariaDB", "PostgreSQL"],
    answer: 0,
    explanation: "Microsoft SQL Server is commonly used with Microsoft-based applications and business systems."
  },
  {
    question: "Which Amazon RDS engine is used for enterprise applications and transactional workloads and comes from IBM?",
    choices: ["Oracle Database", "IBM Db2", "Microsoft SQL Server", "MySQL"],
    answer: 1,
    explanation: "IBM Db2 is listed as a relational engine for enterprise applications and transactional workloads."
  },
  {
    question: "Which of the following is NOT one of the six Amazon RDS database engines listed in the handout?",
    choices: ["MariaDB", "IBM Db2", "Amazon DynamoDB", "PostgreSQL"],
    answer: 2,
    explanation: "The six engines are MySQL, PostgreSQL, MariaDB, Oracle Database, Microsoft SQL Server, and IBM Db2. DynamoDB is a separate NoSQL service."
  },
  {
    question: "How many relational database engines are listed as supported by Amazon RDS (excluding Aurora)?",
    choices: ["Three (3)", "Four (4)", "Five (5)", "Six (6)"],
    answer: 3,
    explanation: "Six: MySQL, PostgreSQL, MariaDB, Oracle Database, Microsoft SQL Server, and IBM Db2."
  },
  {
    question: "Why is Amazon Aurora discussed separately from the other Amazon RDS engines?",
    choices: [
      "It uses a distinct cloud-optimized database architecture",
      "It is a NoSQL key-value database",
      "It is a data warehouse that uses columnar storage",
      "It is not available through Amazon RDS"
    ],
    answer: 0,
    explanation: "Aurora is available through RDS but uses a distinct cloud-optimized architecture, so it is covered as its own topic."
  },
  {
    question: "Which set of factors determines the appropriate Amazon RDS database engine?",
    choices: [
      "Number of Availability Zones, the Region name, and the AMI used by the instance",
      "Application compatibility, database features, performance requirements, and licensing",
      "Partition key size, sort key size, item count, and the table's capacity mode",
      "Listener port, target group, health check interval, and the load balancer type"
    ],
    answer: 1,
    explanation: "Engine choice depends on application compatibility, database features, performance requirements, and licensing."
  },
  // ---------- RDS backup ----------
  {
    question: "Which Amazon RDS backup option retains backup data for a configured period and supports point-in-time recovery within that period?",
    choices: ["Manual DB snapshots", "Read replicas", "Automated backups", "Multi-AZ deployments"],
    answer: 2,
    explanation: "Automated backups are retained for a configured period and support point-in-time recovery within the retention period."
  },
  {
    question: "What is a manual DB snapshot in Amazon RDS?",
    choices: [
      "A readable copy of a source database used to distribute reads",
      "A standby database kept in another Availability Zone for failover",
      "A continuous log of every query that is run against the database",
      "A point-in-time backup of a DB instance that can be kept and restored"
    ],
    answer: 3,
    explanation: "A manual DB snapshot is a point-in-time backup of a DB instance that can be retained and used to restore the database."
  },
  {
    question: "An organization needs to recover its RDS database to a point just before an accidental data modification. Which feature does the handout give for this?",
    choices: ["Automated backups", "Read replicas", "VPC security groups", "DB instance class"],
    answer: 0,
    explanation: "Automated backups support point-in-time recovery, so the database can be recovered to a point before the accidental change."
  },
  {
    question: "A DBA wants an additional recovery option right before a major database update. What does the handout suggest?",
    choices: ["Enable fine-grained access control", "Create a manual snapshot", "Add a read replica", "Change the DB instance class"],
    answer: 1,
    explanation: "A manual snapshot can be created before a major update to provide an additional recovery option."
  },
  {
    question: "Amazon RDS backup and recovery features protect databases against which problems?",
    choices: [
      "Slow HTTP routing and unbalanced traffic",
      "Exceeding service quotas and unused instances",
      "Accidental changes, data loss, and system failures",
      "Overprovisioning and underprovisioning"
    ],
    answer: 2,
    explanation: "RDS backup and recovery features help protect against accidental changes, data loss, and system failures."
  },
  // ---------- RDS HA ----------
  {
    question: "What does an Amazon RDS Multi-AZ DB instance deployment maintain to improve availability?",
    choices: [
      "A readable copy in the same AZ for reporting queries",
      "A data warehouse cluster with a leader node",
      "A global table replicated across Regions",
      "A standby database in another Availability Zone with automatic failover"
    ],
    answer: 3,
    explanation: "In a Multi-AZ DB instance deployment, RDS keeps a standby in another AZ and supports automatic failover."
  },
  {
    question: "What are Amazon RDS read replicas?",
    choices: [
      "Readable copies of a source database that distribute reads",
      "Standby databases that cannot serve any application traffic",
      "Manual snapshots that are retained for up to 35 days",
      "Encryption keys stored and rotated in AWS KMS"
    ],
    answer: 0,
    explanation: "Read replicas are readable copies of a source database used to distribute read operations."
  },
  {
    question: "An application performs a very large number of database queries (reads). Which RDS feature is described as useful for this?",
    choices: ["Multi-AZ DB instance deployment", "Read replicas", "Manual DB snapshots", "Database authentication"],
    answer: 1,
    explanation: "Read replicas are useful for applications that perform large numbers of database queries because they distribute read operations."
  },
  {
    question: "A company's main concern is keeping its RDS database available if an Availability Zone fails. Which feature fits best?",
    choices: ["Read replicas", "IAM policies", "Multi-AZ deployment", "Manual DB snapshots"],
    answer: 2,
    explanation: "Multi-AZ deployments keep a standby in another AZ and support automatic failover, improving availability."
  },
  {
    question: "According to the handout, which Multi-AZ configuration also provides readable secondary instances, unlike Multi-AZ DB instance deployments?",
    choices: ["Single-AZ DB instance", "Read replica in the same AZ", "Manual snapshot restore", "Certain Multi-AZ DB cluster configurations"],
    answer: 3,
    explanation: "Unlike Multi-AZ DB instance deployments, certain Multi-AZ DB cluster configurations also provide readable secondary instances."
  },
  {
    question: "Besides Multi-AZ and read replicas, how else does Amazon RDS accommodate increasing workload requirements?",
    choices: [
      "It supports changes to computing resources and storage capacity",
      "It converts the database into a NoSQL table",
      "It automatically moves the database to Amazon Redshift",
      "It disables backups to save capacity"
    ],
    answer: 0,
    explanation: "RDS supports changes to computing resources and storage capacity as workload requirements increase."
  },
  // ---------- RDS security ----------
  {
    question: "Which Amazon RDS security mechanism controls permissions for managing RDS resources through AWS services and APIs?",
    choices: ["VPC security groups", "IAM policies", "Encryption in transit", "Database authentication"],
    answer: 1,
    explanation: "IAM policies control permissions for managing Amazon RDS resources through AWS services and APIs."
  },
  {
    question: "Which Amazon RDS security mechanism controls the network connections allowed to reach database instances?",
    choices: ["IAM policies", "Encryption at rest", "VPC security groups", "Database authentication"],
    answer: 2,
    explanation: "VPC security groups control network connections allowed to reach DB instances."
  },
  {
    question: "Amazon RDS encryption at rest protects stored database information using which service?",
    choices: ["Amazon SNS", "Amazon EventBridge", "AWS Trusted Advisor", "AWS Key Management Service (AWS KMS)"],
    answer: 3,
    explanation: "Encryption at rest in RDS uses AWS Key Management Service (AWS KMS)."
  },
  {
    question: "Amazon RDS encryption in transit supports encrypted connections between applications and databases through what?",
    choices: ["SSL/TLS", "Server-side encryption only", "IAM instance profiles", "Key pairs"],
    answer: 0,
    explanation: "RDS encryption in transit uses SSL/TLS connections between applications and databases."
  },
  {
    question: "Which RDS security mechanism controls access to database accounts through mechanisms supported by the selected database engine?",
    choices: ["VPC security groups", "Database authentication", "Encryption at rest", "IAM policies"],
    answer: 1,
    explanation: "Database authentication controls access to database accounts using mechanisms supported by the chosen engine."
  },
  // ---------- RDS benefits ----------
  {
    question: "Which Amazon RDS benefit refers to reducing manual work associated with database setup, patching, and maintenance?",
    choices: ["Database engine flexibility", "Data protection", "Managed administration", "High availability"],
    answer: 2,
    explanation: "Managed administration reduces manual work for setup, patching, and maintenance."
  },
  {
    question: "Which Amazon RDS benefit is provided by Multi-AZ deployment options that improve database resilience?",
    choices: ["Scalability", "Database engine flexibility", "Managed administration", "High availability"],
    answer: 3,
    explanation: "The high availability benefit comes from Multi-AZ deployment options."
  },
  {
    question: "Which Amazon RDS benefit is supported by automated backups, manual snapshots, encryption, and access controls?",
    choices: ["Data protection", "Scalability", "Managed administration", "Database engine flexibility"],
    answer: 0,
    explanation: "Data protection covers automated backups, manual snapshots, encryption, and access controls."
  },
  {
    question: "Which is NOT one of the five listed benefits of Amazon RDS?",
    choices: ["Database engine flexibility", "Consistent single-digit millisecond NoSQL responses", "Scalability", "Managed administration"],
    answer: 1,
    explanation: "RDS benefits: managed administration, engine flexibility, scalability, high availability, data protection. Single-digit millisecond NoSQL performance describes DynamoDB."
  },
  // ---------- Relational vs non-relational ----------
  {
    question: "In the slides' comparison, how do non-relational databases store data?",
    choices: ["Rows and columns only", "Fixed tables with predefined schemas", "Key-value, document, or graph", "Columnar storage only"],
    answer: 2,
    explanation: "Relational databases use rows and columns; non-relational databases use key-value, document, or graph models."
  },
  {
    question: "According to the slides, what type of schema do relational (SQL) databases use?",
    choices: ["Dynamic", "No schema", "Graph-based", "Fixed"],
    answer: 3,
    explanation: "Relational databases have fixed schemas; non-relational databases have dynamic schemas."
  },
  {
    question: "According to the slides, how do relational and non-relational databases typically scale?",
    choices: [
      "Relational: vertical; non-relational: horizontal",
      "Relational: horizontal; non-relational: vertical",
      "Both scale only vertically",
      "Both scale only horizontally"
    ],
    answer: 0,
    explanation: "The comparison lists vertical scalability for relational databases and horizontal scalability for non-relational databases."
  },
  {
    question: "In the slides' comparison, querying in non-relational databases focuses on what?",
    choices: ["Joining tables with SQL", "Collection of documents", "Leader and compute nodes", "Fixed rows and columns"],
    answer: 1,
    explanation: "Relational databases use SQL; non-relational querying focuses on a collection of documents."
  },
  {
    question: "The slides show a book record written as { ISBN: 3111111223439, Title: \"Withering Depths\", ... }. Which database style does this example represent?",
    choices: ["Relational table with rows and columns", "Columnar data warehouse", "Non-relational (document/key-value)", "Data partition map"],
    answer: 2,
    explanation: "The brace-style record with named fields illustrates the non-relational (document) format; the table with ISBN/Title/Author/Format columns is the relational one."
  },
  {
    question: "Which statement correctly matches relational databases in the slides' comparison?",
    choices: [
      "Key-value storage, dynamic schema, horizontal scaling",
      "Graph storage, no schema, document querying",
      "Columnar storage, MPP, leader node",
      "Rows and columns, fixed schema, uses SQL, vertical scaling"
    ],
    answer: 3,
    explanation: "Relational (SQL): rows and columns, fixed schema, SQL querying, vertical scalability."
  },
  // ---------- DynamoDB ----------
  {
    question: "What is Amazon DynamoDB?",
    choices: [
      "A fully managed NoSQL database service",
      "A managed relational database for Oracle and SQL Server",
      "A fully managed cloud data warehouse",
      "A monitoring and observability service"
    ],
    answer: 0,
    explanation: "Amazon DynamoDB is a fully managed NoSQL database service providing fast, flexible storage."
  },
  {
    question: "Which data models does Amazon DynamoDB support?",
    choices: ["Relational and columnar", "Key-value and document", "Graph and relational", "Columnar and row-based"],
    answer: 1,
    explanation: "DynamoDB supports key-value and document data models."
  },
  {
    question: "Unlike relational databases, what does DynamoDB NOT require of every record (item)?",
    choices: ["A primary key", "A table to belong to", "The same set of attributes", "At least one attribute"],
    answer: 2,
    explanation: "DynamoDB items need not have identical attributes; every item is still identified by its primary key."
  },
  {
    question: "What response time is Amazon DynamoDB designed to provide?",
    choices: ["Approximately five minutes per query", "Several seconds for complex joins", "Up to 35 days for recovery", "Consistent, single-digit millisecond response times"],
    answer: 3,
    explanation: "DynamoDB is designed for consistent, single-digit millisecond response times."
  },
  {
    question: "Which is a typical DynamoDB use case listed in the handout?",
    choices: ["Online gaming and IoT systems", "Enterprise data warehousing with MPP", "Running Oracle-based enterprise apps", "Inspecting traffic with virtual firewalls"],
    answer: 0,
    explanation: "DynamoDB is used for web and mobile apps, online gaming, IoT systems, and workloads needing fast access to lots of data."
  },
  {
    question: "In DynamoDB, what is a table?",
    choices: [
      "A single piece of information about an item, such as a price",
      "A collection of related data made up of items (individual records)",
      "A storage allocation that holds part of another table's data",
      "A key made of two attributes that identifies a single record"
    ],
    answer: 1,
    explanation: "A table is a collection of related data; each table contains items that represent individual records."
  },
  {
    question: "In DynamoDB, what is an item?",
    choices: [
      "A collection of related tables grouped together under one AWS account",
      "A backup of a whole table taken at a specific point in time",
      "An individual record in a table, uniquely identified by its primary key",
      "A replica of a table that is kept in another AWS Region"
    ],
    answer: 2,
    explanation: "An item is an individual record in a table, consisting of attributes and uniquely identified by its primary key."
  },
  {
    question: "In DynamoDB, what is an attribute?",
    choices: [
      "A group of items that are stored together in one partition",
      "A Region where a copy of the table is replicated for users",
      "The capacity mode that determines how reads and writes are billed",
      "An individual piece of information about an item, such as text or a number"
    ],
    answer: 3,
    explanation: "Attributes are individual pieces of information for an item, with values such as text, numbers, or other supported types."
  },
  {
    question: "In the slides' DynamoDB example, \"Products\" is a table and \"Product ID: 104, Name: Shirt\" is one record. What are \"Price: 25\" and \"Color: Blue\"?",
    choices: ["Attributes", "Tables", "Partitions", "Sort keys"],
    answer: 0,
    explanation: "A table contains items, and each item contains attributes such as Price and Color."
  },
  {
    question: "In the online shopping example, some product items include color or size while others do not. Which DynamoDB characteristic does this show?",
    choices: [
      "Every item in a table must contain identical attributes",
      "Items need not have the same attributes (flexible structure)",
      "Composite primary keys are required for all product tables",
      "Columnar storage compresses the similar values together"
    ],
    answer: 1,
    explanation: "Some items may have extra attributes like color or size, showing DynamoDB's flexible structure."
  },
  {
    question: "What is the purpose of a primary key in a DynamoDB table?",
    choices: [
      "To encrypt every item at rest using server-side encryption",
      "To set the table's read and write capacity in advance",
      "To uniquely identify each item so it can be located efficiently",
      "To replicate the table automatically across selected Regions"
    ],
    answer: 2,
    explanation: "A primary key uniquely identifies each item and lets DynamoDB locate and retrieve items efficiently."
  },
  {
    question: "Which DynamoDB primary key type uses one attribute to uniquely identify each item?",
    choices: ["Composite primary key", "Sort key only", "Foreign key", "Simple primary key (partition key)"],
    answer: 3,
    explanation: "A simple primary key is just a partition key: one attribute identifies each item."
  },
  {
    question: "Which DynamoDB primary key type uses a partition key and a sort key together?",
    choices: ["Composite primary key", "Simple primary key", "Global key", "Leader key"],
    answer: 0,
    explanation: "A composite primary key combines a partition key and a sort key to identify each item."
  },
  {
    question: "An order management app uses customer ID as the partition key and order ID as the sort key. What does this allow?",
    choices: [
      "Each customer can have only one order stored in the table at a time",
      "Many orders can share one customer while each order stays uniquely identified",
      "Orders are stored by column so that analysts can query them quickly",
      "Orders are automatically copied to another Region for global users"
    ],
    answer: 1,
    explanation: "A composite key lets many orders share a customer ID while the sort key (order ID) keeps each item unique."
  },
  {
    question: "In the slides, \"Customer 12 – Order 101 / Order 102\" illustrates which concept?",
    choices: [
      "A simple key that uses Product ID only",
      "Read replicas serving extra queries",
      "A composite key: one partition key, many sort keys",
      "Global tables replicating across Regions"
    ],
    answer: 2,
    explanation: "Customer 12 is the partition key shared by two items; Order 101 and 102 are sort keys that keep them unique."
  },
  {
    question: "How many types of primary keys does DynamoDB support?",
    choices: ["One (1)", "Three (3)", "Four (4)", "Two (2)"],
    answer: 3,
    explanation: "Two: simple primary key (partition key) and composite primary key (partition key and sort key)."
  },
  // ---------- DynamoDB partitioning ----------
  {
    question: "In DynamoDB, what is a partition?",
    choices: [
      "A storage allocation that holds part of a table's data",
      "A backup kept for up to 35 days",
      "A Region where a global table replica lives",
      "A security group for the table"
    ],
    answer: 0,
    explanation: "A partition is a storage allocation holding part of a table's data."
  },
  {
    question: "What does DynamoDB use to determine where an item is stored?",
    choices: ["The sort key value", "The partition key value", "The item's largest attribute", "The table's capacity mode"],
    answer: 1,
    explanation: "DynamoDB uses the partition key value to determine which partition stores the item."
  },
  {
    question: "What happens in DynamoDB when storage or throughput requirements increase?",
    choices: [
      "The user must manually create new tables",
      "The table switches to a relational schema",
      "DynamoDB can allocate additional partitions automatically",
      "The table is moved to Amazon Redshift"
    ],
    answer: 2,
    explanation: "DynamoDB manages partitions automatically and can allocate more when storage or throughput needs grow."
  },
  {
    question: "Why does DynamoDB distribute data across multiple partitions?",
    choices: [
      "To enforce a fixed schema that every item must follow",
      "To allow SQL joins between related tables in the database",
      "To store data in columns so analytical queries run faster",
      "To keep response times fast while handling large numbers of requests"
    ],
    answer: 3,
    explanation: "Partitioning lets tables handle growing data and read/write activity while keeping fast response times."
  },
  // ---------- DynamoDB capacity ----------
  {
    question: "Which DynamoDB capacity mode automatically adjusts to changing traffic without specifying read/write capacity in advance and charges per request?",
    choices: ["On-demand capacity", "Provisioned capacity", "Reserved capacity", "Scheduled capacity"],
    answer: 0,
    explanation: "On-demand capacity adjusts automatically to traffic and charges based on the requests performed."
  },
  {
    question: "Which DynamoDB capacity mode lets users specify the read and write capacity required by an application?",
    choices: ["On-demand capacity", "Provisioned capacity", "Serverless capacity", "Global capacity"],
    answer: 1,
    explanation: "Provisioned capacity lets users specify read and write capacity; auto scaling can adjust it toward utilization targets."
  },
  {
    question: "In provisioned capacity mode, what can adjust capacity based on configured utilization targets?",
    choices: ["Global tables", "Point-in-time recovery", "DynamoDB auto scaling", "Fine-grained access control"],
    answer: 2,
    explanation: "DynamoDB auto scaling can adjust provisioned capacity based on configured utilization targets."
  },
  {
    question: "A new mobile app has unpredictable traffic. Which DynamoDB capacity mode does the handout say is useful?",
    choices: ["Provisioned capacity", "Manual snapshot mode", "Multi-AZ mode", "On-demand capacity"],
    answer: 3,
    explanation: "On-demand capacity is useful for unpredictable traffic; provisioned suits predictable activity."
  },
  {
    question: "A workload has steady, predictable database activity. Which DynamoDB capacity mode can be appropriate?",
    choices: ["Provisioned capacity", "On-demand capacity", "Point-in-time capacity", "Global capacity"],
    answer: 0,
    explanation: "Provisioned capacity can be appropriate for workloads with predictable database activity."
  },
  {
    question: "DynamoDB supports scalable storage and throughput subject to what?",
    choices: ["The number of SQL joins", "Applicable service quotas and partition-level limits", "The number of compute nodes", "The size of the leader node"],
    answer: 1,
    explanation: "Storage and throughput scale subject to applicable service quotas and partition-level limits."
  },
  // ---------- DynamoDB availability ----------
  {
    question: "Which DynamoDB feature automatically replicates data across multiple Availability Zones within an AWS Region?",
    choices: ["Global tables", "On-demand backups", "Multi-AZ replication", "Fine-grained access control"],
    answer: 2,
    explanation: "Multi-AZ replication copies data across AZs within a Region to improve availability and durability."
  },
  {
    question: "Which DynamoDB feature replicates tables across selected AWS Regions for multi-Region access?",
    choices: ["Multi-AZ replication", "Point-in-time recovery", "Provisioned capacity", "Global tables"],
    answer: 3,
    explanation: "Global tables replicate DynamoDB data across selected AWS Regions."
  },
  {
    question: "An application serves users in different geographic regions and needs replicated data in several AWS Regions. Which DynamoDB feature fits?",
    choices: ["Global tables", "Read replicas", "Composite primary keys", "On-demand capacity"],
    answer: 0,
    explanation: "The handout's example uses DynamoDB global tables to keep replicated data across selected Regions."
  },
  {
    question: "What is the maximum configured recovery period for DynamoDB point-in-time recovery (PITR)?",
    choices: ["7 days", "35 days", "15 minutes", "6 months"],
    answer: 1,
    explanation: "PITR provides continuous backups with a configured recovery period of up to 35 days."
  },
  {
    question: "Which DynamoDB feature provides continuous backups so a table can be restored to a selected point in time?",
    choices: ["On-demand backups", "Global tables", "Point-in-time recovery (PITR)", "Multi-AZ replication"],
    answer: 2,
    explanation: "PITR provides continuous backups allowing restoration to a selected point within the recovery period."
  },
  {
    question: "Which DynamoDB feature lets users create backups of tables that can be restored when needed?",
    choices: ["Global tables", "Fine-grained access control", "Provisioned capacity", "On-demand backups"],
    answer: 3,
    explanation: "On-demand backups let users create table backups to restore when needed."
  },
  // ---------- DynamoDB security ----------
  {
    question: "How does DynamoDB protect data in transit between applications and DynamoDB?",
    choices: ["HTTPS connections", "AWS KMS only", "VPC security groups", "Database authentication"],
    answer: 0,
    explanation: "DynamoDB encryption in transit uses HTTPS connections."
  },
  {
    question: "How does DynamoDB protect stored data (encryption at rest)?",
    choices: ["SSL/TLS", "Server-side encryption", "Game days", "Health checks"],
    answer: 1,
    explanation: "DynamoDB encryption at rest protects stored data through server-side encryption."
  },
  {
    question: "Which DynamoDB security mechanism restricts permissions to specific items or attributes through supported IAM policy conditions?",
    choices: ["Encryption at rest", "VPC security groups", "Fine-grained access control", "Global tables"],
    answer: 2,
    explanation: "Fine-grained access control restricts access to specific items or attributes using IAM policy conditions."
  },
  {
    question: "Which is NOT one of the four DynamoDB security mechanisms listed in the handout?",
    choices: ["IAM policies", "Encryption in transit", "Fine-grained access control", "Leader node authentication"],
    answer: 3,
    explanation: "DynamoDB security: IAM policies, encryption at rest, encryption in transit, and fine-grained access control."
  },
  // ---------- DynamoDB benefits ----------
  {
    question: "Which DynamoDB benefit means it supports key-value and document models without requiring identical attributes for every item?",
    choices: ["Flexible data structure", "Fast performance", "Managed infrastructure", "Data protection"],
    answer: 0,
    explanation: "Flexible data structure: key-value and document models without identical attributes."
  },
  {
    question: "Which DynamoDB benefit refers to reducing the need to maintain database servers, storage partitions, and underlying infrastructure?",
    choices: ["Automatic scaling", "Managed infrastructure", "High availability", "Flexible data structure"],
    answer: 1,
    explanation: "Managed infrastructure reduces the need to maintain servers, partitions, and infrastructure."
  },
  {
    question: "Which DynamoDB benefit is achieved by replicating across multiple AZs and supporting multi-Region replication through global tables?",
    choices: ["Fast performance", "Flexible data structure", "High availability", "Data protection"],
    answer: 2,
    explanation: "High availability comes from Multi-AZ replication and global tables."
  },
  // ---------- Redshift ----------
  {
    question: "Which AWS service is a fully managed cloud data warehouse for storing and analyzing large amounts of structured and semi-structured data?",
    choices: ["Amazon Aurora", "Amazon DynamoDB", "Amazon RDS", "Amazon Redshift"],
    answer: 3,
    explanation: "Amazon Redshift is the fully managed cloud data warehouse service."
  },
  {
    question: "What is a data warehouse, as defined in the handout?",
    choices: [
      "A centralized system built for data analysis, reporting, and BI",
      "A database that mainly handles everyday business transactions",
      "A storage allocation that holds part of a DynamoDB table's data",
      "A logical collection of EC2 instances managed as a single unit"
    ],
    answer: 0,
    explanation: "A data warehouse is a centralized system for data analysis, reporting, and BI, optimized for complex queries across large datasets."
  },
  {
    question: "How does a data warehouse differ from databases that primarily handle everyday transactions?",
    choices: [
      "It cannot use SQL",
      "It is optimized for processing complex queries across large datasets",
      "It only stores key-value data",
      "It provides single-digit millisecond writes for gaming"
    ],
    answer: 1,
    explanation: "Unlike transactional databases, a data warehouse is optimized for complex queries across large datasets."
  },
  {
    question: "Which two techniques does Amazon Redshift use to improve analytical query performance?",
    choices: [
      "Read replicas and Multi-AZ failover",
      "Partition keys and sort keys",
      "Columnar storage and parallel processing",
      "Global tables and on-demand capacity"
    ],
    answer: 2,
    explanation: "Redshift uses columnar storage and (massively) parallel processing for analytical performance."
  },
  {
    question: "Through which language do organizations analyze information in an Amazon Redshift data warehouse?",
    choices: ["HTML", "JSON only", "Python only", "Structured Query Language (SQL)"],
    answer: 3,
    explanation: "Redshift lets organizations consolidate data and analyze it through SQL."
  },
  {
    question: "Which Amazon Redshift deployment option lets users configure and manage the computing capacity of the data warehouse?",
    choices: ["Provisioned clusters", "Amazon Redshift Serverless", "Global tables", "Aurora Serverless"],
    answer: 0,
    explanation: "Provisioned clusters let users configure and manage compute capacity; a cluster's resources process queries."
  },
  {
    question: "Which Amazon Redshift deployment option automatically provisions and scales capacity, reducing the need to manage clusters manually?",
    choices: ["Provisioned clusters", "Amazon Redshift Serverless", "Manual snapshots", "Leader node mode"],
    answer: 1,
    explanation: "Redshift Serverless automatically provisions and scales capacity based on workload requirements."
  },
  {
    question: "How do Redshift provisioned clusters and Redshift Serverless differ?",
    choices: [
      "Only provisioned clusters support analytical workloads",
      "Only Serverless supports SQL",
      "They differ in how computing resources are managed",
      "Serverless stores data in rows instead of columns"
    ],
    answer: 2,
    explanation: "Both support analytical workloads; they differ in how computing resources are managed."
  },
  {
    question: "A retail company wants to combine sales records from multiple branches to report on sales performance, product demand, and purchasing trends. Which service does the handout use for this example?",
    choices: ["Amazon DynamoDB", "Amazon RDS for MariaDB", "Amazon CloudWatch", "Amazon Redshift"],
    answer: 3,
    explanation: "The retail example uses Amazon Redshift to consolidate branch sales into a data warehouse for reporting."
  },
  {
    question: "What does MPP stand for in Amazon Redshift's architecture?",
    choices: ["Massively parallel processing", "Multiple partition placement", "Managed primary processing", "Multi-AZ parallel protection"],
    answer: 0,
    explanation: "Redshift uses a massively parallel processing (MPP) architecture to distribute analytical work."
  },
  {
    question: "How does Redshift's MPP architecture handle a query?",
    choices: [
      "It processes the entire query on a single computing resource",
      "It divides the work into smaller tasks processed simultaneously across computing resources",
      "It sends the query to a read replica in another AZ",
      "It stores the query in a DynamoDB partition"
    ],
    answer: 1,
    explanation: "Instead of one resource processing the whole query, Redshift divides it into smaller tasks processed simultaneously."
  },
  {
    question: "In a Redshift provisioned cluster, which component receives queries from client applications, develops execution plans, coordinates processing, and returns results?",
    choices: ["Compute node", "Cluster volume", "Leader node", "Aurora Replica"],
    answer: 2,
    explanation: "The leader node receives queries, plans execution, coordinates processing, and returns results."
  },
  {
    question: "In a Redshift provisioned cluster, which components store and process data by executing assigned tasks?",
    choices: ["Leader nodes", "Listeners", "Target groups", "Compute nodes"],
    answer: 3,
    explanation: "Compute nodes store and process data by executing the tasks assigned to them, working together on queries."
  },
  {
    question: "Following the slides' flow, what is the correct order for a Redshift analytical query?",
    choices: [
      "Client submits query → leader node plans and coordinates → compute nodes process tasks in parallel",
      "Compute nodes plan → leader node stores data → client processes results",
      "Client → compute node → leader node → read replica",
      "Leader node submits query → client coordinates → compute nodes return results"
    ],
    answer: 0,
    explanation: "The client submits a query, the leader node plans and coordinates, and compute nodes process their tasks in parallel."
  },
  {
    question: "In newer Amazon Redshift architectures such as Serverless, what changes compared with traditional provisioned clusters?",
    choices: [
      "Queries can no longer use SQL",
      "AWS manages more of the underlying compute infrastructure automatically",
      "Data is stored in rows instead of columns",
      "Leader nodes must be managed manually by users"
    ],
    answer: 1,
    explanation: "In newer architectures, including Serverless, AWS manages more of the compute infrastructure automatically."
  },
  {
    question: "How does columnar storage differ from traditional row-based storage?",
    choices: [
      "Columnar storage keeps all the values of one record together",
      "Columnar storage cannot be compressed, unlike row-based storage",
      "Columnar storage organizes data by column rather than by record",
      "Columnar storage is used only by DynamoDB for key-value lookups"
    ],
    answer: 2,
    explanation: "Row-based storage keeps a record's values together; columnar storage organizes data by columns."
  },
  {
    question: "An analyst calculates total sales by month from a table with customer names, product IDs, quantities, prices, and dates. Why is Redshift efficient here?",
    choices: [
      "It reads every field of every record in parallel",
      "It uses a composite primary key on the month",
      "It sends the query to an Aurora Replica",
      "It can focus on only the relevant columns instead of every field"
    ],
    answer: 3,
    explanation: "Columnar storage lets the query read only the columns it needs (e.g., sales and month)."
  },
  {
    question: "Which is NOT one of the three listed advantages of columnar storage?",
    choices: ["Automatic failover to a standby", "Reduced data reading", "Data compression", "Improved analytical performance"],
    answer: 0,
    explanation: "Columnar storage advantages: reduced data reading, data compression, and improved analytical performance."
  },
  {
    question: "Why can columnar storage compress data efficiently?",
    choices: [
      "Because each record is stored in a separate Region",
      "Because similar values are stored together",
      "Because it uses HTTPS for transfers",
      "Because it removes the primary key"
    ],
    answer: 1,
    explanation: "Similar values stored together in columns can be compressed efficiently."
  },
  {
    question: "Which Redshift feature supports separating storage capacity from computing capacity in supported configurations?",
    choices: ["Automated snapshots", "Scalable computing capacity", "Managed storage", "Monitoring"],
    answer: 2,
    explanation: "Managed storage supports separating storage capacity from compute capacity in supported configurations."
  },
  {
    question: "Which Redshift feature creates backups of provisioned clusters according to configured retention settings?",
    choices: ["Manual snapshots", "Managed storage", "Database permissions", "Automated snapshots"],
    answer: 3,
    explanation: "Automated snapshots back up provisioned clusters according to retention settings; manual snapshots are user-created point-in-time backups."
  },
  {
    question: "Which Redshift feature provides tools for observing cluster performance, resource utilization, and database activity?",
    choices: ["Monitoring", "Managed storage", "Scalable computing capacity", "Encryption in transit"],
    answer: 0,
    explanation: "Monitoring provides tools to observe cluster performance, utilization, and database activity."
  },
  {
    question: "Which Redshift security mechanism controls access to database objects such as tables and schemas?",
    choices: ["VPC security groups", "Database permissions", "Encryption at rest", "IAM policies"],
    answer: 1,
    explanation: "Database permissions control access to database objects, including tables and schemas."
  },
  {
    question: "In Amazon Redshift, what do VPC security groups control?",
    choices: [
      "Access to individual DynamoDB attributes",
      "Encryption keys stored in KMS",
      "Network connections to provisioned Redshift clusters",
      "Columns readable by each analyst"
    ],
    answer: 2,
    explanation: "VPC security groups control network connections to provisioned Redshift clusters."
  },
  {
    question: "Which Redshift use case consolidates information from multiple business systems to support organizational reporting and decision-making?",
    choices: ["Big data analytics", "SaaS analytics", "Online gaming", "Enterprise data warehousing"],
    answer: 3,
    explanation: "Enterprise data warehousing consolidates data from multiple business systems for reporting and decisions."
  },
  {
    question: "Which Redshift use case processes large datasets to identify patterns, trends, and relationships?",
    choices: ["Big data analytics", "Enterprise data warehousing", "SaaS analytics", "Transactional processing"],
    answer: 0,
    explanation: "Big data analytics processes large datasets to find patterns, trends, and relationships."
  },
  {
    question: "A SaaS provider analyzes application usage across its customers to report on activity patterns and service performance. Which Redshift use case is this?",
    choices: ["Enterprise data warehousing", "Software as a Service (SaaS) analytics", "Big data analytics", "Hybrid load balancing"],
    answer: 1,
    explanation: "SaaS analytics lets SaaS providers add reporting and analytics to their applications."
  },
  {
    question: "Which Redshift benefit supports SQL-based queries and connections to reporting and analytical tools?",
    choices: ["Managed infrastructure", "Data protection", "Business intelligence integration", "Scalability"],
    answer: 2,
    explanation: "Business intelligence integration supports SQL queries and connections to reporting and analytical tools."
  },
  // ---------- Aurora ----------
  {
    question: "Amazon Aurora is compatible with which database engines?",
    choices: ["Oracle and Microsoft SQL Server", "IBM Db2 and MariaDB", "DynamoDB and Redshift", "MySQL and PostgreSQL"],
    answer: 3,
    explanation: "Aurora is compatible with MySQL and PostgreSQL."
  },
  {
    question: "Through which service is Amazon Aurora available?",
    choices: ["Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon EC2 Auto Scaling"],
    answer: 0,
    explanation: "Aurora is a fully managed relational database available through Amazon RDS."
  },
  {
    question: "What three qualities is Amazon Aurora designed for in the AWS Cloud?",
    choices: [
      "Low cost, low durability, and single-AZ storage",
      "High performance, scalability, and availability",
      "Document storage, graph queries, and dynamic schemas",
      "Columnar storage, MPP, and data warehousing"
    ],
    answer: 1,
    explanation: "Aurora is a fully managed relational database designed for high performance, scalability, and availability."
  },
  {
    question: "Which workloads is Amazon Aurora commonly used for?",
    choices: [
      "Inspecting network traffic with virtual firewall appliances",
      "Big data warehousing with leader and compute nodes",
      "Enterprise apps, e-commerce, and transactional systems",
      "IoT key-value lookups that need dynamic schemas"
    ],
    answer: 2,
    explanation: "Aurora is commonly used for enterprise applications, e-commerce, and transactional systems needing reliable performance and HA."
  },
  {
    question: "What does an Aurora DB cluster consist of?",
    choices: [
      "A leader node and compute nodes",
      "Tables, items, and attributes",
      "A listener and a target group",
      "Database instances and a shared storage volume"
    ],
    answer: 3,
    explanation: "An Aurora DB cluster consists of DB instances and a shared cluster volume storing the data."
  },
  {
    question: "Which Aurora cluster component handles database write operations and also supports reads?",
    choices: ["Primary DB instance", "Aurora Replica", "Cluster volume", "Compute node"],
    answer: 0,
    explanation: "The primary DB instance handles writes and supports reads."
  },
  {
    question: "Which Aurora cluster component consists of additional instances that support read operations and help distribute traffic?",
    choices: ["Primary DB instance", "Aurora Replicas", "Cluster volume", "Leader node"],
    answer: 1,
    explanation: "Aurora Replicas are additional instances that support reads and distribute database traffic."
  },
  {
    question: "Which Aurora cluster component is a shared storage system that maintains data independently of the computing instances?",
    choices: ["Aurora Replica", "Primary DB instance", "Cluster volume", "DB snapshot"],
    answer: 2,
    explanation: "The cluster volume is shared storage that keeps data independently of the compute instances."
  },
  {
    question: "How does Aurora's storage differ from traditional database architectures?",
    choices: [
      "Each Aurora instance keeps its own separate storage",
      "Aurora stores data only in one Availability Zone",
      "Aurora stores data in columns for analytics",
      "Aurora instances in a cluster access the same underlying cluster volume"
    ],
    answer: 3,
    explanation: "Traditional architectures keep separate storage per instance; Aurora instances share one cluster volume."
  },
  {
    question: "In the online shopping example, which Aurora component processes orders and updates inventory, and which handles product searches?",
    choices: [
      "Primary DB instance processes orders; Aurora Replicas handle product searches",
      "Aurora Replicas process orders; primary instance handles searches",
      "Cluster volume processes orders; leader node handles searches",
      "Compute nodes process orders; partitions handle searches"
    ],
    answer: 0,
    explanation: "The primary instance handles writes (orders, inventory) while Aurora Replicas handle reads like product searches."
  },
  {
    question: "Which Aurora feature automatically increases storage capacity as database data grows, in supported configurations?",
    choices: ["Compute scalability", "Automatic storage scaling", "Read scalability", "Storage self-healing"],
    answer: 1,
    explanation: "Automatic storage scaling increases storage as data grows, without manual capacity management."
  },
  {
    question: "Which Aurora feature stores database information across multiple storage nodes to support performance and durability?",
    choices: ["Read scalability", "Compute scalability", "Distributed storage", "Manual snapshots"],
    answer: 2,
    explanation: "Distributed storage spreads data across multiple storage nodes for performance and durability."
  },
  {
    question: "Which Aurora scalability feature supports changing database instance classes for different processing and memory requirements?",
    choices: ["Read scalability", "Automatic storage scaling", "Distributed storage", "Compute scalability"],
    answer: 3,
    explanation: "Compute scalability supports changing DB instance classes to meet processing and memory needs."
  },
  {
    question: "Which Aurora option automatically adjusts database computing capacity based on application demand and suits variable or unpredictable workloads?",
    choices: ["Aurora Serverless", "Aurora Replicas", "Aurora cluster volume", "Amazon Redshift Serverless"],
    answer: 0,
    explanation: "Aurora Serverless automatically adjusts compute capacity based on demand, useful for variable or unpredictable activity."
  },
  {
    question: "By default, how does an Aurora DB cluster store its data for durability?",
    choices: [
      "Two copies in one Availability Zone",
      "Six copies across three Availability Zones in a Region",
      "Three copies across six Regions",
      "One copy plus a standby in another Region"
    ],
    answer: 1,
    explanation: "By default, Aurora stores six copies of data across three Availability Zones within an AWS Region."
  },
  {
    question: "Which Aurora availability feature can promote an available Aurora Replica to primary when the existing primary instance fails?",
    choices: ["Storage self-healing", "Automatic failure detection", "Automatic failover", "Multi-AZ storage replication"],
    answer: 2,
    explanation: "Automatic failover can promote an eligible Aurora Replica to become the primary DB instance."
  },
  {
    question: "Which Aurora feature detects and repairs certain storage failures automatically?",
    choices: ["Automatic failover", "Read scalability", "Point-in-time recovery", "Storage self-healing"],
    answer: 3,
    explanation: "Storage self-healing detects and repairs certain storage failures automatically."
  },
  {
    question: "Which Aurora feature monitors database resources and identifies failures that may affect operations?",
    choices: ["Automatic failure detection", "Automatic storage scaling", "Compute scalability", "Manual DB cluster snapshots"],
    answer: 0,
    explanation: "Automatic failure detection monitors resources and identifies failures that may affect operations."
  },
  {
    question: "According to the slides, what helps Aurora recover data after a failure?",
    choices: ["Launch templates", "Redo logs", "Global tables", "Columnar compression"],
    answer: 1,
    explanation: "The Aurora Data Recovery slide states that redo logs help Aurora recover data after a failure."
  },
  {
    question: "Which Aurora backup feature continuously backs up the database cluster and retains recovery data for a configured period?",
    choices: ["Manual DB cluster snapshots", "Global tables", "Automated backups", "Read replicas"],
    answer: 2,
    explanation: "Aurora automated backups continuously back up the cluster and retain recovery data for a configured period."
  },
  {
    question: "In Aurora, what is the manual backup option called?",
    choices: ["On-demand table backups", "Manual DB snapshots of a single item", "Automated snapshots", "Manual DB cluster snapshots"],
    answer: 3,
    explanation: "Aurora uses manual DB cluster snapshots that can be retained and used to restore clusters."
  },
  {
    question: "Which is NOT one of the six listed benefits of Amazon Aurora?",
    choices: ["Flexible key-value data structure", "Database compatibility", "High performance", "Managed infrastructure"],
    answer: 0,
    explanation: "Aurora benefits: high performance, database compatibility, automatic scalability, high availability, managed infrastructure, data protection. Key-value flexibility is DynamoDB."
  },
  // ---------- Cross-service / summary ----------
  {
    question: "According to the summary slide, which service is described as \"flexible NoSQL key-value and document data\"?",
    choices: ["Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon Aurora"],
    answer: 1,
    explanation: "Summary: RDS = managed relational; DynamoDB = flexible NoSQL key-value/document; Redshift = data warehouse; Aurora = cloud-optimized relational with shared cluster storage."
  },
  {
    question: "According to the summary slide, which service is \"a cloud-optimized relational database with shared cluster storage\"?",
    choices: ["Amazon RDS for MySQL", "Amazon Redshift", "Amazon Aurora", "Amazon DynamoDB"],
    answer: 2,
    explanation: "Aurora is the cloud-optimized relational database whose instances share a cluster volume."
  },
  {
    question: "A company needs to analyze years of sales data from many systems using complex SQL queries for business intelligence. Which service fits best?",
    choices: ["Amazon DynamoDB", "Amazon RDS for MySQL", "Amazon Aurora Replicas", "Amazon Redshift"],
    answer: 3,
    explanation: "Large-scale analytical queries and BI across many sources are the purpose of the Redshift data warehouse."
  },
  {
    question: "A mobile game needs a database with flexible items and consistent single-digit millisecond responses at scale. Which service fits best?",
    choices: ["Amazon DynamoDB", "Amazon Redshift", "Amazon RDS for Oracle", "Amazon CloudWatch"],
    answer: 0,
    explanation: "DynamoDB is a NoSQL service designed for fast, flexible data at scale, used for gaming, mobile, and IoT."
  },
  {
    question: "A company wants to move its existing Microsoft SQL Server business application to a managed relational service without managing servers. Which service fits?",
    choices: ["Amazon DynamoDB", "Amazon RDS", "Amazon Redshift Serverless", "Amazon Aurora (PostgreSQL-compatible)"],
    answer: 1,
    explanation: "Amazon RDS supports Microsoft SQL Server among its engines; Aurora is only MySQL- and PostgreSQL-compatible."
  },
  {
    question: "Which database services in the handout use AWS KMS for encryption at rest?",
    choices: [
      "DynamoDB only",
      "Redshift and DynamoDB only",
      "Amazon RDS, Amazon Redshift, and Amazon Aurora",
      "None; all use HTTPS"
    ],
    answer: 2,
    explanation: "RDS, Redshift, and Aurora mention AWS KMS for encryption at rest; DynamoDB describes server-side encryption."
  },
  {
    question: "Which pair correctly matches the encryption-in-transit method described for each service?",
    choices: [
      "RDS: HTTPS; DynamoDB: SSL/TLS",
      "Aurora: server-side encryption; RDS: HTTPS",
      "DynamoDB: KMS; Aurora: HTTPS",
      "RDS and Aurora: SSL/TLS; DynamoDB: HTTPS"
    ],
    answer: 3,
    explanation: "RDS and Aurora use SSL/TLS connections; DynamoDB protects data in transit through HTTPS."
  },
  {
    question: "Which statement about read capacity is correct for RDS and Aurora?",
    choices: [
      "RDS read replicas and Aurora Replicas both handle additional reads",
      "Both rely only on Multi-AZ standbys to serve their read traffic",
      "Neither service is able to distribute read operations at all",
      "Both use DynamoDB global tables to serve read operations"
    ],
    answer: 0,
    explanation: "RDS read replicas and Aurora Replicas both add readable copies that distribute read traffic."
  }
]);
