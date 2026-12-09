// The catalog: every term, subject and handout the quiz knows about.
// To add a handout: create its bank file under data/<term>/<subject>/ and add one entry below.
// Optional per subject: `notes` points to a reviewer page, linked from the start screen.
window.CATALOG = [
  {
    id: "prelims",
    name: "Prelims",
    subjects: [
      {
        id: "network-technology-2",
        name: "Network Technology 2 (Net Tech)",
        notes: "data/prelims/network-technology-2/reviewer.html",
        handouts: [
          {
            id: "nt2-01",
            title: "01 – Cloud Concepts Overview",
            file: "data/prelims/network-technology-2/01-cloud-concepts-overview.js"
          },
          {
            id: "nt2-02",
            title: "02 – Cloud Economics and Billing",
            file: "data/prelims/network-technology-2/02-cloud-economics-and-billing.js"
          },
          {
            id: "nt2-03",
            title: "03 – AWS Global Infrastructure Overview",
            file: "data/prelims/network-technology-2/03-aws-global-infrastructure-overview.js"
          }
        ]
      }
    ]
  },
  {
    id: "midterms",
    name: "Midterms",
    subjects: [
      {
        id: "network-technology-2",
        name: "Network Technology 2 (Net Tech)",
        notes: "data/midterms/network-technology-2/reviewer.html",
        handouts: [
          {
            id: "nt2-04",
            title: "04 – Cloud Security",
            file: "data/midterms/network-technology-2/04-cloud-security.js"
          },
          {
            id: "nt2-05",
            title: "05 – Network and Content Delivery",
            file: "data/midterms/network-technology-2/05-network-and-content-delivery.js"
          }
        ]
      }
    ]
  },
  {
    id: "pre-finals",
    name: "Pre-Finals",
    subjects: [
      {
        id: "it-service-management",
        name: "IT Service Management",
        notes: "data/pre-finals/it-service-management/reviewer.html",
        handouts: [
          {
            id: "itsm-05",
            title: "05 – IT Service Systems Economics Part I",
            file: "data/pre-finals/it-service-management/05-it-service-systems-economics-part-1.js"
          },
          {
            id: "itsm-06",
            title: "06 – IT Service Systems Economics Part II",
            file: "data/pre-finals/it-service-management/06-it-service-systems-economics-part-2.js"
          }
        ]
      },
      {
        id: "network-technology-2",
        name: "Network Technology 2 (Net Tech)",
        notes: "data/pre-finals/network-technology-2/reviewer.html",
        handouts: [
          {
            id: "nt2-06",
            title: "06 – Compute",
            file: "data/pre-finals/network-technology-2/06-compute.js"
          },
          {
            id: "nt2-07",
            title: "07 – Storage",
            file: "data/pre-finals/network-technology-2/07-storage.js"
          }
        ]
      }
    ]
  },
  {
    id: "finals",
    name: "Finals",
    subjects: [
      {
        id: "network-technology-2",
        name: "Network Technology 2 (Net Tech)",
        notes: "data/finals/network-technology-2/reviewer.html",
        handouts: [
          {
            id: "nt2-08",
            title: "08 – Databases",
            file: "data/finals/network-technology-2/08-databases.js"
          },
          {
            id: "nt2-09",
            title: "09 – Cloud Architecture",
            file: "data/finals/network-technology-2/09-cloud-architecture.js"
          },
          {
            id: "nt2-10",
            title: "10 – Automatic Scaling and Monitoring",
            file: "data/finals/network-technology-2/10-automatic-scaling-and-monitoring.js"
          }
        ]
      }
    ]
  }
];
