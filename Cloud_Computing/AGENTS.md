# AGENTS.md — Cloud Computing Course Repository

This is an **educational repository** for a Cloud Computing course (CSIT 8th Sem). It contains course materials, syllabi, and AWS certification study guides — **not a software project**.

## Repository Structure

```
Cloud_Computing/
├── cc_syllabus.md                 # Course syllabus
├── Unit 3 - Cloud Virtualization Technology.pdf  # Lecture notes
└── AWS-Cloud/          # AWS course materials (cloned from upstream)
    ├── A. Syllabus/
    ├── Part I - Introduction to Cloud Computing/
    ├── Part II - AWS Certified Cloud Practitioner (CLF-C02)/
    ├── Part III - AWS Certified Solutions Architect Associate (SAA-C03)/
    └── Part IV - Entry Level AWS Cloud Engineer Job Skills/
```

## What Agents Should Know

- **No build, test, lint, or deploy commands** — this is not code
- **No package.json, requirements.txt, Cargo.toml, or similar** — no dependencies to install
- **Primary use case**: Reading/studying course content, navigating PDFs and markdown
- **Git history**: Likely minimal; upstream is `` (appears to be a cloned course repo)

## Useful Actions for Agents

- Search content: `grep -r "topic" "AWS-Cloud/"`
- List all markdown files: `Get-ChildItem -Recurse -Filter "*.md" "AWS-Cloud/"`
- View syllabus: `cat cc_syllabus.md`

## Do Not

- Try to run `npm install`, `pip install`, `cargo build`, etc.
- Look for CI/CD pipelines, Dockerfiles, or infrastructure-as-code
- Expect typical software project conventions (src/, tests/, etc.)