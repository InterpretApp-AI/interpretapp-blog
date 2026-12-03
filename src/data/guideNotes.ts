// Pair-specific content for the use-case × language guides.
//
// Only pairs listed here are indexed and in the sitemap. Every other pair
// still renders (it is linked from the guide hub and sibling pages), but it
// carries `noindex, follow` because it would be a near-copy of its siblings
// with only the language name swapped. Add a pair here only with content
// written for that community and that setting.
//
// Keep claims qualitative and product claims limited to what ships (QR join,
// no account for guests, two-way sessions, transcript save/delete).

export interface GuideNote {
	heading: string;
	paragraphs: string[];
	tips: string[];
}

type Key = `${string}/${string}`; // `${useCase.slug}/${lang.slug}`

export const GUIDE_NOTES: Record<Key, GuideNote> = {
	// ------------------------------------------------------------- church
	'church-services/spanish': {
		heading: 'Bilingual services instead of a separate Spanish Mass or service',
		paragraphs: [
			'Many parishes and churches run a separate Spanish-language service because it is the only way Spanish-speaking members can follow the homily. That splits the community, doubles the clergy and music schedule, and leaves mixed families choosing which half of the family gets to understand.',
			'With live captions, a single combined service can serve both groups: the homily is preached once, English speakers listen, and Spanish speakers read along on their phones. Some communities keep their Spanish service and use captions the other way, so English-speaking spouses and youth can follow.',
		],
		tips: [
			'Print the QR code in both languages in the bulletin, with a one-line instruction: "Escanee para leer la homilía en español."',
			'Have a greeter or usher help older members scan the code the first few weeks.',
			'Readings and prayers that are read word-for-word translate especially well. Slow down a little for names and Scripture references.',
		],
	},
	'church-services/korean': {
		heading: 'Bridging first- and second-generation Korean congregations',
		paragraphs: [
			'Korean-American churches often run a Korean-language main service for first-generation members and a separate English ministry for second-generation adults and youth. Joint services, such as holidays, baptisms and church anniversaries, usually leave one group following very little.',
			'Live captions let a joint service run in one language while the other generation reads along, in Korean or English, on their own phones. It also helps when an English-speaking guest pastor preaches to a Korean-speaking congregation.',
		],
		tips: [
			'Show the QR code on the main screen during the welcome, with Korean and English instructions.',
			'Captions also help a pastor who preaches in Korean with English phrases mixed in, since both are transcribed.',
			'Save the transcript after joint services. Many churches share it with small-group leaders for discussion.',
		],
	},
	'church-services/chinese': {
		heading: 'Mandarin, Cantonese and English under one roof',
		paragraphs: [
			'Chinese churches in the United States commonly juggle Mandarin, Cantonese and English congregations, sometimes with consecutive interpretation from the pulpit, which roughly doubles the length of the sermon.',
			'Live captions replace consecutive interpretation for many services. The preacher speaks without pausing, and members read in their preferred language. That gives back the time consecutive interpretation takes, and keeps the sermon flowing.',
		],
		tips: [
			'Cantonese is available as its own language, so Cantonese-speaking members can choose it instead of Mandarin.',
			'If you currently interpret consecutively, try captions for one service while keeping your interpreter available, and compare.',
		],
	},
	'church-services/vietnamese': {
		heading: 'Vietnamese parishes and the English-speaking next generation',
		paragraphs: [
			'Vietnamese Catholic parishes and Vietnamese Protestant churches are anchors of their communities, and many have the same divide: grandparents worship in Vietnamese while grandchildren are more comfortable in English.',
			'Captions let a Vietnamese homily reach young people who understand spoken Vietnamese only partially, and let an English homily reach elders without a separate interpreter.',
		],
		tips: [
			'Elders often prefer a larger display. Put captions on the projector as well as on phones.',
			'Northern and southern accents both come through. Speak at a normal preaching pace.',
		],
	},
	'church-services/haitian-creole': {
		heading: 'Kreyòl and French in Haitian congregations',
		paragraphs: [
			'Haitian churches often move between Haitian Creole, French and English in a single service. Hymns and liturgy may be in French, preaching in Kreyòl, and announcements in English for the younger generation.',
			'Captions help visitors and second-generation members follow the Kreyòl preaching, and help newly arrived members follow English-language services in parishes they are joining.',
		],
		tips: [
			'Some members read French more comfortably than Kreyòl, because Haitian schooling has long been mostly in French. Mention that they can pick either language when they scan the code.',
			'Ask a bilingual member to spot-check captions for the first few services and give feedback.',
		],
	},
	'church-services/portuguese': {
		heading: 'Brazilian and Portuguese-speaking churches',
		paragraphs: [
			'Brazilian evangelical and Catholic communities have grown quickly in states like Massachusetts, Florida and New Jersey. Many share a building with an English-speaking congregation.',
			'Live captions make shared services and joint events possible without hiring an interpreter, and let English-speaking spouses and children follow Portuguese preaching.',
		],
		tips: [
			'Brazilian and European Portuguese are both recognized, so Cape Verdean and Portuguese members can follow as well.',
			'For shared-building congregations, keep one standing QR code on a sign at the entrance.',
		],
	},
	'church-services/ukrainian': {
		heading: 'Welcoming Ukrainian families into English-speaking parishes',
		paragraphs: [
			'Since 2022, many churches have sponsored or welcomed Ukrainian families. Most of these churches have no Ukrainian-speaking clergy, and the families often attend before their English is strong enough to follow a sermon.',
			'Live captions let these families follow the service from their first Sunday. Showing the original English alongside the translation also helps them build their English week by week.',
		],
		tips: [
			'Some families from eastern Ukraine are more comfortable reading Russian. Let them choose.',
			'Mention captions in your welcome email or Telegram group, so families can scan the code when they arrive.',
		],
	},
	'church-services/tagalog': {
		heading: 'Filipino ministries and mixed Tagalog–English worship',
		paragraphs: [
			'Filipino Catholic and Protestant communities often worship largely in English, but elders and recent arrivals follow Tagalog far more comfortably, and preachers switch between the two languages mid-sentence.',
			'Interpret AI transcribes Taglish as it is spoken, so captions keep up with a preacher who switches between Tagalog and English.',
		],
		tips: [
			'Simbang Gabi and other Filipino feast-day Masses are a natural first service to try captions with.',
		],
	},

	// ------------------------------------------------------------ medical
	'medical-appointments/spanish': {
		heading: 'The routine Spanish conversations around a visit',
		paragraphs: [
			'Clinics that serve Spanish-speaking patients usually have interpreter coverage for the exam itself, but not for everything around it: check-in, insurance questions, scheduling the follow-up, pharmacy pickup or a call-back about lab results.',
			'A two-way session on a tablet at the front desk handles these routine conversations, while certified interpreters stay focused on clinical care.',
		],
		tips: [
			'Keep a tablet with a session ready at the front desk and pharmacy window.',
			'Use plain language. Short, direct sentences translate most reliably.',
			'Delete the transcript after the conversation if your policy requires it.',
		],
	},
	'medical-appointments/chinese': {
		heading: 'Mandarin and Cantonese-speaking patients',
		paragraphs: [
			'Many older Chinese-speaking patients speak Cantonese or another regional variety rather than Mandarin, and an interpreter for the right variety is often not available on short notice.',
			'For routine conversations, a two-way session shows the patient written Chinese, which helps when the spoken variety is the barrier. Captions are shown in Simplified Chinese.',
		],
		tips: [
			'Cantonese is available as its own language. Ask which one the patient speaks.',
			'Written captions are something an adult child can review with the patient afterward.',
		],
	},
	'medical-appointments/vietnamese': {
		heading: 'Vietnamese-speaking patients and family caregivers',
		paragraphs: [
			'Vietnamese-speaking elders are often accompanied by an adult child who interprets for them, which puts family members in the awkward position of relaying sensitive information.',
			'A two-way session lets the patient read directly what staff say, so a family member can support rather than interpret.',
		],
		tips: [
			'Offer the session to the family too. Many prefer that their parent reads the information directly.',
			'For medication instructions, keep the transcript so the family can review it at home.',
		],
	},
	'medical-appointments/haitian-creole': {
		heading: 'Haitian Creole in clinics with no interpreter on call',
		paragraphs: [
			'Haitian Creole interpreters are hard to schedule outside of large hospital systems, and community clinics in Florida, New York and Massachusetts often have no one on call for routine visits.',
			'A two-way session gives staff and patients a way to handle scheduling, intake and follow-up questions on the spot, while certified interpreters cover the clinical conversations that need them.',
		],
		tips: [
			'Some patients read French more comfortably than Kreyòl. Offer both options.',
			'Speak in short, simple sentences, and confirm key points, such as dates and medication names, back with the patient.',
		],
	},
	'medical-appointments/arabic': {
		heading: 'Arabic-speaking patients from many regions',
		paragraphs: [
			'Arabic-speaking patients may come from Iraq, Syria, Yemen, Egypt, Sudan or North Africa, and spoken dialects differ enough that a phone interpreter is not always a good match.',
			'Written translation in Modern Standard Arabic is readable across these backgrounds, so captions help even when an interpreter for the patient\'s dialect is not available.',
		],
		tips: [
			'Some patients prefer a staff member of the same gender for sensitive topics. Captions do not replace that choice.',
		],
	},

	// -------------------------------------------------------------- legal
	'legal-and-court/spanish': {
		heading: 'Spanish-speaking clients outside the courtroom',
		paragraphs: [
			'Courts provide certified interpreters for proceedings, but most legal work happens elsewhere: intake at a legal aid office, document review, preparing a client for a hearing, or a quick status call.',
			'Firms and legal aid organizations use two-way sessions for these routine client conversations, and save the transcript as a record of what was explained.',
		],
		tips: [
			'Use certified interpreters for depositions, hearings and anything on the record.',
			'Save the transcript of intake meetings for the case file.',
		],
	},
	'legal-and-court/haitian-creole': {
		heading: 'Haitian Creole clients at immigration and legal aid offices',
		paragraphs: [
			'Immigration and legal aid offices serving Haitian clients often wait days for a Kreyòl interpreter just to complete an intake interview or explain a form.',
			'A two-way session lets staff do routine intake and explain next steps the same day, and keeps certified interpreters for interviews and hearings.',
		],
		tips: [
			'Confirm names, dates and addresses in writing on screen. Captions make this easy.',
			'Save the transcript so the client and their family can review what was explained.',
		],
	},

	// ---------------------------------------------------------- classroom
	'classrooms/spanish': {
		heading: 'Newcomer students and Spanish-speaking parents',
		paragraphs: [
			'In many districts, Spanish-speaking newcomer students sit in mainstream content classes before their English is ready. Live captions of the teacher\'s lesson in Spanish help them keep up with the content while they learn English.',
			'For families, two-way sessions handle parent–teacher conferences and IEP check-ins without waiting for the district\'s interpreter schedule.',
		],
		tips: [
			'Show English and Spanish together so students keep learning English while they follow along.',
			'For parent conferences, set the session up before the parent arrives.',
		],
	},
	'classrooms/arabic': {
		heading: 'Arabic-speaking newcomer students and families',
		paragraphs: [
			'Districts with refugee resettlement have enrolled Arabic-speaking students from Syria, Iraq, Yemen and Sudan, often mid-year and with interrupted schooling.',
			'Captions in Arabic let these students follow what the teacher says in class, and two-way sessions help staff talk with parents who read Arabic but speak a regional dialect.',
		],
		tips: [
			'Pair captions with visual supports. Students with interrupted schooling may need both.',
		],
	},
	'classrooms/ukrainian': {
		heading: 'Ukrainian students who arrived mid-year',
		paragraphs: [
			'Many Ukrainian students who arrived since 2022 were strong students at home and can work at grade level. Language is the main thing holding them back.',
			'Captions in Ukrainian let them follow lessons at full depth while they learn English, rather than sitting through content they could otherwise handle.',
		],
		tips: [
			'Showing English with the translation helps students build academic vocabulary.',
			'Some students are equally comfortable reading Russian. Ask which they prefer.',
		],
	},
	'classrooms/vietnamese': {
		heading: 'Vietnamese-speaking families and school meetings',
		paragraphs: [
			'Many Vietnamese-American students are fluent in English while their parents are not, so the student often ends up interpreting their own report card or discipline meeting.',
			'A two-way session lets parents and teachers talk directly, with captions in Vietnamese and English, so the student is not stuck in the middle.',
		],
		tips: [
			'Use it for back-to-school nights too: put the QR code on the welcome slide.',
			'Save the transcript of conference notes and send it home.',
		],
	},
	'classrooms/chinese': {
		heading: 'International students and Chinese-speaking parents',
		paragraphs: [
			'Universities with large numbers of Chinese international students see students who read English well but struggle to keep up with fast lectures. In K–12, Chinese-speaking parents often miss school meetings for lack of an interpreter.',
			'Live captions of lectures help students catch what they missed, and two-way sessions make parent meetings possible on the school\'s own schedule.',
		],
		tips: [
			'Captions are in Simplified Chinese, which students from mainland China read. Cantonese is available for families who speak it.',
			'Save lecture transcripts for review. Check your course policy first.',
		],
	},
	'classrooms/haitian-creole': {
		heading: 'Haitian students and families in Florida, New York and Massachusetts',
		paragraphs: [
			'Districts in South Florida, New York City and the Boston area enroll many Haitian students, and Kreyòl-speaking staff are stretched thin across buildings.',
			'Captions help newcomer students follow classes, and two-way sessions help staff reach Kreyòl-speaking parents without waiting for a bilingual liaison.',
		],
		tips: [
			'Some families read French more easily than Kreyòl. Offer both.',
			'Bilingual liaisons can spend their time on relationships instead of routine interpretation.',
		],
	},

	// ---------------------------------------------------------- business
	'business-meetings/spanish': {
		heading: 'Bilingual teams on the floor and in the office',
		paragraphs: [
			'In construction, manufacturing, hospitality and agriculture, supervisors and crews often split along English and Spanish, and safety briefings and all-hands meetings lose half the room.',
			'Live captions let a supervisor run one meeting for everyone, with captions in Spanish on phones and the transcript saved afterward as a record of the briefing.',
		],
		tips: [
			'Put the QR code on the break-room wall so crews can join in seconds.',
			'Save the transcripts of safety briefings with your training records.',
		],
	},
	'business-meetings/chinese': {
		heading: 'Meetings with suppliers and partners in China',
		paragraphs: [
			'Calls with manufacturers and partners often depend on one bilingual employee who interprets while also trying to take part.',
			'Running captions on the computer that plays the call audio gives both sides the conversation in writing, and the bilingual colleague can go back to doing their job.',
		],
		tips: [
			'Use the saved transcript to confirm specifications, quantities and dates in writing after the call.',
		],
	},
	'business-meetings/german': {
		heading: 'Working with German headquarters, customers and engineers',
		paragraphs: [
			'Many U.S. sites of German companies hold meetings where headquarters staff are more comfortable in German and local teams in English. Technical discussions suffer most.',
			'Captions in both directions let each side speak the language they think in, and the transcript gives you a written record of decisions.',
		],
		tips: [
			'Confirm part numbers and figures from the saved transcript after the meeting.',
		],
	},
	'business-meetings/korean': {
		heading: 'Korean companies and their U.S. teams',
		paragraphs: [
			'Korean manufacturers and their suppliers have opened plants across Georgia, Alabama and Tennessee. Meetings between Korean-speaking managers and American staff often depend on a handful of bilingual coordinators.',
			'Two-way captions let both groups follow the meeting directly, so coordinators are not bottlenecks.',
		],
		tips: [
			'Captions also cover the English terms that Korean speakers mix in.',
			'Share the saved transcript with attendees as meeting minutes.',
		],
	},
	'business-meetings/portuguese': {
		heading: 'Brazilian partners and Portuguese-speaking staff',
		paragraphs: [
			'Companies working with Brazilian partners, and U.S. employers with Portuguese-speaking crews, face the same problem: important meetings where half the room is following in their second language.',
			'Captions let each side speak naturally and read the other side in their own language.',
		],
		tips: ['Brazilian and European Portuguese are both recognized.'],
	},
	'business-meetings/french': {
		heading: 'Canadian, European and West African partners',
		paragraphs: [
			'French-speaking partners range from Quebec to Paris to Dakar and Abidjan, with very different accents. Live captions smooth over accents that are hard to follow on a call.',
		],
		tips: ['Use the saved transcript to confirm action items with partners after the call.'],
	},

	// -------------------------------------------------------- live events
	'live-events/spanish': {
		heading: 'Spanish at conferences, town halls and community events',
		paragraphs: [
			'For most U.S. events, Spanish is the first language attendees ask for, and the one organizers most often skip because booth interpretation is expensive.',
			'Broadcasting captions to attendees\' phones makes Spanish affordable for events of any size, from a city council town hall to a regional conference.',
		],
		tips: [
			'Put the QR code on the slides at the start of every session, not just the keynote.',
			'Announce it in Spanish from the stage so attendees know it is there.',
		],
	},
	'live-events/chinese': {
		heading: 'Chinese-speaking attendees at conferences and trade shows',
		paragraphs: [
			'International conferences and trade shows draw delegations from mainland China who read English better than they follow fast stage speech.',
			'Captions on their own phones let them follow keynotes and panels at full speed.',
		],
		tips: ['Put the QR code and a one-line instruction in Chinese on the screen before each session.'],
	},

	// --------------------------------------------- community organizations
	'community-organizations/spanish': {
		heading: 'Spanish at food banks, clinics and community meetings',
		paragraphs: [
			'Community organizations often have one or two bilingual staff members who are pulled into every conversation as interpreters.',
			'Two-way sessions at service desks, and broadcast captions at community meetings, take routine interpretation off their plates.',
		],
		tips: [
			'Set up a tablet at intake with a session ready.',
			'For community meetings, put the QR code on flyers.',
		],
	},
	'community-organizations/ukrainian': {
		heading: 'Resettlement agencies and sponsor groups',
		paragraphs: [
			'Ukrainian families arriving through sponsorship programs need help with housing, benefits, schools and jobs, and sponsor groups rarely have a Ukrainian speaker.',
			'A two-way session lets sponsors and families handle these conversations directly, and the transcript helps everyone remember what was agreed.',
		],
		tips: ['Russian is also available for families who prefer it.'],
	},
	'community-organizations/arabic': {
		heading: 'Refugee services and Arabic-speaking families',
		paragraphs: [
			'Refugee service organizations work with Arabic-speaking families from many countries, and an interpreter for the right dialect is not always available for an orientation or a home visit.',
			'Written Arabic captions are readable across dialects, so orientations and group sessions can go ahead without waiting for an interpreter.',
		],
		tips: ['Ask a bilingual volunteer to spot-check captions at the first session.'],
	},
	'community-organizations/haitian-creole': {
		heading: 'Haitian community organizations and service providers',
		paragraphs: [
			'Haitian Creole speakers are among the most underserved by interpretation, and community organizations are often where families turn first.',
			'Two-way sessions at service desks, and broadcast captions at community meetings, let staff serve Kreyòl speakers without waiting for an interpreter.',
		],
		tips: ['Offer French as an option as well. Some readers prefer it.'],
	},
	'community-organizations/vietnamese': {
		heading: 'Vietnamese elders at senior centers and community meetings',
		paragraphs: [
			'Vietnamese senior centers and mutual-aid associations serve elders who often read Vietnamese well but have limited English, and who are frequently left out of benefits workshops and public meetings.',
			'Broadcasting captions to phones, or to a projector, makes these sessions accessible.',
		],
		tips: ['Use the projector. Elders often prefer a large display to a phone.'],
	},
	'community-organizations/tagalog': {
		heading: 'Filipino community associations',
		paragraphs: [
			'Filipino associations bring together members who speak Tagalog, Ilocano, Cebuano and English. Meetings often switch between languages mid-sentence.',
			'Captions keep up with mixed Tagalog–English speech, so every member can follow announcements and votes.',
		],
		tips: ['Put the QR code on the meeting agenda so members can join before it starts.'],
	},
};

export function guideNote(useCaseSlug: string, langSlug: string): GuideNote | undefined {
	return GUIDE_NOTES[`${useCaseSlug}/${langSlug}`];
}
