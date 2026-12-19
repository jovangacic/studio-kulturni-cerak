import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'ojle1xrr',
    dataset: 'production'
  },
  deployment: {
    appId: 'j51n58rglkjdo14ylmc8i5ay',
    autoUpdates: true,
  }
})
