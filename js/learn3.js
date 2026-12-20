// Section 2 lessons
window.L = window.L || {};
L.d2 = (L.d2 || []).concat([
{id:'d2-topo', t:'Network designs: Shared VPC, peering, PSC, NCC', h:`
<h4>Shared VPC — one network, many projects</h4>
<svg class="dg" viewBox="0 0 360 170" role="img" aria-label="A host project owns the shared VPC network. Service projects A and B put their VMs into its subnets.">
<rect x="10" y="10" width="340" height="70" rx="12" fill="none" stroke="var(--sage)" stroke-width="3"/>
<text x="24" y="32" font-size="14" font-weight="700">Host project (network team)</text>
<text x="24" y="54" font-size="13">Shared VPC: subnets, firewall,</text><text x="24" y="70" font-size="13">routes, VPN/Interconnect</text>
<rect x="20" y="110" width="150" height="50" rx="10" fill="var(--soft)" stroke="var(--graphite)" stroke-width="2"/><text x="95" y="132" font-size="13" text-anchor="middle" font-weight="700">Service project A</text><text x="95" y="150" font-size="13" text-anchor="middle">app team VMs</text>
<rect x="190" y="110" width="150" height="50" rx="10" fill="var(--soft)" stroke="var(--graphite)" stroke-width="2"/><text x="265" y="132" font-size="13" text-anchor="middle" font-weight="700">Service project B</text><text x="265" y="150" font-size="13" text-anchor="middle">app team GKE</text>
<line x1="95" y1="110" x2="95" y2="80" stroke="var(--mute)" stroke-width="2"/><line x1="265" y1="110" x2="265" y2="80" stroke="var(--mute)" stroke-width="2"/>
</svg>
<ul><li>A central network team controls the network in the <b>host project</b>. App teams in <b>service projects</b> only create VMs/clusters in allowed subnets (role: Compute Network User).</li>
<li>All in the <b>same organization</b>. Great for separation of duties and central security.</li></ul>
<h4>VPC Network Peering — connect two VPCs</h4>
<ul><li>Private traffic between two VPCs (even in different projects or organizations). Low latency, no VPN.</li>
<li><b>Not transitive:</b> if A peers with B and B with C, A can <b>not</b> reach C.</li>
<li>IP ranges must <b>not overlap</b>.</li></ul>
<h4>Private Service Connect (PSC)</h4>
<ul><li>Gives a service a <b>private IP inside your VPC</b>. Works for Google APIs and for services published by another VPC (a "producer").</li>
<li>Works even if IP ranges overlap; one-way (consumer → producer). Great for SaaS and for sharing a service with many teams.</li></ul>
<h4>Network Connectivity Center (NCC)</h4>
<ul><li>A <b>hub-and-spoke</b> manager. Spokes = VPCs, VPN tunnels, Interconnects, router appliances. Connects sites and VPCs through Google's network. Useful for many offices/plants (KnightMotives!).</li></ul>
<h4>Multicloud and Google-to-Google</h4>
<ul><li><b>Cross-Cloud Interconnect:</b> a dedicated physical link from Google Cloud to AWS, Azure, Oracle Cloud or Alibaba.</li>
<li>HA VPN can also connect to another cloud's VPN.</li>
<li>Google Cloud to Google Cloud: Shared VPC, peering, PSC, NCC, or HA VPN between VPCs.</li></ul>
<h4>Security protection on the network</h4>
<ul><li>Firewall rules and hierarchical firewall policies; Cloud NGFW with intrusion prevention (IPS); Cloud IDS (intrusion detection).</li>
<li><b>Cloud Armor</b> in front of external load balancers: DDoS protection, WAF (OWASP Top 10 like SQL injection, XSS), IP and country rules, rate limits, bot management.</li>
<li><b>Packet Mirroring</b> copies traffic to security tools.</li></ul>
<div class="key"><b>Remember</b>Many projects + central network control → Shared VPC. Two separate VPCs → peering (not transitive). Publish a service privately or overlapping IPs → Private Service Connect.</div>`},

{id:'d2-hybrid', t:'Hybrid connectivity: VPN and Interconnect', h:`
<svg class="dg" viewBox="0 0 360 160" role="img" aria-label="Your data centre connects to Google Cloud VPC by three ways: HA VPN over the internet, Partner Interconnect through a service provider, Dedicated Interconnect by a direct cable.">
<rect x="6" y="40" width="96" height="80" rx="10" fill="var(--soft)" stroke="var(--mute)" stroke-width="2"/><text x="54" y="76" font-size="13" text-anchor="middle" font-weight="700">Your data</text><text x="54" y="93" font-size="13" text-anchor="middle" font-weight="700">centre</text>
<rect x="258" y="40" width="96" height="80" rx="10" fill="var(--soft)" stroke="var(--graphite)" stroke-width="2"/><text x="306" y="76" font-size="13" text-anchor="middle" font-weight="700">Google</text><text x="306" y="93" font-size="13" text-anchor="middle" font-weight="700">Cloud VPC</text>
<line x1="102" y1="52" x2="258" y2="52" stroke="var(--ochre)" stroke-width="4" stroke-dasharray="7 5"/><text x="180" y="44" font-size="13" text-anchor="middle">HA VPN (internet, encrypted)</text>
<line x1="102" y1="82" x2="258" y2="82" stroke="var(--sage)" stroke-width="5"/><text x="180" y="76" font-size="13" text-anchor="middle">Partner Interconnect</text>
<line x1="102" y1="112" x2="258" y2="112" stroke="var(--graphite)" stroke-width="7"/><text x="180" y="105" font-size="13" text-anchor="middle">Dedicated Interconnect</text>
<text x="180" y="145" font-size="13" text-anchor="middle" class="m">Cloud Router uses BGP to share routes</text>
</svg>
<div class="tw"><table class="stack"><thead><tr><th>Option</th><th>Speed</th><th>Uptime SLA</th><th>Use when</th></tr></thead><tbody>
<tr><td><b>HA VPN</b></td><td>Up to ~3 Gbps per tunnel</td><td>99.99% (2 interfaces, correct setup)</td><td>Fast to set up, cheap, encrypted, low traffic, backup link</td></tr>
<tr><td><b>Partner Interconnect</b></td><td>50 Mbps – 50 Gbps</td><td>99.9% or 99.99%</td><td>Private link through a provider; you are not near a Google location, or need smaller speeds</td></tr>
<tr><td><b>Dedicated Interconnect</b></td><td>10 or 100 Gbps circuits (400 Gbps too)</td><td>99.9% or 99.99%</td><td>Large, steady traffic; you can reach a Google colocation facility</td></tr>
<tr><td><b>Cross-Cloud Interconnect</b></td><td>10 / 100 Gbps</td><td>99.9% or 99.99%</td><td>Private link to another cloud</td></tr>
</tbody></table></div>
<ul><li><b>Interconnect traffic is private but not encrypted</b> by default. Add <b>MACsec</b> or <b>HA VPN over Interconnect</b> if encryption is required.</li>
<li>Interconnect <b>99.99%</b> = 4 connections, 2 in each of 2 metro areas. <b>99.9%</b> = 2 connections in one metro, in different edge availability domains.</li>
<li>Egress cost over Interconnect is lower than over the internet — saves money for big data flows.</li>
<li>Use <b>HA VPN as a backup</b> for Interconnect.</li>
<li><b>Direct Peering / Carrier Peering:</b> connect to Google's public services (like Workspace), not to your VPC. Rarely the answer for VPC access.</li></ul>
<h4>DNS in hybrid</h4>
<ul><li><b>Cloud DNS</b> private zones for internal names. <b>Forwarding zones</b> send queries to on-prem DNS; <b>inbound server policy</b> lets on-prem ask Cloud DNS.</li></ul>
<div class="key"><b>Remember</b>"Secure and high-performance connection" with big data (EHR, Altostrat) → Dedicated Interconnect (+ VPN backup or MACsec for encryption). "Quick, low cost, encrypted" → HA VPN.</div>`},

{id:'d2-lb', t:'Load balancers, CDN and DNS', h:`
<p>Ask three questions: <b>Outside users or inside?</b> <b>HTTP(S) or other TCP/UDP?</b> <b>One region or global?</b></p>
<div class="tw"><table class="stack"><thead><tr><th>Load balancer</th><th>Layer / traffic</th><th>Scope</th><th>Typical use</th></tr></thead><tbody>
<tr><td><b>Global external Application LB</b></td><td>L7 HTTP/HTTPS</td><td>Global, one anycast IP</td><td>Websites and APIs for users worldwide; Cloud CDN; Cloud Armor; URL-based routing</td></tr>
<tr><td><b>Regional external Application LB</b></td><td>L7 HTTP/HTTPS</td><td>One region</td><td>Keep traffic in one region (data laws)</td></tr>
<tr><td><b>Internal Application LB</b></td><td>L7 HTTP/HTTPS</td><td>Regional or cross-region</td><td>Microservices inside your VPC</td></tr>
<tr><td><b>External proxy Network LB</b></td><td>L4 TCP (with SSL offload)</td><td>Global</td><td>Non-HTTP TCP apps worldwide</td></tr>
<tr><td><b>External passthrough Network LB</b></td><td>L4 TCP/UDP</td><td>Regional</td><td>UDP (games, VoIP); keep the client IP</td></tr>
<tr><td><b>Internal passthrough Network LB</b></td><td>L4 TCP/UDP</td><td>Regional</td><td>Internal TCP/UDP, e.g., to database proxies or appliances</td></tr>
</tbody></table></div>
<ul><li><b>Cloud CDN:</b> caches content at Google's edge, close to users. Works with the external Application LB. Faster pages, less backend load.</li>
<li><b>Cloud Armor:</b> security policy on the external LB (DDoS, WAF, geo-blocking).</li>
<li><b>Managed SSL certificates</b> (Certificate Manager) on the LB.</li>
<li><b>Health checks</b> stop traffic to unhealthy backends.</li>
<li>Backends can be MIGs, GKE (via NEGs), Cloud Run (serverless NEG), buckets, or on-prem (hybrid NEG).</li>
<li><b>Cloud DNS:</b> 100% uptime SLA, public and private zones, DNSSEC; routing policies (geo, weighted, failover).</li></ul>
<div class="key"><b>Remember</b>Global web app + HTTPS + CDN + WAF → Global external Application Load Balancer with Cloud CDN and Cloud Armor. UDP → passthrough Network LB.</div>`},

{id:'d2-storage', t:'Setting up storage systems well', h:`
<p>Section 2.2 lists seven things. Here is what each means in practice.</p>
<div class="tw"><table class="stack"><thead><tr><th>Guide item</th><th>What to do</th></tr></thead><tbody>
<tr><td>Data storage allocation</td><td>Pick the right type (object/block/file/DB), size, and location (region near users and compute).</td></tr>
<tr><td>Data processing and compute provisioning</td><td>Keep compute and data in the same region to cut latency and network cost.</td></tr>
<tr><td>Security and access management</td><td>IAM roles (e.g., Storage Object Viewer), uniform bucket-level access, public access prevention, CMEK, VPC Service Controls, signed URLs for outsiders.</td></tr>
<tr><td>Data transfer and latency</td><td>Cloud CDN for downloads, multi-region for global reads, parallel composite uploads for big files, Storage Transfer Service, Interconnect for big hybrid flows.</td></tr>
<tr><td>Retention and lifecycle</td><td>Lifecycle rules, Autoclass, retention policies + Bucket Lock, object holds, log bucket retention.</td></tr>
<tr><td>Data growth planning</td><td>Choose services that scale (Cloud Storage, BigQuery, Spanner, Bigtable). Watch quotas; Cloud SQL max 64 TB; Filestore tiers.</td></tr>
<tr><td>Data protection</td><td>Versioning, soft delete, snapshots, backups, Backup and DR Service, cross-region copies, test restores.</td></tr>
</tbody></table></div>
<h4>Useful Cloud Storage roles</h4>
<ul><li><b>Storage Object Viewer</b> — read objects. <b>Storage Object Creator</b> — upload only (cannot read or delete). <b>Storage Object Admin</b> — full control of objects. <b>Storage Admin</b> — buckets and objects.</li></ul>
<div class="trap"><b>Exam trap</b><br>Making a bucket public to share one file with a partner is wrong. Use a <b>signed URL</b> (time-limited) or give IAM access to their Google identity.</div>`},

{id:'d2-compute', t:'Setting up compute: VMs, patching, serverless', h:`
<ul><li><b>Provisioning:</b> instance templates + managed instance groups; images (custom images for a golden build); startup scripts; metadata.</li>
<li><b>Spot vs standard ("volatility"):</b> Spot for jobs that can be interrupted; standard for always-on. You can mix: a base of standard VMs + extra Spot VMs for bursts. In GKE, use a Spot node pool for batch pods.</li>
<li><b>OS patch management:</b> <b>VM Manager</b> (OS patch management, OS inventory, OS policies) patches fleets of VMs on a schedule and reports compliance.</li>
<li><b>OS Login:</b> manage SSH access with IAM instead of SSH keys in metadata. Recommended.</li>
<li><b>Infrastructure orchestration:</b> Terraform (or Infrastructure Manager) builds the same environment every time; Config Connector manages Google Cloud resources from Kubernetes.</li></ul>
<h4>Networking for compute</h4>
<div class="tw"><table class="stack"><thead><tr><th>Compute</th><th>Networking notes</th></tr></thead><tbody>
<tr><td>Compute Engine</td><td>Internal IP in a subnet; external IP optional (avoid it); multiple NICs for appliances; network tags / service accounts for firewall.</td></tr>
<tr><td>GKE</td><td>VPC-native (alias IPs), private nodes, authorized networks for the control plane, network policies between pods, Gateway API for load balancing.</td></tr>
<tr><td>Serverless (Cloud Run, functions)</td><td>Direct VPC egress / VPC connector to reach private resources; ingress settings (internal only or via load balancer); serverless NEG behind a load balancer.</td></tr>
<tr><td>Google Cloud VMware Engine</td><td>Private cloud connects to your VPC through private services access; keep VMware networking (NSX).</td></tr>
</tbody></table></div>
<h4>Serverless computing</h4>
<ul><li><b>Cloud Run:</b> set min instances to avoid cold starts; max instances to cap cost; concurrency (many requests per instance); traffic splitting between revisions; CPU always allocated for background work.</li>
<li><b>Cloud Run functions:</b> triggered by HTTP, Pub/Sub, Cloud Storage, Eventarc events.</li></ul>`},

{id:'d2-gke', t:'Containers and GKE (Kubernetes)', h:`
<p><b>Kubernetes</b> runs and heals containers for you. <b>GKE</b> is Google's managed Kubernetes.</p>
<div class="nest" style="--c:var(--sage)"><b>GKE cluster</b>
<div class="row"><div class="nest" style="--c:var(--graphite)"><b>Control plane</b>Google runs it (API server, scheduler)</div>
<div class="nest" style="--c:var(--ochre)"><b>Node pools</b>VMs that run your pods. Different machine types per pool (CPU, GPU, Spot).</div></div></div>
<ul><li><b>Autopilot</b> (recommended for most): Google manages nodes, security and scaling; you pay for pod resources. <b>Standard</b>: you manage nodes; more control (special kernels, node settings).</li>
<li><b>Regional cluster:</b> control plane and nodes in 3 zones — survives a zone failure. <b>Zonal</b> is cheaper but less available.</li>
<li><b>Scaling:</b> Horizontal Pod Autoscaler (more pods), Vertical Pod Autoscaler (bigger pods), Cluster Autoscaler (more nodes), node auto-provisioning.</li>
<li><b>Workload Identity Federation for GKE:</b> pods act as a Google service account without keys. Recommended.</li>
<li><b>Release channels</b> (Rapid, Regular, Stable) for automatic upgrades; maintenance windows.</li>
<li><b>Fleets (GKE Enterprise features):</b> manage many clusters (cloud, on-prem, other clouds) the same way: Config Sync (GitOps), Policy Controller, Cloud Service Mesh, multi-cluster Gateway. This is the answer for "consistent management of container environments across on-prem and cloud" (EHR and Altostrat!).</li>
<li><b>Google Distributed Cloud</b> runs GKE on your own servers (data centre or edge).</li>
<li><b>Artifact Registry</b> stores container images; <b>Binary Authorization</b> only allows signed images.</li></ul>
<div class="key"><b>Remember</b>"Many Kubernetes clusters in different places, managed one way" → GKE fleets (GKE Enterprise) + Config Sync. "Run Kubernetes with the least ops" → GKE Autopilot.</div>`},

{id:'d2-mlops', t:'ML workflows: Agent Platform pipelines and AI Hypercomputer', h:`
<p>Section 2.4. Remember: <b>Agent Platform</b> = the new name of <b>Vertex AI</b>.</p>
<h4>The ML life cycle</h4>
<div class="flow">
<div style="--c:var(--graphite)">Data<small>BigQuery, Cloud Storage, Feature Store</small></div>
<div style="--c:var(--sage)">Train / tune<small>AutoML, custom, GPUs/TPUs</small></div>
<div style="--c:var(--ochre)">Evaluate<small>metrics, Gen AI evaluation</small></div>
<div style="--c:var(--plum)">Register<small>Model Registry</small></div>
<div style="--c:var(--brick)">Deploy<small>Endpoints, batch prediction</small></div>
<div style="--c:var(--pine)">Monitor<small>drift, skew</small></div>
</div>
<ul><li><b>Agent Platform Pipelines</b> (Vertex AI Pipelines): automate all the steps above as one repeatable pipeline (based on Kubeflow Pipelines or TFX). This is <b>MLOps</b>: retrain automatically when data changes.</li>
<li><b>Data integration:</b> read training data from BigQuery and Cloud Storage; <b>Feature Store</b> serves the same features for training and prediction; datasets and labelling; Dataflow to prepare data.</li>
<li><b>Workbench</b>: managed Jupyter notebooks. <b>Experiments</b>: track runs. <b>Model Monitoring</b>: alert when live data drifts.</li></ul>
<h4>AI Hypercomputer</h4>
<ul><li><b>Hardware:</b> <b>TPUs</b> (Google's AI chips; great for large training with JAX/TensorFlow/PyTorch) and <b>NVIDIA GPUs</b> (A3/A4 VMs). Fast networking and storage (Parallelstore, Managed Lustre, Cloud Storage FUSE).</li>
<li><b>Where to run:</b> Agent Platform training jobs, <b>GKE</b> (large distributed training and serving), Compute Engine, <b>Cloud Run with GPUs</b> (serverless inference), Cloud Run functions (light AI glue tasks).</li>
<li><b>Consumption models</b> (how you pay):
<ul><li><b>On-demand:</b> pay as you go, no promise.</li>
<li><b>Spot:</b> cheapest; can be stopped — use checkpoints.</li>
<li><b>Committed use discounts / reservations:</b> steady long use; capacity guaranteed.</li>
<li><b>Dynamic Workload Scheduler:</b> <i>Flex-start</i> (job starts when GPUs/TPUs are free, cheaper) or <i>Calendar mode</i> (book capacity for set dates).</li></ul></li></ul>
<div class="key"><b>Remember</b>Repeatable ML steps → Pipelines. Huge training → TPUs/GPUs via AI Hypercomputer on GKE or Agent Platform. Interruptible training → Spot + checkpoints.</div>`},

{id:'d2-aiapis', t:'Prebuilt AI APIs, Gemini Enterprise and Model Garden', h:`
<p>Section 2.5: know which ready-made AI does what.</p>
<div class="tw"><table class="stack"><thead><tr><th>Area</th><th>Service</th><th>Does</th></tr></thead><tbody>
<tr><td>Search</td><td><b>Vertex AI Search</b> (in Agent Builder / AI Applications); <b>Vertex AI Search for commerce</b> (Discovery AI)</td><td>Google-quality search and recommendations over your own website, documents or product catalog</td></tr>
<tr><td>Conversation</td><td><b>Conversational Agents</b> (Dialogflow CX), <b>Customer Engagement Suite</b> (Contact Center AI)</td><td>Chatbots and voice bots; virtual agents in call centres; agent assist; replace old IVR menus</td></tr>
<tr><td>Vision</td><td><b>Cloud Vision API</b></td><td>Labels, text (OCR), logos, faces, landmarks, <b>SafeSearch</b> (adult/violent content)</td></tr>
<tr><td>Image</td><td><b>Imagen</b> (in Model Garden)</td><td>Create and edit images: variations, backgrounds, inpainting, text in images</td></tr>
<tr><td>Video</td><td><b>Video Intelligence API</b>; <b>Veo</b></td><td>Find labels, shots, objects, text, explicit content in video / generate video</td></tr>
<tr><td>Audio</td><td><b>Speech-to-Text</b> (Chirp), <b>Text-to-Speech</b></td><td>Transcribe audio, captions / natural voices</td></tr>
<tr><td>Language</td><td><b>Natural Language API</b>, <b>Translation API</b></td><td>Sentiment, entities, categories / translate text</td></tr>
<tr><td>Documents</td><td><b>Document AI</b></td><td>Pull fields out of forms, invoices, IDs</td></tr>
<tr><td>Anything</td><td><b>Gemini</b></td><td>One multimodal model can summarise, describe, extract, classify text, images, audio and video</td></tr>
</tbody></table></div>
<h4>Gemini Enterprise features</h4>
<ul><li><b>AI agents</b> for employees: ready-made and custom agents that search company data and do tasks (e.g., write a report, answer HR questions).</li>
<li><b>NotebookLM (Enterprise):</b> upload documents; get summaries, answers with citations, audio overviews. Good for research and training.</li></ul>
<h4>Model Garden</h4>
<ul><li>Pick a model (Gemini, Imagen, Gemma, Llama, Claude, and others), test it, tune it, deploy it to an endpoint, call it from your app with an API.</li>
<li>Choose by task, cost, speed, and size. Smaller models are cheaper and faster for simple tasks.</li></ul>
<div class="key"><b>Remember</b>Detect bad images → Vision SafeSearch. Bad video → Video Intelligence explicit content. Product search by natural language → Vertex AI Search for commerce. Call centre bot → Conversational Agents. Image variations → Imagen.</div>`}
]);
