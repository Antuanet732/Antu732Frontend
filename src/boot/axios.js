import { boot } from 'quasar/wrappers'
import axios from 'axios'

// Apuntando al puerto correcto en el que se ejecuta tu backend de Visual Studio
const api = axios.create({ baseURL: 'http://localhost:5088/' })

export default boot(({ app }) => {
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
})

export { api }
