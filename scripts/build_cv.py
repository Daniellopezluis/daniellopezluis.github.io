"""Generate static EN and ES PDF CVs for lifesheet using headless Chrome."""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parent.parent
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

COMMON_CSS = """
@page {
  size: A4;
  margin: 10mm 13mm;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  color: #141518;
  background: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  font-size: 8.4pt;
  line-height: 1.35;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
a { color: #141518; text-decoration: none; border-bottom: 0.5pt solid #b8bcc4; }
.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14pt;
  padding-bottom: 6pt;
  margin-bottom: 7pt;
  border-bottom: 1.4pt solid #141518;
}
.name {
  font-size: 16pt;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.1;
  margin: 0 0 1.5pt;
}
.role {
  font-family: Consolas, 'Cascadia Mono', 'Courier New', monospace;
  font-size: 7.9pt;
  color: #4f545e;
  margin: 0;
}
.contact {
  text-align: right;
  font-family: Consolas, 'Cascadia Mono', 'Courier New', monospace;
  font-size: 7.6pt;
  color: #363940;
  line-height: 1.45;
}
.summary {
  margin: 0 0 7pt;
  color: #24262b;
  font-size: 8.3pt;
}
h2 {
  font-family: Consolas, 'Cascadia Mono', 'Courier New', monospace;
  font-size: 7.3pt;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #141518;
  border-bottom: 0.5pt solid #cfd3db;
  padding-bottom: 2pt;
  margin: 8pt 0 5pt;
}
.job {
  margin-bottom: 5.5pt;
  break-inside: avoid;
  page-break-inside: avoid;
}
.job-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10pt;
  margin-bottom: 1.5pt;
}
.company {
  font-weight: 700;
  font-size: 8.9pt;
  color: #141518;
}
.sep { color: #8c919c; }
.job-role {
  font-weight: 500;
  font-size: 8.5pt;
  color: #2c2f36;
}
.period {
  font-family: Consolas, 'Cascadia Mono', 'Courier New', monospace;
  font-size: 7.2pt;
  color: #555963;
  white-space: nowrap;
}
ul {
  margin: 1.5pt 0 2pt;
  padding-left: 12pt;
}
li {
  margin-bottom: 1.2pt;
  color: #24262b;
}
.stack {
  font-family: Consolas, 'Cascadia Mono', 'Courier New', monospace;
  font-size: 7.1pt;
  color: #5a5f69;
  margin: 1.5pt 0 0;
}
.edu-detail {
  margin: 1.5pt 0 0;
  color: #24262b;
}
.skills-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3pt 16pt;
  break-inside: avoid;
}
.skill-row {
  display: grid;
  grid-template-columns: 74pt 1fr;
  gap: 6pt;
  font-size: 8pt;
  align-items: baseline;
}
.skill-key {
  font-family: Consolas, 'Cascadia Mono', 'Courier New', monospace;
  font-size: 7pt;
  color: #4f545e;
}
.footer-line {
  margin: 1.5pt 0 0;
  font-size: 8.1pt;
  color: #24262b;
}
"""

CVS = {
    "en": {
        "out": ROOT / "daniel_lopez_cv.pdf",
        "lang": "en",
        "role": "Senior Software Engineer · Madrid, Spain (Remote)",
        "summary": (
            "Senior Software Engineer with 10+ years of experience across frontend architecture, "
            "full-stack product delivery, and cloud infrastructure. Extreme Programming (XP) evangelist "
            "focused on bridging product, leadership, and engineering while improving team workflows "
            "so engineers deliver clean, standards-aligned software unburdened."
        ),
        "headings": {
            "experience": "Experience",
            "education": "Education",
            "skills": "Technical Stack",
            "credentials": "Certifications, Languages & Interests",
        },
        "experience": [
            {
                "company": "Deel",
                "role": "Senior Frontend Engineer — Engage Performance",
                "period": "Oct 2024 — Present · Remote",
                "bullets": [
                    "Leading frontend technical reference on the Engage Performance team, bridging product vision, leadership priorities, and engineering execution.",
                    "Build and evolve talent and performance management experiences in React and TypeScript for global distributed teams.",
                    "Continuously refine team workflows, code review practices, and frontend standards to unburden teammates and maintain high delivery quality.",
                ],
                "stack": "React · TypeScript · Frontend Architecture · Engineering Workflows",
            },
            {
                "company": "The Knot Worldwide",
                "role": "Senior Frontend Engineer — Growth",
                "period": "Aug 2023 — Oct 2024 · Remote",
                "bullets": [
                    "Key member of the Growth team across The Knot brand, owning and enhancing high-engagement features such as the style quiz.",
                    "Improved frontend reliability and routing resilience at marketplace scale, eliminating broken paths and 404 errors.",
                    "Collaborated closely with product managers, designers, and engineers while mentoring developers through reviews and best practices.",
                ],
                "stack": "React · Next.js · TypeScript · Sass · AWS · Jenkins · Honeybadger",
            },
            {
                "company": "Thoughtworks",
                "role": "Software Engineer",
                "period": "Sep 2020 — Jun 2023 · Madrid / Remote",
                "bullets": [
                    "Led cross-functional product teams delivering scalable full-stack solutions aligned with business outcomes.",
                    "Championed Extreme Programming (XP) practices—TDD, pair programming, CI/CD, and Infrastructure as Code—while mentoring junior engineers.",
                ],
                "stack": "TypeScript · React · Next.js · Node.js · NestJS · Python · Scala · AWS · Terraform · Docker · GitHub Actions · Datadog",
            },
            {
                "company": "Buyviu",
                "role": "Software Engineer",
                "period": "Jun 2019 — Sep 2020 · Madrid",
                "bullets": [
                    "Scaled eCommerce and marketplace search features within a flat-hierarchy XP team practicing pair programming, TDD, TBD, CI/CD, and IaC.",
                ],
                "stack": "React · TypeScript · Node.js · Python · Django · Kotlin · Elasticsearch · AWS · Terraform · Docker",
            },
            {
                "company": "PredictX",
                "role": "Frontend Engineer",
                "period": "Jun 2018 — Jun 2019 · Madrid",
                "bullets": [
                    "Built data-intensive enterprise analytics interfaces to make complex multi-source business datasets clear and actionable.",
                ],
                "stack": "React · Angular · TypeScript · NgRx · SCSS · Node.js",
            },
            {
                "company": "EpicLabs.io",
                "role": "Software Engineer",
                "period": "Feb 2017 — Jun 2018 · Madrid",
                "bullets": [
                    "Delivered Agile frontend applications for digital transformation clients with automated end-to-end testing and containerized workflows.",
                ],
                "stack": "Angular · TypeScript · JavaScript · Node.js · Docker · Selenium",
            },
            {
                "company": "source{d}",
                "role": "Developer Relations Engineer",
                "period": "Jun 2016 — Feb 2017 · Madrid",
                "bullets": [
                    "Evaluated backend, infrastructure, and DevOps talent and partnered directly with CTOs (Runtastic, Heetch, Accenture, Zenly) at an ML-on-code startup analyzing 16M+ GitHub repositories.",
                ],
                "stack": "Go · JavaScript · DevOps · Technical Evaluation",
            },
        ],
        "education": {
            "institution": "Universidad Simón Bolívar",
            "degree": "B.Sc. in Electronic Engineering & Computer Science",
            "period": "Sep 2008 — Jun 2015 · Sartenejas, Caracas",
            "detail": (
                "Rigorous experimental foundation across physics, circuits, electromagnetism, digital systems, "
                "and signal labs. Computer Science Teaching Assistant (2012–2015), leading undergraduate labs and syllabus reviews."
            ),
        },
        "skills": [
            ("Languages", "TypeScript, JavaScript, Python, Scala"),
            ("Frameworks", "React, Next.js, Node.js, NestJS"),
            ("Cloud & Infra", "AWS, GCP, Terraform, Docker"),
            ("CI/CD & Obs.", "GitHub Actions, Jenkins, Datadog, Grafana, Kibana, Honeybadger"),
            ("Databases", "PostgreSQL, MySQL, DynamoDB, MongoDB, Elasticsearch"),
            ("Practices", "Extreme Programming (XP), TDD, CI/CD, IaC, Pair Programming"),
        ],
        "certs": "AWS Partner: Accreditation (Technical) · Capture the Flag (Mediterranean Edition) · Try Docker",
        "langs_interests": "Spanish (Native) · English (Full Professional)  |  Interests: Fitness, Music, Tech & AI",
    },
    "es": {
        "out": ROOT / "daniel_lopez_cv_es.pdf",
        "lang": "es",
        "role": "Senior Software Engineer · Madrid, España (Remoto)",
        "summary": (
            "Senior Software Engineer con más de 10 años de experiencia en arquitectura frontend, "
            "entrega de producto full-stack e infraestructura cloud. Evangelista de Extreme Programming (XP) "
            "enfocado en conectar producto, liderazgo e ingeniería y pulir flujos de trabajo para que los equipos "
            "entreguen software limpio y sostenible sin fricción."
        ),
        "headings": {
            "experience": "Experiencia",
            "education": "Educación",
            "skills": "Stack Técnico",
            "credentials": "Certificaciones, Idiomas e Intereses",
        },
        "experience": [
            {
                "company": "Deel",
                "role": "Senior Frontend Engineer — Engage Performance",
                "period": "Oct 2024 — Actualidad · Remoto",
                "bullets": [
                    "Referente técnico frontend en el equipo de Engage Performance, conectando visión de producto, liderazgo y ejecución de ingeniería.",
                    "Desarrollo y evolución de experiencias de gestión de talento y rendimiento en React y TypeScript para equipos globales.",
                    "Mejora continua de flujos de trabajo, revisiones de código y estándares frontend para facilitar entregas limpias y sostenibles.",
                ],
                "stack": "React · TypeScript · Arquitectura Frontend · Flujos de Ingeniería",
            },
            {
                "company": "The Knot Worldwide",
                "role": "Senior Frontend Engineer — Growth",
                "period": "Ago 2023 — Oct 2024 · Remoto",
                "bullets": [
                    "Miembro clave del equipo de Growth en The Knot, impulsando funcionalidades de alto impacto como el style quiz.",
                    "Mejora de la fiabilidad frontend y resiliencia de enrutado a escala, eliminando rutas rotas y errores 404.",
                    "Colaboración estrecha con producto y diseño, además de mentoría técnica y revisiones de código.",
                ],
                "stack": "React · Next.js · TypeScript · Sass · AWS · Jenkins · Honeybadger",
            },
            {
                "company": "Thoughtworks",
                "role": "Software Engineer",
                "period": "Sep 2020 — Jun 2023 · Madrid / Remoto",
                "bullets": [
                    "Liderazgo técnico en equipos multidisciplinares entregando soluciones full-stack escalables alineadas a negocio.",
                    "Promoción activa de Extreme Programming (XP): TDD, pair programming, CI/CD e Infraestructura como Código, mentorizando a perfiles junior.",
                ],
                "stack": "TypeScript · React · Next.js · Node.js · NestJS · Python · Scala · AWS · Terraform · Docker · GitHub Actions · Datadog",
            },
            {
                "company": "Buyviu",
                "role": "Software Engineer",
                "period": "Jun 2019 — Sep 2020 · Madrid",
                "bullets": [
                    "Escalado de plataforma eCommerce y búsqueda en un equipo plano XP practicando pair programming, TDD, TBD, CI/CD e IaC.",
                ],
                "stack": "React · TypeScript · Node.js · Python · Django · Kotlin · Elasticsearch · AWS · Terraform · Docker",
            },
            {
                "company": "PredictX",
                "role": "Frontend Engineer",
                "period": "Jun 2018 — Jun 2019 · Madrid",
                "bullets": [
                    "Desarrollo de interfaces de analítica empresarial para transformar grandes volúmenes de datos en decisiones claras.",
                ],
                "stack": "React · Angular · TypeScript · NgRx · SCSS · Node.js",
            },
            {
                "company": "EpicLabs.io",
                "role": "Software Engineer",
                "period": "Feb 2017 — Jun 2018 · Madrid",
                "bullets": [
                    "Desarrollo de aplicaciones frontend ágiles para clientes de transformación digital con testing automatizado y Docker.",
                ],
                "stack": "Angular · TypeScript · JavaScript · Node.js · Docker · Selenium",
            },
            {
                "company": "source{d}",
                "role": "Developer Relations Engineer",
                "period": "Jun 2016 — Feb 2017 · Madrid",
                "bullets": [
                    "Evaluación técnica de perfiles backend, infraestructura y DevOps en contacto directo con CTOs (Runtastic, Heetch, Accenture, Zenly) en una startup de ML sobre +16M repositorios.",
                ],
                "stack": "Go · JavaScript · DevOps · Evaluación Técnica",
            },
        ],
        "education": {
            "institution": "Universidad Simón Bolívar",
            "degree": "Ingeniería Electrónica y Computación",
            "period": "Sep 2008 — Jun 2015 · Sartenejas, Caracas",
            "detail": (
                "Base experimental exigente en laboratorios de física, circuitos, electromagnetismo, sistemas digitales "
                "y señales. Auxiliar Docente de Computación (2012–2015), impartiendo laboratorios y revisando temarios."
            ),
        },
        "skills": [
            ("Lenguajes", "TypeScript, JavaScript, Python, Scala"),
            ("Frameworks", "React, Next.js, Node.js, NestJS"),
            ("Cloud e Infra", "AWS, GCP, Terraform, Docker"),
            ("CI/CD y Obs.", "GitHub Actions, Jenkins, Datadog, Grafana, Kibana, Honeybadger"),
            ("Bases de datos", "PostgreSQL, MySQL, DynamoDB, MongoDB, Elasticsearch"),
            ("Prácticas", "Extreme Programming (XP), TDD, CI/CD, IaC, Pair Programming"),
        ],
        "certs": "AWS Partner: Accreditation (Technical) · Capture the Flag (Mediterranean Edition) · Try Docker",
        "langs_interests": "Español (Nativo) · Inglés (Profesional Completo)  |  Intereses: Fitness, Música, Tecnología e IA",
    },
}


def render_html(cv: dict) -> str:
    jobs_html = "\n".join(
        f"""
        <article class="job">
          <div class="job-head">
            <div><span class="company">{j['company']}</span><span class="sep"> — </span><span class="job-role">{j['role']}</span></div>
            <span class="period">{j['period']}</span>
          </div>
          <ul>{''.join(f'<li>{b}</li>' for b in j['bullets'])}</ul>
          <p class="stack">{j['stack']}</p>
        </article>
        """
        for j in cv["experience"]
    )
    skills_html = "\n".join(
        f'<div class="skill-row"><span class="skill-key">{k}</span><span>{v}</span></div>'
        for k, v in cv["skills"]
    )
    edu = cv["education"]
    h = cv["headings"]
    return f"""<!DOCTYPE html>
<html lang="{cv['lang']}">
<head>
  <meta charset="UTF-8" />
  <title>Daniel Lopez Luis — CV</title>
  <style>{COMMON_CSS}</style>
</head>
<body>
  <header class="header">
    <div>
      <h1 class="name">Daniel Lopez Luis</h1>
      <p class="role">{cv['role']}</p>
    </div>
    <div class="contact">
      <div><a href="mailto:daniellopezluis@gmail.com">daniellopezluis@gmail.com</a></div>
      <div><a href="https://www.linkedin.com/in/daniellopezl/">linkedin.com/in/daniellopezl</a></div>
    </div>
  </header>

  <p class="summary">{cv['summary']}</p>

  <h2>{h['experience']}</h2>
  {jobs_html}

  <h2>{h['education']}</h2>
  <article class="job">
    <div class="job-head">
      <div><span class="company">{edu['institution']}</span><span class="sep"> — </span><span class="job-role">{edu['degree']}</span></div>
      <span class="period">{edu['period']}</span>
    </div>
    <p class="edu-detail">{edu['detail']}</p>
  </article>

  <h2>{h['skills']}</h2>
  <div class="skills-grid">{skills_html}</div>

  <h2>{h['credentials']}</h2>
  <p class="footer-line">{cv['certs']}</p>
  <p class="stack">{cv['langs_interests']}</p>
</body>
</html>
"""


def main() -> None:
    tmp_dir = ROOT / "scripts" / "_tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)
    for code, cv in CVS.items():
        html_path = tmp_dir / f"cv_{code}.html"
        html_path.write_text(render_html(cv), encoding="utf-8")
        out_pdf = cv["out"]
        cmd = [
            CHROME,
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={out_pdf}",
            html_path.as_uri(),
        ]
        subprocess.run(cmd, check=True)
        html_path.unlink(missing_ok=True)
        print(f"Generated {out_pdf} ({out_pdf.stat().st_size} bytes)")
    try:
        tmp_dir.rmdir()
    except OSError:
        pass


if __name__ == "__main__":
    main()
