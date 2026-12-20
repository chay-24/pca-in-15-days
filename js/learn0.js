// Domains, the official exam guide outline, and the 15-day plan.
window.DOMAINS = [
 {id:'d1', n:1, name:'Design and plan a cloud solution', full:'Designing and planning a cloud solution architecture', w:25, c:'var(--graphite)',
  intro:'The biggest part. You read what a business needs and choose the right Google Cloud pieces: compute, storage, databases, network, AI, and a plan to move there.',
  guide:[
   ['1.1 Designing a cloud solution infrastructure that meets business requirements',['Business use cases and product strategy','Identifying functional and non-functional requirements','Business continuity plan','Cost optimization','Supporting the application design','Integration patterns with external systems','Movement of data','Design decision trade-offs','Workload disposition strategies (e.g., build, buy, modify, or deprecate)','Success measurements (e.g., KPI, ROI, and metrics)','Security and compliance','Observability']],
   ['1.2 Designing a cloud solution infrastructure that meets technical requirements',['Familiarity with the Google Cloud Well-Architected Framework','High availability and fail-over design','Flexibility of cloud resources','Scalability to meet growth requirements','Performance and latency','Gemini Cloud Assist','Backup and recovery']],
   ['1.3 Designing network, storage, and compute resources',['Integration with on-premises/multicloud environments','Google Cloud AI and machine learning solutions (e.g., Gemini LLMs, Agent Builder, Model Garden, Gemini models, and AI Hypercomputer)','Cloud-native networking (e.g., VPC, peering, firewalls, load balancers, routing, container networking, shared VPC, and Private Service Connect)','Choosing data processing solutions','Choosing appropriate storage types (e.g., object, file, and databases)','Mapping compute needs to platform products (e.g., GKE, Cloud Run, and Cloud Run functions)','Choosing compute resources (e.g., spot VMs, custom machine types, and specialized workload)']],
   ['1.4 Creating a migration plan (i.e., documents and architectural diagrams)',['Integrating solutions with existing systems','Assessing and migrating systems and data to support the solution (e.g., Google Cloud Migration Center)','Using migration methodologies, workload testing, network planning, and dependency planning','Determining software license implications and financial impact']],
   ['1.5 Envisioning future solution improvements',['Cloud and technology improvements','Evolution of business needs','Cloud-first design approach']]
  ]},
 {id:'d2', n:2, name:'Manage and provision the infrastructure', full:'Managing and provisioning a cloud solution infrastructure', w:17.5, c:'var(--sage)',
  intro:'How you actually set things up: networks that reach your office and other clouds, storage settings, VMs and Kubernetes, and machine learning platforms.',
  guide:[
   ['2.1 Configuring network topologies',['Extending to on-premises environments (hybrid networking)','Extending to a multicloud environment that may include Google Cloud-to-Google Cloud communication','Security protection (e.g. intrusion protection, access control, and firewalls)','VPC design and load balancing (e.g., access to cloud, internet, and cloud adjacent services)']],
   ['2.2 Configuring individual storage systems',['Data storage allocation','Data processing and compute provisioning','Security and access management','Configuration for data transfer and latency','Data retention and data lifecycle management','Data growth planning','Data protection (e.g., backup and recovery)']],
   ['2.3 Configuring compute systems',['Compute resource provisioning','Compute volatility configuration (spot vs. standard)','Cloud-native network configuration for compute resources (e.g., Compute Engine, GKE, serverless networking, and Google Cloud VMware Engine)','Infrastructure orchestration, resource configuration, and patch management','Container orchestration','Serverless computing']],
   ['2.4 Leveraging Gemini Enterprise Agent Platform for end-to-end ML workflows',['Using Agent Platform Pipelines to automate and orchestrate the ML lifecycle','Preparing for Agent Platform data integration','Using AI Hypercomputer (e.g., AI Hypercomputer, Cloud Run functions, and Agent Platform for ML/AI workloads; integrating GPUs and TPUs in ML model training and serving; optimizing for different consumption models; and running large-scale AI model trainings)']],
   ['2.5 Configuring prebuilt solutions or APIs with Agent Platform',['Differentiating between the Google AI APIs (e.g., Search, Conversation, Vision, Image, Video, and Audio)','Integrating Gemini Enterprise features (AI Agents and NotebookLM) to enhance workflows','Integrating AI models from Model Garden into the solution']]
  ]},
 {id:'d3', n:3, name:'Design for security and compliance', full:'Designing for security and compliance', w:17.5, c:'var(--brick)',
  intro:'Who can do what (IAM), how data is locked (keys), how to stop data leaks, safe remote access, safe AI, and laws like health and child privacy.',
  guide:[
   ['3.1 Designing for security',['Identity and Access Management (IAM)','Resource hierarchy (organizations, folders, and projects)','Data security (key management, encryption, secret management)','Separation of duties','Security controls (e.g., auditing, VPC Service Controls, context aware access, organization policy, and hierarchical firewall policy)','Managing customer-managed encryption keys with Cloud KMS','Secure remote access (e.g., Identity-Aware Proxy, service account impersonation, Chrome Enterprise Premium, and Workload Identity Federation)','Securing software supply chain','Securing AI (e.g., Model Armor, Sensitive Data Protection, and secure model deployment)']],
   ['3.2 Designing for compliance',['Legislation and regulation (e.g., health record privacy, children’s privacy, data privacy, ownership, and data sovereignty)','Commercial (e.g., sensitive data such as credit card information handling and PII)','Industry certifications (e.g., SOC 2)','Audits (including logs)']]
  ]},
 {id:'d4', n:4, name:'Analyze and improve processes', full:'Analyzing and optimizing technical and business processes', w:15, c:'var(--ochre)',
  intro:'How teams build and ship software (CI/CD, testing, finding root causes, disaster recovery) and how the business side works (people, change, money).',
  guide:[
   ['4.1 Analyzing and defining technical processes',['Software development lifecycle (SDLC)','Continuous integration/continuous deployment','Troubleshooting/root cause analysis best practices','Testing and validation of software and infrastructure','Service catalog and provisioning','Disaster recovery']],
   ['4.2 Analyzing and defining business processes',['Stakeholder management (e.g., influencing and facilitation)','Change management','Team assessment/skills readiness','Decision-making processes','Customer success management','Cost optimization/resource optimization (CapEx/OpEx)','Business continuity']]
  ]},
 {id:'d5', n:5, name:'Manage the implementation', full:'Managing implementation', w:12.5, c:'var(--plum)',
  intro:'Helping developers and operators deploy well: APIs with Apigee, tests, migration tools, and the tools you use to talk to Google Cloud (gcloud, Terraform, emulators).',
  guide:[
   ['5.1 Advising development and operation teams to ensure the successful deployment of the solution',['Application and infrastructure deployment','API management best practices (e.g., Apigee)','Testing frameworks (load/unit/integration)','Data and system migration and management tooling','Gemini Cloud Assist']],
   ['5.2 Interacting with Google Cloud programmatically',['Cloud Shell Editor, Cloud Code, and Cloud Shell Terminal','Google Cloud SDKs (e.g., gcloud, gsutil, and bq)','Cloud Emulators (e.g., Bigtable, Spanner, Pub/Sub, and Firestore)','Infrastructure as Code (e.g., IaC and Terraform)','Accessing Google API best practices','Google API client libraries']]
  ]},
 {id:'d6', n:6, name:'Ensure operations excellence', full:'Ensuring solution and operations excellence', w:12.5, c:'var(--pine)',
  intro:'Keeping things running well after launch: monitoring, logs, alerts, safe releases, support, quality checks and reliability tests.',
  guide:[
   ['6.1 Understanding the principles and recommendations of the operational excellence pillar of the Google Cloud Well-Architected Framework',[]],
   ['6.2 Familiarity with Google Cloud Observability solutions',['Monitoring and logging','Profiling and benchmarking','Alerting strategies']],
   ['6.3 Deployment and release management',[]],
   ['6.4 Assisting with the support of deployed solutions',[]],
   ['6.5 Evaluating quality control measures',[]],
   ['6.6 Ensuring the reliability of solutions in production (e.g., chaos engineering, penetration testing, and load testing)',[]]
  ]}
];

// 15-day plan. c = line colour, ls = lessons to read, q = quiz filter to practise.
window.PLAN = [
 {t:'Exam basics and how architects think', c:'var(--graphite)', ls:['d1-exam','d1-waf','d1-req'], q:'d1', tip:'Learn the exam style first. Every answer must match the business need.'},
 {t:'High availability and disaster recovery', c:'var(--graphite)', ls:['d1-ha','d1-dr'], q:'d1', tip:'Learn RTO and RPO by heart. They show up a lot.'},
 {t:'Resource hierarchy and IAM', c:'var(--brick)', ls:['d3-hier','d3-iam','d3-sa','d3-ident'], q:'d3', tip:'Least privilege and groups. Never use service account keys if you can avoid it.'},
 {t:'Compute: VMs, GKE, Cloud Run', c:'var(--graphite)', ls:['d1-compute','d1-vm','d2-compute','d2-gke'], q:'d2', tip:'Use the "Pick a service" compute tree after reading.'},
 {t:'Storage', c:'var(--graphite)', ls:['d1-storage','d2-storage'], q:'d1', tip:'Know the 4 storage classes and their minimum days: 0, 30, 90, 365.'},
 {t:'Databases', c:'var(--graphite)', ls:['d1-db'], q:'d1', tip:'Spanner = global SQL. Bigtable = huge, fast, time series. BigQuery = analytics.'},
 {t:'Networking basics', c:'var(--sage)', ls:['d1-net','d2-topo'], q:'d2', tip:'VPC peering is not transitive. Shared VPC = one network, many projects.'},
 {t:'Hybrid networks and load balancers', c:'var(--sage)', ls:['d2-hybrid','d2-lb'], q:'d2', tip:'Interconnect for big, steady, private traffic. HA VPN for quick and cheap.'},
 {t:'Data, analytics and migration', c:'var(--graphite)', ls:['d1-data','d1-mig','d1-future'], q:'d1', tip:'Pub/Sub then Dataflow then BigQuery is the classic pipeline.'},
 {t:'AI and machine learning', c:'var(--sage)', ls:['d1-ai','d2-mlops','d2-aiapis','d3-ai'], q:'d2', tip:'Know which AI API does what. The case studies use a lot of gen AI.'},
 {t:'Security and compliance', c:'var(--brick)', ls:['d3-keys','d3-perim','d3-remote','d3-supply','d3-comp','d3-audit'], q:'d3', tip:'VPC Service Controls stop data from leaving. CMEK lets you control keys.'},
 {t:'DevOps, APIs and tools', c:'var(--plum)', ls:['d4-sdlc','d4-deploy','d4-test','d5-adv','d5-api','d5-tools'], q:'d5', tip:'Canary = small slice first. Blue/green = two copies, switch at once.'},
 {t:'Operations, SRE, people and cost', c:'var(--pine)', ls:['d6-opex','d6-obs','d6-sre','d6-rel','d4-biz','d4-cost'], q:'d6', tip:'SLI is the measure, SLO is the goal, SLA is the promise with a penalty.'},
 {t:'The 4 case studies', c:'var(--ochre)', ls:[], q:'case', tip:'Read each case, then do the case questions in the quiz.', go:'cases'},
 {t:'Mock exam and cheat sheet', c:'var(--ink)', ls:[], q:'mock', tip:'Do a full 50-question mock with the timer. Then read the cheat sheet and rest well.', go:'quiz', x:true}
];
