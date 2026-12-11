import { RESEND_API_KEY, CONTACT_TO_EMAIL } from 'astro:env/server';
import { Resend } from 'resend';

export const prerender = false;

export async function POST({ request, redirect }) {
	const formData = await request.formData();

	if (formData.get('website')) {
		return redirect('/thanks', 303);
	}

	const name = (formData.get('name') || '').toString().trim();
	const email = (formData.get('email') || '').toString().trim();
	const message = (formData.get('message') || '').toString().trim();
	const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

	if (!name || !emailLooksValid || !message || name.length > 100 || message.length > 2000) {
		return redirect('/error', 303);
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
		console.error('Missing RESEND_API_KEY or CONTACT_TO_EMAIL');
		return redirect('/error', 303);
	}

	const resend = new Resend(RESEND_API_KEY);

	try {
		const { error } = await resend.emails.send({
			from: 'Portfolio Contact <onboarding@resend.dev>',
			to: CONTACT_TO_EMAIL,
			replyTo: email,
			subject: 'New message from your portfolio',
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
		});

		if (error) {
			console.error(error);
			return redirect('/error', 303);
		}
	} catch (error) {
		console.error('Failed to send contact email:', error);
		return redirect('/error', 303);
	}

	return redirect('/thanks', 303);
}
