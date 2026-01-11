---
sidebar_label: "How to set up a CLI Wallet"
---

# Setting up a Trezoa CLI Wallet

Setting up a CLI wallet is quick! To start, download the [Trezoa Tool Suite](https://docs.trezoa.com/cli/install-trezoa-cli-tools). This guide will assume that you are using the Trezoa CLI commands:

```bash
trezoa --version
```

> **output:** _trezoa-cli 1.10.29_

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

2 TRZ
```

</p>
</details>

If the command is successful, you will see the updated balance at the end. Make sure you are entering the airdrop amount that is within the airdrop limit. Currently, the maximum airdrop request limit is **2 TRZ** and there is a daily total limit of **24 TRZ**.

:::caution

The `trezoa airdrop` command is sometimes unreliable. If the command doesn't work, you can use the airdrop tool at https://solfaucet.com.

:::

### Switching to Mainnet Beta for Production

To switch to the Mainnet Beta cluster, you can either make a new wallet or continue to use the same keypair. This guide will be using the same keypair.

The only step would be to set the cluster to a Mainnet Beta RPC: 

```bash
trezoa config set --url https://api.trezoaplex.trezoa.com/
```

And that's it!

You will have to send **real** TRZ to your address now. You can buy TRZ from a centralized exchange such as Binance, Coinbase, Crypto.com, and others.

:::warning

Make sure you send your TRZ to the correct address! There is no `undo` button with cryptocurrency.

:::

You can check your wallet address:

```bash
trezoa address
```

> **output:** _6j4nNrozTJkk1zatiXHezSLZArnRUq3WkGKHACThXGpZ_

and your balance:

```bash
trezoa balance
```

> **output:** _2 SOL_