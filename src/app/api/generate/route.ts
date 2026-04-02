import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { chiefComplaint, symptomDuration, severity, temperature, heartRate, bloodPressure, respiratoryRate, spo2, photoDescription, additionalSymptoms, patientAge, patientGender } = await req.json();

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY not configured" }, { status: 500 });

    const { default: OpenAI } = await import("openai");
    const client = new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });

    const prompt = `You are a clinical triage and telemedicine visit preparation AI. Generate a comprehensive pre-visit summary and symptom triage assessment.

PATIENT & VISIT INFO:
- Patient Age: ${patientAge || "Not specified"}
- Patient Gender: ${patientGender || "Not specified"}
- Chief Complaint: ${chiefComplaint || "Not specified"}
- Symptom Duration: ${symptomDuration || "Not specified"}
- Severity (1-10): ${severity || "Not specified"}
- Temperature: ${temperature || "Not specified"}
- Heart Rate: ${heartRate || "Not specified"}
- Blood Pressure: ${bloodPressure || "Not specified"}
- Respiratory Rate: ${respiratoryRate || "Not specified"}
- SpO2: ${spo2 || "Not specified"}
- Photo/Visual Description: ${photoDescription || "No photo provided"}
- Additional Symptoms: ${additionalSymptoms || "None reported"}

Generate a comprehensive Telemedicine Visit Prep Report containing ALL of the following:

---
## SYMPTOM TRIAGE ASSESSMENT
---
Determine and clearly state the triage level with explanation:
- EMERGENT (call 911 / go to ED immediately) — criteria met
- URGENT (telemedicine today, soon as possible) — criteria met
- ROUTINE (scheduled visit appropriate) — criteria met

Include the specific clinical criteria that led to this triage level.

---
## VITAL SIGNS INTERPRETATION
---
Interpret all vital signs provided:
- Are any critical or concerning?
- Normal vs abnormal with clinical context
- Red flags if any

---
## PRE-VISIT SUMMARY
---
A 1-paragraph clinical summary the provider can use to quickly understand the visit reason before the call.

---
## QUESTIONS THE PROVIDER MAY ASK
---
List 8-12 likely questions the doctor/NP will ask during the visit based on the chief complaint, so the patient can prepare answers in advance.

---
## QUESTIONS FOR THE PATIENT TO ASK THE DOCTOR
---
List 6-8 important questions the patient should ask during the telemedicine visit to make the most of the appointment.

---
## PREPARATION CHECKLIST FOR TELEMEDICINE VISIT
---
Before the visit:
- [ ] Test internet/camera/microphone
- [ ] Have medication list ready
- [ ] Have pharmacy info ready
- [ ] List all symptoms with onset/duration
- [ ] Have recent vitals if taken at home
- [ ] Prepare photo descriptions if applicable
- [ ] Find a quiet, private space
- [ ] Have insurance info available

---
## HOME CARE INSTRUCTIONS (while waiting for visit)
---
If the visit is urgent but not emergent, provide safe home care instructions while awaiting the telemedicine appointment.

---
## WHEN TO SEEK IMMEDIATE EMERGENCY CARE
---
Clear guidance on when to bypass telemedicine and go directly to emergency care.

Be clinically accurate, specific, and err on the side of caution in triage determinations. Safety first.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a clinical triage and telemedicine visit preparation AI. Provide accurate symptom triage, vital sign interpretation, and visit preparation guidance." },
        { role: "user", content: prompt },
      ],
      max_tokens: 3000,
      temperature: 0.3,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Generation failed" }, { status: 500 });
  }
}
