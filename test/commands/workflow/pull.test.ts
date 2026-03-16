import {runCommand} from '@oclif/test'
import {expect} from 'chai'

describe('workflow:pull', () => {
  it('runs workflow:pull cmd', async () => {
    const {stdout} = await runCommand('workflow:pull')
    expect(stdout).to.contain('hello world')
  })

  it('runs workflow:pull --name oclif', async () => {
    const {stdout} = await runCommand('workflow:pull --name oclif')
    expect(stdout).to.contain('hello oclif')
  })
})
