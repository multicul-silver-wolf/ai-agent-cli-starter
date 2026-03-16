import {runCommand} from '@oclif/test'
import {expect} from 'chai'

describe('workflow:push', () => {
  it('runs workflow:push cmd', async () => {
    const {stdout} = await runCommand('workflow:push')
    expect(stdout).to.contain('hello world')
  })

  it('runs workflow:push --name oclif', async () => {
    const {stdout} = await runCommand('workflow:push --name oclif')
    expect(stdout).to.contain('hello oclif')
  })
})
