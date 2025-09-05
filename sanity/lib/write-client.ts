import "server-only";


import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId, token } from '../env'

export const WrightClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Set to false if statically generating pages, using ISR or tag-based revalidation
  token,
})


if(!WrightClient.config().token){
    throw new Error('Missing write token for Sanity client. Please set the SANITY_WRITE_TOKEN environment variable.')
}



