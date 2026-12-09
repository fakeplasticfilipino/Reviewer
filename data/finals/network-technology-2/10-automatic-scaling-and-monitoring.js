// Finals · Network Technology 2 · 10 Handout 1 – Automatic Scaling and Monitoring
// Format: { question, choices: [4 options], answer: index of correct choice (0-3), explanation }
registerBank("nt2-10", [
  // ---------- Introduction ----------
  {
    question: "Which three AWS services does the handout present for distributing traffic, monitoring conditions, and adjusting capacity?",
    choices: [
      "Elastic Load Balancing, Amazon CloudWatch, and Amazon EC2 Auto Scaling",
      "Amazon RDS, Amazon DynamoDB, and Amazon Redshift",
      "AWS Trusted Advisor, AWS WA Tool, and AWS CAF",
      "Amazon SNS, Amazon S3, and AWS Lambda"
    ],
    answer: 0,
    explanation: "ELB distributes traffic, CloudWatch monitors conditions, and EC2 Auto Scaling adjusts capacity."
  },
  {
    question: "In the slides' integration flow, what is the role of each service?",
    choices: [
      "ELB adjusts capacity → CloudWatch distributes traffic → Auto Scaling monitors",
      "ELB distributes traffic → CloudWatch monitors conditions → EC2 Auto Scaling adjusts capacity",
      "CloudWatch distributes traffic → ELB adjusts capacity → Auto Scaling monitors",
      "Auto Scaling distributes traffic → ELB monitors → CloudWatch adjusts capacity"
    ],
    answer: 1,
    explanation: "ELB distributes traffic, CloudWatch monitors conditions, EC2 Auto Scaling adjusts capacity."
  },
  // ---------- Load balancing ----------
  {
    question: "What is load balancing?",
    choices: [
      "Adding more CPU and memory to a single server so it can handle more requests",
      "Storing a table's data across multiple partitions based on the partition key",
      "Distributing incoming application or network traffic across multiple resources",
      "Sending notifications to subscribed administrators when an alarm is triggered"
    ],
    answer: 2,
    explanation: "Load balancing distributes incoming traffic across multiple resources so no single server is overwhelmed."
  },
  {
    question: "During registration, an online enrollment system receives thousands of simultaneous requests. What problem does a load balancer prevent?",
    choices: [
      "Loss of data older than the 35-day point-in-time recovery window",
      "Exceeding the service quotas set for the account in that Region",
      "Paying for excessive storage that the application does not use",
      "One application server slowing down from excessive simultaneous demand"
    ],
    answer: 3,
    explanation: "Spreading requests across multiple app servers keeps performance acceptable instead of overloading one server."
  },
  // ---------- ELB ----------
  {
    question: "What is Elastic Load Balancing (ELB)?",
    choices: [
      "A service that automatically distributes incoming traffic across registered targets",
      "A service that collects metrics, sets alarms, and displays dashboards",
      "A service that launches and terminates EC2 instances using launch templates",
      "A service that evaluates AWS resources against best practices and recommends fixes"
    ],
    answer: 0,
    explanation: "ELB automatically distributes application or network traffic across registered targets in one or more AZs."
  },
  {
    question: "Which is NOT listed as a possible Elastic Load Balancing target?",
    choices: ["Amazon EC2 instances", "Amazon CloudWatch dashboards", "IP addresses", "AWS Lambda functions"],
    answer: 1,
    explanation: "Targets can be EC2 instances, containers, IP addresses, and Lambda functions."
  },
  {
    question: "What determines which targets an Elastic Load Balancer supports?",
    choices: ["The Region", "The AWS Support plan", "The type of load balancer used", "The number of AZs"],
    answer: 2,
    explanation: "Supported targets depend on the type of load balancer."
  },
  {
    question: "What does Elastic Load Balancing do with its own capacity as traffic changes?",
    choices: [
      "It requires the user to resize it manually",
      "It stays fixed at launch size",
      "It moves traffic to another Region",
      "It automatically adjusts its own capacity"
    ],
    answer: 3,
    explanation: "ELB automatically adjusts its own capacity as application traffic changes."
  },
  {
    question: "By distributing traffic across multiple healthy targets, ELB helps improve which qualities?",
    choices: [
      "Availability, scalability, and fault tolerance",
      "Sustainability, licensing, and compression",
      "Data durability, PITR, and encryption",
      "Billing accuracy, cost allocation, and quotas"
    ],
    answer: 0,
    explanation: "ELB improves application availability, scalability, and fault tolerance."
  },
  // ---------- LB types ----------
  {
    question: "How many current-generation load balancers does Elastic Load Balancing provide?",
    choices: ["Two (2)", "Three (3)", "Four (4)", "Five (5)"],
    answer: 1,
    explanation: "Three current-generation types: Application, Network, and Gateway Load Balancers. Classic is previous-generation."
  },
  {
    question: "At which OSI layer does an Application Load Balancer operate?",
    choices: ["Layer 3 (network)", "Layer 4 (transport)", "Layer 7 (application)", "Layer 2 (data link)"],
    answer: 2,
    explanation: "The ALB operates at the application layer, Layer 7."
  },
  {
    question: "At which OSI layer does a Network Load Balancer operate?",
    choices: ["Layer 7 (application)", "Layer 3 (network)", "Layer 1 (physical)", "Layer 4 (transport)"],
    answer: 3,
    explanation: "The NLB operates at the transport layer, Layer 4."
  },
  {
    question: "Which OSI layers does a Gateway Load Balancer combine?",
    choices: [
      "Layer 3 gateway functionality with Layer 4 load balancing",
      "Layer 7 routing with Layer 4 load balancing",
      "Layer 2 switching with Layer 3 routing",
      "Layer 4 load balancing with Layer 7 caching"
    ],
    answer: 0,
    explanation: "The GWLB combines network-layer (L3) gateway functionality with transport-layer (L4) load balancing."
  },
  {
    question: "Which traffic does an Application Load Balancer distribute?",
    choices: ["TCP, UDP, and TLS only", "HTTP and HTTPS", "Virtual appliance traffic only", "ICMP only"],
    answer: 1,
    explanation: "The ALB distributes HTTP and HTTPS traffic based on request content."
  },
  {
    question: "On what basis does an Application Load Balancer route requests?",
    choices: [
      "Only the source IP address of each client",
      "Transport-layer connection information only",
      "Request content such as URL path, hostname, or HTTP header",
      "Random selection among all registered targets"
    ],
    answer: 2,
    explanation: "ALB routes by request content: URL path, hostname, or HTTP header."
  },
  {
    question: "Which load balancer is commonly used for web applications, microservices, and containerized applications that need advanced request routing?",
    choices: ["Network Load Balancer", "Gateway Load Balancer", "Classic Load Balancer", "Application Load Balancer"],
    answer: 3,
    explanation: "The ALB suits web apps, microservices, and containers needing advanced (content-based) routing."
  },
  {
    question: "An e-commerce site wants product browsing requests sent to one server group and payment requests to another. Which load balancer fits?",
    choices: ["Application Load Balancer", "Network Load Balancer", "Gateway Load Balancer", "Classic Load Balancer"],
    answer: 0,
    explanation: "Routing by request content (e.g., URL path) to different target groups is an ALB feature."
  },
  {
    question: "From the knowledge check: which load balancer routes HTTP requests by URL path?",
    choices: ["Network Load Balancer", "Application Load Balancer", "Gateway Load Balancer", "None; only DNS can do this"],
    answer: 1,
    explanation: "The ALB (Layer 7) routes by URL path, hostname, or header."
  },
  {
    question: "Which protocols does the Network Load Balancer support, according to the handout?",
    choices: ["HTTP and HTTPS only", "SMTP and FTP", "TCP, UDP, and TLS", "SSH and RDP"],
    answer: 2,
    explanation: "The NLB supports Transmission Control Protocol (TCP), User Datagram Protocol (UDP), and Transport Layer Security (TLS)."
  },
  {
    question: "A workload requires high throughput, low latency, static IP addresses, and the ability to handle sudden traffic changes. Which load balancer is designed for this?",
    choices: ["Application Load Balancer", "Gateway Load Balancer", "Classic Load Balancer", "Network Load Balancer"],
    answer: 3,
    explanation: "The NLB is designed for high throughput, low latency, static IPs, and sudden traffic changes."
  },
  {
    question: "An online multiplayer game needs to distribute network traffic across game servers while keeping latency low. Which load balancer does the handout use for this example?",
    choices: ["Network Load Balancer", "Application Load Balancer", "Gateway Load Balancer", "Classic Load Balancer"],
    answer: 0,
    explanation: "The handout's game server example uses a Network Load Balancer for low latency."
  },
  {
    question: "Which load balancer helps organizations deploy, scale, and manage virtual network appliances that inspect or process traffic?",
    choices: ["Application Load Balancer", "Gateway Load Balancer", "Network Load Balancer", "Classic Load Balancer"],
    answer: 1,
    explanation: "The GWLB is for virtual network appliances that inspect or process traffic."
  },
  {
    question: "An organization wants to distribute traffic across multiple virtual firewalls for security inspection. Which load balancer fits?",
    choices: ["Application Load Balancer", "Network Load Balancer", "Gateway Load Balancer", "Classic Load Balancer"],
    answer: 2,
    explanation: "The handout's virtual firewall example uses the Gateway Load Balancer."
  },
  {
    question: "What is the Classic Load Balancer (CLB)?",
    choices: [
      "The newest load balancer type, designed mainly for Lambda function targets",
      "A Layer 3 load balancer used to deploy and scale virtual firewall appliances",
      "A load balancer used only for distributing DynamoDB read and write requests",
      "A previous-generation load balancer with basic application- and transport-layer balancing"
    ],
    answer: 3,
    explanation: "CLB is previous-generation with basic L7 and L4 balancing; AWS recommends migrating to current-generation types."
  },
  {
    question: "What does AWS recommend for existing Classic Load Balancers?",
    choices: [
      "Migrate them to appropriate current-generation load balancers",
      "Keep them indefinitely as the preferred option",
      "Convert them into Auto Scaling groups",
      "Replace them with CloudWatch alarms"
    ],
    answer: 0,
    explanation: "AWS recommends migrating existing CLBs to current-generation load balancers."
  },
  {
    question: "Which pairing of load balancer and selection keyword is correct, based on the slides?",
    choices: [
      "ALB: virtual appliance traffic; NLB: content-based routing; GWLB: low latency",
      "ALB: content-based HTTP routing; NLB: low latency; GWLB: virtual appliances",
      "ALB: low latency; NLB: virtual appliance traffic; GWLB: content-based routing",
      "ALB: TCP and UDP traffic; NLB: HTTP header routing; GWLB: Lambda targets"
    ],
    answer: 1,
    explanation: "ALB = content-based HTTP/HTTPS, NLB = transport-layer and low latency, GWLB = virtual appliances."
  },
  // ---------- ELB components ----------
  {
    question: "Which ELB component checks for incoming connection requests based on a configured protocol and port number?",
    choices: ["Target group", "Health check", "Listener", "Target"],
    answer: 2,
    explanation: "A listener checks for connection requests using its configured protocol and port."
  },
  {
    question: "Which ELB component is a logical collection of registered resources to which traffic can be directed?",
    choices: ["Listener", "Load balancer", "Health check", "Target group"],
    answer: 3,
    explanation: "A target group is a logical collection of registered resources."
  },
  {
    question: "Which ELB component is an individual resource, such as an EC2 instance, responsible for processing incoming requests?",
    choices: ["Target", "Listener", "Target group", "Health check"],
    answer: 0,
    explanation: "A target is an individual resource that processes requests."
  },
  {
    question: "Which ELB component periodically evaluates whether a registered target is capable of processing requests?",
    choices: ["Listener", "Health check", "Target group", "Launch template"],
    answer: 1,
    explanation: "Health checks periodically evaluate whether targets can process requests."
  },
  {
    question: "Which ELB component receives incoming traffic from clients and distributes it across registered targets?",
    choices: ["Target", "Health check", "Load balancer", "Target group"],
    answer: 2,
    explanation: "The load balancer receives client traffic and distributes it to registered targets."
  },
  {
    question: "Which is NOT one of the five components of Elastic Load Balancing listed in the handout?",
    choices: ["Listener", "Target group", "Health check", "Scaling policy"],
    answer: 3,
    explanation: "ELB components: load balancer, listener, target group, target, health check. Scaling policies belong to EC2 Auto Scaling."
  },
  // ---------- How ELB works ----------
  {
    question: "What is the correct order of the general ELB process?",
    choices: [
      "Receive traffic → listener checks connections → determine target group → distribute traffic → monitor target health",
      "Monitor target health → receive traffic → distribute → determine target group → check connections",
      "Determine target group → receive traffic → monitor health → listener checks → distribute",
      "Distribute traffic → receive traffic → listener checks → monitor → determine target group"
    ],
    answer: 0,
    explanation: "Receive → listener checks → determine target group → distribute → monitor target health."
  },
  {
    question: "In the ELB process, what happens at the \"determine the appropriate target group\" step?",
    choices: [
      "Clients establish connections and send their requests to the load balancer",
      "The load balancer evaluates its routing configuration to decide where traffic goes",
      "Unhealthy targets are terminated and replaced with new EC2 instances",
      "CloudWatch sends a notification to administrators through an SNS topic"
    ],
    answer: 1,
    explanation: "The load balancer evaluates its routing configuration to determine the destination target group."
  },
  {
    question: "Per the slides, what is the traffic path through ELB?",
    choices: [
      "Healthy targets → listener → client",
      "Target group → client → listener → targets",
      "Client requests → listener → target group → healthy targets",
      "Listener → client → healthy targets → target group"
    ],
    answer: 2,
    explanation: "Client requests → Listener → Target group → Healthy targets, with health checks evaluating targets periodically."
  },
  {
    question: "In Figure 1, Instance 2 becomes unhealthy. What does the load balancer do?",
    choices: [
      "It terminates Instance 2 immediately and launches a replacement itself",
      "It sends all incoming traffic to Instance 2 to test whether it recovers",
      "It shuts down the HTTPS listener until every instance is healthy again",
      "It stops sending new requests to Instance 2; healthy instances keep serving"
    ],
    answer: 3,
    explanation: "The LB stops sending new requests to unhealthy targets; healthy ones continue serving."
  },
  {
    question: "What happens once an unhealthy target becomes healthy again?",
    choices: [
      "It becomes eligible to receive traffic again",
      "It must be manually re-created",
      "It is moved to another Region",
      "It is permanently excluded"
    ],
    answer: 0,
    explanation: "A recovered target becomes eligible for traffic again."
  },
  {
    question: "What caveat does the handout mention about load balancer behavior when ALL registered targets become unhealthy?",
    choices: [
      "The load balancer always deletes itself",
      "Certain load balancer types may exhibit different behavior",
      "Traffic is always sent to another Region",
      "CloudWatch takes over routing"
    ],
    answer: 1,
    explanation: "Normally traffic goes only to healthy targets, but certain LB types may behave differently when all targets are unhealthy."
  },
  // ---------- ELB use cases ----------
  {
    question: "Which ELB use case distributes traffic across healthy resources in multiple AZs to maintain availability when individual resources fail?",
    choices: ["Hybrid environments", "Serverless applications", "High availability and fault tolerance", "Containerized applications"],
    answer: 2,
    explanation: "High availability and fault tolerance: distribute across healthy resources in multiple AZs."
  },
  {
    question: "Which ELB use case supports automatic registration and deregistration of containers through integration with Amazon ECS?",
    choices: ["Virtual Private Cloud", "Elasticity and scalability", "Hybrid environments", "Containerized applications"],
    answer: 3,
    explanation: "Containerized applications: ELB routes to container services and integrates with Amazon ECS for automatic registration."
  },
  {
    question: "Which ELB use case distributes traffic across additional EC2 instances launched by Amazon EC2 Auto Scaling?",
    choices: ["Elasticity and scalability", "Serverless applications", "Hybrid environments", "Virtual Private Cloud"],
    answer: 0,
    explanation: "Elasticity and scalability: ELB spreads traffic over new instances launched by Auto Scaling."
  },
  {
    question: "Which ELB use case supports internet-facing load balancers for public apps and internal load balancers for private services?",
    choices: ["Hybrid environments", "Virtual Private Cloud (VPC)", "Containerized applications", "Serverless applications"],
    answer: 1,
    explanation: "The VPC use case covers internet-facing and internal load balancers."
  },
  {
    question: "Which ELB use case distributes traffic across AWS and on-premises resources when network connectivity is established?",
    choices: ["Virtual Private Cloud", "Serverless applications", "Hybrid environments", "High availability"],
    answer: 2,
    explanation: "Hybrid environments: balance across supported AWS and on-premises resources."
  },
  {
    question: "Which ELB use case allows Application Load Balancers to route HTTP or HTTPS requests to AWS Lambda functions?",
    choices: ["Containerized applications", "Hybrid environments", "Elasticity and scalability", "Serverless applications"],
    answer: 3,
    explanation: "Serverless applications: ALBs can route HTTP/HTTPS requests to Lambda functions."
  },
  // ---------- CloudWatch ----------
  {
    question: "What is Amazon CloudWatch?",
    choices: [
      "A monitoring and observability service that collects and analyzes operational data",
      "A load balancer that routes HTTP and HTTPS traffic by URL path and hostname",
      "A fully managed NoSQL database with single-digit millisecond response times",
      "A service that automatically launches and terminates EC2 instances on demand"
    ],
    answer: 0,
    explanation: "CloudWatch collects and analyzes operational data for visibility into utilization, performance, and health."
  },
  {
    question: "Which is NOT one of the things Amazon CloudWatch allows organizations to do, as listed in the handout?",
    choices: [
      "Collect and track standard and custom metrics",
      "Distribute HTTP requests by URL path",
      "Establish alarms based on specified conditions",
      "Visualize operational data through dashboards"
    ],
    answer: 1,
    explanation: "CloudWatch: metrics, alarms, notifications/automated actions, dashboards. URL-path routing is an ALB feature."
  },
  {
    question: "How does Amazon CloudWatch let organizations visualize operational data?",
    choices: ["Through target groups", "Through launch templates", "Through dashboards", "Through global tables"],
    answer: 2,
    explanation: "CloudWatch visualizes operational data through dashboards."
  },
  {
    question: "In CloudWatch, what is a metric?",
    choices: [
      "A rule that matches events and routes them to configured targets",
      "A notification message sent to administrators subscribed to a topic",
      "A reusable template that defines settings for launching instances",
      "A measurable variable representing a resource characteristic over time"
    ],
    answer: 3,
    explanation: "A metric is a measurable variable representing a resource or application characteristic over time."
  },
  {
    question: "Which type of CloudWatch metric is provided by supported AWS services, such as EC2 CPU utilization?",
    choices: ["Standard metrics", "Custom metrics", "Event metrics", "Predictive metrics"],
    answer: 0,
    explanation: "Standard metrics come from AWS services, e.g., EC2 CPU utilization, LB request counts, DynamoDB consumed capacity."
  },
  {
    question: "Which type of CloudWatch metric is defined and published by users for characteristics not covered by standard metrics?",
    choices: ["Standard metrics", "Custom metrics", "Default metrics", "Alarm metrics"],
    answer: 1,
    explanation: "Custom metrics are defined and published by users."
  },
  {
    question: "An organization wants to monitor the number of successful student registrations per minute in its enrollment app. What kind of metric is needed?",
    choices: ["A standard EC2 metric", "A DynamoDB consumed capacity metric", "A custom metric", "A HealthyHostCount metric"],
    answer: 2,
    explanation: "Successful registrations per minute is app-specific, so it must be published as a custom metric."
  },
  {
    question: "Which is given as an example of a STANDARD metric?",
    choices: [
      "Successful student registrations per minute",
      "Number of logins per customer",
      "Number of items in a shopping cart",
      "DynamoDB consumed capacity"
    ],
    answer: 3,
    explanation: "Standard examples: EC2 CPU utilization, load balancer request counts, and DynamoDB consumed capacity."
  },
  {
    question: "Which EC2 metric measures the percentage of allocated CPU capacity in use?",
    choices: ["CPUUtilization", "NetworkIn", "RequestCount", "TargetResponseTime"],
    answer: 0,
    explanation: "CPUUtilization measures the percentage of allocated CPU capacity in use."
  },
  {
    question: "Which EC2 metric measures the number of bytes received by an instance through its network interfaces?",
    choices: ["HealthyHostCount", "NetworkIn", "CPUUtilization", "RequestCount"],
    answer: 1,
    explanation: "NetworkIn measures bytes received through network interfaces."
  },
  {
    question: "Which Application Load Balancer metric measures the number of requests for which the load balancer was able to select a target?",
    choices: ["TargetResponseTime", "HealthyHostCount", "RequestCount", "NetworkIn"],
    answer: 2,
    explanation: "RequestCount counts requests for which a target was selected."
  },
  {
    question: "Which ALB metric measures the time from when a request leaves the load balancer until the target begins returning response headers?",
    choices: ["RequestCount", "CPUUtilization", "HealthyHostCount", "TargetResponseTime"],
    answer: 3,
    explanation: "TargetResponseTime measures time from request forwarding to the start of response headers."
  },
  {
    question: "Which ALB metric measures the number of healthy registered targets?",
    choices: ["HealthyHostCount", "RequestCount", "TargetResponseTime", "NetworkIn"],
    answer: 0,
    explanation: "HealthyHostCount is the number of healthy registered targets."
  },
  {
    question: "Which of these metrics belongs to Amazon EC2 rather than the Application Load Balancer, per the handout's table?",
    choices: ["RequestCount", "NetworkIn", "HealthyHostCount", "TargetResponseTime"],
    answer: 1,
    explanation: "EC2 metrics: CPUUtilization and NetworkIn. ALB metrics: RequestCount, TargetResponseTime, HealthyHostCount."
  },
  // ---------- Alarms ----------
  {
    question: "What does a CloudWatch metric alarm do?",
    choices: [
      "It routes HTTP requests to Lambda functions based on configured rules",
      "It stores application logs for up to 35 days for later investigation",
      "It evaluates a metric against conditions and can act when its state changes",
      "It launches new EC2 instances from an AMI whenever traffic increases"
    ],
    answer: 2,
    explanation: "A metric alarm evaluates a metric against conditions and can start configured actions on state changes."
  },
  {
    question: "What benefit of CloudWatch alarms does the handout highlight?",
    choices: [
      "They remove the need to use load balancers for distributing traffic",
      "They encrypt all metric data at rest using AWS Key Management Service",
      "They guarantee that monitored applications will have zero downtime",
      "Teams can respond to changes without constantly watching monitoring data"
    ],
    answer: 3,
    explanation: "Alarms let organizations respond to changes without constantly watching monitoring data."
  },
  {
    question: "Which alarm configuration setting identifies the metric category and specific characteristics of the monitored resource?",
    choices: ["Namespace and dimension", "Statistic", "Period", "Threshold"],
    answer: 0,
    explanation: "Namespace and dimension identify the metric category and the resource's specific characteristics."
  },
  {
    question: "Which alarm configuration setting determines how metric data is summarized, such as average, minimum, maximum, or sum?",
    choices: ["Period", "Statistic", "Threshold", "Action"],
    answer: 1,
    explanation: "The statistic summarizes metric data (average, minimum, maximum, sum)."
  },
  {
    question: "Which alarm configuration setting specifies the time interval over which metric data is aggregated?",
    choices: ["Threshold", "Statistic", "Period", "Dimension"],
    answer: 2,
    explanation: "The period is the aggregation interval."
  },
  {
    question: "Which alarm configuration setting establishes the value and comparison condition used to evaluate the metric?",
    choices: ["Period", "Namespace", "Statistic", "Threshold"],
    answer: 3,
    explanation: "The threshold sets the value and comparison condition (e.g., greater than 80%)."
  },
  {
    question: "Which alarm configuration setting specifies the number of evaluation periods and breaching data points required for the alarm to enter the ALARM state?",
    choices: ["Evaluation settings", "Statistic", "Action", "Namespace and dimension"],
    answer: 0,
    explanation: "Evaluation settings define the number of evaluation periods and breaching data points."
  },
  {
    question: "Which alarm configuration setting specifies the response associated with an alarm state?",
    choices: ["Threshold", "Action", "Metric", "Period"],
    answer: 1,
    explanation: "The action specifies the response to an alarm state, such as an SNS notification."
  },
  {
    question: "Which alarm configuration setting identifies the measurable variable to be monitored, such as CPUUtilization?",
    choices: ["Statistic", "Dimension", "Metric", "Action"],
    answer: 2,
    explanation: "The metric setting identifies the variable to monitor."
  },
  {
    question: "How many states can a CloudWatch metric alarm have?",
    choices: ["Two (2)", "Four (4)", "Five (5)", "Three (3)"],
    answer: 3,
    explanation: "Three states: OK, ALARM, and INSUFFICIENT_DATA."
  },
  {
    question: "Which CloudWatch alarm state means the evaluated metric does NOT satisfy the alarm condition?",
    choices: ["OK", "ALARM", "INSUFFICIENT_DATA", "PENDING"],
    answer: 0,
    explanation: "OK means the metric does not satisfy the alarm condition."
  },
  {
    question: "Which CloudWatch alarm state means the evaluated metric satisfies the configured alarm condition?",
    choices: ["OK", "ALARM", "INSUFFICIENT_DATA", "WARNING"],
    answer: 1,
    explanation: "ALARM means the metric satisfies the configured condition."
  },
  {
    question: "Which CloudWatch alarm state means the available information is insufficient to determine the state?",
    choices: ["OK", "ALARM", "INSUFFICIENT_DATA", "UNKNOWN"],
    answer: 2,
    explanation: "INSUFFICIENT_DATA means there is not enough information to determine the state."
  },
  {
    question: "A newly created alarm shows INSUFFICIENT_DATA. What does the handout say about this?",
    choices: [
      "The monitored resource has definitely failed and must be replaced at once",
      "The alarm is misconfigured and must be deleted and created again",
      "The threshold is set too low, so the alarm cannot evaluate the metric",
      "Not necessarily a failure; the alarm may lack data or the resource stopped publishing"
    ],
    answer: 3,
    explanation: "INSUFFICIENT_DATA can occur for a new alarm without enough data or when a resource stops publishing; it is not necessarily a failure."
  },
  // ---------- Sample alarm ----------
  {
    question: "In the sample \"High CPU Utilization\" alarm, what is the namespace?",
    choices: ["AWS/EC2", "AWS/ELB", "AWS/RDS", "AWS/SNS"],
    answer: 0,
    explanation: "The sample alarm uses namespace AWS/EC2 with metric CPUUtilization."
  },
  {
    question: "In the sample High CPU alarm, what dimension is used?",
    choices: ["AutoScalingGroupName", "InstanceId", "LoadBalancer", "TargetGroup"],
    answer: 1,
    explanation: "The dimension is InstanceId, the identifier of the monitored EC2 instance."
  },
  {
    question: "In the sample High CPU alarm, what are the statistic, period, and threshold?",
    choices: [
      "Sum, 1 minute, greater than 50%",
      "Maximum, 10 minutes, greater than 70%",
      "Average, 5 minutes, greater than 80%",
      "Minimum, 5 minutes, less than 30%"
    ],
    answer: 2,
    explanation: "Statistic Average, period 5 minutes, threshold greater than 80%."
  },
  {
    question: "In the sample High CPU alarm, what are the evaluation periods and datapoints to alarm?",
    choices: ["1 period; 1 out of 1", "5 periods; 3 out of 5", "2 periods; 2 out of 3", "3 periods; 3 out of 3"],
    answer: 3,
    explanation: "Evaluation periods: 3; datapoints to alarm: 3 out of 3."
  },
  {
    question: "In the sample High CPU alarm, what action occurs when the alarm enters the ALARM state?",
    choices: [
      "Send a notification through Amazon SNS",
      "Terminate the instance",
      "Launch two more instances",
      "Reboot the load balancer"
    ],
    answer: 0,
    explanation: "The action is to send a notification through Amazon SNS to the system administrator."
  },
  {
    question: "In the sample alarm (average CPU > 80%, 5-minute period, 3 of 3 datapoints), when does the alarm enter the ALARM state?",
    choices: [
      "The first moment that CPU utilization goes above 80%",
      "After average CPU stays above 80% for three straight 5-minute periods",
      "Whenever CPU goes above 80% at least once in any hour",
      "When CPU utilization drops below 80% for fifteen minutes"
    ],
    answer: 1,
    explanation: "The alarm needs three consecutive breaching five-minute periods, then it enters ALARM and notifies."
  },
  {
    question: "Why does the sample alarm require three out of three breaching datapoints instead of one?",
    choices: [
      "To reduce the number of SNS notifications billed to the account each month",
      "To raise the effective CPU threshold from 80% to a higher value over time",
      "To keep brief, temporary CPU spikes from triggering the alarm immediately",
      "Because CloudWatch can only collect CPU metrics once every fifteen minutes"
    ],
    answer: 2,
    explanation: "Requiring sustained breaches avoids alarms from brief CPU spikes."
  },
  {
    question: "In the sample alarm, what is the missing data treatment setting?",
    choices: ["Breaching", "Not breaching", "Ignore", "Missing"],
    answer: 3,
    explanation: "Missing data treatment is set to \"Missing.\""
  },
  // ---------- Alarm actions ----------
  {
    question: "What is Amazon Simple Notification Service (Amazon SNS)?",
    choices: [
      "A messaging service that delivers notifications to subscribed endpoints",
      "A monitoring service that evaluates metrics against alarm thresholds",
      "A load balancer that distributes notification traffic across targets",
      "A data warehouse that stores and analyzes historical log records"
    ],
    answer: 0,
    explanation: "SNS is a messaging service; CloudWatch alarms can publish to an SNS topic so subscribed admins get alerts."
  },
  {
    question: "To which SNS construct can CloudWatch alarms publish notifications?",
    choices: ["A target group", "An SNS topic", "A launch template", "A partition"],
    answer: 1,
    explanation: "Alarms publish notifications to an SNS topic; subscribers receive them."
  },
  {
    question: "Which EC2 actions can a CloudWatch alarm initiate, subject to requirements?",
    choices: [
      "Resize, encrypt, snapshot, or replicate",
      "Route, inspect, or cache",
      "Stop, terminate, reboot, or recover",
      "Scale up, scale down, or migrate Region"
    ],
    answer: 2,
    explanation: "Supported EC2 actions: stop, terminate, reboot, or recover an instance."
  },
  {
    question: "An alarm detects a system status check failure on a supported EC2 instance. Which EC2 action does the handout give as an example?",
    choices: ["Terminating the instance", "Stopping the load balancer", "Publishing a custom metric", "Recovering the instance"],
    answer: 3,
    explanation: "The example alarm initiates recovery of a supported EC2 instance on a system status check failure."
  },
  {
    question: "What can a CloudWatch alarm trigger in EC2 Auto Scaling?",
    choices: [
      "A scaling policy that adjusts the number of EC2 instances",
      "A change of database engine for the application's data",
      "The creation of a new Availability Zone for the group",
      "A Trusted Advisor check on the group's service limits"
    ],
    answer: 0,
    explanation: "Alarms can trigger scaling policies, e.g., launching instances when average CPU of the group exceeds a threshold."
  },
  {
    question: "Which of the three CloudWatch alarm action types does Figure 3 show, and are they always performed together?",
    choices: [
      "SNS, EC2, and Auto Scaling actions; they always happen simultaneously",
      "SNS, EC2, and Auto Scaling actions; they depend on configuration, not always together",
      "Only SNS notification actions; they always happen simultaneously",
      "Lambda, S3, and RDS actions; they never happen at the same time"
    ],
    answer: 1,
    explanation: "Actions depend on the alarm configuration and are not necessarily performed simultaneously."
  },
  // ---------- Events ----------
  {
    question: "In monitoring, what is an event?",
    choices: [
      "A measured value that is compared against an alarm threshold",
      "A statistic summarized over a configured evaluation period",
      "An occurrence or change, such as an instance going from running to stopped",
      "A logical group of EC2 instances that share a launch template"
    ],
    answer: 2,
    explanation: "An event is an occurrence or change, like an instance going from running to stopped."
  },
  {
    question: "Which service extends the capabilities previously provided by Amazon CloudWatch Events?",
    choices: ["Amazon SNS", "AWS Trusted Advisor", "Elastic Load Balancing", "Amazon EventBridge"],
    answer: 3,
    explanation: "Amazon EventBridge extends the capabilities of CloudWatch Events, detecting events and routing them by rules."
  },
  {
    question: "How does Amazon EventBridge handle events?",
    choices: [
      "It detects events and routes them to targets based on rules",
      "It averages event data over configured five-minute periods",
      "It stores all events in columnar format for later analysis",
      "It launches a new EC2 instance for every event it receives"
    ],
    answer: 0,
    explanation: "EventBridge detects events and routes them to targets based on rules."
  },
  {
    question: "An organization wants an SNS notification whenever an EC2 instance enters a stopped state. Which approach does the handout describe?",
    choices: [
      "A CloudWatch metric alarm on CPUUtilization",
      "An EventBridge rule that sends a notification through Amazon SNS",
      "A target tracking scaling policy",
      "A Gateway Load Balancer"
    ],
    answer: 1,
    explanation: "An EventBridge rule can send an SNS notification when an instance enters the stopped state."
  },
  {
    question: "How does event-based monitoring differ from CloudWatch metric alarms?",
    choices: [
      "Event-based monitoring compares values against thresholds; alarms respond to occurrences",
      "They are identical",
      "Metric alarms evaluate measured values against conditions; event-based monitoring responds to specific occurrences or changes",
      "Event-based monitoring only works on databases"
    ],
    answer: 2,
    explanation: "Alarms evaluate measurements; event-based monitoring reacts to occurrences or changes."
  },
  // ---------- EC2 Auto Scaling ----------
  {
    question: "What is Amazon EC2 Auto Scaling?",
    choices: [
      "A service that distributes incoming traffic across registered targets in multiple AZs",
      "A monitoring service that collects metrics, evaluates alarms, and shows dashboards",
      "A data warehouse service that processes queries with leader and compute nodes",
      "A service that automatically adds or removes EC2 instances based on user-defined conditions"
    ],
    answer: 3,
    explanation: "EC2 Auto Scaling automatically adds or removes EC2 instances based on user-defined conditions."
  },
  {
    question: "Which is NOT one of the things Amazon EC2 Auto Scaling allows organizations to do?",
    choices: [
      "Route requests based on HTTP headers",
      "Maintain the desired number of operational instances",
      "Detect and replace unhealthy instances",
      "Distribute instances across multiple Availability Zones"
    ],
    answer: 0,
    explanation: "Auto Scaling maintains desired count, replaces unhealthy instances, spreads across AZs, and reduces costs of underutilized resources. Header routing is ALB."
  },
  {
    question: "An enrollment system needs extra EC2 instances during registration and fewer afterward. How does EC2 Auto Scaling help after demand drops?",
    choices: [
      "It keeps all instances running permanently",
      "It removes unnecessary instances to reduce operational costs",
      "It converts instances to databases",
      "It moves instances to another Region"
    ],
    answer: 1,
    explanation: "Once demand decreases, Auto Scaling removes unnecessary instances to cut costs."
  },
  // ---------- Scaling importance ----------
  {
    question: "What is scaling, as defined in the handout?",
    choices: [
      "Distributing incoming traffic across multiple registered targets",
      "Encrypting stored data at rest using keys managed in AWS KMS",
      "Increasing or decreasing computing capacity based on workload needs",
      "Replicating a table's data across multiple selected AWS Regions"
    ],
    answer: 2,
    explanation: "Scaling is increasing or decreasing computing capacity according to workload requirements."
  },
  {
    question: "What is overprovisioning?",
    choices: [
      "Allocating too few resources, which causes slow responses and interruptions",
      "Running exactly the amount of capacity that the workload needs at all times",
      "Launching every new instance from a launch template for consistency",
      "Allocating more resources than the workload needs, causing unnecessary expenses"
    ],
    answer: 3,
    explanation: "Overprovisioning allocates more than needed; capacity is available but unused resources cost money."
  },
  {
    question: "What is underprovisioning?",
    choices: [
      "Allocating too few resources, causing slow responses or service interruptions",
      "Allocating more resources than needed, which leads to unnecessary expenses",
      "Setting the desired capacity equal to the maximum capacity of the group",
      "Using historical data to launch instances before an expected traffic peak"
    ],
    answer: 0,
    explanation: "Underprovisioning means resources are insufficient, leading to slow responses or interruptions."
  },
  {
    question: "A company keeps 20 servers running all year though it needs only 5 most of the time. Which problem is this?",
    choices: ["Underprovisioning", "Overprovisioning", "Vertical scaling", "Scaling in"],
    answer: 1,
    explanation: "Allocating more capacity than the workload needs is overprovisioning, which wastes money."
  },
  {
    question: "During a sale, a website slows down and some users get errors because there are not enough servers. Which problem is this?",
    choices: ["Overprovisioning", "Scaling in", "Underprovisioning", "Fault tolerance"],
    answer: 2,
    explanation: "Insufficient capacity causing slow responses and interruptions is underprovisioning."
  },
  {
    question: "What limitation of automatic scaling does the handout point out (Figure 4)?",
    choices: [
      "It widens the gap between provisioned capacity and actual demand",
      "It only works when paired with a Network Load Balancer",
      "It can add instances but is never able to remove them",
      "New instances need time to launch, initialize, and become available"
    ],
    answer: 3,
    explanation: "Automatic scaling narrows the capacity-demand gap, but new instances still need time to launch and initialize."
  },
  {
    question: "How does automatic scaling differ from fixed provisioning?",
    choices: [
      "It adjusts capacity based on established conditions instead of a fixed amount",
      "It always keeps the maximum number of instances running to be safe",
      "It only scales vertically by adding CPU and memory to one instance",
      "It requires administrators to add and remove every instance by hand"
    ],
    answer: 0,
    explanation: "Automatic scaling adjusts capacity to established conditions instead of a fixed amount, reducing the gap with actual demand."
  },
  // ---------- ASG ----------
  {
    question: "What is an Auto Scaling group (ASG)?",
    choices: [
      "A collection of load balancer listeners that share the same protocol and port",
      "EC2 instances managed as a single unit through shared configurations and policies",
      "A group of CloudWatch alarms that watch the same metric across several instances",
      "A set of DynamoDB partitions that store parts of the same table's data"
    ],
    answer: 1,
    explanation: "An ASG is a logical collection of EC2 instances managed as one unit with shared configuration and scaling policies."
  },
  {
    question: "Which Auto Scaling group setting specifies the lowest number of instances the group should maintain?",
    choices: ["Desired capacity", "Maximum capacity", "Minimum capacity", "Target value"],
    answer: 2,
    explanation: "Minimum capacity is the lowest number of instances to maintain."
  },
  {
    question: "Which Auto Scaling group setting specifies the target number of instances the group should maintain at a given time?",
    choices: ["Minimum capacity", "Maximum capacity", "Threshold", "Desired capacity"],
    answer: 3,
    explanation: "Desired capacity is the target number of instances at a given time."
  },
  {
    question: "Which Auto Scaling group setting specifies the highest number of instances the group can scale to?",
    choices: ["Maximum capacity", "Desired capacity", "Minimum capacity", "Cooldown period"],
    answer: 0,
    explanation: "Maximum capacity is the highest number of instances allowed."
  },
  {
    question: "An ASG has minimum 2, desired 3, and maximum 6. How many instances does it initially maintain?",
    choices: ["Two (2)", "Three (3)", "Six (6)", "Eleven (11)"],
    answer: 1,
    explanation: "The group initially maintains the desired capacity of three instances."
  },
  {
    question: "An ASG has minimum 2, desired 3, and maximum 6. Within what range can scaling policies adjust the desired capacity?",
    choices: ["0 to 3", "3 to 9", "2 to 6", "1 to 12"],
    answer: 2,
    explanation: "Desired capacity can move between the configured minimum (2) and maximum (6)."
  },
  {
    question: "Which statement about desired capacity is correct?",
    choices: [
      "It is always equal to the maximum capacity configured for the group",
      "It can never be changed after the Auto Scaling group has been created",
      "It must always be set lower than the group's minimum capacity",
      "It is not fixed; scaling policies may adjust it between the minimum and maximum"
    ],
    answer: 3,
    explanation: "Desired capacity can change within the configured limits; it is not a fixed value."
  },
  // ---------- Scale out/in ----------
  {
    question: "What is scaling out?",
    choices: [
      "Increasing computing capacity by launching additional EC2 instances",
      "Adding more CPU to one instance",
      "Terminating instances that are no longer required",
      "Moving instances to a larger AZ"
    ],
    answer: 0,
    explanation: "Scaling out launches additional EC2 instances."
  },
  {
    question: "What is scaling in?",
    choices: [
      "Increasing capacity by launching additional EC2 instances",
      "Decreasing capacity by terminating instances no longer required",
      "Reducing the CPU and memory of a single running instance",
      "Moving a table's data into a data warehouse for analysis"
    ],
    answer: 1,
    explanation: "Scaling in terminates instances that are no longer required."
  },
  {
    question: "Scaling out and scaling in are forms of which kind of scaling?",
    choices: ["Vertical scaling", "Diagonal scaling", "Horizontal scaling", "Predictive scaling"],
    answer: 2,
    explanation: "Changing the number of resources is horizontal scaling."
  },
  {
    question: "What is vertical scaling?",
    choices: [
      "Changing the number of instances that belong to an Auto Scaling group",
      "Replicating data across multiple Regions for users in different places",
      "Distributing incoming traffic across instances in multiple AZs",
      "Changing one resource's computing capacity, such as adding CPU or memory"
    ],
    answer: 3,
    explanation: "Vertical scaling changes the capacity of one resource (e.g., more CPU or memory)."
  },
  {
    question: "Which type of scaling does Amazon EC2 Auto Scaling primarily perform?",
    choices: ["Horizontal scaling", "Vertical scaling", "Storage scaling", "Manual-only scaling"],
    answer: 0,
    explanation: "EC2 Auto Scaling primarily performs horizontal scaling (changing the number of instances)."
  },
  {
    question: "In Figure 6, an ASG with three instances changes to five instances. What operation is this?",
    choices: ["Scaling in", "Scaling out", "Vertical scaling", "Failover"],
    answer: 1,
    explanation: "Going from three to five instances launches more instances: scaling out."
  },
  {
    question: "An administrator upgrades a single EC2 instance to a type with more CPU and memory. Which kind of scaling is this?",
    choices: ["Scaling out", "Scaling in", "Vertical scaling", "Horizontal scaling"],
    answer: 2,
    explanation: "Increasing the capacity of one resource is vertical scaling."
  },
  // ---------- Launch templates ----------
  {
    question: "What is a launch template?",
    choices: [
      "A rule that matches events and routes them to configured targets",
      "A list of Trusted Advisor checks applied to an Auto Scaling group",
      "A logical collection of registered targets behind a load balancer",
      "Reusable configuration settings used by Auto Scaling to launch instances"
    ],
    answer: 3,
    explanation: "A launch template defines reusable configuration settings for launching EC2 instances, keeping them consistent."
  },
  {
    question: "Which launch template setting specifies the operating system and software configuration of the instance?",
    choices: ["Amazon Machine Image (AMI)", "Instance type", "User data", "Key pair"],
    answer: 0,
    explanation: "The AMI specifies the OS and software configuration."
  },
  {
    question: "Which launch template setting specifies the computing, memory, and networking capabilities of the instance?",
    choices: ["AMI", "Instance type", "EBS volumes", "Security groups"],
    answer: 1,
    explanation: "The instance type sets compute, memory, and networking capabilities."
  },
  {
    question: "Which launch template setting associates an IAM role with the instance so applications can access authorized AWS resources?",
    choices: ["Key pair", "Security groups", "IAM instance profile", "User data"],
    answer: 2,
    explanation: "The IAM instance profile attaches an IAM role to the instance."
  },
  {
    question: "Which launch template setting contains commands or scripts that may run during instance initialization?",
    choices: ["AMI", "Instance type", "Key pair", "User data"],
    answer: 3,
    explanation: "User data holds commands or scripts executed during initialization."
  },
  {
    question: "Which launch template setting defines permitted inbound and outbound network traffic?",
    choices: ["Security groups", "Key pair", "EBS volumes", "IAM instance profile"],
    answer: 0,
    explanation: "Security groups define permitted inbound and outbound traffic."
  },
  {
    question: "Which launch template setting specifies the storage configuration of the instance?",
    choices: ["User data", "Amazon EBS volumes", "Instance type", "AMI"],
    answer: 1,
    explanation: "Amazon EBS volumes specify the instance's storage configuration."
  },
  {
    question: "Which launch template setting specifies what is used for supported secure instance access methods?",
    choices: ["Security groups", "IAM instance profile", "Key pair", "User data"],
    answer: 2,
    explanation: "The key pair is used for supported secure instance access methods."
  },
  {
    question: "Which is NOT one of the settings a launch template may contain, according to the handout?",
    choices: ["AMI", "Key pair", "User data", "Partition key"],
    answer: 3,
    explanation: "Launch template settings: AMI, instance type, key pair, security groups, IAM instance profile, EBS volumes, user data."
  },
  {
    question: "How do launch configurations differ from launch templates?",
    choices: [
      "They cannot be modified after creation and do not support newer instance types",
      "They are the newer option and are what AWS recommends for new Auto Scaling groups",
      "They support more instance types than launch templates and can be versioned",
      "They can be edited at any time, while launch templates are fixed once created"
    ],
    answer: 0,
    explanation: "Launch configurations are immutable and lack support for newer instance types; AWS recommends launch templates."
  },
  {
    question: "AWS accounts created on or after which date cannot create new launch configurations through any method?",
    choices: ["January 1, 2023", "October 1, 2024", "December 31, 2025", "March 1, 2024"],
    answer: 1,
    explanation: "Accounts created on or after October 1, 2024, cannot create new launch configurations."
  },
  {
    question: "What does AWS recommend using for new Auto Scaling groups?",
    choices: ["Launch configurations", "Classic Load Balancers", "Launch templates", "Manual DB snapshots"],
    answer: 2,
    explanation: "AWS recommends launch templates for new Auto Scaling groups."
  },
  // ---------- Scaling methods ----------
  {
    question: "How many scaling methods does Amazon EC2 Auto Scaling provide, per the slides?",
    choices: ["Three (3)", "Four (4)", "Six (6)", "Five (5)"],
    answer: 3,
    explanation: "Five: maintain current levels, manual, scheduled, dynamic, and predictive."
  },
  {
    question: "Which scaling method keeps a specified number of running instances without scaling policies, replacing unhealthy instances?",
    choices: ["Maintaining current instance levels", "Manual scaling", "Scheduled scaling", "Predictive scaling"],
    answer: 0,
    explanation: "Maintaining current instance levels monitors health and replaces unhealthy instances to keep the desired capacity."
  },
  {
    question: "An internal app must always have three EC2 instances; when one becomes unhealthy, a replacement is launched. Which scaling method is this?",
    choices: ["Dynamic scaling", "Maintaining current instance levels", "Scheduled scaling", "Predictive scaling"],
    answer: 1,
    explanation: "Replacing unhealthy instances to keep a constant count is maintaining current instance levels."
  },
  {
    question: "A system administrator directly increases the desired capacity from three to five instances before performance testing. Which scaling method is this?",
    choices: ["Scheduled scaling", "Dynamic scaling", "Manual scaling", "Predictive scaling"],
    answer: 2,
    explanation: "Directly modifying the group's capacity settings is manual scaling."
  },
  {
    question: "Which scaling method adjusts capacity based on specified dates and times and suits predictable schedules?",
    choices: ["Dynamic scaling", "Predictive scaling", "Manual scaling", "Scheduled scaling"],
    answer: 3,
    explanation: "Scheduled scaling adjusts capacity at specified dates and times."
  },
  {
    question: "An organization increases capacity before business hours and decreases it after employees finish work. Which scaling method is this?",
    choices: ["Scheduled scaling", "Dynamic scaling", "Predictive scaling", "Manual scaling"],
    answer: 0,
    explanation: "Adjusting capacity at set times for a known schedule is scheduled scaling."
  },
  {
    question: "Which scaling method automatically adjusts capacity in response to changes in monitored metrics using scaling policies?",
    choices: ["Scheduled scaling", "Dynamic scaling", "Manual scaling", "Maintaining current levels"],
    answer: 1,
    explanation: "Dynamic scaling responds to monitored metrics using scaling policies."
  },
  {
    question: "An online shopping platform experiences an UNEXPECTED increase in customer traffic, and instances are launched when utilization meets configured conditions. Which scaling method is this?",
    choices: ["Scheduled scaling", "Predictive scaling", "Dynamic scaling", "Manual scaling"],
    answer: 2,
    explanation: "Responding to unexpected metric changes with scaling policies is dynamic scaling."
  },
  {
    question: "Which scaling method analyzes historical workload data to forecast future capacity and launch instances before anticipated demand?",
    choices: ["Dynamic scaling", "Manual scaling", "Scheduled scaling", "Predictive scaling"],
    answer: 3,
    explanation: "Predictive scaling forecasts demand from historical data and prepares capacity in advance."
  },
  {
    question: "An online food delivery platform consistently sees more traffic at lunch and dinner, and capacity is prepared in advance based on historical patterns. Which scaling method is this?",
    choices: ["Predictive scaling", "Manual scaling", "Simple scaling", "Maintaining current levels"],
    answer: 0,
    explanation: "Forecasting recurring peaks from history is predictive scaling."
  },
  {
    question: "Which scaling methods can work together to handle both anticipated and unexpected changes in demand?",
    choices: [
      "Manual and scheduled scaling",
      "Predictive and dynamic scaling",
      "Maintaining current levels and manual scaling",
      "Vertical and simple scaling"
    ],
    answer: 1,
    explanation: "Predictive scaling handles anticipated demand; dynamic scaling handles unexpected changes."
  },
  // ---------- Dynamic scaling policies ----------
  {
    question: "How many types of dynamic scaling policies does Amazon EC2 Auto Scaling support?",
    choices: ["Two (2)", "Four (4)", "Three (3)", "Five (5)"],
    answer: 2,
    explanation: "Three: target tracking, step, and simple scaling."
  },
  {
    question: "Which dynamic scaling policy adjusts capacity to keep a monitored metric close to a specified target value?",
    choices: ["Step scaling", "Simple scaling", "Scheduled scaling", "Target tracking scaling"],
    answer: 3,
    explanation: "Target tracking keeps a metric near a target value, e.g., average CPU at about 50%."
  },
  {
    question: "An ASG automatically adjusts its capacity to keep average CPU utilization at approximately 50%. Which policy is this?",
    choices: ["Target tracking scaling", "Step scaling", "Simple scaling", "Predictive scaling"],
    answer: 0,
    explanation: "Maintaining a metric near a target value (50% CPU) is target tracking."
  },
  {
    question: "Which dynamic scaling policy adjusts capacity by different amounts depending on how far a metric breaches an alarm threshold?",
    choices: ["Simple scaling", "Step scaling", "Target tracking scaling", "Manual scaling"],
    answer: 1,
    explanation: "Step scaling varies the adjustment with the size of the threshold breach."
  },
  {
    question: "Higher CPU utilization results in a greater number of additional instances being launched. Which policy is this?",
    choices: ["Target tracking scaling", "Simple scaling", "Step scaling", "Scheduled scaling"],
    answer: 2,
    explanation: "Larger breaches leading to larger adjustments is step scaling."
  },
  {
    question: "Which dynamic scaling policy performs a predefined adjustment when an alarm condition is met and observes a cooldown period between scaling activities?",
    choices: ["Step scaling", "Target tracking scaling", "Predictive scaling", "Simple scaling"],
    answer: 3,
    explanation: "Simple scaling makes a predefined adjustment and waits a cooldown period."
  },
  {
    question: "An ASG launches exactly one additional instance whenever CPU exceeds a threshold, then waits a cooldown period. Which policy is this?",
    choices: ["Simple scaling", "Step scaling", "Target tracking scaling", "Scheduled scaling"],
    answer: 0,
    explanation: "A single predefined adjustment followed by a cooldown is simple scaling."
  },
  {
    question: "Which dynamic scaling policy does AWS recommend for most workloads with suitable utilization metrics?",
    choices: ["Simple scaling", "Target tracking scaling", "Step scaling", "Manual scaling"],
    answer: 1,
    explanation: "AWS recommends target tracking for most workloads; step scaling gives more control over the adjustment size."
  },
  {
    question: "Which dynamic scaling policy provides greater control over the amount of capacity adjustment?",
    choices: ["Target tracking scaling", "Simple scaling", "Step scaling", "Predictive scaling"],
    answer: 2,
    explanation: "Step scaling provides greater control over how much capacity is adjusted."
  },
  // ---------- Integration scenario ----------
  {
    question: "In the integrated enrollment scenario, which scaling policy type and load balancer are used?",
    choices: [
      "Target tracking; Network Load Balancer",
      "Simple scaling; Gateway Load Balancer",
      "Predictive scaling; Classic Load Balancer",
      "Step scaling; Application Load Balancer"
    ],
    answer: 3,
    explanation: "The scenario uses step scaling with an Application Load Balancer."
  },
  {
    question: "In the integrated enrollment scenario, what is the scale-out condition and action?",
    choices: [
      "Average CPU exceeds 70% for a five-minute evaluation period; launch one instance",
      "Average CPU exceeds 80% for three periods; send SNS notification",
      "Average CPU below 30% for three periods; terminate one instance",
      "Average CPU exceeds 50%; launch three instances"
    ],
    answer: 0,
    explanation: "Scale out when average CPU > 70% for a five-minute period, launching one additional instance."
  },
  {
    question: "In the integrated enrollment scenario, what is the scale-in condition and action?",
    choices: [
      "Average CPU above 70% for five minutes; launch one instance",
      "Average CPU below 30% for three straight 5-minute periods; terminate one",
      "Average CPU below 50% for one minute; terminate all of the instances",
      "HealthyHostCount drops to zero for a period; reboot every instance"
    ],
    answer: 1,
    explanation: "Scale in when average CPU stays below 30% for three consecutive five-minute periods, terminating one instance."
  },
  {
    question: "In the integrated enrollment scenario, which metric is monitored?",
    choices: [
      "NetworkIn of a single instance",
      "RequestCount of the load balancer",
      "Average CPU utilization of the Auto Scaling group",
      "Successful registrations per minute"
    ],
    answer: 2,
    explanation: "The monitored metric is the average CPU utilization of the Auto Scaling group."
  },
  {
    question: "In the integrated scale-out process, what happens right after the CloudWatch alarm triggers the scaling policy?",
    choices: [
      "ELB deletes the target group and creates a new one for the group",
      "CloudWatch stops monitoring until the new instance becomes healthy",
      "The new instance receives traffic before any health checks are run",
      "Auto Scaling raises desired capacity and launches from the launch template"
    ],
    answer: 3,
    explanation: "Step 4: Auto Scaling raises desired capacity and launches an instance from the associated launch template."
  },
  {
    question: "After launching a new instance in the integrated scenario, what does EC2 Auto Scaling do next?",
    choices: [
      "Registers the instance with the load balancer's target group",
      "Sends the new instance to another Region for redundancy",
      "Deletes the launch template so it cannot be reused",
      "Changes the instance type of the new instance to a larger one"
    ],
    answer: 0,
    explanation: "Step 5: Auto Scaling registers the new instance with the target group."
  },
  {
    question: "When does Elastic Load Balancing begin directing traffic to the newly launched instance?",
    choices: [
      "Immediately at launch, before any checks",
      "Once health checks show the instance is healthy",
      "Only after a manual approval",
      "Only after the next scale-in"
    ],
    answer: 1,
    explanation: "Step 6: ELB performs health checks and sends traffic once the instance is healthy."
  },
  {
    question: "What is the correct order of the integrated scale-out process?",
    choices: [
      "Launch instance → alarm triggers policy → register → monitor CPU → health-check and send traffic",
      "Register → monitor CPU → launch instance → alarm triggers policy → health-check and send traffic",
      "Monitor CPU → alarm triggers policy → launch instance → register → health-check and send traffic",
      "Alarm triggers policy → register → monitor CPU → health-check and send traffic → launch instance"
    ],
    answer: 2,
    explanation: "Distribute → monitor → detect/trigger → adjust capacity → register → distribute to new capacity → continue monitoring."
  },
  {
    question: "During scale-in in the integrated scenario, what does EC2 Auto Scaling do?",
    choices: [
      "Launches a new instance and reboots the load balancer to apply changes",
      "Increases the desired capacity and registers an extra instance",
      "Stops CloudWatch monitoring until demand increases again",
      "Reduces desired capacity, deregisters the chosen instance, and terminates it"
    ],
    answer: 3,
    explanation: "Scale-in reduces desired capacity, deregisters the instance from the target group, and terminates it; healthy ones keep serving."
  },
  {
    question: "From the knowledge check: when does a CloudWatch alarm trigger a configured action?",
    choices: [
      "When its state changes, e.g., entering ALARM after the metric meets the condition",
      "Every five minutes on a fixed schedule, regardless of the metric's value",
      "Only when an administrator manually clicks a button in the console",
      "Only while the alarm remains in the INSUFFICIENT_DATA state"
    ],
    answer: 0,
    explanation: "An alarm initiates configured actions based on changes in its alarm state, e.g., entering ALARM."
  },
  {
    question: "Which service in the integrated architecture performs health checks before sending traffic to a target?",
    choices: ["Amazon CloudWatch", "Elastic Load Balancing", "Amazon SNS", "Amazon EventBridge"],
    answer: 1,
    explanation: "ELB distributes traffic and checks target health; CloudWatch monitors metrics; Auto Scaling adjusts capacity."
  }
]);
