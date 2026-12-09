// Finals · Network Technology 2 · 09 Handout 1 – Cloud Architecture
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-09", [
  // ---------- Introduction ----------
  {
    question: "What does cloud architecture focus on, according to the handout?",
    choices: [
      "How cloud resources are designed, configured, and organized to support an app's functions",
      "How cloud providers set hourly prices for each of their services and regions",
      "How developers write and test application source code inside the cloud",
      "How data center buildings, power, and cooling systems are physically built"
    ],
    answer: 0,
    explanation: "Cloud architecture is about designing, configuring, and organizing cloud resources to support an application's intended functions."
  },
  {
    question: "Besides individual service capabilities, what does the effectiveness of a cloud solution depend on?",
    choices: [
      "Only on the total number of AWS services that are used",
      "How services interact, respond to failures, and handle changing workloads",
      "The brand and version of the web browser used by clients",
      "Whether all of the services are placed in a single Availability Zone"
    ],
    answer: 1,
    explanation: "Effectiveness depends on how services interact, respond to failures, and accommodate changing workloads."
  },
  {
    question: "AWS architectural guidance helps balance which set of concerns?",
    choices: [
      "Marketing, branding, sales growth, customer retention, and HR",
      "Hardware, firmware, cabling, cooling, physical access, and power",
      "Operations, security, reliability, performance, cost, and environmental impact",
      "Licensing, legal compliance, taxes, insurance, contracts, and audits"
    ],
    answer: 2,
    explanation: "Architectural decisions balance operational requirements, security, reliability, performance, cost, and environmental impact (the six pillars)."
  },
  // ---------- Well-Architected Framework ----------
  {
    question: "What does the AWS Well-Architected Framework provide?",
    choices: [
      "A billing calculator for estimating the monthly cost of planned resources",
      "A monitoring service that collects metrics and raises alarms on thresholds",
      "A load balancer that distributes traffic to virtual network appliances",
      "Principles and best practices for designing, operating, and evaluating workloads"
    ],
    answer: 3,
    explanation: "The Well-Architected Framework gives principles and best practices for designing, operating, and evaluating AWS workloads."
  },
  {
    question: "In the Well-Architected Framework, what is a workload?",
    choices: [
      "Resources and application components that together deliver a business capability",
      "A single EC2 instance that is currently running at high CPU utilization",
      "The total number of requests sent to a load balancer in one day",
      "The list of Trusted Advisor checks that apply to an AWS account"
    ],
    answer: 0,
    explanation: "A workload is a collection of resources and components that together deliver a business capability."
  },
  {
    question: "The online enrollment system example (student registration, record management, payment processing) illustrates what concept?",
    choices: ["A game day", "A workload", "A service quota", "A check status"],
    answer: 1,
    explanation: "These components together deliver a business capability, so they form a workload that can be evaluated."
  },
  {
    question: "How does the AWS Well-Architected Framework differ from the AWS Cloud Adoption Framework (AWS CAF)?",
    choices: [
      "WAF focuses on pricing workloads, while CAF focuses only on security",
      "They are the same framework published under two different names",
      "CAF guides cloud adoption; WAF focuses on individual workload quality",
      "CAF evaluates individual workloads; WAF prepares organizations to adopt"
    ],
    answer: 2,
    explanation: "AWS CAF prepares and guides organizations through cloud adoption; the Well-Architected Framework focuses on individual workload quality."
  },
  {
    question: "How many general design principles does the AWS Well-Architected Framework identify?",
    choices: ["Three (3)", "Four (4)", "Five (5)", "Six (6)"],
    answer: 3,
    explanation: "There are six general design principles."
  },
  // ---------- General design principles ----------
  {
    question: "Which general design principle says to use actual workload measurements and resource utilization data to determine capacity?",
    choices: ["Stop guessing capacity needs", "Test systems at production scale", "Drive architectures using data", "Consider evolutionary architectures"],
    answer: 0,
    explanation: "Stop guessing capacity needs: base capacity on actual measurements and utilization data."
  },
  {
    question: "Which general design principle means evaluating system behavior in an environment that represents actual production conditions?",
    choices: ["Improve through game days", "Test systems at production scale", "Stop guessing capacity needs", "Automate with architectural experimentation in mind"],
    answer: 1,
    explanation: "Test systems at production scale to identify architectural limitations under real conditions."
  },
  {
    question: "Which general design principle uses repeatable, automated configurations to evaluate alternative designs and reduce inconsistencies between environments?",
    choices: ["Drive architectures using data", "Consider evolutionary architectures", "Automate with architectural experimentation in mind", "Test systems at production scale"],
    answer: 2,
    explanation: "Automate with architectural experimentation in mind: repeatable automated configurations to test alternatives consistently."
  },
  {
    question: "Which general design principle means designing workloads that can be modified incrementally without rebuilding the entire architecture?",
    choices: ["Stop guessing capacity needs", "Improve through game days", "Drive architectures using data", "Consider evolutionary architectures"],
    answer: 3,
    explanation: "Consider evolutionary architectures: allow incremental changes without a full rebuild."
  },
  {
    question: "Which general design principle uses performance measurements, operational records, and other relevant information to evaluate architectural decisions?",
    choices: ["Drive architectures using data", "Stop guessing capacity needs", "Test systems at production scale", "Improve through game days"],
    answer: 0,
    explanation: "Drive architectures using data: decisions are evaluated with measurements and operational records."
  },
  {
    question: "Which general design principle involves controlled simulations of operational incidents and system failures?",
    choices: ["Consider evolutionary architectures", "Improve through game days", "Automate with architectural experimentation in mind", "Stop guessing capacity needs"],
    answer: 1,
    explanation: "Improve through game days: simulate incidents and failures to evaluate recovery procedures and find weaknesses."
  },
  {
    question: "An organization deliberately simulates the failure of an application server to see whether the remaining components keep the app running. What is this called?",
    choices: ["A well-architected review", "A service quota check", "A game day", "A scale-out event"],
    answer: 2,
    explanation: "The handout's game day example simulates an application server failure to test recovery procedures."
  },
  {
    question: "Which is NOT one of the six general design principles of the Well-Architected Framework?",
    choices: ["Stop guessing capacity needs", "Improve through game days", "Drive architectures using data", "Buy the largest instance available"],
    answer: 3,
    explanation: "The six principles: stop guessing capacity, test at production scale, automate for experimentation, evolutionary architectures, data-driven architectures, game days."
  },
  {
    question: "A team sizes its servers based on last month's measured CPU and memory usage rather than estimates. Which design principle are they applying?",
    choices: ["Stop guessing capacity needs", "Improve through game days", "Consider evolutionary architectures", "Test systems at production scale"],
    answer: 0,
    explanation: "Using actual measurements instead of estimates to set capacity is \"stop guessing capacity needs.\""
  },
  // ---------- Six pillars ----------
  {
    question: "How many pillars make up the AWS Well-Architected Framework?",
    choices: ["Five (5)", "Six (6)", "Seven (7)", "Four (4)"],
    answer: 1,
    explanation: "Six pillars: operational excellence, security, reliability, performance efficiency, cost optimization, and sustainability."
  },
  {
    question: "Which is NOT one of the six pillars of the AWS Well-Architected Framework?",
    choices: ["Sustainability", "Performance efficiency", "Service limits", "Operational excellence"],
    answer: 2,
    explanation: "Service limits is a Trusted Advisor check category, not a Well-Architected pillar."
  },
  {
    question: "What do the six pillars provide when evaluating a workload?",
    choices: [
      "A single pass/fail grade for the entire AWS account",
      "Automatic fixes for every architectural issue that is found",
      "A complete price list of the AWS services used by the workload",
      "Different perspectives for judging architectural quality and trade-offs"
    ],
    answer: 3,
    explanation: "Each pillar gives a different perspective; together they identify weaknesses and assess trade-offs."
  },
  {
    question: "Which pillar focuses on designing workloads that can be operated effectively, evaluated continuously, and improved through operational experience?",
    choices: ["Operational excellence", "Reliability", "Performance efficiency", "Security"],
    answer: 0,
    explanation: "Operational excellence emphasizes effective operation, continuous evaluation, safe changes, and responding to operational events."
  },
  {
    question: "Which practice belongs to the operational excellence pillar?",
    choices: [
      "Establishing a strong identity foundation based on least privilege",
      "Implementing frequent, small, and reversible changes",
      "Maximizing the utilization of provisioned resources",
      "Comparing alternative pricing options"
    ],
    answer: 1,
    explanation: "Frequent, small, reversible changes is an operational excellence practice."
  },
  {
    question: "A deployment is designed so that if a software update introduces an error, the previous working version can be restored without rebuilding the environment. Which pillar does this example illustrate?",
    choices: ["Security", "Cost optimization", "Operational excellence", "Sustainability"],
    answer: 2,
    explanation: "The rollback example is from the operational excellence pillar (safe, reversible changes)."
  },
  {
    question: "Which of these is listed as an operational excellence practice?",
    choices: [
      "Reducing downstream resource consumption",
      "Applying security controls across multiple layers",
      "Measuring costs of individual components",
      "Performing operational tasks through code and automation"
    ],
    answer: 3,
    explanation: "Operational excellence includes performing operations as code/automation, small reversible changes, refining procedures, anticipating failure, and learning from events."
  },
  {
    question: "Which pillar emphasizes integrating protection mechanisms throughout the workload lifecycle rather than treating them as a separate activity?",
    choices: ["Security", "Reliability", "Operational excellence", "Performance efficiency"],
    answer: 0,
    explanation: "The security pillar integrates protection throughout the workload lifecycle."
  },
  {
    question: "Which practice belongs to the security pillar?",
    choices: [
      "Testing recovery procedures before failures occur",
      "Establishing a strong identity foundation based on least privilege",
      "Conducting performance tests to identify bottlenecks",
      "Compressing files before transmission"
    ],
    answer: 1,
    explanation: "Least privilege identity is a security pillar practice."
  },
  {
    question: "An architecture blocks direct access to its database and allows connections only from authorized application components. Which pillar does this illustrate?",
    choices: ["Reliability", "Cost optimization", "Security", "Performance efficiency"],
    answer: 2,
    explanation: "Restricting database access to authorized components reduces exposure of sensitive data, a security pillar example."
  },
  {
    question: "Which is NOT one of the security pillar practices?",
    choices: [
      "Maintaining traceability of activities and configuration changes",
      "Reducing unnecessary direct human access to sensitive data",
      "Preparing workloads for potential security incidents",
      "Introducing a caching mechanism to reduce database requests"
    ],
    answer: 3,
    explanation: "Caching is the performance efficiency example. Security includes least privilege, traceability, layered controls, automation, data protection, less human access, and incident preparation."
  },
  {
    question: "Which pillar focuses on workloads performing their intended functions correctly and consistently, and withstanding and recovering from disruptions?",
    choices: ["Reliability", "Sustainability", "Operational excellence", "Cost optimization"],
    answer: 0,
    explanation: "The reliability pillar focuses on correct, consistent operation and the ability to withstand and recover from failures."
  },
  {
    question: "Which practice belongs to the reliability pillar?",
    choices: [
      "Evaluating expenditure in relation to workload output",
      "Implementing automatic recovery mechanisms",
      "Establishing sustainability objectives",
      "Reviewing decisions as new technologies become available"
    ],
    answer: 1,
    explanation: "Automatic recovery mechanisms are a reliability practice, along with testing recovery and distributing functions."
  },
  {
    question: "An application depends entirely on a single server, so the team spreads its functions across multiple servers. Which pillar's example is this?",
    choices: ["Security", "Performance efficiency", "Reliability", "Sustainability"],
    answer: 2,
    explanation: "Reducing dependency on a single component by distributing functions is the reliability pillar example."
  },
  {
    question: "\"Managing infrastructure changes through automated processes\" and \"monitoring workload requirements to determine appropriate capacity\" are practices of which pillar?",
    choices: ["Cost optimization", "Security", "Sustainability", "Reliability"],
    answer: 3,
    explanation: "Both are listed under the reliability pillar."
  },
  {
    question: "Which pillar evaluates whether components satisfy performance requirements while using computing resources efficiently, and reviews decisions as technologies change?",
    choices: ["Performance efficiency", "Cost optimization", "Operational excellence", "Reliability"],
    answer: 0,
    explanation: "Performance efficiency is about meeting performance needs efficiently and re-reviewing as technologies change."
  },
  {
    question: "An application keeps fetching the same information from its database and responds slowly, so the team adds caching. Which pillar does this example illustrate?",
    choices: ["Reliability", "Performance efficiency", "Security", "Sustainability"],
    answer: 1,
    explanation: "Adding a cache to reduce repeated database requests is the performance efficiency example."
  },
  {
    question: "Which practice belongs to the performance efficiency pillar?",
    choices: [
      "Reducing unnecessary direct human access to data",
      "Learning from previous operational events",
      "Conducting performance tests to identify bottlenecks",
      "Measuring the costs of individual workload components"
    ],
    answer: 2,
    explanation: "Performance tests to find bottlenecks are a performance efficiency practice."
  },
  {
    question: "Which pillar evaluates whether a workload's expenses are appropriate for the business value it delivers?",
    choices: ["Sustainability", "Performance efficiency", "Reliability", "Cost optimization"],
    answer: 3,
    explanation: "Cost optimization weighs expenses against business value and cuts unnecessary costs without compromising requirements."
  },
  {
    question: "An organization calculates the infrastructure cost of processing each customer transaction. Which pillar does this example illustrate?",
    choices: ["Cost optimization", "Operational excellence", "Security", "Reliability"],
    answer: 0,
    explanation: "Measuring cost per transaction to judge improvements is the cost optimization example."
  },
  {
    question: "Which practice belongs to the cost optimization pillar?",
    choices: [
      "Applying security controls across multiple layers",
      "Comparing alternative resource configurations and pricing options",
      "Testing recovery procedures",
      "Performing operations as code"
    ],
    answer: 1,
    explanation: "Comparing configurations and pricing options is a cost optimization practice."
  },
  {
    question: "Which pillar focuses on minimizing the environmental impact of cloud workloads?",
    choices: ["Cost optimization", "Performance efficiency", "Sustainability", "Operational excellence"],
    answer: 2,
    explanation: "The sustainability pillar minimizes environmental impact through efficient resource use."
  },
  {
    question: "An application compresses files before transmission to reduce the data transferred and the network and storage resources needed. Which pillar's example is this?",
    choices: ["Security", "Reliability", "Operational excellence", "Sustainability"],
    answer: 3,
    explanation: "Compressing files to reduce resource consumption is the sustainability pillar example."
  },
  {
    question: "Which practice belongs to the sustainability pillar?",
    choices: [
      "Maximizing the utilization of provisioned resources",
      "Implementing frequent, small, reversible changes",
      "Maintaining traceability",
      "Implementing automatic recovery"
    ],
    answer: 0,
    explanation: "Sustainability includes maximizing utilization, setting sustainability objectives, efficient technologies, and reducing downstream consumption."
  },
  {
    question: "\"Reducing the downstream resource consumption associated with application usage\" is a practice of which pillar?",
    choices: ["Cost optimization", "Sustainability", "Performance efficiency", "Reliability"],
    answer: 1,
    explanation: "Reducing downstream resource consumption is listed under sustainability."
  },
  {
    question: "\"Anticipating potential operational failures\" and \"refining operational procedures based on actual results\" belong to which pillar?",
    choices: ["Reliability", "Security", "Operational excellence", "Performance efficiency"],
    answer: 2,
    explanation: "Both are operational excellence practices."
  },
  {
    question: "\"Protecting information throughout its storage and transmission\" is a practice of which pillar?",
    choices: ["Sustainability", "Cost optimization", "Reliability", "Security"],
    answer: 3,
    explanation: "Protecting data in storage and transmission is a security pillar practice."
  },
  {
    question: "\"Identifying architectural components that contribute unnecessary expenses\" is a practice of which pillar?",
    choices: ["Cost optimization", "Operational excellence", "Performance efficiency", "Sustainability"],
    answer: 0,
    explanation: "Finding components that add unnecessary expense is part of cost optimization."
  },
  {
    question: "\"Considering trade-offs between performance, resource consumption, and other requirements\" is a practice of which pillar?",
    choices: ["Reliability", "Performance efficiency", "Security", "Sustainability"],
    answer: 1,
    explanation: "Weighing performance against resource consumption and other requirements is under performance efficiency."
  },
  // ---------- WA Tool ----------
  {
    question: "What is the AWS Well-Architected Tool (AWS WA Tool)?",
    choices: [
      "A load balancer that inspects traffic using virtual firewall appliances",
      "A service that monitors CPU utilization and sends SNS notifications",
      "A service for reviewing workloads against Well-Architected best practices",
      "A tool that automatically fixes every architectural risk it detects"
    ],
    answer: 2,
    explanation: "The AWS WA Tool evaluates workloads against Well-Architected best practices to identify risks and build improvement plans."
  },
  {
    question: "What is the FIRST step of the AWS Well-Architected Tool workload review process?",
    choices: ["Develop an improvement plan", "Identify architectural risks", "Track architectural improvements", "Define the workload"],
    answer: 3,
    explanation: "Steps: 1 define the workload, 2 conduct the review, 3 identify risks, 4 develop an improvement plan, 5 track improvements."
  },
  {
    question: "In the AWS WA Tool review process, what step involves answering questions about the workload based on the applicable pillars?",
    choices: ["Conduct the architectural review", "Define the workload", "Develop an improvement plan", "Track architectural improvements"],
    answer: 0,
    explanation: "Step 2, conduct the architectural review, means answering pillar-based questions about the workload."
  },
  {
    question: "Which WA Tool step reviews recommended actions that address identified architectural risks?",
    choices: ["Identify architectural risks", "Develop an improvement plan", "Define the workload", "Conduct the architectural review"],
    answer: 1,
    explanation: "Step 4, develop an improvement plan, reviews recommended actions for the identified risks."
  },
  {
    question: "Which WA Tool step records workload milestones and conducts subsequent reviews to evaluate progress?",
    choices: ["Define the workload", "Identify architectural risks", "Track architectural improvements", "Conduct the architectural review"],
    answer: 2,
    explanation: "Step 5, track architectural improvements, records milestones and runs later reviews."
  },
  {
    question: "What is the correct order of the AWS WA Tool workload review process?",
    choices: [
      "Identify risks → define workload → review → track → plan",
      "Review → define workload → plan → identify risks → track",
      "Define workload → plan → review → track → identify risks",
      "Define workload → review → identify risks → plan → track"
    ],
    answer: 3,
    explanation: "Define → review → identify risks → improvement plan → track improvements."
  },
  {
    question: "How much does the AWS Well-Architected Tool itself cost?",
    choices: [
      "No additional charge, though the resources for improvements may cost money",
      "A fixed monthly fee for each workload that is defined in the tool",
      "Included only for customers who have a paid Enterprise Support plan",
      "Charged per review question answered, billed at the end of the month"
    ],
    answer: 0,
    explanation: "The WA Tool is available in the Management Console at no additional charge; the resources used for improvements may cost money."
  },
  {
    question: "A WA Tool review of an online enrollment system could identify which of these findings, per the handout?",
    choices: [
      "The color scheme and layout chosen for the student login page",
      "Untested recovery procedures, excessive DB permissions, or inefficient configurations",
      "The full names and student numbers of every enrolled student",
      "The total number of lines of application code in the repository"
    ],
    answer: 1,
    explanation: "The example findings are untested recovery procedures, excessive DB access permissions, and inefficient configurations."
  },
  // ---------- Reliability & HA ----------
  {
    question: "Why are reliability and high availability important architectural considerations?",
    choices: [
      "They matter only for internal reporting systems that tolerate downtime",
      "They guarantee that the workload will run at zero additional cost",
      "Failures can interrupt operations, hurt user experience, and cause financial losses",
      "They eliminate the need for monitoring and recovery procedures entirely"
    ],
    answer: 2,
    explanation: "Failures can interrupt operations, hurt user experience, and cause financial loss, so requirements should match workload importance."
  },
  {
    question: "What is reliability, as defined in the handout?",
    choices: [
      "The proportion of time a system is operational and able to perform its functions",
      "The maximum acceptable amount of data loss, expressed as a period of time",
      "The ability of a system to add or remove instances automatically with demand",
      "Performing intended functions correctly and consistently over a specified period"
    ],
    answer: 3,
    explanation: "Reliability is performing intended functions correctly and consistently over a specified period under specified conditions."
  },
  {
    question: "What does MTBF stand for?",
    choices: ["Mean Time Between Failures", "Maximum Time Before Failover", "Minimum Time Between Faults", "Mean Transfer Bandwidth Factor"],
    answer: 0,
    explanation: "MTBF is Mean Time Between Failures, the average operating time between failures of a repairable system."
  },
  {
    question: "What is the formula for MTBF?",
    choices: [
      "Uptime ÷ (Uptime + Downtime) × 100",
      "Total operating time ÷ Number of failures",
      "Number of failures ÷ Total operating time",
      "Downtime ÷ Uptime"
    ],
    answer: 1,
    explanation: "MTBF = Total Operating Time ÷ Number of Failures."
  },
  {
    question: "An application operates for 1,200 hours and has three failures. What is its MTBF?",
    choices: ["3,600 hours", "300 hours", "400 hours", "1,197 hours"],
    answer: 2,
    explanation: "1,200 ÷ 3 = 400 hours between failures, the handout's example."
  },
  {
    question: "A system runs for a total of 2,000 hours and fails four times. Using the handout's formula, what is its MTBF?",
    choices: ["8,000 hours", "250 hours", "1,996 hours", "500 hours"],
    answer: 3,
    explanation: "MTBF = 2,000 ÷ 4 = 500 hours."
  },
  {
    question: "What does a higher MTBF generally indicate?",
    choices: ["Failures occur less frequently", "Recovery takes longer", "More data is lost per failure", "The system has lower availability"],
    answer: 0,
    explanation: "A higher MTBF generally means failures happen less often."
  },
  {
    question: "What is availability, as defined in the handout?",
    choices: [
      "The average operating time between failures of a repairable system",
      "The proportion of time a system is operational and able to do its job",
      "The ability to continue operating despite the failure of components",
      "The maximum acceptable period of service interruption after a disruption"
    ],
    answer: 1,
    explanation: "Availability is the proportion of time a system is operational, usually expressed as a percentage."
  },
  {
    question: "What is the formula for availability given in the handout?",
    choices: [
      "Total operating time ÷ Number of failures",
      "Downtime ÷ (Uptime + Downtime) × 100",
      "Uptime ÷ (Uptime + Downtime) × 100",
      "Uptime × Downtime ÷ 100"
    ],
    answer: 2,
    explanation: "Availability = Uptime ÷ (Uptime + Downtime) × 100."
  },
  {
    question: "An application is monitored for 720 hours and has six hours of downtime. What is its availability?",
    choices: ["99.99%", "99.00%", "98.17%", "99.17%"],
    answer: 3,
    explanation: "714 ÷ 720 × 100 ≈ 99.17%, the handout's example."
  },
  {
    question: "A service is observed for 1,000 hours and is down for 10 of them. Using the handout's formula, what is its availability?",
    choices: ["99%", "99.9%", "90%", "99.17%"],
    answer: 0,
    explanation: "990 ÷ 1,000 × 100 = 99%."
  },
  {
    question: "In the availability formula, what is uptime?",
    choices: [
      "The time needed to restore a failed server after a disruption",
      "The period when a system is operational and performs its expected functions",
      "The amount of data that can be lost after a disruptive event",
      "The average operating time between two consecutive failures"
    ],
    answer: 1,
    explanation: "Uptime is when the system is operational; downtime is when it is unavailable or cannot perform its functions."
  },
  {
    question: "Which statement about reliability and availability is correct, according to the handout?",
    choices: [
      "A system that rarely fails always has the highest availability",
      "Reliability and availability are exactly the same measurement",
      "A system with occasional failures can still have high availability if it recovers quickly",
      "Availability is measured only with MTBF"
    ],
    answer: 2,
    explanation: "Quick recovery can keep availability high despite occasional failures; a system that rarely fails can still have low availability if recovery is slow."
  },
  {
    question: "System A fails rarely but takes days to recover. System B fails occasionally but recovers in seconds. Based on the handout, which statement is most accurate?",
    choices: [
      "System A must have higher availability because it fails less",
      "Both systems have identical availability",
      "Neither system can be measured for availability",
      "System B may have higher availability despite failing more often"
    ],
    answer: 3,
    explanation: "Availability depends on downtime; fast recovery can keep B's availability high while A's long recoveries lower its availability."
  },
  {
    question: "What is high availability (HA)?",
    choices: [
      "A design that minimizes service interruptions and keeps high operational readiness",
      "A design that guarantees a system will never experience any component failure",
      "A pricing model that discounts capacity reserved in advance for a full year",
      "A Trusted Advisor category that compares resource usage against service quotas"
    ],
    answer: 0,
    explanation: "HA minimizes service interruptions, reduces the impact of component failures, and restores operations within an acceptable period."
  },
  {
    question: "How is high availability commonly expressed?",
    choices: [
      "As the number of servers in an Auto Scaling group",
      "Using the number of consecutive nines in an availability percentage",
      "As the MTBF in hours",
      "As the RPO in minutes"
    ],
    answer: 1,
    explanation: "HA is commonly expressed by the number of consecutive nines, e.g., 99.99% is four nines."
  },
  {
    question: "An availability target of 99.99% is referred to as how many nines?",
    choices: ["Two nines", "Three nines", "Four nines", "Five nines"],
    answer: 2,
    explanation: "99.99% has four consecutive nines."
  },
  {
    question: "What is the approximate maximum annual downtime for 99.9% (three nines) availability?",
    choices: ["52 minutes, 34 seconds", "3 days, 15 hours, 36 minutes", "5 minutes, 15 seconds", "8 hours, 46 minutes"],
    answer: 3,
    explanation: "Three nines (99.9%) allows about 8 hours, 46 minutes of downtime per 365-day year."
  },
  {
    question: "What is the approximate maximum annual downtime for 99.999% (five nines) availability?",
    choices: ["5 minutes, 15 seconds", "52 minutes, 34 seconds", "4 hours, 23 minutes", "8 hours, 46 minutes"],
    answer: 0,
    explanation: "Five nines allows about 5 minutes, 15 seconds of downtime per year."
  },
  {
    question: "What is the approximate maximum annual downtime for 99% (two nines) availability?",
    choices: ["8 hours, 46 minutes", "3 days, 15 hours, 36 minutes", "52 minutes, 34 seconds", "4 hours, 23 minutes"],
    answer: 1,
    explanation: "Two nines (99%) allows about 3 days, 15 hours, 36 minutes of downtime per year."
  },
  {
    question: "What is the approximate maximum annual downtime for 99.99% (four nines) availability?",
    choices: ["5 minutes, 15 seconds", "4 hours, 23 minutes", "52 minutes, 34 seconds", "8 hours, 46 minutes"],
    answer: 2,
    explanation: "Four nines allows about 52 minutes, 34 seconds of downtime per year."
  },
  {
    question: "Which availability target in the handout's table allows about 4 hours, 23 minutes of annual downtime and has no \"nines\" name?",
    choices: ["99%", "99.9%", "99.99%", "99.95%"],
    answer: 3,
    explanation: "99.95% allows roughly 4 hours, 23 minutes per year and is shown with a dash for number of nines."
  },
  {
    question: "On what basis are the maximum downtime values in the availability table calculated?",
    choices: ["A 365-day year", "A 30-day month", "A 24-hour day", "A 52-week fiscal quarter"],
    answer: 0,
    explanation: "The table's values are approximate and based on a 365-day year."
  },
  {
    question: "What does the handout say organizations should do when setting availability targets?",
    choices: [
      "Always choose five nines because every application needs maximum availability",
      "Base targets on workload requirements, not on assuming every app needs the maximum",
      "Always choose the lowest target because higher availability costs more money",
      "Copy the availability targets published by the largest competitor in the market"
    ],
    answer: 1,
    explanation: "As the target rises, allowed downtime drops sharply, so targets should be based on workload requirements."
  },
  // ---------- Factors influencing availability ----------
  {
    question: "Which three factors influence the overall availability of an application, according to the handout?",
    choices: [
      "Security, cost, and sustainability",
      "Listeners, target groups, and health checks",
      "Fault tolerance, scalability, and recoverability",
      "MTBF, RTO, and service limits"
    ],
    answer: 2,
    explanation: "The three factors are fault tolerance, scalability, and recoverability."
  },
  {
    question: "What is fault tolerance?",
    choices: [
      "The maximum acceptable amount of data loss, measured as a period of time",
      "The ability to accommodate increasing demand while keeping acceptable performance",
      "The ability to restore intended functions and data after a disruption occurs",
      "The ability to keep performing intended functions despite component failures"
    ],
    answer: 3,
    explanation: "Fault tolerance lets a system keep working despite component failures."
  },
  {
    question: "What important feature of fault-tolerant architectures provides additional components that can perform the functions of failed ones?",
    choices: ["Redundancy", "Columnar storage", "Overprovisioning", "Traceability"],
    answer: 0,
    explanation: "Redundancy provides extra components that can take over for failed components."
  },
  {
    question: "An application runs on two independent application servers; if one fails, the other keeps processing requests. What condition does the handout attach to this?",
    choices: [
      "The servers must be in the same Availability Zone",
      "The remaining server must have sufficient capacity",
      "The failed server must be restarted within one minute",
      "Both servers must use different operating systems"
    ],
    answer: 1,
    explanation: "Redundancy works only if the remaining server has sufficient capacity to handle requests."
  },
  {
    question: "How does scalability contribute to availability?",
    choices: [
      "It guarantees that the system will never experience any failure",
      "It reduces the amount of data lost after a disruptive event",
      "It keeps excessive workloads from overwhelming components",
      "It encrypts all data in transit between users and servers"
    ],
    answer: 2,
    explanation: "Scalability lets an application handle increased demand while keeping acceptable performance, preventing overload-related interruptions."
  },
  {
    question: "Which statement about scalability and availability is correct, according to the handout?",
    choices: [
      "Scalability alone guarantees availability because demand can always be met",
      "Scalability has no effect on availability since it only concerns performance",
      "Scalability only matters for databases and does not apply to application servers",
      "Scalability alone does not guarantee availability because other failures can occur"
    ],
    answer: 3,
    explanation: "Scalability helps, but other failures may still affect operations, so it does not guarantee availability by itself."
  },
  {
    question: "An online enrollment system stays operational during peak registration because it can handle many simultaneous requests without exceeding capacity. Which availability factor does this example show?",
    choices: ["Scalability", "Fault tolerance", "Recoverability", "Traceability"],
    answer: 0,
    explanation: "Handling peak demand without exceeding capacity is the scalability example."
  },
  {
    question: "What is recoverability?",
    choices: [
      "The ability to keep operating during a failure through redundant components",
      "The ability to restore functions after a disruption through processes and procedures",
      "The ability to add instances automatically as the workload demand increases",
      "The ability to replicate data across multiple AWS Regions for global users"
    ],
    answer: 1,
    explanation: "Recoverability is restoring functions and data after a disruption using established processes, policies, and procedures."
  },
  {
    question: "What is the Recovery Time Objective (RTO)?",
    choices: [
      "The average time between failures",
      "The maximum acceptable amount of data loss expressed as time",
      "The maximum acceptable period of service interruption following a disruptive event",
      "The time needed to launch a new EC2 instance"
    ],
    answer: 2,
    explanation: "RTO is the maximum acceptable service interruption after a disruption."
  },
  {
    question: "What is the Recovery Point Objective (RPO)?",
    choices: [
      "The maximum acceptable period of service interruption",
      "The number of failures per year",
      "The availability percentage target",
      "The maximum acceptable amount of data loss expressed as a period of time"
    ],
    answer: 3,
    explanation: "RPO is the maximum acceptable data loss measured as a time period."
  },
  {
    question: "A transaction system has an RTO of two hours and an RPO of 15 minutes. What does this mean?",
    choices: [
      "Restore operations within two hours and lose no more than 15 minutes of transactions",
      "Restore operations within 15 minutes and lose no more than two hours of data",
      "Back up every two hours and fail over every 15 minutes",
      "The system may fail twice every 15 minutes"
    ],
    answer: 0,
    explanation: "RTO 2 hours = restore within two hours; RPO 15 minutes = data loss limited to 15 minutes of transactions."
  },
  {
    question: "In the RTO/RPO timeline diagram, the \"data loss window\" between the last recoverable data and the disruption corresponds to which objective?",
    choices: ["RTO", "RPO", "MTBF", "Availability"],
    answer: 1,
    explanation: "The data loss window is measured by the RPO; the service interruption until restoration is the RTO."
  },
  {
    question: "In the RTO/RPO timeline diagram, the period from the disruption until the service is restored corresponds to which objective?",
    choices: ["RPO", "MTBF", "RTO", "Downtime ratio"],
    answer: 2,
    explanation: "The service interruption from disruption to restoration is governed by the RTO."
  },
  // ---------- Designing for HA ----------
  {
    question: "Which HA design practice means identifying components whose failure could interrupt the entire workload and establishing alternatives?",
    choices: ["Implementing health checks", "Automating failover", "Testing recovery mechanisms", "Eliminating single points of failure"],
    answer: 3,
    explanation: "Eliminating single points of failure removes components whose failure could take down the whole workload."
  },
  {
    question: "Which HA design practice separates critical components across independent failure boundaries to reduce the impact of localized failures?",
    choices: ["Distributing workload components", "Implementing health checks", "Automating failover", "Eliminating single points of failure"],
    answer: 0,
    explanation: "Distributing workload components across independent failure boundaries limits localized failures."
  },
  {
    question: "Which HA design practice monitors the operational condition of components to determine whether they can continue processing requests?",
    choices: ["Automating failover", "Implementing health checks", "Testing recovery mechanisms", "Distributing workload components"],
    answer: 1,
    explanation: "Health checks monitor component condition to detect failures."
  },
  {
    question: "Which HA design practice redirects operations to available components when failures are detected?",
    choices: ["Implementing health checks", "Testing recovery mechanisms", "Automating failover", "Eliminating single points of failure"],
    answer: 2,
    explanation: "Automating failover redirects operations to available components when failures are found."
  },
  {
    question: "Which HA design practice verifies that recovery procedures can restore operations within established recovery objectives?",
    choices: ["Distributing workload components", "Automating failover", "Implementing health checks", "Testing recovery mechanisms"],
    answer: 3,
    explanation: "Testing recovery mechanisms checks that recovery meets the established objectives (RTO/RPO)."
  },
  {
    question: "Rather than relying on the reliability of individual resources, what must organizations evaluate when designing for high availability?",
    choices: [
      "Dependencies and interactions among workload components",
      "Only the brand of the hardware used by the provider",
      "Only the number of developers who maintain the app",
      "Only the hourly cost of each individual instance"
    ],
    answer: 0,
    explanation: "HA design evaluates dependencies and interactions among workload components, not just individual resource reliability."
  },
  {
    question: "In Figure 1 (single-server vs redundant architecture), what happens in the redundant design when one application server fails?",
    choices: [
      "The whole application becomes unavailable until the failed server is repaired",
      "The load balancer sends requests to the remaining server, if it has enough capacity",
      "Users are shown an error page and asked to retry their requests later",
      "The database server automatically takes over the role of the web server"
    ],
    answer: 1,
    explanation: "With redundant servers behind a load balancer, requests go to the remaining server if capacity allows; the single-server design goes down."
  },
  {
    question: "In the redundant architecture figure, which component sits between users and Server A / Server B?",
    choices: ["A read replica", "An Auto Scaling policy", "A load balancer", "A Trusted Advisor check"],
    answer: 2,
    explanation: "Users → load balancer → Server A and Server B."
  },
  // ---------- Trade-offs ----------
  {
    question: "Why does increasing availability often increase cost and complexity?",
    choices: [
      "Because AWS charges a separate fixed fee for every additional nine",
      "Because it removes the need for monitoring, which is then billed differently",
      "Because it reduces the number of resources, which raises the unit price",
      "Because it needs additional resources, redundancy, monitoring, and recovery"
    ],
    answer: 3,
    explanation: "Higher availability usually needs more resources, redundancy, monitoring, and recovery capabilities."
  },
  {
    question: "According to the handout, which system may tolerate several hours of downtime without significantly affecting business operations?",
    choices: ["An internal reporting system", "An electronic payment processing system", "An online multiplayer game", "An e-commerce checkout"],
    answer: 0,
    explanation: "An internal reporting system can tolerate hours of downtime; a payment system needs a higher target."
  },
  {
    question: "Why might an electronic payment processing system require a much higher availability target?",
    choices: [
      "Because it stores less data than an internal reporting system",
      "Because interruptions stop customers from completing transactions",
      "Because it runs only during regular business hours each day",
      "Because it uses columnar storage for its transaction records"
    ],
    answer: 1,
    explanation: "Interruptions stop customers from completing transactions, so payment systems need higher availability."
  },
  {
    question: "Which is NOT one of the considerations listed for establishing availability requirements?",
    choices: [
      "The importance of the workload to business operations",
      "The acceptable amount of data loss",
      "The number of employees in the IT department",
      "The cost of implementing and maintaining additional components"
    ],
    answer: 2,
    explanation: "Considerations: workload importance, acceptable interruption, acceptable data loss, consequences of downtime, and cost of extra components."
  },
  {
    question: "What does an appropriate architecture do with availability requirements, according to the handout?",
    choices: [
      "It maximizes availability regardless of how much it costs to achieve",
      "It ignores availability entirely in favor of keeping costs as low as possible",
      "It leaves all availability decisions to AWS, which sets targets automatically",
      "It balances availability requirements with the resources and expenses needed"
    ],
    answer: 3,
    explanation: "An appropriate architecture balances availability needs against the resources and expenses required."
  },
  // ---------- Trusted Advisor ----------
  {
    question: "What is AWS Trusted Advisor?",
    choices: [
      "A service that checks AWS resources against best practices and recommends fixes",
      "A framework of six pillars and six principles for designing workloads",
      "A service that automatically adds EC2 instances when demand increases",
      "A load balancer that routes HTTP requests by URL path and hostname"
    ],
    answer: 0,
    explanation: "Trusted Advisor evaluates resources against best practices and recommends improvements to utilization, security, performance, and reliability."
  },
  {
    question: "How does Trusted Advisor's role differ from the Well-Architected Framework's?",
    choices: [
      "Trusted Advisor gives design principles; WAF checks your actual running resources",
      "Trusted Advisor checks your actual resources and configurations; WAF guides design decisions",
      "Both of them only calculate the expected monthly pricing of AWS resources",
      "Trusted Advisor replaces the need for WAF, so only one of them should be used"
    ],
    answer: 1,
    explanation: "WAF guides architectural decisions; Trusted Advisor looks at your actual resources and configurations to suggest improvements."
  },
  {
    question: "Which is an example of something Trusted Advisor may identify, according to the handout?",
    choices: [
      "A poorly written marketing email sent to the company's customers",
      "A developer's coding style and naming conventions in the source code",
      "An underutilized resource, an unrestricted security group, or a nearly reached quota",
      "The number of nines promised in a competitor's service level agreement"
    ],
    answer: 2,
    explanation: "Examples: underutilized resources, unrestricted security groups, and workloads nearing service quotas."
  },
  {
    question: "How many check categories does AWS Trusted Advisor organize its checks into?",
    choices: ["Four (4)", "Five (5)", "Seven (7)", "Six (6)"],
    answer: 3,
    explanation: "Six: cost optimization, performance, security, fault tolerance, service limits, and operational excellence."
  },
  {
    question: "Which Trusted Advisor category identifies resources that may contribute to unnecessary expenses, such as EC2 instances with consistently low utilization?",
    choices: ["Cost optimization", "Performance", "Service limits", "Fault tolerance"],
    answer: 0,
    explanation: "Cost optimization flags unnecessary expenses, e.g., low-utilization EC2 instances to stop or resize."
  },
  {
    question: "Trusted Advisor identifies instances with consistently HIGH resource utilization that need capacity adjustments. Which category is this?",
    choices: ["Cost optimization", "Performance", "Operational excellence", "Security"],
    answer: 1,
    explanation: "The performance category flags configurations and utilization patterns that may affect responsiveness, like high utilization."
  },
  {
    question: "Trusted Advisor detects a security group that permits unrestricted access to specific network ports. Which category is this?",
    choices: ["Fault tolerance", "Service limits", "Security", "Performance"],
    answer: 2,
    explanation: "The security category identifies configurations that may expose the environment to unauthorized access."
  },
  {
    question: "Trusted Advisor identifies database configurations lacking appropriate redundancy or backups. Which category is this?",
    choices: ["Cost optimization", "Performance", "Operational excellence", "Fault tolerance"],
    answer: 3,
    explanation: "Fault tolerance evaluates the ability to withstand disruptions and recover, e.g., missing redundancy or backups."
  },
  {
    question: "Which Trusted Advisor category evaluates resource usage against AWS service quotas?",
    choices: ["Service limits", "Fault tolerance", "Cost optimization", "Operational excellence"],
    answer: 0,
    explanation: "Service limits compares resource usage against AWS service quotas."
  },
  {
    question: "What is a service quota?",
    choices: [
      "The fee that AWS charges for each service used during a billing period",
      "The maximum number or amount of resources or operations permitted for a service",
      "The minimum number of instances that an Auto Scaling group must maintain",
      "The availability percentage that AWS promises for a particular service"
    ],
    answer: 1,
    explanation: "A service quota defines the maximum number or amount of resources or operations allowed."
  },
  {
    question: "Trusted Advisor shows an organization is approaching its quota for an AWS resource. What does the handout suggest?",
    choices: [
      "Delete all resources of that type immediately to stay under the quota",
      "Move the workload automatically to another Region with a higher quota",
      "Review resource requirements and request a quota increase where supported",
      "Ignore the finding because service quotas never apply to paid accounts"
    ],
    answer: 2,
    explanation: "The organization can review its requirements and request a quota increase where supported."
  },
  {
    question: "Trusted Advisor highlights unresolved high-risk issues found in an AWS Well-Architected workload review. Which category is this?",
    choices: ["Security", "Fault tolerance", "Service limits", "Operational excellence"],
    answer: 3,
    explanation: "The operational excellence category can surface unresolved high-risk issues from a Well-Architected review."
  },
  {
    question: "Which is NOT a Trusted Advisor check category?",
    choices: ["Sustainability", "Service limits", "Fault tolerance", "Performance"],
    answer: 0,
    explanation: "Sustainability is a Well-Architected pillar. Trusted Advisor's six: cost optimization, performance, security, fault tolerance, service limits, operational excellence."
  },
  {
    question: "Which two items appear in Trusted Advisor's categories but NOT among the six Well-Architected pillar names?",
    choices: [
      "Security and cost optimization",
      "Fault tolerance and service limits",
      "Reliability and sustainability",
      "Operational excellence and performance efficiency"
    ],
    answer: 1,
    explanation: "Trusted Advisor has fault tolerance and service limits; the pillars instead include reliability and sustainability."
  },
  // ---------- Check statuses ----------
  {
    question: "Which Trusted Advisor status color means no problems were detected by the check?",
    choices: ["Red", "Yellow", "Green", "Gray"],
    answer: 2,
    explanation: "Green: no problems detected. Yellow: investigation recommended. Red: action recommended."
  },
  {
    question: "Which Trusted Advisor status color means investigation is recommended?",
    choices: ["Green", "Red", "Excluded", "Yellow"],
    answer: 3,
    explanation: "Yellow means a potential issue needs further examination (investigation recommended)."
  },
  {
    question: "Which Trusted Advisor status color means the check identified an issue for which corrective action is recommended?",
    choices: ["Red", "Yellow", "Green", "Blue"],
    answer: 0,
    explanation: "Red means action recommended."
  },
  {
    question: "What does the \"Excluded items\" status mean in Trusted Advisor?",
    choices: [
      "The check failed to run because of missing IAM permissions",
      "Selected resources are intentionally excluded from the check results",
      "The affected resources were deleted since the last refresh",
      "The check is available only with a paid AWS Support plan"
    ],
    answer: 1,
    explanation: "Excluded items are resources intentionally excluded from the check results."
  },
  {
    question: "What does a green Trusted Advisor indicator mean, according to the handout?",
    choices: [
      "The entire AWS environment is free from problems",
      "All recommendations have been applied automatically",
      "Only that particular check did not identify an issue",
      "The workload has five nines of availability"
    ],
    answer: 2,
    explanation: "Green does not guarantee the whole environment is problem-free; only that check found no issue."
  },
  {
    question: "Does a yellow or red Trusted Advisor indicator mean the recommendation must be implemented immediately?",
    choices: [
      "Yes; red findings must always be fixed within one hour of detection",
      "Yes; AWS applies the recommendation automatically after a waiting period",
      "Yes; otherwise the AWS account may be suspended for non-compliance",
      "No; findings are evaluated against workload requirements and organizational policies"
    ],
    answer: 3,
    explanation: "Yellow/red findings should be evaluated against workload requirements and policies before acting."
  },
  // ---------- Interpreting ----------
  {
    question: "Which part of a Trusted Advisor check explains the purpose of the check and the conditions it evaluates?",
    choices: ["Check description", "Alert criteria", "Affected resources", "Additional resources"],
    answer: 0,
    explanation: "The check description explains its purpose and the conditions it evaluates."
  },
  {
    question: "Which part of a Trusted Advisor check specifies the conditions that determine the check status?",
    choices: ["Recommended action", "Alert criteria", "Check description", "Affected resources"],
    answer: 1,
    explanation: "Alert criteria define the conditions that set the check status."
  },
  {
    question: "Which part of a Trusted Advisor check provides links to related AWS documentation?",
    choices: ["Affected resources", "Alert criteria", "Additional resources", "Recommended action"],
    answer: 2,
    explanation: "Additional resources links to related AWS documentation."
  },
  {
    question: "Which part of a Trusted Advisor check describes possible steps for addressing the identified issue?",
    choices: ["Check description", "Affected resources", "Alert criteria", "Recommended action"],
    answer: 3,
    explanation: "The recommended action describes possible steps to address the issue."
  },
  {
    question: "In the sample recommendation \"Low Utilization Amazon EC2 Instances,\" what are the category and status?",
    choices: [
      "Cost optimization; investigation recommended",
      "Performance; action recommended",
      "Fault tolerance; no problems detected",
      "Security; excluded items"
    ],
    answer: 0,
    explanation: "The sample is in the Cost Optimization category with status Investigation recommended."
  },
  {
    question: "In the sample, Trusted Advisor flags Application Server 03 as low utilization. Why should the organization NOT terminate it immediately?",
    choices: [
      "Because Trusted Advisor findings are almost always incorrect",
      "Because it may be a standby resource needed for high availability",
      "Because terminated instances continue to be billed by AWS",
      "Because only red findings are allowed to be acted upon"
    ],
    answer: 1,
    explanation: "A low-utilization server may be a standby needed for HA, so recommendations must be evaluated in the context of the workload."
  },
  // ---------- Using TA ----------
  {
    question: "What is the FIRST step in the general procedure for using AWS Trusted Advisor?",
    choices: [
      "Implement the necessary improvements",
      "Select a specific check to review",
      "Open Trusted Advisor via the Management Console",
      "Review the updated check results"
    ],
    answer: 2,
    explanation: "Steps: access TA → review check summary → select a check → evaluate the recommendation → implement improvements → review updated results."
  },
  {
    question: "What is the LAST step in the general procedure for using AWS Trusted Advisor?",
    choices: ["Review the check summary", "Evaluate the recommended action", "Select a specific check", "Review updated (refreshed) results"],
    answer: 3,
    explanation: "The last step is reviewing refreshed check results to confirm the issue has been addressed."
  },
  {
    question: "How many steps are in the general procedure for using AWS Trusted Advisor?",
    choices: ["Six (6)", "Five (5)", "Four (4)", "Seven (7)"],
    answer: 0,
    explanation: "Six steps: access, review summary, select a check, evaluate the action, implement improvements, review updated results."
  },
  {
    question: "Does Trusted Advisor automatically correct every identified issue?",
    choices: [
      "Yes; every identified issue is fixed automatically once it is detected",
      "No; it gives recommendations, and the organization evaluates and implements them",
      "Yes, but only red findings are fixed automatically; yellow ones are not",
      "Yes, but only for accounts that are on the Basic Support plan"
    ],
    answer: 1,
    explanation: "Trusted Advisor recommends; the organization evaluates and implements the improvements."
  },
  {
    question: "What do users need in order to view and manage Trusted Advisor check results?",
    choices: ["A launch template", "A DynamoDB table", "Appropriate IAM permissions", "A Network Load Balancer"],
    answer: 2,
    explanation: "Users must have appropriate IAM permissions to view and manage check results."
  },
  {
    question: "What determines which Trusted Advisor checks and features are available to an organization?",
    choices: ["The number of EC2 instances", "The Region selected", "The time of day", "The organization's AWS Support plan"],
    answer: 3,
    explanation: "Available checks and features depend on the AWS Support plan."
  },
  {
    question: "What level of Trusted Advisor access does Basic Support provide?",
    choices: [
      "A limited selection of checks",
      "All checks with programmatic access",
      "No access at all",
      "Only the security category with automatic fixes"
    ],
    answer: 0,
    explanation: "Basic Support gives a limited selection of checks; eligible paid plans give broader access."
  },
  {
    question: "Which additional capabilities do eligible paid AWS Support plans provide for Trusted Advisor, according to the handout?",
    choices: [
      "Free EC2 instances and unlimited storage",
      "Broader range of checks, automatic check updates, and programmatic access",
      "Automatic implementation of every recommendation",
      "A dedicated load balancer"
    ],
    answer: 1,
    explanation: "Paid plans give a broader range of checks plus capabilities like automatic check updates and programmatic access."
  },
  {
    question: "Because check availability and refresh frequency can vary, what should users do before making configuration decisions?",
    choices: [
      "Delete old checks",
      "Upgrade to a paid plan",
      "Review the latest check results",
      "Disable all yellow checks"
    ],
    answer: 2,
    explanation: "Users should review the latest check results before making resource configuration decisions."
  },
  // ---------- Mixed scenarios ----------
  {
    question: "A company wants a structured, question-based review of one of its workloads against AWS best practices, with an improvement plan and milestones. Which tool should it use?",
    choices: ["AWS Trusted Advisor", "Amazon CloudWatch", "Elastic Load Balancing", "AWS Well-Architected Tool"],
    answer: 3,
    explanation: "The WA Tool runs workload reviews against the framework's pillars and tracks improvement plans and milestones."
  },
  {
    question: "A company wants automated checks of its existing AWS resources that flag unrestricted security groups and idle instances. Which service should it use?",
    choices: ["AWS Trusted Advisor", "AWS Well-Architected Tool", "AWS Cloud Adoption Framework", "Amazon Redshift"],
    answer: 0,
    explanation: "Trusted Advisor evaluates actual resources and configurations against best practices."
  },
  {
    question: "A team wants to make sure its database is reachable only by the app tier and all actions are logged for traceability. Which Well-Architected pillar is this?",
    choices: ["Performance efficiency", "Security", "Sustainability", "Cost optimization"],
    answer: 1,
    explanation: "Least privilege access and traceability are security pillar practices."
  },
  {
    question: "A web app currently runs on one server, and management wants it to keep running even if that server fails. Which HA practice addresses this most directly?",
    choices: [
      "Compress files before sending them to users",
      "Measure the infrastructure cost per transaction",
      "Remove the single point of failure with redundant servers",
      "Reduce direct human access to sensitive data"
    ],
    answer: 2,
    explanation: "A single server is a single point of failure; adding redundant servers behind a load balancer removes it."
  },
  {
    question: "From the checkpoint slide: why might a low-utilization server be worth keeping?",
    choices: [
      "It reduces the RPO to zero",
      "It increases MTBF automatically",
      "It is required to use Trusted Advisor",
      "It may serve as a standby resource for high availability"
    ],
    answer: 3,
    explanation: "A low-utilization instance may be a standby that keeps the workload available during failures."
  }
]);
