// Calls Google's Gemini API (the key stays on the server)
const generate = async (body) => {
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(20000) // do not wait forever
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        const err = new Error(data.error?.message || 'Gemini API error');
        err.status = res.status;
        throw err;
    }
    return data;
};

module.exports = { generate, enabled: () => Boolean(process.env.GEMINI_API_KEY) };