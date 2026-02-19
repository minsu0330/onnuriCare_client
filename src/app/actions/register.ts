'use server';

import { RegisterFormData } from '@/lib/schema';

/**
 * Server Action to handle caregiver registration.
 * Currently just logs the data to the server console as per requirements.
 */
export async function registerCaregiver(data: RegisterFormData) {
    console.log('--- [Server Action: Caregiver Registration] ---');
    console.log('Received Registration Data:', JSON.stringify(data, null, 2));
    console.log('------------------------------------------------');

    // In a real application, you would save this to a database here.

    return {
        success: true,
        message: 'Caregiver registration data received successfully on the server.',
    };
}
