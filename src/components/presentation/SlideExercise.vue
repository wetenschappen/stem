<script setup>
import { defineAsyncComponent, inject, computed } from 'vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

const MathGraphSvg = defineAsyncComponent(() => import('../activities/MathGraphSvg.vue'))

const props = defineProps({
    slide: { type: Object, required: true },
    revealedSteps: { type: Number, default: 0 },
    parsedCursusLink: { type: Object, default: () => ({}) },
    currentMathConfigForAnalysis: { type: Object, default: null },
    currentMathConfigForCycle: { type: Object, default: null }
})

const emit = defineEmits(['revealNext', 'selectAnswer', 'checkAnswer', 'copyLink', 'showConfetti'])

const resolveImageUrl = inject('resolveImageUrl')

const hasVisualContent = computed(() => {
    return props.slide.image || props.currentMathConfigForCycle
})
</script>

<template>
<MathSlideWrapper solution :title="slide.imageTitle || slide.title || slide.headerLabel || 'Oefening'">

    <!-- Context block (No Left Border) -->
    <div v-if="slide.context && !hasVisualContent" class="mb-8 p-6 bg-white border border-slide-line rounded-xl shadow-sm">
        <div class="text-slide-small font-bold text-slide-ink mb-2">Context</div>
        <p class="text-slide-body text-slide-ink leading-relaxed" v-html="slide.context"></p>
    </div>

    <!-- Simple Layout (no visual) -->
    <div v-if="!hasVisualContent" class="space-y-6 pb-6">
        <div v-for="(step, idx) in slide.steps" :key="idx"
             class="relative transition-all duration-300"
             :class="idx < revealedSteps ? 'opacity-100' : 'opacity-40 scale-[0.98] grayscale-[0.3]'">

            <div class="relative bg-white rounded-xl border overflow-hidden transition-all duration-300 shadow-sm"
                 :class="idx < revealedSteps ? 'border-slide-red bg-slide-red-soft' : 'border-slide-line'">

                <!-- Question Area -->
                <div class="px-8 py-5 flex items-center gap-4" :class="idx < revealedSteps ? 'border-b border-slide-line' : ''">
                     <div class="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-slide-body shadow-sm shrink-0"
                          :class="idx < revealedSteps ? 'bg-slide-ink text-white border border-line-strong' : 'bg-slide-soft text-slide-ink'">
                          {{ idx + 1 }}
                     </div>
                     <div class="text-slide-body font-bold text-slide-ink leading-snug" v-html="step.question || step.title"></div>
                </div>

                <!-- Answer Area (Amber Highlight, No Left Border) -->
                <div v-if="idx < revealedSteps" class="px-8 py-6 bg-slide-red-soft text-slide-body text-slide-ink leading-relaxed animate-[fadeInUp_0.3s_ease-out]">
                     <div class="flex items-start gap-4">
                         <span v-if="step.answer" class="text-slide-red font-bold text-slide-small mt-1 shrink-0 bg-slide-red-soft border border-slide-red px-3 py-1 rounded-md">Antwoord</span>
                         <span v-html="step.answer || step.content" class="block pt-0.5"></span>
                     </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Visual Layout (with image/graph) -->
    <div v-else class="grid grid-cols-[1fr_520px] gap-8 pb-4 h-full min-h-[500px]">
        <!-- Visual Content Left Side -->
        <div class="bg-white rounded-xl border border-slide-line overflow-hidden flex items-center justify-center p-8 relative shadow-sm">
            <!-- Grid pattern -->
            <div class="absolute inset-0 pointer-events-none opacity-[0.02]"
                 style="background-image: radial-gradient(#0f172a 2px, transparent 2px); background-size: 24px 24px;">
            </div>

            <img v-if="slide.image && !currentMathConfigForCycle" :src="resolveImageUrl(slide.image)" class="max-w-full max-h-full object-contain relative z-10">

            <Transition name="fade-image" mode="out-in">
                <MathGraphSvg
                    v-if="currentMathConfigForCycle"
                    :key="'circuit-'+revealedSteps"
                    :config="currentMathConfigForCycle"
                    class="max-w-full max-h-full drop-shadow-sm transition-all duration-500 relative z-10"
                />
            </Transition>
        </div>

        <!-- Steps Right Side -->
        <div class="flex flex-col gap-5">
            <div v-for="(step, idx) in slide.steps" :key="idx"
                 class="relative bg-white rounded-xl border overflow-hidden transition-all duration-300"
                 :class="idx < revealedSteps ? 'border-slide-red bg-slide-red-soft shadow-sm' : 'border-slide-line shadow-sm opacity-50 scale-[0.98]'">

                <!-- Step Header -->
                <div class="px-6 py-4 flex items-center gap-4" :class="idx < revealedSteps ? 'bg-slide-red-soft border-b border-slide-red' : 'bg-slide-soft/50'">
                    <div class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-slide-small shrink-0 shadow-sm"
                         :class="idx < revealedSteps ? 'bg-slide-ink text-white' : 'bg-panel-muted text-slide-ink'">
                        {{ idx + 1 }}
                    </div>
                    <h4 class="text-slide-body font-bold text-slide-ink" v-html="step.title || step.question"></h4>
                </div>

                <!-- Step Content -->
                <div v-if="idx < revealedSteps" class="px-6 py-5 bg-white text-slide-body leading-relaxed text-slide-ink animate-[fadeInUp_0.3s_ease-out]">
                    <div v-html="step.content || step.answer"></div>
                </div>
            </div>

            <div v-if="revealedSteps >= slide.steps.length" class="mt-2 p-4 rounded-xl bg-slide-red-soft border border-slide-red flex items-center justify-center gap-3 animate-[fadeIn_0.4s_ease-out]">
                <div class="w-7 h-7 rounded-full bg-slide-red-soft text-slide-red border border-slide-red flex items-center justify-center shadow-inner">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span class="text-slide-body font-bold text-slide-red">Alle stappen voltooid</span>
            </div>
        </div>
    </div>
</MathSlideWrapper>
</template>
