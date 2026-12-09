<script setup lang="ts">
const email = 'rakha.davinalamsyah@gmail.com'
</script>
<template>
  <div>
    <header class="site-header">
      <div class="wrap bar">
        <NuxtLink to="/" class="brand">Litecard Automation</NuxtLink>
        <nav aria-label="Main">
          <NuxtLink to="/#features">Features</NuxtLink>
          <NuxtLink to="/#security">Security</NuxtLink>
          <NuxtLink to="/privacy">Privacy</NuxtLink>
          <NuxtLink to="/terms">Terms</NuxtLink>
        </nav>
      </div>
    </header>
    <main><NuxtPage /></main>
    <footer class="site-footer">
      <div class="wrap bar">
        <span>Litecard Automation. Automating Data. Simplifying Decisions.</span>
        <span>
          <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
          <NuxtLink to="/terms">Terms of Service</NuxtLink>
          <a :href="`mailto:${email}`">{{ email }}</a>
        </span>
      </div>
    </footer>
  </div>
</template>
