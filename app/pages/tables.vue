<template>
  <div class="font-grotesk text-[#e8f1f4] antialiased">
    <UiPageBackground />

    <div class="mx-auto max-w-[1280px] px-8">
      <UiPageHero
        eyebrow="Décompression"
        title="Tables MN90 & FFESSM"
        subtitle="Calcul interactif des paliers de décompression"
        size="md"
      />

      <div
        class="flex items-start gap-3 rounded-[14px] border border-[rgba(245,213,71,0.25)] bg-[rgba(245,213,71,0.05)] px-5 py-4"
        role="note"
      >
        <span
          class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#f5d547] text-sm font-bold text-[#05111a]"
          aria-hidden="true"
        >
          !
        </span>
        <p class="m-0 text-sm leading-relaxed text-[#d4e2e7]">
          <strong class="font-semibold text-[#f5d547]">
            Usage éducatif uniquement.
          </strong>
          Vérifiez toujours vos plongées avec les tables officielles MN90/FFESSM
          et un ordinateur de plongée certifié. Cet outil ne remplace pas une
          formation FFESSM.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-[1280px] px-8 pb-24">
      <div class="my-8 flex border-b border-[rgba(232,241,244,0.1)] pb-6">
        <div
          class="inline-flex flex-wrap gap-0.5 rounded-[10px] border border-white/[0.08] bg-white/5 p-[3px]"
          role="tablist"
        >
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab.id"
            @click="activeTab = tab.id"
            :class="[
              'rounded-[7px] px-4 py-2 text-[15px] transition-colors',
              activeTab === tab.id
                ? 'bg-[#7fe3d6] font-semibold text-[#05111a]'
                : 'font-medium text-[#b7c9d1] hover:bg-white/[0.06] hover:text-white',
            ]"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <!-- ===== CALCULATEUR ===== -->
      <div v-if="activeTab === 'calculator'" class="space-y-6">
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div
            class="rounded-[14px] border border-[rgba(232,241,244,0.09)] bg-white/[0.035] p-6"
          >
            <h2
              class="mb-6 text-xl font-semibold tracking-[-0.01em] text-white"
            >
              Paramètres
            </h2>

            <div class="mb-6">
              <label class="mb-2 block text-sm font-medium text-[#d4e2e7]">
                Profondeur maximale
              </label>
              <div class="flex items-center gap-4">
                <input
                  v-model.number="inputDepth"
                  type="range"
                  min="6"
                  max="65"
                  step="1"
                  class="flex-1 accent-[#7fe3d6]"
                />
                <div class="flex items-center gap-2">
                  <input
                    v-model.number="inputDepth"
                    type="number"
                    min="6"
                    max="65"
                    class="w-20 rounded-lg border border-[rgba(232,241,244,0.12)] bg-[#05111a]/40 px-3 py-2 text-center text-white outline-none transition-colors focus:border-[rgba(127,227,214,0.6)]"
                  />
                  <span class="text-[#9fb4bd]">m</span>
                </div>
              </div>
              <div class="mt-1 text-xs text-[#7f97a2]">
                Table utilisée :
                <span class="text-[#7fe3d6]">{{ effectiveDepth }}m</span>
                <span
                  v-if="effectiveDepth !== inputDepth"
                  class="ml-1 text-[#f5d547]"
                >
                  (profondeur immédiatement supérieure)
                </span>
              </div>
              <div
                v-if="emergencyDepth"
                class="mt-2 rounded-lg bg-[rgba(255,143,128,0.08)] px-3 py-2 text-xs text-[#ff8f80] ring-1 ring-[rgba(255,143,128,0.35)]"
              >
                ⚠ Plongée au-delà de 60 m interdite : table de secours
                (dépassement accidentel). Aucune nouvelle plongée pendant 12 h.
              </div>
            </div>

            <div class="mb-6">
              <label class="mb-2 block text-sm font-medium text-[#d4e2e7]">
                Durée de plongée (fond)
              </label>
              <div class="flex items-center gap-4">
                <input
                  v-model.number="inputTime"
                  type="range"
                  min="1"
                  :max="maxTimeForDepth"
                  step="1"
                  class="flex-1 accent-[#7fe3d6]"
                />
                <div class="flex items-center gap-2">
                  <input
                    v-model.number="inputTime"
                    type="number"
                    min="1"
                    :max="maxTimeForDepth"
                    class="w-20 rounded-lg border border-[rgba(232,241,244,0.12)] bg-[#05111a]/40 px-3 py-2 text-center text-white outline-none transition-colors focus:border-[rgba(127,227,214,0.6)]"
                  />
                  <span class="text-[#9fb4bd]">min</span>
                </div>
              </div>
              <div class="mt-1 flex items-center gap-2 text-xs">
                <span class="text-[#7f97a2]">LSP :</span>
                <span
                  :class="
                    inputTime > noStopLimit
                      ? 'font-semibold text-[#ff8f80]'
                      : 'text-[#7fe3d6]'
                  "
                >
                  {{ noStopLimit === Infinity ? '∞' : noStopLimit + ' min' }}
                </span>
                <span v-if="inputTime > noStopLimit" class="text-[#ff8f80]">
                  ⚠ Paliers obligatoires
                </span>
              </div>
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium text-[#d4e2e7]">
                Profondeurs rapides
              </label>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="d in quickDepths"
                  :key="d"
                  type="button"
                  @click="inputDepth = d"
                  :class="[
                    'rounded-full border px-3 py-1.5 font-mono text-xs transition-colors',
                    effectiveDepth === d
                      ? 'border-[#7fe3d6] bg-[#7fe3d6] font-medium text-[#05111a]'
                      : 'border-[rgba(232,241,244,0.12)] bg-white/[0.04] text-[#d4e2e7] hover:border-[rgba(127,227,214,0.45)]',
                  ]"
                >
                  {{ d }}m
                </button>
              </div>
            </div>
          </div>

          <div
            class="rounded-[14px] border border-[rgba(232,241,244,0.09)] bg-white/[0.035] p-6"
          >
            <h2
              class="mb-6 text-xl font-semibold tracking-[-0.01em] text-white"
            >
              Résultats
            </h2>

            <div
              v-if="outOfTable"
              class="rounded-xl bg-[rgba(255,143,128,0.08)] p-5 ring-1 ring-[rgba(255,143,128,0.35)]"
            >
              <div class="flex items-center gap-3">
                <Icon
                  name="mdi:alert-octagon"
                  class="shrink-0 text-[#ff8f80]"
                  size="2rem"
                />
                <div>
                  <div class="font-semibold text-[#ff8f80]">
                    Hors limites table MN90
                  </div>
                  <div class="mt-1 text-sm text-[#9fb4bd]">
                    Ce profil dépasse les valeurs tabulées. Consultez les tables
                    officielles ou planifiez une plongée plus courte.
                  </div>
                </div>
              </div>
            </div>

            <div
              v-else-if="result && result.stops.length === 0"
              class="space-y-4"
            >
              <div
                class="flex items-center gap-3 rounded-xl bg-[rgba(127,227,214,0.07)] p-4 ring-1 ring-[rgba(127,227,214,0.35)]"
              >
                <Icon
                  name="mdi:check-circle"
                  class="shrink-0 text-[#7fe3d6]"
                  size="2rem"
                />
                <div>
                  <div class="font-semibold text-[#7fe3d6]">
                    Plongée sans palier obligatoire
                  </div>
                  <div class="text-sm text-[#9fb4bd]">
                    Palier de sécurité recommandé : 3 min à 3 m
                  </div>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div class="rounded-xl bg-[#0b2130] p-4 text-center">
                  <div class="text-3xl font-bold text-[#7fe3d6]">
                    {{ result.group }}
                  </div>
                  <div class="mt-1 text-xs text-[#9fb4bd]">
                    {{ result.group === '*' ? 'Successive interdite' : 'GPS' }}
                  </div>
                </div>
                <div class="rounded-xl bg-[#0b2130] p-4 text-center">
                  <div class="text-3xl font-bold text-white">
                    {{ ascentTimeNoStop }} min
                  </div>
                  <div class="mt-1 text-xs text-[#9fb4bd]">
                    DTR (durée totale de remontée)
                  </div>
                </div>
              </div>
            </div>

            <div
              v-else-if="result && result.stops.length > 0"
              class="space-y-4"
            >
              <div
                class="flex items-center gap-3 rounded-xl bg-[rgba(255,143,128,0.08)] p-4 ring-1 ring-[rgba(255,143,128,0.35)]"
              >
                <Icon
                  name="mdi:timer-alert"
                  class="shrink-0 text-[#ff8f80]"
                  size="2rem"
                />
                <div>
                  <div class="font-semibold text-[#ff8f80]">
                    Paliers obligatoires requis
                  </div>
                  <div class="text-sm text-[#9fb4bd]">
                    Effectuez les paliers dans l'ordre, du plus profond au plus
                    superficiel
                  </div>
                </div>
              </div>

              <div class="space-y-2">
                <div
                  v-for="stop in result.stops"
                  :key="stop.depth"
                  class="flex items-center justify-between rounded-xl bg-[#0b2130] px-4 py-3"
                >
                  <div class="flex items-center gap-3">
                    <div
                      class="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(255,143,128,0.15)] text-sm font-bold text-[#ff8f80]"
                    >
                      {{ stop.depth }}m
                    </div>
                    <span class="text-[#d4e2e7]">Palier obligatoire</span>
                  </div>
                  <span class="text-xl font-bold text-white">
                    {{ stop.time }}&thinsp;min
                  </span>
                </div>

                <div
                  class="flex items-center justify-between rounded-xl bg-[rgba(127,227,214,0.07)] px-4 py-3"
                >
                  <div class="flex items-center gap-3">
                    <div
                      class="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(127,227,214,0.15)] text-sm font-bold text-[#7fe3d6]"
                    >
                      3m
                    </div>
                    <span class="text-[#9fb4bd]">
                      Palier de sécurité (recommandé)
                    </span>
                  </div>
                  <span class="text-xl font-bold text-[#7fe3d6]">
                    3&thinsp;min
                  </span>
                </div>
              </div>

              <div class="grid grid-cols-3 gap-3">
                <div class="rounded-xl bg-[#0b2130] p-3 text-center">
                  <div class="text-2xl font-bold text-[#7fe3d6]">
                    {{ result.group }}
                  </div>
                  <div class="mt-1 text-xs text-[#9fb4bd]">
                    {{ result.group === '*' ? 'Successive interdite' : 'GPS' }}
                  </div>
                </div>
                <div class="rounded-xl bg-[#0b2130] p-3 text-center">
                  <div class="text-2xl font-bold text-white">
                    {{ totalDecoTime }}&thinsp;min
                  </div>
                  <div class="mt-1 text-xs text-[#9fb4bd]">Temps déco</div>
                </div>
                <div class="rounded-xl bg-[#0b2130] p-3 text-center">
                  <div class="text-2xl font-bold text-white">
                    {{ totalAscentTime }}&thinsp;min
                  </div>
                  <div class="mt-1 text-xs text-[#9fb4bd]">DTR</div>
                </div>
              </div>
            </div>

            <div
              v-else
              class="flex h-40 items-center justify-center text-[#7f97a2]"
            >
              Ajustez les paramètres pour calculer
            </div>
          </div>
        </div>

        <div
          v-if="result && !outOfTable"
          class="rounded-[14px] border border-[rgba(232,241,244,0.09)] bg-white/[0.035] p-6"
        >
          <h2 class="mb-4 text-xl font-semibold tracking-[-0.01em] text-white">
            Profil de plongée
          </h2>
          <div class="overflow-x-auto">
            <svg
              viewBox="0 0 520 230"
              class="w-full max-w-2xl"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="profileGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#7fe3d6" stop-opacity="0.3" />
                  <stop
                    offset="100%"
                    stop-color="#7fe3d6"
                    stop-opacity="0.05"
                  />
                </linearGradient>
              </defs>
              <line
                x1="45"
                y1="15"
                x2="45"
                y2="195"
                stroke="rgba(232,241,244,0.2)"
                stroke-width="1"
              />
              <line
                x1="45"
                y1="195"
                x2="505"
                y2="195"
                stroke="rgba(232,241,244,0.2)"
                stroke-width="1"
              />
              <text
                x="38"
                y="19"
                fill="#7f97a2"
                font-size="10"
                text-anchor="end"
              >
                0 m
              </text>
              <text
                x="38"
                y="107"
                fill="#7f97a2"
                font-size="10"
                text-anchor="end"
              >
                {{ Math.round(effectiveDepth / 2) }} m
              </text>
              <text
                x="38"
                y="196"
                fill="#7f97a2"
                font-size="10"
                text-anchor="end"
              >
                {{ effectiveDepth }} m
              </text>
              <text x="45" y="215" fill="#7f97a2" font-size="10">0</text>
              <text
                x="505"
                y="215"
                fill="#7f97a2"
                font-size="10"
                text-anchor="end"
              >
                {{ svgTotalTime }} min
              </text>

              <polygon
                v-if="profilePoints.length > 1"
                :points="
                  profilePoints.map((p) => `${p[0]},${p[1]}`).join(' ') +
                  ` 505,195 45,195`
                "
                fill="url(#profileGrad)"
              />
              <polyline
                v-if="profilePoints.length > 1"
                :points="profilePoints.map((p) => `${p[0]},${p[1]}`).join(' ')"
                fill="none"
                stroke="#7fe3d6"
                stroke-width="2.5"
                stroke-linejoin="round"
              />

              <g v-for="(stop, i) in result.stops" :key="i">
                <circle
                  :cx="stopSvgPositions[i]?.cx ?? 0"
                  :cy="stopSvgPositions[i]?.cy ?? 0"
                  r="4"
                  fill="#ff8f80"
                />
                <text
                  :x="(stopSvgPositions[i]?.cx ?? 0) + 6"
                  :y="(stopSvgPositions[i]?.cy ?? 0) - 4"
                  fill="#ff8f80"
                  font-size="9"
                >
                  {{ stop.depth }}m / {{ stop.time }}'
                </text>
              </g>

              <line
                x1="45"
                y1="195"
                x2="505"
                y2="195"
                stroke="#7fe3d6"
                stroke-width="1"
                stroke-dasharray="4,4"
                opacity="0.5"
              />
              <text
                x="275"
                y="225"
                fill="#7f97a2"
                font-size="9"
                text-anchor="middle"
              >
                Temps (min)
              </text>
              <text
                x="12"
                y="107"
                fill="#7f97a2"
                font-size="9"
                text-anchor="middle"
                transform="rotate(-90 12 107)"
              >
                Profondeur (m)
              </text>
            </svg>
          </div>
          <div class="mt-3 flex flex-wrap gap-4 text-xs text-[#9fb4bd]">
            <div class="flex items-center gap-1.5">
              <span class="inline-block h-0.5 w-6 bg-[#7fe3d6]"></span>
              Profil de plongée
            </div>
            <div class="flex items-center gap-1.5">
              <span
                class="inline-block h-2.5 w-2.5 rounded-full bg-[#ff8f80]"
              ></span>
              Palier de décompression
            </div>
          </div>
        </div>

        <div
          class="rounded-[14px] border border-[rgba(232,241,244,0.09)] bg-white/[0.035] p-4"
        >
          <h3
            class="mb-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#7fe3d6]"
          >
            Rappels sécurité
          </h3>
          <ul
            class="grid grid-cols-1 gap-1.5 text-xs text-[#9fb4bd] sm:grid-cols-2"
          >
            <li class="flex items-center gap-2">
              <Icon
                name="mdi:arrow-up-circle"
                class="shrink-0 text-[#7fe3d6]"
              />
              Remontée : 15 à 17 m/min, 6 m/min entre paliers
            </li>
            <li class="flex items-center gap-2">
              <Icon name="mdi:clock-outline" class="shrink-0 text-[#7fe3d6]" />
              Palier de sécurité : 3 min à 3 m systématique
            </li>
            <li class="flex items-center gap-2">
              <Icon name="mdi:thermometer" class="shrink-0 text-[#7fe3d6]" />
              Froid, effort → majorez les paliers
            </li>
            <li class="flex items-center gap-2">
              <Icon name="mdi:repeat-variant" class="shrink-0 text-[#7fe3d6]" />
              Plongées successives → consultez l'onglet dédié
            </li>
          </ul>
        </div>
      </div>

      <!-- ===== TABLE MN90 ===== -->
      <div v-if="activeTab === 'table'" class="space-y-4">
        <div
          class="flex flex-wrap items-center gap-4 rounded-[14px] border border-[rgba(232,241,244,0.09)] bg-white/[0.035] p-3 text-xs text-[#9fb4bd]"
        >
          <div class="flex items-center gap-2">
            <span
              class="h-3 w-3 rounded bg-[rgba(127,227,214,0.4)] ring-1 ring-[rgba(127,227,214,0.35)]"
            ></span>
            Sans palier (dans la LSP)
          </div>
          <div class="flex items-center gap-2">
            <span
              class="h-3 w-3 rounded bg-[rgba(245,213,71,0.3)] ring-1 ring-[rgba(245,213,71,0.3)]"
            ></span>
            Palier(s) requis
          </div>
          <div class="flex items-center gap-2">
            <span
              class="h-3 w-6 rounded border-t-2 border-[#7fe3d6]/60 bg-[rgba(127,227,214,0.07)]"
            ></span>
            Limite N1 (20 m max)
          </div>
          <div class="flex items-center gap-2">
            <span
              class="h-3 w-3 rounded bg-[rgba(127,227,214,0.15)] ring-2 ring-[#7fe3d6]/60"
            ></span>
            Valeur sélectionnée
          </div>
        </div>

        <div
          class="overflow-x-auto rounded-[14px] border border-[rgba(232,241,244,0.09)] bg-white/[0.035]"
        >
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-[rgba(232,241,244,0.1)] bg-[#0b2130]">
                <th
                  class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#7fe3d6]"
                >
                  Prof.
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#7fe3d6]"
                >
                  Durée fond
                </th>
                <th
                  v-for="d in [15, 12, 9]"
                  :key="d"
                  class="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-[#ff8f80]"
                >
                  {{ d }} m
                </th>
                <th
                  class="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-[#ff8f80]"
                >
                  6 m
                </th>
                <th
                  class="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-[#f5d547]"
                >
                  3 m
                </th>
                <th
                  class="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-[#7fe3d6]"
                >
                  DTR
                </th>
                <th
                  class="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-[#7fe3d6]"
                >
                  GPS
                </th>
              </tr>
            </thead>
            <tbody>
              <template v-for="depthData in mn90Table" :key="depthData.depth">
                <tr
                  v-for="(entry, idx) in depthData.entries"
                  :key="entry.time"
                  :class="[
                    'border-b border-[rgba(232,241,244,0.06)] transition-colors hover:bg-white/[0.04]',
                    idx === 0 && depthData.depth === 20
                      ? 'border-t-2 border-t-[#7fe3d6]/50'
                      : idx === 0
                        ? 'border-t border-t-[rgba(232,241,244,0.12)]'
                        : '',
                    entry.stops.length === 0
                      ? 'bg-[rgba(127,227,214,0.07)]'
                      : 'bg-[rgba(245,213,71,0.06)]',
                    isHighlighted(depthData.depth, entry.time)
                      ? '!bg-[rgba(127,227,214,0.15)] ring-1 ring-inset ring-[#7fe3d6]/60'
                      : '',
                  ]"
                >
                  <td
                    v-if="idx === 0"
                    :rowspan="depthData.entries.length"
                    class="border-r border-[rgba(232,241,244,0.06)] px-4 py-2.5 text-center font-bold"
                    :class="
                      depthData.depth <= 20
                        ? 'text-[#7fe3d6]'
                        : 'text-[#7fe3d6]/70'
                    "
                  >
                    {{ depthData.depth }} m
                    <div
                      v-if="depthData.depth > 60"
                      class="text-[10px] font-normal text-[#ff8f80]"
                    >
                      secours
                    </div>
                  </td>
                  <td class="px-4 py-2.5 text-[#d4e2e7]">
                    {{ formatDuration(entry.time) }}
                    <span
                      v-if="entry.time === depthData.noStopLimit"
                      class="ml-1 text-xs text-[#7fe3d6]"
                    >
                      (LSP)
                    </span>
                  </td>
                  <td
                    v-for="d in [15, 12, 9]"
                    :key="d"
                    class="px-4 py-2.5 text-center"
                  >
                    <span
                      v-if="getStop(entry, d) !== null"
                      class="font-medium text-[#ff8f80]"
                    >
                      {{ getStop(entry, d) }}'
                    </span>
                    <span v-else class="text-[#4b6470]">—</span>
                  </td>
                  <td class="px-4 py-2.5 text-center">
                    <span
                      v-if="getStop(entry, 6) !== null"
                      class="font-medium text-[#ff8f80]"
                    >
                      {{ getStop(entry, 6) }}'
                    </span>
                    <span v-else class="text-[#4b6470]">—</span>
                  </td>
                  <td class="px-4 py-2.5 text-center">
                    <span
                      v-if="getStop(entry, 3) !== null"
                      class="font-medium text-[#f5d547]"
                    >
                      {{ getStop(entry, 3) }}'
                    </span>
                    <span v-else class="text-xs font-medium text-[#7fe3d6]">
                      ✓
                    </span>
                  </td>
                  <td class="px-4 py-2.5 text-center text-[#d4e2e7]">
                    {{ entry.dtr }}'
                  </td>
                  <td class="px-4 py-2.5 text-center">
                    <span
                      class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(127,227,214,0.15)] text-xs font-bold text-[#7fe3d6]"
                    >
                      {{ entry.group }}
                    </span>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>

        <p class="text-center text-xs text-[#7f97a2]">
          Tables FFESSM établies à partir des tables MN90 (Editions GAP, 2005).
          Remontée 15 à 17 m/min jusqu'au 1er palier, 6 m/min ensuite. DTR =
          durée totale de remontée. GPS = groupe de plongée successive (* =
          successive interdite). 62 et 65 m : tables de secours uniquement.
        </p>
      </div>

      <!-- ===== PLONGÉES SUCCESSIVES ===== -->
      <div v-if="activeTab === 'successive'" class="space-y-6">
        <div
          class="rounded-[14px] border border-[rgba(127,227,214,0.3)] bg-[rgba(127,227,214,0.06)] p-5"
        >
          <div class="flex items-start gap-3">
            <Icon
              name="mdi:information"
              class="mt-0.5 shrink-0 text-[#7fe3d6]"
              size="1.3rem"
            />
            <div class="text-sm">
              <p class="mb-1 font-semibold text-[#7fe3d6]">
                Plongée successive FFESSM/MN90
              </p>
              <p class="text-[#d4e2e7]">
                Deux plongées séparées par un intervalle de surface compris
                entre
                <strong class="text-white">15 min et 12 heures</strong>
                . Une majoration est ajoutée à la durée de fond de la 2ème
                plongée selon l'azote résiduel, calculé à partir du GPS de la 1ère plongée et de l'intervalle de surface. Le GPS, lui, ne change pas pendant l'intervalle.
              </p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div
            class="rounded-[14px] border border-[rgba(232,241,244,0.09)] bg-white/[0.035] p-6"
          >
            <h3
              class="mb-5 flex items-center gap-2 text-lg font-semibold text-white"
            >
              <span
                class="flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(127,227,214,0.15)] text-sm font-bold"
              >
                1
              </span>
              1ère plongée
            </h3>
            <div class="space-y-4">
              <div>
                <label class="mb-1 block text-xs text-[#9fb4bd]">
                  Profondeur
                </label>
                <div class="flex items-center gap-2">
                  <input
                    v-model.number="succDive1Depth"
                    type="number"
                    min="6"
                    max="60"
                    class="w-full rounded-lg border border-[rgba(232,241,244,0.12)] bg-[#05111a]/40 px-3 py-2 text-white outline-none transition-colors focus:border-[rgba(127,227,214,0.6)]"
                  />
                  <span class="shrink-0 text-[#9fb4bd]">m</span>
                </div>
              </div>
              <div>
                <label class="mb-1 block text-xs text-[#9fb4bd]">
                  Durée fond
                </label>
                <div class="flex items-center gap-2">
                  <input
                    v-model.number="succDive1Time"
                    type="number"
                    min="1"
                    max="360"
                    class="w-full rounded-lg border border-[rgba(232,241,244,0.12)] bg-[#05111a]/40 px-3 py-2 text-white outline-none transition-colors focus:border-[rgba(127,227,214,0.6)]"
                  />
                  <span class="shrink-0 text-[#9fb4bd]">min</span>
                </div>
              </div>
              <div v-if="succDive1Result" class="rounded-xl bg-[#0b2130] p-3">
                <div class="mb-2 text-xs text-[#9fb4bd]">Résultat :</div>
                <div class="mb-1 flex items-center justify-between">
                  <span class="text-sm text-[#d4e2e7]">GPS</span>
                  <span class="text-2xl font-bold text-[#7fe3d6]">
                    {{ succDive1Result.group }}
                  </span>
                </div>
                <div
                  v-if="succDive1Result.stops.length > 0"
                  class="mt-2 space-y-1"
                >
                  <div
                    v-for="stop in succDive1Result.stops"
                    :key="stop.depth"
                    class="flex justify-between text-xs"
                  >
                    <span class="text-[#9fb4bd]">
                      Palier {{ stop.depth }} m
                    </span>
                    <span class="text-[#f5d547]">{{ stop.time }} min</span>
                  </div>
                </div>
                <div v-else class="mt-1 text-xs text-[#7fe3d6]">
                  Sans palier obligatoire
                </div>
              </div>
              <div
                v-else
                class="rounded-xl bg-[rgba(255,143,128,0.08)] p-3 text-xs text-[#ff8f80]"
              >
                Hors table — réduire la durée
              </div>
            </div>
          </div>

          <div
            class="rounded-[14px] border border-[rgba(232,241,244,0.09)] bg-white/[0.035] p-6"
          >
            <h3
              class="mb-5 flex items-center gap-2 text-lg font-semibold text-white"
            >
              <Icon name="mdi:weather-sunny" class="text-[#f5d547]" />
              Intervalle surface
            </h3>
            <div class="space-y-4">
              <div>
                <label class="mb-1 block text-xs text-[#9fb4bd]">
                  Durée en surface
                </label>
                <div class="flex items-center gap-2">
                  <input
                    v-model.number="surfaceInterval"
                    type="number"
                    min="15"
                    max="720"
                    class="w-full rounded-lg border border-[rgba(232,241,244,0.12)] bg-[#05111a]/40 px-3 py-2 text-white outline-none transition-colors focus:border-[rgba(127,227,214,0.6)]"
                  />
                  <span class="shrink-0 text-[#9fb4bd]">min</span>
                </div>
                <div class="mt-1 text-xs text-[#7f97a2]">
                  {{ formatDuration(surfaceInterval) }} · 15 min → 12 h
                </div>
              </div>

              <div
                v-if="isConsecutive"
                class="rounded-xl bg-[rgba(245,213,71,0.06)] p-3 ring-1 ring-[rgba(245,213,71,0.3)]"
              >
                <div class="text-sm font-semibold text-[#f5d547]">
                  Plongée consécutive
                </div>
                <div class="mt-1 text-xs text-[#9fb4bd]">
                  Intervalle &lt; 15 min : une seule plongée. Entrer dans la table
                  avec la somme des durées et la profondeur maximale des deux
                  plongées.
                </div>
              </div>

              <div
                v-else-if="isIsolated"
                class="rounded-xl bg-[rgba(127,227,214,0.07)] p-3"
              >
                <div
                  class="flex items-center gap-2 text-sm font-semibold text-[#7fe3d6]"
                >
                  <Icon name="mdi:check-circle" />
                  Plongée isolée
                </div>
                <div class="mt-1 text-xs text-[#9fb4bd]">
                  Intervalle ≥ 12 h : aucune majoration
                </div>
              </div>

              <div
                v-else-if="successiveForbidden"
                class="rounded-xl bg-[rgba(255,143,128,0.08)] p-3 text-xs text-[#ff8f80] ring-1 ring-[rgba(255,143,128,0.35)]"
              >
                1ère plongée sans groupe (*) ou au-delà de 60 m : plongée
                successive interdite.
              </div>

              <div
                v-else-if="succDive1Result"
                class="rounded-xl bg-white/[0.04] p-3"
              >
                <div class="mb-2 text-xs text-[#9fb4bd]">
                  Tableau I — azote résiduel après
                  {{ formatDuration(surfaceInterval) }} :
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-[#9fb4bd]">
                    Groupe {{ succDive1Result.group }} →
                  </span>
                  <span class="text-3xl font-bold text-white">
                    {{
                      residualNitrogen === null
                        ? 'négligeable'
                        : formatN2(residualNitrogen)
                    }}
                  </span>
                </div>
              </div>

              <div class="rounded-xl bg-[#0b2130] p-3 text-xs text-[#9fb4bd]">
                <p class="mb-1 font-medium text-[#d4e2e7]">Règles de lecture :</p>
                <p>Intervalle non tabulé → valeur immédiatement inférieure.</p>
                <p>
                  Azote ou profondeur non tabulés (Tableau II) → valeur
                  immédiatement supérieure.
                </p>
              </div>
            </div>
          </div>

          <div
            class="rounded-[14px] border border-[rgba(232,241,244,0.09)] bg-white/[0.035] p-6"
          >
            <h3
              class="mb-5 flex items-center gap-2 text-lg font-semibold text-white"
            >
              <span
                class="flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(245,213,71,0.3)] text-sm font-bold"
              >
                2
              </span>
              2ème plongée
            </h3>
            <div class="space-y-4">
              <div>
                <label class="mb-1 block text-xs text-[#9fb4bd]">
                  Profondeur
                </label>
                <div class="flex items-center gap-2">
                  <input
                    v-model.number="succDive2Depth"
                    type="number"
                    min="6"
                    max="60"
                    class="w-full rounded-lg border border-[rgba(232,241,244,0.12)] bg-[#05111a]/40 px-3 py-2 text-white outline-none transition-colors focus:border-[rgba(127,227,214,0.6)]"
                  />
                  <span class="shrink-0 text-[#9fb4bd]">m</span>
                </div>
              </div>
              <div>
                <label class="mb-1 block text-xs text-[#9fb4bd]">
                  Durée fond souhaitée
                </label>
                <div class="flex items-center gap-2">
                  <input
                    v-model.number="succDive2Time"
                    type="number"
                    min="1"
                    max="360"
                    class="w-full rounded-lg border border-[rgba(232,241,244,0.12)] bg-[#05111a]/40 px-3 py-2 text-white outline-none transition-colors focus:border-[rgba(127,227,214,0.6)]"
                  />
                  <span class="shrink-0 text-[#9fb4bd]">min</span>
                </div>
              </div>

              <div
                v-if="
                  !isIsolated && !isConsecutive && succDive2Result
                "
                class="space-y-2"
              >
                <div
                  class="rounded-xl bg-[rgba(245,213,71,0.06)] p-3 ring-1 ring-[rgba(245,213,71,0.3)]"
                >
                  <div class="mb-2 text-xs text-[#9fb4bd]">
                    Majoration (Tableau II, {{ majorationDepth }} m) :
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-[#d4e2e7]">
                      {{ succDive2Time }} + {{ majoration }} min
                    </span>
                    <span class="text-xl font-bold text-[#f5d547]">
                      = {{ succDive2Time + majoration }} min
                    </span>
                  </div>
                </div>
                <div class="space-y-1.5 rounded-xl bg-[#0b2130] p-3">
                  <div class="text-xs text-[#9fb4bd]">
                    Paliers calculés sur {{ succDive2Time + majoration }} min :
                  </div>
                  <div v-if="succDive2Result.stops.length > 0">
                    <div
                      v-for="stop in succDive2Result.stops"
                      :key="stop.depth"
                      class="flex justify-between text-sm"
                    >
                      <span class="text-[#d4e2e7]">
                        Palier {{ stop.depth }} m
                      </span>
                      <span class="font-semibold text-[#ff8f80]">
                        {{ stop.time }} min
                      </span>
                    </div>
                  </div>
                  <div v-else class="text-sm text-[#7fe3d6]">
                    Sans palier obligatoire
                  </div>
                  <div
                    class="flex justify-between border-t border-slate-600 pt-1.5 text-sm"
                  >
                    <span class="text-[#9fb4bd]">GPS</span>
                    <span class="font-bold text-[#7fe3d6]">
                      {{ succDive2Result.group }}
                    </span>
                  </div>
                </div>
              </div>

              <div
                v-else-if="isIsolated && succDive2ResultSimple"
                class="space-y-1.5 rounded-xl bg-[#0b2130] p-3"
              >
                <div class="text-xs text-[#9fb4bd]">Plongée isolée :</div>
                <div v-if="succDive2ResultSimple.stops.length > 0">
                  <div
                    v-for="stop in succDive2ResultSimple.stops"
                    :key="stop.depth"
                    class="flex justify-between text-sm"
                  >
                    <span class="text-[#d4e2e7]">
                      Palier {{ stop.depth }} m
                    </span>
                    <span class="font-semibold text-[#ff8f80]">
                      {{ stop.time }} min
                    </span>
                  </div>
                </div>
                <div v-else class="text-sm text-[#7fe3d6]">
                  Sans palier obligatoire
                </div>
                <div
                  class="flex justify-between border-t border-slate-600 pt-1.5 text-sm"
                >
                  <span class="text-[#9fb4bd]">GPS</span>
                  <span class="font-bold text-[#7fe3d6]">
                    {{ succDive2ResultSimple.group }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  mn90Table,
  MAX_DEPTH,
  getResidualNitrogen,
  getMajoration,
  getTableau2Depth,
  type Stop,
  type TableEntry,
  type DepthData,
} from '~/data/tablesMN90'

definePageMeta({ breadcrumb: 'Tables MN90' })

interface DiveResult {
  stops: Stop[]
  group: string
  entry: TableEntry
}

const tableDepths = mn90Table.map((d) => d.depth)

const getEffectiveDepth = (depth: number): number => {
  for (const d of tableDepths) {
    if (depth <= d) return d
  }
  return tableDepths[tableDepths.length - 1]
}

const getDepthData = (depth: number): DepthData | undefined =>
  mn90Table.find((d) => d.depth === getEffectiveDepth(depth))

const calculateDive = (depth: number, time: number): DiveResult | null => {
  if (depth > tableDepths.at(-1)!) return null
  const depthData = getDepthData(depth)
  if (!depthData) return null
  const entry = depthData.entries.find((e) => time <= e.time)
  if (!entry) return null
  return { stops: entry.stops, group: entry.group, entry }
}

const tabs = [
  { id: 'table' as const, label: 'Table MN90', icon: 'mdi:table-large' },
  {
    id: 'calculator' as const,
    label: 'Calculateur',
    icon: 'mdi:calculator-variant',
  },
  {
    id: 'successive' as const,
    label: 'Plongées successives',
    icon: 'mdi:repeat-variant',
  },
]

const quickDepths = [12, 15, 20, 25, 30, 40, 50, 60]
const activeTab = ref<'calculator' | 'table' | 'successive'>('table')

const inputDepth = ref(20)
const inputTime = ref(30)

const effectiveDepth = computed(() => getEffectiveDepth(inputDepth.value))
const currentDepthData = computed(() =>
  mn90Table.find((d) => d.depth === effectiveDepth.value)
)
const noStopLimit = computed(
  () => currentDepthData.value?.noStopLimit ?? Infinity
)
const maxTimeForDepth = computed(
  () => currentDepthData.value?.entries.at(-1)?.time ?? 360
)

const outOfTable = computed(() => inputTime.value > maxTimeForDepth.value)

const result = computed<DiveResult | null>(() => {
  if (outOfTable.value) return null
  return calculateDive(inputDepth.value, inputTime.value)
})

const totalDecoTime = computed(
  () => result.value?.stops.reduce((s, stop) => s + stop.time, 0) ?? 0
)
// DTR lue directement dans la table (convention FFESSM : 15 m/min puis 6 m/min)
const ascentTimeNoStop = computed(() => result.value?.entry.dtr ?? 0)
const totalAscentTime = computed(() => result.value?.entry.dtr ?? 0)
const emergencyDepth = computed(() => effectiveDepth.value > MAX_DEPTH)

const PAD_LEFT = 45
const PAD_TOP = 15
const CHART_W = 460
const CHART_H = 165

const profilePoints = computed<[number, number][]>(() => {
  if (!result.value) return []
  const depth = effectiveDepth.value
  const stops = result.value.stops
  const descentTime = Math.ceil(depth / 15)
  let totalTime = descentTime + inputTime.value
  stops.forEach((s) => {
    totalTime += s.time + 1
  })
  totalTime += Math.ceil(depth / 15) + 3

  const sx = (t: number) => PAD_LEFT + (t / totalTime) * CHART_W
  const sy = (d: number) => PAD_TOP + (d / depth) * CHART_H

  const pts: [number, number][] = []
  let t = 0
  pts.push([sx(0), sy(0)])
  t += descentTime
  pts.push([sx(t), sy(depth)])
  t += inputTime.value
  pts.push([sx(t), sy(depth)])

  if (stops.length === 0) {
    t += Math.ceil(depth / 15) + 3
    pts.push([sx(t), sy(0)])
  } else {
    for (let i = 0; i < stops.length; i++) {
      const stop = stops[i]
      const prevD = i === 0 ? depth : stops[i - 1].depth
      t += Math.ceil((prevD - stop.depth) / 15)
      pts.push([sx(t), sy(stop.depth)])
      t += stop.time
      pts.push([sx(t), sy(stop.depth)])
    }
    t += Math.ceil((stops.at(-1)?.depth ?? 0) / 15) + 3
    pts.push([sx(t), sy(0)])
  }
  return pts
})

const svgTotalTime = computed(() => {
  if (!result.value) return 0
  const depth = effectiveDepth.value
  const stops = result.value.stops
  const descentTime = Math.ceil(depth / 15)
  let t = descentTime + inputTime.value
  stops.forEach((s) => {
    t += s.time + 1
  })
  t += Math.ceil(depth / 15) + 3
  return t
})

const stopSvgPositions = computed(() => {
  if (!result.value) return []
  const stops = result.value.stops
  const depth = effectiveDepth.value
  const descentTime = Math.ceil(depth / 15)
  let totalTime = descentTime + inputTime.value
  stops.forEach((s) => {
    totalTime += s.time + 1
  })
  totalTime += Math.ceil(depth / 15) + 3

  const sx = (t: number) => PAD_LEFT + (t / totalTime) * CHART_W
  const sy = (d: number) => PAD_TOP + (d / depth) * CHART_H

  const positions: { cx: number; cy: number }[] = []
  let t = descentTime + inputTime.value

  for (let i = 0; i < stops.length; i++) {
    const stop = stops[i]
    const prevD = i === 0 ? depth : stops[i - 1].depth
    t += Math.ceil((prevD - stop.depth) / 15)
    const midT = t + stop.time / 2
    positions.push({ cx: sx(midT), cy: sy(stop.depth) })
    t += stop.time
  }
  return positions
})

const getStop = (entry: TableEntry, stopDepth: number): number | null =>
  entry.stops.find((s) => s.depth === stopDepth)?.time ?? null

const isHighlighted = (depth: number, time: number): boolean => {
  if (activeTab.value !== 'calculator') return false
  if (effectiveDepth.value !== depth) return false
  return result.value?.entry.time === time
}

const formatDuration = (minutes: number): string => {
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h${m.toString().padStart(2, '0')}` : `${h}h00`
}

const succDive1Depth = ref(20)
const succDive1Time = ref(40)
const surfaceInterval = ref(60)
const succDive2Depth = ref(20)
const succDive2Time = ref(30)

const succDive1Result = computed<DiveResult | null>(() =>
  calculateDive(succDive1Depth.value, succDive1Time.value)
)

const isConsecutive = computed(() => surfaceInterval.value < 15)
const isIsolated = computed(() => surfaceInterval.value >= 720)
const successiveForbidden = computed(
  () =>
    !isIsolated.value &&
    (succDive1Result.value?.group === '*' ||
      getEffectiveDepth(succDive1Depth.value) > MAX_DEPTH)
)

// Tableau I : azote résiduel (null = négligeable)
const residualNitrogen = computed<number | null>(() => {
  if (!succDive1Result.value || isConsecutive.value || isIsolated.value)
    return null
  return getResidualNitrogen(succDive1Result.value.group, surfaceInterval.value)
})

// Tableau II : majoration
const majorationDepth = computed(() => getTableau2Depth(succDive2Depth.value))
const majoration = computed<number>(() =>
  residualNitrogen.value === null
    ? 0
    : getMajoration(residualNitrogen.value, succDive2Depth.value)
)

const succDive2Result = computed<DiveResult | null>(() => {
  if (!succDive1Result.value || successiveForbidden.value) return null
  return calculateDive(
    residualNitrogen.value === null
      ? succDive2Depth.value
      : majorationDepth.value,
    succDive2Time.value + majoration.value
  )
})

const succDive2ResultSimple = computed<DiveResult | null>(() =>
  calculateDive(succDive2Depth.value, succDive2Time.value)
)

const formatN2 = (n: number) => n.toFixed(2).replace('.', ',')

useHead({
  title: 'Tables MN90 & FFESSM — Calcul de paliers',
  meta: [
    {
      name: 'description',
      content:
        'Calcul interactif des paliers de décompression selon les tables MN90 de la Marine Nationale et les recommandations FFESSM.',
    },
  ],
})
</script>
