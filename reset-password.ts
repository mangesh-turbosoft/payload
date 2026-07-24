import 'dotenv/config'
import { getPayload } from 'payload'
import config from './src/payload.config'

const run = async () => {
  const payload = await getPayload({ config })

  const result = await payload.update({
    collection: 'users',
    where: {
      email: {
        equals: 'mangeshcreative7@gmail.com',
      },
    },
    data: {
      password: 'Payload@123',
    },
  })

  console.log('Updated:', result)
  process.exit(0)
}

run()
