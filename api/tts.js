// This function runs on Vercel's servers, never in the browser.
// It keeps your ElevenLabs API key hidden from anyone visiting the site.

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).send('Method not allowed');
    return;
  }

  const text = req.body && typeof req.body.text === 'string' ? req.body.text.slice(0, 1000) : '';
  if (!text) {
    res.status(400).send('Missing "text" field');
    return;
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM'; // default voice: "Rachel"

  if (!apiKey) {
    res.status(500).send('ElevenLabs API key not configured on the server');
    return;
  }

  try {
    const elevenRes = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + voiceId, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg'
      },
      body: JSON.stringify({
        text: text,
        model_id: 'eleven_turbo_v2_5',
        voice_settings: { stability: 0.5, similarity_boost: 0.75 }
      })
    });

    if (!elevenRes.ok) {
      const errText = await elevenRes.text();
      res.status(502).send('ElevenLabs error (' + elevenRes.status + '): ' + errText);
      return;
    }

    const arrayBuffer = await elevenRes.arrayBuffer();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.status(200).send(Buffer.from(arrayBuffer));
  } catch (err) {
    res.status(500).send('Server error: ' + err.message);
  }
};
