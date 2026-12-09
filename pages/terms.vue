<script setup lang="ts">
useSeoMeta({ title: 'Terms of Service', description: 'Terms for using Litecard Automation.' })
const email = 'rakha.davinalamsyah@gmail.com'
</script>
<template>
  <article class="wrap narrow doc">
    <h1>Terms of Service</h1>
    <p class="meta">Last updated: December 9, 2026</p>

    <h2>About the application</h2>
    <p>Litecard Automation is a data automation application that exports data from Google BigQuery, encrypts it, and delivers it to Google Drive. It is not a publicly available SaaS product or a public data distribution platform.</p>

    <h2>Authorized use</h2>
    <p>The application is for authorized users and internal business operations. You may use it only with data and Google accounts you are permitted to access, and you must follow Google's terms and any applicable organizational policies.</p>

    <h2>Your responsibilities</h2>
    <p>You are responsible for the queries you configure, the Drive locations you deliver to, who receives shareable links, and keeping encryption passwords and credentials private.</p>

    <h2>Availability and changes</h2>
    <p>The application is provided as is, without warranties, and may change or stop at any time. These terms may be updated, and the date above shows the latest revision.</p>

    <h2>Privacy</h2>
    <p>See the <NuxtLink to="/privacy">Privacy Policy</NuxtLink> for how data is handled.</p>

    <h2>Contact</h2>
    <p><a :href="`mailto:${email}`">{{ email }}</a></p>
  </article>
</template>
