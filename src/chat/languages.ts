import { modes } from "./agent.mjs";
import type { Fact } from "./knowledge.mjs";
export type Language = "en" | "hi" | "mr";
export const labels = {
  en: [
    "Explore",
    "Recruiter",
    "Developer",
    "Learner",
    "Ask about Mahesh, NetSuite or AI…",
    "AI unavailable · Portfolio guide only",
    "Cloud AI · Sends your question and up to two previous cloud exchanges to Cloudflare.",
    "Ask about Mahesh, NetSuite or AI.",
    "I couldn’t find that in the portfolio. Try a project name, skills or experience.",
    "Tell me more",
    "Read supporting text",
    "No saved chat history",
    "AI answer · Verify details",
    "Use local AI",
    "Portfolio guide",
    "Try another question",
  ],
  hi: [
    "परिचय",
    "भर्ती",
    "डेवलपर",
    "सीखें",
    "महेश, NetSuite या AI के बारे में पूछें…",
    "AI उपलब्ध नहीं है · पोर्टफोलियो के उत्तर",
    "क्लाउड AI · आपका सवाल और पिछली दो क्लाउड बातचीत Cloudflare को भेजी जाएँगी।",
    "महेश, NetSuite या AI के बारे में पूछें।",
    "यह जानकारी पोर्टफोलियो में नहीं मिली। किसी प्रोजेक्ट या कौशल के बारे में पूछें।",
    "और बताइए",
    "स्रोत पढ़ें",
    "बातचीत सहेजी नहीं जाती",
    "AI का उत्तर · जानकारी जाँचें",
    "स्थानीय AI",
    "पोर्टफोलियो गाइड",
    "दूसरा सवाल पूछें",
  ],
  mr: [
    "परिचय",
    "भरती",
    "डेव्हलपर",
    "शिका",
    "महेश, NetSuite किंवा AI बद्दल विचारा…",
    "AI उपलब्ध नाही · पोर्टफोलिओमधील माहिती",
    "क्लाउड AI · तुमचा प्रश्न आणि मागील दोन क्लाउड संवाद Cloudflare ला पाठवले जातील.",
    "महेश, NetSuite किंवा AI बद्दल विचारा.",
    "ही माहिती पोर्टफोलिओमध्ये सापडली नाही. एखाद्या प्रकल्पाबद्दल किंवा कौशल्याबद्दल विचारा.",
    "अधिक सांगा",
    "स्रोत वाचा",
    "संवाद जतन केला जात नाही",
    "AI चे उत्तर · माहिती तपासा",
    "स्थानिक AI",
    "पोर्टफोलिओ मार्गदर्शक",
    "दुसरा प्रश्न विचारा",
  ],
};
const prompts: Record<string, string[][]> = {
  hi: [
    [
      "महेश ने क्या बनाया है?",
      "NetSuite प्रोजेक्ट दिखाएँ",
      "महेश AI में क्या सीख रहे हैं?",
      "GitHub रिपॉज़िटरी दिखाएँ",
    ],
    [
      "महेश का NetSuite अनुभव क्या है?",
      "करियर के बारे में बताइए",
      "मुख्य कौशल क्या हैं?",
      "रिज़्यूमे डाउनलोड करें",
    ],
    [
      "कर्मचारी डेटा सिंक कैसे होता है?",
      "Slack कैसे काम करता है?",
      "GitHub रिपॉज़िटरी दिखाएँ",
      "अग्रिम राशि का हिसाब कैसे होता है?",
    ],
    [
      "गवर्नेंस क्या है?",
      "NetSuite सीखना कहाँ से शुरू करूँ?",
      "कर्मचारी डेटा सिंक कैसे होता है?",
      "AI लैब खोलें",
    ],
  ],
  mr: [
    [
      "महेशने काय बनवलं आहे?",
      "NetSuite प्रकल्प दाखवा",
      "महेश AI मध्ये काय शिकत आहे?",
      "GitHub प्रकल्प दाखवा",
    ],
    [
      "महेशचा NetSuite अनुभव काय आहे?",
      "करिअरबद्दल सांगा",
      "मुख्य कौशल्ये कोणती?",
      "रेझ्युमे डाउनलोड करा",
    ],
    [
      "कर्मचारी डेटा सिंक कसा होतो?",
      "Slack कसे काम करते?",
      "GitHub प्रकल्प दाखवा",
      "अग्रिम रकमेचा हिशेब कसा होतो?",
    ],
    [
      "गव्हर्नन्स म्हणजे काय?",
      "NetSuite कुठून शिकायला सुरुवात करू?",
      "कर्मचारी डेटा सिंक कसा होतो?",
      "AI लॅब उघडा",
    ],
  ],
};
export const questions = (lang: Language, mode: string) =>
  lang === "en" ? modes[mode] : prompts[lang][Object.keys(modes).indexOf(mode)];
export function normalize(q: string, lang: Language) {
  if (!/[\u0900-\u097f]/.test(q)) return q;
  if (forbidden(q)) return "private";
  for (const l of ["hi", "mr"])
    for (const m of Object.keys(modes)) {
      const i = questions(l as Language, m).indexOf(q);
      if (i >= 0) return modes[m][i];
    }
  const pairs: [RegExp, string][] = [
    [/प्रवास|ट्रॅव्हल|ट्रैवल/, "travel advisor"],
    [/शोध|संशोधन/, "research"],
    [/लेख|ब्लॉग/, "blog"],
    [/संपर्क/, "contact"],
    [/योग्यता|प्रमाणपत्र/, "training"],

    [/अधिक सांगा|और बताइए/, "Tell me more"],
    [/डार्क मोड/, "Switch to dark mode"],
    [/लाइट मोड/, "Switch to light mode"],
    [/रेझ्युमे|रिज्यूमे|रिज़्यूमे|resume/i, "resume"],
    [/github/i, "github"],
    [/सिंक|सिंक्रो/, "employee sync"],
    [/slack/i, "slack"],
    [/गवर्नेंस|गव्हर्नन्स|governance/i, "governance"],
    [/कौशल|कौशल्य/, "skills"],
    [/शिक्षण|पढ़ाई|शिक्षा/, "education"],
    [/छंद|शौक/, "hobbies"],
    [/अनुभव|करिअर|करियर/, "experience"],
    [/प्रकल्प|प्रोजेक्ट/, "projects"],
    [/netsuite|नेटसूट/i, "netsuite"],
    [/\bai\b|एआई|कृत्रिम बुद्धि/i, "AI"],
    [/महेश|नमस्ते|नमस्कार/, "Who is Mahesh?"],
  ];
  return pairs.find(([p]) => p.test(q))?.[1] || q;
}
export const forbidden = (s: string) =>
  /वेतन|पगार|पासवर्ड|गोपनीय|निजी|वैयक्तिक|मोबाइल|मोबाईल|फोन नंबर|ईमेल|जन्मतारीख|जन्मदिन|[०-९]{7}/u.test(
    s,
  );
const copy: Record<string, [string, string]> = {
  java: [
    "महेश ने EduCloud में Java वेब ऐप और API पर काम किया।",
    "महेशने EduCloud मध्ये Java वेब अ‍ॅप आणि API वर काम केले.",
  ],
  data: [
    "वे PostgreSQL, Oracle, DynamoDB और Redis का उपयोग करते हैं।",
    "तो PostgreSQL, Oracle, DynamoDB आणि Redis वापरतो.",
  ],
  p4: [
    "कर्मचारी प्रबंधन ऐप में Spring MVC और JPA का उपयोग किया गया है।",
    "कर्मचारी व्यवस्थापन अ‍ॅपमध्ये Spring MVC आणि JPA वापरले आहेत.",
  ],
  p5: [
    "खर्च ट्रैकर में React से खर्च जोड़े और देखे जा सकते हैं।",
    "React वापरून तयार केलेल्या अ‍ॅपमध्ये खर्च नोंदवता आणि पाहता येतात.",
  ],
  research: [
    "महेश जनवरी 2024 में प्रकाशित Travel Advisor शोधपत्र के सहलेखक हैं।",
    "महेश जानेवारी २०२४ मध्ये प्रकाशित झालेल्या Travel Advisor संशोधन लेखाचा सहलेखक आहे.",
  ],
  training: [
    "महेश ने Java फुल स्टैक, डेटा स्ट्रक्चर और OOP का प्रशिक्षण लिया है।",
    "महेशने Java फुल स्टॅक, डेटा स्ट्रक्चर आणि OOP चे प्रशिक्षण घेतले आहे.",
  ],
  blog: [
    "जर्नल में Java, SuiteScript और AI पर उनके अनुभव पढ़ें।",
    "जर्नलमध्ये Java, SuiteScript व AI बद्दल त्याचे अनुभव वाचा.",
  ],
  contact: [
    "संपर्क पृष्ठ पर सार्वजनिक GitHub चर्चा के लिंक हैं। निजी जानकारी साझा न करें।",
    "संपर्क पानावर सार्वजनिक GitHub चर्चांचे दुवे आहेत. वैयक्तिक माहिती देऊ नका.",
  ],
  intro: [
    "महेश महाराष्ट्र के NetSuite डेवलपर हैं। उन्होंने Java से शुरुआत की और अब ERP इंटीग्रेशन पर काम करते हैं।",
    "महेश महाराष्ट्रातील NetSuite डेव्हलपर आहे. Java पासून सुरुवात करून तो आता ERP प्रणाली जोडण्याचे काम करतो.",
  ],
  experience: [
    "महेश ने EduCloud में Java इंटर्नशिप की। जुलाई 2025 में वे Saturo Technology से जुड़े और अक्टूबर में जूनियर सॉफ्टवेयर इंजीनियर बने।",
    "महेशने EduCloud मध्ये Java इंटर्नशिप केली. जुलै २०२५ मध्ये तो Saturo Technology मध्ये रुजू झाला आणि ऑक्टोबरमध्ये ज्युनिअर सॉफ्टवेअर इंजिनिअर झाला.",
  ],
  netsuite: [
    "महेश SuiteScript, RESTlets और Map/Reduce से डेटा सिंक और वित्तीय प्रक्रियाओं पर काम करते हैं।",
    "महेश SuiteScript, RESTlets आणि Map/Reduce वापरून डेटा सिंक व आर्थिक प्रक्रियांवर काम करतो.",
  ],
  projects: [
    "उनके प्रोजेक्ट में कर्मचारी सिंक, Slack सूचनाएँ और Travel Advisor शामिल हैं।",
    "कर्मचारी सिंक, Slack सूचना आणि Travel Advisor हे त्याचे काही प्रकल्प आहेत.",
  ],
  p0: [
    "हर दिन HR सिस्टम से कर्मचारी डेटा लेकर Map/Reduce के ज़रिए NetSuite रिकॉर्ड अपडेट होते हैं।",
    "दररोज HR प्रणालीतील कर्मचारी माहिती घेऊन Map/Reduce द्वारे NetSuite नोंदी अद्ययावत केल्या जातात.",
  ],
  p1: [
    "इस प्रोटोटाइप में RESTlet के ज़रिए NetSuite रिकॉर्ड में बदलाव की सूचना Slack पर भेजी जाती है।",
    "या प्रोटोटाइपमध्ये NetSuite नोंदी बदलल्यावर RESTlet द्वारे Slack वर सूचना पाठवली जाते.",
  ],
  p2: [
    "Travel Advisor नक्शे पर आसपास की जगहें और मौसम दिखाता है।",
    "Travel Advisor नकाशावर जवळची ठिकाणे आणि हवामान दाखवतो.",
  ],
  p3: [
    "FIFO पद्धति में सबसे पुरानी अग्रिम राशि का निपटारा पहले होता है।",
    "FIFO पद्धतीत सर्वांत जुन्या अग्रिम रकमेचा हिशेब आधी केला जातो.",
  ],
  skills: [
    "उनके मुख्य कौशल SuiteScript, Java, Spring, React, SQL और REST APIs हैं।",
    "SuiteScript, Java, Spring, React, SQL आणि REST APIs ही त्याची प्रमुख कौशल्ये आहेत.",
  ],
  ai: [
    "महेश SuiteCloud Developer Assistant, MCP और AI की मदद से SuiteScript त्रुटियों की जाँच करना सीख रहे हैं।",
    "महेश SuiteCloud Developer Assistant, MCP आणि AI च्या मदतीने SuiteScript मधील त्रुटी तपासायला शिकत आहे.",
  ],
  planner: [
    "गवर्नेंस स्क्रिप्ट के संसाधन उपयोग पर सीमा लगाता है। उदाहरण में 500 में से 50 यूनिट बचाकर, प्रति रिकॉर्ड 10 यूनिट पर 45 रिकॉर्ड संसाधित होंगे।",
    "गव्हर्नन्समुळे स्क्रिप्टच्या संसाधन वापरावर मर्यादा येते. उदाहरणात ५०० पैकी ५० युनिट राखून ठेवल्यास प्रत्येकी १० युनिटप्रमाणे ४५ नोंदी हाताळता येतात.",
  ],
  github: [
    "चुनिंदा सार्वजनिक GitHub रिपॉज़िटरी देखें।",
    "निवडक सार्वजनिक GitHub प्रकल्प पाहा.",
  ],
  resume: ["रिज़्यूमे पढ़ें या PDF डाउनलोड करें।", "रेझ्युमे वाचा किंवा PDF डाउनलोड करा."],
  degree: [
    "महेश ने 2024 में कोल्हापुर से कंप्यूटर साइंस में बीटेक किया।",
    "महेशने २०२४ मध्ये कोल्हापूर येथे संगणकशास्त्रात बीटेक केले.",
  ],
  life: [
    "उन्हें शतरंज, क्रिकेट, किताबें और लंबी पैदल यात्राएँ पसंद हैं।",
    "त्याला बुद्धिबळ, क्रिकेट, वाचन आणि गिरिभ्रमण आवडते.",
  ],
};
export function translate(f: Fact, lang: Language) {
  if (lang === "en") return f;
  const t = copy[f.id]?.[lang === "hi" ? 0 : 1];
  return t ? { ...f, text: t } : f;
}

const lessons: [RegExp, string, string, string, string][] = [
  [
    /\b(?:rag|retrieval.augmented generation)\b/i,
    "Retrieval-augmented generation",
    "RAG retrieves relevant passages before a language model writes an answer. For example, a portfolio assistant can look up an employee sync case study before describing its architecture.",
    "RAG में पहले संबंधित जानकारी खोजी जाती है। फिर भाषा मॉडल उस जानकारी के आधार पर उत्तर बनाता है।",
    "RAG मध्ये आधी संबंधित माहिती शोधली जाते. नंतर भाषा मॉडेल त्या माहितीच्या आधारे उत्तर तयार करते.",
  ],
  [
    /\bmcp\b/i,
    "Model Context Protocol",
    "MCP is a standard for connecting AI applications to tools and data sources. For an ERP assistant, a read-only order lookup is a good first tool.",
    "MCP एक मानक है जो AI ऐप को टूल और डेटा स्रोतों से जोड़ता है। उदाहरण के लिए, ERP में केवल ऑर्डर देखने का टूल।",
    "MCP हे AI अ‍ॅपला साधने आणि डेटा स्रोतांशी जोडणारे मानक आहे. उदाहरणार्थ, ERP मधील ऑर्डर फक्त वाचणारे साधन.",
  ],
  [
    /map.?reduce/i,
    "Map/Reduce",
    "Map/Reduce splits a batch into smaller tasks. A map stage can process individual employee records. A reduce stage can group related results by key. A summary stage can report failures.",
    "Map/Reduce डेटा को छोटे कामों में बाँटता है। Map हर रिकॉर्ड पर काम करता है, Reduce संबंधित परिणाम जोड़ता है और अंत में त्रुटियों का सार मिलता है।",
    "Map/Reduce डेटाचे छोटे भाग करते. Map प्रत्येक नोंदीवर काम करते, Reduce संबंधित निकाल एकत्र करते आणि शेवटी त्रुटींचा सारांश मिळतो.",
  ],
  [
    /restlet/i,
    "RESTlet",
    "A RESTlet is a SuiteScript endpoint for custom HTTP requests. For example, an authorized app can submit an employee update that the script validates before saving.",
    "RESTlet एक SuiteScript एंडपॉइंट है। इसकी मदद से अधिकृत ऐप डेटा भेज सकता है और स्क्रिप्ट उसे सहेजने से पहले जाँच सकती है।",
    "RESTlet हा SuiteScript एंडपॉइंट आहे. अधिकृत अ‍ॅपने पाठवलेला डेटा नोंदवण्यापूर्वी स्क्रिप्ट तो तपासू शकते.",
  ],
  [
    /suitescript/i,
    "SuiteScript",
    "SuiteScript is NetSuite’s JavaScript API for customizing ERP behavior. A script can validate a record before it is saved or process a batch of records on a schedule.",
    "SuiteScript से JavaScript में NetSuite के काम अनुकूलित किए जा सकते हैं। जैसे रिकॉर्ड सहेजने से पहले उसकी जाँच करना।",
    "SuiteScript वापरून JavaScript मध्ये NetSuite साठी सानुकूल प्रक्रिया लिहिता येतात. उदाहरणार्थ, नोंद जतन करण्यापूर्वी ती तपासणे.",
  ],
  [
    /netsuite|नेटसूट/i,
    "NetSuite",
    "NetSuite is a cloud ERP system. It connects processes such as orders, inventory and accounting through related records. An integration can keep employee data aligned with a separate HR system.",
    "NetSuite एक क्लाउड ERP प्रणाली है। यह ऑर्डर, स्टॉक और लेखांकन को जोड़ती है। उदाहरण के लिए, कर्मचारी रिकॉर्ड HR सिस्टम से अपडेट हो सकते हैं।",
    "NetSuite ही क्लाउड ERP प्रणाली आहे. ती ऑर्डर, साठा आणि लेखा प्रक्रिया जोडते. उदाहरणार्थ, कर्मचारी नोंदी HR प्रणालीतून अद्ययावत करता येतात.",
  ],
  [
    /\bai\b|कृत्रिम बुद्धि|एआई/i,
    "Artificial intelligence",
    "AI systems perform tasks such as recognizing patterns or generating text. In an ERP, AI can suggest a reason for a failed sync, but a developer still needs to verify the suggestion against the records.",
    "AI प्रणाली नमूने पहचानती हैं या पाठ बनाती हैं। ERP में AI त्रुटि का संभावित कारण सुझा सकता है। रिकॉर्ड से उसकी जाँच करना ज़रूरी है।",
    "AI प्रणाली नमुने ओळखतात किंवा मजकूर तयार करतात. ERP मध्ये AI त्रुटीचे संभाव्य कारण सुचवू शकते. नोंदी तपासून खात्री करणे आवश्यक आहे.",
  ],
];
export function lesson(q: string, lang: Language): Fact | undefined {
  if (
    !/^(what (is|are)|explain|define|how does)|क्या (है|होता)|समझा|म्हणजे|काय आहे|समजाव/i.test(
      q.trim(),
    ) ||
    /mahesh|his |he |महेश|अनुभव|governance|गवर्नेंस|गव्हर्नन्स/i.test(q)
  )
    return;
  const row = lessons.find(([pattern]) => pattern.test(q));
  if (!row) return;
  const [, title, en, hi, mr] = row;
  return {
    id: "topic",
    title: "NetSuite & AI Lab",
    path: "/lab",
    text: { en, hi, mr }[lang],
    tags: title,
    more: "",
  };
}
