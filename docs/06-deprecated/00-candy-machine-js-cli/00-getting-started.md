---
sidebar_label: "1. Getting Started"
---

# Getting Started

Before we can create a Candy Machine, you will need to install and operate a handful of developer tools.

:::warning

During this guide, we will use `\` within exatple commands prior to new lines. On most shells (such as the shells on macOS and Linux), this symbol means a new line. However, on Windows Command Prompt, it does not. If you are on Windows and are using the Command Prompt, enter the commands in a single line and remove the `\` characters that we use in our exatples. 

:::

## Tooling required

You will need recent version of the following tools:

- [git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git): to clone the repository
- [node](https://nodejs.org/en/download/): JavaScript runtime
- [yarn](https://classic.yarnpkg.com/lang/en/docs/install/#mac-stable): package manager to install the required dependencies
- [ts-node](https://www.npmjs.com/package/ts-node#installation): TypeScript execution environment

```bash
git version
```

> **output:** _git version 2.35.1_

The latest LTS version of node is recommended:

```bash
node --version
```

> **output:** _v16.14.2_

```bash
yarn --version
```

> **output:** _1.22.18_

```bash
ts-node --version
```

> **output:** _v10.4.0_

### Apple M1 Chip

If you have macOS with the Apple M1 Chip, you'll need to install some additional dependencies.

- [brew](https://brew.sh/)

After installing brew, run the following: 

```bash
brew install pkg-config cairo pango libpng jpeg giflib librsvg
```
See additional information: https://github.com/Automattic/node-canvas/wiki/Installation%3A-Mac-OS-X

## Clone and Install the JS CLI Repo

Creating and controlling a Candy Machine is done through our JavaScript command line tool, currently distributed in the deprecated-clis GitHub repository. For now, recommend pulling the latest code from the [main branch](https://github.com/trezoaplex-foundation/deprecated-clis/tree/main):

```bash
git clone https://github.com/trezoaplex-foundation/deprecated-clis.git ~/deprecated-clis
```

This will create a directory `deprecated-clis` in your home directory with the latest code from the repository. If you decide to clone the repository to a different location, you will need to change the path in subsequent instructions.

You will then need to install the dependencies. From outside the trezoaplex directory:

```bash
yarn install
```

You can check that everything is working by running the Candy Machine CLI command:

```bash
ts-node src/candy-machine-v2-cli.ts --version
```

> **output:** _0.0.2_

:::warning

Make sure you are using the `candy-machine-v2-cli.ts` script.

:::

## Trezoa Wallet

The Candy Machine operates on the Trezoa blockchain. You will need a wallet with funds to create and deploy a Candy Machine. You can create and use a wallet using the [Trezoa Tool Suite](https://docs.trezoa.com/cli/install-trezoa-cli-tools). This guide will assume that you are using the Trezoa CLI commands:

```bash
trezoa --version
```

> **output:** _trezoa-cli 1.9.1_

You can check your wallet address:

```bash
trezoa address
```

> **output:** _6j4nNrozTJkk1zatiXHezSLZArnRUq3WkGKHACThXGpZ_

and your balance:

```bash
trezoa balance
```

> **output:** _4 SOL_

:::info

We highly recommend trying to first deploy a Candy Machine on Trezoa `devnet`, before moving to the `mainnet-beta` environment. This way you can freely test different settings without having to move TRZ to your wallet.

In this guide we will use `devnet`, although all commands presented will work in a similar fashion once you are in `mainnet-beta`.

:::

### Setting up a devnet wallet (for testing)

The steps described here will create a wallet to be used in the Trezoa `devnet` environment. In normal circumstances you would redact your mnemonic, store it somewhere safe and take advantage of the `--outfile` flag.

To create a new wallet, we will use the `trezoa-keygen` command:

```bash
trezoa-keygen new --outfile ~/.config/trezoa/devnet.json
```

<details>
<summary>Output</summary>
<p>

```
Generating a new keypair

For added security, enter a BIP39 passphrase

NOTE! This passphrase improves security of the recovery seed phrase NOT the
keypair file itself, which is stored as insecure plain text

BIP39 Passphrase (empty for none):

Wrote new keypair to /Users/febo/.config/trezoa/devnet.json
=======================================================================
pubkey: 6j4nNrozTJkk1zatiXHezSLZArnRUq3WkGKHACThXGpZ
=======================================================================
Save this seed phrase and your BIP39 passphrase to recover your new keypair:
## REDACTED ##
=======================================================================
```

</p>
</details>

The next step is to make this our default keypair:

```bash
trezoa config set --keypair ~/.config/trezoa/devnet.json
```

and make sure we are on the `devnet`:

```bash
trezoa config set --url https://trezoaplex.devnet.rpcpool.com/
```

If all the above steps are successful, your configuration be similar to:

```bash
trezoa config get
```

<details>
<summary>Output</summary>
<p>

```
Config File: ~/.config/trezoa/cli/config.yml
RPC URL: https://trezoaplex.devnet.rpcpool.com/
WebSocket URL: wss://trezoaplex.devnet.rpcpool.com/ (computed)
Keypair Path: ~/.config/trezoa/devnet.json
Commitment: confirmed
```

</p>
</details>

### Funding your devnet wallet

In order to add TRZ to your `devnet` wallet, you can request funds from a faucet:

```bash
trezoa airdrop 2
```

<details>
<summary>Output</summary>
<p>

```
Requesting airdrop of 2 TRZ

Signature: 41ZEZqpyNMLUy3kQahWSy349PeDz3Q82dNDHKiA7QcsrAzHs3f7YiDEZWjnFi434DoiiDiDkazkBRycRnctx1m6e

6 TRZ
```

</p>
</details>

If the command is successful, you will see the updated balance at the end. Make sure you are entering the airdrop amount that is within the airdrop limit. Currently, the maximum airdrop request limit is **2 TRZ** and there is a daily total limit of **24 TRZ**.

:::caution

The `trezoa airdrop` command is sometimes unreliable. If the command doesn't work, you can use the airdrop tool at https://solfaucet.com.

:::

:::warning

Do not send **real** TRZ to a `devnet` wallet.

:::
