import PocketPortfolio from "@/components/ui/pocket-portfolio"
import monogram from "@/assets/monogram.svg"
import { projects } from "@/projects"

export default function App() {
  return (
    <PocketPortfolio
      name="Marjan Maulataufik"
      handle="Marjan Maulataufik"
      email="marjanmaulataufik@gmail.com"
      location="Indonesia (UTC+7)"
      timeZone="Asia/Jakarta"
      portrait={monogram}
      portraitAlt="Marjan Maulataufik, monogram"
      accent="#ffb43f"
      accentForeground="#141414"
      theme="light"
      defaultOpen={["info", "contact"]}
      collapsedProjects={3}
      languages={[
        {
          code: "EN",
          bio: "I’m Marjan. I keep employee data accurate, auditable and ready to use. For 6+ years at Telkom Indonesia I have worked on data quality, governance, reporting and process automation in SAP HCM.",
          labels: { services: "Focus", hello: "Email me", showAll: "Show all projects" },
        },
      ]}
      services={[
        "Data validation",
        "Data quality monitoring",
        "Anomaly detection",
        "Root-cause analysis",
        "Reporting",
        "Process automation",
      ]}
      experience={[
        { years: "2020 — Now", role: "Employee Data Operations Specialist", org: "Telkom Indonesia" },
        { years: "2025 — 26", role: "Researcher", org: "Happy City Hub" },
        { years: "2018 — 20", role: "AEI Shop Engineer", org: "Dirgantara Indonesia" },
        { years: "2017", role: "Back End Developer", org: "Travorama" },
      ]}
      records={[
        {
          heading: "Education",
          rows: [{ years: "2013 — 17", role: "Telecommunications Engineering, Bachelor’s", org: "Polban" }],
        },
        {
          heading: "Certifications",
          rows: [
            { years: "Google", role: "Advanced Data Analytics", org: "" },
            { years: "IBM", role: "Data Analyst Specialization", org: "" },
            { years: "IBM", role: "Data Science Professional", org: "" },
            { years: "Other", role: "Digital Product Management", org: "" },
          ],
        },
      ]}
      clients={[
        { name: "SAP HCM", mark: "stack" },
        { name: "Python", mark: "wave" },
        { name: "SQL", mark: "hash" },
        { name: "Reconciliation", mark: "half" },
        { name: "Data governance", mark: "orbit" },
        { name: "Audit trail", mark: "spark" },
      ]}
      availability="Happy to talk about data operations"
      socials={[
        { label: "LinkedIn", href: "https://www.linkedin.com/in/marjanmaula", handle: "in/marjanmaula" },
        { label: "GitHub", href: "https://github.com/marjanmaula", handle: "marjanmaula" },
      ]}
      projects={projects}
      workNote="Employer projects are described without employee records, pay amounts or internal documents."
    />
  )
}
