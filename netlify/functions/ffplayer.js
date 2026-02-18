exports.handler = async function(event) {
  const uid = event.queryStringParameters?.uid;
  if (!uid) {
    return { statusCode: 400, body: JSON.stringify({ error: 'UID requerido' }) };
  }

  const HL_KEY     = 'vP8IuVKXc1pshAC1zQL4cGVeCNxfW3';
  const HL_USERUID = 'gBErKt313IMUEOmHKh7xJN3jE4V2';

  const urls = [
    `https://hlgamingofficial.com/api/ff/player?uid=${uid}&region=BR&apikey=${HL_KEY}&useruid=${HL_USERUID}`,
    `https://hlgamingofficial.com/api/ff/info?uid=${uid}&region=BR&apikey=${HL_KEY}&useruid=${HL_USERUID}`,
  ];

  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const nickname = data?.basicInfo?.nickname
                    || data?.player?.nickname
                    || data?.nickname
                    || data?.name
                    || data?.PlayerInfo?.nickname
                    || null;
      const level = data?.basicInfo?.level
                 || data?.player?.level
                 || data?.level
                 || null;
      if (nickname) {
        return {
          statusCode: 200,
          headers: { 'Access-Control-Allow-Origin': '*' },
          body: JSON.stringify({ nickname, level })
        };
      }
    } catch(e) { continue; }
  }

  return {
    statusCode: 404,
    headers: { 'Access-Control-Allow-Origin': '*' },
    body: JSON.stringify({ error: 'Jugador no encontrado' })
  };
};
