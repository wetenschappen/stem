import { isMainModule } from './helpers.mjs'
import { run as startOverview } from './start-overview.mjs'
import { run as goalsToolbox } from './goals-toolbox.mjs'
import { run as ticketsActivities } from './tickets-activities.mjs'
import { run as presentation } from './presentation.mjs'
import { run as mathLab } from './math-lab.mjs'
import { run as statistics } from './statistics.mjs'
import { run as transformations } from './transformations.mjs'
import { run as equations } from './equations.mjs'
import { run as numberLine } from './number-line.mjs'
import { run as quadraticFunction } from './quadratic-function.mjs'
import { run as linearSystem } from './linear-system.mjs'
import { run as negativeNumbers } from './negative-numbers.mjs'
import { run as fractions } from './fractions.mjs'
import { run as angles } from './angles.mjs'
import { run as histogram } from './histogram.mjs'
import { run as intervals } from './intervals.mjs'
import { run as inverseProportion } from './inverse-proportion.mjs'
import { run as inverseHyperbola } from './inverse-hyperbola.mjs'
import { run as rotations } from './rotations.mjs'
import { run as projection } from './projection.mjs'
import { run as fase2Labs } from './fase2-labs.mjs'

export const scenarios = [
  { name: 'start-overview', run: startOverview },
  { name: 'goals-toolbox', run: goalsToolbox },
  { name: 'tickets-activities', run: ticketsActivities },
  { name: 'presentation', run: presentation },
  { name: 'math-lab', run: mathLab },
  { name: 'statistics', run: statistics },
  { name: 'transformations', run: transformations },
  { name: 'equations', run: equations },
  { name: 'number-line', run: numberLine },
  { name: 'quadratic-function', run: quadraticFunction },
  { name: 'linear-system', run: linearSystem },
  { name: 'negative-numbers', run: negativeNumbers },
  { name: 'fractions', run: fractions },
  { name: 'angles', run: angles },
  { name: 'histogram', run: histogram },
  { name: 'intervals', run: intervals },
  { name: 'inverse-proportion', run: inverseProportion },
  { name: 'inverse-hyperbola', run: inverseHyperbola },
  { name: 'rotations', run: rotations },
  { name: 'fase2-labs', run: fase2Labs },
  { name: 'projection', run: projection },
]

export async function runScenarios(selected = []) {
  const names = selected.length ? selected : scenarios.map(scenario => scenario.name)
  const unknown = names.filter(name => !scenarios.some(scenario => scenario.name === name))
  if (unknown.length) {
    throw new Error(`Onbekende scenario's: ${unknown.join(', ')}. Kies uit: ${scenarios.map(scenario => scenario.name).join(', ')}`)
  }
  const failures = []
  for (const name of names) {
    const scenario = scenarios.find(item => item.name === name)
    try {
      await scenario.run()
      console.log(`✓ Scenario: ${name}`)
    } catch (error) {
      failures.push({ name, error })
      console.error(`✗ Scenario: ${name} mislukt`)
    }
  }
  if (failures.length) {
    console.error(`\n${failures.length} van ${names.length} scenario('s) mislukt:`)
    for (const { name, error } of failures) {
      console.error(`- ${name}: ${error.message}`)
    }
    process.exit(1)
  }
}

if (isMainModule(import.meta.url)) await runScenarios(process.argv.slice(2))
