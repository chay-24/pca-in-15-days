// Sections 4, 5, 6 lessons
window.L = window.L || {};
L.d4 = (L.d4 || []).concat([
{id:'d4-sdlc', t:'SDLC, CI/CD, root cause analysis, service catalog', h:`
<h4>Software development lifecycle (SDLC)</h4>
<div class="flow">
<div style="--c:var(--graphite)">Plan</div><div style="--c:var(--sage)">Code</div><div style="--c:var(--ochre)">Build</div><div style="--c:var(--brick)">Test</div><div style="--c:var(--plum)">Release</div><div style="--c:var(--pine)">Operate and monitor</div>
</div>
<p>Modern teams go round this loop in small, fast steps (Agile, DevOps). Small changes are easier to test and roll back.</p>
<h4>CI/CD on Google Cloud</h4>
<ul><li><b>CI (continuous integration):</b> every code push is built and tested automatically → <b>Cloud Build</b> (triggers from GitHub, GitLab, Bitbucket, Cloud Source).</li>
<li><b>CD (continuous delivery/deployment):</b> tested builds go to environments automatically → <b>Cloud Deploy</b> for GKE and Cloud Run: delivery pipelines dev → staging → prod, approvals, canary, rollback.</li>
<li><b>Artifact Registry</b> stores images and packages. <b>Infrastructure as Code</b> (Terraform) goes through the same pipeline.</li>
<li><b>GitOps:</b> Git is the source of truth; Config Sync applies it to clusters.</li></ul>
<h4>Troubleshooting and root cause analysis</h4>
<ul><li>First <b>stop the bleeding</b> (roll back, fail over), then find the root cause.</li>
<li>Use logs, metrics, traces, Error Reporting, and Gemini Cloud Assist investigations.</li>
<li>Write a <b>blameless postmortem</b>: what happened, timeline, impact, root cause, action items. Blame the process, not people.</li>
<li>Ask "why?" five times (5 Whys) to reach the real cause.</li></ul>
<h4>Service catalog and provisioning</h4>
<ul><li>Give teams pre-approved, secure building blocks: Terraform modules, <b>private catalog in Cloud Marketplace</b>, <b>Application Design Center</b> templates, project factories.</li>
<li>Self-service + guard rails = fast teams that still follow the rules.</li></ul>`},

{id:'d4-deploy', t:'Deployment strategies', h:`
<div class="tw"><table class="stack"><thead><tr><th>Strategy</th><th>How it works</th><th>Good</th><th>Watch out</th></tr></thead><tbody>
<tr><td><b>Recreate</b></td><td>Stop old, start new</td><td>Simple</td><td>Downtime</td></tr>
<tr><td><b>Rolling</b></td><td>Replace a few instances at a time</td><td>No downtime, no extra cost</td><td>Two versions live at once; slow rollback</td></tr>
<tr><td><b>Blue/green</b></td><td>Full new copy (green) beside old (blue); switch all traffic at once</td><td>Instant rollback (switch back)</td><td>Double resources for a while</td></tr>
<tr><td><b>Canary</b></td><td>Send a small % (e.g., 5%) to the new version, watch, then increase</td><td>Low risk, real users test it</td><td>Needs good monitoring</td></tr>
<tr><td><b>A/B testing</b></td><td>Different users see different versions to compare business results</td><td>Data for decisions</td><td>It is about features, not safety</td></tr>
<tr><td><b>Shadow</b></td><td>Copy real traffic to the new version; users don't see its answers</td><td>Test with real load, no user risk</td><td>Side effects (writes) must be handled</td></tr>
</tbody></table></div>
<ul><li><b>Cloud Run:</b> each deploy makes a revision; split traffic by % between revisions; tags for testing a revision URL.</li>
<li><b>MIGs:</b> rolling updates and canary with two templates.</li>
<li><b>GKE / Cloud Deploy:</b> canary and blue/green strategies built in.</li>
<li><b>Feature flags</b> turn features on/off without a new deploy.</li></ul>
<div class="key"><b>Remember</b>"Test new version on a small % of users" → canary. "Fastest rollback" → blue/green. "Compare which design sells more" → A/B.</div>`},

{id:'d4-test', t:'Testing and disaster recovery testing', h:`
<div class="tw"><table class="stack"><thead><tr><th>Test</th><th>Checks</th></tr></thead><tbody>
<tr><td><b>Unit</b></td><td>One small piece of code works</td></tr>
<tr><td><b>Integration</b></td><td>Pieces work together (app + database + API)</td></tr>
<tr><td><b>System / end-to-end</b></td><td>The whole user flow works</td></tr>
<tr><td><b>Load / stress</b></td><td>Speed under expected load / where it breaks</td></tr>
<tr><td><b>Security / penetration</b></td><td>Attackers can't get in</td></tr>
<tr><td><b>User acceptance (UAT)</b></td><td>Business users agree it does what they need</td></tr>
<tr><td><b>Chaos engineering</b></td><td>System survives failures you inject on purpose</td></tr>
</tbody></table></div>
<ul><li>Test <b>infrastructure</b> too: validate Terraform plans, policy checks (Policy Controller, org policies), and spin up test environments from code, then delete them.</li>
<li>Use <b>emulators</b> for local tests (Pub/Sub, Spanner, Bigtable, Firestore).</li>
<li>Test with production-like data, but de-identify it first (Sensitive Data Protection).</li></ul>
<h4>Disaster recovery as a process</h4>
<ul><li>Write the DR plan with RTO/RPO for each app (business decides these numbers).</li>
<li>Automate recovery with Infrastructure as Code; keep runbooks.</li>
<li><b>Test it regularly</b> (game days, DR drills), measure real RTO/RPO, fix gaps.</li></ul>`},

{id:'d4-biz', t:'Business processes: people, change, decisions', h:`
<p>Section 4.2 is about working with people. Answers that <b>include people</b> (training, talking, small steps) usually win over "just force it".</p>
<div class="tw"><table class="stack"><thead><tr><th>Topic</th><th>Simple meaning</th><th>Good practice</th></tr></thead><tbody>
<tr><td><b>Stakeholder management</b></td><td>Everyone who cares about the project: executives, teams, customers, legal</td><td>Find them early, learn their goals, communicate often, influence with data, facilitate agreement</td></tr>
<tr><td><b>Change management</b></td><td>Helping people accept new ways of working</td><td>Explain why, train, start with a pilot, celebrate quick wins, give support</td></tr>
<tr><td><b>Team assessment / skills readiness</b></td><td>Does the team have cloud skills?</td><td>Skills gap analysis, training (Google Cloud Skills Boost), certifications, partners, hire key roles, cloud centre of excellence (CCoE)</td></tr>
<tr><td><b>Decision-making</b></td><td>How choices are made</td><td>Clear owners, data-driven, proof of concept (PoC), write down decisions and trade-offs</td></tr>
<tr><td><b>Customer success</b></td><td>Make sure the customer gets value</td><td>Define success metrics (KPIs), regular reviews, feedback, support plans</td></tr>
<tr><td><b>Business continuity</b></td><td>Business keeps running during a disaster</td><td>BCP covers people, processes and IT; DR is the IT part</td></tr>
</tbody></table></div>
<div class="key"><b>Remember</b>KnightMotives wants "employee upskilling and better communication between business and technical teams" → training plans, CCoE, shared KPIs.</div>`},

{id:'d4-cost', t:'Cost optimization (CapEx and OpEx)', h:`
<ul><li><b>CapEx → OpEx:</b> cloud moves you from buying hardware up front to paying monthly. Good for cash flow and for unknown growth.</li>
<li><b>Visibility:</b> <b>labels</b> on resources (team, env, app) + <b>billing export to BigQuery</b> + Looker Studio dashboards → see who spends what.</li>
<li><b>Budgets and alerts:</b> email at 50%, 90%, 100% of budget. Budgets do <b>not</b> stop spending by themselves; to cap, send the alert to Pub/Sub and run a function.</li>
<li><b>Quotas</b> limit how much can be created.</li>
<li><b>Save money:</b> rightsizing (Recommender), autoscaling, scale to zero (Cloud Run), Spot VMs, committed use discounts, delete idle disks/IPs, schedule dev VMs to stop at night, colder storage classes, BigQuery partitioning.</li>
<li><b>Network cost:</b> keep traffic in the same region; ingress is free; egress costs; Interconnect egress is cheaper than internet egress; Standard tier is cheaper than Premium.</li>
<li><b>Licences:</b> BYOL on sole-tenant nodes vs pay-as-you-go images.</li>
<li><b>FinOps:</b> finance + engineering + business working together on cloud spend.</li></ul>
<div class="key"><b>Remember</b>"Which department spends most?" → labels + billing export to BigQuery. "Warn before overspending" → budget alerts.</div>`}
]);

L.d5 = (L.d5 || []).concat([
{id:'d5-adv', t:'Advising teams on deployment and migration tools', h:`
<ul><li><b>Application deployment:</b> containers + Cloud Build + Cloud Deploy; Cloud Run for simple services; GKE for complex ones.</li>
<li><b>Infrastructure deployment:</b> Terraform through CI/CD; environments made the same way every time (no hand-made "snowflake" servers). This fixes EHR's "misconfigured systems" problem.</li>
<li><b>Testing frameworks:</b> unit tests (JUnit, pytest), integration tests, load tests (e.g., Locust, JMeter, k6 running on GKE or Compute Engine).</li>
<li><b>Data and system migration tooling:</b> Database Migration Service, Datastream, Storage Transfer Service, Transfer Appliance, Migrate to Virtual Machines, Migrate to Containers, BigQuery Data Transfer Service.</li>
<li><b>Management tooling:</b> VM Manager for patching, Config Sync, Backup and DR Service.</li>
<li><b>Gemini Cloud Assist:</b> helps teams design, deploy, troubleshoot and optimize from the console. <b>Gemini Code Assist</b> helps write and review code in the IDE.</li></ul>`},

{id:'d5-api', t:'API management with Apigee', h:`
<p>An <b>API</b> is a door into your system for other programs. <b>Apigee</b> is Google's full API management platform: a smart gatekeeper in front of your backends.</p>
<div class="flow">
<div style="--c:var(--graphite)">Partners / apps</div>
<div style="--c:var(--brick)">Apigee<small>security, quotas, analytics</small></div>
<div style="--c:var(--sage)">Your backends<small>Cloud Run, GKE, on-prem</small></div>
</div>
<ul><li><b>Security:</b> API keys, OAuth 2.0, JWT, mTLS; threat protection.</li>
<li><b>Traffic control:</b> rate limits, quotas, spike arrest (protect backends from too many calls).</li>
<li><b>Mediation:</b> change formats (XML ↔ JSON), combine calls, hide old systems behind modern APIs.</li>
<li><b>Analytics:</b> who calls what, errors, latency.</li>
<li><b>Developer portal:</b> partners sign up, read docs, get keys themselves → fast partner onboarding (EHR: "on-board new insurance providers as quickly as possible").</li>
<li><b>Monetization:</b> charge for API use (KnightMotives data monetization).</li>
<li><b>Apigee hybrid:</b> runtime on-prem or other clouds.</li>
<li><b>API Gateway</b> = a simpler, lighter gateway for serverless backends. Use Apigee for full enterprise needs.</li></ul>
<h4>API best practices</h4>
<ul><li>Version your APIs (v1, v2). Use clear resource-oriented design. Document with OpenAPI.</li>
<li>Never break existing clients; deprecate slowly.</li></ul>
<div class="key"><b>Remember</b>"Expose legacy systems to partners securely with rate limits and analytics" → Apigee.</div>`},

{id:'d5-tools', t:'Working with Google Cloud by code: gcloud, Terraform, emulators', h:`
<div class="tw"><table class="stack"><thead><tr><th>Tool</th><th>Use</th></tr></thead><tbody>
<tr><td><b>Cloud Shell Terminal</b></td><td>A free Linux shell in the browser, tools ready, already logged in. 5 GB home folder that is kept.</td></tr>
<tr><td><b>Cloud Shell Editor</b></td><td>A code editor in the browser (based on VS Code).</td></tr>
<tr><td><b>Cloud Code</b></td><td>Plugin for VS Code and JetBrains: build, deploy and debug for GKE and Cloud Run.</td></tr>
<tr><td><code>gcloud</code></td><td>Main command-line tool for most services. Example: <code>gcloud compute instances create</code>.</td></tr>
<tr><td><code>gcloud storage</code> / <code>gsutil</code></td><td>Cloud Storage commands. gsutil is the older tool; gcloud storage is faster and recommended.</td></tr>
<tr><td><code>bq</code></td><td>BigQuery commands: run queries, load data.</td></tr>
<tr><td><code>kubectl</code></td><td>Kubernetes commands for GKE.</td></tr>
<tr><td><b>Terraform</b></td><td>Infrastructure as Code (IaC). Describe resources in files, keep them in Git, plan and apply. Store state in a Cloud Storage bucket. <b>Infrastructure Manager</b> runs Terraform for you as a managed service.</td></tr>
<tr><td><b>Emulators</b></td><td>Run Bigtable, Spanner, Pub/Sub, Firestore (and Datastore) on your laptop for free, fast tests. Started with <code>gcloud emulators …</code>.</td></tr>
</tbody></table></div>
<h4>Best practices for calling Google APIs</h4>
<ul><li>Use <b>Google Cloud client libraries</b> (Python, Java, Go, Node.js…). They handle auth, retries and pagination.</li>
<li>Use <b>Application Default Credentials (ADC)</b>: the same code finds credentials on your laptop and on Google Cloud. No hard-coded keys.</li>
<li>Retry errors like 429 (too many requests) and 503 with <b>exponential backoff</b> (wait 1s, 2s, 4s… plus random jitter).</li>
<li>Respect quotas; use batch requests; page through big lists.</li>
<li>API keys only for public, non-user data (like Maps); never for private data.</li></ul>
<div class="key"><b>Remember</b>"Test Pub/Sub or Spanner code locally without cost" → emulators. "Same environment every time" → Terraform. "Calls fail with 429" → exponential backoff.</div>`}
]);

L.d6 = (L.d6 || []).concat([
{id:'d6-opex', t:'Operational excellence pillar', h:`
<p>Section 6.1 is about this pillar of the Well-Architected Framework. Its main ideas, in simple words:</p>
<ul><li><b>Be ready for production:</b> define SLOs, monitoring, alerts and runbooks before launch. Do launch reviews and capacity planning.</li>
<li><b>Manage incidents and problems:</b> clear on-call, escalation, communication; blameless postmortems; fix root causes.</li>
<li><b>Manage and optimize resources:</b> right-size, autoscale, track cost, remove waste.</li>
<li><b>Automate and manage change:</b> Infrastructure as Code, CI/CD, small frequent changes, safe rollouts, easy rollbacks.</li>
<li><b>Improve and innovate all the time:</b> learn from data and incidents; review the architecture regularly.</li>
<li><b>Observability everywhere:</b> metrics, logs, traces for every service.</li>
<li><b>Reduce toil:</b> automate manual, repeated work.</li></ul>`},

{id:'d6-obs', t:'Observability: monitoring, logging, tracing, alerting', h:`
<div class="tw"><table class="stack"><thead><tr><th>Tool</th><th>Answers</th></tr></thead><tbody>
<tr><td><b>Cloud Monitoring</b></td><td>"How is it doing?" Metrics, dashboards, uptime checks, SLO monitoring, alerting policies</td></tr>
<tr><td><b>Cloud Logging</b></td><td>"What happened?" Collects logs; Log Router and sinks; Log Analytics (SQL on logs); log-based metrics</td></tr>
<tr><td><b>Error Reporting</b></td><td>"Which errors are new or growing?" Groups app crashes</td></tr>
<tr><td><b>Cloud Trace</b></td><td>"Where is the slow part?" Follows one request across microservices (latency)</td></tr>
<tr><td><b>Cloud Profiler</b></td><td>"Which code uses most CPU/memory?" Low-overhead profiling in production</td></tr>
<tr><td><b>Managed Service for Prometheus</b></td><td>Keep using Prometheus (Altostrat!) without running it; global, scalable storage; works with Grafana</td></tr>
<tr><td><b>Ops Agent</b></td><td>Install on VMs to send logs and system metrics (memory, disk)</td></tr>
</tbody></table></div>
<h4>Alerting strategies</h4>
<ul><li>Alert on <b>symptoms users feel</b> (errors, latency, SLO burn rate), not on every CPU spike.</li>
<li><b>SLO burn-rate alerts:</b> warn when the error budget is being used up too fast.</li>
<li>Send to the right <b>notification channel</b>: PagerDuty, Slack, SMS, mobile app, Pub/Sub, webhooks — not just email. (EHR: "alerts sent via email are often ignored" → fix this!)</li>
<li>Few, clear, actionable alerts with a runbook link. Too many alerts → people ignore them.</li></ul>
<h4>Monitor the four golden signals</h4>
<div class="grid3">
<div class="nest" style="--c:var(--graphite)"><b>Latency</b>How long requests take</div>
<div class="nest" style="--c:var(--sage)"><b>Traffic</b>How many requests</div>
<div class="nest" style="--c:var(--brick)"><b>Errors</b>How many fail</div>
<div class="nest" style="--c:var(--ochre)"><b>Saturation</b>How full the system is</div>
</div>
<h4>Profiling and benchmarking</h4>
<ul><li><b>Profiling</b> finds slow code (Cloud Profiler). <b>Benchmarking</b> measures speed against a baseline (load tests, PerfKit Benchmarker) to pick machine types and spot regressions.</li></ul>
<div class="key"><b>Remember</b>Central view across many projects → a Monitoring <b>metrics scope</b> (scoping project) + aggregated log sinks. Multi-cloud / hybrid metrics → Managed Prometheus, Ops Agent, BindPlane.</div>`},

{id:'d6-sre', t:'SRE basics: SLI, SLO, SLA, error budgets', h:`
<div class="flow">
<div style="--c:var(--graphite)">SLI<small>the measurement: "99.95% of requests succeeded"</small></div>
<div style="--c:var(--sage)">SLO<small>the goal: "99.9% should succeed"</small></div>
<div style="--c:var(--brick)">SLA<small>the contract: "below 99.5% we pay you back"</small></div>
</div>
<ul><li><b>SLI</b> (indicator): a number you measure (availability, latency, error rate).</li>
<li><b>SLO</b> (objective): your internal target. Should be stricter than the SLA.</li>
<li><b>SLA</b> (agreement): the promise to customers, with a penalty.</li>
<li><b>Error budget</b> = 100% − SLO. With a 99.9% SLO you may fail 0.1% (about 43 minutes a month). Budget left → ship features. Budget gone → freeze risky releases and fix reliability.</li>
<li><b>Toil:</b> manual, repeated work that can be automated. SRE teams aim to keep toil under 50% of their time.</li>
<li><b>Blameless postmortems</b> after incidents.</li></ul>
<h4>Release management</h4>
<ul><li>Small, frequent releases; automated tests; progressive rollout (canary); quick rollback; release notes; change approvals for risky changes.</li></ul>
<h4>Supporting deployed solutions</h4>
<ul><li><b>Cloud Customer Care</b> plans: Basic (billing only), Standard, Enhanced (fast response, 24/7 for high priority), Premium (fastest response, Technical Account Manager).</li>
<li>Runbooks, on-call rotation, escalation paths, <b>Personalized Service Health</b> for Google incidents that affect you.</li></ul>
<div class="key"><b>Remember</b>SLI = measure. SLO = goal. SLA = promise with money. Error budget = room to fail.</div>`},

{id:'d6-rel', t:'Quality control and reliability testing', h:`
<h4>Quality control measures (6.5)</h4>
<ul><li>Code review, automated tests in CI, static analysis and security scans, policy checks on IaC.</li>
<li>Measure quality with metrics: deployment frequency, lead time, change failure rate, time to restore (the <b>DORA</b> metrics).</li>
<li>Quality gates in the pipeline: build fails if tests or scans fail.</li></ul>
<h4>Reliability in production (6.6)</h4>
<div class="grid3">
<div class="nest" style="--c:var(--brick)"><b>Chaos engineering</b>Break things on purpose (kill a VM, add latency, fail a zone) in a controlled way to prove the system heals.</div>
<div class="nest" style="--c:var(--ochre)"><b>Penetration testing</b>Ethical hackers attack your app. You do <b>not</b> need to ask Google first, but must follow the Acceptable Use Policy and test only your own resources.</div>
<div class="nest" style="--c:var(--graphite)"><b>Load testing</b>Simulate many users to check autoscaling and find limits <b>before</b> launch day. Check quotas first.</div>
</div>
<ul><li>Also: DR drills, canary analysis, synthetic monitoring (uptime checks), capacity planning.</li></ul>
<div class="key"><b>Remember</b>"Prove the app survives a zone failure" → chaos engineering / DR test. "Make sure it handles Black Friday" → load test early, raise quotas.</div>`}
]);
