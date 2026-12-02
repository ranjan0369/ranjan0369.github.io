// Dynamic content and interactivity for the portfolio

const experiences = [
	{
		role: 'DevOps and Cloud Engineer',
		company: 'ScriptChain Health',
		dates: 'May 2026 - Present',
		location: 'San Francisco, CA',
		current: true,
		highlights: [
			'Architect AWS infrastructure (ECS Fargate, Cognito, RDS, DynamoDB) for a HIPAA-aligned B2C healthcare platform that integrates with Epic and Cerner through FHIR R4 APIs.',
			'Engineer a hybrid push-notification MFA architecture that pairs Terraform-provisioned AWS Cognito custom authentication flows with device-resident cryptographic keys (iOS Secure Enclave, Android StrongBox) and number-matching approval, backed by FastAPI, FCM, and Redis.',
			'Set up a GitHub Actions CI/CD pipeline for an Angular/Capacitor mobile app with TruffleHog secrets scanning, Snyk SAST, automated code signing, and manual approval gates, moving distribution from Firebase App Distribution to tag-triggered TestFlight and Google Play internal-track uploads with CI-driven versioning.',
			'Harden the backend supply chain by pinning container base images by digest, hash-pinning Python dependencies, pinning GitHub Actions to commit SHAs, and adding git-history secret scanning, image vulnerability scanning, and weekly Dependabot updates.',
			'Enforce non-root users and read-only root filesystems on ECS Fargate tasks, add CODEOWNERS and a security policy, and draft a branch-protection ruleset requiring code-owner review, required status checks, and signed commits.',
			'Remediate backend API security findings covering secrets management, fail-closed configuration, PII-safe logging, and safe database migrations.',
			'Secure the EHR OAuth return flow for Epic, Cerner, and Athena using iOS Universal Links and Android App Links instead of custom URL schemes, returning the session token in the URL fragment to prevent token interception.',
			"Design an on-premises K3s deployment for hospital customers that keeps PHI inside the institution's boundary, using Vault, MinIO, Prometheus/Grafana, and a WAF/DMZ layer, prototyped on self-managed K3s on EC2."
		]
	},
	{
		role: 'DevOps Engineer',
		company: 'Identv Nepal Pvt. Ltd.',
		dates: 'Nov 2021 - Mar 2025',
		location: 'Remote',
		highlights: [
			'Designed and deployed scalable AWS infrastructure across EKS, RDS, S3, and IAM for business-critical applications, keeping workloads available at 99.9% uptime.',
			'Automated environment provisioning with Terraform and Ansible so new environments came up from code rather than manual setup, cutting setup time considerably.',
			'Built and optimized CI/CD pipelines in CircleCI and GitHub Actions covering build, test, and deployment stages, increasing deployment frequency.',
			'Implemented secure IAM policies and encryption practices across AWS accounts and services, keeping the platform aligned with industry security standards.',
			'Integrated Prometheus and Grafana monitoring with dashboards and alert rules that flagged issues early, so problems were resolved before they affected users.',
			'Authored detailed cloud architecture documentation supporting knowledge sharing, onboarding of new engineers, and compliance reviews.'
		]
	},
	{
		role: 'Network & Security Engineer',
		company: 'Cloudtech Solutions Pvt. Ltd.',
		dates: 'Jun 2019 - Oct 2021',
		location: 'Kathmandu, Nepal',
		highlights: [
			'Designed secure hybrid network architectures combining VPNs, VLANs, and firewalls to segment traffic and control access between sites.',
			'Automated routine network provisioning and monitoring tasks with Bash scripts, reducing manual configuration work and improving visibility into network health.',
			'Developed standard operating procedures covering LAN/WAN security and compliance, giving the team a consistent reference for daily operations and audits.'
		]
	}
];

const projects = [
	{
		title: 'EKS Setup with Terraform',
		category: 'Infrastructure as Code',
		description: 'Automated provisioning of an AWS EKS cluster with VPC networking, IAM roles for service accounts, managed node groups, and cluster add-ons, plus the AWS Load Balancer Controller and EBS-backed persistent storage.',
		tech: ['Terraform', 'AWS EKS', 'IRSA', 'AWS LB Controller', 'EBS'],
		link: 'https://github.com/ranjan0369/eks-provisioner-terraform'
	},
	{
		title: 'Supply-Chain-Secured Container Pipeline',
		category: 'DevSecOps',
		description: 'GitHub Actions pipeline with digest-pinned base images, SHA-pinned actions, TruffleHog secret scanning, and Trivy scanning that fails builds on critical findings. Every image gets a Syft SBOM and a cosign signature.',
		tech: ['GitHub Actions', 'TruffleHog', 'Trivy', 'Syft', 'cosign', 'Dependabot']
	},
	{
		title: 'Mobile App Analytics Dashboard Infrastructure',
		category: 'Cloud Architecture',
		description: 'ECS Fargate infrastructure for an internal FastAPI + Angular dashboard, with a dedicated analytics RDS database as the data-minimization boundary and scheduled ingestion of de-identified aggregates.',
		tech: ['ECS Fargate', 'RDS', 'FastAPI', 'Secrets Manager', 'IAM']
	},
	{
		title: 'K3s Provisioning with Ansible',
		category: 'Kubernetes',
		description: 'Ansible playbooks that install and configure K3s on lightweight servers for client retail systems, with roles for TLS certificates, ingress, and automatic updates across store locations.',
		tech: ['Ansible', 'K3s', 'TLS', 'Ingress']
	},
	{
		title: 'Database Backup Automation',
		category: 'Reliability',
		description: 'Kubernetes CronJob that dumps MongoDB on a schedule and ships compressed backups to AWS S3 and Azure Blob, with retention rules, integrity checks, failure alerting, and a documented restore procedure.',
		tech: ['Kubernetes', 'MongoDB', 'AWS S3', 'Azure Blob']
	},
	{
		title: 'Multi-AZ Patroni Cluster',
		category: 'High Availability',
		description: 'Highly available multi-AZ PostgreSQL cluster managed by Patroni, with infrastructure provisioned by Terraform and configured with Ansible.',
		tech: ['Terraform', 'Ansible', 'PostgreSQL', 'Patroni'],
		link: 'https://github.com/ranjan0369/multi-az-patroni-cluster'
	},
	{
		title: 'Nomad Cluster Provisioning',
		category: 'Orchestration',
		description: 'Ansible playbooks that automate deployment of a HashiCorp Nomad cluster for running containerized workloads.',
		tech: ['Ansible', 'Nomad', 'Bash'],
		link: 'https://github.com/ranjan0369/nomad-cluster-provisioner'
	},
	{
		title: 'Facial Expression Recognition',
		category: 'Machine Learning',
		description: 'Final-year engineering project that recognizes human facial expressions from images using the Fisherfaces algorithm.',
		tech: ['Python', 'OpenCV', 'NumPy', 'scikit-learn'],
		link: 'https://github.com/ranjan0369/facial-expression-recognition-system'
	},
	{
		title: 'Sentiment Analysis',
		category: 'Machine Learning',
		description: 'Text classifier that labels sentiment as positive or negative using TF-IDF features and logistic regression.',
		tech: ['Python', 'scikit-learn', 'Pandas'],
		link: 'https://github.com/ranjan0369/sentiment-analysis'
	}
];

const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

function renderExperience() {
	const list = document.getElementById('experience-list');
	if (!list) return;
	list.innerHTML = experiences.map(exp => `
		<li class="timeline-item${exp.current ? ' current' : ''}">
			<div class="tl-when">
				<p class="tl-dates">${exp.dates}</p>
				<p class="tl-location">${exp.location}</p>
			</div>
			<div class="tl-body">
				<div class="tl-head">
					<h3 class="tl-role">${exp.role}</h3>
					${exp.current ? '<span class="badge">Current</span>' : ''}
				</div>
				<p class="tl-company">${exp.company}</p>
				<ul class="tl-points">${exp.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
			</div>
		</li>
	`).join('');
}

function renderProjects() {
	const grid = document.getElementById('project-list');
	if (!grid) return;
	grid.innerHTML = projects.map(p => `
		<article class="project">
			<span class="project-category">${p.category}</span>
			<h3>${p.title}</h3>
			<p class="project-desc">${p.description}</p>
			<ul class="chips">${p.tech.map(t => `<li>${t}</li>`).join('')}</ul>
			<div class="project-footer">
				${p.link
					? `<a class="text-link" href="${p.link}" target="_blank" rel="noopener">${icon('i-github')}View on GitHub</a>`
					: '<span class="meta">Professional work · private repository</span>'}
			</div>
		</article>
	`).join('');
}

function setYear() {
	const el = document.getElementById('year');
	if (el) el.textContent = String(new Date().getFullYear());
}

// Mobile navigation toggle
function setupNavToggle() {
	const btn = document.getElementById('nav-toggle');
	const nav = document.getElementById('primary-nav');
	if (!btn || !nav) return;

	const setOpen = (open) => {
		nav.classList.toggle('open', open);
		btn.setAttribute('aria-expanded', String(open));
		btn.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
	};

	btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
	nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && nav.classList.contains('open')) {
			setOpen(false);
			btn.focus();
		}
	});
}

// Header border once the page is scrolled
function setupHeaderShadow() {
	const header = document.getElementById('site-header');
	if (!header) return;
	const update = () => header.classList.toggle('scrolled', window.scrollY > 8);
	update();
	window.addEventListener('scroll', update, { passive: true });
}

// Highlight the nav link for the section currently in view
function setupActiveNav() {
	const links = Array.from(document.querySelectorAll('.nav ul a[href^="#"]'));
	const sections = links
		.map(a => document.querySelector(a.getAttribute('href')))
		.filter(Boolean);
	if (!sections.length || !('IntersectionObserver' in window)) return;

	const setActive = (id) => {
		links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
	};

	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) setActive(entry.target.id);
		});
	}, { rootMargin: '-45% 0px -50% 0px' });

	sections.forEach(s => observer.observe(s));

	// The last section is short, so it may never reach the middle of the viewport
	window.addEventListener('scroll', () => {
		const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
		if (atBottom) setActive(sections[sections.length - 1].id);
	}, { passive: true });
}

function init() {
	renderExperience();
	renderProjects();
	setYear();
	setupNavToggle();
	setupHeaderShadow();
	setupActiveNav();
}

document.addEventListener('DOMContentLoaded', init);
