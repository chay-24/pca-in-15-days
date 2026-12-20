// One-page review for the last day.
window.CHEAT = `
<p class="mute">Read this the night before and the morning of the exam.</p>
<h3 style="--c:var(--graphite)">Numbers to remember</h3>
<div class="kv">
<div>99.9% / 99.99% / 99.999%</div><div>43.8 min / 4.4 min / 26 s of downtime a month</div>
<div>Storage minimum days</div><div>Standard 0 · Nearline 30 · Coldline 90 · Archive 365</div>
<div>Spot VM discount</div><div>60–91%, 30 seconds warning</div>
<div>Committed use</div><div>1 or 3 years</div>
<div>Cloud SQL max storage</div><div>64 TB</div>
<div>Spanner SLA</div><div>99.99% regional · 99.999% multi-region</div>
<div>Pub/Sub message retention</div><div>Up to 31 days</div>
<div>HA VPN</div><div>99.99% SLA · ~3 Gbps per tunnel</div>
<div>Partner Interconnect</div><div>50 Mbps – 50 Gbps</div>
<div>Dedicated Interconnect</div><div>10 or 100 Gbps circuits · 99.99% = 4 links in 2 metros</div>
<div>Admin Activity audit logs</div><div>Always on · 400 days</div>
<div>_Default log bucket</div><div>30 days (changeable)</div>
<div>Firewall priority</div><div>0–65535 · lower number wins · default deny in, allow out</div>
<div>Error budget</div><div>100% − SLO</div>
<div>Exam</div><div>2 hours · 50–60 questions · 2 case studies (20–30%) · pass/fail</div>
</div>

<h3 style="--c:var(--sage)">If you see this → think this</h3>
<div class="kv">
<div>Least operational overhead</div><div>Serverless / managed (Cloud Run, BigQuery, Autopilot)</div>
<div>Lift and shift, no code change</div><div>Compute Engine · Migrate to Virtual Machines</div>
<div>VMware, keep tools</div><div>Google Cloud VMware Engine</div>
<div>Licence per physical core</div><div>Sole-tenant nodes</div>
<div>Interruptible batch, cheapest</div><div>Spot VMs</div>
<div>Stateless containers, scale to zero</div><div>Cloud Run</div>
<div>React to a file upload / message</div><div>Cloud Run functions + Eventarc</div>
<div>Kubernetes everywhere, one management</div><div>GKE fleets (GKE Enterprise) + Google Distributed Cloud</div>
<div>Global SQL, strong consistency</div><div>Spanner</div>
<div>IoT / time series / huge low-latency</div><div>Bigtable</div>
<div>Analytics / data warehouse</div><div>BigQuery</div>
<div>MySQL / PostgreSQL / SQL Server</div><div>Cloud SQL (fast PostgreSQL → AlloyDB)</div>
<div>Mobile app data, offline sync</div><div>Firestore</div>
<div>Cache / sessions</div><div>Memorystore</div>
<div>Shared NFS</div><div>Filestore</div>
<div>Unknown access pattern for objects</div><div>Cloud Storage Autoclass</div>
<div>Keep for 7 years, no deletes</div><div>Retention policy + Bucket Lock (Archive class)</div>
<div>Share one file with outsider</div><div>Signed URL</div>
<div>Event ingestion, decouple</div><div>Pub/Sub</div>
<div>Stream + batch processing</div><div>Dataflow</div>
<div>Existing Spark / Hadoop</div><div>Dataproc</div>
<div>No-code ETL</div><div>Cloud Data Fusion</div>
<div>Orchestrate many steps (Airflow)</div><div>Cloud Composer</div>
<div>DB changes to BigQuery live</div><div>Datastream</div>
<div>Discover and assess servers</div><div>Migration Center</div>
<div>Move a database, little downtime</div><div>Database Migration Service</div>
<div>Petabytes, slow network</div><div>Transfer Appliance</div>
<div>Data from S3 / Azure / URLs</div><div>Storage Transfer Service</div>
<div>Quick, cheap, encrypted hybrid link</div><div>HA VPN</div>
<div>Big, steady, private hybrid link</div><div>Dedicated Interconnect (+ VPN backup)</div>
<div>Link to AWS / Azure</div><div>Cross-Cloud Interconnect</div>
<div>Many projects, central network team</div><div>Shared VPC</div>
<div>Two VPCs privately</div><div>VPC peering (not transitive)</div>
<div>Private endpoint / overlapping IPs</div><div>Private Service Connect</div>
<div>Private VM needs internet out</div><div>Cloud NAT</div>
<div>Private VM needs Google APIs</div><div>Private Google Access</div>
<div>Many sites, hub and spoke</div><div>Network Connectivity Center</div>
<div>Global HTTPS app</div><div>Global external Application LB + Cloud CDN + Cloud Armor</div>
<div>UDP / keep client IP</div><div>Passthrough Network LB</div>
<div>DDoS, SQL injection, geo-block</div><div>Cloud Armor</div>
<div>Stop data exfiltration</div><div>VPC Service Controls</div>
<div>Control / rotate / revoke keys</div><div>CMEK (Cloud KMS) · hardware → Cloud HSM · outside Google → Cloud EKM</div>
<div>Store passwords and API keys</div><div>Secret Manager</div>
<div>Find / mask PII, credit cards</div><div>Sensitive Data Protection</div>
<div>Prompt injection, harmful LLM output</div><div>Model Armor</div>
<div>Access internal app without VPN</div><div>Identity-Aware Proxy</div>
<div>SSH with no public IP</div><div>IAP TCP forwarding</div>
<div>CI/CD from GitHub, no keys</div><div>Workload Identity Federation</div>
<div>Active Directory users</div><div>GCDS + SAML SSO</div>
<div>Only trusted images deploy</div><div>Binary Authorization</div>
<div>Allowed regions only</div><div>Org policy: resource locations</div>
<div>Security dashboard, threats</div><div>Security Command Center</div>
<div>Health data</div><div>HIPAA + BAA</div>
<div>EU personal data</div><div>GDPR + EU regions + Assured Workloads</div>
<div>Partner APIs, quotas, portal, monetize</div><div>Apigee</div>
<div>Same environment every time</div><div>Terraform (Infrastructure Manager)</div>
<div>Test Pub/Sub / Spanner locally</div><div>Emulators</div>
<div>Small % of users try new version</div><div>Canary</div>
<div>Instant rollback</div><div>Blue/green</div>
<div>Cost by team</div><div>Labels + billing export to BigQuery</div>
<div>Slow request across services</div><div>Cloud Trace</div>
<div>Which code burns CPU</div><div>Cloud Profiler</div>
<div>Keep Prometheus, less work</div><div>Managed Service for Prometheus</div>
<div>Alerts ignored by email</div><div>Alerting policies → PagerDuty / Slack / SMS, SLO burn-rate alerts</div>
<div>Summarise audio / video / text</div><div>Gemini (Agent Platform)</div>
<div>Product image variations</div><div>Imagen</div>
<div>Unsafe images / video</div><div>Vision SafeSearch / Video Intelligence</div>
<div>Natural-language product search</div><div>Vertex AI Search for commerce</div>
<div>Call-centre / IVR bot</div><div>Conversational Agents + Customer Engagement Suite</div>
<div>Automate ML lifecycle</div><div>Agent Platform Pipelines</div>
<div>Huge model training</div><div>AI Hypercomputer: TPUs / GPUs on GKE or Agent Platform</div>
<div>Employee document Q&amp;A</div><div>Gemini Enterprise · NotebookLM</div>
<div>AI helps design / troubleshoot Cloud</div><div>Gemini Cloud Assist</div>
</div>

<h3 style="--c:var(--brick)">Rules Google always likes</h3>
<ul>
<li>Least privilege. Roles to groups. Predefined roles before custom. No basic roles in production.</li>
<li>No service account keys if anything else works.</li>
<li>Managed services over self-managed. Automation over manual work.</li>
<li>Infrastructure as Code, CI/CD, small safe releases.</li>
<li>Multi-zone for HA; multi-region for DR or global users.</li>
<li>Test your DR plan. Write blameless postmortems.</li>
<li>Encrypt everywhere; private IPs; no public buckets.</li>
<li>Simplest service that meets <b>all</b> requirements.</li>
</ul>

<h3 style="--c:var(--ochre)">Exam day</h3>
<ul>
<li>Online exam: clean desk, ID ready, webcam, quiet room; check your computer the day before.</li>
<li>About 2 minutes per question. Mark hard ones and come back.</li>
<li>Read the last sentence first. Underline the need: cost, speed, security, least effort.</li>
<li>For case questions, check the case's business and technical requirements before choosing.</li>
<li>"Choose two" means exactly two. Never leave a question blank.</li>
<li>Sleep well. A rested brain beats one more hour of reading.</li>
</ul>`;
