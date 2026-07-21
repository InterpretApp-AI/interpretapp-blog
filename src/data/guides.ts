// Data backing the programmatic use-case × language guide pages.
// Every fact here is rendered on public pages — keep figures approximate
// ("about", "over") and stable rather than precise and stale.

export interface GuideLanguage {
	slug: string;
	name: string;
	nativeName: string;
	speakersWorldwide: string;
	usCommunity: string;
	nuance: string;
}

export interface GuideUseCase {
	slug: string;
	label: string; // "Church Services"
	shortLabel: string; // "church"
	context: string; // why translation matters in this setting
	workflow: { title: string; body: string }[];
	feature: 'broadcast' | 'transcribe';
	caveat?: string;
	faqExtra: { q: string; a: string }[];
}

export const LANGUAGES: GuideLanguage[] = [
	{
		slug: 'spanish',
		name: 'Spanish',
		nativeName: 'español',
		speakersWorldwide: 'about 590 million people worldwide',
		usCommunity:
			'Spanish is by far the most spoken non-English language in the United States — over 40 million people speak it at home, and many organizations serve communities where Spanish is the primary language.',
		nuance:
			'Spanish varies across regions — Mexican, Caribbean, Central American, and European Spanish differ in vocabulary and pace. Interpret AI handles regional variation automatically, so speakers can talk naturally.',
	},
	{
		slug: 'chinese',
		name: 'Chinese (Mandarin)',
		nativeName: '中文',
		speakersWorldwide: 'over 1.1 billion people worldwide',
		usCommunity:
			'More than 3 million people in the United States speak Chinese at home, with large communities in California, New York, and most major metro areas.',
		nuance:
			'Written Chinese comes in Simplified and Traditional forms, and spoken Chinese spans Mandarin, Cantonese, and other varieties. Live captions give readers time to follow even fast, idiomatic speech.',
	},
	{
		slug: 'vietnamese',
		name: 'Vietnamese',
		nativeName: 'tiếng Việt',
		speakersWorldwide: 'about 85 million people worldwide',
		usCommunity:
			'Roughly 1.5 million people in the United States speak Vietnamese at home — one of the largest Vietnamese-speaking populations outside Vietnam, concentrated in California, Texas, and the Gulf Coast.',
		nuance:
			'Vietnamese is a tonal language with distinct northern and southern accents. Real-time captioning helps listeners who read Vietnamese comfortably but struggle with an unfamiliar regional accent.',
	},
	{
		slug: 'tagalog',
		name: 'Tagalog (Filipino)',
		nativeName: 'Tagalog',
		speakersWorldwide: 'about 80 million Filipino speakers worldwide',
		usCommunity:
			'Around 1.7 million people in the United States speak Tagalog at home, making it one of the top five non-English languages in the country.',
		nuance:
			'Filipino speakers often mix Tagalog and English ("Taglish") mid-sentence. Interpret AI transcribes mixed-language speech naturally instead of forcing a single language.',
	},
	{
		slug: 'korean',
		name: 'Korean',
		nativeName: '한국어',
		speakersWorldwide: 'about 80 million people worldwide',
		usCommunity:
			'Over 1 million people in the United States speak Korean at home, with major communities in Los Angeles, New York, and Atlanta — and many churches and community organizations operate bilingually.',
		nuance:
			'Korean uses honorific registers that shift with formality. Live translation preserves the meaning while listeners follow along in their preferred language.',
	},
	{
		slug: 'arabic',
		name: 'Arabic',
		nativeName: 'العربية',
		speakersWorldwide: 'about 370 million people worldwide',
		usCommunity:
			'About 1.4 million people in the United States speak Arabic at home, and it is one of the fastest-growing languages in American schools, clinics, and community organizations.',
		nuance:
			'Spoken Arabic spans many regional dialects alongside Modern Standard Arabic. Real-time translation bridges speakers and listeners who read the standard form but speak differently at home.',
	},
	{
		slug: 'french',
		name: 'French',
		nativeName: 'français',
		speakersWorldwide: 'over 320 million people worldwide',
		usCommunity:
			'More than 1 million people in the United States speak French at home — including large West African and Caribbean communities for whom French is a lingua franca.',
		nuance:
			'French spoken in Paris, Abidjan, and Port-au-Prince sounds very different. Live captions and translation smooth over accent differences that trip up listeners in real time.',
	},
	{
		slug: 'portuguese',
		name: 'Portuguese',
		nativeName: 'português',
		speakersWorldwide: 'about 260 million people worldwide',
		usCommunity:
			'Close to a million people in the United States speak Portuguese at home, with strong Brazilian and Cape Verdean communities in Massachusetts, Florida, and New Jersey.',
		nuance:
			'Brazilian and European Portuguese differ noticeably in pronunciation and vocabulary. Interpret AI recognizes both, so speakers from any background come through clearly.',
	},
	{
		slug: 'russian',
		name: 'Russian',
		nativeName: 'русский',
		speakersWorldwide: 'about 255 million people worldwide',
		usCommunity:
			'About 1 million people in the United States speak Russian at home, and it remains a shared second language across many Eastern European and Central Asian immigrant communities.',
		nuance:
			'Russian is often the common language in rooms where attendees come from several different countries — one translated feed can serve them all at once.',
	},
	{
		slug: 'haitian-creole',
		name: 'Haitian Creole',
		nativeName: 'kreyòl ayisyen',
		speakersWorldwide: 'about 12 million people worldwide',
		usCommunity:
			'Nearly a million people in the United States speak Haitian Creole at home, concentrated in Florida, New York, and Massachusetts — and it is chronically underserved by interpretation services.',
		nuance:
			'Professional Haitian Creole interpreters are scarce and expensive to schedule. AI translation makes routine communication practical where human interpretation was never available.',
	},
	{
		slug: 'ukrainian',
		name: 'Ukrainian',
		nativeName: 'українська',
		speakersWorldwide: 'about 40 million people worldwide',
		usCommunity:
			'The Ukrainian-speaking population in the United States has grown rapidly since 2022, and schools, churches, and resettlement organizations across the country now serve Ukrainian families weekly.',
		nuance:
			'Many recent arrivals read English better than they follow it spoken. Dual live captions — original and translated side by side — help people build language skills while staying informed.',
	},
	{
		slug: 'german',
		name: 'German',
		nativeName: 'Deutsch',
		speakersWorldwide: 'about 135 million people worldwide',
		usCommunity:
			'Close to a million people in the United States speak German at home, and German remains a major language of international business, engineering, and academic exchange.',
		nuance:
			'German sentence structure places verbs late, which challenges human interpreters working live. Machine translation handles the reordering instantly for readable captions.',
	},
];

export const USE_CASES: GuideUseCase[] = [
	{
		slug: 'church-services',
		label: 'Church Services',
		shortLabel: 'service',
		context:
			'Multilingual congregations are the norm, not the exception. When part of your congregation worships in another language, live translation means one shared service instead of separate services divided by language — visitors, elders, and new families all follow the same sermon together.',
		feature: 'broadcast',
		workflow: [
			{
				title: 'Start a broadcast room before the service',
				body: 'From Interpret AI, create a broadcast room. You get a link and a QR code — print the QR code in the bulletin or show it on screen before worship begins.',
			},
			{
				title: 'Congregants join on their own phones',
				body: 'Attendees scan the code, pick their language, and see live translated captions of the sermon on their own screen. No app installation, no equipment, no interpreter booth.',
			},
			{
				title: 'Speak naturally from the pulpit',
				body: 'The preacher speaks normally into the existing sound system or a phone. Transcription and translation happen live, and each listener reads in the language they chose.',
			},
			{
				title: 'Save the transcript',
				body: 'After the service, the full transcript is saved — useful for sermon notes, follow-up devotionals, or sharing with members who could not attend.',
			},
		],
		faqExtra: [
			{
				q: 'Do congregants need to install an app?',
				a: 'No. Listeners open a link or scan a QR code in their phone browser and captions appear immediately.',
			},
			{
				q: 'Does it work with our existing sound system?',
				a: 'Yes — run Interpret AI on any laptop or phone that can hear the service, either through a microphone or an audio feed from your soundboard.',
			},
		],
	},
	{
		slug: 'medical-appointments',
		label: 'Medical Appointments',
		shortLabel: 'appointment',
		context:
			'Language barriers in healthcare lead to missed symptoms, medication errors, and patients who leave without understanding their own care plan. Professional medical interpreters cost $100–140 per hour with multi-hour minimums, so routine visits, front-desk conversations, and follow-ups often happen with no interpretation at all.',
		feature: 'transcribe',
		caveat:
			'For critical care, informed consent, and other high-stakes clinical conversations, a certified medical interpreter remains the standard of care — many jurisdictions require one. Interpret AI shines in the routine communication around those moments: scheduling, intake, wayfinding, pharmacy pickup, and everyday questions.',
		workflow: [
			{
				title: 'Open a live session at the front desk or in the exam room',
				body: 'Start a transcription session on any tablet, laptop, or phone. Select both languages — the conversation is transcribed and translated in both directions as each person speaks.',
			},
			{
				title: 'Both sides read in their own language',
				body: 'The patient reads the provider’s words translated; staff read the patient’s words in English. Turning the screen — or letting the patient follow on their own phone — keeps the conversation flowing.',
			},
			{
				title: 'Keep a record',
				body: 'The transcript is saved, so staff can review what was communicated and follow up accurately.',
			},
		],
		faqExtra: [
			{
				q: 'Is this a replacement for a certified medical interpreter?',
				a: 'No — for diagnoses, consent, and critical care, use a certified interpreter as required by law and policy. Interpret AI covers the routine conversations where an interpreter was never going to be scheduled.',
			},
			{
				q: 'Is the audio stored?',
				a: 'Interpret AI is SOC 2 compliant. Transcripts are stored in your account and can be deleted at any time.',
			},
		],
	},
	{
		slug: 'legal-and-court',
		label: 'Legal & Court Settings',
		shortLabel: 'proceeding',
		context:
			'Law offices, mediation sessions, and court-adjacent services constantly serve clients who speak another language. Certified court interpreters are mandatory inside the courtroom, but the paperwork sessions, client meetings, and prep work around a case usually happen without any language support.',
		feature: 'transcribe',
		caveat:
			'Courtroom proceedings require certified court interpreters — that is not a place for AI substitution. Interpret AI is built for the surrounding work: client intake, document review meetings, and keeping clients informed between hearings.',
		workflow: [
			{
				title: 'Run a live session during client meetings',
				body: 'Start a two-language session on a laptop between you and the client. Every question and answer is transcribed and translated live, in both directions.',
			},
			{
				title: 'Review complex documents together',
				body: 'Talk through a contract or filing paragraph by paragraph — the client hears your explanation in their language in real time instead of waiting for a scheduled interpreter.',
			},
			{
				title: 'Keep the transcript with the case file',
				body: 'Save the bilingual transcript of what was discussed and agreed — a record that protects both you and the client.',
			},
		],
		faqExtra: [
			{
				q: 'Can this be used in court?',
				a: 'No — courtroom interpretation must be performed by certified court interpreters. Use Interpret AI for meetings, prep, and communication outside the courtroom.',
			},
			{
				q: 'How accurate is the translation for legal vocabulary?',
				a: 'Interpret AI handles formal and technical registers well, and the live transcript lets both parties immediately spot and clarify anything ambiguous — an option a phone call never gives you.',
			},
		],
	},
	{
		slug: 'business-meetings',
		label: 'Business Meetings',
		shortLabel: 'meeting',
		context:
			'International teams, suppliers, and customers all bring language gaps to the table. Consecutive interpretation doubles meeting length; skipping interpretation loses half the room. Live translated captions let every participant listen in the original and read in their own language at the same time.',
		feature: 'transcribe',
		workflow: [
			{
				title: 'Start a session at the top of the meeting',
				body: 'Run Interpret AI on the laptop in the room — for remote calls, run it on the computer playing the meeting audio. Pick the languages your attendees need.',
			},
			{
				title: 'Everyone follows in their own language',
				body: 'Participants read live captions in their chosen language while the speaker talks naturally at full speed. Q&A works in both directions.',
			},
			{
				title: 'Leave with a bilingual record',
				body: 'The meeting transcript is saved in every language used — minutes, action items, and quotes are already written down for both sides.',
			},
		],
		faqExtra: [
			{
				q: 'Does it work with video calls?',
				a: 'Yes — run Interpret AI on the computer in the call and it captions and translates what it hears, including remote participants coming through the speakers.',
			},
			{
				q: 'How fast is the translation?',
				a: 'Captions appear as the speaker talks, with translation following within a couple of seconds — fast enough to follow a normal meeting without pausing.',
			},
		],
	},
	{
		slug: 'live-events',
		label: 'Live Events & Conferences',
		shortLabel: 'event',
		context:
			'Interpretation booths, headsets, and per-language interpreter teams price most events out of offering translation at all. Broadcast-style live translation flips the model: one speaker feed, unlimited languages, and every attendee uses the phone already in their pocket.',
		feature: 'broadcast',
		workflow: [
			{
				title: 'Create a broadcast room for the session',
				body: 'Set up a room in Interpret AI and post the QR code on screens, badges, or programs. Attendees scan it and choose from 70+ languages.',
			},
			{
				title: 'Feed it the stage audio',
				body: 'Run Interpret AI on a laptop connected to the soundboard — or simply near the PA. The talk is transcribed and translated live for every listener simultaneously.',
			},
			{
				title: 'Scale to the room you have',
				body: 'Ten listeners or five hundred — each attendee reads captions in their own language, and no one is waiting on headset inventory.',
			},
			{
				title: 'Publish the transcript afterward',
				body: 'Speakers and organizers get a full multilingual transcript for recaps, accessibility archives, and content repurposing.',
			},
		],
		faqExtra: [
			{
				q: 'How many attendees can join a broadcast?',
				a: 'Listener capacity scales with your plan — from small rooms on the free tier up to hundreds of concurrent listeners on Pro and custom limits for enterprise events.',
			},
			{
				q: 'What does the audience need?',
				a: 'Just a phone with a browser. They scan a QR code, pick a language, and read along — no app, no headset, no account.',
			},
		],
	},
	{
		slug: 'classrooms',
		label: 'Classrooms & Education',
		shortLabel: 'class',
		context:
			'Newcomer students sit through entire school days understanding a fraction of what is said, and parent-teacher conferences routinely fail for lack of an interpreter. Live translation gives students real-time access to instruction and gives schools a practical way to talk with every family.',
		feature: 'broadcast',
		workflow: [
			{
				title: 'Teachers broadcast the lesson',
				body: 'The teacher starts a broadcast room and shares the link with students who need it. Speech is captioned live and translated into each student’s language.',
			},
			{
				title: 'Students follow on their own devices',
				body: 'A newcomer student reads the lesson in their language while hearing the English — reinforcing both comprehension and language acquisition at once.',
			},
			{
				title: 'Use it for family conferences',
				body: 'In parent meetings, run a two-way session so parents and teachers each speak their own language and read the other side translated live.',
			},
		],
		faqExtra: [
			{
				q: 'Does this help students learn English?',
				a: 'Reading live captions alongside spoken English is a well-established comprehension support — students keep up with content while their listening skills catch up.',
			},
			{
				q: 'Is it appropriate for IEP or formal meetings?',
				a: 'For formal proceedings, follow your district’s interpreter requirements. Interpret AI covers day-to-day instruction and routine family communication where no interpreter was available anyway.',
			},
		],
	},
	{
		slug: 'community-organizations',
		label: 'Community Organizations & Nonprofits',
		shortLabel: 'program',
		context:
			'Food banks, resettlement agencies, legal-aid clinics, and neighborhood associations serve residents in a dozen languages on volunteer budgets. Interpretation has always been the missing service — too expensive to schedule, impossible to staff. Live AI translation makes every workshop, intake desk, and community meeting accessible for the cost of a phone.',
		feature: 'broadcast',
		workflow: [
			{
				title: 'Broadcast community meetings',
				body: 'Start a room, post the QR code at the door, and residents follow the meeting in their own language — one meeting for the whole neighborhood instead of one per language.',
			},
			{
				title: 'Run two-way sessions at service desks',
				body: 'At intake or help desks, a live two-language session lets staff and clients each speak naturally and read the other side translated.',
			},
			{
				title: 'Keep multilingual records',
				body: 'Transcripts of workshops and info sessions can be shared afterward with residents in the languages they read.',
			},
		],
		faqExtra: [
			{
				q: 'We have almost no budget. What does this cost?',
				a: 'The free plan includes monthly credits that renew automatically — enough for regular small sessions. Paid plans start at a fraction of one hour of professional interpretation.',
			},
			{
				q: 'Our staff are not technical. How hard is setup?',
				a: 'If a volunteer can start a video call, they can run Interpret AI — one button starts the session, and a QR code gets the audience in.',
			},
		],
	},
];

export function guideSlug(useCase: GuideUseCase, lang: GuideLanguage): string {
	return `live-${lang.slug}-translation-for-${useCase.slug}`;
}

export function guideTitle(useCase: GuideUseCase, lang: GuideLanguage): string {
	return `Live ${lang.name} Translation for ${useCase.label}`;
}
