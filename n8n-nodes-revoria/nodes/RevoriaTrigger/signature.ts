import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifySignature(
	secret: string,
	header: string | undefined,
	rawBody: string | Buffer | undefined,
	toleranceSec = 300,
	nowSec = Math.floor(Date.now() / 1000),
): boolean {
	if (!secret || !header || rawBody == null) return false;
	const match = /^t=(\d+),\s*v1=([a-fA-F0-9]{64})$/.exec(header);
	if (!match || Math.abs(nowSec - Number(match[1])) > toleranceSec) return false;
	const digest = createHmac('sha256', secret).update(match[1] + '.').update(rawBody).digest();
	return timingSafeEqual(digest, Buffer.from(match[2], 'hex'));
}
