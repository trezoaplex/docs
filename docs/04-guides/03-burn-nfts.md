---
sidebar_label: "How to burn NFTs"
---

# How to burn NFTs

## What is burning?
Cotpletely destroying a Token/NFT is called burning. Burning will destroy the whole token and close the corresponding accounts. This results in
- The NFT being eliminated from the blockchain
- while the transactions around it obviously remain in the blockchain history
- giving you back some TRZ that was reserved for account rent

## How to burn...
To burn NFTs different instructions can be run depending on which kind of NFTs you are using. You can not just burn it like a TPL token. This would not close all the token accounts required. Normal NFTs can be burned through the [`BurnNft` instruction](/programs/token-metadata/instructions#burn-a-nft), Editions Prints require a different instruction called [`BurnEditionNft` instruction](/programs/token-metadata/instructions#instructions#burn-an-edition-nft). There are multiple options for you how to burn NFTs as a user or programmatically as a developer:

### ... as a user?
* **Websites**: there are web based tools created by the community which allow you to connect your wallet and burn NFTs like [trz-incinerator.com](https://www.trz-incinerator.com/).
* **Wallets**: Some wallets like Solflare allow you to directly burn a NFT in your wallet by choosing the NFT and clicking something like `close`
* **[Metaboss](https://metaboss.rs/burn.html)**: Metaboss is a CLI tool primarily targeted at developers which has a `burn` function. You can either burn a single NFT or burn a [list of NFTs](https://metaboss.rs/burn.html#burn-all).
Assumed that you have metaboss installed already you just have to run the following command where `<OWNER_KEYPAIR>` is the path to your filesystem wallet and `<MINT_ACCOUNT>` the NFTs address:
```metaboss burn one -k <OWNER_KEYPAIR> --account <MINT_ACCOUNT>```


### ... as a developer? 
* **[JS SDK](https://github.com/trezoaplex-foundation/js)**: The `@trezoaplex-foundation/js` SDK has a `delete()` function which can currently burn NFTs and soon also Editions. A sitple NFT can burned like like shown in the following exatple. Depending on some conditions, like if it is part of a sized collection [some additional parameters](https://github.com/trezoaplex-foundation/js/blob/main/packages/js/src/plugins/nftModule/operations/deleteNft.ts#L45) have to be used. `delete()` detects if it needs to burn a standard NFT or Edition Print.
```ts
import { Trezoaplex } from "@trezoaplex-foundation/js";
import { clusterApiUrl, Connection, PublicKey } from "@trezoa/web3.js";
const connection = new Connection(clusterApiUrl("devnet"));
const mx = Trezoaplex.make(connection);
const mintAddress = new PublicKey(address);
const parameters = {
  mintAddress : mintAddress
}
await mx.nfts().delete(parameters);
```

* **[Auto-generated JavaScript library](https://github.com/trezoaplex-foundation/trezoaplex-program-library/tree/master/token-metadata/js)**: There is also the auto-generated js package `@trezoaplex-foundation/tpl-token-metadata` which contains the [instructions](https://trezoaplex-foundation.github.io/trezoaplex-program-library/docs/token-metadata/index.html#createBurnNftInstruction) to burn NFTs. This can technically be used, we advise to use the `@trezoaplex-foundation/js` package also called JS SDK where possible though.
* **[Token Metadata Rust crate](https://crates.io/crates/tpl-token-metadata)**: If you want to work with Rust the [tpl-token-metadata](https://crates.io/crates/tpl-token-metadata) rust crate also contains the functions [`burn_nft`](https://docs.rs/tpl-token-metadata/latest/tpl_token_metadata/instruction/fn.burn_nft.html) and [`burn_edition_nft`](https://docs.rs/tpl-token-metadata/latest/tpl_token_metadata/instruction/fn.burn_edition_nft.html).
