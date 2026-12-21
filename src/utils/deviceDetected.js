/**
 * Whether anything has reported from a device yet.
 *
 * The API has no flag for it. A device nothing has reported from (made in a
 * portal and not installed yet) comes back with `device_type` "ios", since a
 * portal-made ID is an Apple one whatever the device turns out to be, and a
 * `device_info` made of placeholders, spelled differently by each route:
 * - the device ("ios no_data" since November 2026, " :" before), and
 * - the device lists and search, which build `model + " OS: " + os_version`,
 *   so "ios OS:" or a bare "OS:".
 * Every portal reads it here, so the day the API says it outright there is one
 * place to change.
 */

/** What a `device_info` holds when nothing has reported, once its labels are dropped. */
const PLACEHOLDER_WORDS = ['ios', 'no_data'];

/**
 * @param {{ device_type?: string, deviceType?: string, device_info?: string, deviceInfo?: string } | null | undefined} device
 * @returns {boolean}
 */
export function isDeviceDetected(device) {
	if (!device) return false;
	const type = String(device.device_type ?? device.deviceType ?? '').toLowerCase();
	const words = String(device.device_info ?? device.deviceInfo ?? '')
		.split(/\s+/)
		.filter((word) => word && word !== ':' && word !== 'OS:');
	// Only the Apple placeholder type is ever reported this way
	if (type !== 'ios' && type !== '') return true;
	return !words.every((word) => PLACEHOLDER_WORDS.includes(word));
}
