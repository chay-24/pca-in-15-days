// Section 3 lessons
window.L = window.L || {};
L.d3 = (L.d3 || []).concat([
{id:'d3-hier', t:'Resource hierarchy: organization, folders, projects', h:`
<div class="nest" style="--c:var(--brick)"><b>Organization (example.com) — the top</b>
<div class="row">
<div class="nest" style="--c:var(--ochre)"><b>Folder: Production</b>
<div class="nest" style="--c:var(--graphite)"><b>Project: shop-prod</b>VMs, buckets, databases</div></div>
<div class="nest" style="--c:var(--ochre)"><b>Folder: Development</b>
<div class="nest" style="--c:var(--graphite)"><b>Project: shop-dev</b>test resources</div></div>
</div></div>
<ul><li><b>Organization:</b> the root, tied to your Cloud Identity or Workspace domain.</li>
<li><b>Folders:</b> group projects by department, team or environment. Folders can be nested.</li>
<li><b>Projects:</b> hold resources. Billing, APIs, and quotas are set per project. Use separate projects for prod, dev, test.</li>
<li><b>Policies flow down.</b> An IAM role or org policy set on a folder applies to every project inside it.</li>
<li>Allow policies <b>add up</b> (union). A lower level cannot take away a role given higher up — use <b>IAM deny policies</b> for that.</li></ul>
<h4>Organization policies (guard rails)</h4>
<p>Org policies say what <b>can be configured</b>, for everyone, no matter their IAM role.</p>
<div class="tw"><table class="stack"><thead><tr><th>Constraint</th><th>Stops…</th></tr></thead><tbody>
<tr><td><code>gcp.resourceLocations</code></td><td>Resources outside allowed regions (data residency, GDPR)</td></tr>
<tr><td><code>iam.disableServiceAccountKeyCreation</code></td><td>Making risky service account keys</td></tr>
<tr><td><code>iam.allowedPolicyMemberDomains</code></td><td>Sharing with users outside your company (domain restricted sharing)</td></tr>
<tr><td><code>compute.vmExternalIpAccess</code></td><td>VMs with public IPs</td></tr>
<tr><td><code>storage.publicAccessPrevention</code></td><td>Public buckets</td></tr>
<tr><td><code>compute.skipDefaultNetworkCreation</code></td><td>The open "default" network in new projects</td></tr>
<tr><td><code>compute.requireOsLogin</code></td><td>SSH without OS Login</td></tr>
</tbody></table></div>
<div class="key"><b>Remember</b>IAM = <b>who</b> can do what. Org policy = <b>what</b> is allowed at all. A landing zone (or the "enterprise foundations blueprint") sets these up before workloads move in.</div>`},

{id:'d3-iam', t:'IAM: roles, least privilege, separation of duties', h:`
<p>IAM answers: <b>who</b> (principal) can do <b>what</b> (role) on <b>which resource</b>.</p>
<div class="flow">
<div style="--c:var(--graphite)">Principal<small>user, group, service account, domain</small></div>
<div style="--c:var(--sage)">Role<small>a set of permissions</small></div>
<div style="--c:var(--ochre)">Resource<small>org, folder, project, bucket…</small></div>
</div>
<h4>Three kinds of roles</h4>
<ul><li><b>Basic roles:</b> Owner, Editor, Viewer. Very broad. <b>Avoid in production.</b></li>
<li><b>Predefined roles:</b> made by Google for each service, e.g., <code>roles/bigquery.dataViewer</code>, <code>roles/compute.instanceAdmin.v1</code>. Use these first.</li>
<li><b>Custom roles:</b> your own list of permissions when no predefined role fits. Made at organization or project level (not folder). You must maintain them.</li></ul>
<h4>Best practices (exam favourites)</h4>
<ul><li><b>Least privilege:</b> give the smallest role, on the smallest resource, for the shortest time.</li>
<li><b>Grant roles to groups</b>, not to single users. People join and leave groups; policies stay clean.</li>
<li><b>Separation of duties:</b> the person who writes code should not approve and deploy it alone; key admins should not use the keys; network admins separate from app teams (Shared VPC).</li>
<li><b>IAM Conditions:</b> access only until a date, or only for resources with a name prefix.</li>
<li><b>Privileged Access Manager:</b> just-in-time, temporary elevated access with approval.</li>
<li><b>IAM Recommender:</b> finds and removes unused permissions.</li>
<li>Billing roles are separate: Billing Account Administrator, Billing Account User, Billing Viewer.</li></ul>
<div class="trap"><b>Exam trap</b><br>"Give the developer Project Editor so they can work fast" — wrong. Pick the predefined role that matches the task, given to a group.</div>`},

{id:'d3-sa', t:'Service accounts and keys', h:`
<p>A <b>service account</b> is an identity for a program, not a person. A VM, Cloud Run service or pipeline uses it to call Google APIs.</p>
<h4>From best to worst way to give a program access</h4>
<div class="hbars">
<div class="hb"><span>Attached service account</span><div><i style="width:100%;--c:var(--sage)"></i><em>Code on Google Cloud (VM, Cloud Run, GKE with Workload Identity) gets short-lived tokens automatically.</em></div></div>
<div class="hb"><span>Workload Identity Federation</span><div><i style="width:85%;--c:var(--sage)"></i><em>Code outside Google (AWS, Azure, GitHub Actions, on-prem with OIDC/SAML) swaps its own token for a Google token. No keys.</em></div></div>
<div class="hb"><span>Service account impersonation</span><div><i style="width:70%;--c:var(--graphite)"></i><em>A user or SA briefly acts as another SA (role: Service Account Token Creator). Good for admins and testing.</em></div></div>
<div class="hb"><span>Service account key file</span><div><i style="width:25%;--c:var(--brick)"></i><em>A long-lived secret. Can leak. Last choice — rotate and store in Secret Manager if you must.</em></div></div>
</div>
<ul><li>One service account per app/purpose, with only the roles it needs.</li>
<li>Don't use the <b>default Compute Engine service account</b> with the Editor role in production; make your own.</li>
<li>Role <b>Service Account User</b> lets someone attach (run as) a service account — this is powerful; give it carefully.</li></ul>
<div class="key"><b>Remember</b>"Avoid storing credentials" or "GitHub/AWS must deploy to Google Cloud" → Workload Identity Federation.</div>`},

{id:'d3-ident', t:'Users, Cloud Identity and single sign-on', h:`
<ul><li>People need a Google identity: <b>Cloud Identity</b> (free or premium) or <b>Google Workspace</b>.</li>
<li>Your company uses <b>Microsoft Active Directory</b>? (EHR does.) Use <b>Google Cloud Directory Sync (GCDS)</b> to copy users and groups one-way from AD to Cloud Identity.</li>
<li>Then use <b>SSO with SAML</b> (AD FS or Microsoft Entra ID) so users log in with their normal company password. Passwords stay in AD.</li>
<li><b>Workforce Identity Federation:</b> let users from an external identity provider use Google Cloud <b>without</b> syncing accounts.</li>
<li>Turn on <b>2-step verification</b> (security keys for admins).</li>
<li>Super admin accounts: few, protected, not for daily work.</li></ul>
<div class="flow">
<div style="--c:var(--graphite)">Active Directory<small>source of truth</small></div>
<div style="--c:var(--sage)">GCDS<small>syncs users and groups</small></div>
<div style="--c:var(--ochre)">Cloud Identity<small>Google identities</small></div>
<div style="--c:var(--brick)">SAML SSO<small>log in with AD password</small></div>
</div>
<div class="key"><b>Remember</b>AD to Google: GCDS for sync + SAML SSO for login. Customers of your app (not employees) → Identity Platform.</div>`},

{id:'d3-keys', t:'Encryption, Cloud KMS and Secret Manager', h:`
<p>Google <b>always encrypts</b> data at rest and in transit by default. The question is <b>who controls the keys</b>.</p>
<div class="tw"><table class="stack"><thead><tr><th>Option</th><th>Who holds the key</th><th>When</th></tr></thead><tbody>
<tr><td><b>Google default encryption</b></td><td>Google, fully automatic</td><td>Most data, no special rule</td></tr>
<tr><td><b>CMEK</b> (customer-managed keys) in <b>Cloud KMS</b></td><td>You create, rotate, disable, destroy keys in Cloud KMS; Google services use them</td><td>Compliance says "you must control keys / rotate / revoke"</td></tr>
<tr><td><b>Cloud HSM</b></td><td>Your CMEK lives in a hardware security module (FIPS 140-2 Level 3)</td><td>Rules need hardware-protected keys</td></tr>
<tr><td><b>Cloud EKM</b> (external key manager)</td><td>Key stays outside Google, with a partner key manager</td><td>Key must never be stored at Google (sovereignty)</td></tr>
<tr><td><b>CSEK</b> (customer-supplied keys)</td><td>You send the key with each request; Google does not store it</td><td>Only Cloud Storage and Compute Engine; rare</td></tr>
</tbody></table></div>
<ul><li><b>Envelope encryption:</b> data is locked with a data key (DEK); the DEK is locked with a key-encryption key (KEK) in KMS.</li>
<li>Set <b>automatic rotation</b> for symmetric keys (for example every 90 days).</li>
<li><b>Separation of duties:</b> put keys in a separate project. Key admins get <code>cloudkms.admin</code> but not encrypt/decrypt; apps get <code>cloudkms.cryptoKeyEncrypterDecrypter</code>.</li>
<li>Destroying a key makes data encrypted with it <b>unreadable</b> (crypto-shredding).</li>
<li><b>Autokey</b> can create CMEK keys automatically for new resources.</li></ul>
<h4>Secret Manager</h4>
<ul><li>Store passwords, API keys, certificates. Versioned, IAM-controlled, audited. Rotation reminders.</li>
<li>Never put secrets in code, images or plain environment files.</li></ul>
<h4>Data in use</h4>
<ul><li><b>Confidential VMs / Confidential GKE nodes</b> keep memory encrypted while working.</li></ul>
<div class="key"><b>Remember</b>"Control and rotate keys" → CMEK with Cloud KMS. "Keys outside Google" → Cloud EKM. "Store a DB password" → Secret Manager.</div>`},

{id:'d3-perim', t:'Stop data leaks: VPC Service Controls and security controls', h:`
<svg class="dg" viewBox="0 0 360 150" role="img" aria-label="A service perimeter around BigQuery and Cloud Storage. Access from inside is allowed. Copying data to a bucket outside the perimeter is blocked.">
<rect x="10" y="16" width="230" height="120" rx="14" fill="none" stroke="var(--brick)" stroke-width="3" stroke-dasharray="8 5"/>
<text x="24" y="38" font-size="14" font-weight="700">Service perimeter</text>
<rect x="26" y="52" width="94" height="36" rx="8" fill="var(--soft)" stroke="var(--graphite)" stroke-width="2"/><text x="73" y="75" font-size="13" text-anchor="middle">BigQuery</text>
<rect x="130" y="52" width="96" height="36" rx="8" fill="var(--soft)" stroke="var(--graphite)" stroke-width="2"/><text x="178" y="75" font-size="13" text-anchor="middle">Cloud Storage</text>
<text x="125" y="118" font-size="13" text-anchor="middle">Projects inside talk freely</text>
<rect x="270" y="52" width="82" height="36" rx="8" fill="var(--soft)" stroke="var(--mute)" stroke-width="2"/><text x="311" y="68" font-size="12" text-anchor="middle">Outside</text><text x="311" y="82" font-size="12" text-anchor="middle">bucket</text>
<line x1="226" y1="70" x2="268" y2="70" stroke="var(--brick)" stroke-width="3"/><text x="247" y="60" font-size="20" text-anchor="middle" font-weight="800" style="fill:var(--brick)">×</text>
</svg>
<ul><li><b>VPC Service Controls</b> draw a <b>perimeter</b> around Google services (BigQuery, Cloud Storage, Agent Platform…) in chosen projects.</li>
<li>Data cannot be copied <b>out</b> of the perimeter, <b>even by someone with valid credentials</b> (stops insiders and stolen keys).</li>
<li><b>Access levels</b> (from Access Context Manager) allow entry from trusted IPs or devices. <b>Ingress/egress rules</b> allow specific exceptions. <b>Dry-run mode</b> tests rules first.</li></ul>
<div class="key"><b>Remember</b>IAM checks <b>who</b> you are. VPC Service Controls checks <b>where</b> the request comes from and where data goes. Use both.</div>
<h4>Other security controls in the guide</h4>
<ul><li><b>Context-aware access:</b> allow access only from company devices, certain countries or IP ranges.</li>
<li><b>Organization policies</b> and <b>hierarchical firewall policies</b> (see earlier lessons).</li>
<li><b>Auditing:</b> Cloud Audit Logs (see the audit lesson).</li>
<li><b>Security Command Center (SCC):</b> one dashboard for misconfigurations, vulnerabilities, threats (Event Threat Detection, Container Threat Detection), and compliance reports.</li>
<li><b>Shielded VMs</b>, <b>OS Login</b>, <b>private clusters</b>, <b>Cloud Armor</b>.</li></ul>`},

{id:'d3-remote', t:'Secure remote access (zero trust)', h:`
<p>Old way: VPN into the office network and you can reach everything. New way (<b>zero trust</b>, BeyondCorp): check <b>every request</b> — who are you, is your device safe — no matter where you are.</p>
<div class="tw"><table class="stack"><thead><tr><th>Tool</th><th>What it does</th></tr></thead><tbody>
<tr><td><b>Identity-Aware Proxy (IAP)</b></td><td>Puts a login check in front of web apps on App Engine, Cloud Run, GKE or behind a load balancer. Also <b>TCP forwarding</b>: SSH/RDP to VMs with <b>no public IP</b> and no bastion host.</td></tr>
<tr><td><b>Chrome Enterprise Premium</b></td><td>Google's zero-trust package (was BeyondCorp Enterprise): context-aware access to apps, data-loss protection and threat protection in the Chrome browser.</td></tr>
<tr><td><b>Service account impersonation</b></td><td>Admins get short-lived rights of a service account, without key files. Every use is logged.</td></tr>
<tr><td><b>Workload Identity Federation</b></td><td>Workloads outside Google (AWS, Azure, CI/CD, on-prem) get Google access without keys.</td></tr>
</tbody></table></div>
<div class="key"><b>Remember</b>"Employees must reach an internal web app without a VPN" → IAP (+ context-aware access). "SSH without public IPs" → IAP TCP forwarding.</div>`},

{id:'d3-supply', t:'Software supply chain security', h:`
<p>Make sure the code you run is the code you meant to run — not changed by an attacker.</p>
<div class="flow">
<div style="--c:var(--graphite)">Source<small>reviewed code in Git</small></div>
<div style="--c:var(--sage)">Cloud Build<small>builds, signs, makes provenance</small></div>
<div style="--c:var(--ochre)">Artifact Registry<small>stores images; Artifact Analysis scans for vulnerabilities</small></div>
<div style="--c:var(--brick)">Binary Authorization<small>only signed, approved images deploy</small></div>
<div style="--c:var(--plum)">GKE / Cloud Run<small>runs it</small></div>
</div>
<ul><li><b>SLSA</b> is a framework of levels for build integrity. Cloud Build can produce SLSA provenance.</li>
<li><b>Assured Open Source Software:</b> open-source packages built and checked by Google.</li>
<li>Scan images, use minimal base images, pin versions, keep dependencies updated.</li>
<li>Store secrets in Secret Manager, not in images.</li></ul>
<div class="key"><b>Remember</b>"Only allow trusted container images in production" → Binary Authorization with attestations.</div>`},

{id:'d3-ai', t:'Securing AI', h:`
<ul><li><b>Model Armor:</b> screens prompts and responses of LLMs. Blocks <b>prompt injection</b> and jailbreaks, harmful content, malicious URLs, and <b>sensitive data leaks</b>. Works with any model.</li>
<li><b>Sensitive Data Protection</b> (was Cloud DLP): finds and classifies sensitive data (credit cards, ID numbers, health data) in Cloud Storage, BigQuery and text. <b>De-identifies</b> it: masking, redaction, tokenization, format-preserving encryption. Use it to clean training data and chat logs.</li>
<li><b>Secure model deployment:</b> private endpoints, VPC Service Controls around Agent Platform, CMEK for models and data, least-privilege service accounts, and audit logs.</li>
<li><b>Responsible AI:</b> safety filters on Gemini, grounding to cut hallucinations, <b>Explainable AI</b> (why did the model decide this?), model evaluation, and <b>human-in-the-loop</b> review for important outputs.</li>
<li><b>Data governance:</b> know where training data came from (Dataplex lineage); respect consent and privacy laws.</li></ul>
<div class="key"><b>Remember</b>Prompt injection / harmful prompts → Model Armor. PII in data → Sensitive Data Protection. "AI decisions must be explainable and auditable" (Altostrat) → Explainable AI + audit logs + model evaluation.</div>`},

{id:'d3-comp', t:'Compliance: laws, industries, certifications', h:`
<p>Google Cloud follows a <b>shared responsibility model</b>: Google secures the cloud (buildings, hardware, base services). <b>You</b> secure what you put in it (IAM, data, settings, app code).</p>
<div class="tw"><table class="stack"><thead><tr><th>Rule</th><th>About</th><th>What you do on Google Cloud</th></tr></thead><tbody>
<tr><td><b>HIPAA</b> (USA)</td><td>Health record privacy</td><td>Sign a <b>BAA</b> with Google; use only HIPAA-covered services; encrypt, restrict access, audit logs (EHR!)</td></tr>
<tr><td><b>GDPR</b> (EU)</td><td>Personal data privacy of people in the EU</td><td>Keep data in EU regions (resource location policy), consent, right to delete, DPO, data minimisation (KnightMotives!)</td></tr>
<tr><td><b>COPPA</b> (USA)</td><td>Children's privacy (under 13)</td><td>Parental consent, collect less data, protect it</td></tr>
<tr><td><b>PCI DSS</b></td><td>Credit card data</td><td>Isolate the card environment (own project/VPC), tokenize card numbers, encrypt, log, scan</td></tr>
<tr><td><b>SOC 2</b></td><td>An audit report on security controls</td><td>Google has SOC reports (download in Compliance Reports Manager); your own app needs its own controls</td></tr>
<tr><td><b>ISO 27001, FedRAMP</b></td><td>Security standards / US government</td><td>Use Assured Workloads for regulated setups</td></tr>
</tbody></table></div>
<h4>Data sovereignty and residency</h4>
<ul><li><b>Resource location org policy</b> limits regions.</li>
<li><b>Assured Workloads:</b> sets up folders with controls for a regime (EU data boundary, FedRAMP, CJIS, IL4…): data location, personnel access, key controls.</li>
<li><b>Access Transparency</b> logs when Google staff touch your data; <b>Access Approval</b> makes them ask you first.</li>
<li>Cloud EKM for keys outside Google; sovereign cloud offerings with local partners.</li></ul>
<h4>Ownership of data</h4>
<p>You own your data. Google does not use it for ads. You can export it (no lock-in).</p>
<div class="key"><b>Remember</b>Health data → HIPAA + BAA. EU people → GDPR + EU regions. Kids → COPPA. Cards → PCI DSS + tokenization.</div>`},

{id:'d3-audit', t:'Audits and logs', h:`
<div class="tw"><table class="stack"><thead><tr><th>Cloud Audit Log type</th><th>Records</th><th>On by default?</th></tr></thead><tbody>
<tr><td><b>Admin Activity</b></td><td>Changes to settings and resources ("who created this VM?")</td><td>Always on, free, kept 400 days</td></tr>
<tr><td><b>Data Access</b></td><td>Who read or wrote data</td><td><b>Off</b> by default (except BigQuery). Turn on when needed; can be large and cost money</td></tr>
<tr><td><b>System Event</b></td><td>Google's automatic actions (e.g., live migration)</td><td>Always on</td></tr>
<tr><td><b>Policy Denied</b></td><td>Access blocked by a security policy (e.g., VPC Service Controls)</td><td>On (can exclude)</td></tr>
</tbody></table></div>
<ul><li>Keep logs longer than the defaults: use a <b>log sink</b> to send them to <b>Cloud Storage</b> (cheap, long-term, add Bucket Lock for no-delete), <b>BigQuery</b> (analysis), or <b>Pub/Sub</b> (to a SIEM like Splunk / Google Security Operations).</li>
<li><b>Aggregated sink</b> at the organization or folder: collect logs from all projects in one place.</li>
<li>Give auditors <b>read-only</b> roles such as Logs Viewer / Private Logs Viewer; separate from the people being audited.</li>
<li>Log buckets: <code>_Required</code> (audit admin logs, 400 days, cannot change) and <code>_Default</code> (30 days by default, can change).</li></ul>
<div class="key"><b>Remember</b>"Keep audit logs for 7 years, cannot be changed" → sink to Cloud Storage (Archive class) with retention policy + Bucket Lock.</div>`}
]);
