// Section 1 lessons, part 1
window.L = window.L || {};
L.d1 = (L.d1 || []).concat([
{id:'d1-exam', t:'How the exam works and how to answer', h:`
<p>The exam does not ask you to remember small facts. It gives you a <b>story</b> (a company and a problem) and asks you to <b>choose the best design</b>. Many answers will "work". Only one is the <b>best</b> for that story.</p>
<h4>The exam in numbers</h4>
<ul><li>2 hours, 50 to 60 questions. That is about 2 minutes per question.</li>
<li>Question types: pick one answer, or pick two or three answers ("Choose two").</li>
<li>2 case studies. 20–30% of questions are about them. The case text is shown on screen.</li>
<li>Online from home or at a test centre. English or Japanese. $200. Valid 2 years.</li>
<li>Google suggests 3+ years of IT experience and 1+ year with Google Cloud. But it is not required.</li></ul>
<h4>A simple way to answer every question</h4>
<div class="flow">
<div style="--c:var(--graphite)">1. Read the last line<small>What do they really ask?</small></div>
<div style="--c:var(--sage)">2. Find the key words<small>cheapest, fastest, least work, global, secure</small></div>
<div style="--c:var(--brick)">3. Cross out wrong ones<small>breaks a rule or need</small></div>
<div style="--c:var(--ochre)">4. Pick the Google way<small>managed, simple, secure</small></div>
</div>
<h4>Key words and what they usually mean</h4>
<div class="tw"><table class="stack"><thead><tr><th>If the question says…</th><th>Lean towards…</th></tr></thead><tbody>
<tr><td>"least operational overhead", "minimal management"</td><td>Managed or serverless (Cloud Run, BigQuery, GKE Autopilot, Cloud SQL)</td></tr>
<tr><td>"lift and shift", "no code changes", "quickly"</td><td>Compute Engine VMs, Migrate to Virtual Machines, VMware Engine</td></tr>
<tr><td>"cost-effective", "minimize cost"</td><td>Spot VMs, autoscaling, right storage class, committed use discounts</td></tr>
<tr><td>"globally consistent", "worldwide SQL"</td><td>Spanner</td></tr>
<tr><td>"existing Hadoop/Spark jobs"</td><td>Dataproc</td></tr>
<tr><td>"stream and batch", "Apache Beam"</td><td>Dataflow</td></tr>
<tr><td>"Google-recommended practice"</td><td>Least privilege, groups not users, no service account keys, Infrastructure as Code</td></tr>
</tbody></table></div>
<div class="trap"><b>Exam trap</b><br>An answer can be technically true but too much work, too costly, or less secure. Always pick the one that meets <b>all</b> the needs with the <b>least effort</b>.</div>
<div class="key"><b>Remember</b>You can mark questions for review. Answer every question; there is no penalty for a wrong guess.</div>`},

{id:'d1-waf', t:'The Well-Architected Framework (6 pillars)', h:`
<p>The official guide says this framework is a <b>key requirement</b>. It is Google's list of good habits for building on the cloud. Think of it as six "pillars" that hold up a house.</p>
<div class="grid3">
<div class="nest" style="--c:var(--pine)"><b>1. Operational excellence</b>Run things well: automation, monitoring, small safe changes, learn from incidents.</div>
<div class="nest" style="--c:var(--brick)"><b>2. Security, privacy and compliance</b>Least privilege, encryption, zero trust, follow the law.</div>
<div class="nest" style="--c:var(--graphite)"><b>3. Reliability</b>Stay up. Use many zones, plan for failure, test recovery.</div>
<div class="nest" style="--c:var(--plum)"><b>4. Cost optimization</b>Pay only for what you need. Watch spend. Right-size.</div>
<div class="nest" style="--c:var(--ochre)"><b>5. Performance optimization</b>Fast and scalable. Choose the right resources and place them near users.</div>
<div class="nest" style="--c:var(--sage)"><b>6. Sustainability</b>Use less energy: pick low-carbon regions, avoid idle resources.</div>
</div>
<h4>Ideas from each pillar that appear in questions</h4>
<ul>
<li><b>Operational excellence:</b> Infrastructure as Code, CI/CD, observability, SLOs, blameless postmortems, automate toil.</li>
<li><b>Security:</b> defense in depth, least privilege, separation of duties, shift-left security, encrypt at rest and in transit.</li>
<li><b>Reliability:</b> define SLOs, remove single points of failure, graceful degradation, test disaster recovery.</li>
<li><b>Cost:</b> labels for cost tracking, budgets and alerts, committed use discounts, delete idle resources.</li>
<li><b>Performance:</b> autoscaling, caching (Cloud CDN, Memorystore), put resources close to users.</li>
<li><b>Sustainability:</b> the region picker shows a "low CO₂" leaf icon; serverless avoids idle machines.</li>
</ul>
<div class="key"><b>Remember</b>When two answers both work, the one that follows these pillars better (more automated, more secure, more reliable, cheaper) is the right one.</div>`},

{id:'d1-req', t:'Business and technical requirements', h:`
<p>An architect first listens. What does the business want? Then turns that into technical choices.</p>
<h4>Functional vs non-functional</h4>
<div class="grid2">
<div class="nest" style="--c:var(--graphite)"><b>Functional = what it does</b>"Customers can order online." "Upload a video and get a summary."</div>
<div class="nest" style="--c:var(--sage)"><b>Non-functional = how well it does it</b>Speed, uptime (99.9%), security, cost, scale, where data lives.</div>
</div>
<h4>Words for money</h4>
<ul>
<li><b>CapEx</b> (capital expense): big money up front, like buying servers. Old data-centre way.</li>
<li><b>OpEx</b> (operating expense): pay as you go each month. The cloud way.</li>
<li><b>TCO</b> (total cost of ownership): all costs added together — servers, power, staff, licences, building.</li>
<li><b>ROI</b> (return on investment): how much value you get back for what you spend.</li>
<li><b>KPI</b> (key performance indicator): a number that shows success, like "orders per day" or "page load under 2 seconds".</li>
</ul>
<h4>Workload disposition: what to do with each old app</h4>
<div class="tw"><table class="stack"><thead><tr><th>Choice</th><th>Meaning</th><th>When</th></tr></thead><tbody>
<tr><td><b>Build</b></td><td>Write new software</td><td>It gives you an edge over competitors</td></tr>
<tr><td><b>Buy</b></td><td>Use a SaaS or Marketplace product</td><td>Common need (email, CRM, payroll)</td></tr>
<tr><td><b>Modify</b></td><td>Change the old app to fit the cloud</td><td>App is useful but needs updates</td></tr>
<tr><td><b>Deprecate</b></td><td>Turn it off</td><td>Nobody needs it any more</td></tr>
</tbody></table></div>
<h4>Integration with other systems</h4>
<ul>
<li><b>APIs</b> (request and answer right away) — manage with Apigee.</li>
<li><b>Messages / events</b> (send and forget) — Pub/Sub, Eventarc. Good for loose coupling.</li>
<li><b>Files / batch</b> (big files at night) — Cloud Storage, Storage Transfer Service.</li>
</ul>
<h4>Trade-offs</h4>
<p>There is no perfect design. More nines of uptime costs more. Lower latency may mean more regions. Strong security can add steps for users. The exam rewards the answer that fits <b>this</b> business's priorities.</p>
<div class="key"><b>Remember</b>Observability, security and business continuity are part of the design from day one, not added later.</div>`},

{id:'d1-ha', t:'High availability, scaling and latency', h:`
<p><b>High availability (HA)</b> means your app stays up even when something breaks. The trick: <b>no single point of failure</b>.</p>
<h4>Where Google Cloud lives</h4>
<div class="nest" style="--c:var(--graphite)"><b>Region (e.g., us-central1) — a city area</b>
<div class="row"><div class="nest" style="--c:var(--sage)"><b>Zone a</b>a data centre</div><div class="nest" style="--c:var(--sage)"><b>Zone b</b>a data centre</div><div class="nest" style="--c:var(--sage)"><b>Zone c</b>a data centre</div></div></div>
<ul><li><b>Zonal</b> resource lives in one zone (a VM, a zonal disk). If the zone fails, it fails.</li>
<li><b>Regional</b> resource is copied across zones (regional MIG, regional GKE cluster, Cloud SQL HA, regional disk).</li>
<li><b>Multi-region / global</b> spans regions (Spanner multi-region, Cloud Storage multi-region, global load balancer, VPC network).</li></ul>
<h4>A classic HA web app</h4>
<svg class="dg" viewBox="0 0 360 250" role="img" aria-label="Users go to a global load balancer, which sends traffic to two managed instance groups in two zones, which use a Cloud SQL primary with a standby in another zone">
<rect x="120" y="6" width="120" height="30" rx="8" fill="none" stroke="var(--mute)" stroke-width="2"/><text x="180" y="26" font-size="14" text-anchor="middle">Users</text>
<line x1="180" y1="36" x2="180" y2="56" stroke="var(--mute)" stroke-width="2"/>
<rect x="80" y="56" width="200" height="32" rx="8" fill="var(--graphite)"/><text x="180" y="77" font-size="14" text-anchor="middle" style="fill:var(--bg)">Load balancer + Cloud CDN</text>
<rect x="10" y="100" width="340" height="140" rx="12" fill="none" stroke="var(--graphite)" stroke-width="2" stroke-dasharray="6 4"/><text x="20" y="118" font-size="13">Region</text>
<line x1="130" y1="88" x2="95" y2="128" stroke="var(--mute)" stroke-width="2"/><line x1="230" y1="88" x2="265" y2="128" stroke="var(--mute)" stroke-width="2"/>
<rect x="25" y="128" width="140" height="44" rx="8" fill="none" stroke="var(--sage)" stroke-width="2"/><text x="95" y="146" font-size="13" text-anchor="middle">Zone a</text><text x="95" y="163" font-size="13" text-anchor="middle">VMs (MIG)</text>
<rect x="195" y="128" width="140" height="44" rx="8" fill="none" stroke="var(--sage)" stroke-width="2"/><text x="265" y="146" font-size="13" text-anchor="middle">Zone b</text><text x="265" y="163" font-size="13" text-anchor="middle">VMs (MIG)</text>
<rect x="25" y="186" width="140" height="40" rx="8" fill="var(--soft)" stroke="var(--brick)" stroke-width="2"/><text x="95" y="211" font-size="13" text-anchor="middle">Cloud SQL primary</text>
<rect x="195" y="186" width="140" height="40" rx="8" fill="var(--soft)" stroke="var(--brick)" stroke-width="2" stroke-dasharray="5 3"/><text x="265" y="211" font-size="13" text-anchor="middle">Standby (sync copy)</text>
<line x1="165" y1="206" x2="195" y2="206" stroke="var(--brick)" stroke-width="2"/>
</svg>
<h4>How many "nines"? Downtime allowed</h4>
<div class="hbars">
<div class="hb"><span>99%</span><div><i style="width:100%;--c:var(--brick)"></i><em>7.3 hours a month · 3.65 days a year</em></div></div>
<div class="hb"><span>99.9%</span><div><i style="width:60%;--c:var(--ochre)"></i><em>43.8 minutes a month · 8.8 hours a year</em></div></div>
<div class="hb"><span>99.95%</span><div><i style="width:40%;--c:var(--ochre)"></i><em>21.9 minutes a month</em></div></div>
<div class="hb"><span>99.99%</span><div><i style="width:18%;--c:var(--sage)"></i><em>4.4 minutes a month · 52.6 minutes a year</em></div></div>
<div class="hb"><span>99.999%</span><div><i style="width:6%;--c:var(--sage)"></i><em>26 seconds a month · 5.3 minutes a year</em></div></div>
</div>
<p><b>Chain math:</b> if your app needs part A (99.9%) <b>and</b> part B (99.9%), total is 99.9% × 99.9% ≈ <b>99.8%</b>. Parts in a chain lower the total. Copies side by side raise it.</p>
<h4>Scaling</h4>
<ul><li><b>Scale up (vertical):</b> bigger machine. Simple but has a limit and often needs a restart.</li>
<li><b>Scale out (horizontal):</b> more machines. Needs a load balancer and stateless apps. Cloud-friendly.</li>
<li><b>Autoscaling:</b> MIGs scale on CPU, load-balancer use, custom metrics, or a schedule. Cloud Run and GKE also autoscale.</li>
<li>Keep app servers <b>stateless</b>: put sessions in Memorystore or Firestore, files in Cloud Storage.</li></ul>
<h4>Performance and latency</h4>
<ul><li>Put resources in regions near users. Use the <b>global external Application Load Balancer</b> (one anycast IP worldwide).</li>
<li>Cache static content with <b>Cloud CDN</b>; cache data with <b>Memorystore</b>.</li>
<li><b>Premium network tier</b> carries traffic on Google's private network (faster). <b>Standard tier</b> uses the public internet (cheaper, regional only).</li></ul>
<div class="key"><b>Remember</b>99.9% for a customer app → at least multi-zone. 99.99%+ or survive a whole region going down → multi-region.</div>`},

{id:'d1-dr', t:'Backup and disaster recovery (RTO and RPO)', h:`
<p>A disaster is a big failure: a zone or region goes down, data is deleted, or ransomware hits. You plan with two numbers.</p>
<svg class="dg" viewBox="0 0 360 120" role="img" aria-label="Timeline: last backup, then disaster, then service back. RPO is the time between last backup and disaster. RTO is the time between disaster and service back.">
<line x1="20" y1="60" x2="340" y2="60" stroke="var(--mute)" stroke-width="3"/>
<circle cx="70" cy="60" r="8" fill="var(--graphite)"/><text x="70" y="96" font-size="13" text-anchor="middle">Last backup</text>
<circle cx="180" cy="60" r="8" fill="var(--brick)"/><text x="180" y="96" font-size="13" text-anchor="middle">Disaster</text>
<circle cx="300" cy="60" r="8" fill="var(--sage)"/><text x="300" y="96" font-size="13" text-anchor="middle">Back online</text>
<path d="M70 40 H180" stroke="var(--graphite)" stroke-width="4"/><text x="125" y="30" font-size="14" text-anchor="middle" font-weight="700">RPO = data lost</text>
<path d="M180 40 H300" stroke="var(--sage)" stroke-width="4"/><text x="240" y="30" font-size="14" text-anchor="middle" font-weight="700">RTO = time down</text>
</svg>
<ul><li><b>RPO</b> (Recovery Point Objective): how much <b>data</b> (in time) can you lose? "RPO 15 minutes" = you may lose the last 15 minutes of data.</li>
<li><b>RTO</b> (Recovery Time Objective): how long can you be <b>down</b>? "RTO 1 hour" = must be back within an hour.</li></ul>
<p>Smaller RTO and RPO = more cost.</p>
<h4>Three DR patterns</h4>
<div class="tw"><table class="stack"><thead><tr><th>Pattern</th><th>What runs in the DR region</th><th>RTO</th><th>Cost</th></tr></thead><tbody>
<tr><td><b>Cold</b> (backup and restore)</td><td>Nothing. Only backups. Build when needed.</td><td>Hours to days</td><td>Lowest</td></tr>
<tr><td><b>Warm</b> (pilot light / warm standby)</td><td>A small copy is running; scale it up when needed.</td><td>Minutes to hours</td><td>Medium</td></tr>
<tr><td><b>Hot</b> (active-active, multi-region)</td><td>Full copy serving traffic all the time.</td><td>Near zero</td><td>Highest</td></tr>
</tbody></table></div>
<h4>Google tools for backup</h4>
<ul>
<li><b>Persistent Disk snapshots:</b> incremental, can be scheduled, stored in a region or multi-region. Restore a disk in another zone or region.</li>
<li><b>Machine images:</b> a copy of a whole VM (all disks plus settings).</li>
<li><b>Backup and DR Service:</b> one central place to back up Compute Engine, databases, VMware, file systems. Has backup vaults that cannot be deleted early (protects from ransomware).</li>
<li><b>Backup for GKE:</b> backs up cluster settings and volumes.</li>
<li><b>Cloud SQL:</b> automatic backups + point-in-time recovery (uses logs); cross-region read replica you can promote for DR.</li>
<li><b>Cloud Storage:</b> object versioning, soft delete, dual-region or multi-region buckets, retention lock.</li>
<li><b>Spanner multi-region:</b> RPO 0 and very low RTO built in.</li>
</ul>
<div class="trap"><b>Exam trap</b><br>A DR plan that is never tested does not count. Google says: test DR regularly, and automate failover with Infrastructure as Code.</div>
<div class="key"><b>Remember</b>RPO = data (Point in time). RTO = Time to come back.</div>`},

{id:'d1-compute', t:'Choosing compute: VMs, GKE, Cloud Run and more', h:`
<p>Google has many ways to run code. Going right in the line below means <b>less work for you</b> but <b>less control</b>.</p>
<div class="flow">
<div style="--c:var(--brick)">Compute Engine<small>VMs. Full control.</small></div>
<div style="--c:var(--ochre)">GKE Standard<small>Kubernetes, you manage nodes</small></div>
<div style="--c:var(--sage)">GKE Autopilot<small>Kubernetes, Google manages nodes</small></div>
<div style="--c:var(--graphite)">Cloud Run<small>Containers, serverless</small></div>
<div style="--c:var(--pine)">Cloud Run functions<small>Small pieces of code on events</small></div>
</div>
<div class="tw"><table class="stack"><thead><tr><th>Service</th><th>Use it when</th><th>Key facts</th></tr></thead><tbody>
<tr><td><b>Compute Engine</b></td><td>Lift and shift, special OS, licences, GPUs, full control</td><td>You patch the OS. Use managed instance groups (MIGs) to autoscale and autoheal.</td></tr>
<tr><td><b>GKE</b> (Google Kubernetes Engine)</td><td>Many containers, microservices, need Kubernetes features, hybrid or multi-cloud</td><td>Autopilot = pay per pod, Google runs nodes. Standard = you choose and manage node pools.</td></tr>
<tr><td><b>Cloud Run</b></td><td>Stateless web apps or APIs in containers; batch jobs</td><td>Scales to zero; pay per use; any language; "services" for HTTP, "jobs" for tasks that finish. Can use GPUs.</td></tr>
<tr><td><b>Cloud Run functions</b> (was Cloud Functions)</td><td>Small code that reacts to an event: a file upload, a Pub/Sub message</td><td>Event-driven glue. Example: make a thumbnail when an image lands in a bucket.</td></tr>
<tr><td><b>App Engine</b></td><td>Older platform for web apps</td><td>Still exists. New apps usually pick Cloud Run.</td></tr>
<tr><td><b>Google Cloud VMware Engine</b></td><td>Move VMware VMs with no changes</td><td>Runs real VMware (vSphere) on Google hardware. Same tools your team knows.</td></tr>
<tr><td><b>Bare Metal Solution</b></td><td>Special workloads such as Oracle databases that need physical servers</td><td>Dedicated hardware close to Google Cloud regions.</td></tr>
<tr><td><b>Google Distributed Cloud</b></td><td>Run Google Cloud services (GKE) in your own data centre or at the edge</td><td>For factories, shops, rules that keep data on site.</td></tr>
</tbody></table></div>
<div class="key"><b>Remember</b>"Containerized, stateless, HTTP, least ops" → Cloud Run. "Kubernetes, many services, need control or hybrid" → GKE. "Can't change the app" → Compute Engine.</div>`},

{id:'d1-vm', t:'VM choices: machine types, Spot VMs, discounts', h:`
<h4>Machine families</h4>
<div class="tw"><table class="stack"><thead><tr><th>Family</th><th>Examples</th><th>Good for</th></tr></thead><tbody>
<tr><td>General purpose</td><td>E2, N2, N2D, N4, C3, C4, Tau T2D</td><td>Web servers, apps, most things. E2 is the cheapest.</td></tr>
<tr><td>Compute optimized</td><td>C2, C2D, H3</td><td>High CPU work: gaming servers, science maths</td></tr>
<tr><td>Memory optimized</td><td>M1, M2, M3</td><td>Very large in-memory databases like SAP HANA</td></tr>
<tr><td>Accelerator optimized</td><td>A2, A3, A4 (NVIDIA GPUs), G2</td><td>ML training and serving, graphics</td></tr>
<tr><td>Storage optimized</td><td>Z3</td><td>Lots of fast local disk</td></tr>
</tbody></table></div>
<ul><li><b>Custom machine types:</b> choose the exact vCPU and memory. Saves money when no standard size fits.</li>
<li><b>Sole-tenant nodes:</b> a physical server only for you. For licences tied to physical cores (bring your own licence, BYOL) or strict compliance.</li>
<li><b>Shielded VM:</b> secure boot and integrity checks; protects against rootkits.</li>
<li><b>Confidential VM:</b> data stays encrypted even while in memory (in use).</li></ul>
<h4>Ways to pay less</h4>
<div class="hbars">
<div class="hb"><span>Spot VMs</span><div><i style="width:91%;--c:var(--sage)"></i><em>60–91% off. Google can stop them any time (30 second warning).</em></div></div>
<div class="hb"><span>Committed use</span><div><i style="width:60%;--c:var(--graphite)"></i><em>Up to about 55–70% off. Promise 1 or 3 years.</em></div></div>
<div class="hb"><span>Sustained use</span><div><i style="width:30%;--c:var(--ochre)"></i><em>Up to about 30% off, automatic, for VMs running most of the month (some families).</em></div></div>
</div>
<ul><li><b>Spot VMs</b> are for work that can stop and restart: batch jobs, rendering, CI tests, fault-tolerant ML training with checkpoints. <b>Never</b> for a database that must stay up. (Old name: preemptible VMs, which stopped after 24 hours.)</li>
<li><b>Committed use discounts (CUDs)</b> for steady, always-on work. Resource-based (vCPU/memory) or spend-based (flexible).</li>
<li><b>Rightsizing recommendations</b> (Recommender) tell you when a VM is too big.</li></ul>
<h4>Managed instance groups (MIGs)</h4>
<ul><li>Made from an <b>instance template</b>. All VMs are the same.</li>
<li><b>Autoscaling</b> adds/removes VMs. <b>Autohealing</b> uses a health check to replace broken VMs.</li>
<li><b>Regional MIG</b> spreads VMs across zones → higher availability.</li>
<li><b>Rolling updates</b> change VMs a few at a time (max surge, max unavailable). Can do canary updates.</li></ul>
<div class="trap"><b>Exam trap</b><br>Spot VMs + "must not be interrupted" = wrong. Committed use + "short, unpredictable spike" = wrong.</div>`}
]);
