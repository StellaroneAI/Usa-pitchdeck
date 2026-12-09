import { ChapterId } from '../data/pitchData';

export type VoiceLanguage = 'en' | 'ta' | 'kn';

export const VOICE_LANGUAGE_META: Record<
  VoiceLanguage,
  { code: VoiceLanguage; shortLabel: string; nativeLabel: string; locale: string }
> = {
  en: { code: 'en', shortLabel: 'EN', nativeLabel: 'English', locale: 'en-IN' },
  ta: { code: 'ta', shortLabel: 'TA', nativeLabel: 'தமிழ்', locale: 'ta-IN' },
  kn: { code: 'kn', shortLabel: 'KN', nativeLabel: 'ಕನ್ನಡ', locale: 'kn-IN' },
};

export interface VoiceExplainPayload {
  sectionId: string;
  chapterId: ChapterId;
  title: string;
  language: VoiceLanguage;
  locale: string;
  script: string;
  domSummary?: string;
}

export interface StellarVoiceAgentBridge {
  endpointUrl?: string;
  onExplain?: (payload: VoiceExplainPayload) => void | Promise<void>;
  stop?: () => void;
}

declare global {
  interface Window {
    __STELLAR_VOICE_AGENT__?: StellarVoiceAgentBridge;
  }
}

export const CHAPTER_NARRATION_SCRIPTS: Record<
  ChapterId,
  Record<VoiceLanguage, string>
> = {
  opening: {
    en: 'StellarOne Health Technologies is scaling Agentic AI for US Healthcare Revenue Cycle Management and Cybersecurity, backed by Startup India DPIIT recognition, Y Combinator shortlisting, IIHMR and IIT Madras HTIC incubations, and 150,000 dollars in startup credit grants.',
    ta: 'ஸ்டெல்லர் ஒன் ஹெல்த் டெக்னாலஜிஸ், அமெரிக்க சுகாதார ஆர்சிஎம் மற்றும் சைபர் பாதுகாப்பு சேவைகளுக்கான ஏஜென்டிக் ஏஐ தீர்வுகளை விரிவுபடுத்துகிறது. ஸ்டார்ட்அப் இந்தியா, ஒய் காம்பினேட்டர், ஐஐஎச்எம்ஆர் மற்றும் ஐஐடி மெட்ராஸ் எச்டிஐசி ஆதரவுடன் 1 லட்சத்து 50 ஆயிரம் டாலர் கிராண்ட் கிரெடிட்களைப் பெற்றுள்ளது.',
    kn: 'ಸ್ಟೆಲ್ಲರ್‌ಒನ್ ಹೆಲ್ತ್ ಟೆಕ್ನಾಲಜೀಸ್ ಅಮೆರಿಕದ ಆರೋಗ್ಯ ಆರ್‌ಸಿಎಂ ಮತ್ತು ಸೈಬರ್ ಭದ್ರತೆಗಾಗಿ ಏಜೆಂಟಿಕ್ ಎಐ ಸೇವೆಗಳನ್ನು ವಿಸ್ತರಿಸುತ್ತಿದೆ. ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಇಂಡಿಯಾ ಡಿಪಿಐಐಟಿ, ವೈ ಕಾಂಬಿನೇಟರ್, ಐಐಎಚ್‌ಎಂಆರ್ ಹಾಗೂ ಐಐಟಿ ಮದ್ರಾಸ್ ಎಚ್‌ಟಿಐಸಿ ಬೆಂಬಲದೊಂದಿಗೆ 1.5 ಲಕ್ಷ ಡಾಲರ್ ಕ್ರೆಡಿಟ್ ಗ್ರಾಂಟ್ ಹೊಂದಿದೆ.',
  },
  founders: {
    en: 'Our five-member Board of Directors brings over 50 combined years across US and Indian healthcare RCM operations, Agentic AI architecture, human resources, process excellence, and quality control.',
    ta: 'எங்கள் ஐந்து இயக்குநர்கள் குழு சுகாதார ஆர்சிஎம் செயல்பாடுகள், ஏஜென்டிக் ஏஐ கட்டமைப்பு, மனிதவள மேம்பாடு மற்றும் தரக் கட்டுப்பாட்டில் 50 ஆண்டுகளுக்கும் மேலான அனுபவத்தைக் கொண்டுள்ளது.',
    kn: 'ನಮ್ಮ ಐದು ನಿರ್ದೇಶಕರ ಮಂಡಳಿಯು ಆರೋಗ್ಯ ಆರ್‌ಸಿಎಂ ಕಾರ್ಯಾಚರಣೆಗಳು, ಏಜೆಂಟಿಕ್ ಎಐ ತಂತ್ರಜ್ಞಾನ, ಮಾನವ ಸಂಪನ್ಮೂಲ ಮತ್ತು ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣದಲ್ಲಿ 50ಕ್ಕೂ ಹೆಚ್ಚು ವರ್ಷಗಳ ಅನುಭವವನ್ನು ಹೊಂದಿದೆ.',
  },
  team: {
    en: 'Our Superintelligent Team pairs principal human architects with autonomous specialist AI agents like Captain Stellar and CyberCop, further strengthened by IIHMR medical advisory and IIT Madras HTIC engineering labs.',
    ta: 'எங்கள் சூப்பர் இன்டெலிஜென்ட் குழு மனித நிபுணர்களுடன் கேப்டன் ஸ்டெல்லர் மற்றும் சைபர்காப் போன்ற தன்னாட்சி ஏஐ ஏஜென்ட்களை இணைக்கிறது. இதற்கு ஐஐஎச்எம்ஆர் மருத்துவ ஆலோசனை மற்றும் ஐஐடி மெட்ராஸ் எச்டிஐசி ஆய்வகங்கள் துணை நிற்கின்றன.',
    kn: 'ನಮ್ಮ ಸೂಪರ್ ಇಂಟೆಲಿಜೆಂಟ್ ತಂಡವು ಪ್ರಮುಖ ತಂತ್ರಜ್ಞರ ಜೊತೆಗೆ ಕ್ಯಾಪ್ಟನ್ ಸ್ಟெல்லರ್ ಮತ್ತು ಸೈಬರ್‌ಕಾಪ್‌ನಂತಹ ಸ್ವಾಯತ್ತ ಎಐ ಏಜೆಂಟ್‌ಗಳನ್ನು ಒಳಗೊಂಡಿದೆ. ಐಐಎಚ್‌ಎಂಆರ್ ವೈದ್ಯಕೀಯ ಸಲಹೆ ಮತ್ತು ಐಐಟಿ ಮದ್ರಾಸ್ ಎಚ್‌ಟಿಐಸಿ ಪ್ರಯೋಗಾಲಯಗಳ ಬೆಂಬಲವಿದೆ.',
  },
  focus: {
    en: 'StellarOne connects four synergy layers: Enterprise Clinical AI led by RAAVAN and OneCode, Merchant AI through Agentix One, Human Potential Wellness apps, and our PALAI and T37 Emergency field systems.',
    ta: 'ஸ்டெல்லர் ஒன் நான்கு ஒருங்கிணைந்த தளங்களில் செயல்படுகிறது: மருத்துவ ஆர்சிஎம் ஏஐ, வணிக ஏஐ ஏஜென்டிக்ஸ் ஒன், நல்வாழ்வு செயலிகள், மற்றும் பாலை மற்றும் டி37 அவசரக்கால திட்டங்கள்.',
    kn: 'ಸ್ಟೆಲ್ಲರ್‌ಒನ್ ನಾಲ್ಕು ಸಮಗ್ರ ವಲಯಗಳಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ: ಕ್ಲಿನಿಕಲ್ ಆರ್‌ಸಿಎಂ ಎಐ, ಏಜೆಂಟಿಕ್ಸ್ ಒನ್ ವ್ಯಾಪಾರ ಎಐ, ವೆಲ್‌ನೆಸ್ ಆ್ಯಪ್‌ಗಳು, ಹಾಗೂ ಪಾಲೈ ಮತ್ತು ಟಿ37 ತುರ್ತು ಕಾರ್ಯಾಚರಣೆ ವ್ಯವಸ್ಥೆಗಳು.',
  },
  products: {
    en: 'Our product suite spans RAAVAN with a 272 percent Year-1 ROI benchmark, OneCode V1 ready to deploy, live Agentix One across 4 clients, the T37 Forest Department rescue command PWA, Easy Med, OneUp, OneHD, OneEd, OneS, and PALAI.',
    ta: 'எங்கள் தயாரிப்புகளில் முதல் ஆண்டில் 272 சதவீத ஆர்ஓஐ அளவீடு கொண்ட ராவண், தயார் நிலையில் உள்ள ஒன்கோட் வி1, 4 வாடிக்கையாளர்களுடன் செயல்படும் ஏஜென்டிக்ஸ் ஒன், மற்றும் வனத்துறை டி37 கமாண்ட் பிடபிள்யூஏ ஆகியவை அடங்கும்.',
    kn: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳಲ್ಲಿ ಮೊದಲ ವರ್ಷದ ಶೇ.272 ಆರ್‌ಒಐ ಮಾನದಂಡ ಹೊಂದಿರುವ ರಾವಣ್, ಸಿದ್ಧವಾಗಿರುವ ಒನ್‌ಕೋಡ್ ವಿ1, 4 ಗ್ರಾಹಕರೊಂದಿಗೆ ಲೈವ್ ಆಗಿರುವ ಏಜೆಂಟಿಕ್ಸ್ ಒನ್, ಮತ್ತು ಅರಣ್ಯ ಇಲಾಖೆಯ ಟಿ37 ಕಮಾಂಡ್ ಪಿಡಬ್ಲ್ಯೂಎ ಸೇರಿವೆ.',
  },
  'us-market': {
    en: 'The US RCM market grows from 172 billion dollars in 2024 to 308 billion dollars by 2030, a 10.1 percent CAGR per Grand View Research. Our live ROI simulator, for a 20-FTE client, shows 40 percent effort automation plus denial recovery for a 272 percent Year-1 ROI and 3.2 month payback.',
    ta: 'அமெரிக்க ஆர்சிஎம் சந்தை 2024இல் 172 பில்லியன் டாலரிலிருந்து 2030க்குள் 308 பில்லியன் டாலராக, 10.1 சதவீத ஆண்டு வளர்ச்சியுடன் உயர்கிறது. எங்கள் நேரடி ஆர்ஓஐ சிமுலேட்டர் 40 சதவீத பணிச்சுமை தானியக்கம் மற்றும் கிளெய்ம் மறுப்பு மீட்புடன் முதல் ஆண்டில் 272 சதவீத ஆர்ஓஐ காட்டுகிறது.',
    kn: 'ಅಮೆರಿಕದ ಆರ್‌ಸಿಎಂ ಮಾರುಕಟ್ಟೆ 2024ರಲ್ಲಿ 172 ಬಿಲಿಯನ್ ಡಾಲರ್‌ನಿಂದ 2030ರ ವೇಳೆಗೆ 308 ಬಿಲಿಯನ್ ಡಾಲರ್‌ಗೆ, ಶೇ.10.1 ವಾರ್ಷಿಕ ಬೆಳವಣಿಗೆಯೊಂದಿಗೆ ಏರಲಿದೆ. ನಮ್ಮ ಲೈವ್ ಆರ್‌ಒಐ ಸಿಮ್ಯುಲೇಟರ್ ಶೇ.40 ಕಾರ್ಯ ಸ್ವಯಂಚಾಲನೆ ಮತ್ತು ಕ್ಲೈಮ್ ವಸೂಲಾತಿಯೊಂದಿಗೆ ಮೊದಲ ವರ್ಷ ಶೇ.272 ಆರ್‌ಒಐ ತೋರಿಸುತ್ತದೆ.',
  },
  'rcm-cyber': {
    en: 'US mandates like CMS-0057-F prior authorization timelines and FHIR APIs, the proposed HIPAA Security Rule update requiring encryption and MFA, and an average 7.42 million dollar healthcare breach cost create urgent demand for our bundled RAAVAN, OneCode, and CyberCop defense stack.',
    ta: 'சிஎம்எஸ்-0057-எஃப் முன் அனுமதி காலக்கெடு மற்றும் எஃப்எச்ஐஆர் ஏபிஐகள், என்கிரிப்ஷன் மற்றும் எம்எஃப்ஏ கோரும் ஹிபா பாதுகாப்பு விதி திருத்தம், சராசரி 7.42 மில்லியன் டாலர் சுகாதார தரவு மீறல் செலவு ஆகியவை எங்கள் ராவண், ஒன்கோட் மற்றும் சைபர்காப் சேவைகளுக்கு பெரும் தேவையை உருவாக்குகின்றன.',
    kn: 'ಸಿಎಂಎಸ್-0057-ಎಫ್ ಪೂರ್ವಾನುಮತಿ ಸಮಯಮಿತಿ ಮತ್ತು ಎಫ್‌ಎಚ್‌ಐಆರ್ ಎಪಿಐಗಳು, ಎನ್‌ಕ್ರಿಪ್ಷನ್ ಮತ್ತು ಎಂಎಫ್‌ಎ ಕಡ್ಡಾಯಗೊಳಿಸುವ ಹಿಪಾ ಭದ್ರತಾ ನಿಯಮ ತಿದ್ದುಪಡಿ, ಸರಾಸರಿ 7.42 ಮಿಲಿಯನ್ ಡಾಲರ್ ಆರೋಗ್ಯ ಡೇಟಾ ಉಲ್ಲಂಘನೆ ವೆಚ್ಚ ನಮ್ಮ ರಾವಣ್, ಒನ್‌ಕೋಡ್ ಹಾಗೂ ಸೈಬರ್‌ಕಾಪ್ ಸೇವೆಗಳಿಗೆ ಬಲವಾದ ಬೇಡಿಕೆ ತಂದಿವೆ.',
  },
  'us-compliance': {
    en: 'US Phase-1 expansion uses a Delaware C-Corp setup, HIPAA PHI safeguards with signed BAAs on US-region cloud, SOC 2 and HITRUST readiness, and high-margin commercial retainers.',
    ta: 'அமெரிக்க முதல் கட்ட விரிவாக்கத்தில் டெலாவேர் சி-கார்ப் பதிவு, அமெரிக்க கிளவுடில் பிஏஏ உடன் ஹிபா பாதுகாப்பு, எஸ்ஓசி 2 மற்றும் எச்ஐடிஆர்யூஎஸ்டி தயார்நிலை, அதிக லாப வரம்பு கொண்ட சேவை கட்டணங்கள் அடங்கும்.',
    kn: 'ಅಮೆರಿಕ ಮೊದಲ ಹಂತದ ವಿಸ್ತರಣೆಯು ಡೆಲಾವೇರ್ ಸಿ-ಕಾರ್ಪ್ ನೋಂದಣಿ, ಅಮೆರಿಕ ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಬಿಎಎ ಸಹಿತ ಹಿಪಾ ಸುರಕ್ಷತೆ, ಎಸ್‌ಒಸಿ 2 ಮತ್ತು ಎಚ್‌ಐಟಿಆರ್‌ಯುಎಸ್‌ಟಿ ಸಿದ್ಧತೆ ಹಾಗೂ ಹೆಚ್ಚಿನ ಲಾಭಾಂಶದ ಸೇವಾ ದರಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
  },
  'fund-ask': {
    en: 'We are raising a 250 thousand dollar seed round, with a range of 100 to 500 thousand dollars, allocated across US expansion, resilient US-region infrastructure, and operational reserves, alongside 150,000 dollars in non-dilutive AWS, NVIDIA GPU, and Zoho startup credits.',
    ta: 'அமெரிக்க விரிவாக்கம், அமெரிக்க கட்டமைப்பு மற்றும் செயல்பாட்டு இருப்புக்காக 250 ஆயிரம் டாலர் சீட் முதலீடு கோருகிறோம்; வரம்பு 100 முதல் 500 ஆயிரம் டாலர். இதனுடன் 1.5 லட்சம் டாலர் மதிப்புள்ள ஏடபிள்யூஎஸ், என்விடியா மற்றும் ஜோஹோ கிரெடிட்கள் உள்ளன.',
    kn: 'ಅಮೆರಿಕ ವಿಸ್ತರಣೆ, ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆ ಮೀಸಲಿಗಾಗಿ 250 ಸಾವಿರ ಡಾಲರ್ ಸೀಡ್ ಹೂಡಿಕೆಯನ್ನು ಕೇಳುತ್ತಿದ್ದೇವೆ; ವ್ಯಾಪ್ತಿ 100 ರಿಂದ 500 ಸಾವಿರ ಡಾಲರ್. ಇದಕ್ಕೆ ಪೂರಕವಾಗಿ 1.5 ಲಕ್ಷ ಡಾಲರ್ ಎಡಬ್ಲ್ಯೂಎಸ್, ಎನ್‌ವಿಡಿಯಾ ಮತ್ತು ಜೊಹೊ ಕ್ರೆಡಿಟ್‌ಗಳಿವೆ.',
  },
  'terms-legal': {
    en: 'We offer two structured tracks: a seed investor instrument benchmarked to standard YC SAFE terms, and a 10 to 20 percent Strategic US Partner revenue-share track for RCM BPOs and physician groups.',
    ta: 'முதலீட்டாளர்களுக்கு தரநிலை ஒய்சி சேஃப் ஒப்பந்தங்களும், அமெரிக்க ஆர்சிஎம் மற்றும் மருத்துவர் குழு கூட்டாளர்களுக்கு 10 முதல் 20 சதவீத வருவாய் பகிர்வு திட்டமும் வழங்கப்படுகிறது.',
    kn: 'ಹೂಡಿಕೆದಾರರಿಗೆ ಪ್ರಮಾಣಿತ ವೈಸಿ ಸೇಫ್ ಒಪ್ಪಂದಗಳು ಹಾಗೂ ಅಮೆರಿಕದ ಆರ್‌ಸಿಎಂ ಮತ್ತು ವೈದ್ಯರ ಗುಂಪು ಪಾಲುದಾರರಿಗೆ ಶೇ.10ರಿಂದ 20 ಆದಾಯ ಹಂಚಿಕೆ ಆಯ್ಕೆಗಳಿವೆ.',
  },
  closing: {
    en: 'StellarOne Health Technologies is ready for US scale. Reach leadership at connect at stellaragents dot in or sarath at stellaragents dot in to schedule a live RAAVAN and OneCode walkthrough.',
    ta: 'ஸ்டெல்லர் ஒன் ஹெல்த் டெக்னாலஜிஸ் அமெரிக்க விரிவாக்கத்திற்குத் தயாராக உள்ளது. நேரடி விளக்கத்திற்கு connect@stellaragents.in அல்லது sarath@stellaragents.in மின்னஞ்சலில் தொடர்பு கொள்ளவும்.',
    kn: 'ಸ್ಟೆಲ್ಲರ್‌ಒನ್ ಹೆಲ್ತ್ ಟೆಕ್ನಾಲಜೀಸ್ ಅಮೆರಿಕ ವಿಸ್ತರಣೆಗೆ ಸಿದ್ಧವಾಗಿದೆ. ನೇರ ಪ್ರದರ್ಶನಕ್ಕಾಗಿ connect@stellaragents.in ಅಥವಾ sarath@stellaragents.in ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.',
  },
};

let activeAudioElement: HTMLAudioElement | null = null;
let activeAbortController: AbortController | null = null;

export function stopVoiceExplanation(): void {
  if (activeAbortController) {
    activeAbortController.abort();
    activeAbortController = null;
  }
  if (activeAudioElement) {
    activeAudioElement.pause();
    activeAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (typeof window !== 'undefined' && window.__STELLAR_VOICE_AGENT__?.stop) {
    window.__STELLAR_VOICE_AGENT__.stop();
  }
}

export async function triggerVoiceExplanation(
  payload: VoiceExplainPayload,
  callbacks?: {
    onAudioEnd?: () => void;
    onError?: (message: string) => void;
  },
): Promise<void> {
  if (typeof window === 'undefined') return;

  stopVoiceExplanation();

  const controller = new AbortController();
  activeAbortController = controller;

  window.dispatchEvent(
    new CustomEvent<VoiceExplainPayload>('stellar:explain-section', {
      detail: payload,
    }),
  );

  // Static hosting (GitHub Pages): no server-side Gemini API. Use the browser's
  // built-in speech synthesis to read the original narration script for the chapter.
  const text = (payload.script || payload.domSummary || payload.title || '').trim();
  if (!('speechSynthesis' in window) || !text) {
    callbacks?.onError?.('Voice narration is not supported in this browser.');
    return;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = payload.locale || 'en';
  u.onend = () => callbacks?.onAudioEnd?.();
  u.onerror = () => callbacks?.onError?.('Voice narration could not be played.');
  window.speechSynthesis.speak(u);
}
