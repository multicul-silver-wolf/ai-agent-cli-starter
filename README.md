ai-agent-cli-starter
=================

A new CLI generated with oclif


[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/ai-agent-cli-starter.svg)](https://npmjs.org/package/ai-agent-cli-starter)
[![Downloads/week](https://img.shields.io/npm/dw/ai-agent-cli-starter.svg)](https://npmjs.org/package/ai-agent-cli-starter)


<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g ai-agent-cli-starter
$ ai-agent COMMAND
running command...
$ ai-agent (--version)
ai-agent-cli-starter/0.0.0 linux-x64 node-v25.5.0
$ ai-agent --help [COMMAND]
USAGE
  $ ai-agent COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`ai-agent hello PERSON`](#ai-agent-hello-person)
* [`ai-agent hello world`](#ai-agent-hello-world)
* [`ai-agent help [COMMAND]`](#ai-agent-help-command)
* [`ai-agent plugins`](#ai-agent-plugins)
* [`ai-agent plugins add PLUGIN`](#ai-agent-plugins-add-plugin)
* [`ai-agent plugins:inspect PLUGIN...`](#ai-agent-pluginsinspect-plugin)
* [`ai-agent plugins install PLUGIN`](#ai-agent-plugins-install-plugin)
* [`ai-agent plugins link PATH`](#ai-agent-plugins-link-path)
* [`ai-agent plugins remove [PLUGIN]`](#ai-agent-plugins-remove-plugin)
* [`ai-agent plugins reset`](#ai-agent-plugins-reset)
* [`ai-agent plugins uninstall [PLUGIN]`](#ai-agent-plugins-uninstall-plugin)
* [`ai-agent plugins unlink [PLUGIN]`](#ai-agent-plugins-unlink-plugin)
* [`ai-agent plugins update`](#ai-agent-plugins-update)

## `ai-agent hello PERSON`

Say hello

```
USAGE
  $ ai-agent hello PERSON -f <value>

ARGUMENTS
  PERSON  Person to say hello to

FLAGS
  -f, --from=<value>  (required) Who is saying hello

DESCRIPTION
  Say hello

EXAMPLES
  $ ai-agent hello friend --from oclif
  hello friend from oclif! (./src/commands/hello/index.ts)
```

_See code: [src/commands/hello/index.ts](https://github.com/code/ai-agent-cli-starter/blob/v0.0.0/src/commands/hello/index.ts)_

## `ai-agent hello world`

Say hello world

```
USAGE
  $ ai-agent hello world

DESCRIPTION
  Say hello world

EXAMPLES
  $ ai-agent hello world
  hello world! (./src/commands/hello/world.ts)
```

_See code: [src/commands/hello/world.ts](https://github.com/code/ai-agent-cli-starter/blob/v0.0.0/src/commands/hello/world.ts)_

## `ai-agent help [COMMAND]`

Display help for ai-agent.

```
USAGE
  $ ai-agent help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for ai-agent.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/6.2.38/src/commands/help.ts)_

## `ai-agent plugins`

List installed plugins.

```
USAGE
  $ ai-agent plugins [--json] [--core]

FLAGS
  --core  Show core plugins.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  List installed plugins.

EXAMPLES
  $ ai-agent plugins
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/index.ts)_

## `ai-agent plugins add PLUGIN`

Installs a plugin into ai-agent.

```
USAGE
  $ ai-agent plugins add PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into ai-agent.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the AI_AGENT_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the AI_AGENT_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ ai-agent plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ ai-agent plugins add myplugin

  Install a plugin from a github url.

    $ ai-agent plugins add https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ ai-agent plugins add someuser/someplugin
```

## `ai-agent plugins:inspect PLUGIN...`

Displays installation properties of a plugin.

```
USAGE
  $ ai-agent plugins inspect PLUGIN...

ARGUMENTS
  PLUGIN...  [default: .] Plugin to inspect.

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Displays installation properties of a plugin.

EXAMPLES
  $ ai-agent plugins inspect myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/inspect.ts)_

## `ai-agent plugins install PLUGIN`

Installs a plugin into ai-agent.

```
USAGE
  $ ai-agent plugins install PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into ai-agent.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the AI_AGENT_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the AI_AGENT_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ ai-agent plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ ai-agent plugins install myplugin

  Install a plugin from a github url.

    $ ai-agent plugins install https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ ai-agent plugins install someuser/someplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/install.ts)_

## `ai-agent plugins link PATH`

Links a plugin into the CLI for development.

```
USAGE
  $ ai-agent plugins link PATH [-h] [--install] [-v]

ARGUMENTS
  PATH  [default: .] path to plugin

FLAGS
  -h, --help          Show CLI help.
  -v, --verbose
      --[no-]install  Install dependencies after linking the plugin.

DESCRIPTION
  Links a plugin into the CLI for development.

  Installation of a linked plugin will override a user-installed or core plugin.

  e.g. If you have a user-installed or core plugin that has a 'hello' command, installing a linked plugin with a 'hello'
  command will override the user-installed or core plugin implementation. This is useful for development work.


EXAMPLES
  $ ai-agent plugins link myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/link.ts)_

## `ai-agent plugins remove [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ ai-agent plugins remove [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ ai-agent plugins unlink
  $ ai-agent plugins remove

EXAMPLES
  $ ai-agent plugins remove myplugin
```

## `ai-agent plugins reset`

Remove all user-installed and linked plugins.

```
USAGE
  $ ai-agent plugins reset [--hard] [--reinstall]

FLAGS
  --hard       Delete node_modules and package manager related files in addition to uninstalling plugins.
  --reinstall  Reinstall all plugins after uninstalling.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/reset.ts)_

## `ai-agent plugins uninstall [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ ai-agent plugins uninstall [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ ai-agent plugins unlink
  $ ai-agent plugins remove

EXAMPLES
  $ ai-agent plugins uninstall myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/uninstall.ts)_

## `ai-agent plugins unlink [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ ai-agent plugins unlink [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ ai-agent plugins unlink
  $ ai-agent plugins remove

EXAMPLES
  $ ai-agent plugins unlink myplugin
```

## `ai-agent plugins update`

Update installed plugins.

```
USAGE
  $ ai-agent plugins update [-h] [-v]

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Update installed plugins.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.4.58/src/commands/plugins/update.ts)_
<!-- commandsstop -->
