import fastify from "fastify"

const servidor = fastify()

import 'dotenv/config'

servidor.post('/piada', async (request, reply) => {

    const promot = request.body.prompt

    if(!promot) {
        return reply.status(400).send({error: 'faltou o prompt'})
    }

    const apikey = process.env.groq_key
    console.log(apikey);
    
    const url = 'https://api.groq.com/openai/v1/chat/completions'
    const options = { 
        method: "POST",
        headers: {
            'Content-type': 'application/',
            'Authorization': 'Bearer ' + apikey
        }, 
        body: JSON.stringify(
{
  "model": "llama-3.3-70b-versatile",
  "messages": [{
      "role": "user",
      "content": 'faça uma piada sobre: ' + prompt
  }]
}
        )
    }

    const resposta = await fetch(url, options)
    const data = await resposta.json()


    reply.status(200).send({
        mensagem: 'data.choices[0].message.content'
    })
})

servidor.listen({
port: 3000
})