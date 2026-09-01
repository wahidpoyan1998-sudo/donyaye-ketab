// WhatsApp webhook skeleton

export default async function handler(req, res){
  // GET for verification (if using verify token)
  if(req.method === 'GET'){
    const mode = req.query['hub.mode']
    const token = req.query['hub.verify_token']
    const challenge = req.query['hub.challenge']
    if(mode && token){
      if(token === process.env.WHATSAPP_VERIFY_TOKEN){
        return res.status(200).send(challenge)
      } else {
        return res.status(403).send('Forbidden')
      }
    }
    return res.status(400).end()
  }

  if(req.method === 'POST'){
    // Save incoming message payload for later processing
    try{
      console.log('Webhook event', req.body)
      // TODO: validate signature if using appsecret_proof

      // Store incoming event (e.g., save to whatsapp_messages table)
      // This is a placeholder: real implementation should use prisma to persist

      return res.status(200).json({received: true})
    }catch(e){
      console.error(e)
      return res.status(500).end()
    }
  }

  res.setHeader('Allow', ['GET','POST'])
  res.status(405).end()
}
