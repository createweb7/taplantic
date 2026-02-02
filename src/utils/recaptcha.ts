/**
 * Verify reCAPTCHA v3 token on the server side
 */
export async function verifyRecaptcha(token: string): Promise<boolean> {
  try {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    
    if (!secretKey) {
      console.error('RECAPTCHA_SECRET_KEY is not set in environment variables');
      return false;
    }

    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `secret=${secretKey}&response=${token}`,
    });

    const data = await response.json();
    
    console.log('reCAPTCHA full response:', JSON.stringify(data, null, 2));
    console.log('reCAPTCHA response:', { success: data.success, score: data.score, action: data.action, errors: data['error-codes'] });
    
    // v3 returns a score between 0 and 1
    // 1.0 is very likely a legitimate interaction, 0.0 is very likely a bot
    // Lower threshold during testing (0.3), adjust to 0.5-0.7 for production
    const isValid = data.success && data.score > 0.3;
    
    if (!isValid) {
      console.error('reCAPTCHA verification failed:', { success: data.success, score: data.score });
    }
    
    return isValid;
  } catch (error) {
    console.error('reCAPTCHA verification error:', error);
    return false;
  }
}
