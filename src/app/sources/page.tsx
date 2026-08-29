import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sources",
};

const groups = [
  {
    title: "STCW and competence",
    items: [
      "IMO STCW Convention Regulation III/2 and STCW Code Section A-III/2 / Table A-III/2 — Chief and Second Engineer (3,000 kW+), including the requirement that a 2nd must be able to assume the Chief.",
      "STCW Section B-III/2 — guidance on high-voltage plant above 1,000 V.",
      "USCG NVIC 15-14 — qualification guidance for STCW endorsements as CEO and 2EO (management level).",
      "MARINA (Philippines) STCW competency mapping for Table A-III/2 — objective-style clustering used as a teaching analogue.",
    ],
  },
  {
    title: "Port State Control",
    items: [
      "IMO guidance for PSCOs on inspection of ship's machinery and maintenance (submissions associated with China, Caribbean MoU, Indian Ocean MoU, Tokyo MoU).",
      "Paris MoU Annual Report 2025 — 16,474 inspections, 688 detentions (4.18%), fire safety 16.8%, fire doors 1,609 (3.1%), ISM 2,322 (4.5%), ER cleanliness 654, electrical 646.",
      "Tokyo MoU Annual Reports — machinery maintenance, fire-safety CIC 2023 (drills as the weak item), post-pandemic under-performing ships.",
      "AMSA Marine Notice 2024/08 Planned Maintenance on Ships; AMSA Maritime Safety Awareness Bulletin Issue 20; AMSA deficiency codes 13101/13102/18420.",
      "USCG Marine Safety Manual PSC policy; USCG Safety Alert on fuel-oil quick-closing valves; 2024 Enhanced Examination Program on engine-room fire safety (QCV, ventilation stops, lagging).",
      "IMO Procedures for Port State Control, Res. A.1185(33) (PDF) — detainable-deficiency examples including propulsion, ER cleanliness, steering; later updated by A.1206(34).",
      "MEPC.1/Circ.736/Rev.2 — official worked examples for Oil Record Book Part I codes C–I.",
      "OCIMF SIRE 2.0 technical training videos (CVIQ, question types, recording observations).",
    ],
  },
  {
    title: "Class, flag and ISM",
    items: [
      "IACS publication Classification societies – what, why and how? — annual, intermediate and special / renewal surveys.",
      "ISM Code section 10 — maintenance of the ship and equipment.",
      "Liberia flag inspection checklists and machinery-space fire advisories (LISCR).",
      "Bahamas Maritime Authority Marine Notice 91 — annual flag State inspections.",
      "ABS published PSC detention patterns for machinery (QCVs, generators, dampers, leaks).",
    ],
  },
  {
    title: "Commercial vetting",
    items: [
      "OCIMF SIRE 2.0 programme — hardware, process and human-factor inspection of tankers; engine and steering compartment questions (standing orders, rounds, UMS, bunker sampling, fuel changeover).",
      "RightShip Inspection Ship Questionnaire (RISQ 3.1 / 3.2) — officer matrix, Chief/2nd overlap, machinery space and pollution prevention on dry cargo ships.",
      "CDI-M chemical tanker questionnaire — engine-department crew knowledge, standing orders, UMS changeover, alternative fuels.",
    ],
  },
  {
    title: "Engine-department organisation and practice",
    items: [
      "The Swedish Club, Engine Room Instructions — Chief as PMS owner; 2nd as the Chief's representative for daily operation and testing.",
      "Industry engine-department organisation texts (including Nautical Institute / company SMS patterns) — common assignment of main engine to 2nd, generators to 3rd, OWS/hotel to 4th.",
      "Company standing-order examples describing Chief's duty to post orders and take signatures before the first watch.",
    ],
  },
];

export default function SourcesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <h1 className="font-serif text-4xl text-foam">Sources behind the syllabus</h1>
      <p className="mt-4 text-lg text-mist">
        The course was written against publicly available IMO, MoU, flag, class
        and industry texts. Always read the current official instrument. This
        page is a teaching bibliography, not legal advice.
      </p>
      <div className="mt-10 space-y-8">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="font-serif text-2xl text-foam">{group.title}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-mist">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
