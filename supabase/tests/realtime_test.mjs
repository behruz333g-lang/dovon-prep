// Real WebSocket joins against the local Supabase Realtime authorization service.
import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'
const f = JSON.parse(readFileSync(process.argv[2], 'utf8'))
let count = 0
async function join(actor, topic, allowed) {
  const client = createClient(f.url, f.anon, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
  await client.realtime.setAuth(f.users[actor].token)
  const channel = client.channel(topic, { config: { private: true } })
  let timer
  try {
    const state = await new Promise((resolve, reject) => {
      timer = setTimeout(() => reject(new Error(`Timed out joining ${topic} as ${actor}`)), 12000)
      channel.subscribe((state) => {
        if (['SUBSCRIBED', 'CHANNEL_ERROR', 'TIMED_OUT'].includes(state)) resolve(state)
      })
    })
    if ((state === 'SUBSCRIBED') !== allowed) throw new Error(`${actor} ${topic}: expected allowed=${allowed}, got ${state}`)
    console.log(`ok realtime ${++count} - ${actor}: ${allowed ? 'can' : 'cannot'} join ${topic}`)
  } finally {
    clearTimeout(timer)
    await client.removeAllChannels()
    client.realtime.disconnect()
  }
}
await Promise.all([
  join(f.winner, `class:${f.class}`, true),
  join('teacher', `class:${f.class}`, true),
  join('teacher2', `class:${f.class}`, false),
  join('student3', `class:${f.class}`, false),
  join(f.winner, `class:${f.class}:dm:${f.users.teacher.id}:${f.users[f.winner].id}`, true),
  join(f.loser, `class:${f.class}:dm:${f.users.teacher.id}:${f.users[f.winner].id}`, false),
  join('teacher2', `live-battle:${f.pin}`, false),
  join(f.winner, `live-battle:${f.pin}`, true),
])
console.log(`PASS: ${count} private Realtime channel checks`)
