import { isMainModule } from './helpers.mjs'
import { run as startOverview } from './start-overview.mjs'
import { run as goalsToolbox } from './goals-toolbox.mjs'
import { run as ticketsActivities } from './tickets-activities.mjs'
import { run as presentation } from './presentation.mjs'
import { run as mathLab } from './math-lab.mjs'

export const scenarios = [
  { name: 'start-overview', run: startOverview },
  { name: 'goals-toolbox', run: goalsToolbox },
  { name: 'tickets-activities', run: ticketsActivities },
  { name: 'presentation', run: presentation },
  { name: 'math-lab', run: mathLab },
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
