<script setup lang="ts">
useSeoMeta({
  title: 'Data automation for BigQuery to Google Drive delivery',
  description: 'Litecard Automation is a Python-based data automation solution that exports BigQuery data, encrypts it, and delivers it to Google Drive on a schedule.'
})
const email = 'rakha.davinalamsyah@gmail.com'
const steps = [
  { t: 'Query', d: 'Runs predefined SQL in Google BigQuery.' },
  { t: 'Export', d: 'Writes the results to CSV files.' },
  { t: 'Encrypt', d: 'Packages files into AES-256 ZIP archives.' },
  { t: 'Deliver', d: 'Uploads the archives to Google Drive and returns the links.' }
]
const features = [
  { t: 'Automated data extraction', d: 'Retrieves analytical data from Google BigQuery with predefined SQL queries and exports results to CSV.' },
  { t: 'Automated file processing', d: 'Processes exported files and packages them into ZIP archives protected with AES-256 encryption.' },
  { t: 'Automated cloud delivery', d: 'Uploads encrypted archives to a designated Google Drive folder and can generate shareable links when configured.' },
  { t: 'Scheduled execution', d: 'Built for recurring daily delivery, so routine runs do not depend on someone starting them by hand.' }
]
const stack = [
  ['Python', 'Main automation language'],
  ['Google BigQuery', 'Analytical data source'],
  ['SQL', 'Data retrieval and transformation'],
  ['Pandas', 'Data processing and CSV export'],
  ['Pyzipper', 'AES-encrypted ZIP generation'],
  ['Google Drive API', 'Automated cloud file delivery'],
  ['Google Cloud', 'Infrastructure and authentication']
]
</script>
<template>
  <section class="hero">
    <div class="wrap">
      <h1>Automating data.<br>Simplifying decisions.</h1>
      <p class="lead">Litecard Automation is a Python-based solution that pulls analytical data from Google BigQuery, encrypts it, and delivers it to Google Drive without manual steps.</p>
      <ol class="pipeline" aria-label="Automation pipeline">
        <li v-for="s in steps" :key="s.t"><strong>{{ s.t }}</strong><span>{{ s.d }}</span></li>
      </ol>
    </div>
  </section>

  <section class="band">
    <div class="wrap narrow">
      <h2>Purpose</h2>
      <p>Routine data delivery is repetitive, easy to miss, and takes time away from analysis. Litecard Automation replaces manual extraction and file preparation with one consistent, scheduled workflow, so deliveries are on time, repeatable, and easier to scale.</p>
      <p>It is an operational tool for authorized users and internal business operations. It is not a public data distribution platform or a publicly available service.</p>
    </div>
  </section>

  <section id="features" class="wrap section">
    <h2>Core features</h2>
    <div class="grid">
      <article v-for="f in features" :key="f.t"><h3>{{ f.t }}</h3><p>{{ f.d }}</p></article>
    </div>
  </section>

  <section class="band">
    <div class="wrap section-tight">
      <h2>Technology stack</h2>
      <dl class="stack">
        <div v-for="s in stack" :key="s[0]"><dt>{{ s[0] }}</dt><dd>{{ s[1] }}</dd></div>
      </dl>
    </div>
  </section>

  <section id="security" class="wrap section">
    <h2>Security overview</h2>
    <ul class="checks">
      <li>Exported ZIP archives are encrypted with AES-256.</li>
      <li>Google Drive access uses OAuth 2.0 and the limited <code>drive.file</code> scope, not access to a whole Drive.</li>
      <li>BigQuery access uses Google Cloud authentication and configured permissions.</li>
      <li>Credentials and private configuration are never published on this website.</li>
    </ul>
    <p class="note">Details on data handling are in the <NuxtLink to="/privacy">Privacy Policy</NuxtLink>.</p>
  </section>

  <section id="contact" class="band">
    <div class="wrap narrow">
      <h2>Contact and support</h2>
      <p>For questions about the application or its privacy practices, email <a :href="`mailto:${email}`">{{ email }}</a>.</p>
    </div>
  </section>
</template>
