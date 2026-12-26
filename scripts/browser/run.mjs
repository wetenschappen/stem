import { isMainModule } from './helpers.mjs'
import { run as startOverview } from './start-overview.mjs'
import { run as goalsToolbox } from './goals-toolbox.mjs'
import { run as ticketsActivities } from './tickets-activities.mjs'
import { run as presentation } from './presentation.mjs'
import { run as learningPath } from './learning-path.mjs'

export const scenarios = [
  { name: 'start-overview', run: startOverview },
  { name: 'goals-toolbox', run: goalsToolbox },
  { name: 'tickets-activities', run: ticketsActivities },
  { name: 'presentation', run: presentation },
  { name: 'learning-path', run: learningPath },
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
    console.log(`\n▶ Scenario: ${name}`)
    const started = Date.now()
    try {
      await scenario.run()
      console.log(`✓ Scenario: ${name} (${((Date.now() - started) / 1000).toFixed(1)}s)`)
    } catch (error) {
      failures.push({ name, error })
      console.error(`✗ Scenario: ${name} mislukt`)
    }
  }
  if (failures.length) {
    console.error(`\n${failures.length} van ${names.length} scenario('s) mislukt:`)
    for (const { name, error } of failures) {
      const lines = error.message.split('\n')
      console.error(`- ${name}: ${lines[0]}`)
      for (const line of lines.slice(1)) console.error(`  ${line}`)
    }
    process.exitCode = 1
  }
  return failures
}

if (isMainModule(import.meta.url)) {
  await runScenarios(process.argv.slice(2))
}
