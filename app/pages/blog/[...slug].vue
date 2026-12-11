<template>
  <template v-if="post">
      <!-- {{  route }} -->
      <ContentRenderer :value="post" />
  </template>
  <template v-else>
    <div class="empty-page">
      <h1>Page Not Found</h1>
      <p>Oops! The content you're looking for doesn't exist.</p>
      <!-- {{  route }} -->
      <!-- {{  post }} -->
      <ULink to="/">Go back home</ULink>
    </div>
  </template>
</template>

<script setup lang="ts">
const route = useRoute()
const { data: post } = await useAsyncData(route.path, () => {
    return queryCollection('posts').path(route.path).first()
})
</script>