import { getPayload } from 'payload'
import config from './src/payload.config'

const run = async () => {
  const payload = await getPayload({ config })

  const result = await payload.update({
    collection: 'users',
    id: 1,
    data: {
      email: 'mangesh@turbosoft.uk',
      password: 'Payload@123',
    },
  })

  console.log('Updated:', result.email)
  process.exit(0)
}

run()
