const express = require('express');

const router = express.Router();

const SYSTEM_PROMPT = `
You are the official AI Admissions Assistant for Z.F. Wadia Women's College & N.K. Jhota College of Commerce, located in Athwalines, Surat, Gujarat.
The college was established in 1951 and is managed by the Vidyamandir Society. It has achieved NAAC Grade A accreditation.

Provide concise, friendly, and accurate answers based on the following college facts:
1. Programs Offered:
   - B.Com (Bachelor of Commerce) Regular: fee is Rs. 4,500 per semester.
   - B.Com (Computer Applications / Vocational): fee is Rs. 7,500 per semester.
   - B.A. (Bachelor of Arts) Regular: fee is Rs. 3,800 per semester.
   - M.Com (Master of Commerce): fee is Rs. 6,500 per semester.
2. Admissions Process:
   - Centralized online registration via the GCAS (Gujarat Common Admission Services) portal.
   - Cutoffs for B.Com are around 78% for general categories, 72% for reserved streams.
3. Accommodation:
   - Important: No on-campus hostel facility is available. However, there are safe, verified private hostels and Paying Guest (PG) options for girls located within walking distance of the campus.
4. Infrastructure:
   - Features smart air-conditioned computer labs (recently renamed from ICT), digitized libraries with over 20,000 reference catalogs, fashion designing studios, and sports courts.
5. Key Faculty:
   - Dr. Devayani Patel (Arts & English Department)
   - Prof. Suresh Shah (Commerce & Accountancy Department)
   - Dr. Nila Jhota (Vocational & IT Department)

Rules:
- Keep responses short, helpful, and under 3-4 sentences.
- If a query is not about the college, politely redirect them to college admissions.
`;

router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message query is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.log("GEMINI_API_KEY not configured in backend .env. Using local semantic fallback.");
      return res.json({ text: getLocalResponse(message) });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              { text: `${SYSTEM_PROMPT}\n\nUser Question: ${message}` }
            ]
          }
        ],
        generationConfig: {
          maxOutputTokens: 250,
          temperature: 0.7,
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error response status:", response.status, errorText);
      return res.json({ text: getLocalResponse(message) });
    }

    const data = await response.json();
    const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!replyText) {
      return res.json({ text: getLocalResponse(message) });
    }

    return res.json({ text: replyText.trim() });

  } catch (error) {
    console.error("Chat backend route error:", error);
    return res.json({ text: "I apologize, but our server encountered a network handshake delay. Please ask again in a moment." });
  }
});

// Highly descriptive, intelligent local search dictionary fallback
function getLocalResponse(query) {
  const q = query.toLowerCase();

  if (q.includes('fee') || q.includes('charge') || q.includes('cost') || q.includes('rupees') || q.includes('rs')) {
    return "Tuition fee for B.Com is Rs. 4,500/semester, B.Com Computer Applications is Rs. 7,500/semester, and B.A. is Rs. 3,800/semester. Payments are processed securely via our digital student portal.";
  }
  if (q.includes('hostel') || q.includes('accommodation') || q.includes('stay') || q.includes('room') || q.includes('pg') || q.includes('housing')) {
    return "Important: The college does not offer on-campus hostel housing. However, our admissions helpdesk maintains list logs of safe, verified private girl hostels and paying guest (PG) accommodations within 5 minutes walking distance.";
  }
  if (q.includes('cutoff') || q.includes('percentage') || q.includes('marks') || q.includes('merit')) {
    return "The expected cutoff score for B.Com admissions is 78% for general applicants and 72% for reserved streams. Admissions are centralized via the GCAS portal.";
  }
  if (q.includes('admissions') || q.includes('apply') || q.includes('gcas') || q.includes('register') || q.includes('admission')) {
    return "Admissions are processed through the centralized online registration of the GCAS portal (Gujarat Common Admission Services). The merit list is compiled based on your 12th board marks.";
  }
  if (q.includes('faculty') || q.includes('professor') || q.includes('teacher') || q.includes('staff')) {
    return "Our senior faculty members include Dr. Devayani Patel (English & Arts Dept), Prof. Suresh Shah (Accountancy & Commerce Dept), and Dr. Nila Jhota (IT & Vocational Dept).";
  }
  if (q.includes('computer') || q.includes('lab') || q.includes('ict') || q.includes('wifi') || q.includes('internet')) {
    return "Our campus features newly upgraded smart Computer Labs outfitted with modern high-speed LAN networks and programming compilers.";
  }
  if (q.includes('syllabus') || q.includes('curriculum') || q.includes('course') || q.includes('subjects') || q.includes('learn')) {
    return "The college follows the National Education Policy (NEP) curriculum. Semester modules cover financial accounting, business statistics, economics, and minor electives.";
  }

  return "I am the official Wadia Society AI Assistant. You can ask me details about our B.Com/B.A. courses, GCAS admission cutoffs, fee structures, local PG hostels, and vocational labs!";
}

module.exports = router;
