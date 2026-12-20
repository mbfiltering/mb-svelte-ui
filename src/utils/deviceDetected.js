/**
 * Whether anything has reported from a device yet.
 *
 * The API has no flag for it. A device nothing has reported from (made in a
 * portal and not installed yet) comes back with `device_type` "ios", since a
 * portal-made ID is an Apple one whatever the device turns out to be, and a
 * placeholder `device_info`: "ios no_data" from core since November 2026, " :"
 * before that. Every portal reads it here, so the day the API says it outright
 * there is one place to change.
 */

/** `device_info` values that mean nothing has reported. */
export const UNDETECTED_DEVICE_INFO = [':', 'ios no_data'];

/**
 * @param {{ device_type?: string, deviceType?: string, device_info?: string, deviceInfo?: string } | null | undefined} device
 * @returns {boolean}
 */
export function isDeviceDetected(device) {
	if (!device) return false;
	const info = String(device.device_info ?? device.deviceInfo ?? '').trim();
	const type = String(device.device_type ?? device.deviceType ?? '').toLowerCase();
	if (UNDETECTED_DEVICE_INFO.includes(info)) return false;
	// No info at all only means "not yet" on the Apple placeholder type
	return info !== '' || (type !== 'ios' && type !== '');
}
