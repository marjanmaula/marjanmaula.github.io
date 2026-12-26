import type { PocketProject } from "@/components/ui/pocket-portfolio"
import assignments from "@/assets/assignments.svg"
import catalogue from "@/assets/catalogue.svg"
import city from "@/assets/city.svg"
import diagnosis from "@/assets/diagnosis.svg"
import documents from "@/assets/documents.svg"
import log from "@/assets/log.svg"
import monthly from "@/assets/monthly.svg"
import negotiation from "@/assets/negotiation.svg"
import parts from "@/assets/parts.svg"
import policy from "@/assets/policy.svg"
import reconciliation from "@/assets/reconciliation.svg"
import reporting from "@/assets/reporting.svg"
import update from "@/assets/update.svg"
import validation from "@/assets/validation.svg"
import volume from "@/assets/volume.svg"
import web from "@/assets/web.svg"
import workflow from "@/assets/workflow.svg"

// Order matters: the first three show by default. Keep figures out of the card text; they belong in `facts` and `sections`.
export const projects: PocketProject[] = [
  {
    image: reconciliation,
    title: "Two-way SAP reconciliation",
    focus: ["Reconciliation", "Automation"],
    description: "Requests sat in one place and system changes in another, so gaps were easy to miss. I built a check that compares both sides automatically.",
    result: "Every gap appears in one report, with a trail an auditor can follow.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Period", value: "Ongoing" },
      { label: "Scale", value: "Hundreds of requests a month" },
      { label: "Tools", value: "Python, pandas, SAP HCM, Excel" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "A request can go unprocessed, or a record can change with no request behind it. Spot checks catch neither reliably."
      },
      {
        heading: "Approach",
        steps: [
          "Read the request list, the SAP change log and the HR master data, whatever the file layout.",
          "Standardise IDs, dates and text so formatting never counts as a difference.",
          "Match each system action to its request type through a mapping table, then by effective date.",
          "Compare the matched records field by field."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Request with no system change",
          "System change with no request",
          "Fields that differ between the two",
          "Possible duplicate entries"
        ]
      },
      {
        heading: "Result",
        text: "One workbook with a summary and a sheet per type of gap. Each discrepancy is traced to its cause and closed with a recommended correction."
      },
      {
        heading: "Same problem elsewhere",
        text: "Orders and invoices, payments and bank statements, access requests and actual permissions."
      }
    ]
  },
  {
    image: update,
    title: "Company-wide pay data update",
    focus: ["Data quality", "Automation", "HR systems"],
    description: "One wrong rule in a mass update repeats across everyone it touches. I recalculated the whole change independently and tested the files before anything reached the live system.",
    result: "Errors and special cases were found before loading, while they were still cheap to fix.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Period", value: "2026" },
      { label: "Scale", value: "Thousands of employee records" },
      { label: "Tools", value: "Python, Excel, SAP bulk upload" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "The change depended on service period, grade and employment status, and had to match across more than one SAP record type."
      },
      {
        heading: "Approach",
        steps: [
          "Combined the approved master list, current SAP records and HR master data.",
          "Recalculated every value from the policy rules, separately from the master list.",
          "Sorted differences and special cases, such as leavers and unpaid leave, into an exception list.",
          "Generated the bulk upload files from the validated data."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Source files fingerprinted, so a changed input stops the run",
          "Upload files read back and compared with the source",
          "Linked record types compared for the same employee and date",
          "Executed uploads compared with the plan to list what is left"
        ]
      },
      {
        heading: "Result",
        text: "Upload files that trace back to their source, a control workbook for reviewers, and a clear list of records to hold or follow up."
      },
      {
        heading: "Same problem elsewhere",
        text: "Price list updates, tariff changes, data migrations and any bulk load into a live system."
      }
    ]
  },
  {
    image: negotiation,
    title: "Telecom benefit analysis and price benchmark",
    focus: ["Business analysis", "Reporting"],
    description: "A staff benefit once provided in-house became a paid service from another company, so its terms had to be negotiated. I supplied the data on who used it, how much, and what the market charges.",
    result: "The agreed price came in below market rates.",
    facts: [
      { label: "Role", value: "Benefit data owner and analyst, Telkom Indonesia" },
      { label: "Benefit", value: "Work phone and data plans for employees" },
      { label: "Contribution", value: "Data, benchmark research, analysis" },
      { label: "Inputs", value: "Employee, usage and market price data" },
    ],
    sections: [
      {
        heading: "Problem",
        text: "The telecom benefit moved to another company in the group for business reasons, and the employer now had to pay for it. The negotiation was long and needed solid data on use and fair price.",
      },
      {
        heading: "Approach",
        steps: [
          "Managed the data on which employees receive the benefit.",
          "Researched internet prices on the market as a benchmark.",
          "Analysed how employees actually use the benefit.",
          "Supplied the findings as input for the negotiation.",
        ],
      },
      {
        heading: "Result",
        text: "The negotiation ran on entitlement, usage and benchmark data, and the agreed price was lower than the market price. Exact terms are left out here on purpose.",
      },
      {
        heading: "Same problem elsewhere",
        text: "Vendor renewals, software licences, insurance and benefit plans, fleet and travel contracts.",
      },
    ],
  },
  {
    image: volume,
    title: "SAP HCM employee data entry",
    focus: ["Data quality", "HR systems"],
    description: "Joiner, mover and leaver data feeds onboarding, offboarding and payroll. I carry most of the team’s workload and keep accuracy steady while the volume stays high.",
    result: "Downstream teams work from records that have already been validated and audited.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Period", value: "April 2024 to now" },
      { label: "Scale", value: "66,906 of the team’s 85,095 entries, about 79%" },
      { label: "Tools", value: "SAP HCM, Excel" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "Several processes read from the same employee record. A late or wrong entry becomes someone else’s problem further down the line."
      },
      {
        heading: "Approach",
        items: [
          "Process hundreds of change requests each month, individually and in bulk.",
          "Handle recruitment and exit records as well as changes in between.",
          "Trace discrepancies to their root cause and recommend the correction."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Validation before records move downstream",
          "Regular audits of processed changes",
          "Reconciliation against the system change log"
        ]
      },
      {
        heading: "Result",
        text: "66,906 entries handled since April 2024, about 79% of the team’s total, with accuracy maintained through validation and audit."
      },
      {
        heading: "Same problem elsewhere",
        text: "Customer onboarding, claims, order processing and supplier master data."
      }
    ]
  },
  {
    image: policy,
    title: "Policy-based SAP data entry",
    focus: ["HR systems", "Data quality"],
    description: "A request says what someone wants. Policy says what is allowed, and the system has rules of its own. I work out the entry that satisfies all three before touching the record.",
    result: "Conflicts are settled before entry, not discovered after payroll runs.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Period", value: "Ongoing" },
      { label: "Input", value: "Requests, decrees, company policy" },
      { label: "Tools", value: "SAP HCM" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "Data entry looks simple until the request, the policy and the system disagree. Typing it in as written can create a valid-looking record that is wrong."
      },
      {
        heading: "Approach",
        steps: [
          "Read the request and its supporting document.",
          "Check which company rule applies to this case.",
          "Check what the system already holds and what it will accept.",
          "Choose the right action, record type and effective date.",
          "Enter it, or return it with a clear reason."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Position is open and vacant on the effective date",
          "Start and end dates fit the existing history",
          "The document supports the change",
          "The same change is not already recorded"
        ]
      },
      {
        heading: "Result",
        text: "Entries that follow both company policy and system logic, and unresolved cases that go back with an explanation."
      },
      {
        heading: "Same problem elsewhere",
        text: "Credit and claims decisions, contract setup, compliance checks and order exceptions."
      }
    ]
  },
  {
    image: diagnosis,
    title: "Aircraft component troubleshooting",
    focus: ["Root-cause analysis", "Process improvement"],
    description: "In an aircraft component shop, guessing is not an option. I narrowed each fault down by testing one possible cause at a time, which is how I still approach broken data.",
    result: "Repairs were based on evidence, and the way damage was identified became faster.",
    facts: [
      { label: "Role", value: "Avionic, electrical and instrument shop engineer, Indonesian Aerospace" },
      { label: "Period", value: "March 2018 to July 2020" },
      { label: "Setting", value: "Aircraft component repair" },
      { label: "Standard", value: "Aviation safety and quality" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "The same symptom can come from several faults. Replacing parts until it works wastes time and leaves the cause in place."
      },
      {
        heading: "Approach",
        steps: [
          "Read the technical manual to establish how the unit should behave.",
          "Isolate the variables and form a hypothesis.",
          "Test it, rule causes out, and repeat until one explains the fault.",
          "Repair, then confirm the unit meets the standard."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Findings compared with technical documentation",
          "Work completed under strict quality standards"
        ]
      },
      {
        heading: "Result",
        text: "Repair decisions backed by data, plus an improved damage identification workflow that made troubleshooting faster and more accurate."
      },
      {
        heading: "Same problem elsewhere",
        text: "Incident analysis, production defects, support escalations and data errors with no obvious source."
      }
    ]
  },
  {
    image: workflow,
    title: "Digital HR workflow rollouts",
    focus: ["Process improvement", "HR systems"],
    description: "When work moves to a new system and a new team, the undocumented parts are what break. I led the move module by module and wrote down how each process really runs.",
    result: "Employee data, leave and official documents now run on standard digital workflows.",
    facts: [
      { label: "Role", value: "Project lead, Telkom Indonesia" },
      { label: "Scale", value: "Three HR processes" },
      { label: "Worked with", value: "IT teams, shared service partner" },
      { label: "Tools", value: "SAP HCM, internal HR systems" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "Manual steps were slow and hard to track, and experienced staff carried many of the rules in their heads. Daily operations could not stop during the change."
      },
      {
        heading: "Approach",
        items: [
          "Led the rollouts end to end, module by module.",
          "Documented each workflow, including its rules, exceptions and responsibilities.",
          "Worked with IT to digitise manual steps and build automation into daily work.",
          "Handed the workflows over and adjusted them as each module went live."
        ]
      },
      {
        heading: "Result",
        text: "Three HR processes running as standard digital workflows through shared services: employee data, leave administration and official employment documents."
      },
      {
        heading: "Same problem elsewhere",
        text: "New system adoption, outsourcing, team restructuring and vendor transitions."
      }
    ]
  },
  {
    image: web,
    title: "Multi-site web scraper",
    focus: ["Data collection", "Automation"],
    description: "Useful information was spread over many websites, each with its own layout and many repeats. I built a scraper that gathers it daily, cleans it and ranks what matters.",
    result: "One searchable database replaces checking every site by hand.",
    facts: [
      { label: "Role", value: "Personal project" },
      { label: "Period", value: "December 2026" },
      { label: "Scale", value: "8,000+ listings from 15 websites" },
      { label: "Tools", value: "Python, BeautifulSoup, public APIs, SQLite" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "The websites publish public listings in different formats, repeat each other and change without notice. Manual checking is slow and misses things."
      },
      {
        heading: "Approach",
        steps: [
          "Collect from web pages and public APIs, with one module per website.",
          "Convert titles, companies, locations and dates to one structure.",
          "Detect the same listing across websites and mark duplicates.",
          "Score each record against set criteria and produce a daily report."
        ]
      },
      {
        heading: "Checks",
        items: [
          "One failing website never stops the rest",
          "Record count, run time and errors logged per source",
          "Known records updated instead of added again"
        ]
      },
      {
        heading: "Result",
        text: "More than 8,000 structured records from 15 sources, refreshed on a daily schedule."
      },
      {
        heading: "Same problem elsewhere",
        text: "Price monitoring, competitor tracking, supplier research and lead lists."
      }
    ]
  },
  {
    image: monthly,
    title: "Monthly HR data clean-up",
    focus: ["Reconciliation", "Data quality", "Automation"],
    description: "Knowing that two sources disagree does not tell anyone what to fix. I turned the comparison into a correction list that says what to add, change or remove.",
    result: "The team starts from actions instead of a long list of differences.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Period", value: "January to September 2026" },
      { label: "Scale", value: "9 monthly cycles" },
      { label: "Tools", value: "Python, pandas, openpyxl" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "An internal HR system and its reference list drifted apart month after month. Finding the differences was only half the work."
      },
      {
        heading: "Approach",
        steps: [
          "Load each month’s pair of files, including older Excel formats.",
          "Pair records by employee, then one to one by how many fields agree.",
          "Leave out record types that are out of scope by agreed rule.",
          "Write the expected value into each cell that needs an update and highlight it."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Values that do not match",
          "Reference records missing from the system",
          "System records with no reference, each with a reason for removal"
        ]
      },
      {
        heading: "Result",
        text: "Nine monthly workbooks, each with a summary, the full differences, and separate sheets for what is missing, what to update and what to delete."
      },
      {
        heading: "Same problem elsewhere",
        text: "CRM and billing, stock systems and warehouse counts, or any two tools that hold the same data."
      }
    ]
  },
  {
    image: validation,
    title: "Data validation framework",
    focus: ["Data quality", "Root-cause analysis"],
    description: "Small inconsistencies are easy to miss and expensive once a decision depends on them. I built repeatable checks that run the same rules on every file.",
    result: "Each issue is listed with its exact location, so it can be fixed at the source.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Period", value: "Ongoing" },
      { label: "Scale", value: "Large employee datasets" },
      { label: "Tools", value: "Python, pandas, Excel" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "Data arrives from several sources with different headings, formats and habits."
      },
      {
        heading: "Approach",
        steps: [
          "Detect the header row and map column names to one standard.",
          "Standardise IDs, dates and text.",
          "Run the same rules on every file and log each anomaly with its record, column and source row.",
          "Trace recurring issues to their cause."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Invalid employee IDs",
          "Unreadable or implausible dates",
          "One ID linked to several names",
          "Duplicate records and stray spaces"
        ]
      },
      {
        heading: "Result",
        text: "Anomalies are caught early, which keeps the data in line with internal policy and audit standards."
      },
      {
        heading: "Same problem elsewhere",
        text: "Data migrations, regulatory reports, dashboards and customer or product master data."
      }
    ]
  },
  {
    image: log,
    title: "SAP change log report",
    focus: ["Reporting", "Data quality"],
    description: "System logs record everything and explain nothing. I turned them into a report that shows what changed, who asked for it and when it was done.",
    result: "Questions about a past change can be answered from one table.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Period", value: "2026" },
      { label: "Input", value: "SAP change logs, request evidence" },
      { label: "Tools", value: "SAP HCM, Excel" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "The log lists technical codes line by line. An auditor or manager needs the before, the after and the reason."
      },
      {
        heading: "Approach",
        steps: [
          "Extract the logged changes from SAP.",
          "Group them into one row per employee change.",
          "Set the previous and new position side by side.",
          "Add the evidence, requester, request date and processing date."
        ]
      },
      {
        heading: "Result",
        text: "One table that links each change to its request and evidence, ready for review."
      },
      {
        heading: "Same problem elsewhere",
        text: "Access reviews, financial audits, incident timelines and compliance evidence."
      }
    ]
  },
  {
    image: assignments,
    title: "Temporary assignment control",
    focus: ["Reconciliation", "HR systems"],
    description: "Temporary assignments get extended, shortened and reissued, so the same one easily ends up recorded twice. I built a check that tells the team what is new, changed or already done.",
    result: "People spend their time on real exceptions, each with a stated reason.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Period", value: "2026" },
      { label: "Scale", value: "Monthly assignment lists" },
      { label: "Tools", value: "Python, openpyxl, SAP HCM" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "Without a check, an assignment can be entered twice, or an old end date can stay in the system."
      },
      {
        heading: "Approach",
        steps: [
          "Match on five keys: employee, position, start date, end date and decree number.",
          "Classify each row as already entered, already adjusted, date changed, or missing.",
          "State why a record did not match, for example a different decree or period."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Adjusted end dates compared again with the system",
          "Missing rows cross-checked with the previous list",
          "Closed or already occupied positions listed separately"
        ]
      },
      {
        heading: "Result",
        text: "One workbook with a summary, an action list, and a separate list of assignments that cannot be entered and why."
      },
      {
        heading: "Same problem elsewhere",
        text: "Contract renewals, booking changes, subscriptions and revised purchase orders."
      }
    ]
  },
  {
    image: reporting,
    title: "Management reporting",
    focus: ["Reporting", "Business analysis"],
    description: "The numbers existed but sat in separate operational records. I bring them together, validate them and explain what they mean for the decision at hand.",
    result: "Management can act on the findings because the data behind them has been checked.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Period", value: "Ongoing" },
      { label: "Scope", value: "Benefits, movements, billing, utilisation" },
      { label: "Tools", value: "SAP HCM, Excel" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "Decisions about people and cost depend on data collected for daily operations, not for analysis."
      },
      {
        heading: "Approach",
        steps: [
          "Bring the operational data together and validate it first.",
          "Analyse benefits, movements, billing and utilisation.",
          "Explain what changed, why it matters and what to do about it."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Source data validated before analysis",
          "Discrepancies traced to root cause, not adjusted in the report"
        ]
      },
      {
        heading: "Result",
        text: "Data-driven recommendations to management, built on the same validated records the operation runs on."
      },
      {
        heading: "Same problem elsewhere",
        text: "Cost reviews, vendor performance, capacity planning and benefit programmes."
      }
    ]
  },
  {
    image: documents,
    title: "Official employment documents",
    focus: ["Data quality"],
    description: "A wrong name, date or position on an official document affects a real person and is awkward to undo. I check the record behind each document before it goes out.",
    result: "No document has had to be corrected after issue.",
    facts: [
      { label: "Role", value: "Data operations specialist, Telkom Indonesia" },
      { label: "Scale", value: "About 2,885 documents" },
      { label: "Corrections", value: "Zero" },
      { label: "Source", value: "SAP HCM records" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "An official document is only as good as the record behind it, and a correction after issue costs time and trust."
      },
      {
        heading: "Approach",
        items: [
          "Validate the employee record before the document is issued.",
          "Apply the same accuracy controls to every document, whatever the volume."
        ]
      },
      {
        heading: "Result",
        text: "About 2,885 official employment documents issued with zero corrections."
      },
      {
        heading: "Same problem elsewhere",
        text: "Contracts, certificates, invoices, licences and regulated correspondence."
      }
    ]
  },
  {
    image: catalogue,
    title: "From web images to a price catalogue",
    focus: ["Data collection", "Automation"],
    description: "Product details existed only inside images on a warehouse website, so nobody could sort, check or share them. I scraped the images, extracted the text and reviewed only the doubtful cases.",
    result: "A pile of images became a structured price list and a print-ready catalogue.",
    facts: [
      { label: "Role", value: "Personal project" },
      { label: "Period", value: "December 2026" },
      { label: "Scale", value: "200 photos, 200 records" },
      { label: "Tools", value: "Python, web scraping, OCR, OpenCV, ReportLab" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "The website showed titles, prices and discounts only as pictures, with no list to download. The alternative was typing them by hand, which is slow and invites mistakes."
      },
      {
        heading: "Approach",
        steps: [
          "Scrape the product images from the warehouse website.",
          "Extract text from each image, then separate title, price and discount by position and pattern.",
          "Zoom in and read again where the first pass was unclear.",
          "Match titles against a reference list with fuzzy matching.",
          "Sort by price and build the PDF catalogue."
        ]
      },
      {
        heading: "Checks",
        items: [
          "Prices accepted only within a plausible range",
          "Uncertain readings corrected by hand before publishing"
        ]
      },
      {
        heading: "Result",
        text: "A dataset with title, original price, discount and final price for all 200 photos, and a catalogue generated from it."
      },
      {
        heading: "Same problem elsewhere",
        text: "Supplier websites without an export, receipts, delivery notes, scanned forms and supplier price lists."
      }
    ]
  },
  {
    image: city,
    title: "Happy City Index: Turku",
    focus: ["Data collection", "Reporting"],
    description: "Cities publish information in their own way, which makes comparison hard. I researched one city for an international index, following a single method and going to primary sources.",
    result: "Scattered public information became evidence that can be compared across cities.",
    facts: [
      { label: "Role", value: "Researcher, Happy City Hub" },
      { label: "Period", value: "November 2025 to March 2026" },
      { label: "Scale", value: "82 indicators, 26 areas, 6 themes" },
      { label: "Setting", value: "Remote, international" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "Each indicator for Turku, Finland needed the right evidence, and not all of it was published."
      },
      {
        heading: "Approach",
        steps: [
          "Compiled data for each indicator against the index methodology.",
          "Contacted the city administration and local stakeholders for primary data.",
          "Analysed municipal policies, public services and community engagement programmes."
        ]
      },
      {
        heading: "Result",
        text: "Analytical narratives on citizens, governance, environment, economy, health and mobility for the Happy City Index 2026."
      },
      {
        heading: "Same problem elsewhere",
        text: "Benchmarking, market research, ESG reporting and vendor assessments."
      }
    ]
  },
  {
    image: parts,
    title: "Spare parts data management",
    focus: ["Data quality", "Process improvement"],
    description: "Too little stock delays a repair and too much ties up money. I kept usage and inventory data in order so spare parts could be allocated on evidence.",
    result: "Resources were allocated more efficiently, based on actual use.",
    facts: [
      { label: "Role", value: "Avionic, electrical and instrument shop engineer, Indonesian Aerospace" },
      { label: "Period", value: "March 2018 to July 2020" },
      { label: "Data", value: "Spare part use and inventory" },
      { label: "Setting", value: "Aircraft component repair" }
    ],
    sections: [
      {
        heading: "Problem",
        text: "Allocation is only as good as the record of what is in stock and what is really being used."
      },
      {
        heading: "Approach",
        items: [
          "Managed inventory and utilisation data for spare parts.",
          "Used it to support how resources were allocated."
        ]
      },
      {
        heading: "Result",
        text: "More efficient allocation of spare parts and resources."
      },
      {
        heading: "Same problem elsewhere",
        text: "Warehouse stock, IT assets, maintenance planning and office supplies."
      }
    ]
  },
]
