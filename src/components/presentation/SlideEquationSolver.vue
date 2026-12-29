<script setup>
import { computed } from 'vue'
import MathText from '../../guided/MathText.vue'
import MathSlideWrapper from './shared/MathSlideWrapper.vue'

const props = defineProps({
    slide: { type: Object, required: true },
    revealedSteps: { type: Number, default: 0 }
})

defineEmits(['revealNext'])
const formulaRows = computed(() => props.slide.steps?.[0]?.formula
    ? props.slide.steps.slice(0, props.revealedSteps + 1)
    : null)
</script>

<template>
<MathSlideWrapper solution :title="slide.title || 'Vergelijking Oplossen'">

    <div class="flex flex-col items-center mt-6 w-full">
        <ol v-if="formulaRows" class="solver-rows">
            <li v-for="(row, i) in formulaRows" :key="i">
                <MathText :text="row.formula" class="solver-equation text-slide-heading font-bold text-slide-ink" />
                <MathText v-if="row.annotation" :text="row.annotation" class="text-slide-body text-slide-ink" />
            </li>
        </ol>
        <!-- De vroegere linker-/rechterlidconfiguratie blijft bruikbaar. -->
        <div v-else class="w-full max-w-4xl bg-white border border-slide-line rounded-xl p-10 shadow-sm relative overflow-hidden">
            <!-- Grid Background -->
            <div class="absolute inset-0 pointer-events-none opacity-[0.01]"
                 style="background-image: radial-gradient(#0f172a 2px, transparent 2px); background-size: 20px 20px;">
            </div>

            <div class="flex flex-col gap-6 relative z-10">
                <div v-for="(step, idx) in slide.steps" :key="idx"
                     class="flex items-center gap-6 transition-all duration-300"
                     :class="idx <= revealedSteps ? 'opacity-100' : 'opacity-0 translate-y-8 absolute pointer-events-none'">

                    <!-- Left Side of Equation -->
                    <div class="flex-1 flex justify-end">
                        <span class="text-slide-heading font-bold text-slide-ink font-mono" v-html="step.left"></span>
                    </div>

                    <!-- Operator (=, <, >, etc) -->
                    <div class="w-16 flex justify-center shrink-0">
                        <span class="text-slide-heading font-bold text-slide-red font-mono" v-html="step.operator || '='"></span>
                    </div>

                    <!-- Right Side of Equation -->
                    <div class="flex-1 flex justify-start items-center gap-8">
                        <span class="text-slide-heading font-bold text-slide-ink font-mono" v-html="step.right"></span>

                        <!-- Annotation (e.g. "+ 4 aan beide kanten") -->
                        <div v-if="step.annotation" class="opacity-0 animate-[fadeIn_0.5s_ease-out_0.2s_forwards]">
                            <span class="px-3.5 py-1 bg-slide-soft border border-slide-line rounded-lg text-slide-ink text-slide-body font-extrabold uppercase tracking-wide">
                                | {{ step.annotation }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        <!-- Next Step Prompt -->
        <div class="mt-8 h-10 flex justify-center">
            <div v-if="revealedSteps < slide.steps.length - 1" class="flex items-center gap-2 text-slide-ink font-bold text-slide-small uppercase tracking-wide">
                <span>Druk op</span>
                <span class="px-2.5 py-1 bg-white border border-slide-line shadow-sm rounded-md font-mono text-slide-small text-slide-ink font-extrabold select-none">SPATIE</span>
                <span>voor de volgende stap</span>
            </div>
            <div v-else class="flex items-center gap-3 text-workbook font-bold bg-workbook-soft px-6 py-2.5 rounded-xl border border-workbook shadow-sm animate-[fadeInUp_0.4s_ease-out]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span class="text-slide-body uppercase tracking-wider">Oplossing Voltooid</span>
            </div>
        </div>

    </div>

</MathSlideWrapper>
</template>

<style scoped>
.solver-rows { display: grid; width: min(100%, 1300px); gap: 12px; margin: 0; padding: 0; list-style: none; }
.solver-rows li { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: 32px; border-bottom: 2px solid var(--color-slide-line); padding: 16px 0; }
.solver-equation { text-align: center; }
.solver-equation :deep(.katex) { font-size: 1.15em; }
</style>
