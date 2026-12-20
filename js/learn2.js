// Section 1 lessons, part 2
window.L = window.L || {};
L.d1 = (L.d1 || []).concat([
{id:'d1-storage', t:'Storage types: object, block, file', h:`
<div class="grid3">
<div class="nest" style="--c:var(--graphite)"><b>Object — Cloud Storage</b>Files of any size in "buckets". Photos, videos, backups, data lakes. Reached by URL/API.</div>
<div class="nest" style="--c:var(--sage)"><b>Block — Persistent Disk / Hyperdisk</b>A hard disk for a VM. Boot disks, databases on VMs.</div>
<div class="nest" style="--c:var(--ochre)"><b>File — Filestore</b>A shared folder (NFS) many VMs or GKE pods use at once.</div>
</div>
<h4>Cloud Storage classes (same speed, different price)</h4>
<div class="hbars">
<div class="hb"><span><b>Standard</b></span><div><i style="width:100%;--c:var(--graphite)"></i><em>Hot data, used often. No minimum days.</em></div></div>
<div class="hb"><span><b>Nearline</b></span><div><i style="width:70%;--c:var(--sage)"></i><em>About once a month. Minimum 30 days.</em></div></div>
<div class="hb"><span><b>Coldline</b></span><div><i style="width:45%;--c:var(--ochre)"></i><em>About once a quarter. Minimum 90 days.</em></div></div>
<div class="hb"><span><b>Archive</b></span><div><i style="width:20%;--c:var(--brick)"></i><em>Less than once a year. Minimum 365 days.</em></div></div>
</div>
<p>Colder = cheaper to store but costs more to read. All classes read data in milliseconds (no waiting like tape).</p>
<ul>
<li><b>Lifecycle rules:</b> move objects to a colder class after N days, or delete them. Example: Standard → Nearline at 30 days → Archive at 365 days.</li>
<li><b>Autoclass:</b> Google moves each object to the right class by how often it is used. Great when you don't know the pattern (Altostrat media!).</li>
<li><b>Location:</b> region (cheapest, near compute), dual-region (two named regions, HA), multi-region (US, EU, ASIA; content for many users).</li>
<li><b>Versioning</b> keeps old copies. <b>Soft delete</b> lets you restore deleted objects for a time.</li>
<li><b>Retention policy + Bucket Lock:</b> objects cannot be deleted before N years (WORM — for legal/compliance).</li>
<li><b>Signed URLs:</b> give someone without a Google account time-limited access to one object.</li>
<li><b>Uniform bucket-level access:</b> use IAM only (no per-object ACLs). Recommended. <b>Public access prevention</b> stops public buckets.</li>
</ul>
<h4>Disks for VMs</h4>
<ul><li><b>Persistent Disk:</b> standard (HDD, cheap), balanced (SSD, most common), SSD (faster). Zonal or <b>regional</b> (copied to two zones for HA).</li>
<li><b>Hyperdisk:</b> newer; you set speed (IOPS/throughput) separately from size.</li>
<li><b>Local SSD:</b> very fast but data is <b>lost</b> when the VM stops. Only for temp/cache.</li></ul>
<h4>File storage</h4>
<ul><li><b>Filestore:</b> managed NFS. Basic, Zonal, Regional (HA), Enterprise tiers.</li>
<li><b>NetApp Volumes:</b> NFS and SMB (Windows shares), enterprise features.</li>
<li><b>Parallelstore / Managed Lustre:</b> very fast parallel file systems for HPC and AI training.</li></ul>
<div class="key"><b>Remember</b>Minimum days: Standard 0, Nearline 30, Coldline 90, Archive 365. Deleting early still charges the minimum.</div>`},

{id:'d1-db', t:'Databases: choose the right one', h:`
<div class="tw"><table class="stack"><thead><tr><th>Database</th><th>Type</th><th>Pick it when</th></tr></thead><tbody>
<tr><td><b>Cloud SQL</b></td><td>Relational: MySQL, PostgreSQL, SQL Server</td><td>Normal app database, lift-and-shift of these engines, one region, up to 64 TB</td></tr>
<tr><td><b>AlloyDB</b></td><td>Relational, PostgreSQL-compatible</td><td>Need much faster PostgreSQL; mixed transactions + analytics; AI/vector search</td></tr>
<tr><td><b>Spanner</b></td><td>Relational, global, scales without limit</td><td>Global users, strong consistency everywhere, huge scale, 99.999% uptime</td></tr>
<tr><td><b>Firestore</b></td><td>NoSQL documents</td><td>Mobile and web apps, user profiles, real-time sync, offline support, serverless</td></tr>
<tr><td><b>Bigtable</b></td><td>NoSQL wide-column</td><td>Huge data (TB–PB), very fast reads/writes: IoT, time series, ad tech, finance ticks. HBase API.</td></tr>
<tr><td><b>Memorystore</b></td><td>In-memory: Redis, Valkey, Memcached</td><td>Cache, sessions, leaderboards; sub-millisecond</td></tr>
<tr><td><b>BigQuery</b></td><td>Analytics data warehouse</td><td>SQL over huge data for reports, dashboards, BI, ML. Not for app transactions.</td></tr>
</tbody></table></div>
<h4>Cloud SQL in more detail</h4>
<ul><li><b>HA</b> = regional instance: primary in one zone, <b>standby</b> in another zone, data copied synchronously. Auto failover.</li>
<li><b>Read replicas</b> spread read traffic (copy is a little behind). <b>Cross-region replica</b> = DR; you can promote it.</li>
<li>Automatic backups and point-in-time recovery. Scales up (bigger machine), not out for writes.</li>
<li>Connect safely with private IP or the Cloud SQL Auth Proxy / connectors.</li></ul>
<h4>Spanner in more detail</h4>
<ul><li>Relational with SQL, joins and ACID transactions, but <b>scales horizontally</b> by adding nodes.</li>
<li>Regional: 99.99%. Multi-region: <b>99.999%</b>. External (strong) consistency worldwide.</li>
<li>Pick a good primary key (avoid always-increasing keys — causes hotspots).</li></ul>
<h4>Bigtable in more detail</h4>
<ul><li>Needs lots of data to shine (about 1 TB+). Single-digit millisecond latency.</li>
<li>Only one index: the <b>row key</b>. Design it well (e.g., deviceId#timestamp). No joins, no SQL-style transactions across rows.</li>
<li>Add nodes to scale. Replication between clusters for HA.</li></ul>
<h4>BigQuery in more detail</h4>
<ul><li>Serverless; you only write SQL. Pay per data scanned (on-demand) or buy slots (editions).</li>
<li><b>Partition</b> tables (by date) and <b>cluster</b> them to scan less data → cheaper, faster.</li>
<li>Streaming inserts for real-time; BigQuery ML trains models with SQL; BI Engine speeds dashboards.</li>
<li>BigQuery Omni queries data in AWS and Azure. Analytics Hub shares datasets safely.</li></ul>
<div class="key"><b>Remember</b>Global + relational + strong consistency → Spanner. Massive time series → Bigtable. Analytics → BigQuery. Normal MySQL/PostgreSQL/SQL Server → Cloud SQL. Mobile app data → Firestore.</div>
<div class="trap"><b>Exam trap</b><br>BigQuery is not a database for a shopping cart. Bigtable is not for small data or complex SQL. Cloud SQL does not scale writes worldwide.</div>`},

{id:'d1-data', t:'Data processing and analytics', h:`
<p>Data moves through steps: <b>ingest → process → store → analyse</b>.</p>
<div class="flow">
<div style="--c:var(--graphite)">Pub/Sub<small>Ingest events</small></div>
<div style="--c:var(--sage)">Dataflow<small>Clean and transform</small></div>
<div style="--c:var(--ochre)">BigQuery<small>Store and query</small></div>
<div style="--c:var(--brick)">Looker<small>Dashboards</small></div>
</div>
<div class="tw"><table class="stack"><thead><tr><th>Service</th><th>What it does (simple)</th></tr></thead><tbody>
<tr><td><b>Pub/Sub</b></td><td>A message post office. Senders publish; receivers subscribe. Decouples systems, absorbs spikes. Keeps messages up to 31 days. At-least-once delivery (exactly-once option).</td></tr>
<tr><td><b>Dataflow</b></td><td>Serverless data processing using Apache Beam. Same code for <b>stream and batch</b>. Autoscaling. Windowing for late data.</td></tr>
<tr><td><b>Dataproc</b></td><td>Managed Hadoop and Spark. Best for <b>existing</b> Spark/Hadoop jobs. Clusters start in about 90 seconds; delete them after the job (ephemeral). Dataproc Serverless also exists.</td></tr>
<tr><td><b>Cloud Data Fusion</b></td><td>Drag-and-drop ETL pipelines, no code. Many connectors.</td></tr>
<tr><td><b>Cloud Composer</b></td><td>Managed Apache Airflow. Runs and schedules multi-step workflows (DAGs) across many services.</td></tr>
<tr><td><b>Workflows</b></td><td>Light serverless orchestration of API/HTTP calls and services.</td></tr>
<tr><td><b>Eventarc</b></td><td>Routes events (a file uploaded, an audit log) to Cloud Run or functions.</td></tr>
<tr><td><b>Datastream</b></td><td>Change data capture (CDC): copies changes from MySQL, PostgreSQL, Oracle, SQL Server into BigQuery in near real time.</td></tr>
<tr><td><b>Dataplex</b></td><td>Data governance: catalog, data quality, lineage across lakes and warehouses.</td></tr>
<tr><td><b>Looker / Looker Studio</b></td><td>BI dashboards and reports on BigQuery and others.</td></tr>
<tr><td><b>Cloud Scheduler / Cloud Tasks</b></td><td>Cron jobs in the cloud / queue of tasks to run later with retries.</td></tr>
</tbody></table></div>
<div class="key"><b>Remember</b>IoT or clickstream in real time → Pub/Sub + Dataflow + BigQuery (or Bigtable for fast lookups). Existing Spark → Dataproc. No-code ETL → Data Fusion. Orchestrate many steps → Composer.</div>`},

{id:'d1-net', t:'Cloud networking basics: VPC, subnets, firewall', h:`
<ul>
<li><b>VPC network</b> = your private network in Google Cloud. A VPC is <b>global</b>: one VPC can have subnets in many regions.</li>
<li><b>Subnet</b> = an IP range in <b>one region</b>. Can span all zones of that region.</li>
<li><b>Auto mode</b> VPC makes a subnet in every region (fine for tests). <b>Custom mode</b> = you choose (use this for production; avoid IP overlap).</li>
<li><b>Routes</b> tell traffic where to go. <b>Cloud Router</b> exchanges routes using BGP with your office (for VPN/Interconnect).</li>
</ul>
<h4>Firewall rules</h4>
<ul><li>Default: <b>deny all incoming</b>, <b>allow all outgoing</b>.</li>
<li>Rules apply to VMs by <b>network tag</b> or <b>service account</b> (service account is more secure).</li>
<li>Priority 0–65535: <b>lower number wins</b>.</li>
<li><b>Hierarchical firewall policies</b> at organization or folder level apply to all projects below (central security team control).</li>
<li><b>Cloud NGFW</b> (Next Generation Firewall) adds intrusion prevention (IPS), FQDN and geo rules.</li></ul>
<h4>Reaching things without public IPs</h4>
<div class="tw"><table class="stack"><thead><tr><th>Need</th><th>Use</th></tr></thead><tbody>
<tr><td>Private VM must download updates from the internet</td><td><b>Cloud NAT</b> (outbound only, no inbound)</td></tr>
<tr><td>Private VM must reach Google APIs (Cloud Storage, BigQuery)</td><td><b>Private Google Access</b> on the subnet</td></tr>
<tr><td>Private endpoint (your own internal IP) for Google APIs or another team's/company's service</td><td><b>Private Service Connect</b></td></tr>
<tr><td>Admins SSH to VMs with no public IP</td><td><b>Identity-Aware Proxy (IAP) TCP forwarding</b></td></tr>
<tr><td>Serverless (Cloud Run) must reach VMs/DBs in a VPC</td><td><b>Direct VPC egress</b> or Serverless VPC Access connector</td></tr>
</tbody></table></div>
<h4>Container networking (GKE)</h4>
<ul><li><b>VPC-native clusters</b> give pods real VPC IPs (alias IP ranges). Plan IP ranges big enough for pods and services.</li>
<li><b>Private clusters:</b> nodes have no public IPs.</li>
<li>Expose apps with a Service, and Ingress or the <b>Gateway API</b> (creates Google load balancers).</li></ul>
<div class="key"><b>Remember</b>VPC is global, subnet is regional, VM is zonal. Firewall: deny in, allow out, lower number wins.</div>`},

{id:'d1-ai', t:'AI and ML on Google Cloud (the big picture)', h:`
<p>The newest exam guide puts much more weight on AI. Note the name change: <b>Vertex AI</b> is now called <b>Gemini Enterprise Agent Platform</b> ("Agent Platform") in the guide. Older material says Vertex AI — it is the same platform.</p>
<div class="nest" style="--c:var(--sage)"><b>Layers, from easiest to most control</b>
<div class="flow" style="margin:6px 0">
<div style="--c:var(--graphite)">Ready AI APIs<small>Vision, Speech, Translation…</small></div>
<div style="--c:var(--sage)">Gemini models + agents<small>Prompt, ground, build agents</small></div>
<div style="--c:var(--ochre)">Tune / AutoML<small>Your data, little code</small></div>
<div style="--c:var(--brick)">Custom training<small>Your own model, GPUs/TPUs</small></div>
</div></div>
<div class="tw"><table class="stack"><thead><tr><th>Name</th><th>What it is</th></tr></thead><tbody>
<tr><td><b>Gemini models</b></td><td>Google's large language models (LLMs). Multimodal: understand text, images, audio, video, code. Good for summaries, chat, extraction, descriptions.</td></tr>
<tr><td><b>Agent Platform (Vertex AI)</b></td><td>One platform for the whole ML life: data, training, tuning, evaluation, deployment (endpoints), monitoring, pipelines.</td></tr>
<tr><td><b>Model Garden</b></td><td>A library of 200+ models: Google (Gemini, Imagen, Veo, Chirp), partner models, and open models (Gemma, Llama). Deploy with a few clicks.</td></tr>
<tr><td><b>Agent Builder</b></td><td>Tools to build AI agents: Agent Development Kit (ADK), Agent Engine (runs agents), search and grounding on your data (RAG), tool use.</td></tr>
<tr><td><b>AI Hypercomputer</b></td><td>Google's AI supercomputer system: TPUs and GPUs, fast networks, storage, software (JAX, PyTorch), and flexible ways to pay.</td></tr>
<tr><td><b>Gemini Enterprise</b></td><td>An AI workspace for employees: ready AI agents, company-wide search, and <b>NotebookLM</b> (upload documents, ask questions, get summaries).</td></tr>
</tbody></table></div>
<h4>Gen AI words to know</h4>
<ul>
<li><b>Prompt:</b> the instruction you give the model.</li>
<li><b>Grounding / RAG</b> (retrieval-augmented generation): give the model facts from your own data or Google Search so answers are correct and fresh. Reduces "hallucinations" (made-up answers).</li>
<li><b>Fine-tuning:</b> train a model a bit more on your examples to change its style or skill.</li>
<li><b>Embeddings + vector search:</b> turn text/images into numbers to find "similar" items. Used for recommendations and semantic search.</li>
<li><b>Agent:</b> an AI that can plan and use tools (call APIs) to finish a task.</li>
<li><b>Human-in-the-loop (HITL):</b> a person reviews AI output before it goes live (Cymbal case!).</li>
</ul>
<div class="key"><b>Remember</b>Pick the simplest layer that works: a ready API or Gemini prompt before custom training. Less work, faster, cheaper.</div>`},

{id:'d1-mig', t:'Making a migration plan', h:`
<h4>Google's 4 migration phases</h4>
<div class="flow">
<div style="--c:var(--graphite)">1. Assess<small>List apps, find dependencies, TCO</small></div>
<div style="--c:var(--sage)">2. Plan<small>Landing zone: org, IAM, network</small></div>
<div style="--c:var(--ochre)">3. Deploy<small>Move workloads</small></div>
<div style="--c:var(--brick)">4. Optimize<small>Make it cheaper, better</small></div>
</div>
<h4>Migration types</h4>
<div class="tw"><table class="stack"><thead><tr><th>Type</th><th>Simple meaning</th><th>Speed / benefit</th></tr></thead><tbody>
<tr><td><b>Rehost</b> (lift and shift)</td><td>Move as is to VMs</td><td>Fastest; least cloud benefit</td></tr>
<tr><td><b>Replatform</b> (lift and optimize / improve and move)</td><td>Small changes, e.g., database to Cloud SQL, app to containers</td><td>Medium</td></tr>
<tr><td><b>Refactor / rebuild</b> (rip and replace)</td><td>Rewrite as cloud-native</td><td>Slowest; most benefit</td></tr>
<tr><td><b>Repurchase</b></td><td>Switch to SaaS</td><td>—</td></tr>
<tr><td><b>Retire / Retain</b></td><td>Turn off / keep on-premises for now</td><td>—</td></tr>
</tbody></table></div>
<p>Start with <b>easy, low-risk apps</b> first (few dependencies, not business-critical). Learn, then move harder ones.</p>
<h4>Tools</h4>
<div class="tw"><table class="stack"><thead><tr><th>Need</th><th>Tool</th></tr></thead><tbody>
<tr><td>Discover servers, map dependencies, cost estimate (TCO)</td><td><b>Migration Center</b></td></tr>
<tr><td>Move VMs (VMware, AWS, Azure, physical) to Compute Engine</td><td><b>Migrate to Virtual Machines</b></td></tr>
<tr><td>Turn VMs into containers for GKE / Cloud Run</td><td><b>Migrate to Containers</b></td></tr>
<tr><td>Move VMware as is</td><td><b>Google Cloud VMware Engine</b></td></tr>
<tr><td>Move MySQL, PostgreSQL, SQL Server, Oracle with little downtime</td><td><b>Database Migration Service</b></td></tr>
<tr><td>Copy data from other clouds, URLs, on-prem, or between buckets</td><td><b>Storage Transfer Service</b></td></tr>
<tr><td>Huge data, slow network (would take weeks)</td><td><b>Transfer Appliance</b> (a physical box you ship)</td></tr>
<tr><td>SaaS data (Google Ads, S3, Teradata, Redshift) into BigQuery</td><td><b>BigQuery Data Transfer Service</b></td></tr>
<tr><td>Small/medium file copies by command</td><td><code>gcloud storage cp</code> (older: gsutil)</td></tr>
</tbody></table></div>
<p><b>Transfer time idea:</b> 100 TB over a 1 Gbps link takes about 12 days. 1 PB over 10 Gbps takes about 12 days. If it takes more than about a week, think Transfer Appliance.</p>
<h4>Network, testing and dependency planning</h4>
<ul><li>Set up hybrid connectivity (VPN/Interconnect) early; plan IP ranges so they don't overlap with on-prem.</li>
<li>Map dependencies: apps that talk a lot move together (latency!).</li>
<li>Test: functional tests, load tests, then a pilot, then cut over. Keep a rollback plan.</li></ul>
<h4>Licences and money</h4>
<ul><li><b>Bring your own licence (BYOL):</b> some licences need dedicated hardware → <b>sole-tenant nodes</b>.</li>
<li><b>Pay-as-you-go licences</b> (premium images like Windows Server, SQL Server, RHEL) are added to the VM price.</li>
<li>Think about contract end dates, lease ends (EHR's data-centre lease!), double running costs during migration.</li></ul>
<div class="key"><b>Remember</b>Deadline coming (lease ending) → lift and shift first, modernize later.</div>`},

{id:'d1-future', t:'Future improvements and Gemini Cloud Assist', h:`
<h4>Design for tomorrow</h4>
<ul><li><b>Cloud-first:</b> for new work, start with managed and serverless services. Use VMs only when needed.</li>
<li><b>Keep it loose:</b> microservices, APIs and Pub/Sub let you change one part without breaking others.</li>
<li><b>Keep up with tech:</b> new machine types, new AI models, new managed services may be cheaper or better. Review the design often.</li>
<li><b>Business changes:</b> new countries (data laws, latency), more users (scale), new products. Leave room: IP ranges, quotas, modular design.</li>
<li>Use <b>Recommender / Active Assist</b> to find idle resources, rightsizing, and security improvements.</li></ul>
<h4>Gemini Cloud Assist</h4>
<p>An AI helper inside the Google Cloud console. It appears in the guide three times (sections 1.2 and 5.1), so know what it does:</p>
<ul><li><b>Design:</b> describe an app in plain words and get an architecture (with Application Design Center) and Terraform.</li>
<li><b>Operate and troubleshoot:</b> explain errors and logs; run <b>investigations</b> to find the root cause of an issue.</li>
<li><b>Optimize:</b> find cost savings and performance improvements.</li>
<li><b>Help with commands:</b> generate gcloud commands, queries and config.</li></ul>
<div class="key"><b>Remember</b>Gemini Cloud Assist = AI that helps <b>you</b> design, run and fix Google Cloud. Gemini Code Assist = AI that helps developers write code.</div>`}
]);
