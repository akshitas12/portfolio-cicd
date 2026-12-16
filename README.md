# Automated CI/CD Pipeline Using GitHub Actions

[![CI/CD Pipeline](https://github.com/akshitas12/portfolio-cicd/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/akshitas12/portfolio-cicd/actions/workflows/ci-cd.yml)

A small portfolio website (HTML, CSS, JavaScript) used to learn
Continuous Integration and Continuous Deployment with GitHub Actions
and GitHub Pages.

**Live site:** https://akshitas12.github.io/portfolio-cicd/

## How the pipeline works

1. Push to `main` starts the workflow.
2. **Validate:** `tests/validate.js` checks required files and page structure.
3. **Build:** `scripts/build.js` packages the site into `dist/`.
4. **Deploy:** the package is published to GitHub Pages.

If validation fails, build and deploy are skipped and the live site stays unchanged.