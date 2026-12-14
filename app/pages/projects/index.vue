<template>
<UPage>
    <h1>Projects</h1>
    <h2>Some big and small projects I think are particularly fun or interesting.</h2>
    <!-- <ul>
        <li v-for="post in posts" :key="post.path">
            <ULink :to="post.path">{{ post.title }}</ULink>
            <date>{{ post.meta.date }}</date>
        </li>
    </ul> -->
    <!-- {{ posts }} -->
</UPage>
</template>

<script lang="ts" setup>
const route = useRoute()
// const { data: posts } = await useAsyncData(route.path, () => {
//     return queryCollection('posts').all()
// })
</script>