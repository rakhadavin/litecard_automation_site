<script setup lang="ts">
useSeoMeta({ title: 'Privacy Policy', description: 'How Litecard Automation accesses, processes, and protects data.' })
const email = 'rakha.davinalamsyah@gmail.com'
</script>
<template>
  <article class="wrap narrow doc">
    <h1>Privacy Policy</h1>
    <p class="meta">Last updated: December 9, 2026</p>

    <p>Litecard Automation is a data automation application for authorized users. This policy explains what it accesses and how that data is handled.</p>

    <h2>Information the application accesses</h2>
    <ul>
      <li><strong>Google BigQuery data:</strong> results of predefined SQL queries, accessed using Google Cloud authentication and configured permissions.</li>
      <li><strong>Google Drive:</strong> files the application creates and uploads, and files or folders a user explicitly selects, through the <code>drive.file</code> scope. The application does not request access to a user's entire Drive.</li>
      <li><strong>Authorization data:</strong> OAuth 2.0 tokens issued by Google to authorize Drive uploads.</li>
    </ul>

    <h2>How the data is used</h2>
    <p>The application runs predefined queries in BigQuery, exports the results to CSV files, packages them into AES-256 encrypted ZIP archives, and uploads the archives to a designated Google Drive folder. It can return shareable file links when configured. Data is used only for this delivery workflow.</p>

    <h2>Authentication and authorization</h2>
    <p>Drive access uses OAuth 2.0 with the <code>drive.file</code> scope. BigQuery access uses Google Cloud authentication limited to authorized resources. Credentials are not published on this website. <span class="todo">Confirm before publishing: where OAuth tokens are stored and whether they are kept between runs.</span></p>

    <h2>Storage, sharing, and transfer</h2>
    <ul>
      <li>Exported CSV files and encrypted ZIP archives are currently kept in a local results directory on the machine that runs the application after processing.</li>
      <li>Archives are uploaded to Google Drive, which is subject to Google's own terms and policies.</li>
      <li>The application does not sell exported data or send it to advertisers. Besides the Google services described above, it does not send exported data to other third parties.</li>
      <li><span class="todo">Confirm before publishing: who can open the Drive folder and shareable links.</span></li>
    </ul>

    <h2>Retention and deletion</h2>
    <p>Automatic deletion of local files has not been implemented. Local files stay until the operator removes them. <span class="todo">Confirm before publishing: how long files are kept in Google Drive and how they are deleted.</span> To ask about deletion of data, contact us at the address below.</p>

    <h2>Google API Services User Data Policy</h2>
    <p>Litecard Automation's use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>

    <h2>Contact</h2>
    <p>Privacy questions: <a :href="`mailto:${email}`">{{ email }}</a></p>
  </article>
</template>
