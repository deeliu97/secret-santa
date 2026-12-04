const PARTICIPANT_COUNT = 33;
const DRAW_STATE_KEY = "secretSantaDrawState";

function setupDraw() {
	const properties = PropertiesService.getScriptProperties();
	if (properties.getProperty(DRAW_STATE_KEY)) {
		throw new Error("A draw already exists. Do not run setupDraw again.");
	}

	const recipients = createDerangement_();
	properties.setProperty(DRAW_STATE_KEY, JSON.stringify({ recipients: recipients }));
	Logger.log("Secret Santa draw set up for 33 participants.");
}

function doGet(event) {
	let response;
	try {
		response = getRecipient_(String(event.parameter.participant || "").trim());
	} catch (error) {
		response = { ok: false, message: "The draw service is unavailable. Please try again later." };
	}

	return ContentService
		.createTextOutput("secretSantaResponse(" + JSON.stringify(response) + ");")
		.setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function getRecipient_(participantValue) {
	if (!/^(?:[1-9]|[12][0-9]|3[0-3])$/.test(participantValue)) {
		return { ok: false, message: "Enter a participant number from 1 to 33." };
	}

	const lock = LockService.getScriptLock();
	lock.waitLock(10000);
	try {
		const properties = PropertiesService.getScriptProperties();
		const storedState = properties.getProperty(DRAW_STATE_KEY);
		if (!storedState) {
			return { ok: false, message: "The draw has not been set up yet. Please contact the organizer." };
		}

		const state = JSON.parse(storedState);
		const participant = Number(participantValue);
		return { ok: true, recipient: state.recipients[participant - 1] };
	} finally {
		lock.releaseLock();
	}
}

function createDerangement_() {
	let recipients;
	do {
		recipients = Array.from({ length: PARTICIPANT_COUNT }, (_, index) => index + 1);
		for (let index = recipients.length - 1; index > 0; index -= 1) {
			const swapIndex = Math.floor(Math.random() * (index + 1));
			[recipients[index], recipients[swapIndex]] = [recipients[swapIndex], recipients[index]];
		}
	} while (recipients.some((recipient, index) => recipient === index + 1));
	return recipients;
}
