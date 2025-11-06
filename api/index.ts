import 'dotenv/config'
import app from './src/main'
import config from './src/lib/config'

const port = config.port

app.listen(port, () => {
  console.log(`App is running on port: ${port}`)
})

