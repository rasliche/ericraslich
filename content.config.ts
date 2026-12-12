import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    posts: defineCollection({
      type: 'page',
      source: 'blog/*.md'
    }),
    // notes: defineCollection({
    //   type: 'data',
    //   source: 'notes/*.md',
    //   schema: {
    //     path: z.string(),
    //     title: z.string(),
    //     body: z.string(),
    //   }
    // }),
  }
})
