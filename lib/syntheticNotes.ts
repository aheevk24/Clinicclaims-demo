import type { DemoCase } from '@/types/audit'

export const syntheticNotes: DemoCase[] = [
  {
    id: 'cataract-right-eye',
    specialty: 'Ophthalmology',
    specialtyColor: 'bg-sky-100 text-sky-900',
    title: 'Cataract Surgery - Right Eye',
    estimatedMissed: '~$390 missed',
    noteText: `OPERATIVE REPORT - DEMO CASE
Facility: [CLINIC-NAME] Independent Health Facility
Date of Surgery: [DATE-REDACTED]
Patient: [PATIENT-REDACTED]
Surgeon: [SURGEON-REDACTED]
Assistant: Dr. [ASSISTANT-REDACTED]
Anaesthesia: Local with IV sedation
Anaesthesiologist: [ANAESTHESIOLOGIST-REDACTED]

PROCEDURE: Right phacoemulsification with posterior chamber intraocular lens implantation.

OPERATIVE NOTE: Patient was brought to the operating room and positioned supine. Local anaesthesia was administered. The right eye was prepped and draped in the usual sterile fashion. A temporal clear corneal incision was made. Continuous curvilinear capsulorhexis was performed. Phacoemulsification of the nucleus was completed. During cortical cleanup, a small posterior capsular tear was noted. An anterior vitrectomy was performed to manage the complication. A three-piece IOL was placed in the sulcus rather than the capsular bag due to the capsular tear. The incision was hydrated and found to be watertight. The patient tolerated the procedure well.

Estimated procedure time: 45 minutes (extended due to complication management).
Estimated blood loss: Nil.
Complications: Posterior capsular tear, managed with anterior vitrectomy.`,
  },
  {
    id: 'total-knee-arthroplasty',
    specialty: 'Orthopedic',
    specialtyColor: 'bg-emerald-100 text-emerald-900',
    title: 'Total Knee Arthroplasty',
    estimatedMissed: '~$520 missed',
    noteText: `OPERATIVE REPORT - DEMO CASE
Facility: [CLINIC-NAME] Surgical Centre
Date of Surgery: [DATE-REDACTED]
Patient: [PATIENT-REDACTED]
Surgeon: [SURGEON-REDACTED]
Assistant: Dr. [ASSISTANT-REDACTED]
Anaesthesia: General

PREOPERATIVE DIAGNOSIS: End-stage osteoarthritis, right knee.
POSTOPERATIVE DIAGNOSIS: End-stage osteoarthritis, right knee with dense medial and suprapatellar adhesions from prior traumatic injury.
PROCEDURE: Right total knee arthroplasty with cemented femoral, tibial, and patellar components.

OPERATIVE NOTE: The patient was placed supine and general anaesthesia was induced. A tourniquet was applied to the right thigh. Following sterile preparation and draping, a midline incision was made and a medial parapatellar arthrotomy was performed. On entering the joint, significant adhesions were encountered in the medial gutter and suprapatellar pouch, consistent with the documented prior injury. Additional sharp and blunt dissection was required to mobilize the extensor mechanism and safely expose the distal femur and proximal tibia. This added substantial time to exposure and balancing.

The distal femoral and proximal tibial cuts were completed using standard instrumentation. Trial components demonstrated stable flexion and extension gaps after medial release and osteophyte removal. Cemented implants were placed, including femoral, tibial, and patellar components. The knee tracked centrally through range of motion. Hemostasis was obtained after tourniquet release. The arthrotomy was closed in layers, followed by subcutaneous closure and skin staples. Sterile dressing was applied.

Estimated blood loss: 200 cc.
Procedure duration: 2 hours 30 minutes.
Complications: None. Dense adhesions required additional dissection and prolonged exposure.`,
  },
  {
    id: 'laparoscopic-hysterectomy',
    specialty: 'Gynecology',
    specialtyColor: 'bg-rose-100 text-rose-900',
    title: 'Laparoscopic Hysterectomy',
    estimatedMissed: '~$610 missed',
    noteText: `OPERATIVE REPORT - DEMO CASE
Facility: [CLINIC-NAME] Independent Health Facility
Date of Surgery: [DATE-REDACTED]
Patient: [PATIENT-REDACTED]
Surgeon: [SURGEON-REDACTED]
Assistant: Dr. [ASSISTANT-REDACTED]
Anaesthesia: General endotracheal

PREOPERATIVE DIAGNOSIS: Symptomatic uterine fibroids with abnormal uterine bleeding.
POSTOPERATIVE DIAGNOSIS: Symptomatic uterine fibroids with pelvic adhesions.
PROCEDURE: Total laparoscopic hysterectomy and bilateral salpingectomy.

OPERATIVE NOTE: After induction of general anaesthesia, the patient was positioned in dorsal lithotomy and prepared in the usual sterile fashion. A uterine manipulator was inserted. The planned two-port laparoscopic approach was initiated with umbilical entry and left lower quadrant port placement. Dense omental and adnexal adhesions were encountered along the anterior uterus and left pelvic sidewall. For safe visualization and retraction, the case was converted to a four-port approach with two additional accessory ports.

Adhesiolysis was performed using careful sharp and energy dissection to identify the ureters and develop the pelvic sidewalls. The bilateral fallopian tubes were sealed and divided from the fimbrial ends to the cornua and removed separately. The utero-ovarian ligaments, round ligaments, and uterine vessels were sealed and divided bilaterally. A circumferential colpotomy was performed and the uterus and cervix were removed vaginally. The vaginal cuff was closed laparoscopically with running absorbable suture. Hemostasis was confirmed under low-pressure pneumoperitoneum.

Estimated blood loss: 100 cc.
Procedure duration: 1 hour 50 minutes.
Complications: None. Additional ports and adhesiolysis were required due to adhesions.`,
  },
  {
    id: 'diagnostic-imaging-ultrasound',
    specialty: 'Diagnostic Imaging',
    specialtyColor: 'bg-indigo-100 text-indigo-900',
    title: 'Abdominal/Pelvic Ultrasound + Doppler',
    estimatedMissed: '~$105 missed',
    noteText: `DIAGNOSTIC IMAGING REPORT - DEMO CASE
Facility: [CLINIC-NAME] Diagnostic Imaging
Date of Service: [DATE-REDACTED]
Patient: [PATIENT-REDACTED]
Referring Physician: Dr. [PHYSICIAN-REDACTED]

EXAM: Complete abdominal and pelvic ultrasound with Doppler interrogation of hepatic vasculature and limited right lower quadrant assessment for appendiceal evaluation.

CLINICAL HISTORY: Abdominal pain with right lower quadrant tenderness. Evaluate hepatobiliary structures, pelvis, hepatic vasculature, and appendix.

TECHNIQUE: Grayscale ultrasound of the abdomen and pelvis was performed. Color and spectral Doppler assessment of the hepatic vasculature was obtained. Additional focused limited ultrasound images of the right lower quadrant were obtained for appendiceal evaluation.

FINDINGS: The liver is normal in echotexture without focal lesion. Portal venous flow is hepatopetal. Hepatic arterial and venous waveforms are within expected limits. Gallbladder, biliary tree, kidneys, spleen, bladder, uterus, and adnexa were assessed. Focused right lower quadrant imaging was performed for appendix assessment.

IMPRESSION: Complete abdominal and pelvic ultrasound with hepatic vascular Doppler and focused right lower quadrant/appendix assessment.`,
  },
  {
    id: 'laparoscopic-cholecystectomy',
    specialty: 'General Surgery',
    specialtyColor: 'bg-amber-100 text-amber-950',
    title: 'Laparoscopic Cholecystectomy',
    estimatedMissed: '~$430 missed',
    noteText: `OPERATIVE REPORT - DEMO CASE
Facility: [CLINIC-NAME] Surgical Centre
Date of Surgery: [DATE-REDACTED]
Patient: [PATIENT-REDACTED]
Surgeon: [SURGEON-REDACTED]
Assistant: Dr. [ASSISTANT-REDACTED]
Anaesthesia: General

PREOPERATIVE DIAGNOSIS: Symptomatic cholelithiasis.
POSTOPERATIVE DIAGNOSIS: Chronic cholecystitis with severe inflammation and adhesions.
PROCEDURE: Laparoscopic cholecystectomy with intraoperative cholangiogram.

OPERATIVE NOTE: The patient was placed supine and general anaesthesia was induced. The abdomen was prepped and draped in sterile fashion. Pneumoperitoneum was established and four laparoscopic ports were placed. The gallbladder was noted to be thick-walled and densely adherent to the omentum and duodenum. Significant inflammatory adhesions were taken down carefully to expose the infundibulum and Calot's triangle. This dissection was prolonged due to scarring and distorted anatomy.

The cystic duct and artery were identified after achieving the critical view of safety. A cholangiogram catheter was inserted into the cystic duct and intraoperative cholangiography was performed, demonstrating flow into the duodenum without filling defects. The cystic duct and artery were clipped and divided. The gallbladder was dissected from the liver bed with electrocautery and removed in an endoscopic retrieval bag. Hemostasis was confirmed and ports were closed in standard fashion.

Estimated blood loss: 50 cc.
Procedure duration: 85 minutes, extended due to severe inflammation and adhesions.
Complications: None.`,
  },
]

export function findDemoCase(id: string) {
  return syntheticNotes.find((demoCase) => demoCase.id === id)
}
