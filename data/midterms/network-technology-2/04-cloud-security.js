// Midterms · Network Technology 2 · 04 Handout 1 – Cloud Security
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-04", [
  {
    question: "According to the handout, securing a cloud environment is a responsibility of whom?",
    choices: [
      "AWS alone, as the cloud provider",
      "The customer alone, as the data owner",
      "A third-party auditor hired by AWS",
      "Shared between AWS and the customer"
    ],
    answer: 3,
    explanation: "Securing a cloud environment is a shared responsibility between AWS and the customer, with each responsible for different aspects of security."
  },
  {
    question: "What does the AWS shared responsibility model explain?",
    choices: [
      "How AWS charges customers for each security service used",
      "How security responsibilities are divided between AWS and the customer",
      "How customers move workloads from on-premises data centers to AWS",
      "How AWS Regions and Availability Zones are physically separated"
    ],
    answer: 1,
    explanation: "The shared responsibility model explains how security responsibilities are divided between AWS and the customer."
  },
  {
    question: "In the shared responsibility model, AWS is responsible for security ___ the cloud.",
    choices: ["Of", "In", "Around", "For"],
    answer: 0,
    explanation: "AWS is responsible for security OF the cloud, while the customer is responsible for security IN the cloud."
  },
  {
    question: "In the shared responsibility model, the customer is responsible for security ___ the cloud.",
    choices: ["Of", "Under", "In", "Beyond"],
    answer: 2,
    explanation: "The customer is responsible for security IN the cloud: the resources and configurations they control within AWS."
  },
  {
    question: "What determines the specific security responsibilities of the customer?",
    choices: [
      "The AWS services being used and the level of control they provide",
      "The size of the customer's company and its number of employees",
      "The AWS Region nearest to the customer's main office",
      "The support plan and billing method the customer selected"
    ],
    answer: 0,
    explanation: "The customer's specific responsibilities vary depending on the AWS services being used and the level of control provided by those services."
  },
  {
    question: "Which of the following is part of AWS's responsibility (security of the cloud)?",
    choices: [
      "Patching the guest operating system on EC2",
      "Physical security of its data centers",
      "Configuring security groups for instances",
      "Managing passwords of application users"
    ],
    answer: 1,
    explanation: "AWS manages the physical security of its data centers, network infrastructure, virtualization infrastructure, and other underlying components."
  },
  {
    question: "Which set best describes what AWS protects as \"the infrastructure that runs AWS Cloud services\"?",
    choices: [
      "Applications, data, identities, and permissions",
      "Guest OS, patches, passwords, and firewalls",
      "Hardware, software, networking, and facilities",
      "Buckets, objects, policies, and access keys"
    ],
    answer: 2,
    explanation: "AWS protects the infrastructure that runs AWS Cloud services, which includes the hardware, software, networking, and facilities that support the AWS Cloud."
  },
  {
    question: "Because AWS manages the underlying components of its services, what do customers NOT need to maintain?",
    choices: [
      "Their own data and access to AWS resources",
      "Security groups and host-based firewalls",
      "Guest operating system updates on EC2",
      "Physical servers, networking equipment, and facilities"
    ],
    answer: 3,
    explanation: "Customers do not need to maintain the physical servers, networking equipment, or facilities used to provide AWS services, so they can focus on securing their workloads."
  },
  {
    question: "For Amazon EC2, which of the following is a customer responsibility?",
    choices: [
      "Securing the physical data center facilities",
      "Installing updates and security patches on the guest OS",
      "Maintaining the virtualization infrastructure",
      "Replacing failed hardware in the AWS Region"
    ],
    answer: 1,
    explanation: "For an infrastructure service like EC2, customers manage the guest operating system, including installing updates and security patches."
  },
  {
    question: "Which of the following is NOT listed as a customer responsibility for Amazon EC2?",
    choices: [
      "Maintaining the virtualization infrastructure",
      "Managing the guest operating system",
      "Configuring security groups and host-based firewalls",
      "Managing passwords and permissions"
    ],
    answer: 0,
    explanation: "The virtualization infrastructure is AWS's responsibility. For EC2 the customer handles the guest OS, patches, applications, passwords and permissions, and security groups and host-based firewalls."
  },
  {
    question: "The slides list four areas under AWS \"security of the cloud\". Which of these is one of them?",
    choices: ["Resource configurations", "Data and identities", "Managed service foundations", "Applications and permissions"],
    answer: 2,
    explanation: "AWS covers physical facilities, hardware and networking, virtualization infrastructure, and managed service foundations. The other three choices are customer areas."
  },
  {
    question: "The slides list four areas under customer \"security in the cloud\". Which of these is one of them?",
    choices: [
      "Virtualization infrastructure",
      "Physical facilities",
      "Hardware and networking",
      "Guest operating systems"
    ],
    answer: 3,
    explanation: "Customer areas are data and identities, guest operating systems, applications and permissions, and resource configurations."
  },
  {
    question: "Checkpoint: For an EC2 workload, who patches the guest operating system?",
    choices: [
      "AWS",
      "The customer",
      "Both AWS and the customer equally",
      "The AWS Marketplace vendor"
    ],
    answer: 1,
    explanation: "Patching the guest OS is a customer task because EC2 leaves the workload stack (OS, patches, passwords) to the customer."
  },
  {
    question: "Checkpoint: For an EC2 workload, who secures the physical data center?",
    choices: [
      "The customer",
      "The customer's network administrator",
      "AWS",
      "The Availability Zone owner chosen by the customer"
    ],
    answer: 2,
    explanation: "Securing the physical data center is AWS's job as part of security of the cloud."
  },
  {
    question: "Checkpoint: For an EC2 workload, who configures the security group and protects the workload data?",
    choices: [
      "The customer",
      "AWS",
      "AWS for the security group, the customer for the data",
      "The customer for the security group, AWS for the data"
    ],
    answer: 0,
    explanation: "Both configuring the security group and protecting workload data are customer tasks in the EC2 checkpoint."
  },
  {
    question: "What does the slide \"EC2 leaves the workload stack to the customer\" mean by \"more control means more customer configuration\"?",
    choices: [
      "AWS charges more for services that give customers more control",
      "Customers with more control can skip configuring security groups",
      "AWS takes over all configuration once the customer gains control",
      "Services that give customers more control also require them to do more security work"
    ],
    answer: 3,
    explanation: "The more control a service gives the customer, the more security configuration and management tasks the customer must perform."
  },
  {
    question: "As AWS manages more of the underlying environment, what happens to the customer's direct responsibilities?",
    choices: [
      "They have more infrastructure components to manage",
      "They have fewer infrastructure components to manage",
      "They become fully responsible for physical security",
      "They no longer need to protect their data"
    ],
    answer: 1,
    explanation: "As AWS manages more of the environment, customers generally have fewer infrastructure components to manage directly."
  },
  {
    question: "Which cloud service model gives customers the most control, so they perform more security configuration?",
    choices: [
      "Platform as a Service (PaaS)",
      "Software as a Service (SaaS)",
      "Infrastructure as a Service (IaaS)",
      "Function as a Service (FaaS)"
    ],
    answer: 2,
    explanation: "IaaS gives customers greater control over the cloud environment, so customers perform more of the security configuration and management tasks."
  },
  {
    question: "Which group of services is presented in the module as IaaS examples?",
    choices: [
      "Amazon EC2, Amazon EBS, Amazon VPC",
      "Amazon RDS, AWS Elastic Beanstalk, AWS Lambda",
      "AWS Trusted Advisor, AWS Shield, Amazon Chime",
      "AWS Config, AWS Artifact, AWS KMS"
    ],
    answer: 0,
    explanation: "The IaaS examples in the module are Amazon EC2, Amazon EBS, and Amazon VPC."
  },
  {
    question: "Which group of services is presented in the module as PaaS examples?",
    choices: [
      "Amazon EC2, Amazon EBS, Amazon VPC",
      "AWS Trusted Advisor, AWS Shield, Amazon Chime",
      "Amazon S3, Amazon EFS, Amazon Cognito",
      "Amazon RDS, AWS Elastic Beanstalk, AWS Lambda"
    ],
    answer: 3,
    explanation: "The PaaS examples are Amazon RDS, AWS Elastic Beanstalk, and AWS Lambda, where AWS manages more of the supporting environment."
  },
  {
    question: "Which group of services is presented in the module as SaaS examples?",
    choices: [
      "Amazon RDS, AWS Elastic Beanstalk, AWS Lambda",
      "Amazon EC2, Amazon EBS, Amazon VPC",
      "AWS Trusted Advisor, AWS Shield, Amazon Chime",
      "AWS Organizations, AWS Config, AWS CloudTrail"
    ],
    answer: 2,
    explanation: "The SaaS examples are AWS Trusted Advisor, AWS Shield, and Amazon Chime: centrally hosted software with the least infrastructure management."
  },
  {
    question: "AWS Lambda is classified in the module under which service model?",
    choices: ["IaaS", "PaaS", "SaaS", "On-premises"],
    answer: 1,
    explanation: "AWS Lambda is listed with Amazon RDS and AWS Elastic Beanstalk as a PaaS example."
  },
  {
    question: "Amazon EBS is classified in the module under which service model?",
    choices: ["PaaS", "SaaS", "Hybrid", "IaaS"],
    answer: 3,
    explanation: "Amazon EBS is listed with Amazon EC2 and Amazon VPC as an IaaS example."
  },
  {
    question: "Amazon Chime is classified in the module under which service model?",
    choices: ["SaaS", "PaaS", "IaaS", "On-premises"],
    answer: 0,
    explanation: "Amazon Chime is listed with AWS Trusted Advisor and AWS Shield as a SaaS example."
  },
  {
    question: "Which service model shifts more responsibility for the underlying infrastructure to AWS, letting customers focus more on their applications and data?",
    choices: [
      "Platform as a Service (PaaS)",
      "Infrastructure as a Service (IaaS)",
      "Software as a Service (SaaS)",
      "On-premises hosting"
    ],
    answer: 0,
    explanation: "PaaS shifts more of the underlying infrastructure to AWS so customers can focus more on their applications and data."
  },
  {
    question: "Which service model provides centrally hosted software typically accessed through a web browser, mobile app, or API?",
    choices: [
      "Platform as a Service (PaaS)",
      "Software as a Service (SaaS)",
      "Infrastructure as a Service (IaaS)",
      "Database as a Service (DBaaS)"
    ],
    answer: 1,
    explanation: "SaaS provides centrally hosted software accessed through a web browser, mobile application, or API, without managing the supporting infrastructure."
  },
  {
    question: "What is AWS Identity and Access Management (IAM)?",
    choices: [
      "An AWS service that records actions performed in an account",
      "An AWS service that creates and manages cryptographic keys",
      "An AWS service used to securely control access to AWS resources",
      "An AWS service that provides sign-up and sign-in for mobile apps"
    ],
    answer: 2,
    explanation: "IAM is used to securely control access to AWS resources: who is authenticated and what they are authorized to do."
  },
  {
    question: "IAM lets organizations manage access without sharing which credentials?",
    choices: [
      "The IAM role's temporary credentials",
      "The application users' Cognito passwords",
      "The SSL/TLS certificates from ACM",
      "The AWS account root user credentials"
    ],
    answer: 3,
    explanation: "IAM enables organizations to manage access without sharing the AWS account root user credentials."
  },
  {
    question: "Which IAM component represents a person or application that requires access to AWS resources?",
    choices: ["IAM group", "IAM role", "IAM user", "IAM policy"],
    answer: 2,
    explanation: "IAM users represent people or applications that require access to AWS resources."
  },
  {
    question: "Which IAM component is a collection of IAM users that can share the same permissions?",
    choices: ["IAM role", "IAM policy", "Organizational unit", "IAM group"],
    answer: 3,
    explanation: "IAM groups are collections of IAM users that can share the same permissions."
  },
  {
    question: "Which IAM component provides temporary permissions that can be assumed by users, applications, or AWS services?",
    choices: ["IAM user", "IAM role", "IAM group", "Service control policy"],
    answer: 1,
    explanation: "IAM roles provide temporary permissions that can be assumed by users, applications, or AWS services."
  },
  {
    question: "Which IAM component defines permissions by specifying which actions are allowed or denied on AWS resources?",
    choices: ["IAM policy", "IAM group", "IAM user", "IAM role"],
    answer: 0,
    explanation: "IAM policies define permissions by specifying which actions are allowed or denied on AWS resources."
  },
  {
    question: "How many IAM components for managing identities and permissions are listed in the handout?",
    choices: ["Three (3)", "Four (4)", "Five (5)", "Six (6)"],
    answer: 1,
    explanation: "Four components: IAM users, IAM groups, IAM roles, and IAM policies."
  },
  {
    question: "IAM answers the question \"Who are you?\" through which process?",
    choices: ["Authorization", "Encryption", "Auditing", "Authentication"],
    answer: 3,
    explanation: "Authentication verifies the identity of the user or system presenting credentials."
  },
  {
    question: "IAM answers the question \"What may you do?\" through which process?",
    choices: ["Authentication", "Federation", "Authorization", "Logging"],
    answer: 2,
    explanation: "Authorization evaluates actions and resources against policies to determine what the identity is permitted to do."
  },
  {
    question: "What does authentication do?",
    choices: [
      "Verifies the identity of a user or system attempting to access AWS",
      "Determines which AWS resources and actions an identity can use",
      "Encrypts data while it travels across a network",
      "Records who performed an action and when it occurred"
    ],
    answer: 0,
    explanation: "Authentication verifies the identity of a user or system attempting to access AWS."
  },
  {
    question: "What does authorization determine?",
    choices: [
      "Whether the person signing in is who they claim to be",
      "Which AWS resources and actions an authenticated identity may access",
      "Which Availability Zone a resource is launched into",
      "How long temporary credentials remain valid"
    ],
    answer: 1,
    explanation: "After an identity is authenticated, authorization determines which AWS resources and actions it is permitted to access, using policies."
  },
  {
    question: "Depending on how access is performed, which can serve as credentials during authentication?",
    choices: [
      "A bucket policy or an access control list",
      "A route table or a network ACL",
      "A user name and password or other security credentials",
      "A compliance report or an AWS agreement"
    ],
    answer: 2,
    explanation: "Credentials can include a user name and password or other security credentials, depending on how access is performed."
  },
  {
    question: "Based on the slides, what is the correct order of IAM access steps?",
    choices: [
      "Credentials → Authenticate → Authorize → Access",
      "Authorize → Credentials → Authenticate → Access",
      "Authenticate → Credentials → Access → Authorize",
      "Credentials → Authorize → Authenticate → Access"
    ],
    answer: 0,
    explanation: "The slide \"Authenticate then authorize\" shows: present credentials, authenticate (verify identity, add MFA), authorize (evaluate policies), then access (only the allowed action)."
  },
  {
    question: "What does multi-factor authentication (MFA) require?",
    choices: [
      "Approval from a second AWS account before each sign-in is allowed",
      "A brand-new password to be created every time the user signs in",
      "An IAM role to be assumed by the user before signing in to AWS",
      "Another authentication factor besides the regular sign-in credentials"
    ],
    answer: 3,
    explanation: "MFA requires another authentication factor in addition to the user's regular sign-in credentials."
  },
  {
    question: "Why is MFA useful even when a user already has a strong password?",
    choices: [
      "It adds a layer of security if the primary credentials are compromised",
      "It removes the need to assign any IAM policies",
      "It automatically encrypts all data the user stores",
      "It lets the user skip authorization checks"
    ],
    answer: 0,
    explanation: "MFA provides an additional layer of security if the primary credentials are compromised."
  },
  {
    question: "What is the principle of least privilege?",
    choices: [
      "Granting full permissions first and removing them later",
      "Granting only the permissions necessary to perform required tasks",
      "Giving every user the same permissions as the root user",
      "Allowing all actions unless an SCP denies them"
    ],
    answer: 1,
    explanation: "Least privilege means granting only the permissions necessary to perform required tasks."
  },
  {
    question: "A user only needs to view resource information. Following least privilege, what should NOT be granted?",
    choices: [
      "Permissions to read resource information",
      "Permissions to sign in to the account",
      "Membership in a group with read-only access",
      "Permissions to create, modify, or delete resources"
    ],
    answer: 3,
    explanation: "A user who only needs to view information should not be given permissions to create, modify, or delete resources."
  },
  {
    question: "What is an IAM policy?",
    choices: [
      "A temporary credential issued when a role is assumed",
      "A list of users who share the same job function",
      "A document that defines permissions for AWS resources and actions",
      "A record of actions performed through AWS services"
    ],
    answer: 2,
    explanation: "An IAM policy is a document that defines permissions for AWS resources and actions."
  },
  {
    question: "To which identities can IAM policies be attached?",
    choices: [
      "Users, groups, and roles",
      "Buckets, objects, and ACLs",
      "Subnets, route tables, and gateways",
      "Accounts, OUs, and organizations"
    ],
    answer: 0,
    explanation: "Policies can be attached to identities such as users, groups, and roles to control what they are permitted to do."
  },
  {
    question: "When AWS evaluates access, what is required for an action to be permitted?",
    choices: ["An explicit deny", "An explicit allow", "Root user approval", "An enabled MFA device"],
    answer: 1,
    explanation: "An explicit allow is required for an action to be permitted."
  },
  {
    question: "A user has one policy that explicitly allows an action and another that explicitly denies the same action. What is the result?",
    choices: [
      "Allowed, because an explicit allow overrides a deny",
      "Allowed, because the first attached policy wins",
      "Denied, because an explicit deny overrides an allow",
      "Denied until the root user approves the action"
    ],
    answer: 2,
    explanation: "An explicit deny overrides an allow. The slide rule is DENY > ALLOW."
  },
  {
    question: "An action is neither explicitly allowed nor explicitly denied in any policy. What happens?",
    choices: [
      "Access is allowed by default",
      "Access is allowed only for group members",
      "Access is allowed until an SCP blocks it",
      "Access is denied by default"
    ],
    answer: 3,
    explanation: "If an action is not explicitly allowed, access is denied by default."
  },
  {
    question: "Which statement matches the slide \"An explicit deny wins every IAM policy decision\"?",
    choices: ["ALLOW > DENY", "DEFAULT > DENY", "DENY > ALLOW", "ALLOW = DENY"],
    answer: 2,
    explanation: "The override rule is DENY > ALLOW: a matching deny statement always wins."
  },
  {
    question: "Why are IAM groups useful?",
    choices: [
      "They provide temporary security credentials to AWS services",
      "They set the maximum permissions available to member accounts",
      "They let application users sign up and sign in to mobile apps",
      "They simplify permission management for users needing similar access"
    ],
    answer: 3,
    explanation: "IAM groups simplify permission management: assign permissions to the group, then add users to it instead of assigning each user separately."
  },
  {
    question: "An administrator changes the permissions attached to an IAM group. Who is affected?",
    choices: [
      "Only users added to the group after the change",
      "The users who receive their permissions through that group",
      "Only the administrator who made the change",
      "Every IAM user in the AWS account"
    ],
    answer: 1,
    explanation: "If the permissions associated with the group change, the change applies to the users who get their permissions through that group: one policy change updates every member."
  },
  {
    question: "Five developers who perform the same job function need identical permissions. What is the recommended approach?",
    choices: [
      "Put them in one IAM group and assign permissions to the group",
      "Give each developer the root user credentials",
      "Create a separate AWS account for each developer",
      "Attach an SCP directly to each developer"
    ],
    answer: 0,
    explanation: "Users who perform similar job functions can be placed in the same group and receive permissions appropriate to that function."
  },
  {
    question: "What makes IAM roles different from IAM users?",
    choices: [
      "Roles can only be used by the AWS account root user itself",
      "Roles grant permanent access keys that never need to expire",
      "Roles can only be attached to IAM groups, never to services",
      "Roles give temporary permissions without permanent credentials"
    ],
    answer: 3,
    explanation: "Roles provide permissions without requiring permanent credentials; a role is assumed when needed and provides temporary security credentials."
  },
  {
    question: "What does an entity receive when it assumes an IAM role?",
    choices: [
      "Temporary security credentials based on the role's permissions",
      "Permanent access keys copied from the AWS account root user",
      "A new IAM user with its own password and console access",
      "A copy of the SCP that limits the role's maximum permissions"
    ],
    answer: 0,
    explanation: "A role can be assumed when access is needed and provides temporary security credentials based on the permissions assigned to it."
  },
  {
    question: "An AWS service needs to interact with another AWS resource without storing permanent credentials. What should be used?",
    choices: ["An IAM user with access keys", "An IAM role", "The root user credentials", "An S3 access control list"],
    answer: 1,
    explanation: "An AWS service can assume a role that provides the needed permissions without storing permanent credentials. The slide activity also maps this need to IAM ROLE."
  },
  {
    question: "Which phrase from the slides summarizes groups and roles?",
    choices: [
      "Groups stay temporary; roles scale access",
      "Groups deny access; roles allow access",
      "Groups scale access; roles stay temporary",
      "Groups secure apps; roles secure accounts"
    ],
    answer: 2,
    explanation: "IAM groups give one permission set to many users, while roles provide temporary access when needed."
  },
  {
    question: "When securing a new AWS account, what is one of the most important considerations?",
    choices: [
      "Launching EC2 instances in every Region",
      "Creating a public S3 bucket for backups",
      "Protecting the AWS account root user",
      "Buying AWS Shield Advanced immediately"
    ],
    answer: 2,
    explanation: "One of the most important considerations is protecting the AWS account root user, which has complete access to the account."
  },
  {
    question: "Initial account security focuses on three things. Which list matches the handout?",
    choices: [
      "Encrypting stored data, buying certificates, enabling DDoS protection",
      "Protecting privileged credentials, keeping account info, gaining visibility",
      "Creating VPCs, configuring subnets, attaching internet gateways",
      "Writing SCPs, creating OUs, and turning on consolidated billing"
    ],
    answer: 1,
    explanation: "Initial account security focuses on protecting highly privileged credentials, maintaining appropriate account information, and establishing visibility into account activity."
  },
  {
    question: "What level of access does the AWS account root user have?",
    choices: [
      "Complete access to all AWS services and resources in the account",
      "Read-only access to billing information",
      "Access only to the services in its assigned group",
      "Temporary access that expires after each session"
    ],
    answer: 0,
    explanation: "The root user has complete access to all AWS services and resources in the account."
  },
  {
    question: "How should the root user be used?",
    choices: [
      "For everyday administrative activities",
      "As a shared login for the whole team",
      "As the identity applications use to call AWS",
      "Only for tasks that require root user credentials"
    ],
    answer: 3,
    explanation: "Because of its privileges, the root user should be reserved for tasks that require it, not used for everyday activities."
  },
  {
    question: "Which of the following is NOT one of the root user precautions in the handout?",
    choices: [
      "Use a strong and unique root user password",
      "Create root user access keys for daily automation",
      "Enable MFA for the root user",
      "Keep root user credentials private and secure"
    ],
    answer: 1,
    explanation: "The handout says do NOT create root user access keys unless specifically required."
  },
  {
    question: "How many root user precautions are listed in the handout?",
    choices: ["Three (3)", "Four (4)", "Six (6)", "Five (5)"],
    answer: 3,
    explanation: "Five: strong unique password, enable MFA, keep credentials private, no access keys unless required, use only for root-only tasks."
  },
  {
    question: "What is the purpose of the root user precautions?",
    choices: [
      "To reduce unnecessary exposure of credentials with unrestricted access",
      "To speed up sign-in for the account owner on every device",
      "To let IAM users safely share the root password with each other",
      "To lower the monthly AWS bill by removing unused access keys"
    ],
    answer: 0,
    explanation: "These practices reduce unnecessary exposure of credentials that provide unrestricted access to the AWS account."
  },
  {
    question: "What does AWS use account contact information for?",
    choices: [
      "Sending marketing offers and promotions for newly released services",
      "Verifying the identity of IAM users each time they sign in",
      "Communicating about account, billing, operations, and security matters",
      "Choosing the default AWS Region where resources will be launched"
    ],
    answer: 2,
    explanation: "AWS uses contact information to communicate with the owner about account, billing, operations, and security matters."
  },
  {
    question: "Why should organizations keep contact information that stays accessible when people or roles change?",
    choices: [
      "So AWS can transfer the account to the new employee automatically",
      "So the root user password resets every time staff change",
      "So consolidated billing can be turned on",
      "So security notifications that need timely attention still reach the right people"
    ],
    answer: 3,
    explanation: "Contact information should remain accessible when responsibilities or personnel change, especially for security notifications that may need timely attention."
  },
  {
    question: "Which service records actions performed through AWS services, including who did it, when, and which resources were involved?",
    choices: ["AWS CloudTrail", "AWS Config", "AWS Artifact", "AWS Trusted Advisor"],
    answer: 0,
    explanation: "AWS CloudTrail records actions and can show the identity that acted, when it occurred, and which resources were involved."
  },
  {
    question: "The slides summarize CloudTrail with four questions. Which set is correct?",
    choices: [
      "Who (owner), Where (Region), Why (reason), How (method)",
      "Who (identity), What (action), When (time), Which (resource)",
      "What (cost), When (bill), Which (plan), How (payment)",
      "Who (user), Where (subnet), What (port), Which (protocol)"
    ],
    answer: 1,
    explanation: "CloudTrail answers WHO (identity), WHAT (action), WHEN (time), and WHICH (resource)."
  },
  {
    question: "Reviewing account activity can support which tasks?",
    choices: [
      "Encrypting, decrypting, and rotating keys",
      "Routing, caching, and resolving domain names",
      "Auditing, troubleshooting, and investigating unexpected actions",
      "Billing, invoicing, and paying for services"
    ],
    answer: 2,
    explanation: "Reviewing account activity can support auditing, troubleshooting, and investigation of unexpected actions."
  },
  {
    question: "Why can billing and usage information add visibility into account security?",
    choices: [
      "It reveals the passwords and access keys of all IAM users",
      "It automatically blocks resources launched without permission",
      "Unexpected resource usage or charges may signal activity to investigate",
      "It lists every compliance report and attestation AWS has passed"
    ],
    answer: 2,
    explanation: "Unexpected resource usage or charges may indicate activity that should be investigated."
  },
  {
    question: "According to the slides, what are the three steps to secure an account before deploying workloads?",
    choices: [
      "Root user, contacts, visibility",
      "Users, groups, roles",
      "Encrypt, audit, comply",
      "VPC, subnet, gateway"
    ],
    answer: 0,
    explanation: "Secure the account first: (1) root user with strong password + MFA, (2) current contacts, (3) visibility through CloudTrail and billing/usage review."
  },
  {
    question: "Which service lets organizations centrally manage multiple AWS accounts?",
    choices: ["AWS IAM", "AWS Organizations", "Amazon Cognito", "AWS Config"],
    answer: 1,
    explanation: "AWS Organizations enables organizations to centrally manage multiple AWS accounts."
  },
  {
    question: "In AWS Organizations, accounts can be arranged into what?",
    choices: ["IAM groups", "Availability Zones", "Security groups", "Organizational units (OUs)"],
    answer: 3,
    explanation: "Accounts can be arranged into organizational units (OUs) according to business, operational, or security requirements."
  },
  {
    question: "On what basis can accounts be grouped into OUs?",
    choices: [
      "Alphabetical order of account names",
      "The date each account was created",
      "The number of IAM users in each account",
      "Business, operational, or security requirements"
    ],
    answer: 3,
    explanation: "Accounts are arranged into OUs according to business, operational, or security requirements."
  },
  {
    question: "Why place accounts used for similar purposes in the same OU?",
    choices: [
      "So organizational controls can be applied to them consistently",
      "So they share one root user password",
      "So their data is automatically encrypted",
      "So they can be merged into a single account"
    ],
    answer: 0,
    explanation: "Related accounts can be managed together, and placing similar accounts in the same OU lets organizational controls be applied consistently."
  },
  {
    question: "Which AWS Organizations feature combines billing information across accounts while keeping the accounts separate?",
    choices: ["Service control policies", "Consolidated billing", "Organizational units", "Cost allocation roles"],
    answer: 1,
    explanation: "AWS Organizations supports consolidated billing, which combines billing across accounts while allowing them to remain separate."
  },
  {
    question: "What do service control policies (SCPs) provide?",
    choices: [
      "Temporary credentials for applications and services",
      "Encryption keys for AWS resources and data",
      "Centralized control over the maximum permissions available to accounts",
      "Sign-up and sign-in for application users"
    ],
    answer: 2,
    explanation: "SCPs provide centralized controls over the maximum permissions available to accounts within AWS Organizations."
  },
  {
    question: "To which of the following can an SCP be applied?",
    choices: [
      "An IAM user, an IAM group, or an IAM role only",
      "An organization, an organizational unit, or a member account",
      "An S3 bucket, an S3 object, or an S3 access control list",
      "A VPC, a subnet, a route table, or a security group"
    ],
    answer: 1,
    explanation: "SCPs can be applied to an organization, an organizational unit, or an individual member account."
  },
  {
    question: "Which statement about SCPs is correct?",
    choices: [
      "An SCP grants full permissions to every member account",
      "An SCP replaces IAM policies inside member accounts",
      "An SCP only applies to the root user of the management account",
      "An SCP does not grant permissions; it sets boundaries for them"
    ],
    answer: 3,
    explanation: "An SCP does not grant permissions. It establishes boundaries within which permissions can be granted; \"SCP alone grants nothing.\""
  },
  {
    question: "An SCP restricts an action, but an IAM policy in the member account allows it. Can users perform the action?",
    choices: [
      "No, because the SCP boundary still restricts it",
      "Yes, because the IAM policy allows it",
      "Yes, but only the root user can",
      "Only if the user also has MFA enabled"
    ],
    answer: 0,
    explanation: "If an action is restricted by an applicable SCP, granting it through another permissions policy does not make it available."
  },
  {
    question: "According to the slides, effective access comes from what combination?",
    choices: [
      "SCPs granting actions outside IAM policies",
      "Bucket policies overriding SCPs",
      "IAM policies granting actions inside the SCP boundary",
      "Root user approval of each IAM policy"
    ],
    answer: 2,
    explanation: "SCPs set the ceiling. IAM policies may grant actions inside that boundary, so IAM + SCP = effective access."
  },
  {
    question: "The slides say SCPs \"set the ___\".",
    choices: ["Floor", "Default", "Password", "Ceiling"],
    answer: 3,
    explanation: "\"SCPs set the ceiling; they do not grant access\": they define the maximum available permissions."
  },
  {
    question: "An organization wants to block a particular AWS service across selected member accounts while letting each account manage its own permissions. What should it use?",
    choices: [
      "A service control policy (SCP)",
      "An IAM role",
      "AWS Artifact",
      "An S3 bucket policy"
    ],
    answer: 0,
    explanation: "An SCP can restrict access to particular services across member accounts; accounts still manage permissions but within the SCP boundary."
  },
  {
    question: "Which service helps organizations create and manage cryptographic keys used to protect data?",
    choices: [
      "AWS Certificate Manager (ACM)",
      "AWS Key Management Service (AWS KMS)",
      "Amazon Cognito",
      "AWS Artifact"
    ],
    answer: 1,
    explanation: "AWS KMS helps organizations create and manage cryptographic keys used to protect data."
  },
  {
    question: "What does AWS KMS use to help protect cryptographic key material?",
    choices: [
      "Network access control lists",
      "Elastic IP addresses",
      "Hardware security modules (HSMs)",
      "Edge locations"
    ],
    answer: 2,
    explanation: "AWS KMS uses hardware security modules (HSMs) to help protect key material."
  },
  {
    question: "AWS KMS integrates with which service so that activities involving keys can be recorded?",
    choices: ["AWS Config", "Amazon Route 53", "AWS CloudTrail", "AWS Shield"],
    answer: 2,
    explanation: "KMS integrates with AWS CloudTrail so key activities can be recorded."
  },
  {
    question: "What is a key benefit of KMS's centralized approach?",
    choices: [
      "Encryption keys are managed separately from the data they protect",
      "Data and keys are always stored in the same bucket",
      "Keys never need permissions to be used",
      "Keys are shared publicly for easy access"
    ],
    answer: 0,
    explanation: "KMS lets organizations manage keys separately from the data they protect while controlling and monitoring how keys are used."
  },
  {
    question: "Which service provides identity capabilities such as sign-up, sign-in, and access control for web and mobile applications?",
    choices: ["AWS IAM", "AWS Organizations", "AWS KMS", "Amazon Cognito"],
    answer: 3,
    explanation: "Amazon Cognito supports user sign-up, sign-in, and access control for web and mobile applications."
  },
  {
    question: "How does Amazon Cognito differ from IAM?",
    choices: [
      "Cognito controls access to AWS resources; IAM manages application users",
      "Cognito manages identities for application users; IAM controls access to AWS resources",
      "Cognito encrypts data; IAM records account activity",
      "Cognito sets SCPs; IAM manages consolidated billing"
    ],
    answer: 1,
    explanation: "\"IAM secures AWS; Cognito secures app users.\" Cognito focuses on identities for users of applications."
  },
  {
    question: "A mobile app needs its own user registration so customers can create accounts and sign in before using app features. Which service fits?",
    choices: ["AWS IAM groups", "Amazon Cognito", "AWS Organizations", "AWS Artifact"],
    answer: 1,
    explanation: "Cognito is useful when an application needs its own user registration and authentication capabilities."
  },
  {
    question: "Which service is a managed service that helps protect applications on AWS against DDoS attacks?",
    choices: ["AWS KMS", "Amazon Cognito", "AWS Shield", "AWS Config"],
    answer: 2,
    explanation: "AWS Shield is a managed service that helps protect applications running on AWS against distributed denial-of-service (DDoS) attacks."
  },
  {
    question: "What do distributed denial-of-service (DDoS) attacks attempt to do?",
    choices: [
      "Disrupt availability by overwhelming an application with malicious traffic",
      "Steal encryption keys stored in hardware security modules",
      "Change resource configurations without being recorded",
      "Guess the root user password through phishing emails"
    ],
    answer: 0,
    explanation: "DDoS attacks attempt to disrupt the availability of an application or service by overwhelming it with malicious traffic."
  },
  {
    question: "Which AWS Shield tier protects against common network and transport layer DDoS attacks at no additional charge?",
    choices: ["AWS Shield Advanced", "AWS Shield Basic", "AWS Shield Enterprise", "AWS Shield Standard"],
    answer: 3,
    explanation: "AWS Shield Standard provides protection against common network and transport layer DDoS attacks at no additional charge."
  },
  {
    question: "Which AWS Shield tier is for organizations with greater protection requirements?",
    choices: ["AWS Shield Advanced", "AWS Shield Standard", "AWS Shield Plus", "AWS Shield Free"],
    answer: 0,
    explanation: "AWS Shield Advanced provides additional DDoS protection capabilities for organizations with greater protection requirements."
  },
  {
    question: "In the slide \"Match each security need to an AWS service\", which need is matched to AWS Shield?",
    choices: ["Keys", "App users", "Availability", "Compliance"],
    answer: 2,
    explanation: "KEYS → AWS KMS, APP USERS → Amazon Cognito, AVAILABILITY → AWS Shield."
  },
  {
    question: "Data protection is generally considered in which two states?",
    choices: [
      "Data in use and data deleted",
      "Data at rest and data in transit",
      "Public data and private data",
      "Structured data and unstructured data"
    ],
    answer: 1,
    explanation: "Data protection can be considered in two states: data at rest and data in transit."
  },
  {
    question: "What is data at rest?",
    choices: [
      "Data that is moving between systems or networks",
      "Data that has been permanently deleted",
      "Data that is only kept in memory",
      "Data that is stored rather than actively moving between systems"
    ],
    answer: 3,
    explanation: "Data at rest is stored rather than actively moving between systems."
  },
  {
    question: "What is data in transit?",
    choices: [
      "Data stored in an S3 bucket or on an attached EBS volume",
      "Data moving between systems, applications, or network locations",
      "Data archived long-term to satisfy compliance audits",
      "Data already encrypted with a key managed in AWS KMS"
    ],
    answer: 1,
    explanation: "Data in transit is data moving between systems, applications, or network locations."
  },
  {
    question: "What does encryption do to stored data?",
    choices: [
      "Copies it to another AWS Region so a backup is always available",
      "Compresses it into smaller files to reduce monthly storage costs",
      "Transforms it into a form that can't be easily understood without the key",
      "Deletes it automatically after a set retention period has passed"
    ],
    answer: 2,
    explanation: "Encryption transforms stored data into a form that cannot be easily understood without the appropriate encryption key."
  },
  {
    question: "Which list correctly matches the AWS services that support encryption at rest with their storage type?",
    choices: [
      "S3 – object, EBS – block, EFS – file, RDS – relational database",
      "S3 – block, EBS – object, EFS – database, RDS – file",
      "S3 – file, EBS – relational, EFS – object, RDS – block",
      "S3 – object, EBS – file, EFS – block, RDS – relational database"
    ],
    answer: 0,
    explanation: "Amazon S3 is object storage, EBS is block storage, EFS is file storage, and RDS is for relational databases."
  },
  {
    question: "Which AWS service in the handout provides block storage that supports encryption at rest?",
    choices: ["Amazon S3", "Amazon EFS", "Amazon RDS", "Amazon EBS"],
    answer: 3,
    explanation: "Amazon EBS is listed for block storage."
  },
  {
    question: "Which AWS service in the handout provides file storage that supports encryption at rest?",
    choices: ["Amazon EFS", "Amazon EBS", "Amazon S3", "Amazon RDS"],
    answer: 0,
    explanation: "Amazon EFS is listed for file storage."
  },
  {
    question: "Which of the following is NOT listed in the handout as a service supporting encryption of stored data?",
    choices: ["Amazon S3", "Amazon EFS", "Amazon Route 53", "Amazon RDS"],
    answer: 2,
    explanation: "The handout lists S3, EBS, EFS, and RDS. Route 53 is a DNS service."
  },
  {
    question: "Which protocols does AWS support to encrypt data while it travels across a network?",
    choices: ["DNS and DHCP", "FTP and SMTP", "ARP and ICMP", "TLS and SSL"],
    answer: 3,
    explanation: "AWS supports Transport Layer Security (TLS) and Secure Sockets Layer (SSL) to encrypt data in transit."
  },
  {
    question: "What does HTTPS stand for?",
    choices: [
      "Hypertext Transmission Protocol Service",
      "Hypertext Transfer Protocol Secure",
      "High Transfer Protocol Secure",
      "Hypertext Transport Process Standard"
    ],
    answer: 1,
    explanation: "HTTPS is Hypertext Transfer Protocol Secure, which uses encrypted communication between clients and services."
  },
  {
    question: "Which service can provision and manage SSL/TLS certificates for supported AWS services?",
    choices: [
      "AWS Key Management Service (KMS)",
      "AWS Artifact",
      "AWS Certificate Manager (ACM)",
      "AWS Config"
    ],
    answer: 2,
    explanation: "AWS Certificate Manager (ACM) provisions and manages SSL/TLS certificates. The slide activity also maps \"provision certificates\" to ACM."
  },
  {
    question: "What do SSL/TLS certificates help do?",
    choices: [
      "Grant temporary permissions to AWS services that assume them",
      "Establish encrypted connections and verify a connection's identity",
      "Set the maximum permissions available across member accounts",
      "Record configuration changes of AWS resources over time"
    ],
    answer: 1,
    explanation: "Certificates help establish encrypted connections and verify the identity associated with a secured connection."
  },
  {
    question: "For data at rest the slides recommend storage encryption and access controls. What do they recommend for data in transit?",
    choices: [
      "Hardware security modules only",
      "Bucket policies and ACLs",
      "Service control policies",
      "Secure protocols and certificates"
    ],
    answer: 3,
    explanation: "At rest: storage encryption and access controls. In transit: secure protocols and certificates."
  },
  {
    question: "How does Amazon S3 store data?",
    choices: ["As objects inside buckets", "As blocks inside volumes", "As files inside file systems", "As rows inside tables"],
    answer: 0,
    explanation: "Amazon S3 stores data as objects inside buckets."
  },
  {
    question: "Which S3 feature can be used to restrict public access to buckets and objects?",
    choices: ["S3 Transfer Acceleration", "S3 Versioning", "S3 Block Public Access", "S3 Lifecycle rules"],
    answer: 2,
    explanation: "S3 Block Public Access can be used to restrict public access to buckets and objects."
  },
  {
    question: "By default, do new S3 buckets allow public access?",
    choices: [
      "Yes, new buckets are public until locked down",
      "No, new buckets do not allow public access by default",
      "Only if the bucket is in the default Region",
      "Only for objects smaller than 5 GB"
    ],
    answer: 1,
    explanation: "New S3 buckets do not allow public access by default, which helps reduce accidental exposure."
  },
  {
    question: "What is the difference between an IAM policy and an S3 bucket policy?",
    choices: [
      "An IAM policy is attached to the bucket; a bucket policy is attached to an identity",
      "An IAM policy encrypts data; a bucket policy decrypts it",
      "An IAM policy is legacy; a bucket policy replaces ACLs entirely",
      "An IAM policy is attached to an identity; a bucket policy is attached directly to the bucket"
    ],
    answer: 3,
    explanation: "IAM policies specify actions an identity may perform, while bucket policies define permissions directly on an S3 bucket."
  },
  {
    question: "How are access control lists (ACLs) for S3 described in the current approach to access management?",
    choices: [
      "A legacy mechanism compared with policy-based controls",
      "The newest and most recommended mechanism",
      "A replacement for S3 Block Public Access",
      "A mechanism that encrypts objects at rest"
    ],
    answer: 0,
    explanation: "ACLs can specify which accounts or groups get access, but they are considered a legacy mechanism compared with policy-based access controls."
  },
  {
    question: "What can S3 ACLs specify?",
    choices: [
      "Which encryption key protects each object",
      "Which Region a bucket is replicated to",
      "Which accounts or groups are granted access to a bucket or object",
      "Which certificate secures the HTTPS connection"
    ],
    answer: 2,
    explanation: "ACLs can specify which accounts or groups are granted access to a bucket or object."
  },
  {
    question: "How many layered access safeguards for Amazon S3 are shown on the slides?",
    choices: ["Four (4)", "Two (2)", "Three (3)", "Five (5)"],
    answer: 0,
    explanation: "Four: Block Public Access, IAM policy, bucket policy, and ACL (legacy)."
  },
  {
    question: "Access control and encryption address different risks. Which question does encryption answer?",
    choices: [
      "Who can reach the object?",
      "Can the contents be understood?",
      "Which Region holds the object?",
      "When was the object last changed?"
    ],
    answer: 1,
    explanation: "Access control asks \"Who can reach the object?\" while encryption asks \"Can the contents be understood?\""
  },
  {
    question: "Why use both access control and encryption on S3 objects?",
    choices: [
      "Because encryption alone makes a bucket public",
      "Because access control is required to decrypt data",
      "To reduce storage costs for large objects",
      "To restrict who can access the object and also protect its contents"
    ],
    answer: 3,
    explanation: "Using both restricts access while also protecting the information stored within an object."
  },
  {
    question: "When encryption is applied to S3 objects, what happens when the data is accessed?",
    choices: [
      "It is moved to another bucket",
      "It must be decrypted",
      "It is made public automatically",
      "It is permanently deleted"
    ],
    answer: 1,
    explanation: "Stored object data is encrypted and must be decrypted when accessed, protecting contents independently of permissions."
  },
  {
    question: "How is compliance handled in the AWS Cloud?",
    choices: [
      "AWS handles all compliance for every customer workload",
      "Customers handle all compliance, including AWS infrastructure",
      "A government agency handles compliance for both",
      "It is a shared responsibility between AWS and the customer"
    ],
    answer: 3,
    explanation: "Compliance remains a shared responsibility: AWS maintains compliance for its infrastructure and services; customers configure and use services according to their requirements."
  },
  {
    question: "In compliance, what is the customer responsible for?",
    choices: [
      "Configuring and using AWS services to meet their own workload requirements",
      "Maintaining compliance for the infrastructure and services AWS operates",
      "Issuing certifications and attestations on behalf of AWS",
      "Operating the AWS data centers according to regulatory standards"
    ],
    answer: 0,
    explanation: "Customers remain responsible for configuring and using AWS services according to requirements applicable to their workloads and data."
  },
  {
    question: "AWS compliance programs generally relate to which three areas?",
    choices: [
      "Encryption and key management; authentication; authorization and access control",
      "Billing and pricing; technical support plans; training and certification courses",
      "Certifications and attestations; laws, regulations, and privacy; alignments and frameworks",
      "Routing and DNS resolution; content caching; virtual networking and subnets"
    ],
    answer: 2,
    explanation: "Compliance programs relate to certifications and attestations; laws, regulations, and privacy; and alignments and frameworks."
  },
  {
    question: "Which of the following is NOT a factor that determines which compliance requirements apply to an organization?",
    choices: [
      "Its industry",
      "Its location",
      "The number of edge locations it uses",
      "The types of data it processes"
    ],
    answer: 2,
    explanation: "The factors are industry, location, workloads, and types of data being processed."
  },
  {
    question: "Which service helps assess, audit, and evaluate the configurations of AWS resources?",
    choices: ["AWS Artifact", "AWS Config", "AWS CloudTrail", "AWS Shield"],
    answer: 1,
    explanation: "AWS Config helps assess, audit, and evaluate resource configurations and records how they change over time."
  },
  {
    question: "An organization wants to find resources that do not meet its expected configuration requirements. Which service helps?",
    choices: ["AWS Config", "AWS Artifact", "Amazon Cognito", "AWS Certificate Manager"],
    answer: 0,
    explanation: "AWS Config can evaluate resource configurations against requirements and identify resources that do not meet them."
  },
  {
    question: "Which service provides on-demand access to AWS security and compliance documents and reports?",
    choices: ["AWS Config", "AWS Organizations", "AWS Trusted Advisor", "AWS Artifact"],
    answer: 3,
    explanation: "AWS Artifact provides on-demand access to AWS security and compliance documents, including reports for audits."
  },
  {
    question: "Besides compliance reports, what else does AWS Artifact provide access to?",
    choices: [
      "Cryptographic keys stored in hardware security modules",
      "Temporary credentials for IAM roles",
      "Configuration history of every resource",
      "Certain AWS agreements that customers can review, accept, and manage"
    ],
    answer: 3,
    explanation: "AWS Artifact also provides access to certain AWS agreements that customers can review, accept, and manage."
  },
  {
    question: "Which phrase from the slides contrasts AWS Config and AWS Artifact?",
    choices: [
      "Config supplies evidence; Artifact evaluates",
      "Config evaluates; Artifact supplies evidence",
      "Config encrypts; Artifact decrypts",
      "Config records actions; Artifact records keys"
    ],
    answer: 1,
    explanation: "AWS Config assesses/audits/evaluates configurations, while AWS Artifact supplies reports and agreements."
  },
  {
    question: "Slide activity: which control best fits \"Maximum permission boundary across accounts\"?",
    choices: ["IAM role", "ACM", "SCP", "AWS Artifact"],
    answer: 2,
    explanation: "Temporary permissions → IAM role; maximum boundary → SCP; certificates → ACM; configuration requirements → AWS Config; compliance reports → AWS Artifact."
  },
  {
    question: "Slide activity: which control best fits \"Obtain AWS compliance reports\"?",
    choices: ["AWS Artifact", "AWS Config", "SCP", "IAM role"],
    answer: 0,
    explanation: "Obtaining AWS compliance reports maps to AWS Artifact."
  },
  {
    question: "Slide activity: which control best fits \"Evaluate resource configuration requirements\"?",
    choices: ["AWS Artifact", "ACM", "AWS Config", "SCP"],
    answer: 2,
    explanation: "Evaluating resource configuration requirements maps to AWS Config."
  },
  {
    question: "The module summary says cloud security connects how many control decisions?",
    choices: ["Four (4)", "Five (5)", "Seven (7)", "Six (6)"],
    answer: 3,
    explanation: "Six: shared responsibility, identity and access, new account security, account controls, data protection, and compliance."
  },
  {
    question: "What is the learning outcome (LO4) of the Cloud Security module?",
    choices: [
      "Assess cloud security and compliance measures",
      "Create a virtual private cloud",
      "Compute the total cost of ownership",
      "Deploy an application on Amazon EC2"
    ],
    answer: 0,
    explanation: "LO4: Assess cloud security and compliance measures. (LO5 is \"Create a virtual private cloud.\")"
  },
  {
    question: "In the module summary, which decision is described as \"Protect root access, contacts, and activity visibility\"?",
    choices: ["Account controls", "New account security", "Identity and access", "Compliance"],
    answer: 1,
    explanation: "New account security covers protecting root access, keeping contacts current, and establishing activity visibility."
  }
]);
